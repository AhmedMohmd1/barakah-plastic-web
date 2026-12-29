# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two overlapping buyer groups, both business-facing rather than end consumers:

- **B2B wholesale buyers** — shop owners, clothing retailers, supermarkets, factories, and purchasing managers who need bulk plastic, non-woven or cellophane bags for their operations.
- **Brand-owner individuals** — small business owners and entrepreneurs who want their own logo printed on bags for their store or online brand (not reselling bags themselves, but branding their packaging).

Both groups arrive to request a price quote (bulk quantities), not to buy single units online — there is no retail checkout/cart, only quote-request modals and WhatsApp contact.

## Product Purpose

Baraka Plast (البركة بلاست) manufactures and sells five categories of bags — custom logo-printed plastic bags, soft bags for clothing stores, non-woven fabric bags, taped cellophane bags, and ziplock bags — and takes wholesale/bulk orders, including custom logo printing, with delivery across Egypt's governorates. Success is a qualified quote request (via the quote modal, contact form, or WhatsApp) that converts into a bulk order.

## Positioning

Own, vertically-integrated factory (not a broker/reseller) operating continuously since 2011, now with 5+ production lines and in-house custom logo printing across multiple bag material types. The five-category range under one factory relationship — rather than sourcing each bag type from a different supplier — is the differentiator competitors would need real manufacturing investment to copy.

## Operating Context

- No online checkout: every path (hero CTA, product detail pages, contact form) leads to a quote request, not a purchase.
- Quote requests from the contact form and the product quote modal go to `/api/lead`, which forwards them to order-hub (the owner's internal order system).
- WhatsApp is a first-class contact channel alongside the form.
- Factory location: قليوب - طريق مصر اسكندرية الزراعي، المنطقة الصناعية الأولى. Delivery claimed to all Egypt governorates.
- The site is in Arabic (RTL, the default) and English (LTR, under `/en`). *(Updated 2026-12: every page exists in both languages, with the same facts, prices and terms.)* English readers are shop owners, brands and purchasing managers who buy printed bags in bulk in Egypt.

## Capabilities and Constraints

- Static product catalog (5 products, no backend/CMS) — adding a product means editing `src/constants/products.ts` and `src/content/ar/products.ts` and `src/content/en/products.ts` (its words in each language), and adding images to `public/images/`.
- **Minimum order quantity:** *(Updated 2026-12: this line was stale.)* The owner's minimums: 50 kg for plastic bags (soft bags included), 100 pieces for non-woven fabric bags, 100 kg for cellophane bags and 100 pieces for ziplock bags. They live in each product's `minOrder` and the FAQ, in both languages; change them together.
- **Production capacity: no verifiable figure yet.** Hero currently uses a vague qualitative claim ("طاقة إنتاجية كبيرة") in place of a real number/certification — do not fabricate a specific capacity, output volume, or certification.
- *(Updated 2026-12: stale.)* The duplicate quote modals are gone. `RequestQuoteModal`, loaded through `LazyRequestQuoteModal`, is the only quote modal.

## Brand Commitments

- Name: البركة بلاست, in English **El Baraka Plast**. Founded 2011, one production line initially, now an integrated factory with 5+ lines.
- Voice: direct, trust/reliability-forward (quality, delivery commitments, long-term partnership), not playful or irreverent. In English: professional, clear and friendly, short sentences, facts first, no hype, "colour" spelling. Say "non-woven fabric bags", never "canvas" or "cloth".
- Palette/typography/visual system already established (navy/blue "Industrial Precision Grid" system, Cairo/Tajawal fonts) — governed separately if/when DESIGN.md is documented, not by this file.

## Evidence on Hand

- Real: founding year (2011), factory address, phone (01009923040), email (info@elbarakaplast.com), the 5 real product categories with real specs and photos.
- **Removed — fabricated placeholders:** *(Updated 2026-12: `Testimonials.tsx` no longer exists.)* The site once had four invented testimonials (محمد أحمد, سارة محمود, أحمد خالد, فاطمة علي). They were removed. Don't bring them back; add testimonials only when the owner supplies real quotes.
- No certifications, press mentions, or real production-capacity figures exist yet (see Capabilities and Constraints).

## Product Principles

1. Every path optimizes for a quote request, not a transaction — never design toward an implied cart/checkout.
2. Don't fabricate numbers or proof (MOQ, capacity, certifications, testimonials) where the business hasn't supplied real ones — deflect to contact instead.
3. Design for two buyer mindsets at once: a purchasing manager evaluating a bulk supplier, and a small brand owner who just wants their logo on a bag — copy and hierarchy should serve both without forking into separate sites.
4. Arabic is the main language and the default for new visitors. English is a full second version, not a summary: whatever changes in one language changes in the other, and neither says anything the other does not.
5. One factory, five categories, since 2011 — reinforce this as the core credibility story rather than generic "quality" claims.
