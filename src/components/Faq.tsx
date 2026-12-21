
import React from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { WHATSAPP_URL } from '@/constants/company';
import { FAQS } from './faqData';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Faq = () => {
  const ref = useScrollAnimation();

  return (
    <section id="faq" className="section-padding bg-muted" ref={ref}>
      <div className="container-custom grid gap-10 lg:grid-cols-3 lg:gap-16">
        <div>
          <SectionHeader
            className="!mb-6"
            eyebrow="قبل أن تطلب"
            title="أسئلة شائعة عن طباعة الشنط والطلب بالجملة"
            intro="لم تجد إجابتك؟ اسألنا مباشرة على واتساب."
          />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline scroll-animate">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            اسألنا على واتساب
          </a>
        </div>

        <div className="lg:col-span-2 border-t border-primary/15">
          {FAQS.map((faq, index) => (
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
