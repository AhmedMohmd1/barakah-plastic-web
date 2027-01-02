import { shared } from '@/content/data';

/** Neutral image shown if a product photo fails to load — never leave a broken tile. */
export const PRODUCT_IMAGE_FALLBACK = "/placeholder.svg";

/**
 * The catalog without its words: ids, URL slugs, photos and the Arabic name order-hub
 * receives, in the order shown on the site. It is edited in Order Hub (src/content/model.ts).
 * Components read the list merged with its words from useLocale().products.
 */
export const PRODUCTS = shared.products;

/** The products with a long section of their own (src/content/<lang>/productCopy.ts). */
export type WrittenProductSlug =
  | "printed-plastic-bags"
  | "soft-bags"
  | "cloth-bags"
  | "cellophane-bags"
  | "ziplock-bags";

/** Picker value for "other / several products", sent to order-hub from both languages. */
export const PRODUCT_OTHER_OPTION = "أخرى / أكثر من منتج";

/**
 * Gallery images with text that must stay whole (price lists). The desktop gallery crops
 * photos to a square; these are fitted inside it instead.
 */
export const UNCROPPED_IMAGES: ReadonlySet<string> = new Set(shared.wholeImages);
