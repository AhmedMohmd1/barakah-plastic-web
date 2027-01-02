---
name: البركة بلاست (El Baraka Plast)
description: Two-language (Arabic RTL, English LTR) catalog and quote-request site for a bag factory in Qalyub that makes and prints five categories of bags for wholesale.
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
  input: "hsl(213 15% 54%)"
  destructive: "hsl(0 72% 42%)"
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

# Design System: البركة بلاست (El Baraka Plast)

## Overview

**Creative North Star: "The Print Shop Floor"**

The site reads like the floor of a working print-and-bag shop: navy ink on clean white stock, hairline rules, plain facts, and a few orange marks that a printer would recognise. The orange triangle beside every section label is the arrow from the logo. The orange corners around the hero photo are crop marks, and the orange line under "بشعارك الخاص" ("your logo" in English) is an ink stroke drawn in from where the line starts. These marks are the system's signature. They tell a buyer that this company prints, and they are small enough that the page still feels sober and trustworthy.

The surfaces are friendly and tactile: pill buttons, softly rounded 16px cards and photos, generous padding, and white space between sections. Density is low and calm, because two kinds of visitor read it at once: a purchasing manager checking a supplier, and a small brand owner who wants a logo on a bag. Everything leads to one action, a quote request. Proof comes from real facts (founded 2011, 5+ lines, five categories, 27 governorates) set as big Cairo numerals, not from decoration.

The site is in two languages with one design. Arabic is the default and runs right to left; English (`/en`) has every page too and is its mirror image, left to right. In this file, "start" is the side reading begins on (right in Arabic, left in English), "end" is the opposite side, and "forward" is the way the text runs. Where a side is named, it is the Arabic one unless the text says otherwise.

**Key Characteristics:**
- Navy-on-white ground, with one alternate pale band and one deep navy band per page.
- One orange: it marks the quote action and the print marks, and nothing else.
- Cairo for headings and numbers, Tajawal for reading text.
- Flat surfaces. Shadows appear only on things that float above the page.
- Section headers aligned to the start side (right in Arabic, left in English), each with the orange triangle eyebrow.
- Quiet motion: content rises 30px and fades in once, and reduced motion turns it all off.

## Colors

A navy-and-white industrial palette, kept calm by restraint, with one hot orange used like a printer's mark.

### Primary
- **Navy Ink** (`primary`): the brand colour and the default text colour (`foreground` is the same navy). It is used for headings, body ink, the FactoryProof band, the custom-request tile, the floating WhatsApp button and the text on orange buttons. It is the "ink" of the print shop.
- **Harbour Navy** (`primary-light`): a lighter navy for supporting details, such as the proof list under the hero and the trust points on product pages.
- **Night Navy** (`primary-dark`): the footer ground, one step deeper than the FactoryProof band so the page ends on its darkest note.

### Secondary
- **Press Blue** (`secondary`): the accent blue for icons, borders, focus rings (`ring`), the selection tint and the contact-info icon chips (at 10% opacity). It measures 5.4:1 on white and 4.9:1 on Mist, so it does pass AA for text; the house style still keeps small text in Blue Ink (see the Blue Ink Rule).
- **Blue Ink** (`secondary-ink`): the AA-safe blue for small text on light grounds: eyebrows, "المواصفات والتفاصيل" ("Specs and details") card links, step numbers, and link hover colour. It has the same value as Harbour Navy, but its role is "blue text", so use this token name for text.

### Tertiary
- **Logo Orange** (`cta`, hover `cta-hover`): the orange from the logo. It fills the quote-request buttons and draws the print marks (eyebrow triangle, crop marks, ink underline). Text on it is always Navy Ink, which gives about 6:1 contrast; white on this orange fails AA.

### Neutral
- **Paper White** (`background`, also `card` and `popover`): the page ground, cards, inputs and the navbar.
- **Mist** (`muted`): the alternate section band (Products, FAQ), the contact form panel, and image placeholders.
- **Slate Text** (`muted-foreground`): secondary reading text, such as intros, card descriptions, FAQ answers and form hints.
- **Hairline** (`border`): dividers, card and outline-button borders, and the navbar's bottom rule after scroll. On navy, dividers are white at 15% opacity instead.
- **Field Stroke** (`input`, #78889b): the 1px stroke of inputs, textareas and selects. It clears the 3:1 non-text contrast minimum on white (3.6:1) and on Mist (3.3:1); the paler Hairline does not, so never use `border-border` on a form control.
- **Status:** `destructive` (#ba1e1e: 6.5:1 on white, 5.9:1 on Mist, so it is safe for small error text) for form errors and `success` for success toasts. `--accent*` is a legacy alias of Press Blue; don't use it in new code. The `sidebar-*` tokens are shadcn leftovers and nothing uses them.

### Named Rules
**The One Orange Rule.** Logo Orange marks two things only: the quote-request action and the small print marks (triangle, crop marks, ink line). Never use it for backgrounds, section bands, icons, body text or secondary buttons. If an orange element is not a quote request and not a mark, it is wrong.

**The Navy Text Rule.** Text on orange is always Navy Ink. Text on navy is white, with white at 70–75% opacity for secondary copy.

**The Blue Ink Rule.** Any blue text under 18px uses `secondary-ink`. This is a house choice, not a contrast fix: Press Blue passes AA (5.4:1 on white, 4.9:1 on Mist), but at small sizes it reads lighter than the navy around it, and Blue Ink keeps small blue text reading as ink. Raw `secondary` is for large text, icons, borders and rings.

## Typography

**Display Font:** Cairo (with sans-serif fallback); weights 400, 600, 700 and 800 are loaded.
**Body Font:** Tajawal (with sans-serif fallback); only weights 400 and 700 are loaded.

Both fonts have Arabic and Latin files, so English uses the same pairing. `index.html` preloads the Arabic files, and the build swaps in the Latin ones on English pages.

**Character:** Cairo is geometric and sturdy, good for confident headlines and big factory numbers. Tajawal is lighter and very readable for Arabic body text. The pairing feels practical rather than stylish.

### Hierarchy
- **Display** (`.display`: Cairo 800, 2.25rem on mobile, 3rem at md, 2.75rem at lg where the hero has two columns, 3.15rem at xl; line-height 1.25 at every size): the hero H1 only. It is Navy Ink, and the second line carries the orange ink underline.
- **Headline** (Cairo 700, 1.875rem on mobile, 2.75rem at md; line-height 1.35, balanced wrapping): every section H2 (`.heading-2`), and the H1 on product pages.
- **Numeral** (Cairo 800, 3rem on mobile, 3.75rem at md; line-height 1): the FactoryProof stats. Wrap numbers like "5+" in an inline `dir="ltr"` span so they keep their order.
- **Title** (Cairo 700, 1.25rem): product-card names, step titles, reason titles and FAQ questions (1.125rem). Contact sub-headings use `.heading-3` (Cairo 600, 1.5rem, 1.875rem at md).
- **Body Large** (Tajawal 400, 1.125–1.25rem, line-height 1.625): section intros and the hero lead, in Slate Text, at most about 42rem wide.
- **Body** (Tajawal 400, 1rem, line-height 1.625): descriptions, FAQ answers and form copy.
- **Label** (Tajawal 700, 0.875rem, normal leading): eyebrows, proof lists, card links and form labels (`ui/label.tsx` and the Contact form's labels). Do not add letter-spacing and do not uppercase: tracking breaks Arabic's connected script.

### Named Rules
**The Arabic Leading Rule.** Arabic needs looser leading than Latin. Headings never go tighter than 1.25 line-height (`leading-snug` or looser), and body text stays at 1.625. English keeps the same leading, so both languages share one rhythm.

**The Two-Weight Tajawal Rule.** Tajawal is loaded only at 400 and 700. `font-medium` renders as 400 and `font-semibold` renders as 700, so pick 400 or 700 deliberately, or load the weight first.

## Layout

- **Container:** `.container-custom` centres content at a maximum of 1280px, with 16px side padding on mobile and 32px from md.
- **Section rhythm:** `.section-padding` gives 96px top and bottom on mobile and 128px from md. It is vertical only: the side gutter comes from `.container-custom`, so sections line up with the navbar, hero and footer. Section headers sit 48px (64px at md) above their content.
- **Band order on the home page:** Hero (white), Products (Mist), FactoryProof (Navy Ink), HowItWorks (white), FAQ (Mist), Contact (white), Footer (Navy Ink, then Night Navy). White and Mist alternate, and the single navy band sits in the middle as the proof moment. Keep it to one navy band per page above the footer.
- **Grids:** Hero is two columns from lg (text at the start, slightly wider at 1.1fr, and the product slider at the end). Products are 1, 2, then 3 columns with 24px column gaps and 48px row gaps, and a sixth navy tile completes the grid. FactoryProof stats are 2 columns, then 4 from lg, separated by hairlines. HowItWorks steps are 1, 2, then 5 columns. FAQ is a 1/3 header column beside a 2/3 list. Contact is a 2/5 info column beside a 3/5 form panel.
- **Breakpoints:** Tailwind defaults (sm 640px, md 768px, lg 1024px, xl 1280px). The desktop nav appears at lg; the header quote CTA appears from md (compact `.btn-sm` until lg), so tablets, which have no dock, always have one. The mobile dock shows below md and the floating WhatsApp button from md.
- **Mobile chrome:** the sticky navbar is 72px tall (80px at md), and anchors scroll with 88px padding so headings clear it. The fixed bottom dock adds 64px plus the safe-area inset. The footer owns that clearance (96px plus the safe area below md), so the navy runs to the bottom and nothing is covered; pages don't pad for the dock themselves. From md the copyright row keeps 80px clear at its end for the floating WhatsApp button.
- **Direction:** `<html dir>` comes from the page's address, and nothing in the CSS fixes a direction. Use logical spacing (`ps`/`pe`, `border-s`, `start`/`end`, `text-start`). An arrow that means "forward" is `ForwardArrow`: it points and slides left in Arabic and right in English. Phone numbers and Latin numbers use `dir="ltr"` spans inside RTL text. The logo, photos and play/pause icons are never mirrored.

## Elevation & Depth

The system is flat by default. Depth comes from tonal bands (white, Mist, navy) and hairline rules, not from shadows. Product cards, the contact panel, stats and steps have no shadow. Shadows appear only on things that float above the page: the navbar after scroll (`shadow-sm`), the hero photo caption chip (`shadow-sm`), the open mobile menu, dialogs, the back-to-top button and the floating WhatsApp button (`shadow-lg`), and the mobile dock (a soft navy shadow cast upward, with an orange centre button lifted 24px above it).

### Shadow Vocabulary
- **Header lift** (`shadow-sm`): the navbar once the page scrolls more than 10px, together with its hairline bottom border.
- **Float** (`shadow-lg`): the floating WhatsApp button, the back-to-top button, the mobile menu panel and dialogs.
- **Dock** (`box-shadow: 0 -4px 20px -8px rgba(15, 27, 61, 0.15)`): the mobile bottom dock, casting upward.

### Named Rules
**The Flat Floor Rule.** Content sitting on the page is flat. Only overlays and fixed chrome get a shadow. If you want a card to stand out, change its band or tone, not its shadow.

## Shapes

The shapes are soft and friendly, with one round shape for actions and one gentle curve for surfaces.

- **Pills** (`rounded-full`): every button, the floating WhatsApp button, the hero caption chip and the ink underline.
- **Soft corners** (16px): product photos, cards, the custom-request tile, the contact panel, the quote dialog and the hero photo.
- **Small corners** (12–14px): inputs (14px as rendered), the contact icon chips, mobile menu links and gallery thumbnails.
- **Hairlines:** 1px rules in `border` (or `primary` at 15% on light grounds and white at 15% on navy) divide stats, FAQ items and spec rows. HowItWorks uses a dashed navy line at 25% after each step number.
- **Print marks:** the eyebrow triangle is a small 8×9.6px clip-path pointing forward: left in Arabic, the same arrow as the logo, and right in English. The hero photo has two 32px L-shaped crop marks in 2px orange at opposite corners.

## Components

### Buttons
Tactile and friendly: big pill targets, bold Tajawal labels and short colour transitions.
- **Shape:** full pill, at least 48px tall, 28px side padding, with an icon gap of 8px. `.btn-sm` is the compact size for the header: 44px tall, 20px side padding, 14px type.
- **Quote CTA (`.btn-cta`):** Logo Orange fill with Navy Ink text. Use it for "اطلب عرض سعر" ("Get a quote") and its variants only. A trailing `ForwardArrow` slides 4px forward on hover.
- **Outline (`.btn-outline`):** transparent, with a navy border at 25% and navy text. On hover the border goes solid and a 5% navy tint appears. Use it for secondary actions such as "تصفح المنتجات" and WhatsApp.
- **Outline on navy (`.btn-outline-light`):** a white border at 30% with white text, and a 10% white tint on hover.
- **Focus:** a 2px ring offset by 2px, navy on light grounds and white on navy. Disabled buttons drop to 60% opacity.

### Section Header (signature)
`SectionHeader` is the one header every section uses: an eyebrow (orange triangle plus Blue Ink label), a Headline aligned to the start side, an optional Body Large intro, and an optional action set opposite the title on wide screens. Its `tone="dark"` variant turns the text white for the navy band. Never centre a section heading.

### Product Card
The whole card is one link. It has a 4:3 photo with 16px corners on a white well (on a Mist band) that zooms to 1.04× over 500ms on hover, then a Cairo title, a two-line clamped description in Slate Text, and a Blue Ink "المواصفات والتفاصيل" link with an arrow. There is no border and no shadow. Photos are cropped from the bottom (`object-bottom`) because the source images have a printed title band at the top. On product pages below 640px, the other-products cards sit in one sideways swipe row (16rem cards, snapping) instead of a stacked list.

### Hero Product Slider
The hero's visual is an auto-advancing slider of the five products (`HeroProductSlider`), not a static photo. Each slide is a 4:3 crop of the product's card image (from `public/images/slides/`) with 16px corners and the two orange crop marks, and the whole slide links to its product page. A white caption chip (pill, `shadow-sm`, Navy Ink bold label with a `ForwardArrow`) names the product at the bottom right in both languages, because some photos have a phone number printed at the bottom left. Under the photo sit pill dots (active: a 28px navy bar; others: 6px navy at 25%), each in a 44px tap target, and a small pause/play button that is rendered only while autoplay is possible. It advances every 4.5s with a 700ms slide on the house easing (`ease-premium`), pauses on hover, focus, a hidden tab or the pause button, and swipes on touch (the next slide comes from the end side: the left in Arabic, the right in English). With reduced motion it does not autoplay and does not animate.

### Custom-Request Tile
A Navy Ink tile with 16px corners and 32px padding that fills the sixth grid slot. It has a white-toned eyebrow, a title, a short line of copy and an orange CTA. It is the only navy card on a light band.

### Calculator Row
Under the product grid, a white 16px-corner panel on the Mist band with a Press Blue calculator icon, a Cairo title, one line of Slate Text and an outline button to the bags-per-kilo calculator. It stacks on phones, where the header links are behind the menu button.

### Fact Strip
FactoryProof's facts are set as a definition list: a big Cairo numeral, a bold label under it and a small 70% white note, separated by white hairlines. Real facts only.

### Order Facts
On product pages, a Mist panel with 16px corners (20px padding, 24px from sm) under an `h2` "معلومات الطلب" with the orange triangle. It is a definition list of five rows (أقل كمية, مدة التنفيذ, الدفع, التوصيل, التصميم) separated by 10% navy hairlines: the label in Slate Text at regular weight, the value in bold Navy Ink. The spec list under it uses the same label/value emphasis. Values come only from the order terms edited in Order Hub and each product's `minOrder` (every product has one now; "حسب المنتج، اسألنا" is the fallback for a new product without one).

### Inputs / Fields
- **Style:** white fill, 1px Field Stroke, 14px corners, 44px tall, with 14px Tajawal text. Labels sit above the field in Label style; required fields end with `*`.
- **Focus:** the border shifts to Press Blue and a 2px Press Blue ring appears at 30%, with no offset.
- **Error:** the border turns `destructive` (driven by `aria-invalid="true"` on `.modern-input`) and stays red while the field is focused, with a short error line under the field (`role="alert"`), linked through `aria-describedby`.
- **Labels and hints:** both lead forms use the same labels, from the `form` section of `src/i18n/locales/*.json`. Optional fields say «(اختياري)» ("(optional)") in the label, never only in the placeholder; required fields end with a visual `*` hidden from screen readers, and each form opens with one line saying that `*` means required. Placeholders give an example of the format, never a repeat of the label.
- **Select:** the Contact form's native select matches the inputs (44px, Field Stroke) with a chevron at the end and Slate Text until a product is chosen. The quote dialog uses the Radix Select, which stays out of the home page's initial bundle.
- **Details editor** (`ui/rich-text-field.tsx`, both lead forms): a field with a toolbar of two icon buttons, bold and bullet points (44px wide, 40px tall, Slate Text; Blue Ink on a 15% Press Blue tint while on), over a Hairline. Same stroke, corners, focus and error as the other fields. It starts at 96px and grows with the text, with no inner scrollbar; a character count appears near the limit.
- **Layout:** the contact form sits in a Mist panel with 16px corners (24px padding, 40px at md), in two columns from md. The quote dialog is a white 16px-corner dialog, at most 32rem wide, with an eyebrow and a Cairo title; its submit row is sticky at the bottom with a hairline above it, so the action stays in reach on phones. Dialog overlays are Navy Ink at 70%, not black.

### Navigation
- **Desktop:** a white sticky bar with the logo at the start, six links (Tajawal 700, about 15px, Navy Ink, hover to Blue Ink; five go to home page sections and «احسب عدد الشنط» ("Bag calculator") opens the calculator page), and at the end the language switch and an orange quote CTA. A hairline and `shadow-sm` appear after scroll.
- **Mobile:** the language switch with a globe icon sits beside the menu button, always visible. The menu button opens a white panel under the bar with a 40% navy backdrop, large tappable links (Tajawal 700, 18px, Navy Ink, aligned to the page gutter) with 12px corners, the language switch after them in the same style, a full-width orange CTA, and a row of two outline buttons for WhatsApp and a phone call. Esc closes it, and focus moves into it and returns afterwards.
- **Language switch (`LanguageSwitch`):** a plain text link in the header's own link style, naming the other language in that language ("English" on Arabic pages, "العربية" on English ones). It is a real link to the same page and keeps what the visitor typed. Below lg it also sits in the bar with a globe icon before the name. No flags, no icon-only version.
- **Bottom dock (mobile):** white at 95% with a backdrop blur, four items (navy at 80%) around a raised 56px orange circle with a white 4px ring. That circle is the quote action.
- **Floating WhatsApp (desktop):** a 56px Navy Ink circle with a white ring, in the bottom corner on the end side. It is deliberately navy, not WhatsApp green.
- **Back to top:** a white circle with a hairline border, `shadow-lg` and a navy up arrow, on the end side: 48px above the WhatsApp button from md, 44px above the dock below it. It appears once the reader is more than one screen down. It stays white so it never competes with the WhatsApp or quote actions.

### Page Links
Links to use-case pages and guides (`PageLinks`): hairline-divided rows with a Cairo title, one line of Slate Text and a Blue Ink `ForwardArrow` that slides 4px on hover. Three columns from lg under the product grid; one column elsewhere. No cards and no icons.

### Content Sections
The long text on product pages, use-case pages and guides (`ContentSections`), at most 48rem wide and aligned to the start side. Section titles are Heading 3 in Cairo 700, and titled points use the orange triangle. Tables have 16px corners, a Hairline border and a Mist caption bar, with bold row headings and Slate Text values; they drop to 14px type on phones so they fit without scrolling. The bags-per-kilo calculator is a Mist panel that opens with a bold line saying it is for plastic bags only. It has standard inputs in two columns, a line drawing of a gusseted bag at the end side from md (above the inputs on phones, so the inputs stay beside the result), and a big Cairo numeral as its result. The drawing (`GussetBagDiagram`) uses Navy Ink outlines, Press Blue tints and measurement lines, no orange, and is the same way round in both languages.

### Image Lightbox
Tapping the zoom button on a product photo opens it full screen on Navy Ink at 90%, with a 44px white close button in the top corner on the end side. Focus moves to the close button and returns to the zoom button; Escape, a tap anywhere or the button closes it, and the page behind does not scroll. Gallery photos carry descriptive alt text from `imageAlts` in `src/content/<lang>/products.ts` (describe the bag, not the client); card images are decorative (`alt=""`) because the card's heading names them.

### Not-found and Error States
The 404 page and the product-not-found page are aligned to the start side like any section (never centred): an eyebrow, a Headline, a Body Large line, and three actions (the orange quote CTA, which opens the page's own quote dialog, then outline buttons for browsing products and WhatsApp). The error fallback offers «إعادة المحاولة» and WhatsApp as outline buttons, so it is never a dead end. Both exist in both languages, and an unknown `/en/...` address gets the English 404.

### Share Image
The 1200×630 link preview, one per language: `public/og-image.jpg` and `public/og-image-en.jpg`. Half Mist with four rounded product photos and two orange crop marks, half white with the logo, eyebrow, Cairo 800 headline with the ink underline, and three facts under a hairline. English is the mirror image, adds the name "El Baraka Plast" beside the Arabic logo, and crops the Arabic captions out of the photos.

### FAQ
Native `<details>` rows divided by navy hairlines at 15%. The question is a Cairo title and the chevron rotates 180° when open. The answer is Slate Text with end padding.

### Footer
Two bands. The upper one (Navy Ink) offers two choices and nothing else: a quote request at the start (Headline, one line of copy, the `.btn-cta`), and the contact card at the end. The card is white with 16px corners and two orange crop marks outside opposite corners, like the hero photo. It holds every contact detail the footer has, in the order people need them: title and logo; a full-width WhatsApp button (navy fill); a full-width call button (2px navy outline) with the phone number inside it in Cairo 800, never repeated elsewhere; the working hours right under it; then, below a hairline, address with its map link, email and Facebook, each with a Press Blue icon and no visible label. Links say what they open ("Our Facebook page"), not an account name. No footer text is smaller than 16px, and text on navy is white at 90%. Don't put contact details anywhere else in the footer. The two bands stack below lg.

The lower band (Night Navy) has three link lists (products, by business type, before you order) with Cairo 700 headings and links at 17px in white at 90% (white and underlined on hover). Below md each list folds behind its heading (60px tall, with a chevron) and products start open; one row from md. A white 15% hairline separates the last row: one sentence about the factory, the copyright line, the language link and "back to top". Links are 44px tall.

## Do's and Don'ts

### Do:
- **Do** open every section with `SectionHeader` (eyebrow with orange triangle, Headline aligned to the start side).
- **Do** use `.btn-cta` (Logo Orange, Navy Ink text, pill) for every quote request, and `.btn-outline` for everything else.
- **Do** set reading text in Tajawal 400 at 1.625 line-height, and headings and numbers in Cairo 700–800.
- **Do** use `secondary-ink` for any blue text under 18px.
- **Do** keep content flat. Use bands (white, Mist, one navy) and hairlines for structure.
- **Do** keep motion to a single 30px rise-and-fade on `cubic-bezier(0.16, 1, 0.3, 1)` over 600ms, with 75ms staggers, and keep the reduced-motion fallbacks.
- **Do** build every layout for both directions: logical spacing (`ms-`/`me-`, `start-`/`end-`, `text-start`), `ForwardArrow` for "go on" arrows, and `dir="ltr"` around phone numbers and Latin numbers in Arabic text.
- **Do** check new work in both languages at 390px and 1280px. English runs longer in some places and shorter in others.
- **Do** keep touch targets at least 44px (`min-h-11`).

### Don't:
- **Don't** use Logo Orange for anything other than the quote action and the print marks, and never put white text on it.
- **Don't** add a second navy band or more accent colours. One orange and one blue is the whole palette.
- **Don't** add shadows to cards or content blocks.
- **Don't** letter-space or uppercase Arabic labels.
- **Don't** use `font-medium` or `font-semibold` on Tajawal and expect a different weight; only 400 and 700 are loaded.
- **Don't** centre section headings. Text starts at the start side: right in Arabic, left in English, and the hero photo sits opposite.
- **Don't** mirror the logo, photos, phone numbers or the play and pause icons, and don't use flags for languages.
- **Don't** set small text in raw `secondary` (Press Blue); use `secondary-ink` (the Blue Ink Rule).
- **Don't** invent proof (numbers, certifications, testimonials, client logos) to fill a layout.
- **Don't** use raw Tailwind palette colours (`gray-*`, `blue-*`). Use the tokens above.
