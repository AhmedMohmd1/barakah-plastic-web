# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Arabic-language marketing/catalog site for البركة بلاست (Baraka Plast), a plastic bag manufacturer. Single-page landing plus product detail pages. Originally generated with Lovable (see `lovable-tagger` plugin and the `gptengineer.js` script in `index.html` — that script tag has a comment saying not to remove it).

The entire UI is Arabic and the document is RTL (`<html lang="ar" dir="rtl">` in `index.html`). Keep new UI text in Arabic and layout RTL-aware. Fonts are Cairo/Tajawal (Tailwind `font-cairo` / `font-tajawal`).

## Commands

```bash
npm run dev        # Vite dev server on port 8080
npm run build      # client build + SSR build + prerender (see Prerendering below)
npm run build:dev  # build in development mode
npm run lint       # eslint .
npm run preview    # preview built dist
```

`predev` and `prebuild` run `tsx scripts/generate-sitemap.ts`, which rewrites `public/sitemap.xml` from `PRODUCTS`, so don't hand-edit the sitemap.

There are no tests and no test runner configured.

## Architecture

Vite + React 18 + TypeScript + Tailwind + shadcn/ui (Radix primitives in `src/components/ui/`). Path alias `@` → `src/`. Per-page `<head>` tags use `react-helmet-async` (`HelmetProvider` in `src/main.tsx`).

**Routing** ([src/App.tsx](src/App.tsx)): `/` ([src/pages/Index.tsx](src/pages/Index.tsx)), `/products/:productId` ([src/pages/ProductDetails.tsx](src/pages/ProductDetails.tsx)), and `*` NotFound. Only `/` is in the main bundle; the other routes are `lazy()`-loaded. App renders `<Routes>` but not the router: [src/main.tsx](src/main.tsx) wraps it in `BrowserRouter`, [src/entry-server.tsx](src/entry-server.tsx) in `StaticRouter`. Product pages and the 404 page share [src/components/PageShell.tsx](src/components/PageShell.tsx) (`PageShell`, and `NotFoundState`, which sets `noindex`). App wraps everything in ErrorBoundary + the sonner Toaster (no React Query / Tooltip providers — nothing used them). The service worker (`public/sw.js`) is registered only in production; in dev, App unregisters any service workers and clears caches. `preloadCriticalResources()` is called on mount but is a no-op (the hero LCP image is preloaded from `index.html`).

**Landing page** is a composition of section components rendered in order in `Index.tsx`: Navbar, then in `<main>` Hero, Products, FactoryProof, HowItWorks, Faq, Contact; then Footer, FloatingButtons (desktop WhatsApp button), MobileDock (mobile bottom bar). Every section opens with [src/components/SectionHeader.tsx](src/components/SectionHeader.tsx) (eyebrow with the logo triangle, right-aligned title, optional intro and action); use it for new sections instead of a centred heading. The home page has one generic quote modal, mounted in Products: other sections open it with `requestQuote()` from [src/utils/quote.ts](src/utils/quote.ts) (a window event), not with their own modal. Navbar and product pages keep their own instance because Products isn't mounted there. `useScrollToSectionOnArrival` ([src/hooks/useSectionNav.ts](src/hooks/useSectionNav.ts)) scrolls to a section when arriving from another page. There is no dark mode (Tailwind has `darkMode: ["class"]`, but nothing toggles it). A client-logos strip is planned once the owner sends real logos; don't add placeholders. Product cards on the home page and the related-products row on product pages both use [src/components/products/ProductCardLink.tsx](src/components/products/ProductCardLink.tsx). The FAQ uses native `<details>`, not Radix Collapsible (Collapsible forced a layout reflow per item on load).

**Prerendering and SEO**: `npm run build` runs `vite build`, then `vite build --ssr src/entry-server.tsx --outDir dist-ssr`, then [scripts/prerender.ts](scripts/prerender.ts), which renders `/` to `dist/index.html`, each product to `dist/products/<id>.html`, and the NotFound page to `dist/404.html`, with that page's Helmet tags in `<head>`. Crawlers and link previews that don't run JavaScript therefore get the real title, description, canonical, og tags, JSON-LD and body text for every URL. The script fails the build if a page has no or duplicate `<title>`/canonical, broken characters, or an unfinished Suspense boundary.
- The root `div` records its path in `data-prerendered`; `main.tsx` hydrates when it matches the URL and otherwise renders fresh (dev server, 404.html). Keep the first client render identical to the server render: no `window`, `Date` or random values in render output, only in effects. React 18's streaming renderer corrupts multi-byte Arabic text, so the script streams once only to load lazy routes and then uses `renderToString`.
- Page-specific head tags (title, description, canonical, og:url/title/description/type, JSON-LD) live only in each page's `<Helmet>`, built from [src/utils/seo.ts](src/utils/seo.ts) (titles, descriptions, `LocalBusiness`/`WebSite` JSON-LD on home, `Product` + `BreadcrumbList` on product pages). `index.html` keeps only site-wide tags; adding page tags there duplicates them.
- `vercel.json` has `cleanUrls: true` and no SPA rewrite: `/products/1` is served from `products/1.html`, and any other path gets `404.html` with a real 404 status (no soft 404s). A new route needs an entry in the `routes` list in `scripts/prerender.ts`, or it will 404 in production.
- `LazyImage` always renders its `<img>` with native `loading="lazy"`, so product photos are in the HTML. `public/llms.txt` summarises the business for AI search tools; update it when products, terms or contact details change.
- The link-preview image is `public/og-image.jpg` (1200x630), referenced by absolute URL from `index.html` for every page.

**Product data is static** — no backend. The catalog lives in `PRODUCTS` in [src/constants/products.ts](src/constants/products.ts) (Arabic names, descriptions, specs, image paths). Types in [src/types/product.ts](src/types/product.ts); `src/components/products/types.ts` just re-exports them for backward compatibility. Product images live in `public/images/` (some filenames are Arabic). `ProductDetails` looks up products by numeric id via `getProductById` in [src/utils/productUtils.ts](src/utils/productUtils.ts).

**Company facts** live in [src/constants/company.ts](src/constants/company.ts): `FOUNDED_YEAR`/`yearsInBusiness()`, phone, email, `WHATSAPP_URL` (`https://wa.me/201009923040`), `COMPANY_ADDRESS`, `COMPANY_MAPS_URL`, `COMPANY_HOURS`, and `SITE_URL`; Footer and Contact read all of these. `ORDER_TERMS` (lead time, payment, design help) and the optional `minOrder` on each product feed the order-facts box on product pages ([src/components/products/detail/OrderFacts.tsx](src/components/products/detail/OrderFacts.tsx)); they restate the owner's FAQ answers in `Faq.tsx`, so change both together. Use these instead of hardcoding.

**Form submissions go to `/api/lead`** ([api/lead.ts](api/lead.ts), a Vercel function), the one endpoint in `LEAD_FORM_ENDPOINT` ([src/constants/contact.ts](src/constants/contact.ts)). It POSTs each lead to order-hub (the owner's internal order system) when `ORDER_HUB_ENDPOINT` is set, with `Authorization: Bearer $ORDER_HUB_TOKEN` (plus `x-vercel-protection-bypass: $ORDER_HUB_BYPASS` when set, to get past Vercel Authentication on order-hub's vercel.app address). A lead counts as delivered only if order-hub accepts it. The Google Sheet (SheetDB) integration was removed on 2026-12-20; leads no longer go to the Sheet. There is no WhatsApp alert to the owner any more (CallMeBot was removed); order-hub's notification bell announces new leads. Set these in Vercel for Production and Preview. Each lead carries a browser-made `leadId` (UUID, kept across retries of the same lead, so order-hub can dedupe) and the `pagePath` it was sent from; both forms have the `website` honeypot. The order-hub payload and expected responses are documented in [docs/order-hub-integration.md](docs/order-hub-integration.md); change both sides together. [src/components/Contact.tsx](src/components/Contact.tsx) sends with `sendLead` from [src/utils/lead.ts](src/utils/lead.ts); [src/components/RequestQuoteModal.tsx](src/components/RequestQuoteModal.tsx) passes the endpoint to `useForm` ([src/hooks/useForm.ts](src/hooks/useForm.ts)). On failure both offer a prefilled WhatsApp message (`toastLeadFailed`). `/api` doesn't exist under `npm run dev`; test forms on a Vercel preview or with `vercel dev`.

**Quote modal**: `RequestQuoteModal` is the only quote modal. Always import it through [src/components/LazyRequestQuoteModal.tsx](src/components/LazyRequestQuoteModal.tsx) (Navbar, Hero, Products and ProductDetailContent all do). The wrapper keeps Radix Dialog/Select out of the initial bundle, mounts the modal on first open, and prefetches the chunk on idle. Don't re-add a `manualChunks` entry for Radix packages in `vite.config.ts`; it pulls them back into the initial load. [src/hooks/useProductQuote.ts](src/hooks/useProductQuote.ts) only holds the open state and selected product (used by `Products` and `ProductDetailContent`).

**Styling**: [DESIGN.md](DESIGN.md) is the visual system ("The Print Shop Floor"): tokens, type scale, layout, components and do's/don'ts. Read it before any UI work, and update it in the same change when you change the look. The source of truth for values is the HSL CSS variables in `src/index.css`, mapped to Tailwind tokens in [tailwind.config.ts](tailwind.config.ts). The short version:
- Colours: `primary` #0f1b3d (navy, also the text colour), `primary-light` #1e3a5f, `primary-dark` (footer), `secondary` #3b6fa0 (blue accent), `secondary-ink` #1e3a5f (AA-safe blue for text under 18px; raw `text-secondary` only clears AA for large text, icons and borders). `--accent*` is a legacy alias of the same blue; `sidebar-*` tokens are unused shadcn leftovers.
- `cta` (#f47a00, the logo orange) is used for two things only: the quote-request action (`.btn-cta`, always with navy text; white fails AA) and the small print marks (the eyebrow triangle `::before`, the hero crop marks, the hero ink underline). Secondary actions use `.btn-outline` (`.btn-outline-light` on navy).
- Bands: white page, `bg-muted` alternate band, and `bg-primary` as the one navy band (FactoryProof). Content is flat: shadows only on floating chrome (navbar after scroll, dialogs, the dock, the WhatsApp button).
- Type: `font-cairo` for headings and numbers, Tajawal for body. `index.html` loads Cairo 400/600/700/800 and Tajawal 400/700 only, so `font-medium`/`font-semibold` on Tajawal render as 400/700. No letter-spacing or uppercase on Arabic.
- Shared classes: `section-padding`, `container-custom`, `heading-2`/`heading-3`, `eyebrow`, `tri-mark`, `btn-cta`/`btn-outline`/`btn-outline-light`, `modern-input`, and scroll reveal (`scroll-animate` + `useScrollAnimation`). Every animation has a `prefers-reduced-motion` fallback; keep it that way.
- Dead styles still in the code (unused, safe to delete): `.stamp-press`, `.stamp-ripple`, `.dot-pattern-overlay`, `.card-shadow`, `.heading-1`, `.nav-link-underline`, `.mount-fade-in` and `.mount-delay-*` in `index.css`; the `sora`/`manrope` font families and the `premium` easing in `tailwind.config.ts`. Don't build on them.

**Design docs**: [PRODUCT.md](PRODUCT.md) (who the buyers are, positioning, what not to invent) and [DESIGN.md](DESIGN.md) (how it looks) follow the impeccable skill's format (`.claude/skills/impeccable`). `.impeccable/design.json` is DESIGN.md's machine-readable sidecar: regenerate it whenever DESIGN.md changes. Parts of PRODUCT.md are stale about code: there is no `Testimonials.tsx` and no duplicate quote modals any more, leads go to `/api/lead` (not SheetDB endpoints), and the FAQ now states minimum orders (50 kg for plastic bags, 100 pieces for cloth bags) from the owner. Where they disagree, the code and this file win.

**Build config** ([vite.config.ts](vite.config.ts)): dev server on port 8080, `lovable-tagger` runs only in development, manual chunks vendor/router/icons/utils (deliberately no `ui` chunk), terser, es2015 target.

## Deployment

Production is Vercel (project `elbarakah-plastic`, team `ahmedmohmd1s-projects`), connected to the GitHub repo: every push or merge to `main` auto-deploys to production, and PRs get preview deploys. There is no deploy script. Vercel runs `npm run build` and serves `dist/` (see Prerendering and SEO for how routes and 404s are served).

The canonical domain is https://elbarakaplast.com (bought at Hostinger; `www` 308-redirects to it, and barakah-plastic-web.vercel.app 308-redirects to it too; both redirects are project domain settings in Vercel, not code) — `SITE_URL` in `src/constants/company.ts`, with literal copies in `index.html`, `public/robots.txt`, `public/llms.txt`, and `scripts/generate-sitemap.ts`. Change all five together. The old barakah-plastic-web.lovable.app domain still serves a stale build and is not canonical.

If a Vercel deploy fails with "Resource provisioning failed" and no build logs, a broken Marketplace integration store is connected to the project. Check the project's connected storage before debugging code.

`bun.lock`/`bun.lockb` exist from Lovable, but `package-lock.json` and the scripts assume npm.
