# البركة بلاست - El Baraka Plast

The website of El Baraka Plast, a plastic bag factory in Qalyub, Egypt: https://elbarakaplast.com

It shows the factory's five kinds of bags and takes quote requests, by form or WhatsApp. There is no
online checkout.

## What's in it

- Arabic (the default, right to left) and English (under `/en`), with the same pages in both
- Home page, 5 product pages, 3 pages by type of business and 3 buying guides
- A bags-per-kilo calculator for plastic bags
- A contact form and a quote request window, which send each request to order-hub, the factory's own
  order system
- Every page is built as full HTML, for search engines, AI assistants and link previews

## Built with

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router and i18next. Hosted on Vercel, with
one server function (`api/lead.ts`) for the forms. Products and texts are files in this repository;
there is no database.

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
src/content/ar, en  products, questions, guides and other texts, one folder per language
src/i18n/locales/   labels of buttons, menus and forms
src/constants/      product ids and photos, prices, contact details
scripts/            sitemap, prerendering, search engine notification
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
