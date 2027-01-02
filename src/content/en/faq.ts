import { COMPANY_EMAIL, COMPANY_PHONE_INTL, COMPANY_PHONE_TEL } from '@/constants/company';
import { PRODUCTS } from '@/constants/products';
import type { FaqEntry } from '@/content/types';
import { local } from './local';

/** Each product's minimum, in the catalog's order. */
const minimums = PRODUCTS.map(({ slug }) => local.products[slug])
  .filter((p) => p.minOrder)
  .map((p) => ({ before: `${p.name}:`, strong: p.minOrder! }));

/** The two answers the site writes itself, so they always match the products and the contact details. */
const written: Record<'minimums' | 'contact', Pick<FaqEntry, 'answer' | 'text'>> = {
  minimums: {
    text: `${minimums.map((m) => `${m.before} ${m.strong}`).join('. ')}.`,
    answer: { items: minimums },
  },
  contact: {
    text: `Call us or message us on WhatsApp at ${COMPANY_PHONE_INTL}, email ${COMPANY_EMAIL}, or fill in the quote request form on the website.`,
    answer: {
      intro: 'Choose whichever is easiest for you:',
      items: [
        { before: 'Phone or WhatsApp:', strong: COMPANY_PHONE_INTL, href: COMPANY_PHONE_TEL, dir: 'ltr' },
        { before: 'Email:', strong: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
        { before: 'Or fill in the', strong: 'quote request form', href: '#contact', after: 'at the bottom of this page.' },
      ],
    },
  },
};

/**
 * The home page FAQ, also turned into FAQPage structured data. Questions, answers and their
 * order are edited in Order Hub.
 */
export const faqs: FaqEntry[] = local.faqs.map(({ kind, question, answer }) =>
  kind ? { question, ...written[kind] } : { question, answer },
);
