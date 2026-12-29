/**
 * The two languages of the site and how URLs map to them. The URL decides the language:
 * /en and /en/... are English, everything else is Arabic. No React and no browser APIs here,
 * because the build scripts import it too.
 */
export type Lang = 'ar' | 'en';

export const LANGS: readonly Lang[] = ['ar', 'en'];
export const DEFAULT_LANG: Lang = 'ar';

export const dirOf = (lang: Lang): 'rtl' | 'ltr' => (lang === 'ar' ? 'rtl' : 'ltr');

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'ar');

/** The page's path without its language: /en/products/soft-bags -> /products/soft-bags, /en -> /. */
export const basePath = (pathname: string): string =>
  pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '') || '/';

/**
 * Pages that have English copy so far. Phase 1 covers the home page; the product pages follow
 * in phase 2 and the /uses and /guides pages in phase 3. Until then English links to them open
 * the Arabic page. Delete this and its two uses below once every page is translated.
 */
export const hasEnglish = (path: string): boolean => !/^\/(products|uses|guides)\//.test(path);

/**
 * The address of a page in a language. `path` is the Arabic (unprefixed) path and may carry a
 * ?query or #section: localizePath('/#products', 'en') -> '/en#products'.
 */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === DEFAULT_LANG || !hasEnglish(path)) return path;
  return `/${lang}${path.replace(/^\/(?=$|[?#])/, '')}`;
};

/** localStorage key of the visitor's choice. index.html reads it before anything is drawn. */
const CHOICE_KEY = 'lang';

/** Remembers the language someone picked with the switch. Never call it for any other reason. */
export const rememberLang = (lang: Lang) => {
  try {
    localStorage.setItem(CHOICE_KEY, lang);
  } catch {
    // Storage can be blocked (private mode): the switch still works for this visit.
  }
};
