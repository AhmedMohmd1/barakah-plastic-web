import type { PagePath } from '@/constants/pages';
import type { ProductImage } from '@/constants/products';

export interface ContentTable {
  /** Says what the table shows; read out by screen readers and shown above it. */
  caption: string;
  head: string[];
  /** The first cell of each row is its heading. */
  rows: string[][];
  note?: string;
}

export interface ContentSection {
  title: string;
  paragraphs?: string[];
  /** Short titled points. */
  points?: { title: string; text: string }[];
  table?: ContentTable;
  /** Photo beside the table, with a line under it. Must have an entry in imageAlts. */
  image?: { src: ProductImage; caption: string };
  /** Shows the bags-per-kilo calculator in this section. */
  calculator?: boolean;
}

export interface ContentFaq {
  question: string;
  answer: string;
}

/** Copy shared by the use-case pages, the guides and the long section of each product page. */
export interface Content {
  sections: ContentSection[];
  faqs: ContentFaq[];
  /** Paths of SITE_PAGES to link at the end. */
  related: PagePath[];
}

/** Body copy of a use-case page or guide. */
export interface PageContent extends Content {
  title: string;
  intro: string;
  /** Products shown as cards, most relevant first. */
  productIds: number[];
}

/** Company facts and site-wide head tags in one language. The facts themselves are in src/constants/company.ts. */
export interface CompanyText {
  name: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  country: string;
  hours: readonly { days: string; time: string }[];
  orderTerms: { minOrderFallback: string; leadTime: string; payment: string; delivery: string; design: string };
  homeTitle: string;
  homeDescription: string;
  /** Link-preview image (1200x630). Bump ?v= when the file changes, or WhatsApp keeps the old one. */
  shareImage: string;
  shareImageAlt: string;
  /** Name, direction and start page of the site when it is installed on a phone's home screen. */
  webManifest: string;
  ogLocale: string;
}

/** One line of a FAQ list answer: plain text, then a bold value or a link. */
export interface FaqListItem {
  before: string;
  strong: string;
  after?: string;
  /** Makes the bold part a link. */
  href?: string;
  /** For phone numbers inside Arabic text. */
  dir?: 'ltr';
}

export interface FaqEntry {
  question: string;
  answer: string | { intro?: string; items: FaqListItem[] };
  /** Plain-text answer for the FAQPage structured data, needed when `answer` is a list. Keep it in step. */
  text?: string;
}
