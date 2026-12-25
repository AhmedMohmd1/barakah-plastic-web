# Keyword & content SEO audit: elbarakaplast.com

Date: 2026-12-21. Scope: keyword targeting and on-page content only (technical, off-page and local listings are covered by other audits). Read-only: nothing was changed, committed or submitted.

**Method and limits**
- I fetched the live prerendered HTML of `/` and `/products/1`–`/products/5` with curl and read the source (`src/constants/products.ts`, `company.ts`, `utils/seo.ts`, `Faq.tsx`, `Hero.tsx`, `FactoryProof.tsx`, `HowItWorks.tsx`, `Products.tsx`, PRODUCT.md, `llms.txt`).
- I ran competitor and SERP research with a web search tool that is **US-based, not google.com.eg**. It shows who ranks broadly, but it is not an Egyptian Google results page. I had **no keyword-volume tool**, so priorities below come from commercial intent and what the results show, not measured search volumes. Before building pages, check them in Google Search Console (Performance → Queries, once the site has a few weeks of data), Google Keyword Planner (location Egypt, language Arabic) and Google Trends (Egypt).
- Facts marked **[OWNER]** must come from the owner. PRODUCT.md rule 2 says never invent prices, capacity, certifications, client names or testimonials, and that rule applies to everything below.

---

## 0. Summary of findings

1. **The site targets its keywords well, but it has very little text.** Titles are clean and unique, there's one H1 per page, and every page has prerendered body text. But each product page has only **about 60–90 words of its own**. Everything else is navbar, footer and the shared order facts. Home has about 900 words in total. Google has little to rank these pages on for anything beyond the brand name.
2. **The home H1 has no keyword.** The H1 reads `كل شنطة بتخرج من محلك إعلان يحمل شعارك`, a slogan. The keyword phrase ("مصنع شنط … قليوب") sits only in the eyebrow `<span>`.
3. **The home page and product 1 compete for the same query.** Home title "مصنع شنط وأكياس بلاستيك مطبوعة بالجملة" and product 1 title "شُنط مطبوعة بشعارك بالجملة" both target *شنط بلاستيك مطبوعة*. Product 1 doesn't even contain the word **بلاستيك** in its title or H1.
4. **There are no specifics, and specifics are what buyers search for.** The site has no sizes in cm, no thickness in microns, no HDPE/LDPE material names (except "منخفضة الكثافة" on soft bags), no handle types (يد مقصوصة / فانلة / يد لوب), no maximum number of print colours, no bags-per-kilo figure and no price signal. The one competitor content page that showed up (palastic.com, "الشنط البلاستيك المطبوعة") has a sizes × microns × colours table.
5. **Some meta descriptions are too long or cut off.** Home is 162 characters (over 155). Product 4 is cut by `clip()` and ends in "…توصيل لكل…". Product 3 is 158.
6. **The URLs carry no keywords:** `/products/1`…`/products/5`.
7. **Directories and marketplaces own the results.** Almost every Arabic query I ran (مصنع شنط بلاستيك مطبوعة، أكياس بلاستيك بالجملة، طباعة شنط، شبرا الخيمة…) returned **yellowpages.com.eg** keyword pages. Next came Jumia/Amazon.eg/OpenSooq retail listings, then small packaging shops (ikhlaspack.com, elsalhia.com, saheb-elsaada.com) and one content page (palastic.com). I found **no strong specialist manufacturer website** ranking for these queries, so a factory site with deep, specific content is competing against weak pages. A search for "البركة بلاست قليوب شنط" returned **nothing about the business**: the brand isn't visible in search yet.
8. **"شنط قماش" is ambiguous.** The site sells **100% cotton** bags. Many Egyptian searches for شنط قماش mean **non-woven (سبونبوند / غير منسوج)** bags. The page should say "قطن / كانفاس" clearly, and the owner should say whether they also make non-woven bags (see §5). **Updated 2026-12-25:** the owner's price list and photos show the cloth bags are non-woven (غير منسوج), not cotton. The page now says so; ignore the cotton/canvas wording and keywords in this report.

---

## 1. Keyword map (Egyptian market)

Notes on how people search:
- Egyptians say **شنط/شنطة** for carrier bags (with handles) and **أكياس/كيس** for packaging (سلوفان، زيبلوك، أكياس تغليف). **نايلون** is the everyday word for plastic (أكياس نايلون، شنط نايلون). People write **بالجملة / جملة**, **بالاسم / باللوجو / بالشعار / بشعار المحل**, **مطبوعة / مطبوع / طباعة**.
- Buyers think **per kilo**: "سعر كيلو الشنط"، "الكيلو كام شنطة".
- Material terms used locally: **بيور / خام / بكر** (virgin) vs **مخلوط / معاد تدويره**, **هاي (HDPE)** vs **لو / سوفت (LDPE)**.
- Handle and shape terms: **شنط فانلة** (T-shirt bags), **شنط يد مقصوصة / بوكسر** (die-cut), **شنط بيد / يد لوب** (loop handle), **شنط بيد مدمجة**.
- Arabic queries rarely include diacritics. Drop the damma in "شُنط" from titles and H1s; keep text plain.

Priority legend: **P1** = high commercial intent, a page exists or is essential; **P2** = worth a new page; **P3** = long-tail, handle inside existing pages.

### Group A: Brand and factory (navigational / commercial). Target: **Home `/`**
| Keyword (AR / EN) | Pri |
|---|---|
| البركة بلاست، البركه بلاست، El Baraka Plast، Baraka Plast | P1 |
| مصنع شنط بلاستيك، مصنع أكياس بلاستيك، مصنع اكياس نايلون | P1 |
| مصنع شنط بلاستيك مطبوعة، مصنع أكياس بلاستيك مطبوعة | P1 |
| مصنع شنط بلاستيك في القليوبية / قليوب / شبرا الخيمة / القاهرة | P1 |
| مصانع أكياس بلاستيك في مصر | P2 |
| plastic bags factory Egypt, plastic bag manufacturer Cairo, printed plastic bags Egypt | P3 (one English mention in llms.txt/JSON-LD is enough; see §3.5) |

### Group B: Printed plastic bags, the core product. Target: **Product 1**
| Keyword | Pri |
|---|---|
| شنط بلاستيك مطبوعة، شنط مطبوعة، شنط بلاستيك مطبوعه | P1 |
| شنط بلاستيك بالاسم، شنط باسم المحل، شنط بلاستيك بشعار، شنط بلاستيك باللوجو | P1 |
| طباعة على الشنط البلاستيك، طباعة شنط بلاستيك، طباعة اكياس بلاستيك | P1 |
| أكياس بلاستيك مطبوعة بالجملة، اكياس نايلون مطبوعة | P1 |
| شنط بلاستيك بالجملة، شنط بلاستيك جملة | P1 |
| شنط يد مقصوصة مطبوعة، شنط فانلة مطبوعة، شنط بيد لوب **[OWNER: which handle types are made?]** | P2 |
| شنط بلاستيك بيور / خامة بكر | P3 |
| طباعة فلكسو على الشنط، طباعة ديجيتال على الشنط | P3 (and a guide) |

### Group C: Soft bags. Target: **Product 2**
| Keyword | Pri |
|---|---|
| شنط سوفت، شنط سوفت مطبوعة، شنط سوفت بالجملة | P1 |
| شنط محلات ملابس، شنط لمحلات الملابس مطبوعة | P1 (shared with the clothing-store use-case page, see §3.2; the product page owns "سوفت") |
| شنط سوفت بيد مدمجة / بيد، شنط محلات أحذية | P3 |

### Group D: Cloth bags. Target: **Product 3**
| Keyword | Pri |
|---|---|
| شنط قماش مطبوعة، شنط قماش بالجملة، شنط قماش بشعار | P1 |
| شنط قطن مطبوعة، شنط كانفاس مطبوعة، tote bag مطبوعة | P2 |
| شنط قماش سبونبوند / شنط غير منسوجة / non-woven bags **[OWNER: made or not? If not, don't target]** | P1 if made |
| شنط قماش دعائية، شنط قماش للمؤتمرات والشركات | P3 |

### Group E: Cellophane bags. Target: **Product 4**
| Keyword | Pri |
|---|---|
| أكياس سلوفان، أكياس سلوفان بلاصق، أكياس سلوفان بشريط لاصق | P1 |
| أكياس سلوفان بالجملة، أكياس سلوفان مطبوعة | P1 |
| أكياس OPP بلاصق، أكياس تغليف ملابس شفافة، أكياس قمصان | P2 |
| أكياس سلوفان للهدايا / للحلويات **[OWNER: food-contact OK?]** | P3 |

### Group F: Ziplock. Target: **Product 5**
| Keyword | Pri |
|---|---|
| أكياس زيبلوك، أكياس زيبلوك بالجملة، أكياس بسحاب | P1 |
| أكياس زيبلوك مطبوعة، أكياس زيب لوك بشعار | P1 |
| أكياس زيبلوك للملابس، أكياس زيبلوك للأكل / للتوابل والعطارة **[OWNER: food grade?]** | P2 |

### Group G: Use cases by business type. Target: **NEW use-case pages** (§3.2)
| Keyword | Page |
|---|---|
| شنط صيدليات، شنط صيدلية مطبوعة، أكياس صيدليات باسم الصيدلية | `/uses/pharmacy-bags` |
| شنط محلات ملابس، أكياس تغليف ملابس، شنط بوتيك | `/uses/clothing-store-bags` |
| شنط مطاعم، شنط تيك أواي، شنط دليفري مطبوعة | `/uses/restaurant-bags` **[OWNER]** |
| شنط سوبر ماركت، شنط بقالة، شنط فانلة سوبر ماركت | `/uses/supermarket-bags` **[OWNER]** |
| أكياس تغليف أوردرات، تغليف متجر أونلاين، أكياس شحن **[OWNER: courier/mailer bags made?]** | `/uses/online-store-packaging` |

### Group H: Informational / price research. Target: **NEW guides** (§3.3)
| Keyword | Page |
|---|---|
| أسعار الشنط البلاستيك المطبوعة، سعر كيلو الشنط المطبوعة، سعر طباعة الشنط | `/guides/printed-bags-prices` |
| الكيلو كام شنطة، عدد الشنط في الكيلو | `/guides/bags-per-kilo` **[OWNER data]** |
| الفرق بين الشنط السوفت والبلاستيك، شنط قماش ولا بلاستيك | `/guides/soft-vs-plastic-vs-cloth-bags` |
| مقاسات الشنط البلاستيك، مقاس شنطة صيدلية | `/guides/bag-sizes` **[OWNER data]** |
| خامة بيور ولا مخلوطة، الفرق بين HDPE و LDPE | `/guides/pure-vs-mixed-plastic` |
| طباعة فلكسو ولا ديجيتال | `/guides/digital-vs-flexo` |
| إزاي أطبع اللوجو على الشنط، تجهيز تصميم شنطة | `/guides/logo-for-bag-printing` |

### Group I: Location modifiers
القاهرة، الجيزة، القليوبية، قليوب، شبرا الخيمة، بنها، العبور، القناطر، الخانكة، أبو زعبل.
- **Don't create one page per city or governorate.** 27 near-identical "مصنع شنط في X" pages are doorway pages that Google demotes, and they would be thin.
- Instead: (a) keep "قليوب / القليوبية" in the home title, description, H1 area and footer, which is already partly done; (b) add one short real paragraph to the home Contact or FactoryProof section, e.g. "المصنع في قليوب على طريق مصر إسكندرية الزراعي، قريب من شبرا الخيمة والقاهرة. تقدر تزورنا أو نوصّل لك لأي محافظة"; (c) the main local lever is the **Google Business Profile** and directories (yellowpages.com.eg ranks for every one of these queries), which the off-page audit covers.
- **[OWNER]** Can customers visit or pick up from the factory? Are there faster or cheaper delivery options for Cairo, Giza and Qalyubia? A sentence on this is real local content.

---

## 2. Current copy audit, page by page

Measured on the live prerendered HTML (2026-12-21).

| Page | Title (chars) | Meta desc (chars) | H1 | Unique body words* |
|---|---|---|---|---|
| `/` | مصنع شنط وأكياس بلاستيك مطبوعة بالجملة \| البركة بلاست (53) | 162: **too long** | كل شنطة بتخرج من محلك إعلان يحمل شعارك (**no keyword**) | ~700 |
| `/products/1` | شُنط مطبوعة بشعارك بالجملة \| البركة بلاست (41) | 152 | شُنط مطبوعة بشعارك (**no "بلاستيك"**) | ~90 |
| `/products/2` | شنط سوفت لمحلات الملابس بالجملة \| البركة بلاست (46) | 137 | شنط سوفت لمحلات الملابس | ~70 |
| `/products/3` | شنط قماش بالجملة \| البركة بلاست (31) | 158: **too long** | شنط قماش | ~80 |
| `/products/4` | أكياس سلوفان بشريط لاصق بالجملة \| البركة بلاست (46) | 154 but **cut off with "…"** | أكياس سلوفان بشريط لاصق | ~65 |
| `/products/5` | أكياس زيبلوك بسحاب بالجملة \| البركة بلاست (41) | 153 | أكياس زيبلوك بسحاب | ~65 |

*Excluding nav, footer, related-product cards and the shared OrderFacts block, which is the same on every product page.

### Home `/`
- **Good:** The title holds the main commercial phrase. FAQ answers are real and specific (MOQ per product, 7–10 days, 50% deposit, InstaPay and Vodafone Cash, free sample, PDF design). JSON-LD is LocalBusiness. FactoryProof has real facts. The text is in the HTML, not only rendered by JavaScript.
- **H1:** Make the H1 carry the keyword and keep the slogan. Option A, with little visual change: wrap the existing eyebrow inside the `<h1>`:
  `<h1><span class="eyebrow">مصنع شنط وأكياس بلاستيك مطبوعة · قليوب</span> كل شنطة بتخرج من محلك …</h1>`
  Option B: H1 = "مصنع شنط بلاستيك مطبوعة بشعارك في قليوب", with the slogan as a styled `<p class="display">`.
- **H2s** are emotional, not descriptive. Suggested wording (same meaning, adds terms):
  - Products: "شنط وأكياس مطبوعة بالجملة: بلاستيك، سوفت، قماش، سلوفان وزيبلوك"
  - FactoryProof: "مصنع شنط بلاستيك في قليوب: تتعامل مع المصنع مباشرة، لا مع وسيط"
  - FAQ: "أسئلة شائعة عن طباعة الشنط والطلب بالجملة"
- **Missing terms:** طباعة على الشنط، شنط بالاسم/باللوجو، نايلون، بيور، فلكسو/ديجيتال (only on product 1), مقاسات, عدد الألوان, صيدليات/مطاعم/سوبر ماركت (no business type except محلات الملابس is named on the home page), القليوبية/القاهرة (only قليوب).
- **Description:** 162 characters, gets cut in results. Proposed replacement in §4.
- **Product card alts** are just the product name. Use the descriptive alts already in `PRODUCT_IMAGE_ALTS` (e.g. "شنطة بلاستيك بيضاء بيد مقصوصة مطبوع عليها شعار…"). They're more natural and carry more terms.

### Product 1: شنط مطبوعة بشعارك
- **Keyword gap:** the title and H1 lack **بلاستيك**, the word people actually type ("شنط بلاستيك مطبوعة"). The damma (شُنط) is inconsistent with the rest of the site. Rename to **"شنط بلاستيك مطبوعة بشعارك"**.
- **Overlap with home:** both target "شنط بلاستيك مطبوعة بالجملة". Fix: home targets **"مصنع شنط/أكياس بلاستيك" + brand + قليوب**, and product 1 owns **"شنط بلاستيك مطبوعة / بالاسم / طباعة على الشنط"**. Link from home with the anchor text "شنط بلاستيك مطبوعة بشعارك" (the card already links; the H3 text becomes the anchor once renamed).
- **Thin and vague specs:** "أحجام متعددة حسب الطلب" and "نعمل بالسماكة المناسبة لكل عميل…" say nothing searchable. Needs **[OWNER]**: common sizes in cm (e.g. a table of the 4–6 most-ordered sizes), thickness range in microns, HDPE or LDPE, handle types (the photo shows يد مقصوصة; are فانلة / لوب also made?), available bag colours, the **maximum number of print colours**, and when digital vs flexo is used (digital for small runs?).
- **Price signal:** nothing. At minimum, explain how the price is built (per kilo; material, thickness, size, colours, faces, quantity) and link to the price guide. If the owner agrees, add a dated "يبدأ من … ج/كيلو" **[OWNER]**.
- **Plate/cylinder cost (سلندر/أكلاشيه):** a common buyer question for flexo printing. Say whether it's included or charged once **[OWNER]**.

### Product 2: شنط سوفت لمحلات الملابس
- The title and H1 are well targeted. Add "مطبوعة" to the title.
- The material "خامة بلاستيك منخفضة الكثافة" is good. Add the searchable "(LDPE)".
- Sizes are "صغير، متوسط، كبير". Give cm dimensions **[OWNER]**.
- The photos show a **يد سوداء** (attached black handle), a **يد مدمجة** (integrated handle) and **transparent and yellow** bags. Those are photo-verified facts that can go into the copy: "بيد مدمجة أو يد منفصلة، وبألوان مختلفة منها الأبيض والأصفر والشفاف". Confirm the colour range **[OWNER]**.
- Mention shoe shops (the photo shows a shoe-shop bag) and boutiques and accessories.

### Product 3: شنط قماش
- The title "شنط قماش بالجملة" is generic and only 31 characters. Add **قطن** and **مطبوعة**.
- **Ambiguity:** say "قطن 100% (كانفاس)" in the intro so non-woven searchers know what this is. **[OWNER]** Do they make non-woven bags (سبونبوند)? If yes, that's a separate product page and likely the higher-volume keyword.
- Missing: fabric weight (جرام/متر or أونصة) **[OWNER]**, dimensions in cm **[OWNER]**, natural or dyed colours **[OWNER]**, print method (silk screen / سلك سكرين? **[OWNER]**). The 10–15 kg capacity is a good, specific fact; keep it.

### Product 4: أكياس سلوفان بشريط لاصق
- The description is cut off ("…توصيل لكل…"). Rewrite under 155 characters (§4).
- The photos show **shirts packed** in these bags, but the copy says "الهدايا والمنتجات الصغيرة" and never "ملابس / قمصان". Clothing packaging is the obvious search ("أكياس تغليف ملابس"، "أكياس قمصان"). Add it.
- Missing: OPP or other film **[OWNER]**, thickness in microns **[OWNER]**, size range **[OWNER]**. Also explain why the MOQ is 100 kg when it's 100 pieces for ziplock; buyers will ask.
- No "المقاسات" spec row at all. Add it.

### Product 5: أكياس زيبلوك بسحاب
- Material missing **[OWNER]**. Food-safe claim missing **[OWNER]**; the copy says "لحفظ الطعام", so confirm it before it's stated.
- The photos show **folded clothes in ziplock bags**, but the copy only says food. Add "تغليف الملابس والإكسسوارات".
- Sizes in cm **[OWNER]**. Is there a "slider" zipper variant? **[OWNER]**

### Shared across product pages
- Every product page repeats the same OrderFacts block, the same three trust bullets and the same related cards. That's fine, but it means **each page's unique part is 60–90 words**. Target **400–700 unique words** per product page, built from: a 2–3 paragraph intro (who it's for and why), a spec table with real numbers, "أنواع وخيارات" (handles, colours, print), "لمين تنفع" (business types, linking to the use-case pages), 4–6 product-specific FAQs, and descriptive photo captions.
- The `productDescription()` template appends the same tail "اطلب عرض سعر من مصنع البركة بلاست في قليوب، مع توصيل لكل المحافظات" to every description, and `clip()` can cut mid-word. Better: a hand-written `metaDescription` field per product (proposals in §4).
- **Overlap between products 1 and 2:** both are printed plastic bags. Keep product 2 on "سوفت / محلات الملابس" and product 1 on "شنط بلاستيك مطبوعة (عامة)". Product 2's copy shouldn't try to rank for "شنط بلاستيك مطبوعة".

---

## 3. New content that would rank

### 3.1 Keyword slugs for existing products (do first)
| Now | Proposed |
|---|---|
| /products/1 | /products/printed-plastic-bags |
| /products/2 | /products/soft-bags |
| /products/3 | /products/cloth-bags (or /cotton-bags if non-woven gets its own page) |
| /products/4 | /products/cellophane-bags |
| /products/5 | /products/ziplock-bags |

- Use Latin slugs rather than Arabic. Arabic slugs turn into long `%D8%…` strings when pasted into WhatsApp or Facebook, which is the main sharing channel here, and Arabic slugs give little ranking benefit.
- **Implementation:** add a `slug` field to PRODUCTS; update `getProductById` → lookup by slug, `productUrl()`, the `routes` list in `scripts/prerender.ts`, `scripts/generate-sitemap.ts` and the links in `llms.txt`. Add **308/301 redirects** `/products/1 → /products/printed-plastic-bags` etc. in `vercel.json` `redirects` so existing links and any indexed URLs carry over.
- The site is new to the index, so do it **now**, before the numeric URLs collect links.

### 3.2 Use-case landing pages (`/uses/...`)
Each page: H1 with the keyword; 500–800 words; which of the five products fit that business and why; real photos; the business-specific questions (sizes, what to print: name, logo, phone, address, delivery number); MOQ, lead time and payment from `ORDER_TERMS`; a quote CTA with the product preselected; links to the matching product pages. Build them from facts already on the site plus owner answers. **No client names, no invented testimonials.**

| Page | Status | Owner input needed |
|---|---|---|
| `/uses/pharmacy-bags` (شنط صيدليات) | **Build now.** A real pharmacy-bag photo exists (`صيدليات_الصيرفي…jpg`). Describe the bag, don't name the client unless the owner gets permission. | Typical pharmacy sizes; whether opaque bags (privacy) are offered |
| `/uses/clothing-store-bags` (شنط وأكياس محلات الملابس) | **Build now.** Genuinely multi-product: soft bags (shopping), cellophane (the photos show shirts packed in it), ziplock (the photos show folded clothes) and cloth bags. It owns "شنط محلات ملابس / أكياس تغليف ملابس"; product 2 owns "شنط سوفت". | Sizes for clothes |
| `/uses/online-store-packaging` (تغليف أوردرات المتاجر الأونلاين) | **Build now** with cellophane, ziplock and soft bags. This serves PRODUCT.md's "brand-owner individuals" segment directly. | Whether courier/mailer bags (أكياس شحن بلاصق) are made. If yes, it's a strong product to add. |
| `/uses/restaurant-bags` (شنط مطاعم وتيك أواي) | **Only if the owner confirms** they make them | Food-contact suitability; sizes for meal boxes |
| `/uses/supermarket-bags` (شنط سوبر ماركت وبقالة) | **Only if the owner confirms** | Whether T-shirt bags (شنط فانلة) are made; rolls? |

### 3.3 Guides section (`/guides/...`)
Plain, practical articles in Egyptian-leaning MSA, matching the site voice: direct, no fluff. Each 700–1,200 words, with an `Article` JSON-LD, author = البركة بلاست, a visible "آخر تحديث" date, and a CTA at the end. Each needs a route plus a prerender entry plus a sitemap entry.

| Guide | Content outline | Can write now? |
|---|---|---|
| **أسعار الشنط البلاستيك المطبوعة: إيه اللي بيحدد السعر؟** | Priced per kilo; factors: بيور vs مخلوط, thickness, size, colours, one or two faces, quantity, plates (سلندر), delivery; how to compare quotes fairly (per kilo vs per piece); how to lower cost. | **Yes** without numbers. Much stronger if the owner gives a dated price range **[OWNER]**. This is the highest-intent informational query. |
| **الفرق بين الشنط السوفت والبلاستيك العادي والقماش** | Comparison table: look and feel, strength, reuse, price level (relative only), best for which business. | Yes |
| **خامة بيور ولا مخلوطة؟** | Virgin vs mixed: look, strength, smell, price; HDPE (هاي) vs LDPE (سوفت) explained. | Yes (general knowledge plus the fact that both are offered) |
| **طباعة ديجيتال ولا فلكسو على الشنط؟** | Differences in run size, colours, cost per piece, plates. | Partly. Needs **[OWNER]**: when each is used at this factory, max colours. |
| **إزاي تجهز شعارك للطباعة على الشنط** | PDF/vector, colours, one or two faces, safe area, proof approval before production (a real step in HowItWorks), design help offered. | Yes |
| **الكيلو كام شنطة؟** | Table: size × thickness → pieces per kg. | **No, needs owner data.** A very common Egyptian query; worth getting. |
| **مقاسات الشنط البلاستيك لكل نشاط** | Sizes in cm by business type. | **No, needs owner sizes.** |

A `/guides` index page lists them all, and each guide links to the relevant product and use-case pages, and back.

### 3.4 Expanded FAQ
Keep the current nine on the home page (they're real and good). Add the questions below **only with owner answers**. Put product-specific ones on the product pages, and general ones on home or a future `/faq`.

| Question | Where | Answer source |
|---|---|---|
| ما المقاسات المتاحة؟ | home + each product | [OWNER] |
| الكيلو فيه كام شنطة؟ | product 1, 2 | [OWNER] |
| كام لون ممكن تطبعوا على الشنطة؟ | home | [OWNER] |
| هل فيه تكلفة سلندرات/أكلاشيهات للطباعة؟ وهل بتتدفع مرة واحدة؟ | product 1 | [OWNER] |
| الطباعة ديجيتال ولا فلكسو؟ وإمتى كل واحدة؟ | product 1 | [OWNER] |
| هل الخامة بيور ولا مخلوطة؟ والفرق في السعر؟ | product 1 | partly on site: both offered |
| هل الشنط/الأكياس آمنة لتغليف الأكل؟ | products 4, 5, restaurants | [OWNER], **never assume** |
| بتعملوا شنط فانلة / يد مقصوصة / يد لوب؟ | product 1 | [OWNER] (die-cut visible in photo) |
| هل فيه خصم على الكميات الكبيرة؟ | home | [OWNER] |
| ممكن أطلب مقاس واحد بتصميمين، أو تصميم واحد بأكتر من مقاس؟ | home | [OWNER] |
| ممكن أزور المصنع أو أستلم بنفسي؟ | home / contact | [OWNER] |
| بتعيدوا طباعة نفس الطلب بسرعة لو طلبت تاني؟ (repeat orders) | home | [OWNER] |
| هل بتصدّروا برّه مصر؟ | home | [OWNER] (only add if yes) |

Note: FAQPage rich results are no longer shown in Google for ordinary commercial sites (restricted since 2023). The value here is **content and long-tail coverage**, not a SERP feature. Adding FAQPage JSON-LD is harmless but optional.

### 3.5 English
PRODUCT.md principle 4: Arabic-only. English queries ("plastic bags factory Egypt") have low volume locally and mostly bring foreign suppliers and exporters. I don't recommend an English site. `llms.txt` and the JSON-LD `alternateName` already cover English for AI and brand lookups. **[OWNER decision]** Only if the owner wants export enquiries, add a single `/en` overview page.

### 3.6 Facts to collect from the owner (one message)
1. Common sizes in cm for each product (top 4–6), and thickness in microns.
2. Material per product: HDPE (هاي) or LDPE; cellophane film type (OPP?); ziplock material; cloth fabric weight (g/m²).
3. Maximum number of print colours; when digital vs flexo is used; plate/cylinder cost policy.
4. Bags per kilo for the main sizes.
5. Handle types made (فانلة، يد مقصوصة، يد لوب، يد مدمجة) and available bag colours.
6. Whether non-woven (سبونبوند), T-shirt grocery bags, courier/mailer bags or restaurant bags are made.
7. Food-contact suitability (cellophane, ziplock, restaurant bags).
8. Is a dated "starting from" price per kg OK to publish? Any volume discounts?
9. Can customers visit or pick up? Delivery cost examples for Cairo, Giza and Qalyubia.
10. Permission to name any clients, or to show more sample photos (logos on samples belong to clients; see the comment in `products.ts`).

---

## 4. Proposed titles (≤60 chars) and meta descriptions (≤155 chars)

All character counts below were checked with Python `len()`.

### Existing pages
| Page | Title (len) | Meta description (len) |
|---|---|---|
| `/` | **مصنع شنط بلاستيك مطبوعة بالجملة في قليوب \| البركة بلاست** (55) | مصنع شنط وأكياس بلاستيك مطبوعة بشعارك منذ 2011: شنط بلاستيك وسوفت وقماش وأكياس سلوفان وزيبلوك بالجملة. من 50 كيلو، عينة مجانية، وتوصيل لكل المحافظات. (149) |
| Product 1 → `/products/printed-plastic-bags` | **شنط بلاستيك مطبوعة بشعارك بالجملة \| البركة بلاست** (48) | شنط بلاستيك مطبوعة باسم محلك وشعارك، خامة بيور أو مخلوطة، طباعة ديجيتال أو فلكسو على وجه أو وجهين. من 50 كيلو، وتجهيز خلال 7 إلى 10 أيام. (137) |
| Product 2 → `/products/soft-bags` | **شنط سوفت مطبوعة لمحلات الملابس بالجملة \| البركة بلاست** (53) | شنط سوفت ناعمة لمحلات الملابس والأحذية مطبوع عليها شعارك، بمقاسات صغير ومتوسط وكبير. من 50 كيلو، مع عينة مجانية وتوصيل لكل المحافظات. (133) |
| Product 3 → `/products/cloth-bags` | **شنط قماش قطن مطبوعة بشعارك بالجملة \| البركة بلاست** (49) | شنط قماش قطن 100% مطبوع عليها شعارك، تتحمل من 10 إلى 15 كيلو وتُغسل وتُستخدم أكثر من مرة. اطلب من 100 قطعة، مع توصيل لكل محافظات مصر. (133) |
| Product 4 → `/products/cellophane-bags` | **أكياس سلوفان بلاصق مطبوعة بالجملة \| البركة بلاست** (48) | أكياس سلوفان شفافة بشريط لاصق لتغليف الملابس والهدايا والمنتجات الصغيرة، مع طباعة شعارك. من 100 كيلو، وتجهيز خلال 7 إلى 10 أيام. (128) |
| Product 5 → `/products/ziplock-bags` | **أكياس زيبلوك بسحاب مطبوعة بالجملة \| البركة بلاست** (48) | أكياس زيبلوك بسحاب تُفتح وتُغلق أكثر من مرة، لحفظ الطعام والملابس والمنتجات، بمقاسات صغير ومتوسط وكبير وطباعة شعارك. اطلب من 100 قطعة. (134) |

Matching H1 changes: product 1 → "شنط بلاستيك مطبوعة بشعارك"; product 3 → "شنط قماش قطن مطبوعة"; product 4 can stay "أكياس سلوفان بشريط لاصق"; home, see §2.

### New use-case pages
| Page | Title (len) | Meta description (len) |
|---|---|---|
| `/uses/pharmacy-bags` | **شنط صيدليات مطبوعة باسم الصيدلية \| البركة بلاست** (47) | شنط بلاستيك مطبوعة باسم صيدليتك وشعارها، بلون أو عدة ألوان على وجه أو وجهين. من 50 كيلو، عينة مجانية قبل التنفيذ، وتوصيل لكل محافظات مصر. (137) |
| `/uses/clothing-store-bags` | **شنط وأكياس محلات الملابس بشعارك \| البركة بلاست** (46) | كل ما يحتاجه محل الملابس من مصنع واحد: شنط سوفت مطبوعة، شنط قماش، أكياس سلوفان لتغليف القمصان، وأكياس زيبلوك. اطلب عرض سعر وعينة مجانية. (136) |
| `/uses/online-store-packaging` | **أكياس تغليف للمتاجر الأونلاين بشعارك \| البركة بلاست** (51) | غلّف أوردرات متجرك الأونلاين بأكياس سلوفان بلاصق أو زيبلوك أو شنط سوفت مطبوع عليها شعارك. كميات تبدأ من 100 قطعة، وتوصيل لكل المحافظات. (135) |
| `/uses/restaurant-bags` [OWNER confirm] | **شنط مطاعم وتيك أواي مطبوعة بشعارك \| البركة بلاست** (48) | شنط بلاستيك لتوصيل طلبات المطاعم والكافيهات، مطبوع عليها شعارك ورقم الدليفري. من 50 كيلو، تجهيز خلال 7 إلى 10 أيام، وتوصيل لكل المحافظات. (137) |
| `/uses/supermarket-bags` [OWNER confirm] | **شنط سوبر ماركت مطبوعة بالجملة \| البركة بلاست** (44) | شنط بلاستيك مطبوعة باسم السوبر ماركت أو البقالة، بالمقاس والسماكة اللي تناسب مشترياتك. من 50 كيلو، عينة مجانية، وتوصيل لكل محافظات مصر. (135) |

### New guides
| Page | Title (len) | Meta description (len) |
|---|---|---|
| `/guides` | **دليل الشنط والأكياس المطبوعة \| البركة بلاست** (43) | إجابات عملية لأصحاب المحلات: أسعار الشنط المطبوعة، الفرق بين الخامات، المقاسات، وتجهيز الشعار للطباعة. من مصنع البركة بلاست في قليوب. (133) |
| `/guides/printed-bags-prices` | **أسعار الشنط البلاستيك المطبوعة: إيه اللي بيحدد السعر؟** (53) | سعر الشنط البلاستيك المطبوعة بيتحدد بالخامة والسماكة والمقاس وعدد ألوان الطباعة والكمية. اعرف كل عامل وإزاي تقلل التكلفة قبل ما تطلب عرض سعر. (141) |
| `/guides/soft-vs-plastic-vs-cloth-bags` | **الفرق بين الشنط السوفت والبلاستيك والقماش \| البركة بلاست** (56) | شنط سوفت ولا بلاستيك عادي ولا قماش؟ مقارنة بالمظهر والتحمل والسعر وإعادة الاستخدام، عشان تختار الأنسب لمحلك قبل ما تطلب الطباعة بشعارك. (135) |
| `/guides/pure-vs-mixed-plastic` | **خامة بيور ولا مخلوطة؟ الفرق في الشنط البلاستيك** (46) | إيه الفرق بين الشنط البلاستيك الخامة البيور (البِكر) والمخلوطة في المتانة والمظهر والسعر، وإمتى تختار كل نوع لمحلك أو منتجك. (124) |
| `/guides/digital-vs-flexo` | **طباعة ديجيتال ولا فلكسو على الشنط البلاستيك؟** (44) | الفرق بين الطباعة الديجيتال والفلكسو على الشنط البلاستيك في الجودة وعدد الألوان والكمية المناسبة، وإزاي تختار الطريقة الأنسب لطلبك. (131) |
| `/guides/logo-for-bag-printing` | **إزاي تجهز شعارك للطباعة على الشنط؟ \| البركة بلاست** (49) | خطوات تجهيز تصميم شعارك للطباعة على الشنط البلاستيك والقماش: صيغة الملف، عدد الألوان، مكان الطباعة على وجه أو وجهين، ومراجعة البروفة. (133) |
| `/guides/bags-per-kilo` [OWNER data] | **الكيلو كام شنطة؟ عدد الشنط في الكيلو حسب المقاس** (47) | جدول عدد الشنط البلاستيك في الكيلو لكل مقاس وسماكة، عشان تحسب احتياج محلك الشهري وتقارن عروض الأسعار بالكيلو بشكل صحيح. (119) |
| `/guides/bag-sizes` [OWNER data] | **مقاسات الشنط البلاستيك المناسبة لكل نشاط \| البركة بلاست** (55) | دليل مقاسات الشنط البلاستيك والسوفت بالسنتيمتر للصيدليات ومحلات الملابس والمطاعم والسوبر ماركت، مع السماكة المناسبة لكل استخدام. (128) |

---

## 5. Priority order

1. **Quick wins in the existing code (no owner input needed):** new titles and descriptions (§4); home H1 with the keyword; product 1 and 3 H1 renames; fix the home and product 3–4 description lengths and cut-offs; descriptive alts on the home product cards; add "ملابس/قمصان" to cellophane and ziplock copy (backed by the photos); keyword-rich H2s. Remember `llms.txt` when renaming products.
2. **Keyword slugs plus 301 redirects** for the five product pages (§3.1), before the numeric URLs collect links.
3. **Send the owner the facts list (§3.6).** Most of the ranking upside (sizes, microns, colours, bags per kilo, price signals) depends on it.
4. **Expand the product pages** to 400–700 unique words each, with spec tables and product FAQs.
5. **Build the three use-case pages that need no confirmation** (pharmacy, clothing stores, online stores), then the guides that need no owner data (prices without numbers, soft vs plastic vs cloth, pure vs mixed, logo prep).
6. **After the owner answers:** restaurant and supermarket pages, the bags-per-kilo and sizes guides, a non-woven or courier-bag product page if those products exist.
7. **Measure:** after about 4–6 weeks, check Search Console queries and impressions per page. Strengthen pages that get impressions at positions 8–20, and merge pages that compete for the same query.

---

## Sources (competitor/SERP research)
- yellowpages.com.eg keyword pages: [plastic-bag-factory](https://yellowpages.com.eg/ar/keyword/plastic-bag-factory), [printed-plastic-bags](https://yellowpages.com.eg/ar/keyword/printed-plastic-bags), [plastic-bag-printing](https://yellowpages.com.eg/ar/keyword/plastic-bag-printing), [printed-plastic-bags-factory](https://yellowpages.com.eg/ar/search/printed-plastic-bags-factory), [self-adhesive-opp-bags](https://yellowpages.com.eg/ar/search/self-adhesive-opp-bags)
- [palastic.com: الشنط البلاستيك المطبوعة](https://palastic.com/printed-plastic-bags/) (sizes × microns × colours table)
- [ikhlaspack.com: أكياس وشنط بلاستيك](https://ikhlaspack.com/product-category/%D8%A3%D9%83%D9%8A%D8%A7%D8%B3-%D9%88-%D8%B4%D9%86%D8%B7-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83/) (sizes in cm, per-kilo pricing, a "شنط صيدلية" product)
- [elsalhia.com: كيلو شنط مطبوعة](https://elsalhia.com/product/%D9%83%D9%8A%D9%84%D9%88-%D8%B4%D9%86%D8%B7-%D9%85%D8%B7%D8%A8%D9%88%D8%B9%D8%A9-smile-%D8%A3%D8%A8%D9%8A%D8%B6-%D9%88%D8%B3%D8%B7/), [saheb-elsaada.com](https://saheb-elsaada.com/en/product/all/%D8%B4%D9%86%D8%B7-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D9%85%D8%B7%D8%A8%D9%88%D8%B9)
- [Jumia: cellophane bags](https://www.jumia.com.eg/slp/11x14-cellophane-bags), [Jumia: zip lock bags](https://www.jumia.com.eg/ar/slp/base-zip-lock-bags/), [Amazon.eg: شنط بلاستيك بالكيلو](https://www.amazon.eg/-/en/%D8%B4%D9%86%D8%B7-%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D8%A8%D8%A7%D9%84%D9%83%D9%8A%D9%84%D9%88/s?k=%D8%B4%D9%86%D8%B7+%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83+%D8%A8%D8%A7%D9%84%D9%83%D9%8A%D9%84%D9%88)
- [small-projects.org: أماكن بيع الأكياس البلاستيك بالجملة](https://small-projects.org/%D8%A7%D9%85%D8%A7%D9%83%D9%86-%D8%A8%D9%8A%D8%B9-%D8%A7%D9%84%D8%A7%D9%83%D9%8A%D8%A7%D8%B3-%D8%A7%D9%84%D8%A8%D9%84%D8%A7%D8%B3%D8%AA%D9%8A%D9%83-%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9), [almaal.org: سعر طن الأكياس البلاستيك](https://almaal.org/?p=47753)
- [misrconnect: Al-Ikhwan Plastic Factory](https://misrconnect.com/en/business/529), [odoo customers: Al Hamd Plast](https://www.odoo.com/customers/al-hamd-plast-10477216)
- HDPE vs LDPE background: [streampeak.com.sg](https://streampeak.com.sg/blog/hdpe-vs-ldpe-plastic-bags/), [polymerfilms.com](https://polymerfilms.com/hdpe-film/)
