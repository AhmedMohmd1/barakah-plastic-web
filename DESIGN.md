---
name: البركة بلاست (Baraka Plast)
description: Arabic, RTL catalog and quote-request site for a bag factory in Qalyub that makes and prints five categories of bags for wholesale.
colors:
  primary: "hsl(224 61% 15%)"
  primary-light: "hsl(213 52% 25%)"
  primary-dark: "hsl(224 68% 10%)"
  secondary: "hsl(210 46% 43%)"
  secondary-ink: "hsl(213 52% 25%)"
  cta: "hsl(30 100% 48%)"
  cta-hover: "hsl(29 100% 56%)"
  background: "hsl(0 0% 100%)"
  muted: "hsl(213 30% 96%)"
  muted-foreground: "hsl(213 18% 40%)"
  border: "hsl(213 20% 88%)"
  destructive: "hsl(0 84.2% 60.2%)"
  success: "hsl(142 72% 36%)"
typography:
  display:
    fontFamily: "Cairo, sans-serif"
    fontSize: "3.15rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "normal"
  headline:
    fontFamily: "Cairo, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "normal"
  numeral:
    fontFamily: "Cairo, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Cairo, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.5
  body-lg:
    fontFamily: "Tajawal, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Tajawal, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Tajawal, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
  button:
    fontFamily: "Tajawal, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.625
rounded:
  sm: "12px"
  md: "14px"
  lg: "16px"
  full: "9999px"
spacing:
  gutter: "16px"
  gutter-md: "32px"
  grid-x: "24px"
  grid-y: "48px"
  header-gap: "48px"
  header-gap-md: "64px"
  section: "96px"
  section-md: "128px"
components:
  button-cta:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  button-cta-hover:
    backgroundColor: "{colors.cta-hover}"
    textColor: "{colors.primary}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.background}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  input-field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "44px"
  product-card-media:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
  custom-request-tile:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: "32px"
  contact-panel:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    padding: "40px"
  eyebrow:
    textColor: "{colors.secondary-ink}"
    typography: "{typography.label}"
  navbar:
    backgroundColor: "{colors.background}"
    height: "80px"
  mobile-dock:
    backgroundColor: "{colors.background}"
    height: "64px"
  whatsapp-float:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    size: "56px"
---

# Design System: البركة بلاست (Baraka Plast)

## Overview

**Creative North Star: "The Print Shop Floor"**

The site reads like the floor of a working print-and-bag shop: navy ink on clean white stock, hairline rules, plain facts, and a few orange marks that a printer would recognise. The orange triangle beside every section label is the arrow from the logo. The orange corners around the hero's product proof sheet are crop marks, and the orange line under "بشعارك الخاص" is an ink stroke drawn in from the right. These marks are the system's signature. They tell a buyer that this company prints, and they are small enough that the page still feels sober and trustworthy.

The surfaces are friendly and tactile: pill buttons, softly rounded 16px cards and photos, generous padding, and white space between sections. Density is low and calm, because two kinds of visitor read it at once: a purchasing manager checking a supplier, and a small brand owner who wants a logo on a bag. Everything leads to one action, a quote request. Proof comes from real facts (founded 2011, 5+ lines, five categories, 27 governorates) set as big Cairo numerals, not from decoration.

The whole experience is Arabic and right-to-left. Reading starts at the right edge, "forward" points left, and the layout uses logical (start/end) spacing so it reads naturally in RTL.

**Key Characteristics:**
- Navy-on-white ground, with one alternate pale band and one deep navy band per page.
- One orange: it marks the quote action and the print marks, and nothing else.
- Cairo for headings and numbers, Tajawal for reading text.
- Flat surfaces. Shadows appear only on things that float above the page.
- Right-aligned section headers, each with the orange triangle eyebrow.
- Quiet motion: content rises 30px and fades in once, and reduced motion turns it all off.

## Colors

A navy-and-white industrial palette, kept calm by restraint, with one hot orange used like a printer's mark.

### Primary
- **Navy Ink** (`primary`): the brand colour and the default text colour (`foreground` is the same navy). It is used for headings, body ink, the FactoryProof band, the custom-request tile, the floating WhatsApp button and the text on orange buttons. It is the "ink" of the print shop.
- **Harbour Navy** (`primary-light`): a lighter navy for supporting details, such as the proof list under the hero and the trust points on product pages.
- **Night Navy** (`primary-dark`): the footer ground, one step deeper than the FactoryProof band so the page ends on its darkest note.

### Secondary
- **Press Blue** (`secondary`): the accent blue for icons, borders, focus rings (`ring`), the selection tint and the contact-info icon chips (at 10% opacity). It is too light for small text on white (it passes AA only for large text, icons and borders).
- **Blue Ink** (`secondary-ink`): the AA-safe blue for small text on light grounds: eyebrows, "المواصفات والتفاصيل" card links, step numbers, and link hover colour. It has the same value as Harbour Navy, but its role is "blue text", so use this token name for text.

### Tertiary
- **Logo Orange** (`cta`, hover `cta-hover`): the orange from the logo. It fills the quote-request buttons and draws the print marks (eyebrow triangle, crop marks, ink underline). Text on it is always Navy Ink, which gives about 6:1 contrast; white on this orange fails AA.

### Neutral
- **Paper White** (`background`, also `card` and `popover`): the page ground, cards, inputs and the navbar.
- **Mist** (`muted`): the alternate section band (Products, FAQ), the contact form panel, and image placeholders.
- **Slate Text** (`muted-foreground`): secondary reading text, such as intros, card descriptions, FAQ answers and form hints.
- **Hairline** (`border`, also `input`): dividers, input strokes and the navbar's bottom rule after scroll. On navy, dividers are white at 15% opacity instead.
- **Status:** `destructive` for form errors and `success` for success toasts. `--accent*` is a legacy alias of Press Blue; don't use it in new code. The `sidebar-*` tokens are shadcn leftovers and nothing uses them.

### Named Rules
**The One Orange Rule.** Logo Orange marks two things only: the quote-request action and the small print marks (triangle, crop marks, ink line). Never use it for backgrounds, section bands, icons, body text or secondary buttons. If an orange element is not a quote request and not a mark, it is wrong. The one existing exception is the footer phone number, which turns orange on hover against Night Navy.

**The Navy Text Rule.** Text on orange is always Navy Ink. Text on navy is white, with white at 70–75% opacity for secondary copy.

**The Blue Ink Rule.** Any blue text under 18px uses `secondary-ink`. Raw `secondary` is for large text, icons, borders and rings only.

## Typography

**Display Font:** Cairo (with sans-serif fallback); weights 400, 600, 700 and 800 are loaded.
**Body Font:** Tajawal (with sans-serif fallback); only weights 400 and 700 are loaded.

**Character:** Cairo is geometric and sturdy, good for confident headlines and big factory numbers. Tajawal is lighter and very readable for Arabic body text. The pairing feels practical rather than stylish.

### Hierarchy
- **Display** (Cairo 800, 2.25rem on mobile, 3rem at md, 3.15rem at lg; line-height 1.25): the hero H1 only. It is Navy Ink, and the second line carries the orange ink underline.
- **Headline** (Cairo 700, 1.875rem on mobile, 2.75rem at md; line-height 1.35, balanced wrapping): every section H2 (`.heading-2`), and the H1 on product pages.
- **Numeral** (Cairo 800, 3rem on mobile, 3.75rem at md; line-height 1): the FactoryProof stats. Wrap numbers like "5+" in an inline `dir="ltr"` span so they keep their order.
- **Title** (Cairo 700, 1.25rem): product-card names, step titles, reason titles and FAQ questions (1.125rem). Contact sub-headings use `.heading-3` (Cairo 600, 1.5rem, 1.875rem at md).
- **Body Large** (Tajawal 400, 1.125–1.25rem, line-height 1.625): section intros and the hero lead, in Slate Text, at most about 42rem wide.
- **Body** (Tajawal 400, 1rem, line-height 1.625): descriptions, FAQ answers and form copy.
- **Label** (Tajawal 700, 0.875rem): eyebrows, proof lists, card links and form labels. Do not add letter-spacing and do not uppercase: tracking breaks Arabic's connected script.

### Named Rules
**The Arabic Leading Rule.** Arabic needs looser leading than Latin. Headings never go tighter than 1.25 line-height (`leading-snug` or looser), and body text stays at 1.625.

**The Two-Weight Tajawal Rule.** Tajawal is loaded only at 400 and 700. `font-medium` renders as 400 and `font-semibold` renders as 700, so pick 400 or 700 deliberately, or load the weight first.

## Layout

- **Container:** `.container-custom` centres content at a maximum of 1280px, with 16px side padding on mobile and 32px from md.
- **Section rhythm:** `.section-padding` gives 96px top and bottom on mobile and 128px from md. Section headers sit 48px (64px at md) above their content.
- **Band order on the home page:** Hero (white), Products (Mist), FactoryProof (Navy Ink), HowItWorks (white), FAQ (Mist), Contact (white), Footer (Night Navy). White and Mist alternate, and the single navy band sits in the middle as the proof moment. Keep it to one navy band per page.
- **Grids:** Hero is two columns from lg (text on the right, the product slider on the left). Products are 1, 2, then 3 columns with 24px column gaps and 48px row gaps, and a sixth navy tile completes the grid. FactoryProof stats are 2 columns, then 4 from lg, separated by hairlines. HowItWorks steps are 1, 2, then 5 columns. FAQ is a 1/3 header column beside a 2/3 list. Contact is a 2/5 info column beside a 3/5 form panel.
- **Breakpoints:** Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px). The desktop nav and header CTA appear at lg. The mobile dock shows below md and the floating WhatsApp button from md.
- **Mobile chrome:** the sticky navbar is 72px tall (80px at md), and anchors scroll with 88px padding so headings clear it. The fixed bottom dock adds 64px plus the safe-area inset, so pages need bottom padding of about 112px on mobile.
- **RTL:** use logical spacing (`ps`/`pe`, `border-s`). Arrows that mean "forward" point left (`ArrowLeft`) and move left on hover. Phone numbers and Latin numbers use `dir="ltr"` spans inside RTL text.

## Elevation & Depth

The system is flat by default. Depth comes from tonal bands (white, Mist, navy) and hairline rules, not from shadows. Product cards, the contact panel, stats and steps have no shadow. Shadows appear only on things that float above the page: the navbar after scroll (`shadow-sm`), the open mobile menu, dialogs and the floating WhatsApp button (`shadow-lg`), and the mobile dock (a soft navy shadow cast upward, with an orange centre button lifted 24px above it).

### Shadow Vocabulary
- **Header lift** (`shadow-sm`): the navbar once the page scrolls more than 10px, together with its hairline bottom border.
- **Float** (`shadow-lg`): the floating WhatsApp button, the mobile menu panel and dialogs.
- **Dock** (`box-shadow: 0 -4px 20px -8px rgba(15, 27, 61, 0.15)`): the mobile bottom dock, casting upward.

### Named Rules
**The Flat Floor Rule.** Content sitting on the page is flat. Only overlays and fixed chrome get a shadow. If you want a card to stand out, change its band or tone, not its shadow.

## Shapes

The shapes are soft and friendly, with one round shape for actions and one gentle curve for surfaces.

- **Pills** (`rounded-full`): every button, the floating WhatsApp button, footer icon buttons and the ink underline.
- **Soft corners** (16px): product photos, cards, the custom-request tile, the contact panel and the quote dialog.
- **Small corners** (12–14px): inputs (14px as rendered), the contact icon chips, mobile menu links and gallery thumbnails.
- **Hairlines:** 1px rules in `border` (or `primary` at 15% on light grounds and white at 15% on navy) divide stats, FAQ items and spec rows. HowItWorks uses a dashed navy line at 25% after each step number.
- **Print marks:** the eyebrow triangle is a small 8×9.6px clip-path pointing left, the same arrow as the logo. The hero's proof sheet has 22px L-shaped crop marks in 2px orange at all four corners.

## Components

### Buttons
Tactile and friendly: big pill targets, bold Tajawal labels and short colour transitions.
- **Shape:** full pill, at least 48px tall (44px in the navbar), 28px side padding, with an icon gap of 8px.
- **Quote CTA (`.btn-cta`):** Logo Orange fill with Navy Ink text. Use it for "أطلب عرض سعر" and its variants only. A trailing left arrow slides 4px left on hover.
- **Outline (`.btn-outline`):** transparent, with a navy border at 25% and navy text. On hover the border goes solid and a 5% navy tint appears. Use it for secondary actions such as "تصفح المنتجات" and WhatsApp.
- **Outline on navy (`.btn-outline-light`):** a white border at 30% with white text, and a 10% white tint on hover.
- **Focus:** a 2px ring offset by 2px, navy on light grounds and white on navy. Disabled buttons drop to 60% opacity.

### Section Header (signature)
`SectionHeader` is the one header every section uses: an eyebrow (orange triangle plus Blue Ink label), a right-aligned Headline, an optional Body Large intro, and an optional action set opposite the title on wide screens. Its `tone="dark"` variant turns the text white for the navy band. Never centre a section heading.

### Product Card
The whole card is one link. It has a 4:3 photo with 16px corners on a white well (on a Mist band) that zooms to 1.04× over 500ms on hover, then a Cairo title, a two-line clamped description in Slate Text, and a Blue Ink "المواصفات والتفاصيل" link with an arrow. There is no border and no shadow. Photos are cropped from the bottom (`object-bottom`) because the source images have a printed title band at the top. On product pages below 640px, the other-products cards sit in one sideways swipe row (16rem cards, snapping) instead of a stacked list.

### Hero Product Slider (press proof)
The hero's visual is an auto-advancing slider of the five products (`HeroProductSlider`), set as a printer's proof sheet. The sheet is a square-cornered white panel with a 1px Hairline border and 22px orange crop marks at all four corners (the only square-cornered surface on the site: it is a sheet of stock, not a card). Its 4:3 stage has a faint Mist glow behind the product. Each product's name is set in Cairo 800 Navy Ink, right-aligned at the top (about 4.2vw on desktop, up to 4.25rem), and the product itself is a transparent cutout (`public/images/slides/product-<id>.webp`, made by `scripts/make-slide-cutouts.py`) standing in front of the name toward the left, tucked just under its last line, with a soft navy floor shadow and drop shadow. No photo backdrop and no caption chip.

Under the stage, a ruled footer row carries the Blue Ink "المواصفات والتفاصيل" link (it names the product for screen readers), five square progress bars (10px tall, Hairline border, Mist fill; the active one fills with navy from the right over the 5s interval), the "01 / 05" counter in Cairo bold with tabular numerals, and a 44px pause/play button. Below 640px the bars and counter move to their own ruled row, full width. Slides crossfade over 500ms while the bag rises 16px on the house easing. It pauses on hover, keyboard focus, a hidden tab or the pause button, and swipes on touch (RTL: swiping right brings the next product). With reduced motion it does not autoplay, does not animate, and hides the pause button.

### Custom-Request Tile
A Navy Ink tile with 16px corners and 32px padding that fills the sixth grid slot. It has a white-toned eyebrow, a title, a short line of copy and an orange CTA. It is the only navy card on a light band.

### Fact Strip
FactoryProof's facts are set as a definition list: a big Cairo numeral, a bold label under it and a small 70% white note, separated by white hairlines. Real facts only.

### Order Facts
On product pages, a Mist panel with 16px corners (20px padding, 24px from sm) under an `h2` "معلومات الطلب" with the orange triangle. It is a definition list of four rows (أقل كمية, مدة التنفيذ, الدفع, التصميم) separated by 10% navy hairlines: the label in Slate Text at regular weight, the value in bold Navy Ink. The spec list under it uses the same label/value emphasis. Values come only from `ORDER_TERMS` and each product's `minOrder`; a product without a confirmed minimum says "حسب المنتج، اسألنا".

### Inputs / Fields
- **Style:** white fill, 1px Hairline stroke, 14px corners, 44px tall, with 14px Tajawal text. Labels sit above the field in Label style; required fields end with `*`.
- **Focus:** the border shifts to Press Blue and a 2px Press Blue ring appears at 30%.
- **Error:** the border turns `destructive`, with a short error line under the field (`role="alert"`), linked through `aria-describedby`.
- **Layout:** the contact form sits in a Mist panel with 16px corners (24px padding, 40px at md), in two columns from md. The quote dialog is a white 16px-corner dialog, at most 32rem wide, with an eyebrow and a Cairo title.

### Navigation
- **Desktop:** a white sticky bar with the logo on the right, five links (Tajawal 700, about 15px, Navy Ink, hover to Blue Ink), and an orange quote CTA on the left. A hairline and `shadow-sm` appear after scroll.
- **Mobile:** a menu button opens a white panel under the bar with a 40% navy backdrop, large tappable links with 12px corners, and a full-width orange CTA. Esc closes it, and focus moves into it and returns afterwards.
- **Bottom dock (mobile):** white at 95% with a backdrop blur, four items (navy at 80%) around a raised 56px orange circle with a white 4px ring. That circle is the quote action.
- **Floating WhatsApp (desktop):** a 56px Navy Ink circle with a white ring, at bottom left. It is deliberately navy, not WhatsApp green.

### FAQ
Native `<details>` rows divided by navy hairlines at 15%. The question is a Cairo title and the chevron rotates 180° when open. The answer is Slate Text with end padding.

### Footer
A Night Navy ground. The logo sits on a white 12px-corner plate so it stays legible. Column headings are Cairo 700 with the orange triangle, links are white at 70% (white on hover), and the phone number is large white text. A white 10% hairline separates the copyright row. Social and contact icons are 44px outline pills.

## Do's and Don'ts

### Do:
- **Do** open every section with `SectionHeader` (eyebrow with orange triangle, right-aligned Headline).
- **Do** use `.btn-cta` (Logo Orange, Navy Ink text, pill) for every quote request, and `.btn-outline` for everything else.
- **Do** set reading text in Tajawal 400 at 1.625 line-height, and headings and numbers in Cairo 700–800.
- **Do** use `secondary-ink` for any blue text under 18px.
- **Do** keep content flat. Use bands (white, Mist, one navy) and hairlines for structure.
- **Do** keep motion to a single 30px rise-and-fade on `cubic-bezier(0.16, 1, 0.3, 1)` over 600ms, with 75ms staggers, and keep the reduced-motion fallbacks.
- **Do** mirror for RTL: "forward" arrows point left, use logical spacing, and wrap Latin numbers and phone numbers in `dir="ltr"`.
- **Do** keep touch targets at least 44px (`min-h-11`).

### Don't:
- **Don't** use Logo Orange for anything other than the quote action and the print marks, and never put white text on it.
- **Don't** add a second navy band or more accent colours. One orange and one blue is the whole palette.
- **Don't** add shadows to cards or content blocks.
- **Don't** letter-space or uppercase Arabic labels.
- **Don't** use `font-medium` or `font-semibold` on Tajawal and expect a different weight; only 400 and 700 are loaded.
- **Don't** centre section headings or put the hero text on the left. Text starts at the right.
- **Don't** set small text in raw `secondary` (Press Blue) on white; it fails AA.
- **Don't** invent proof (numbers, certifications, testimonials, client logos) to fill a layout.
- **Don't** use raw Tailwind palette colours (`gray-*`, `blue-*`). Use the tokens above.
