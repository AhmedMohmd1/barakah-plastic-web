# Product page: clearer details and mobile layout

Date: 2026-12-12. Size: small change. Branch: `test`.

## Why

Buyers find the product page unclear. The page shows a photo and a spec list full of "حسب الطلب", but not what buyers ask before ordering (minimum order, how long it takes, how to pay). On mobile the first screen is only the photo; the name, the facts and the quote button come later.

## Goals

- A buyer on a phone sees what the product is and the key order facts without hunting.
- Spec values read as the important part: values bold, labels quieter.
- Ordering stays one tap away.

## Non-goals and anti-goals

- No new numbers. Every fact must come from the owner (today: the FAQ answers). Don't guess an MOQ for a product the owner hasn't covered.
- No rewrite of the spec values themselves (option C, waits on the owner).
- Desktop keeps its two-column layout; only the specs and facts box change there.

## Approaches

- A: layout only (bold values, mobile reorder, compact related row). Cheapest, but the details stay vague.
- **B (chosen by the user): A plus an order-facts box** built from the owner's FAQ answers.
- C: B plus rewriting vague spec values. Needs thickness and size ranges from the owner.

## Design

1. **Mobile order** (below `lg`): breadcrumb, then product name and short description, then the photo, then order facts, specs, buttons, other products. Desktop stays: gallery on one side, everything else on the other.
2. **Photo on mobile**: shorter frame (4:3 instead of square), whole image visible (contain on the muted background) so the baked-in poster text isn't cut. Desktop unchanged.
3. **Order-facts box** (new), above the specs, a compact block of label/value rows:
   - أقل كمية: per product. Printed plastic bags (id 1): 50 كيلو. Cloth bags (id 3): 100 قطعة. Soft bags, cellophane and ziplock (ids 2, 4, 5): "حسب المنتج، اسألنا" until the owner confirms.
   - مدة التنفيذ: 7 إلى 10 أيام لأغلب المنتجات، بعد اعتماد التصميم ودفع العربون (same hedge and condition as the FAQ).
   - الدفع: عربون 50% والباقي عند الاستلام (نقدًا، إنستاباي، فودافون كاش).
   - التصميم: نصمم لك أو نعدّل تصميمك.
   Shared facts live in one constant next to the company facts; the MOQ is an optional field on each product, so the FAQ and the page can't drift without someone noticing.
4. **Specs**: value bold in the text colour, label regular in the muted colour (today it's the other way round).
5. **Other products on mobile**: one horizontal swipe row of smaller cards instead of four full-width cards stacked. Desktop keeps the 4-column grid.
6. **Wording**: the product CTA uses the site's spelling, "أطلب عرض سعر لهذا المنتج".

## Constraints

- Follow DESIGN.md: orange only for the quote action and print marks, flat content, Cairo for headings and numbers, reduced-motion fallbacks.
- Prerendering: first render must match the server (no `window` in render output).
- Update DESIGN.md if a new component pattern appears (the facts box), and regenerate `.impeccable/design.json`.

## Left to the builder

Exact spacing and type sizes inside the facts box, card width in the swipe row, and whether the facts box uses icons.
