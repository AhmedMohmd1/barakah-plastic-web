
import React from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { COMPANY_EMAIL, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL, WHATSAPP_URL } from '@/constants/company';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Faq = () => {
  const ref = useScrollAnimation();

  // Ordered by what business owners ask first. Every figure here comes from the owner.
  const faqs = [
    {
      question: "ما أقل كمية يمكنني طلبها؟",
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

  return (
    <section id="faq" className="section-padding bg-muted" ref={ref}>
      <div className="container-custom grid gap-10 lg:grid-cols-3 lg:gap-16">
        <div>
          <SectionHeader
            className="!mb-6"
            eyebrow="قبل أن تطلب"
            title="أسئلة شائعة"
            intro="لم تجد إجابتك؟ اسألنا مباشرة على واتساب."
          />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline scroll-animate">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            اسألنا على واتساب
          </a>
        </div>

        <div className="lg:col-span-2 border-t border-primary/15">
          {faqs.map((faq, index) => (
            <div key={index} className="scroll-animate" style={{ transitionDelay: `${index * 50}ms` }}>
              <FaqItem question={faq.question} answer={faq.answer} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface FaqItemProps {
  question: string;
  answer: React.ReactNode;
}

// Native <details>: keyboard and screen-reader support built in, no JS on load.
// (Radix Collapsible measured computed styles for every item during the first render,
// forcing an early full-page layout that cost ~2.6s on a throttled phone.)
const FaqItem = ({ question, answer }: FaqItemProps) => (
  <details className="group border-b border-primary/15">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-right rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
      <h3 className="font-cairo text-lg font-bold text-foreground">{question}</h3>
      <ChevronDown
        className="h-5 w-5 shrink-0 text-primary/60 transition-transform duration-300 motion-reduce:transition-none group-open:rotate-180"
        aria-hidden="true"
      />
    </summary>
    <div className="pb-6 pe-10 text-muted-foreground leading-relaxed">{answer}</div>
  </details>
);

export default Faq;
