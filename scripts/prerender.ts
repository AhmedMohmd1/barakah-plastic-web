// Runs after `vite build` (client, into dist/) and `vite build --ssr` (into dist-ssr/).
// Renders every route to static HTML so crawlers and link previews get the real page:
//   /              -> dist/index.html
//   /products/:slug -> dist/products/:slug.html (served at /products/:slug via cleanUrls)
//   /uses/:slug, /guides/:slug -> dist/uses/:slug.html, dist/guides/:slug.html
//   /en            -> dist/en.html           (the one English page)
//   anything else  -> dist/404.html            (Vercel serves it with a 404 status)
// The browser hydrates the prerendered markup (see src/main.tsx).
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { Writable } from "stream";
import { pathToFileURL } from "url";
import type { ReactElement } from "react";
import { renderToPipeableStream, renderToString } from "react-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import { ENGLISH_PATH, SITE_PAGES } from "../src/constants/pages";
import { PRODUCTS } from "../src/constants/products";

type CreateApp = (url: string) => {
  element: ReactElement;
  helmetContext: { helmet?: HelmetServerState | null };
};

const DIST = resolve("dist");
const ROOT_EMPTY = '<div id="root"></div>';
const HTML_TAG = '<html lang="ar" dir="rtl">';
const HERO_PRELOAD = /\s*<link rel="preload" as="image" href="\/images\/slides\/product-1-800\.webp"[^>]*>/;

const routes = [
  { url: "/", file: "index.html", hydrate: true },
  ...PRODUCTS.map((p) => ({ url: `/products/${p.slug}`, file: `products/${p.slug}.html`, hydrate: true })),
  ...SITE_PAGES.map((p) => ({ url: p.path, file: `${p.path.slice(1)}.html`, hydrate: true })),
  { url: ENGLISH_PATH, file: `${ENGLISH_PATH.slice(1)}.html`, hydrate: true },
  // Rendered for a path no route matches, so it shows the NotFound page. Not hydrated:
  // the browser renders it fresh for whatever URL was requested.
  { url: "/404", file: "404.html", hydrate: false },
];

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

const main = async () => {
  const template = readFileSync(resolve(DIST, "index.html"), "utf8");
  if (!template.includes(ROOT_EMPTY)) throw new Error(`dist/index.html has no ${ROOT_EMPTY}`);

  if (!template.includes(HTML_TAG)) throw new Error(`dist/index.html has no ${HTML_TAG}`);

  const serverEntry = pathToFileURL(resolve("dist-ssr/entry-server.js")).href;
  const { createApp } = (await import(serverEntry)) as { createApp: CreateApp };

  for (const route of routes) {
    await loadLazyParts(createApp(route.url).element);
    const { element, helmetContext } = createApp(route.url);
    const body = renderToString(element);
    if (body.includes("\u0000") || body.includes("\uFFFD")) throw new Error(`${route.url}: rendered HTML has broken characters`);
    if (body.includes("<!--$?-->") || body.includes("<!--$!-->")) throw new Error(`${route.url}: a Suspense boundary did not finish`);
    const helmet = helmetContext.helmet;
    if (!helmet) throw new Error(`No Helmet state for ${route.url}`);

    let html = template
      .replace(HTML_TAG, `<html ${helmet.htmlAttributes.toString()}>`)
      .replace("</head>", `    ${headTags(helmet)}\n  </head>`)
      .replace(
        ROOT_EMPTY,
        `<div id="root"${route.hydrate ? ` data-prerendered="${route.url}"` : ""}>${body}</div>`,
      );
    // The first hero slide only appears on the home page.
    if (route.url !== "/") html = html.replace(HERO_PRELOAD, "");

    if (route.url === ENGLISH_PATH) html = html.replace('content="ar_AR"', 'content="en_US"');

    // Fail the build rather than ship a page with broken head tags.
    if (count(html, /<title[\s>]/g) !== 1) throw new Error(`${route.url}: expected one <title>`);
    if (route.hydrate && count(html, /rel="canonical"/g) !== 1) throw new Error(`${route.url}: expected one canonical`);
    if (!html.includes(route.url === ENGLISH_PATH ? '<html lang="en" dir="ltr">' : HTML_TAG)) throw new Error(`${route.url}: wrong <html> language`);
    if (count(html, /property="og:url"/g) > 1) throw new Error(`${route.url}: duplicate og:url`);
    if (!route.hydrate && !html.includes('name="robots" content="noindex"')) throw new Error(`${route.url}: 404 page must be noindex`);

    const out = resolve(DIST, route.file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    console.log(`prerendered ${route.url} -> dist/${route.file} (${Math.round(html.length / 1024)} KB)`);
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
