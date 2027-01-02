# البركة بلاست - El Baraka Plast

The website of El Baraka Plast, a plastic bag factory in Qalyub, Egypt: https://elbarakaplast.com

It shows the factory's bags and takes quote requests, by form or WhatsApp. There is no
online checkout.

## What's in it

- Arabic (the default, right to left) and English (under `/en`), with the same pages in both
- Home page, a page for each product, 3 pages by type of business and 3 buying guides
- A bags-per-kilo calculator for plastic bags
- A contact form and a quote request window, which send each request to order-hub, the factory's own
  order system
- Every page is built as full HTML, for search engines, AI assistants and link previews

## Built with

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router and i18next. Hosted on Vercel, with
one server function (`api/lead.ts`) for the forms. The site has no database of its own.

## Changing products, prices and texts

Products and their photos, cloth bag prices, the questions, contact details and order terms are edited
in order-hub (the "الموقع" section), not in this repository. Publishing there rebuilds the site with the
new content. Guides, pages by type of business, home page headings, and the labels of menus and forms
are still files here.

## Run it

Needs Node.js and npm.

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # production build, with every page prerendered
npm run lint
```

The forms need `/api`, which `npm run dev` doesn't serve: test them on a Vercel preview or with
`vercel dev`. Their settings (`ORDER_HUB_ENDPOINT`, `ORDER_HUB_TOKEN`, `ORDER_HUB_BYPASS`) are
explained in [docs/order-hub-integration.md](docs/order-hub-integration.md).

## Where things are

```
api/lead.ts         receives the forms and sends them to order-hub
src/pages/          one file per kind of page
src/components/     page sections and shared pieces
src/content/ar, en  guides and other texts, one folder per language
src/content/        initial.json: starting content, used when WEBSITE_CONTENT_URL is not set (local builds)
src/i18n/locales/   labels of buttons, menus and forms
src/constants/      company facts, page lists, and the code that reads products and prices
scripts/            getting order-hub's content, sitemap, prerendering, search engine notification
public/             photos, fonts, icons
```

## Publishing

Every merge to `main` goes live. Pull requests get a preview address, and the `test` branch is the
testing site (ptest.elbarakaplast.com, which needs a Vercel login).

## Documentation

- [CLAUDE.md](CLAUDE.md): how everything works, and the rules for changing it
- [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md): the business and the look
- [docs/](docs/README.md): everything else, and which of it is still current

## Contact

info@elbarakaplast.com · 01009923040
