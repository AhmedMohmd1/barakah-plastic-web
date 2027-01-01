// Runs before dev and build. Gets the content published in Order Hub, prepares its photos and
// writes src/content/generated/{shared,ar,en}.json, which the site is built from.
//
// WEBSITE_CONTENT_URL (Vercel: Production → live Order Hub, Preview → testing) is the address of
// Order Hub's /api/website-content. Without it, or while nothing has been published yet, the
// content the portal started with is used (src/content/initial.json).
//
// A failed download or an incomplete document fails the build on purpose: Vercel then keeps the
// last good site, instead of putting old content back.
import { createHash } from "crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import sharp from "sharp";
import { cardPath, localContent, sharedContent, type SiteDocument } from "../src/content/model";
import { thumbPath } from "../src/utils/productUtils";

const MAX_PHOTO_BYTES = 15 * 1024 * 1024;
const inPublic = (path: string) => resolve("public", path.replace(/^\//, ""));

const check = (ok: unknown, message: string) => {
  if (!ok) throw new Error(`Website content: ${message}`);
};

const validate = (doc: SiteDocument) => {
  const shown = doc.products.filter((p) => !p.hidden);
  check(shown.length > 0, "no product is shown");
  check(new Set(doc.products.map((p) => p.slug)).size === doc.products.length, "two products share an address");
  for (const p of shown) {
    check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug), `product ${p.id} has a bad address: ${p.slug}`);
    check(p.name?.ar && p.name.en && p.description?.ar && p.description.en, `${p.slug} lacks a name or description`);
    check(p.photos?.length, `${p.slug} has no photo`);
  }
  check(doc.clothPrices.items.every((i) => i.price > 0), "a cloth bag price is missing");
  check(doc.faqs.every((f) => f.hidden || (f.question.ar && f.question.en)), "a question is incomplete");
  check(doc.facts.phone && doc.facts.email, "the phone or email is missing");
};

const load = async (): Promise<SiteDocument> => {
  const initial = JSON.parse(readFileSync(resolve("src/content/initial.json"), "utf8")) as SiteDocument;
  const url = process.env.WEBSITE_CONTENT_URL;
  if (!url) {
    console.log("content: WEBSITE_CONTENT_URL is not set, using src/content/initial.json");
    return initial;
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  // 204: the portal is there, and nothing has been published from it yet.
  if (response.status === 204) {
    console.log("content: nothing published yet, using src/content/initial.json");
    return initial;
  }
  check(response.ok, `${new URL(url).host} answered ${response.status}`);
  return (await response.json()) as SiteDocument;
};

const write = async (path: string, image: sharp.Sharp) => {
  mkdirSync(dirname(inPublic(path)), { recursive: true });
  await image.webp({ quality: 82 }).toFile(inPublic(path));
};

/** Copies an uploaded photo into the site (not committed) and returns its address there. */
const localPhoto = async (src: string): Promise<string> => {
  if (src.startsWith("/images/")) {
    check(!src.includes("..") && existsSync(inPublic(src)), `photo not found: ${src}`);
    return src;
  }
  check(/^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/website-images\//.test(src), `unexpected photo address: ${src}`);
  const path = `/images/uploads/up-${createHash("sha256").update(src).digest("hex").slice(0, 16)}.webp`;
  if (existsSync(inPublic(path))) return path;
  const response = await fetch(src, { signal: AbortSignal.timeout(30_000) });
  check(response.ok, `could not download ${src} (${response.status})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  check(bytes.length <= MAX_PHOTO_BYTES, `photo too large: ${src}`);
  await write(path, sharp(bytes).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }));
  return path;
};

const main = async () => {
  const doc = await load();
  validate(doc);
  for (const product of doc.products.filter((p) => !p.hidden)) {
    for (const photo of product.photos!) {
      photo.src = await localPhoto(photo.src);
      const thumb = thumbPath(photo.src);
      if (!existsSync(inPublic(thumb))) await write(thumb, sharp(inPublic(photo.src)).resize(160, 160, { fit: "cover" }));
    }
    // 4:3 crops of the main photo, from the bottom: the posters have a title band at the top.
    const card = cardPath(product.photos![0].src)!;
    for (const width of [480, 800]) {
      const file = `${card}-${width}.webp`;
      if (!existsSync(inPublic(file)))
        await write(file, sharp(inPublic(product.photos![0].src)).resize(width, (width * 3) / 4, { fit: "cover", position: "bottom" }));
    }
  }

  mkdirSync(resolve("src/content/generated"), { recursive: true });
  const save = (name: string, data: unknown) =>
    writeFileSync(resolve(`src/content/generated/${name}.json`), `${JSON.stringify(data, null, 2)}\n`);
  save("shared", sharedContent(doc));
  save("ar", localContent(doc, "ar"));
  save("en", localContent(doc, "en"));
  // Order Hub reads it to tell people when the version they published is on the site.
  writeFileSync(resolve("public/content-version.json"), `${JSON.stringify({ version: doc.version })}\n`);
  console.log(`content: version ${doc.version}, ${doc.products.filter((p) => !p.hidden).length} products`);
};

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
