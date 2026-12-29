import { COMPANY_EMAIL, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from '@/constants/company';
import type { FaqEntry } from '@/content/types';

/**
 * The home page FAQ, also turned into FAQPage structured data. Ordered by what business owners
 * ask first. Every figure comes from the owner. The answers restate ORDER_TERMS
 * (src/constants/company.ts) and src/content/en/faq.ts says the same in English: change them together.
 */
export const faqs: FaqEntry[] = [
  {
    question: "ما أقل كمية يمكنني طلبها؟",
    text: "الشنط البلاستيك بكل أنواعها، ومنها السوفت: 50 كيلو. الشنط القماش: 100 قطعة. أكياس السلوفان: 100 كيلو. أكياس الزيبلوك: 100 قطعة.",
    answer: {
      items: [
        { before: "الشنط البلاستيك بكل أنواعها، ومنها السوفت:", strong: "50 كيلو" },
        { before: "الشنط القماش:", strong: "100 قطعة" },
        { before: "أكياس السلوفان:", strong: "100 كيلو" },
        { before: "أكياس الزيبلوك:", strong: "100 قطعة" },
      ],
    },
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
      "نعم. يمكنك إرسال تصميمك جاهزًا ويفضّل بصيغة PDF، ونقدم تعديل التصميمات أو تصميمها من البداية حسب احتياجك، ونصمم الشعار أيضًا إن لم يكن عندك شعار.",
  },
  {
    question: "كيف أطلب؟",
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
];
