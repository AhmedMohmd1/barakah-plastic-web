/**
 * The home page FAQ: shown by Faq.tsx and turned into FAQPage structured data for the
 * home page's <Helmet>. The answers restate ORDER_TERMS (src/constants/company.ts): change both together.
 */
import React from 'react';
import { COMPANY_EMAIL, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from '@/constants/company';

export interface FaqEntry {
  question: string;
  answer: React.ReactNode;
  /** Plain-text answer for the FAQPage structured data, needed when `answer` is not a string. Keep it in step. */
  text?: string;
}

// Ordered by what business owners ask first. Every figure here comes from the owner.
export const FAQS: FaqEntry[] = [
  {
    question: "ما أقل كمية يمكنني طلبها؟",
    text: "الشنط البلاستيك بكل أنواعها، ومنها السوفت: 50 كيلو. الشنط القماش: 100 قطعة. أكياس السلوفان: 100 كيلو. أكياس الزيبلوك: 100 قطعة.",
    answer: (
      <ul className="space-y-2 pr-6 list-disc">
        <li>
          الشنط البلاستيك بكل أنواعها، ومنها السوفت:{" "}
          <span className="text-primary font-bold">50 كيلو</span>
        </li>
        <li>
          الشنط القماش:{" "}
          <span className="text-primary font-bold">100 قطعة</span>
        </li>
        <li>
          أكياس السلوفان:{" "}
          <span className="text-primary font-bold">100 كيلو</span>
        </li>
        <li>
          أكياس الزيبلوك:{" "}
          <span className="text-primary font-bold">100 قطعة</span>
        </li>
      </ul>
    ),
  },
  {
    question: "كم يستغرق تجهيز طلبي؟",
    answer:
      "من 7 إلى 10 أيام لأغلب المنتجات، وتبدأ المدة بعد اعتماد التصميم ودفع العربون.",
  },
  {
    question: "هل توصّلون لمحافظتي؟ ومن يدفع التوصيل؟",
    answer:
      "نوصّل لكل محافظات مصر. تكلفة التوصيل على العميل وتختلف حسب المحافظة، ونذكرها لك مع عرض السعر.",
  },
  {
    question: "كيف أدفع؟",

    answer:
      "يُدفع 50% من قيمة الطلب كعربون عند التأكيد، والباقي عند الاستلام. نقبل الدفع نقدًا وعبر إنستاباي وفودافون كاش.",
  },
  {
    question: "هل تطبعون شعاري على الشنط والأكياس؟",
    answer:
      "نعم، نطبع شعارك أو اسم علامتك على كل منتجاتنا، بلون واحد أو عدة ألوان، على وجه أو وجهين.",
  },
  {
    question: "هل السعر شامل الطباعة؟",
    answer: "نعم، عرض السعر شامل الشنطة والطباعة بشعارك.",
  },
  {
    question: "هل يمكنني الحصول على عينة قبل الطلب؟",
    answer: "نعم، نجهّز لك عينة مجانًا قبل تنفيذ الطلب.",
  },
  {
    question: "ليس عندي تصميم جاهز، هل تساعدونني؟",
    answer:
      "نعم. يمكنك إرسال تصميمك جاهزًا ويفضّل بصيغة PDF، ونقدم تعديل التصميمات أو تصميمها من البداية حسب احتياجك.",
  },
  {
    question: "كيف أطلب؟",
    text: `اتصل بنا أو راسلنا على واتساب على ${COMPANY_PHONE_DISPLAY}، أو على البريد ${COMPANY_EMAIL}، أو املأ نموذج طلب عرض السعر في الموقع.`,
    answer: (
      <div className="space-y-2">
        <p>اختر الطريقة الأسهل لك:</p>
        <ul className="space-y-2 pr-6 list-disc">
          <li>
            مكالمة هاتفية أو واتساب:{" "}
            <a href={COMPANY_PHONE_TEL} dir="ltr" className="text-primary font-bold underline underline-offset-4 decoration-primary/30 hover:decoration-primary">
              {COMPANY_PHONE_DISPLAY}
            </a>
          </li>
          <li>
            البريد الإلكتروني:{" "}
            <a href={`mailto:${COMPANY_EMAIL}`} className="text-primary font-bold underline underline-offset-4 decoration-primary/30 hover:decoration-primary">
              {COMPANY_EMAIL}
            </a>
          </li>
          <li>
            أو املأ{" "}
            <a href="#contact" className="text-primary font-bold underline underline-offset-4 decoration-primary/30 hover:decoration-primary">
              نموذج طلب عرض السعر
            </a>{" "}
            أسفل هذه الصفحة.
          </li>
        </ul>
      </div>
    ),
  },
];

/** FAQPage structured data for the home page's <Helmet>, built from the same entries the section shows. */
export const faqJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.text ?? (typeof faq.answer === 'string' ? faq.answer : ''),
    },
  })),
});
