# Product Page Clarity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make each product page answer a buyer's first questions on a phone: name first, a shorter photo, an order-facts box, bold spec values, a swipe row of other products.

**Architecture:** Order facts come from one constant (`ORDER_TERMS`) plus an optional `minOrder` on each product. A new `OrderFacts` component renders them above the specs. `ProductDetailContent` switches to a grid whose children reorder with Tailwind `order-*` on mobile and explicit columns on `lg`.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind, prerendered with `scripts/prerender.ts`.

**Spec:** `docs/superpowers/specs/2026-12-12-product-page-clarity-design.md`

## Global Constraints

- Arabic UI, RTL. No new facts: only the owner's FAQ answers (50 كيلو for printed plastic bags, 100 قطعة for cloth bags, 7–10 days after design approval, 50% deposit, cash / InstaPay / Vodafone Cash, design help).
- Orange (`cta`) only for the quote button and print marks (`tri-mark`). Content stays flat, no shadows.
- Cairo for headings and numbers, Tajawal body. Every animation keeps a reduced-motion fallback.
- First client render must equal the prerendered HTML: no `window`, `Date` or random values in render output.
- Desktop (`lg` and up) keeps gallery on the right (first column in RTL), sticky, with text on the left.
- No test runner exists. Verification is `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, `npm run build` (prerender fails on broken pages), greps of `dist/`, and browser checks at 390px, 320px and 1366px.
- After `npm run build`, run `git checkout -- public/sitemap.xml` if it shows as modified.
- Commit on `test`, end messages with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`, push to `origin test`. Never touch `main`.

## Review Focus

1. Products without `minOrder` (ids 2, 4, 5) must show "حسب المنتج، اسألنا", never an empty row. Checked in Task 3 by grepping `dist/products/2.html`.
2. At 320px wide the facts box and specs must wrap without horizontal page scroll, and the swipe row must scroll inside itself only. Checked in Task 3 (`document.documentElement.scrollWidth <= innerWidth`).
3. Hydration: the prerendered product page must hydrate without React mismatch warnings. Checked in Task 3 on `npm run preview`.
4. Desktop column placement in RTL: gallery on the right and sticky, name/facts/specs on the left. Checked in Task 3 at 1366px.
5. Single-image products (none today, but `images` is optional): no thumbnails, photo frame still 4:3 on mobile. Covered by `getProductImages` fallback; eyeball only.

---

### Task 1: Order-terms data

**Files:**
- Modify: `src/types/product.ts` (`Product`)
- Modify: `src/constants/products.ts` (ids 1 and 3)
- Modify: `src/constants/company.ts`

**Interfaces:**
- Produces: `Product.minOrder?: string`; `ORDER_TERMS: { minOrderFallback: string; leadTime: string; payment: string; design: string }` exported from `@/constants/company`.

- [ ] **Step 1:** Add `minOrder?: string` to `Product`, with a one-line comment: owner-confirmed minimum order; omit when unknown.
- [ ] **Step 2:** In `PRODUCTS`, set `minOrder: "50 كيلو"` on id 1 and `minOrder: "100 قطعة"` on id 3. Leave 2, 4, 5 without it.
- [ ] **Step 3:** In `company.ts`, export `ORDER_TERMS` (`as const`) with exactly:
  - `minOrderFallback: 'حسب المنتج، اسألنا'`
  - `leadTime: '7 إلى 10 أيام بعد اعتماد التصميم'`
  - `payment: 'عربون 50% والباقي عند الاستلام (نقدًا، إنستاباي، فودافون كاش)'`
  - `design: 'نصمم لك أو نعدّل تصميمك'`
  with a comment that these restate the FAQ answers in `src/components/Faq.tsx` and must change together.
- [ ] **Step 4:** Run `npx tsc --noEmit -p tsconfig.app.json`. Expected: no output.
- [ ] **Step 5:** Commit `feat(products): add order terms and per-product minimum order`.

### Task 2: Product page layout and components

**Files:**
- Create: `src/components/products/detail/OrderFacts.tsx`
- Modify: `src/components/products/detail/ProductSpecifications.tsx`
- Modify: `src/components/products/detail/ImageGallery.tsx` (main image frame)
- Modify: `src/components/products/ProductDetailContent.tsx`

**Interfaces:**
- Consumes: `ORDER_TERMS`, `Product.minOrder` (Task 1).
- Produces: `OrderFacts: React.FC<{ minOrder?: string }>` (default export).

- [ ] **Step 1: `OrderFacts`.** A Mist panel (`bg-muted`, 16px corners, 20px padding, 24px at sm) with an `h2` "معلومات الطلب" styled like the specs heading (`tri-mark`, Cairo bold lg), then a `dl` of four rows in this order: أقل كمية (`minOrder ?? ORDER_TERMS.minOrderFallback`), مدة التنفيذ, الدفع, التصميم. Row layout matches the specs (`grid-cols-[7rem_1fr]`, hairline between rows), label regular muted, value bold foreground. No icons.
- [ ] **Step 2: Specs.** Swap emphasis: `dt` becomes regular weight in `text-muted-foreground`, `dd` becomes `font-bold text-foreground`. Use the same column widths as `OrderFacts` so the two lists line up.
- [ ] **Step 3: Gallery frame.** Main image frame `aspect-[4/3] lg:aspect-square`; image `object-contain lg:object-cover` so the whole poster shows on mobile. Thumbnails unchanged.
- [ ] **Step 4: Page order.** In `ProductDetailContent`, make the top block `grid gap-8 lg:grid-cols-2 lg:gap-x-16` with three children:
  1. `ProductInfo`: `lg:col-start-2 lg:row-start-1`
  2. gallery wrapper: `lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start`
  3. the rest (`OrderFacts minOrder={product.minOrder}`, specs, buttons, trust points) in a `space-y-10` wrapper: `lg:col-start-2`
  DOM order already gives the mobile order (name, photo, rest), so no `order-*` classes are needed.
- [ ] **Step 5: CTA copy.** Change "اطلب عرض سعر لهذا المنتج" to "أطلب عرض سعر لهذا المنتج".
- [ ] **Step 6: Swipe row.** Related list: below `sm` a horizontal row (`flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2`), each `li` `w-64 shrink-0 snap-start`; from `sm` restore `sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:mx-0 sm:px-0` and `sm:w-auto` on items. The `-mx-4 px-4` matches `container-custom`'s `px-4` below md.
- [ ] **Step 7:** Run `npm run lint` and `npx tsc --noEmit -p tsconfig.app.json`. Expected: both silent.
- [ ] **Step 8:** Commit `feat(product-page): order facts, bold spec values, mobile-first order`.

### Task 3: Docs, build and checks

**Files:**
- Modify: `DESIGN.md` (Components: add "Order Facts"; Product Card: note the mobile swipe row on product pages)
- Modify: `.impeccable/design.json` (add an "Order Facts" component entry, same shape as "Fact Strip"; bump `generatedAt`)
- Modify: `CLAUDE.md` (Company facts: mention `ORDER_TERMS` and `Product.minOrder`, and that they mirror the FAQ)

- [ ] **Step 1:** Update the three docs as listed.
- [ ] **Step 2:** `npm run build`. Expected: ends with prerender success, no errors. Then `git checkout -- public/sitemap.xml` if modified.
- [ ] **Step 3:** `grep -c "50 كيلو" dist/products/1.html` ≥ 1, `grep -c "حسب المنتج، اسألنا" dist/products/2.html` ≥ 1, `grep -c "معلومات الطلب" dist/products/5.html` ≥ 1.
- [ ] **Step 4:** `npm run preview`, open `/products/1` and `/products/2` at 390px, 320px and 1366px. Expected: name above photo on mobile; facts box before specs; values bold; at 320px `document.documentElement.scrollWidth <= innerWidth`; swipe row scrolls sideways; desktop gallery on the right and sticky; console has no hydration warnings.
- [ ] **Step 5:** Commit `docs: order facts in DESIGN.md and CLAUDE.md`, push `git push origin test`.
