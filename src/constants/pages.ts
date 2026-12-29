/**
 * The use-case pages (/uses/...) and guides (/guides/...): paths, photos and dates, the same in
 * both languages. Link labels and search tags are in src/content/<lang>/pages.ts, which every
 * page loads; the body copy is in a file of its own, which only the page itself loads.
 * The routes, the prerender script and the sitemap all read this list. Never change a
 * published path without a redirect in vercel.json.
 */
export const SITE_PAGES = [
  {
    path: '/uses/pharmacy-bags',
    kind: 'use',
    image: '/images/صيدليات_الصيرفي_النسخة_النهائية.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/uses/clothing-store-bags',
    kind: 'use',
    image: '/images/ROJADA_النسخة_النهائية.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/uses/online-store-packaging',
    kind: 'use',
    image: '/images/ziplockBag.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/guides/printed-bags-prices',
    kind: 'guide',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/guides/bags-per-kilo',
    kind: 'guide',
    published: '2026-12-26',
    modified: '2026-12-29',
  },
  {
    path: '/guides/soft-vs-plastic-vs-cloth-bags',
    kind: 'guide',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
] as const;

export type PagePath = (typeof SITE_PAGES)[number]['path'];

/** The page with the bags-per-kilo calculator, linked from the header and the home page. */
export const CALCULATOR_PATH = '/guides/bags-per-kilo' satisfies PagePath;
/** The id of the calculator's section: links from elsewhere open the page there, past the intro. */
export const CALCULATOR_ID = 'calculator';

/** What a page says about itself in one language. */
export interface PageText {
  /** Link text in the footer, the home page and related links. */
  label: string;
  /** One line under the link on the home page. */
  summary: string;
  /** Search-result title (≤60 characters) and meta description (≤155). */
  seoTitle: string;
  seoDescription: string;
}

export interface SitePage extends PageText {
  path: PagePath;
  kind: 'use' | 'guide';
  /** Photo at the top of the page and in the sitemap; must have an entry in imageAlts. */
  image?: string;
  /** ISO dates for the guides' Article data. Change `modified` only when the copy changes. */
  published: string;
  modified: string;
}
