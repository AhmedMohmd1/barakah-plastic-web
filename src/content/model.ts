/**
 * The content people edit in Order Hub ("الموقع") and how it becomes the site's own data.
 *
 * Order Hub publishes one document (SiteDocument, both languages together). Before every
 * build scripts/pull-content.ts fetches it, prepares the photos and writes it to
 * src/content/generated/ as three files, so a page still downloads only its own language:
 * shared.json (no words), ar.json and en.json. The preview in Order Hub runs the same
 * functions in the browser on a draft (see ./data.ts).
 *
 * The document's shape is a contract with order-hub (src/lib/website-content.ts there, and
 * docs/order-hub-integration.md here): change both sides together. No React, no browser APIs.
 */
import type { Lang } from '@/i18n/config';

export type Both = Record<Lang, string>;

export interface DocPhoto {
  /** A file of this repo (/images/...) or the address of an uploaded one (https://...). */
  src: string;
  alt: Both;
  /** Show it whole, never cropped to a square (price lists, tall photos). */
  whole?: boolean;
}

export interface DocProduct {
  id: number;
  slug: string;
  hidden?: boolean;
  min?: { qty: number | null; unit: 'kg' | 'pc' };
  // Everything below is left out for a hidden product.
  name?: Both;
  description?: Both;
  seoTitle?: Both;
  seoDescription?: Both;
  specs?: { name: Both; value: Both }[];
  /** The first is the main photo. */
  photos?: DocPhoto[];
}

export interface DocFaq {
  id: number;
  /** An answer the site writes itself: from the products' minimums, or from the contact details. */
  kind?: 'minimums' | 'contact';
  hidden?: boolean;
  question: Both;
  answer: Both;
}

export interface SiteDocument {
  /** Number of the published version; 0 is the content the portal started with. */
  version: number;
  publishedAt: string | null;
  products: DocProduct[];
  clothPrices: {
    /** When the list last changed, as YYYY-MM. */
    month: string;
    items: { width: number; height: number; price: number }[];
  };
  faqs: DocFaq[];
  facts: {
    /** Egyptian mobile as people dial it: 01009923040. */
    phone: string;
    email: string;
    facebook: string;
    address: Both;
    /** Saturday to Thursday; Friday is closed. */
    hours: Both;
    leadTime: Both;
    payment: Both;
    delivery: Both;
    design: Both;
  };
}

/** What both languages need: no text except the Arabic names order-hub receives. */
export interface SharedContent {
  version: number;
  publishedAt: string | null;
  products: {
    id: number;
    slug: string;
    leadName: string;
    image: string;
    images: string[];
    /** Start of the 4:3 crops' path (`-480.webp`, `-800.webp`); null when there are none. */
    card: string | null;
  }[];
  /** Photos shown whole instead of cropped to a square. */
  wholeImages: string[];
  /** By slug, for hidden products too: the guides mention them. */
  minimums: Record<string, { qty: number | null; unit: 'kg' | 'pc' }>;
  clothPrices: SiteDocument['clothPrices']['items'];
  facts: { phone: string; email: string; facebook: string; opens: string | null; closes: string | null };
}

/** The editable words of one language. */
export interface LocalContent {
  products: Record<
    string,
    {
      name: string;
      seoTitle: string;
      seoDescription: string;
      description: string;
      specifications: { name: string; value: string }[];
      minOrder?: string;
    }
  >;
  imageAlts: Record<string, string>;
  faqs: { kind?: DocFaq['kind']; question: string; answer: string }[];
  facts: Record<'address' | 'hours' | 'leadTime' | 'payment' | 'delivery' | 'design', string>;
  /** The month of the cloth bag prices: "ديسمبر 2026". */
  clothPriceMonth: string;
}

/** The main photos that came with the site have hand-cut card crops, named by product. */
const ORIGINAL_CARDS: Record<string, string> = {
  '/images/01_شنط_مطبوعة_بشعارك_1x1.webp': '/images/slides/product-1',
  '/images/softbagsCover.webp': '/images/slides/product-2',
  '/images/canvas.webp': '/images/slides/product-3',
  '/images/solfan1.webp': '/images/slides/product-4',
  '/images/ziplock-bag-2.webp': '/images/slides/product-5',
};

/** Where the card crops of a main photo are; scripts/pull-content.ts cuts the missing ones. */
export const cardPath = (src: string): string | null =>
  ORIGINAL_CARDS[src] ??
  (src.startsWith('/images/') ? src.replace(/^\/images\/(?:.*\/)?([^/]+)\.[a-z0-9]+$/i, '/images/slides/$1') : null);

export const minText = (min: { qty: number | null; unit: 'kg' | 'pc' } | undefined, lang: Lang): string => {
  if (!min?.qty) return '';
  return `${min.qty} ${lang === 'ar' ? (min.unit === 'kg' ? 'كيلو' : 'قطعة') : min.unit === 'kg' ? 'kg' : 'pieces'}`;
};

/** In Arabic, marks around × keep "16×23" from reading "23×16". Harmless where they already are. */
const clean = (text: string | undefined, lang: Lang) => {
  const trimmed = (text ?? '').trim();
  return lang === 'ar' ? trimmed.replace(/(\d)\s*([×*xX])\s*(?=\d)/g, '$1\u200E$2\u200E') : trimmed;
};

const visible = (doc: SiteDocument) => doc.products.filter((p) => !p.hidden && p.photos?.length);

const clock = (text: string, which: number): string | null => {
  const match = [...text.matchAll(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/gi)][which];
  if (!match) return null;
  const hour = (Number(match[1]) % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0);
  return `${String(hour).padStart(2, '0')}:${match[2] ?? '00'}`;
};

export const sharedContent = (doc: SiteDocument): SharedContent => ({
  version: doc.version,
  publishedAt: doc.publishedAt,
  products: visible(doc).map((p) => ({
    id: p.id,
    slug: p.slug,
    leadName: clean(p.name?.ar, 'ar'),
    image: p.photos![0].src,
    images: p.photos!.map((photo) => photo.src),
    card: cardPath(p.photos![0].src),
  })),
  wholeImages: visible(doc).flatMap((p) => p.photos!.filter((photo) => photo.whole).map((photo) => photo.src)),
  minimums: Object.fromEntries(doc.products.filter((p) => p.min).map((p) => [p.slug, p.min!])),
  clothPrices: doc.clothPrices.items,
  facts: {
    phone: doc.facts.phone.trim(),
    email: doc.facts.email.trim(),
    facebook: doc.facts.facebook.trim(),
    opens: clock(doc.facts.hours.en, 0),
    closes: clock(doc.facts.hours.en, 1),
  },
});

export const localContent = (doc: SiteDocument, lang: Lang): LocalContent => {
  const text = (both: Both | undefined) => clean(both?.[lang], lang);
  const [year, month] = doc.clothPrices.month.split('-').map(Number);
  return {
    products: Object.fromEntries(
      visible(doc).map((p) => [
        p.slug,
        {
          name: text(p.name),
          // Google's texts are optional in the portal: fall back to the name and description.
          seoTitle: text(p.seoTitle) || `${text(p.name)} | ${lang === 'ar' ? 'البركة بلاست' : 'El Baraka Plast'}`,
          seoDescription: text(p.seoDescription) || text(p.description),
          description: text(p.description),
          specifications: (p.specs ?? []).map((s) => ({ name: text(s.name), value: text(s.value) })),
          ...(p.min?.qty ? { minOrder: minText(p.min, lang) } : {}),
        },
      ]),
    ),
    // An empty description is left out: the gallery then names the product and the photo's number.
    imageAlts: Object.fromEntries(
      visible(doc).flatMap((p) => p.photos!.filter((photo) => text(photo.alt)).map((photo) => [photo.src, text(photo.alt)])),
    ),
    faqs: doc.faqs
      .filter((f) => !f.hidden)
      .map((f) => ({ ...(f.kind ? { kind: f.kind } : {}), question: text(f.question), answer: text(f.answer) })),
    facts: {
      address: text(doc.facts.address),
      hours: text(doc.facts.hours),
      leadTime: text(doc.facts.leadTime),
      payment: text(doc.facts.payment),
      delivery: text(doc.facts.delivery),
      design: text(doc.facts.design),
    },
    clothPriceMonth: new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, 1))),
  };
};
