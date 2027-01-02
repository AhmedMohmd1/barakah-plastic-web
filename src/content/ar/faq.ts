import { COMPANY_EMAIL, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from '@/constants/company';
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
    text: `اتصل بنا أو راسلنا على واتساب على ${COMPANY_PHONE_DISPLAY}، أو على البريد ${COMPANY_EMAIL}، أو املأ نموذج طلب عرض السعر في الموقع.`,
    answer: {
      intro: "اختر الطريقة الأسهل لك:",
      items: [
        { before: "مكالمة هاتفية أو واتساب:", strong: COMPANY_PHONE_DISPLAY, href: COMPANY_PHONE_TEL, dir: "ltr" },
        { before: "البريد الإلكتروني:", strong: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
        { before: "أو املأ", strong: "نموذج طلب عرض السعر", href: "#contact", after: "أسفل هذه الصفحة." },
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
