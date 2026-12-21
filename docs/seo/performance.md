# elbarakaplast.com: page speed, Core Web Vitals and mobile usability audit

Date: 2026-12-21. Live site (production build deployed 2026-12-21 11:00 UTC, matches repo HEAD `b4c20fb`).
Tools: Lighthouse 13.9.1 (headless Chromium 1243, default simulated throttling: mobile = Moto G Power on slow 4G, desktop preset), Playwright at 390x844 DPR 1, curl for headers. One Lighthouse run per URL/preset, so expect ±3-5 points of run-to-run variance.


## Things that skew these results

- **cdn.gpteng.co was blocked** by this session's network policy (`gptengineer.js` failed with `ERR_TUNNEL_CONNECTION_FAILED`). Effects: the only Best Practices failure (`errors-in-console`, 96 instead of 100) comes from this block. It is not a real-world failure. The script's real download and run cost could not be measured, so the real-world numbers will be slightly worse than these.
- All traffic went through an HTTPS proxy. Lighthouse's simulated throttling models the network, so scores are comparable to PageSpeed Insights, but the TTFB figures (10-20 ms, Vercel edge HIT) are optimistic.
- Lab data only. There is no CrUX field data, because the site is too new and has too little traffic. Check PageSpeed Insights or Search Console's Core Web Vitals report after a few weeks of traffic.

## Scores

| URL | Preset | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS | Speed Index | TTI |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | **99** | 100 | 96* | 100 | 1.6 s | 1.6 s | 70 ms | 0 | 1.6 s | 2.4 s |
| / | desktop | **100** | 100 | 96* | 100 | 0.5 s | 0.5 s | 0 ms | 0 | 0.5 s | 0.5 s |
| /products/1 | mobile | **95** | 100 | 96* | 100 | 1.6 s | **2.8 s** | 30 ms | 0.021 | 1.6 s | 3.3 s |
| /products/1 | desktop | **100** | 100 | 96* | 100 | 0.5 s | 0.7 s | 0 ms | 0.001 | 0.5 s | 0.7 s |

\* Only failure: `errors-in-console`, caused by the blocked gptengineer.js (see above).

The site is already fast. All Core Web Vitals are "good" except the mobile LCP on product pages: 2.8 s is in the "needs improvement" band (the "good" threshold is 2.5 s). The SEO and Accessibility categories have **no failing audits** on either page or preset.

## LCP elements

- **Home**: hero slide 1, `<img src="/images/slides/product-1-800.webp" … fetchpriority="high" loading="eager" width=800 height=600>`. It is preloaded from `index.html`, discoverable in the initial HTML, and has high fetch priority. Every LCP-discovery check passes. Breakdown (mobile): TTFB 68 ms, load delay 36 ms, load 34 ms, **render delay 269 ms**. The render delay is the main-thread and render-blocking CSS wait, mostly the Google Fonts CSS (see below). At 390 px the hero image sits at y≈730, so on phones it is only partly above the fold.
- **Product page** (/products/1): the gallery main image `<img src="/images/plasticbag2.webp">` (1024x1024, 39 KB). Lighthouse's `lcp-discovery-insight` **fails**: the image has no `fetchpriority="high"` and loads at Medium priority. It also competes for bandwidth with a 485 KB JPEG thumbnail and the 167 KB logo, both fetched at the same priority. That is why mobile LCP is 2.8 s.

## Page weight and largest resources

Home (mobile): 30 requests, **1,120 KiB** total. Product 1: 28 requests, **1,088 KiB**. About 70% of the weight is images that are far larger than they are displayed:

| Resource | Transfer | Natural size | Displayed at (390 px) | Where |
|---|---|---|---|---|
| `/images/01_شنط_مطبوعة_بشعارك_1x1.jpg` | **483 KB** (JPEG) | 1024x1024 | 358x269 card | product 1 card (home, related row) |
| `/images/صيدليات_الصيرفي_النسخة_النهائية.jpg` | **485 KB** (JPEG) | 1024x1024 | **76x76 thumbnail** | /products/1 gallery |
| `/images/ROJADA_النسخة_النهائية.jpg` | **453 KB** (JPEG) | 1024x1024 | 76x76 thumbnail | /products/2 gallery |
| `/logo.png` | **167 KB** (PNG) | 1200x518 | **93x40** (navbar), 102x44 (footer) | every page, twice |
| `/images/softbag2.webp` | 129 KB | 954x1280 | 76x76 thumbnail | /products/2 gallery |
| `/images/solfan1.webp`, `canvas.webp`, `softbagsCover.webp`, `ziplock-bag-2.webp` | 31-44 KB each | 1080x1080 | 358x269 card | product cards |

Lighthouse `image-delivery-insight` estimates savings of **633 KiB on home mobile, 729 KiB on home desktop, 773 KiB on product 1 mobile**. `unsized-images` also fails: the card images and the gallery images have no `width`/`height`. Their wrappers use `aspect-[4/3]`, so there is no real layout shift on the home page.

## JavaScript bundles (live)

| Chunk | Raw | Brotli transfer | Notes |
|---|---|---|---|
| `router-DoNrN5QV.js` | 160 KB | 54 KB | Contains react + react-dom + react-router. The `vendor` manualChunk was merged into it. Its run on hydration is the longest task (194 ms mobile). |
| `index-BpXTYQPp.js` | 113 KB | 36 KB | App and home page |
| `RequestQuoteModal-Cn8xy-f_.js` | 95 KB | 32 KB | Prefetched on idle. Lighthouse flags 28 KB as unused (it is the lazy modal, by design) |
| `utils-BE--XKwP.js` | 22 KB | 7.5 KB | |
| `icons-C59-l7-f.js` | 6 KB | 2.8 KB | |
| `button-*.js` | 3.6 KB | 1.7 KB | |

The initial JS is about 100 KB brotli. TBT is 70 ms on mobile and 0 on desktop, and there is no legacy-JS or duplicate-module flag. The main thread uses 1.3 s on mobile in total: Other 505 ms, Style & Layout 336 ms, Script 313 ms. `unused-javascript` lists only the prefetched quote-modal chunk, which fetches about 470 ms into the load because `requestIdleCallback(…, {timeout: 4000})` fires early on an idle page. This is a small cost on metered mobile data, not a CWV problem.

CSS: `index-CeiMtAAV.css` is 52.8 KB raw and 10.9 KB brotli. `unused-css-rules` passes.

## Render-blocking resources

| Resource | Est. savings (mobile) | (desktop) |
|---|---|---|
| `fonts.googleapis.com/css2?family=Cairo…&family=Tajawal…` | **~790 ms** | ~240 ms |
| `/assets/index-CeiMtAAV.css` | ~150 ms | 0 |

The Google Fonts stylesheet is a render-blocking request to a third origin (DNS + TLS), and it chains to 6 woff2 files on a fourth origin (fonts.gstatic.com). Lighthouse also reports the `preconnect` to fonts.googleapis.com as **"Unused preconnect"**: it lacks a matching `crossorigin` usage, so the stylesheet request opens a new connection anyway (~180 ms est. LCP saving).

## Font loading

- 6 font files, **~104 KB** in total: Cairo (variable) Arabic 34 KB + Latin 31 KB, and Tajawal 400/700 × Arabic/Latin, about 9-10 KB each. All use `display=swap` (`font-display` audit passes). The fonts load at VeryHigh priority at about 370 ms.
- The swap causes a small reflow: the product-page CLS of 0.021 is the gallery block (`div.relative.group`) moving when the heading and intro text above it re-wrap in Cairo/Tajawal.
- Google Fonts responses can't be given long cache lifetimes or preloaded from the HTML easily, because the woff2 URLs are versioned by Google.

## Caching headers (big gap for repeat visits)

Every response, including content-hashed bundles, has:

```
cache-control: public, max-age=0, must-revalidate
```

This applies to `/assets/index-*.js`, `/assets/*.css`, `/images/**`, `/logo.png`, `/og-image.jpg` and the HTML. The CDN caches them at the edge (`x-vercel-cache: HIT`), but **browsers revalidate every asset on every visit**: about 25 conditional requests, each a round trip, on a repeat visit or when moving from the home page to a product page. Lighthouse 13's `cache-insight` reported no items here, but the headers are unambiguous. `vercel.json` only has `{"cleanUrls": true}`.

Other headers: brotli compression is on for HTML, JS and CSS. HSTS is `max-age=63072000` without `includeSubDomains`/`preload`. There is no CSP, no COOP and no frame-ancestors/X-Frame-Options. These are informational only and none of them affects ranking.

## gptengineer.js (Lovable)

`<script src="https://cdn.gpteng.co/gptengineer.js" type="module">` is in every page (`index.html` line 39, kept by `scripts/prerender.ts`). It is a module script, so it does not block rendering. Its costs are a DNS and TLS connection to a fourth third-party origin on every page view, the download and run of a script that exists only to support Lovable's visual editor, and a console error whenever the CDN is unreachable (it failed here). The site is now built and deployed by Vercel from GitHub, not by Lovable. I could not measure its size because the host was blocked.

## Mobile usability (Playwright, 390x844, DPR 1, iPhone UA, touch)

- Viewport meta: `width=device-width, initial-scale=1.0`. Correct.
- **No horizontal overflow** on `/`, `/products/1` or `/products/2`: `scrollWidth` is 390, no element extends past the viewport outside a scroll container, and `scrollTo(500,0)` leaves `scrollX` at 0.
- **No text under 12 px** on any page. Lighthouse `font-size` passes.
- Lighthouse `target-size` passes. Playwright found only three inline text links 16 px tall in the Contact section: the phone `01009923040`, `info@elbarakaplast.com` and "نموذج طلب عرض السعر". Inline links in a sentence are exempt from WCAG 2.5.8, but phone and email are primary tap actions on mobile, so padding them to 44 px tall would help. The 1x1 "تخطَّ إلى المحتوى" skip link is visually hidden by design.
- The screenshot shows a correct RTL layout: navbar, eyebrow, H1 with the orange ink underline, a full-width CTA pair, the facts list, the hero slider and the fixed mobile dock. The product page shows breadcrumbs, H1, intro, gallery with arrows, zoom and thumbnails, and the dock. Nothing overlaps or is clipped. The dock covers the bottom ~70 px of the viewport, which is expected for a fixed bar.
- `html` has `scroll-behavior: smooth` (fine, and it has a reduced-motion fallback per DESIGN.md).

## SEO-category audits

All pass on both pages and both presets: document title, meta description, HTTP 200, crawlable links, `robots.txt` valid (allows all, lists the sitemap), canonical valid, `hreflang` n/a, image alts, `lang="ar"`, link text, tap targets and font size. `www.` 308-redirects to the apex.

## Prioritized fixes (exact files)

**1. Shrink product-card images: about 600 KB saved on the home page and about 450 KB on product pages.** [High impact, easy]
- `src/components/products/ProductCardLink.tsx`: point the card at the existing 4:3 crops `/images/slides/product-<id>-480.webp` and `-800.webp`. DESIGN.md says each slide "is a 4:3 crop of the product's card image", so they are the same crop the card shows, and the browser already has them cached from the hero slider. Use `srcSet="…-480.webp 480w, …-800.webp 800w"`, `sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"` (adjust to the grid), and `width={800} height={600}`. Check visually that the slide crop matches the old `object-bottom` crop.
- `src/components/ui/lazy-image.tsx`: add optional `srcSet`, `sizes`, `width` and `height` props, passed through to `<img>`, plus `decoding="async"`. This also clears `unsized-images`.
- This removes the 483 KB `01_شنط_مطبوعة_بشعارك_1x1.jpg` from the home page entirely.

**2. Fix the product-page LCP (2.8 s → about 1.8 s expected on mobile).** [High impact, easy]
- `src/components/products/detail/ImageGallery.tsx`:
  - On the main `<img>`, add `fetchPriority={selectedImage === 0 ? 'high' : undefined}`, `width={1024} height={1024}` and `decoding="async"`.
  - On the thumbnail `<img>`s, add `loading="lazy"`, `decoding="async"`, `width={80} height={80}`, and serve small thumbnails such as `public/images/thumbs/<name>-160.webp` (about 5 KB each) instead of the 1024 px originals.
  - Optionally add a `<link rel="preload" as="image" fetchpriority="high">` for `product.images[0]` in `src/pages/ProductDetails.tsx`'s `<Helmet>`, so it lands in the prerendered head.
- Convert the three 1024 px JPEGs (`public/images/01_شنط_مطبوعة_بشعارك_1x1.jpg`, `صيدليات_الصيرفي_النسخة_النهائية.jpg`, `ROJADA_النسخة_النهائية.jpg`, 450-485 KB each) to WebP at 800 px (about 40-60 KB each), resize `softbag2.webp` (129 KB), and update the paths and the `PRODUCT_IMAGE_ALTS` keys in `src/constants/products.ts`. Consider ASCII filenames for the new files.
- When a product's main image changes, regenerate `public/images/slides/product-<id>-{480,800}.webp` (per CLAUDE.md).

**3. Replace the 167 KB logo in the navbar and footer.** [High impact, trivial]
- Export `public/logo-240.webp` (or an optimized PNG or SVG) at about 240x104, about 5-8 KB.
- Use it in `src/components/Navbar.tsx:86` (also add `width`/`height`, which are currently missing) and `src/components/Footer.tsx:53`.
- Keep `/logo.png` for the Organization JSON-LD (`src/utils/seo.ts:50`). Google wants a logo of at least 112 px, and the large file is fine there.

**4. Self-host the fonts (removes the ~790 ms render-blocking estimate on mobile and two third-party origins).** [Medium-high impact, moderate]
- Download the Cairo (variable, Arabic + Latin) and Tajawal 400/700 woff2 files into `public/fonts/` or add `@fontsource-variable/cairo` and `@fontsource/tajawal`, and declare `@font-face` with `unicode-range` and `font-display: swap` in `src/index.css`.
- Remove the Google Fonts `<link>`s and the two `preconnect`s from `index.html` (lines 7-12).
- Add `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the Cairo Arabic file only (headings and LCP text).
- Optionally add `size-adjust`/`ascent-override` fallback faces to remove the 0.021 product-page CLS.
- Update DESIGN.md and CLAUDE.md, which say `index.html` loads the fonts.
- Lower-effort alternative: keep Google Fonts but load the stylesheet non-blocking (`media="print" onload="this.media='all'"` plus `<noscript>`).

**5. Add long-lived cache headers.** [Medium impact for repeat visits and page-to-page navigation, trivial]
- `vercel.json`: add a `headers` block:
  - `/assets/(.*)` → `public, max-age=31536000, immutable` (content-hashed by Vite).
  - `/fonts/(.*)` → the same, if self-hosted.
  - `/images/(.*)` and `/logo(.*)` → `public, max-age=86400, stale-while-revalidate=604800`. These are not hashed, so keep them short or add hashes or `?v=`.
- Leave HTML, `/sw.js`, `/robots.txt`, `/sitemap.xml` and `/og-image.jpg` at the default.

**6. Decide on `gptengineer.js`.** [Low-medium impact, needs the owner's decision]
- `index.html` lines 38-39 carry a comment saying not to remove the tag, so this needs the owner's decision.
- If the Lovable editor is no longer used (production is Vercel from GitHub), remove the tag and the comment. That saves a third-party connection and script on every page.
- If the Lovable editor is still used, load the script only when the page runs inside an iframe (`window.self !== window.top`) with a tiny inline loader.

**7. Defer the quote-modal prefetch.** [Low impact]
- `src/components/LazyRequestQuoteModal.tsx:13-18`: prefetch on first `pointerdown`, `focusin` or `touchstart` on a quote CTA, or after `load` + 3-5 s, instead of `requestIdleCallback` with a 4 s timeout. That avoids 32 KB of mostly unused JS on every visit by visitors who never open the form.

**8. Make the contact links bigger tap targets.** [Low]
- `src/components/Contact.tsx`: give the phone and email links `inline-block py-3` or similar, so they have a 44 px tap area.

**9. Clean up.** [No user impact, repo hygiene]
- Unreferenced files in `public/`: `lovable-uploads/2e4ebc83-….png` (167 KB duplicate of the logo), `images/hero-480.webp`, `hero-800.webp`, `canvas-480/800.webp`, `plasticbag-480/800.webp`, `plasticbag.webp`, `softBag1-480/800.webp`, `ziplockBag-480/800.webp` and `softbags3.webp`. `softBag1.webp` is referenced only in a commented-out line.
- `vite.config.ts`: the `vendor` manual chunk ends up merged into `router-*.js`. This is harmless; rename or drop the entry if it confuses anyone.

**10. Optional security headers** (not ranking factors): HSTS `includeSubDomains; preload`, `X-Content-Type-Options`, `Referrer-Policy`, and a frame-ancestors CSP, via `vercel.json` `headers`.

Expected result after fixes 1-5: page weight about 1.1 MB → about 300 KB on both templates, product-page mobile LCP inside the "good" band, mobile Performance 99-100 on both templates, and much faster repeat and internal-navigation loads.
