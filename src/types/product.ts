
export interface Specification {
  name: string;
  value: string;
}

export interface Product {
  id: number;
  /** Keyword URL segment: the page lives at /products/<slug>. The old /products/<id> URLs 308 to it (vercel.json). */
  slug: string;
  name: string;
  /** Search-result title (≤60 characters) and meta description (≤155). */
  seoTitle: string;
  seoDescription: string;
  description: string;
  image: string;
  images?: string[];
  badge?: string;
  specifications?: Specification[];
  /** Owner-confirmed minimum order (e.g. "50 كيلو"). Omit when unknown; the page then says to ask. */
  minOrder?: string;
  rating?: number;
  reviewCount?: string;
}

export interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  onViewDetails: (id: number) => void;
}

export interface QuoteRequestData {
  productName: string;
  productImage: string;
  phone: string;
  note?: string;
}
