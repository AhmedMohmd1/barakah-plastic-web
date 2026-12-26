
import React from 'react';
import { MessageCircle } from 'lucide-react';
import FaqItem from './FaqItem';
import PageLinks from './PageLinks';
import SectionHeader from './SectionHeader';
import { WHATSAPP_URL } from '@/constants/company';
import { GUIDE_PAGES } from '@/constants/pages';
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
          <h3 className="scroll-animate mt-12 font-cairo text-xl font-bold text-foreground">أدلة تساعدك قبل الطلب</h3>
          <PageLinks pages={GUIDE_PAGES} className="scroll-animate mt-4" />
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

export default Faq;
