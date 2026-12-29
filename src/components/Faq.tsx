
import React from 'react';
import { MessageCircle } from 'lucide-react';
import FaqAnswer from './FaqAnswer';
import FaqItem from './FaqItem';
import PageLinks from './PageLinks';
import SectionHeader from './SectionHeader';
import { WHATSAPP_URL } from '@/constants/company';
import { useLocale } from '@/i18n/useLocale';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Faq = () => {
  const { t, faqs, pages } = useLocale();
  const ref = useScrollAnimation();

  return (
    <section id="faq" className="section-padding bg-muted" ref={ref}>
      <div className="container-custom grid gap-10 lg:grid-cols-3 lg:gap-16">
        <div>
          <SectionHeader
            className="!mb-6"
            eyebrow={t('faq.eyebrow')}
            title={t('faq.title')}
            intro={t('faq.intro')}
          />
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline scroll-animate">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t('faq.askOnWhatsapp')}
          </a>
          <h3 className="scroll-animate mt-12 font-cairo text-xl font-bold text-foreground">{t('faq.guidesTitle')}</h3>
          <PageLinks pages={pages.filter((page) => page.kind === 'guide')} className="scroll-animate mt-4" />
        </div>

        <div className="lg:col-span-2 border-t border-primary/15">
          {faqs.map((faq, index) => (
            <div key={index} className="scroll-animate" style={{ transitionDelay: `${index * 50}ms` }}>
              <FaqItem question={faq.question} answer={<FaqAnswer answer={faq.answer} />} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
