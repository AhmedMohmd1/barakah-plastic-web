// Runs before dev and build; writes public/sitemap.xml from the static product catalog.
// Each URL lists the same page in every language (hreflang, as in the page's own head tags),
// its photos (Google image sitemap extension) and a <lastmod> taken from the
// last commit that changed the site's content. On a Vercel build without git history it is the
// build date (every deploy follows a push). Otherwise it is left out rather than guessed:
// Google ignores lastmod values that aren't accurate.
import { execSync } from "child_process";
import { writeFileSync } from "fs";
import { resolve } from "path";
import { SITE_PAGES } from "../src/constants/pages";
import { PRODUCTS } from "../src/constants/products";
import { shared } from "../src/content/data";
import { company as ar } from "../src/content/ar/company";
import { company as en } from "../src/content/en/company";
import { LANGS, localizePath } from "../src/i18n/config";
import { languageAlternates } from "../src/utils/seo";

const BASE_URL = "https://elbarakaplast.com";

const lastChanged = (): string | null => {
  try {
    const date = execSync("git log -1 --format=%cs -- src public/images index.html", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  } catch {
    // no git: fall through
  }
  return process.env.VERCEL ? new Date().toISOString().slice(0, 10) : null;
};

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Image filenames include Arabic: percent-encode them so the sitemap holds valid URLs.
const absolute = (path: string) => xmlEscape(`${BASE_URL}${encodeURI(path)}`);

/** The last change to the code or to the content published in Order Hub, whichever is later. */
const lastModified = (): string | null => {
  const published = shared.publishedAt?.slice(0, 10) ?? "";
  const changed = lastChanged();
  return changed && published > changed ? published : changed;
};

const arabicPages: { path: string; images: string[] }[] = [
  { path: "/", images: PRODUCTS.map((p) => p.image) },
  ...PRODUCTS.map((p) => ({
    path: `/products/${p.slug}`,
    images: [...new Set<string>([p.image, ...p.images])],
  })),
  ...SITE_PAGES.map((p) => ({ path: p.path, images: "image" in p ? [p.image] : [] })),
];
const shareImage = { ar: ar.shareImage.split("?")[0], en: en.shareImage.split("?")[0] };
// Each page in every language.
const pages = LANGS.flatMap((lang) =>
  arabicPages.map((page) => ({
    ...page,
    path: localizePath(page.path, lang),
    alternates: languageAlternates(page.path),
    // The home page also lists its link-preview image, which has text in the page's language.
    images: page.path === "/" ? [shareImage[lang], ...page.images] : page.images,
  })),
);

const lastmod = lastModified();
const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
  ...pages.map((page) =>
    [
      `  <url>`,
      `    <loc>${absolute(page.path)}</loc>`,
      ...page.alternates.map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${xmlEscape(alt.href)}"/>`,
      ),
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      ...[...new Set(page.images)].map(
        (src) => `    <image:image>\n      <image:loc>${absolute(src)}</image:loc>\n    </image:image>`,
      ),
      `  </url>`,
    ].join("\n"),
  ),
  `</urlset>`,
].join("\n");
writeFileSync(resolve("public/sitemap.xml"), xml + "\n");
console.log(`sitemap.xml written (${pages.length} URLs${lastmod ? `, lastmod ${lastmod}` : ""})`);
