# Technical SEO audit: https://elbarakaplast.com

Date: 2026-12-21. Method: `curl` against the live apex domain (with Googlebot UA `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)` and default UA), HTML parsed with a Python script, compared against the repo at `/home/user/barakah-plastic-web` (commit `b4c20fb`). Read-only: nothing was edited, committed or submitted. `www.` and `barakah-plastic-web.lovable.app` were not reachable from the sandbox and were not tested.

## 1. Overall verdict

The foundations are good, better than most small-business sites: every URL is prerendered static HTML (crawlers get the full text, title, canonical, OG and JSON-LD without JavaScript), real 404 status codes, one canonical per page, clean robots.txt, sitemap, llms.txt, HTTPS + HSTS, http→https 308. Nothing blocks indexing.

The ranking ceiling is set by content and off-site signals more than by technical problems. The technical issues that matter most:
1. Product JSON-LD is invalid for Google Product rich results (no `offers`/`review`/`aggregateRating`). Search Console will report it as an error.
2. No search-engine verification and no IndexNow, so the site is probably not registered in Google Search Console / Bing Webmaster Tools yet.
3. Product pages are thin (about 175 unique words each) and titles are short, with no keyword room used.
4. A stale duplicate of the site is still live on `barakah-plastic-web.lovable.app`.
5. No browser caching at all (`max-age=0` even on hashed JS) and a 482 KB JPEG on the home page: Core Web Vitals cost.

## 2. HTTP status, redirects, headers

| URL | Status | Notes |
|---|---|---|
| `/` | 200 | 82,130 bytes, prerendered (`data-prerendered="/"`) |
| `/products/1` … `/products/5` | 200 | 46–47 KB each, prerendered |
| `/products/6`, `/products/99`, `/xyz`, `/products`, `/products/`, `/Products/1` | 404 | Real 404, `<meta name="robots" content="noindex">`, title `الصفحة غير موجودة \| البركة بلاست`. No soft 404s. |
| `/index.html` | 308 → `/` | good |
| `/products/1.html` | 308 → `/products/1` | good (cleanUrls) |
| `/products/1/` (trailing slash) | **200** | duplicate URL; same HTML, canonical points to `/products/1` so it is mitigated, but it should redirect |
| `/404` | **200** | serves 404.html with 200 (has noindex, low risk) |
| `/404.html` | 308 → `/404` | |
| `/?utm=x` | 200 | canonical `https://elbarakaplast.com/`, fine |
| `http://elbarakaplast.com/` | 308 → `https://elbarakaplast.com/` | good |
| `/sitemap.xml` | 200 `application/xml` | |
| `/robots.txt` | 200 `text/plain` | |
| `/llms.txt` | 200 `text/plain` | |
| `/og-image.jpg` | 200 `image/jpeg`, 79,340 bytes | |
| `/api/lead` (GET) | 405 | fine |

Headers (same on all URLs checked):
- `content-type: text/html; charset=utf-8` ✓
- `strict-transport-security: max-age=63072000` ✓ (no `includeSubDomains; preload`, minor)
- No `x-robots-tag` anywhere ✓ (nothing accidentally noindexed)
- `cache-control: public, max-age=0, must-revalidate` on **everything**, including hashed bundles (`/assets/index-BpXTYQPp.js`, 112 KB), images (`/images/softbagsCover.webp`, `/logo.png` 167 KB), fonts not self-hosted. Every repeat visit revalidates every file. Fixable in `vercel.json`.
- Googlebot UA gets the same bytes as a normal browser (static files) ✓.

## 3. Per-page on-page findings

`<html lang="ar" dir="rtl">` on every page ✓. No `robots` meta on indexable pages ✓. Exactly one `<title>` and one canonical per page ✓. `og:locale ar_AR`, `og:site_name`, `og:image` (1200×630, `?v=2`), `og:image:alt`, `twitter:card summary_large_image`, `twitter:title/description/image` all present ✓.

### Home `/`
- Title: `مصنع شنط وأكياس بلاستيك مطبوعة بالجملة | البركة بلاست` (53 chars). Keyword front-loaded, good.
- Description (162 chars): `البركة بلاست مصنع في قليوب منذ 2011 لإنتاج وطباعة الشنط البلاستيك والسوفت والقماش وأكياس السلوفان والزيبلوك بشعارك بالجملة. ابدأ من 50 كيلو، وتوصيل لكل المحافظات.` Slightly over the 158 the code's own `clip()` aims for (HOME_DESCRIPTION is not clipped); the end ("وتوصيل لكل المحافظات") may be truncated in SERPs.
- Canonical `https://elbarakaplast.com/` ✓; `og:type website` ✓.
- **H1: `كل شنطة بتخرج من محلك` + `<br/>` + `إعلان يحمل شعارك`** (Egyptian-dialect slogan). It contains none of the target terms (مصنع، أكياس بلاستيك، طباعة، بالجملة). The keyword-rich phrase `مصنع شنط وأكياس وطباعة · قليوب` is only a `<span class="eyebrow">` above it.
- Headings: 1×H1, 7×H2, 26×H3, 4×H4 – hierarchy is logical (sections H2, cards/FAQ questions H3, contact items H4). Footer adds H2s `استكشف`/`المنتجات`/`تواصل` (harmless).
- Visible prerendered text: **≈916 words** ✓ (includes FAQ answers).
- Images: 12 `<img>`; 5 with empty `alt=""`: the five product-card photos (`/images/01_شنط_مطبوعة_بشعارك_1x1.jpg`, `softbagsCover.webp`, `canvas.webp`, `solfan1.webp`, `ziplock-bag-2.webp`), deliberately decorative in `ProductCardLink.tsx`. The 5 hero slides have alt = product name ✓. Card images have no `width`/`height` (CLS risk); header logo `<img src="/logo.png">` has no width/height either.
- **`/images/01_شنط_مطبوعة_بشعارك_1x1.jpg` is 482,841 bytes** (the other card images are ~35 KB webp).
- Internal links to all 5 product pages: yes, twice each (hero slide links with product-name anchors, and full-card links whose anchor text is name + description + "المواصفات والتفاصيل"). Footer links to all 5 products too ✓.
- Third-party `<script src="https://cdn.gpteng.co/gptengineer.js">` (Lovable editor bridge) loads on every production page.

### Product pages

| URL | Title (chars) | Description chars | H1 | Words* | imgs / empty alt |
|---|---|---|---|---|---|
| /products/1 | `شُنط مطبوعة بشعارك بالجملة \| البركة بلاست` (41) | 152 | `شُنط مطبوعة بشعارك` | 349 | 9 / 6 |
| /products/2 | `شنط سوفت لمحلات الملابس بالجملة \| البركة بلاست` (46) | 137 | `شنط سوفت لمحلات الملابس` | 328 | 10 / 7 |
| /products/3 | `شنط قماش بالجملة \| البركة بلاست` (31) | 158 | `شنط قماش` | 335 | 9 / 6 |
| /products/4 | `أكياس سلوفان بشريط لاصق بالجملة \| البركة بلاست` (46) | 154, ends `…مع توصيل لكل…` (cut mid-phrase by `clip()`) | `أكياس سلوفان بشريط لاصق` | 329 | 9 / 6 |
| /products/5 | `أكياس زيبلوك بسحاب بالجملة \| البركة بلاست` (41) | 153 | `أكياس زيبلوك بسحاب` | 332 | 10 / 7 |

\* The 404 page (pure header/footer chrome) is 156 words, so each product page has only **≈175 words of unique content**: thin for ranking against marketplaces and competitor catalogs.

- Titles are unique ✓, but short (31–46 chars of a ~60 budget) and only "name + بالجملة". No "مصنع", "طباعة", "سعر", "مصر/القاهرة". Product 1 uses tashkeel `شُنط` in title, H1, JSON-LD and anchors; searchers type `شنط`.
- Canonicals self-referencing ✓, `og:type product` ✓, `og:url` ✓.
- `og:image` on every product page is the site-wide `/og-image.jpg?v=2`, not the product photo, so a shared product link previews the generic banner.
- Headings: H1 → H2 `معلومات الطلب`, `المواصفات`, `من المصنع نفسه` (related products, H3 per card) ✓.
- Visible breadcrumb (`<nav aria-label="مسار التنقل">`, link `الرئيسية`) ✓; related-products links to the other 4 products ✓.
- Images: the main gallery image has a good descriptive alt (e.g. `شنطة بلاستيك بيضاء بيد مقصوصة، مطبوع عليها شعار محل بالبنفسجي`). Every **thumbnail** is `alt=""` (ImageGallery.tsx:103), so secondary photos such as `/images/صيدليات_الصيرفي_النسخة_النهائية.jpg`, `/images/softbag2.webp`, `/images/ROJADA_النسخة_النهائية.jpg`, `/images/canvas2.webp`, `/images/solfan2.webp`, `/images/ziplockBag.webp`, `/images/ziplockBag1.webp` never appear with any alt text in the HTML: invisible to Google Images, which is a real discovery channel for "شنط مطبوعة بالاسم". No width/height on gallery images.

## 4. Structured data (JSON-LD)

All JSON-LD parses as valid JSON ✓.

### Home: `LocalBusiness` + `WebSite` (@graph)
Present: `@id`, `name`, `alternateName` [El Baraka Plast, Al Baraka Plast, Baraka Plast], `description`, `url`, `logo` (`/logo.png`, 1200×518 ✓ ≥112px), `image`, `foundingDate 2011`, `telephone +20-100-992-3040`, `email`, `address` (PostalAddress with streetAddress, addressLocality قليوب, addressRegion القليوبية, addressCountry EG), `hasMap`, `areaServed`, `openingHoursSpecification` (Sat–Thu 08:00–17:00), `contactPoint`, `hasOfferCatalog` (5 Offer → Product name+url).

Google LocalBusiness: required `name` + `address` are present → **valid**. Recommended but missing (GSC shows these as non-critical warnings / lost eligibility):
- `geo` (GeoCoordinates latitude/longitude) – missing.
- `priceRange` – missing.
- `address.postalCode` – missing (Qalyub is 13711; confirm with owner).
- `sameAs` – missing (Facebook page, Instagram, Google Business Profile URL). Important for the knowledge-panel/entity link.
- `hasMap` is a Google Maps *search* URL, not a place URL; replace with the GBP place link once the profile exists.
- `hasOfferCatalog` nests 5 `Product` items with only `name`+`url`. Google may surface these as Product items too; they carry no image/offer detail.

WebSite: `name`, `url`, `inLanguage ar`, `publisher` ✓. For Google's "site name" in results, add `alternateName` (e.g. `El Baraka Plast`, `elbarakaplast.com`) on the WebSite node too. (SearchAction/sitelinks search box is deprecated, don't add.)

### Product pages: `Product` + `BreadcrumbList`
Product has `name`, `description`, `image` (absolute URLs; one contains raw Arabic characters: `https://elbarakaplast.com/images/صيدليات_الصيرفي_النسخة_النهائية.jpg`, valid IRI but better percent-encoded or renamed), `url`, `brand`, `manufacturer` (@id ref), `additionalProperty` specs.

**Error (Search Console → "Product snippets", item invalid): `Either "offers", "review", or "aggregateRating" should be specified`.** None of the three exist, so no product rich result is possible and GSC will list all 5 pages as invalid items. Also not eligible for Merchant listings (needs `offers.price`). Options, in order of preference:
1. Owner supplies a "starting from" price per unit/kg → add `offers: { "@type": "AggregateOffer" | "Offer", priceCurrency: "EGP", lowPrice/price, availability: "https://schema.org/InStock", seller: { "@id": ORG_ID }, eligibleQuantity/minimum order }`. (Don't invent prices – PRODUCT.md forbids invented facts.)
2. Real customer reviews (with consent) → `review` / `aggregateRating`. Self-serving reviews on your own LocalBusiness aren't eligible for stars, but product reviews are.
3. If neither is possible, the Product markup still helps Google understand the page; the GSC error is cosmetic for ranking but noisy. Alternatively mark the pages as `Service`/`ItemPage` – but option 1 is better.

BreadcrumbList: 2 items (الرئيسية → product), `item` absolute URLs → **valid** ✓.

### FAQ
The home page has 9 real Q&As (`<details>`, H3 questions) but **no `FAQPage` markup**. Since Aug 2023 Google only shows FAQ rich results for authoritative government/health sites, so this won't produce a Google rich result; it still helps Bing and AI answer engines (ChatGPT/Perplexity/Copilot), and costs nothing. Low priority.

## 5. Sitemap, robots, llms.txt

- `/sitemap.xml`: 6 URLs (`/`, `/products/1`…`/products/5`) = every indexable URL ✓. No `<lastmod>`, no image extension (`xmlns:image`), no `<changefreq>/<priority>` (those last two are ignored by Google anyway). Adding `lastmod` (Bing uses it heavily; Google uses it if accurate) and `<image:image>` for every product photo helps image discovery.
- `/robots.txt`: allows everything for Googlebot, Bingbot, Twitterbot, facebookexternalhit, `*`; references sitemap ✓. Nothing harmful. Optional: `Disallow: /api/`.
- `/llms.txt`: present, accurate, bilingual ✓.

## 6. Language, URLs, duplicates

- hreflang: none. Single-language site, so not required. Optional: `lang="ar-EG"` – Google ignores `lang` for targeting; local signals (address, GBP, .com + Egyptian content) matter more.
- URLs are numeric (`/products/1`). No keywords in the URL. A small ranking signal but also a click-through/shareability one. Arabic slugs would be percent-encoded when copied (`/products/%D8%B4...`); transliterated English slugs (e.g. `/products/printed-plastic-bags`, `/products/soft-bags`, `/products/cotton-canvas-bags`, `/products/cellophane-bags`, `/products/ziplock-bags`) are the usual choice. Requires 308 redirects from the old numeric URLs. Worth doing *now*, while the site has few backlinks, or not at all.
- Duplicate URLs: `/products/1/` (200) – mitigated by canonical; `/404` (200, noindex). Query strings carry canonical. Low risk.
- **Stale duplicate domain**: per CLAUDE.md, `barakah-plastic-web.lovable.app` "still serves a stale build and is not canonical". It couldn't be fetched from here. It is an old client-only SPA (pre-prerender), so it likely has different/missing canonicals and old content (possibly the old factory photo). If Google has it indexed it competes with the real domain. `barakah-plastic-web.vercel.app` 308s to the apex (project domain setting) ✓.

## 7. Verification and IndexNow

- No `google-site-verification`, `msvalidate.01`, `yandex-verification` or `facebook-domain-verification` meta tags in any page. Meta tags aren't needed if verification is done by DNS TXT record at Hostinger (preferred: a *Domain property* in Google Search Console covers www, apex, http and https).
- **IndexNow: not set up** (no key file in `public/`, no ping step). IndexNow pushes new/changed URLs instantly to Bing, Yandex, Seznam, Naver (and through Bing, to ChatGPT search/Copilot). Google does not use IndexNow.

## 8. Prioritised fixes

### P0 – do first (account/registration work, no code risk)
1. **Register and verify the site in Google Search Console** (Domain property, DNS TXT at Hostinger) and submit `https://elbarakaplast.com/sitemap.xml`; request indexing for `/` and the 5 product URLs. Then **Bing Webmaster Tools** → "Import from Google Search Console" (covers Bing, DuckDuckGo, Yahoo, Ecosia, ChatGPT search, Copilot). Optional: Yandex Webmaster. No repo change needed if verified by DNS; if they prefer meta tags, add them to `index.html` (site-wide head, alongside `og:site_name`).
2. **Create/claim a Google Business Profile** for the Qalyub factory (category e.g. "Plastic bag supplier"/"Packaging supplier", same NAP as the site). For "مصنع أكياس بلاستيك قليوب/القليوبية/القاهرة" searches the Map Pack is the biggest single lever. Then put its URL in `sameAs` and `hasMap` (see P1-4).
3. **Take down the stale Lovable deployment** `barakah-plastic-web.lovable.app`: unpublish it in the Lovable project settings (or, if it must stay, republish it from the current code so it carries the `https://elbarakaplast.com/...` canonicals). Check `site:barakah-plastic-web.lovable.app` in Google and, once verified in GSC, use the Removals tool only after it 404s. No repo file change.

### P1 – high impact code changes
4. **`src/utils/seo.ts` → `productJsonLd`**: add `offers` (Offer/AggregateOffer with `priceCurrency: 'EGP'`, price/lowPrice from the owner, `availability: 'https://schema.org/InStock'`, `seller: { '@id': ORG_ID }`, `url`) – this clears the GSC "Either offers, review or aggregateRating" error. Needs a real price from the owner (store it on each product in `src/constants/products.ts`, e.g. `priceFrom`). If the owner refuses to publish prices, document the accepted GSC error instead.
   Same file → `homeJsonLd`: add `sameAs: [facebook, instagram, GBP URL]`, `geo: { '@type': 'GeoCoordinates', latitude, longitude }`, `priceRange` (e.g. `'$$'` or an EGP range), `address.postalCode`; replace `hasMap` with the GBP place URL; add `alternateName` to the `WebSite` node. Put the new facts in `src/constants/company.ts` (where `COMPANY_ADDRESS`, `COMPANY_MAPS_URL` live).
5. **Product titles** – `productTitle` in `src/utils/seo.ts`: use the spare 15–30 chars, e.g. `` `${name} بالجملة من المصنع – طباعة بشعارك | البركة بلاست` `` or per-product SEO titles (add an optional `seoTitle` field on products in `src/constants/products.ts`), e.g. `شنط قماش مطبوعة بشعارك بالجملة من المصنع | البركة بلاست`. Keep ≤ ~60 chars.
6. **Thin product pages** – `src/constants/products.ts` (+ `src/components/products/detail/*`): add per-product unique content from the owner: real sizes/dimensions table, thickness in microns, colours, print methods, typical customers/uses, a 3–5 item product FAQ, lead time, and real client examples. Target 400–600 unique words per product. Don't invent specs.
7. **Home H1** – `src/components/Hero.tsx` lines 23–33: make the H1 carry the main keyword, e.g. move the eyebrow phrase into the H1 (`مصنع شنط وأكياس بلاستيك مطبوعة بشعارك` as H1, keep the slogan as a visually large `<p>`), or append a keyword line inside the H1. Update DESIGN.md if the look changes.
8. **Caching for Core Web Vitals** – `vercel.json`: add a `headers` block: `/assets/(.*)` → `Cache-Control: public, max-age=31536000, immutable`; `/images/(.*)`, `/logo.png`, `/icon-*.png` → e.g. `public, max-age=604800, stale-while-revalidate=86400` (keep HTML at `max-age=0, must-revalidate`, and don't cache `/og-image.jpg` long since it is replaced in place). Also add `"trailingSlash": false` so `/products/1/` 308s to `/products/1`.
9. **Heavy home image** – `public/images/01_شنط_مطبوعة_بشعارك_1x1.jpg` (482 KB) is the product 1 card image (`image` in `src/constants/products.ts` line 11): convert to WebP (~40 KB like the others), and ideally give it an ASCII filename (e.g. `printed-plastic-bags.webp`).
10. **IndexNow** – add a key file `public/<key>.txt` containing the key, and a small post-deploy step (e.g. `scripts/indexnow.ts`, run manually or from a GitHub Action after Vercel deploys) that POSTs the sitemap URLs to `https://api.indexnow.org/indexnow`. (Do not run from inside `npm run build`: preview builds would ping too.)

### P2 – worthwhile polish
11. **Image alt text** – `src/components/products/detail/ImageGallery.tsx:103`: give thumbnails a real alt (from `PRODUCT_IMAGE_ALTS` or `` `${productName}: صورة ${i+1}` ``), or ensure every gallery image is also rendered once with alt; and in `src/components/products/ProductCardLink.tsx` consider `alt={product.name}` (the card's link text would then include it; acceptable). Add `width`/`height` to `LazyImage` usages and the header logo `<img>` (Navbar) to avoid CLS.
12. **Per-product og:image** – `src/pages/ProductDetails.tsx` Helmet: set `og:image`/`twitter:image` to a 1200×630 crop of the product photo (e.g. `public/images/og/product-<id>.jpg`), and remove the site-wide `og:image*`/`twitter:image` from `index.html` only if you also add them to `src/pages/Index.tsx` (otherwise you get two og:image tags).
13. **Sitemap** – `scripts/generate-sitemap.ts`: add `<lastmod>` (a per-product `updated` date in `products.ts`, or the build date for `/`), and the image namespace with `<image:image><image:loc>` for each product's photos (percent-encode the Arabic filenames).
14. **FAQPage JSON-LD** – `src/utils/seo.ts` (new `faqJsonLd`) fed from the same Q&A data used by `src/components/Faq.tsx` (move the Q&As to a constant so text and markup can't drift); add it to `homeJsonLd`'s `@graph`. Benefit: Bing/AI answers, not Google rich results.
15. **Keyword-bearing URLs** – optional migration to slugs: add `slug` to each product in `src/constants/products.ts`, route `/products/:slug` in `src/App.tsx`, `getProductBy...` in `src/utils/productUtils.ts`, routes in `scripts/prerender.ts`, `productUrl` in `src/utils/seo.ts`, `scripts/generate-sitemap.ts`, `public/llms.txt`, and 308 `redirects` in `vercel.json` from `/products/1`…`/products/5`. Do it early or not at all.
16. **Tashkeel** – product 1 name `شُنط مطبوعة بشعارك` (`src/constants/products.ts` line 8): drop the damma (`شنط`) so title/H1/anchors match typed queries exactly.
17. **Descriptions** – `src/utils/seo.ts`: run `HOME_DESCRIPTION` through `clip()` or shorten to ≤155 chars; shorten product 4's suffix so `clip()` doesn't end it with `…مع توصيل لكل…` (e.g. shorter suffix like `اطلب عرض سعر من المصنع مباشرة.`).
18. **`gptengineer.js` in production** – `index.html`: the Lovable editor script loads from `cdn.gpteng.co` on every live page. It is marked "do not remove" (needed for Lovable editing); if Lovable is no longer used for editing, removing it saves a third-party request. Owner decision.
19. Minor: `/404` returns 200 (noindex, harmless); HSTS could add `includeSubDomains; preload` (via `vercel.json` headers) once www/subdomains are confirmed HTTPS-only; `public/robots.txt` could add `Disallow: /api/`.

## 9. What's already right (don't break it)
- Prerendered HTML for every route with unique title/description/canonical/OG/JSON-LD; Googlebot gets full content without JS.
- Real 404s with noindex for unknown paths; `/index.html` and `.html` URLs 308 to clean URLs; http→https and `.vercel.app`→apex 308s.
- One H1 per page; logical H2/H3 hierarchy; visible breadcrumb + BreadcrumbList; strong internal linking (home → all products twice, footer → all products, related-products on each product page).
- robots.txt open, sitemap complete for the 6 indexable URLs, llms.txt present.
