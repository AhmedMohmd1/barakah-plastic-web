// Runs after `vite build` (client, into dist/) and `vite build --ssr` (into dist-ssr/).
// Renders every route in both languages to static HTML so crawlers and link previews get the
// real page. Arabic pages keep their address and English ones are under /en:
//   /, /en                       -> dist/index.html, dist/en.html
//   /products/:slug, /en/products/:slug -> dist/products/:slug.html, dist/en/products/:slug.html
//   /uses/:slug, /guides/:slug   -> the same pattern (served without .html via cleanUrls)
//   anything else                -> dist/404.html, in both languages (Vercel serves it with a 404 status)
// The browser hydrates the prerendered markup (see src/main.tsx).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { Writable } from "stream";
import { pathToFileURL } from "url";
import type { ReactElement } from "react";
import { renderToPipeableStream, renderToString } from "react-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import { SITE_PAGES } from "../src/constants/pages";
import { PRODUCTS } from "../src/constants/products";
import { copyKind } from "../src/content/copy";
import { LANGS, dirOf, localizePath, type Lang } from "../src/i18n/config";

type CreateApp = (url: string) => Promise<{
  element: ReactElement;
  helmetContext: { helmet?: HelmetServerState | null };
}>;

const DIST = resolve("dist");
const ROOT_EMPTY = '<div id="root"></div>';
const HTML_TAG = '<html lang="ar" dir="rtl">';
const HERO_PRELOAD = /\s*<link rel="preload" as="image" href="\/images\/slides\/product-1-800\.webp"[^>]*>/;

const paths = ["/", ...PRODUCTS.map((p) => `/products/${p.slug}`), ...SITE_PAGES.map((p) => p.path)];
const routes = LANGS.flatMap((lang) =>
  paths.map((path) => {
    const url = localizePath(path, lang);
    return { lang, url, file: url === "/" ? "index.html" : `${url.slice(1)}.html`, isHome: path === "/" };
  }),
);

/**
 * Loads every lazy route and Suspense boundary the page needs. The streamed output is thrown
 * away: React 18's stream inserts NUL bytes where a multi-byte (Arabic) character straddles its
 * internal buffer. Once the lazy modules have resolved, renderToString renders them in full.
 */
const loadLazyParts = (element: ReactElement) =>
  new Promise<void>((resolvePromise, reject) => {
    const sink = new Writable({ write: (_chunk, _encoding, callback) => callback() });
    sink.on("finish", () => resolvePromise());
    const { pipe } = renderToPipeableStream(element, {
      onAllReady: () => pipe(sink),
      onShellError: reject,
      onError: reject,
    });
  });

const headTags = (helmet: HelmetServerState) =>
  [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((part) => part.toString())
    .filter(Boolean)
    .join("\n    ");

const count = (html: string, pattern: RegExp) => (html.match(pattern) ?? []).length;

/** Swaps text that must be in the template, so a changed index.html fails the build instead of shipping without it. */
const swap = (html: string, from: string, to: string) => {
  if (!html.includes(from)) throw new Error(`dist/index.html has no ${from}`);
  return html.replace(from, () => to);
};

const main = async () => {
  const template = readFileSync(resolve(DIST, "index.html"), "utf8");

  // Each page preloads its language file, which main.tsx waits for before hydrating, and its long copy.
  const manifestDir = resolve(DIST, ".vite");
  const manifest = JSON.parse(readFileSync(resolve(manifestDir, "manifest.json"), "utf8")) as Record<string, { file: string }>;
  rmSync(manifestDir, { recursive: true });
  const preload = (source: string) => `<link rel="modulepreload" crossorigin href="/${manifest[source].file}">`;
  const languageFiles = (lang: Lang, url: string) => {
    const copy = { products: "productCopy", pages: "pageCopy" };
    const kind = copyKind(url);
    return [
      preload(`src/content/${lang}/index.ts`),
      ...(kind ? [preload(`src/content/${lang}/${copy[kind]}.ts`)] : []),
    ].join("\n    ");
  };

  const serverEntry = pathToFileURL(resolve("dist-ssr/entry-server.js")).href;
  const { createApp } = (await import(serverEntry)) as { createApp: CreateApp };

  const render = async (url: string) => {
    await loadLazyParts((await createApp(url)).element);
    const { element, helmetContext } = await createApp(url);
    const body = renderToString(element);
    if (body.includes("\u0000") || body.includes("\uFFFD")) throw new Error(`${url}: rendered HTML has broken characters`);
    if (body.includes("<!--$?-->") || body.includes("<!--$!-->")) throw new Error(`${url}: a Suspense boundary did not finish`);
    if (!helmetContext.helmet) throw new Error(`No Helmet state for ${url}`);
    return { body, helmet: helmetContext.helmet };
  };

  const write = (url: string, file: string, html: string) => {
    if (count(html, /<title[\s>]/g) !== 1) throw new Error(`${url}: expected one <title>`);
    const out = resolve(DIST, file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    console.log(`prerendered ${url} -> dist/${file} (${Math.round(html.length / 1024)} KB)`);
  };

  for (const { lang, url, file, isHome } of routes) {
    const { body, helmet } = await render(url);
    const htmlTag = `<html lang="${lang}" dir="${dirOf(lang)}">`;
    let html = swap(template, HTML_TAG, `<html ${helmet.htmlAttributes.toString()}>`);
    html = swap(html, "</head>", `    ${languageFiles(lang, url)}\n    ${headTags(helmet)}\n  </head>`);
    html = swap(html, ROOT_EMPTY, `<div id="root" data-prerendered="${url}">${body}</div>`);
    // The first hero slide only appears on the home page.
    if (!isHome) html = html.replace(HERO_PRELOAD, "");
    if (lang === "en") {
      html = swap(html, "/fonts/cairo-arabic-v31.woff2", "/fonts/cairo-latin-v31.woff2");
      html = swap(html, "/fonts/tajawal-arabic-400-v12.woff2", "/fonts/tajawal-latin-400-v12.woff2");
      html = swap(html, "/fonts/tajawal-arabic-700-v12.woff2", "/fonts/tajawal-latin-700-v12.woff2");
    }

    // Fail the build rather than ship a page with broken head tags.
    if (!html.includes(htmlTag)) throw new Error(`${url}: expected ${htmlTag}`);
    if (count(html, /rel="canonical"/g) !== 1) throw new Error(`${url}: expected one canonical`);
    if (count(html, /property="og:url"/g) !== 1) throw new Error(`${url}: expected one og:url`);
    write(url, file, html);
  }

  // The one 404 page, for addresses no route matches. It isn't hydrated: the browser renders it
  // fresh for whatever URL was requested. Until then it shows Arabic, or for an /en/... address the
  // English copy in the <template>, swapped in before the page is first drawn.
  const ar = await render("/404");
  const en = await render("/en/404");
  const enTitle = /<title[^>]*>(.*?)<\/title>/.exec(en.helmet.title.toString())?.[1];
  if (!enTitle) throw new Error("/en/404: no title");
  let html = swap(
    template,
    "</head>",
    `    ${headTags(ar.helmet)}
    <script>
      if (/^\\/en(\\/|$)/.test(location.pathname)) {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
        document.documentElement.setAttribute('data-swapping', '');
        document.title = ${JSON.stringify(enTitle)};
      }
    </script>
    <style>html[data-swapping] #root { visibility: hidden; }</style>
  </head>`,
  );
  html = swap(
    html,
    ROOT_EMPTY,
    `<div id="root">${ar.body}</div>
    <template id="root-en">${en.body}</template>
    <script>
      if (document.documentElement.hasAttribute('data-swapping')) {
        document.getElementById('root').innerHTML = document.getElementById('root-en').innerHTML;
        document.documentElement.removeAttribute('data-swapping');
      }
    </script>`,
  );
  html = html.replace(HERO_PRELOAD, "");
  if (!html.includes('name="robots" content="noindex"')) throw new Error("404 page must be noindex");
  write("/404", "404.html", html);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
