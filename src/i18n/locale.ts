import { createInstance, type i18n as I18n } from 'i18next';
import { initReactI18next } from 'react-i18next';
import { SITE_PAGES, type PagePath, type PageText, type SitePage } from '@/constants/pages';
import {
  PRODUCTS,
  PRODUCT_LEAD_NAMES,
  type ProductImage,
  type ProductSlug,
} from '@/constants/products';
import type { CompanyText, FaqEntry } from '@/content/types';
import type { Product, ProductText } from '@/types/product';
import { dirOf, localizePath, type Lang } from './config';
import type ar from './locales/ar.json';

type PluralSuffix = 'zero' | 'one' | 'two' | 'few' | 'many';
/**
 * The keys every language must have: those of the Arabic file. Plural forms differ between
 * languages, so only `_other` is compulsory.
 */
type Ui<T> = T extends readonly (infer U)[]
  ? Ui<U>[]
  : T extends object
    ? { [K in keyof T as K extends `${string}_${PluralSuffix}` ? never : K]: Ui<T[K]> }
    : T;

/** What src/content/<lang>/index.ts exports. TypeScript reports anything a language is missing. */
export interface LocaleData {
  ui: Ui<typeof ar>;
  company: CompanyText;
  faqs: FaqEntry[];
  pages: Record<PagePath, PageText>;
  products: Record<ProductSlug, ProductText>;
  imageAlts: Record<ProductImage, string>;
}

/** One loaded language, ready for components (through useLocale) and for src/utils/seo.ts. */
export interface Locale {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  company: CompanyText;
  faqs: FaqEntry[];
  products: Product[];
  pages: SitePage[];
  imageAlts: Record<string, string>;
  /** The address of a page in this language, from its Arabic path: path('/#products'). */
  path: (path: string) => string;
}

export interface LoadedLocale {
  locale: Locale;
  i18n: I18n;
}

const build = (lang: Lang, data: LocaleData): LoadedLocale => {
  // One i18next instance per language: the URL decides which one renders, so there is no
  // global "current language" that the server and the browser could disagree about.
  const i18n = createInstance();
  void i18n.use(initReactI18next).init({
    lng: lang,
    fallbackLng: false, // Missing English keys are already filled with Arabic (vite.config.ts).
    resources: { [lang]: { translation: data.ui } },
    interpolation: { escapeValue: false }, // React escapes.
    initAsync: false,
    react: { useSuspense: false },
  });
  return {
    i18n,
    locale: {
      lang,
      dir: dirOf(lang),
      company: data.company,
      faqs: data.faqs,
      products: PRODUCTS.map((p) => ({ ...p, ...data.products[p.slug], leadName: PRODUCT_LEAD_NAMES[p.slug] })),
      pages: SITE_PAGES.map((p) => ({ ...p, ...data.pages[p.path] })),
      imageAlts: data.imageAlts,
      path: (path) => localizePath(path, lang),
    },
  };
};

const loaders: Record<Lang, () => Promise<{ default: LocaleData }>> = {
  ar: () => import('@/content/ar'),
  en: () => import('@/content/en'),
};
const loading = new Map<Lang, Promise<void>>();
const loaded = new Map<Lang, LoadedLocale>();

/** Loads a language once. main.tsx and the language switch wait for it before they render. */
export const loadLocale = (lang: Lang): Promise<void> => {
  let promise = loading.get(lang);
  if (!promise) {
    promise = loaders[lang]().then(
      (module) => void loaded.set(lang, build(lang, module.default)),
      (error) => {
        loading.delete(lang); // let the next attempt try again
        throw error;
      },
    );
    loading.set(lang, promise);
  }
  return promise;
};

/** The language if it is loaded. */
export const getLocale = (lang: Lang) => loaded.get(lang);
