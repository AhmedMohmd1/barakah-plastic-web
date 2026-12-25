# البركة بلاست (El Baraka Plast): local SEO, listings and off-page plan

Prepared 2026-12-21 for https://elbarakaplast.com. This is research and planning only: no accounts were created and nothing was submitted.
Business facts come from `src/constants/company.ts`, `src/constants/products.ts`, `src/utils/seo.ts`, `PRODUCT.md` and `public/llms.txt`.

---

## 0. Master business card (NAP: copy it exactly, everywhere)

Search engines match listings by name, address and phone (NAP). Every listing must use these exact strings. Save them in a note on your phone and paste them, never retype them.

| Field | Arabic (use first everywhere) | English (for English-only forms such as Alibaba, Kompass, LinkedIn, Bing) |
|---|---|---|
| Business name | **البركة بلاست** | **El Baraka Plast** (the site's JSON-LD already lists `El Baraka Plast`, `Al Baraka Plast`, `Baraka Plast` as alternate names. Pick **El Baraka Plast** as the one English name, because it matches the domain, and never use the others on a listing) |
| Address line | قليوب - طريق مصر الإسكندرية الزراعي، المنطقة الصناعية الأولى | First Industrial Zone, Cairo–Alexandria Agricultural Road, Qalyub |
| City / governorate | قليوب، القليوبية | Qalyub, Qalyubia |
| Country | مصر | Egypt |
| Postal code | Confirm with the post office before using it. If you're not sure, leave it blank everywhere rather than guess. | |
| Phone (international) | **+20 100 992 3040** | +20 100 992 3040 |
| Phone (local display, for Arabic text only) | 01009923040 | — |
| WhatsApp | https://wa.me/201009923040 (same number) | |
| Email | info@elbarakaplast.com | |
| Website | **https://elbarakaplast.com** (never www, never the vercel.app or lovable.app addresses) | |
| Hours | السبت - الخميس 8:00 ص - 5:00 م، الجمعة مغلق | Sat–Thu 08:00–17:00, Fri closed |
| Founded | 2011 | 2011 |
| Category (short) | مصنع شنط وأكياس بلاستيك مطبوعة | Plastic bag manufacturer / custom printed bags |

Rules:
1. One name only. Don't add keywords to it (not "البركة بلاست لصناعة الأكياس"). Google treats keyword stuffing in the name as a guideline violation and can suspend the profile. Keywords belong in the description and categories.
2. One phone format on forms that accept "+": `+20 100 992 3040`. Where a form forces local digits, use `01009923040`.
3. Always link to `https://elbarakaplast.com/` (or to a product page such as `https://elbarakaplast.com/products/1`). The old `barakah-plastic-web.lovable.app` still serves a stale build. Never link to it. Ask Lovable to unpublish it, because it duplicates the site.
4. Keep a spreadsheet of every listing: site, URL, login email, date created, and the NAP you used. When something changes (phone, hours), update every row.
5. Use the same logo (`public/logo.png`) and the same 3–5 real product photos everywhere. Don't use stock or factory photos that aren't yours. The old fake factory photo was removed for this reason.

### Short descriptions to reuse

**Arabic (≈ 600 characters, fits Google Business Profile's 750 limit):**
> البركة بلاست مصنع في قليوب بالقليوبية منذ 2011، متخصص في تصنيع وطباعة الشنط والأكياس بالجملة بشعارك: شنط بلاستيك مطبوعة، شنط سوفت لمحلات الملابس، شنط قماش غير منسوج، أكياس سلوفان بشريط لاصق، وأكياس زيبلوك بسحاب. الطباعة بلون واحد أو أكثر على وجه أو وجهين، ونصمم لك الشعار أو نعدّل تصميمك، مع عينة مجانية قبل التنفيذ. أقل كمية 50 كيلو للشنط البلاستيك و100 قطعة للشنط القماش. التجهيز من 7 إلى 10 أيام، والتوصيل لكل محافظات مصر. اطلب عرض سعر على واتساب 01009923040.

**English (for B2B / international directories):**
> El Baraka Plast is a bag factory in Qalyub, Egypt, operating since 2011. We manufacture and print custom-logo bags for wholesale: printed plastic (HDPE/LDPE) bags, soft bags for clothing stores, non-woven fabric bags, cellophane bags with adhesive tape, and ziplock bags. One- or multi-colour printing on one or both sides, free design help and a free sample before production. MOQ from 50 kg (plastic bags). Lead time 7–10 days. Delivery to every governorate in Egypt. Quotes via WhatsApp +20 100 992 3040.

Before you publish either text, check the HDPE/LDPE wording and any other spec against `src/constants/products.ts`. Don't add capacity figures or certifications: none are verified yet (PRODUCT.md).

---

## 1. Search engines and webmaster tools

### Verification on this setup
- **The best method is a DNS TXT record.** It never breaks on a redeploy and covers `www` too. Add it where the domain's DNS is actually managed. Open Vercel → Project → Settings → Domains → `elbarakaplast.com`:
  - If it shows Vercel nameservers (`ns1.vercel-dns.com` …), add the TXT record in **Vercel → Domains → DNS Records**.
  - If it shows an A/CNAME setup, the DNS is still at Hostinger. Add the TXT record in **Hostinger hPanel → Domains → elbarakaplast.com → DNS / Nameservers → DNS records → Add record: Type TXT, Name `@`, Value `<code>`**.
  - You can keep many TXT records on `@` (Google, Bing, Yandex) at the same time. Don't delete existing ones, such as SPF for email.
- **The meta tag in `index.html` also works.** The prerender keeps `index.html`'s `<head>` on every page. It needs a code change and a deploy (one line per engine).
- **Avoid HTML-file verification (for example `google123.html`) on this site.** `vercel.json` has `cleanUrls: true`, so any `/*.html` request 308-redirects to the extension-less path (checked live: `/robots.html` → `/robots`). Google and Yandex's file checks can fail on that redirect. `.txt` and `.xml` files in `public/` are served directly (checked live: `/llms.txt` → 200), so Bing's `BingSiteAuth.xml` and the IndexNow key file are fine.

### 1.1 Google Search Console (priority 1, 30 min + 1–3 days wait)
- URL: https://search.google.com/search-console
- Steps:
  1. Sign in with the Google account that will also own the Business Profile (same owner account for both).
  2. Add property → **Domain** → `elbarakaplast.com` → copy the TXT value → add it in DNS (above) → Verify. It can take minutes to hours.
  3. Sitemaps → enter `sitemap.xml` → Submit. The full URL is `https://elbarakaplast.com/sitemap.xml`. It's already referenced in `public/robots.txt`, which Google also reads.
  4. URL Inspection → paste `https://elbarakaplast.com/` → **Request indexing**. Repeat for `/products/1` … `/products/5`. There are only 6 URLs, so do them all.
  5. Settings → Users and permissions → add a second owner (a backup Google account) so you never lose access.
  6. Check weekly for the first month: Pages (indexed / not indexed), Performance (queries such as "شنط بلاستيك مطبوعة"), Enhancements (Breadcrumbs, Product snippets, from the JSON-LD).
- **Don't use the old "ping" URL** (`google.com/ping?sitemap=`). Google deprecated it in 2023 and it now returns 404. Submission is only via Search Console or robots.txt. Google uses `<lastmod>` to notice changes. The live sitemap currently has **no `<lastmod>`**. Have the developer add a real last-modified date per URL in `scripts/generate-sitemap.ts` (only when content actually changes; fake "today" dates get ignored).

### 1.2 Bing Webmaster Tools (priority 1, 10 min)
- URL: https://www.bing.com/webmasters
- **Fastest route: "Import from Google Search Console".** Sign in with a Microsoft or Google account → Import → authorise GSC → pick `elbarakaplast.com`. The site and its sitemap come over already verified. Bing keeps re-checking ownership through GSC, so if you revoke that access later you must re-verify another way (DNS TXT/CNAME, meta tag `msvalidate.01`, or `BingSiteAuth.xml` in `public/`).
- After import: Sitemaps → confirm `https://elbarakaplast.com/sitemap.xml` is listed → URL Submission → submit the 6 URLs.
- Why it matters beyond Bing: Bing's index powers **Yahoo, Ecosia and much of DuckDuckGo**, Microsoft Copilot, and has been a major source for **ChatGPT search**. Recent reports say ChatGPT now also uses Google and its own crawler, so being in both Google and Bing covers the AI answer engines. `public/llms.txt` already helps here.
- Also in Bing WMT: Settings → **IndexNow** shows the URLs received through IndexNow (next step).

### 1.3 IndexNow (priority 2, 20 min of developer time)
**Done (2026-12-21):** `public/22c67a8e9f499ce9c6da5f536c797529.txt`, `scripts/indexnow.mjs` and `.github/workflows/indexnow.yml` submit the sitemap's URLs after each successful production deploy. Deploys are rare, so resubmitting all six URLs each time is acceptable.

Instant change notification to **Bing, Yandex, Seznam, Naver, Yep** (participating engines share submissions with each other). Google does not use IndexNow.
- Setup on a static Vercel site:
  1. Generate a key: 8–128 characters, letters/digits/dashes (for example `openssl rand -hex 16`).
  2. Commit the file `public/<key>.txt` whose **only content is the key**. It's served at `https://elbarakaplast.com/<key>.txt`. `.txt` is not affected by `cleanUrls`. Keep it at the root: a key file in a sub-folder only authorises URLs under that folder.
  3. After each production deploy that changes pages, POST to the shared endpoint:
     ```bash
     curl -X POST https://api.indexnow.org/indexnow \
       -H "Content-Type: application/json; charset=utf-8" \
       -d '{"host":"elbarakaplast.com","key":"<key>","keyLocation":"https://elbarakaplast.com/<key>.txt",
            "urlList":["https://elbarakaplast.com/","https://elbarakaplast.com/products/1","https://elbarakaplast.com/products/2",
                       "https://elbarakaplast.com/products/3","https://elbarakaplast.com/products/4","https://elbarakaplast.com/products/5"]}'
     ```
     Expect 200/202. A 403 means a key or key-file mismatch. A 422 means the URLs don't match `host`.
  4. Options for automating it: a small script run manually after deploys, or a Vercel Deploy Hook / GitHub Action on `main` that runs the curl once the deployment is "Ready". Don't run it from inside `npm run build`: the new files aren't live yet at that point. Submit only changed URLs, and don't resubmit unchanged pages repeatedly.
- Effort/benefit: low effort, small site, modest gain. Worth doing once the basics are in place.

### 1.4 Yandex Webmaster (priority 3, 15 min)
- URL: https://webmaster.yandex.com (needs a Yandex ID)
- Verification: **DNS TXT** (`yandex-verification: <code>`) or the **meta tag** `<meta name="yandex-verification" content="...">` in `index.html`. Avoid the HTML-file option because of the `.html` redirect above.
- Then: Indexing → Sitemap files → add `https://elbarakaplast.com/sitemap.xml`. Set Site region → Egypt (Qalyubia/Qalyub) if offered.
- Low traffic share in Egypt, but free, and with IndexNow you get it for almost no extra work.

### 1.5 Not needed
- Baidu, Naver and Seznam webmaster accounts: no audience in Egypt. IndexNow covers Naver and Seznam anyway.
- Paid "submit to 500 search engines" services: useless or harmful. Skip them.

---

## 2. Maps and local presence

### 2.1 Google Business Profile (priority 1, the single most important item: 1 h setup + verification wait)
Searches like "مصنع أكياس بلاستيك قليوب", "شنط بلاستيك مطبوعة بالقليوبية" and "مصنع شنط قريب مني" are answered by the Maps "local pack" first. Only a verified Business Profile appears there.
- URL: https://business.google.com (Google Business Profile Manager). Use the same Google account as Search Console.
- **First search Maps for "البركة بلاست قليوب".** If a pin already exists (created by a customer or by Google), **claim it** ("Own this business?") instead of creating a duplicate. If several duplicates exist, claim one and report the others as duplicates.
- **Business type:** the factory has an address and customers can come to it, so set it up with the **real address shown** and drop the pin precisely on the factory gate. If clients never visit, choose *service-area business* instead: hide the address and set the service area to governorates (Qalyubia, Cairo, Giza, Alexandria …, max 20). Don't list a fake storefront.
- **Name:** `البركة بلاست`. No extra keywords.
- **Categories** (type in English or Arabic and pick from the dropdown; names below are what Google's list typically offers, so confirm in the picker):
  - Primary: **Plastic bag supplier** (مورد أكياس بلاستيكية). If it isn't offered, use **Packaging company** or **Manufacturer**.
  - Secondary (up to 9; add only what's true): *Packaging company*, *Plastic products wholesaler* / *Plastic products supplier*, *Packaging supply store* (only if you sell from the premises). Avoid retail "store"/"shop" categories such as *Bag shop* if you don't run a shop. A good set is: Plastic bag supplier + Packaging company + Plastic products wholesaler + Manufacturer.
  - Check what the top 3 competitors in the Qalyub/Shubra el-Kheima area use (open their profile on Maps; the category shows under the name) and mirror the relevant ones.
- **Phone:** +20 100 992 3040. **Website:** https://elbarakaplast.com/ (optionally with `?utm_source=google&utm_medium=organic&utm_campaign=gbp` to see GBP clicks in analytics; that tagged URL is fine because the canonical tag strips it). **Hours** as above, and set special hours for Eid/holidays.
- **Description:** the Arabic text from section 0 (max 750 characters, no links/phone/promos in the description in Google's rules; remove the WhatsApp sentence if Google flags it).
- **Products** section: add all 5 products with the real photos, the Arabic name, a 1-line description, "Get quote" button → the product URL (`/products/1` … `/products/5`).
- **Services:** طباعة الشعار على الشنط، تصميم الشعار، عينة مجانية، توصيل لكل المحافظات.
- **Attributes:** WhatsApp chat button (Messaging/WhatsApp attribute if offered), "Online estimates", payment methods (cash, InstaPay/Vodafone Cash if listed).
- **Verification:** today Google mostly asks for a **video** (continuous clip: street/landmark outside → company sign at the gate → inside: machines, printing, stock of bags with your logo, a document/invoice with the business name). Prepare a **permanent sign with "البركة بلاست"** at the gate before recording, because it's the commonest reason for rejection. Other options (phone/SMS, postcard) appear for some businesses.
- **Photos (most influential after reviews):** at least 10 at the start, then 2–4 a month: logo (square), cover (the og-image style is good), exterior with sign, production line, printing machine, finished bags of each type, packed orders ready to ship, the team at work. Real photos only, taken on site, without text overlays. Geotagging photos does nothing, so don't bother.
- **Posts:** one per week (Updates/Offers): a new client's printed bag (with permission), "عينة مجانية", seasonal (Ramadan/Eid bags, back-to-school), each with a photo and "Learn more/Call" button to a product page.
- **Q&A:** add 5–8 real questions and answers from the site FAQ (minimum quantity, lead time, delivery, payment, free sample). Answer quickly any question the public asks.
- **After verification:** copy the profile's share link ("Share" → `https://maps.app.goo.gl/...`) and the "Ask for reviews" link (`https://g.page/r/.../review`). Send both to the developer. They should:
  - replace `COMPANY_MAPS_URL` in `src/constants/company.ts` (today it's a generic Maps *search* for "قليوب المنطقة الصناعية الأولى", not your pin) with the profile link, which also updates `hasMap` in the JSON-LD;
  - add `sameAs: [GBP link, Facebook, Instagram, TikTok, LinkedIn, …]` and `geo` (lat/long of the pin) to the `LocalBusiness` JSON-LD in `src/utils/seo.ts`;
  - optionally embed the Map on the Contact section.

### 2.2 Bing Places for Business (priority 2, 10 min)
- URL: https://www.bing.com/forbusiness (the new portal since Oct 2025, replacing bingplaces.com). It has **"Import from Google Business Profile"**, so do it after GBP is verified. Check every field after the import: some users reported fields such as address, category or hours missing after the redesign. Egypt isn't explicitly named in Microsoft's public country list. If Egypt isn't selectable, skip it: Bing Maps also pulls from data partners.

### 2.3 Apple Business Connect / "Apple Business" (priority 3, 20 min)
- URL: https://businessconnect.apple.com. Apple's help pages now call it "Apple Business" and keep a per-country feature-availability table. Check whether Egypt allows "place cards / Maps" before investing time (I couldn't open Apple's support page from this environment). It shows the factory on Apple Maps and Siri for iPhone users. Use the same NAP and photos.

### 2.4 Waze (priority 3, 10 min)
- Simplest route: in the Waze app at the factory, "Add a place" → category *Professional & Public → Factory/Industrial*, or "Shopping & Services". Or use the Waze Map Editor (https://www.waze.com/editor). New editors' places are reviewed by volunteer editors, and you may need to have driven there with Waze recently. Use the same name and phone.

### 2.5 OpenStreetMap (priority 3, 15 min)
- URL: https://www.openstreetmap.org → create an account → Edit (iD editor) → add a point at the factory: `name=البركة بلاست`, `name:en=El Baraka Plast`, `craft=` / `industrial=` or `man_made=works` + `product=plastic_bags`, `phone=+20 100 992 3040`, `website=https://elbarakaplast.com`, `opening_hours=Sa-Th 08:00-17:00`. OSM feeds many apps (Organic Maps, some car navigation, DuckDuckGo maps partially, Snapchat, etc.). Don't add marketing text: OSM is a factual map.

### 2.6 Social profiles (citations, `sameAs`, and leads)

Use the same name, logo, cover, phone, website and address on each.

| Platform | Priority | Setup | Why |
|---|---|---|---|
| **Facebook Page** (https://www.facebook.com/pages/create) | 1 (most Egyptian SMB buyers search and message here) | Category: *Manufacturer* / *Plastic Manufacturer* / *Packaging*. Add address and map, hours, WhatsApp button (Page → Add button → WhatsApp: 201009923040). Username such as `facebook.com/elbarakaplast` | Leads, reviews/recommendations, a strong brand result for "البركة بلاست" |
| **Instagram Business** | 1 | Handle `@elbarakaplast` (same handle everywhere if free). Link in bio → website. Weekly reels of printing/production | Visual proof; brand owners (the second buyer group) live here |
| **WhatsApp Business** | 1 | Business profile: same name, address, hours, website, catalog with the 5 products | Already the main channel; the catalog adds trust |
| **TikTok Business** | 2 | Same handle; short videos of the machines printing logos (these do well in Egypt) | Reach and brand searches |
| **LinkedIn Company Page** (https://www.linkedin.com/company/setup/new/) | 2 | Industry *Packaging and Containers Manufacturing*; English description; location Qalyub | B2B credibility with purchasing managers and exporters; a high-authority profile link |
| **YouTube channel** | 3 | Upload the same factory videos; description with website | Videos show in Google results; can embed on the site later |
| X / Pinterest | skip | | Low value for this audience |

After creation, give the developer the URLs for `sameAs` (see 2.1).

---

## 3. Egyptian, Arab and B2B directories (checked to exist via search, Dec 2026)

Rule: list only where the listing is real and moderated, or where buyers actually look. Never pay for "SEO directories" or link packages.

| # | Directory | URL | Cost | Why | Priority |
|---|---|---|---|---|---|
| 1 | **Yellow Pages Egypt** (يلو بيدجز) | https://yellowpages.com.eg ("Get Listed Free" in the header; Arabic site `/ar`) | Free basic listing; paid upgrades are optional (only if their sales rep offers good placement in "Printed Plastic Bags Factory") | The #1 Egyptian business directory. Already has categories such as *Printed Plastic Bags Factory*, *Plastic Bag Factory*, *Plastic Bag Printing* and *Plain Bags* that rank on Google. Strong local citation, appears for "مصنع أكياس بلاستيك" | **1** |
| 2 | **Facebook / Google / Bing / Apple** (section 2) | — | Free | — | 1 |
| 3 | **MadeInEgypt.com** | https://madeinegypt.com (listing request form; info@madeinegypt.com) | Free (they may remove free listings at their discretion) | Directory of Egyptian manufacturers for foreign buyers; a backlink plus export leads. Requires a registered Egyptian manufacturer, which you are. Make sure you're on `madeinegypt.com`; a similar `.net` domain exists | 2 |
| 4 | **Kompass Egypt** | Kompass Egypt directory on kompass.com (look for "Register your company"; the exact sign-up URL wasn't confirmed) | Free basic; paid "Booster" not needed | International B2B database used by procurement teams; long-lived citation | 2 |
| 5 | **ExportHub** | https://www.exporthub.com | Free supplier profile; paid Standard/Gold/VIP tiers | Other Egyptian bag makers (for example AlAnsar Plast) list "Plastic bags" there. Only if you want export enquiries | 3 |
| 6 | **Alibaba.com** (seller) | https://seller.alibaba.com | **Paid**: Gold Supplier is about **$4,700/year** per Alibaba's 2026 seller blog; price varies by region | Real export leads, but expensive and needs an English-speaking responder. **Skip for now**; revisit only if export becomes a goal | 4 (later) |
| 7 | **TradeKey / Go4WorldBusiness / EC21** | tradekey.com, go4worldbusiness.com | Free tiers exist; high spam | Mostly low-quality enquiries; links are generally nofollow. Optional at most | 4 (skip) |
| 8 | **dubizzle Egypt** (formerly OLX Egypt) | https://www.dubizzle.com.eg (post ad; business packages at `/advertise`) | Free ads (limits per category); paid "featured" | Egyptian shop owners do search dubizzle for "أكياس بلاستيك مطبوعة" / "شنط مطبوعة". Post 1 ad per product in *Business & Industrial*-type categories with real photos, the price "حسب الكمية" and the phone. Ads expire, so renew them. Lead source, not SEO | 2 |
| 9 | **Expat.com Egypt business directory** | https://www.expat.com/en/business/africa/egypt/ | Free basic | A minor citation | 4 |
| 10 | **Federation of Egyptian Industries (FEI), Chamber of Chemical Industries, plastics division** (اتحاد الصناعات المصرية، غرفة الصناعات الكيماوية، شعبة البلاستيك) | https://www.fei.org.eg | Membership fee (often required anyway for factory licensing and imports of raw material; ask your accountant if you're already a member) | Member directory and a high-trust `.org.eg` link; tenders and industry events | 2 (if already a member, just ask them to list the website) |
| 11 | **Egyptian Plastic Exporters & Manufacturers Association (EPEMA)** | Listed on Yellow Pages: 6 Mohamed Galal St., Heliopolis, Cairo | Membership | Industry body (says it covers >90% of processing capacity); member listing, networking | 3 |
| 12 | **Chemical & Fertilizers Export Council (المجلس التصديري للصناعات الكيماوية والأسمدة)** | Search "CEC Egypt" / "المجلس التصديري للكيماويات" for the current site | Membership (for exporters) | Only relevant if you export; it exhibits at PLASTEX | 4 (later) |
| 13 | **PLASTEX Cairo** (plastics and rubber trade show) | https://www.plastexegypt.com | Visiting is free; exhibiting is paid | The 2026 edition was 9–12 Jan 2026 at the Egypt International Exhibition Centre. The next is listed for **9–12 Jan 2028**. Visiting is useful for supplier/client contacts; exhibitors get a directory link | 4 (plan for 2028) |
| 14 | **Dun & Bradstreet (D-U-N-S) Egypt** | https://www.dnb.com (directory already lists Qalyubia plastics makers) | Free D-U-N-S request | Trust signal for large-company procurement, and Apple Business uses D-U-N-S in some flows | 3 |

Checked and **not recommended**:
- **Dalil Masr** (dalilmasr): its site is closed (Trustpilot says so).
- "Waseet": the Egyptian print classifieds no longer have a meaningful online directory. Dubizzle replaces them.
- Jumia: B2C retail, and you sell wholesale by quote only. Bayt: a jobs site, useful only for hiring (a company page is a minor citation; optional).
- Any site that asks for payment "for backlinks" or "SEO submission".

How to fill each listing: the NAP from section 0 exactly, the Arabic description (English where required), the 5 products with real photos, a link to the homepage plus, where allowed, to each product page, and the logo. Record each in the tracking sheet.

---

## 4. Reviews: legitimate strategy

Reviews are the strongest Maps ranking and conversion factor you control.

1. **Who to ask:** every customer who received an order, 2–3 days after delivery, when they're happy. Start with your 20–30 best repeat customers (since 2011 you have many). This gives a quick start.
2. **How:** send the GBP "Ask for reviews" short link on WhatsApp with a ready Arabic message:
   > أهلاً أستاذ/ة …، شكراً لثقتك في البركة بلاست 🙏 لو الشنط عجبتك، يسعدنا تكتب رأيك في دقيقة على جوجل: <رابط التقييم> — رأيك بيساعد أصحاب المحلات يعرفونا.
   Also print a small card or QR code with the review link and put it in each delivered carton.
3. **Ask them to mention what they ordered** (for example "شنط سوفت لمحل الملابس"). Natural keyword text in reviews helps relevance. Don't write the review for them.
4. **Reply to every review** within 48 h, in Arabic, by name, mentioning the product. Reply politely to negative ones with a fix offer ("تواصل معنا على واتساب …").
5. **Never:** buy reviews, review yourself or have employees/family review, offer discounts or gifts in exchange for reviews (against Google's policy; it can remove all your reviews or suspend the profile), or use review "gating" (asking only happy customers via a filter form). Asking every customer is fine.
6. Also collect **Facebook recommendations** the same way. Once the owner has real written quotes **with permission**, the site can show them (PRODUCT.md: real testimonials only).
7. Goal: about 20 reviews in the first 2 months, then a steady 4+ a month. A steady pace beats a burst.

---

## 5. Backlinks and off-page: legitimate strategy (no buying, no PBNs, no link exchanges)

Best value first:
1. **Your customers' websites and pages:** brands whose bags you print can add "شنط التغليف من البركة بلاست" with a link in their footer, "about us" or a blog post. Ask the ones with websites or Instagram shops. Offer to supply product photos. These are the most relevant links you can get.
2. **Suppliers and partners:** raw-material traders (granules/polyethylene), ink and machine suppliers, and couriers often have "clients"/"partners" pages. Ask to be listed.
3. **Industry bodies** (FEI chamber, EPEMA, Export Council): membership directory links (section 3).
4. **Local and industrial-zone pages:** Qalyub city/Qalyubia governorate investment pages, the industrial zone association, and local business groups.
5. **Content that earns links and AI citations** (needs a site change: a simple `/blog` or "دليل" section, which requires a new route in `scripts/prerender.ts`). Write useful Arabic guides that buyers search for:
   - "الفرق بين الشنط البلاستيك HDPE و LDPE والسوفت" (which to choose for a clothing store)
   - "إزاي تحسب كمية الشنط بالكيلو؟ كام شنطة في الكيلو حسب المقاس والسمك"
   - "مقاسات شنط البلاستيك المطبوعة الشائعة للمحلات"
   - "خطوات طباعة شعارك على الشنط: التصميم، العينة، التنفيذ"
   - "بدائل الأكياس البلاستيك: شنط القماش غير المنسوج"
   Each with real photos and a quote CTA. Share each in Facebook groups for shop owners and on LinkedIn.
6. **Egyptian press / PR:** a short Arabic story (a family factory since 2011 in Qalyub, local manufacturing, jobs) pitched to local news sites (for example Qalyubia news pages, business sections of Youm7/Masrawy/Al-Mal). Only if there's a real hook: a new production line, a new product, a sustainability step (cloth bags).
7. **Community answers:** helpful answers in Arabic Facebook groups for clothing-shop and online-store owners and on Quora Arabic, mentioning the site only where relevant. These are mostly nofollow but drive leads and brand searches.
8. **YouTube/TikTok videos** with the website in the description: brand signals and referral traffic.

Avoid: paid link packages, "guest post" farms, directory blasts (hundreds of foreign directories), comment spam, link exchanges, and the old Lovable domain linking to the new one (ask Lovable to unpublish it instead).

---

## 6. Step-by-step checklist (in order)

Time estimates are for the owner, with the developer's part marked **[dev]**.

### Week 1: foundations (≈ 4–5 h total)
- [ ] **Write down the master business card** (section 0) and create the listings tracking sheet. *20 min*
- [ ] **Put a permanent sign "البركة بلاست" at the factory gate** (needed for Google video verification and real photos). *depends on sign maker*
- [ ] **Take 15–20 real photos and 3–4 short videos** (gate with sign, machines, printing, each bag type, packed orders, team). *1 h*
- [ ] **Google Search Console:** Domain property, DNS TXT verification (Vercel or Hostinger DNS), submit `sitemap.xml`, request indexing of 6 URLs, add a backup owner. *30 min + wait*
- [ ] **Bing Webmaster Tools:** import from GSC, confirm the sitemap, submit 6 URLs. *10 min*
- [ ] **Google Business Profile:** search for and claim, or create; categories, hours, description, products, services, photos; start verification (video). *1–1.5 h + 1–14 days wait*
- [ ] **Facebook Page + Instagram Business + WhatsApp Business profile/catalog** with identical NAP. *1 h*
- [ ] **[dev]** Add `<lastmod>` to the sitemap generator; remove or unpublish the stale lovable.app site. *30 min*

### Week 2: maps and top directories (≈ 3 h)
- [ ] After GBP verification: copy the profile link and the review link → **[dev]** update `COMPANY_MAPS_URL`, add `sameAs` + `geo` to the JSON-LD. *dev 30 min*
- [ ] **Bing Places:** import from GBP and check all fields. *15 min*
- [ ] **Apple Business Connect** (if Egypt is supported). *20 min*
- [ ] **Waze** place and **OpenStreetMap** point. *25 min*
- [ ] **Yellow Pages Egypt** free listing (Arabic and English), in "Printed Plastic Bags Factory" / "Packaging". *30 min*
- [ ] **dubizzle Egypt:** 1 ad per product (5 ads) with real photos. *45 min*
- [ ] **Review campaign start:** WhatsApp message to 20–30 best customers; print QR review cards for cartons. *1 h*

### Weeks 3–4: B2B and secondary (≈ 2–3 h)
- [ ] **LinkedIn company page** and **TikTok**; first 3 videos. *1 h*
- [ ] **MadeInEgypt.com** listing request, **Kompass Egypt** free profile. *40 min*
- [ ] **[dev]** **IndexNow:** key file in `public/`, a post-deploy ping script or action; **Yandex Webmaster** via meta tag or DNS + sitemap. *dev 45 min, owner 10 min*
- [ ] Ask **FEI chamber / EPEMA** (if a member) to list the website; request a **D-U-N-S** number. *30 min*
- [ ] Ask 5 customer brands and 3 suppliers for a link from their site or page. *1 h (messages)*

### Ongoing (≈ 1–2 h per week)
- [ ] 1 Google Business post per week, plus 2–4 new photos a month. *20 min/week*
- [ ] Ask every delivered customer for a review; reply to all reviews within 48 h. *15 min/week*
- [ ] Renew dubizzle ads when they expire. *10 min/week*
- [ ] Search Console + Bing check: indexing errors, top queries; adjust titles/descriptions for queries with impressions but few clicks. *20 min/week*
- [ ] **[dev]** 1–2 Arabic guide articles per month (needs a blog route + prerender entry). *2–3 h each*
- [ ] Update every listing (tracking sheet) and `public/llms.txt` whenever the phone, hours, products or terms change.
- [ ] Every 3 months: search "البركة بلاست" on Google, Bing and Maps; fix any wrong or duplicate listing.

### Skip or later
- Alibaba Gold Supplier (about $4,700/yr), TradeKey/EC21, Baidu/Naver/Seznam accounts, paid SEO directory submissions, PLASTEX exhibiting (next edition about Jan 2028).

---

## 7. Notes for the developer (repo changes these steps lead to)
1. `index.html`: add the Yandex (and, if not using DNS, Bing `msvalidate.01` / Google `google-site-verification`) meta tags. These are site-wide, so `index.html` is the right place.
2. `public/<indexnow-key>.txt` and a post-deploy IndexNow ping (not inside `npm run build`).
3. `scripts/generate-sitemap.ts`: real `<lastmod>` per URL.
4. `src/constants/company.ts`: `COMPANY_MAPS_URL` → the verified GBP link.
5. `src/utils/seo.ts`: `LocalBusiness` gets `sameAs` (GBP, Facebook, Instagram, TikTok, LinkedIn, YouTube) and `geo` (lat/long), and possibly `postalCode` once confirmed.
6. Optional: a `/blog` (or `/guides`) route; it must be added to the `routes` list in `scripts/prerender.ts` and to the sitemap generator.
7. Unpublish `barakah-plastic-web.lovable.app` in Lovable (duplicate, stale content).

## Sources (searched 2026-12-21)
- Google sitemap ping deprecation: https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
- Bing import from GSC: https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools
- ChatGPT search and Bing: https://www.seroundtable.com/bing-powers-chatgpt-search-38345.html; mixed later reports: https://www.mediapost.com/publications/article/407692/chatgpt-uses-google-for-back-up-answers-test-conf.html
- IndexNow: https://www.indexnow.org/documentation, https://www.indexnow.org/faq, https://www.bing.com/indexnow/getstarted, https://yandex.com/support/webmaster/indexnow/reference.html
- Yandex verification: https://yandex.com/support/webmaster/service/rights.html
- New Bing Places (Oct 2025): https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research, https://searchengineland.com/new-bing-places-for-business-is-live-462994
- GBP categories and verification: https://support.google.com/business/answer/7249669, https://support.google.com/business/answer/14271705, https://searchengineland.com/guide/2025-change-to-gbp-verification
- Waze: https://support.google.com/waze/answer/6263233
- Yellow Pages Egypt categories: https://yellowpages.com.eg/en/map-search/printed-plastic-bags-factory, https://yellowpages.com.eg/en/keyword/plastic-bag-factory
- MadeInEgypt: https://madeinegypt.com/about.html
- Kompass Egypt: https://us.kompass.com/z/eg/a/machine-tools-plastics-processing/5370021/
- ExportHub example: https://www.exporthub.com/alansar-plast/profile.html
- Alibaba pricing: https://seller.alibaba.com/pricing, https://seller.alibaba.com/blogs/2026/southeast-asia/food-beverage/gold-supplier-membership-guide-alibaba-b2b
- dubizzle Egypt: https://www.dubizzle.com.eg/advertise
- Dalil Masr closed: https://www.trustpilot.com/review/www.dalilmasr.com
- FEI: https://uac-org.org/en/arabchamber/affiliated-members/federation-of-egyptian-industries; PLASTEX: https://www.plastexegypt.com, https://www.plastech.biz/en/trade-shows/Plastex-Egipt
- D&B Qalyubia plastics: https://www.dnb.com/business-directory/company-information.plastics_product_manufacturing.eg.qalyubia.html
