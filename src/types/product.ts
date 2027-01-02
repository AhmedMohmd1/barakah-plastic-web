export interface Specification {
  name: string;
  value: string;
}

/** A product's words in one language (edited in Order Hub). */
export interface ProductText {
  name: string;
  /** Search-result title (≤60 characters) and meta description (≤155). */
  seoTitle: string;
  seoDescription: string;
  description: string;
  specifications: Specification[];
  /** Owner-confirmed minimum order (e.g. "50 كيلو"). Omit when unknown; the page then says to ask. */
  minOrder?: string;
}

/** A catalog entry (src/constants/products.ts) merged with its words in the current language. */
export interface Product extends ProductText {
  id: number;
  /** Keyword URL segment: the page lives at /products/<slug>. The old /products/<id> URLs 308 to it (vercel.json). */
  slug: string;
  image: string;
  images: readonly string[];
  /** Start of the path of the main photo's 4:3 crops; null in a preview of a new photo. See cardImage(). */
  card: string | null;
  /** The Arabic name order-hub receives, whatever language the visitor reads. */
  leadName: string;
}
