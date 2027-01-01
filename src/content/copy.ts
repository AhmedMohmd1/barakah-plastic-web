/**
 * The long copy of the product pages and of the use-case pages and guides, in both languages.
 * Each file loads only when a page needs it, so the home page never downloads it.
 */
import type { PagePath } from '@/constants/pages';
import type { WrittenProductSlug } from '@/constants/products';
import type { Content, PageContent } from '@/content/types';
import { basePath, langFromPath, type Lang } from '@/i18n/config';

interface Copies {
  /** Only the products that came with the site have long copy; one added in Order Hub has none. */
  products: Partial<Record<string, Content>> & Record<WrittenProductSlug, Content>;
  pages: Record<PagePath, PageContent>;
}
type Kind = keyof Copies;

const loaders: { [K in Kind]: Record<Lang, () => Promise<Copies[K]>> } = {
  products: {
    ar: () => import('./ar/productCopy').then((m) => m.productCopy),
    en: () => import('./en/productCopy').then((m) => m.productCopy),
  },
  pages: {
    ar: () => import('./ar/pageCopy').then((m) => m.pageCopy),
    en: () => import('./en/pageCopy').then((m) => m.pageCopy),
  },
};

type Entry = { promise: Promise<void>; copy?: Copies[Kind]; error?: unknown };
const entries = new Map<string, Entry>();

const load = (kind: Kind, lang: Lang): Entry => {
  const key = `${kind}/${lang}`;
  const known = entries.get(key);
  if (known) return known;
  const entry: Entry = {
    promise: loaders[kind][lang]().then(
      (copy) => void (entry.copy = copy),
      (error) => {
        entry.error = error;
        throw error;
      },
    ),
  };
  entries.set(key, entry);
  return entry;
};

/** Which copy file the page at this address shows, if any. scripts/prerender.ts preloads it. */
export const copyKind = (pathname: string): Kind | null => {
  const path = basePath(pathname);
  if (path.startsWith('/products/')) return 'products';
  return /^\/(uses|guides)\//.test(path) ? 'pages' : null;
};

/** Loads the copy of the page at this address. The language switch waits for it. */
export const loadCopy = async (pathname: string): Promise<void> => {
  const kind = copyKind(pathname);
  if (kind) await load(kind, langFromPath(pathname)).promise;
};

/** The copy for a page that is rendering. Waits in the page's Suspense boundary while it loads. */
export const readCopy = <K extends Kind>(kind: K, lang: Lang): Copies[K] => {
  const entry = load(kind, lang);
  if (entry.error) throw entry.error;
  if (!entry.copy) throw entry.promise;
  return entry.copy as Copies[K];
};
