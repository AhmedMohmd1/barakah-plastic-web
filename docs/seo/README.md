# SEO audit and action plan: elbarakaplast.com (2026-12-21)

Four audits of the live site ran in parallel. Each has a detailed report in this folder:

| Report | Covers |
|---|---|
| [technical.md](technical.md) | Status codes, redirects, titles, canonicals, structured data, sitemap, images, verification |
| [keywords-and-content.md](keywords-and-content.md) | Egyptian keyword map, competitors, page-by-page copy, new pages, exact titles and descriptions |
| [listings-and-local.md](listings-and-local.md) | Search Console, Bing, Yandex, Google Business Profile, directories, reviews, backlinks, week-by-week checklist |
| [performance.md](performance.md) | Lighthouse, Core Web Vitals, page weight, caching, mobile usability |

## Status on 2027-01-01

The audit below is from 2026-12-21. Since then:

| Item | Now |
|---|---|
| Google Search Console | Verified by the meta tag in `index.html` (don't remove it) |
| Google Business Profile | Exists; linked as `COMPANY_MAPS_URL` and in `sameAs` |
| Facebook page, Yellow Pages Egypt | Exist; both are in `sameAs` (`COMPANY_PROFILES` in `src/constants/company.ts`) |
| Pages | 5 products, 3 use-case pages and 3 guides, each in Arabic and English with hreflang links |
| `Product` structured data | Only on cloth bags, the one product with a public price. The others have none, on purpose |
| Visitor tracking | Google Tag Manager, with events for WhatsApp clicks and delivered forms |
| `gptengineer.js`, Google Fonts | Removed; the fonts are our own files |
| Still missing | `geo` and `priceRange` in the structured data, prices for the other four products, restaurant and supermarket pages |

Not checked for this update: Bing Webmaster Tools, the old Lovable copy, GitHub Pages and the other
directories. How the site works today is in [CLAUDE.md](../../CLAUDE.md).

## Where the site stood on 2026-12-21

**The technical base is good.** Every page is prerendered, so search engines get the full HTML. Each page has one title and one canonical. Unknown URLs return a real 404. Lighthouse gives 100 for SEO and accessibility and 95–100 for performance.

**What holds rankings back is not the code:**
1. **Search engines barely know the site exists.** It isn't verified in Google Search Console or Bing, and there is no Google Business Profile. A search for "البركة بلاست قليوب" found nothing about the business.
2. **The pages are thin.** Each product page has about 60–90 words of its own; the rest is shared header, footer and order terms. Buyers search for sizes, thickness, materials and prices, and the site says little about any of them.
3. **Directories own the search results.** For almost every Arabic query, yellowpages.com.eg, Jumia, Amazon.eg and small shops take the top spots, and no strong factory site ranks. Specific, detailed pages can win here.

## Action plan

### Step 1: get listed (owner, week 1, about 5 hours). The biggest gain.
Details: [listings-and-local.md §6](listings-and-local.md).
1. **Google Search Console.** Add a **Domain** property for `elbarakaplast.com` and verify it with a DNS TXT record. The DNS is managed by Vercel (Domains → elbarakaplast.com → DNS Records), not Hostinger. Then submit `https://elbarakaplast.com/sitemap.xml` and request indexing for the 6 URLs.
2. **Bing Webmaster Tools.** Use "Import from Google Search Console". Bing also feeds Yahoo, DuckDuckGo and Ecosia.
3. **Google Business Profile.** This is the single most important item for local searches such as "مصنع أكياس بلاستيك قليوب". Claim or create it, pick the categories, add photos and products, and verify it, usually by video. Then put its link in `COMPANY_MAPS_URL`.
4. **Unpublish the old Lovable copy** at `barakah-plastic-web.lovable.app`. It is a stale duplicate of the site.
5. **Check GitHub Pages on the repo** (Settings → Pages). A Pages deployment from `main` exists. If it is on and not used, turn it off; it may publish a second, broken copy.
6. **IndexNow is done.** Bing and Yandex are notified after each production deploy (see `scripts/indexnow.mjs`).

### Step 2: quick code fixes (developer, needs no owner input)
**Done 2026-12-21**, together with step 3:
- Titles, descriptions and H1s are rewritten.
- Every product photo has alt text.
- The home page has `FAQPage` markup.
- The sitemap has `<lastmod>` and image entries.
- `vercel.json` has `trailingSlash: false` and cache headers.
- Card images use the WebP crops, and the gallery photo is fetched first. The JPEGs are WebP, the thumbnails are 160 px, and the logo is 5 KB.

Still open:
- **`geo` and `priceRange`** wait on the owner. `sameAs` was added later (see the status table).
- **Per-product `og:image` was left out on purpose.** It would replace the banner preview with square product photos.

The original list:
- **New titles, descriptions and H1s.** The home H1 should contain the keyword. Product 1's title should contain "بلاستيك". Product 4's description is cut off mid-sentence, and the home description is too long. The exact copy is in [keywords-and-content.md §4](keywords-and-content.md).
- **Descriptive alt text** on the home product cards and the gallery thumbnails (`ImageGallery.tsx`).
- **LocalBusiness JSON-LD:** add `sameAs` (social and Google profile links), `geo` and `priceRange` in `src/utils/seo.ts`. Add `FAQPage` markup for the FAQ.
- **Sitemap:** add `<lastmod>` and image entries in `scripts/generate-sitemap.ts`.
- **`vercel.json`:**
  - `"trailingSlash": false`, because `/products/1/` currently returns 200 instead of redirecting.
  - Long-cache headers for `/assets/*`, which are all sent with `max-age=0` today.
- **Speed: product-page LCP on mobile is 2.8 s, over the 2.5 s limit.**
  - Use the existing `slides/product-<id>-*.webp` crops for the home cards, which saves about 600 KB.
  - Give the main gallery image `fetchpriority="high"`.
  - Convert the 450–485 KB JPEG thumbnails to WebP.
  - Make a small logo file; `logo.png` is 167 KB and shown at 93×40.
- **Per-product link-preview image** (`og:image`), so a shared product link shows that product.

### Step 3: keyword URLs (developer, do early or not at all)
**Done 2026-12-21.** The old numeric URLs 308-redirect to the new ones.

Move `/products/1`–`5` to `/products/printed-plastic-bags`, `/products/soft-bags`, `/products/cloth-bags`, `/products/cellophane-bags` and `/products/ziplock-bags`, with 301 redirects from the old URLs.

### Step 4: facts from the owner (one message)
Most of the remaining ranking gains depend on real data. The full list is in [keywords-and-content.md §3.6](keywords-and-content.md):
- sizes in cm and thickness in microns;
- material (HDPE/LDPE);
- maximum print colours, digital vs flexo, and the plate cost;
- bags per kilo;
- handle types and colours;
- whether non-woven, T-shirt or courier bags are made;
- food safety;
- whether a "starting from" price can be published;
- factory visits and pickup;
- permission to name clients.

A published price also fixes the `Product` structured data. Google currently treats it as invalid because it has no `offers`.

### Step 5: more content (developer, after step 4)
**Partly done 2026-12-26.** Built from facts already on the site: three use-case pages (pharmacies, clothing stores, online stores), three guides (prices, bags per kilo, soft vs plastic vs cloth), and a longer section with questions on every product page. The bags-per-kilo guide uses calculated figures, not factory data. Cloth bags now have `offers` in their structured data, from the owner's published price list. Restaurant and supermarket pages still wait for the owner's confirmation, and the other four products still have no public price.

- Expand each product page to 400–700 words of its own, with a spec table and product FAQ.
- **Use-case pages:**
  - Can be built now: pharmacies, clothing stores, online stores.
  - Need the owner's confirmation first: restaurants, supermarkets.
- **Guides under `/guides`:**
  - Can be written now: prices without numbers, soft vs plastic vs cloth, virgin vs mixed plastic, how to prepare a logo for print.
  - Need the owner's data first: bags per kilo, sizes, digital vs flexo.
- **No per-city pages.** They would be thin doorway pages. Local reach comes from the Business Profile and directories.

### Step 6: directories, reviews, social (owner, ongoing, 1–2 hours a week)
- **Directories:**
  - Free: Yellow Pages Egypt, MadeInEgypt.com, Kompass.
  - For leads: dubizzle.
  - Industry bodies: the Chamber of Chemical Industries' plastics division, EPEMA.
  - Skip Alibaba and TradeKey: too expensive or not worth it.
- **Reviews:** ask every delivered customer for a Google review over WhatsApp, and reply to every review. Never buy reviews or filter them.
- **Name and contact details:** use exactly the same name, address and phone everywhere. Copy them from [listings-and-local.md §0](listings-and-local.md).

### Step 7: measure
After 4–6 weeks, review the Search Console queries for each page. Strengthen pages that sit at positions 8–20.

## What the audits could not check
- **Search location:** keyword research ran on a US search engine, not google.com.eg, with no volume data. Confirm priorities in Search Console and Google Trends.
- **`gptengineer.js`:** this Lovable script was blocked during the speed test, so its cost wasn't measured. It was removed on 2026-12-21 at the owner's request.
- **Hosts this session couldn't reach:** `www.elbarakaplast.com` and the lovable.app copy.
