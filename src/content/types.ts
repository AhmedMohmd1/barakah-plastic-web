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
  related: string[];
}
