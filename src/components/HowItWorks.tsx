import React from 'react';
import ForwardArrow from './ForwardArrow';
import SectionHeader from './SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useLocale } from '@/i18n/useLocale';
import { requestQuote } from '@/utils/quote';

const HowItWorks = () => {
  const { t } = useLocale();
  const ref = useScrollAnimation();

  return (
    <section id="how-it-works" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          eyebrow={t('steps.eyebrow')}
          title={t('steps.title')}
          intro={t('steps.intro')}
          action={
            <button type="button" onClick={requestQuote} className="btn-cta group">
              {t('common.getQuote')}
              <ForwardArrow className="h-5 w-5" />
            </button>
          }
        />

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {t('steps.items', { returnObjects: true }).map((step, i) => (
            <li key={step.title} className="scroll-animate" style={{ transitionDelay: `${i * 75}ms` }}>
              <div className="mb-5 flex items-center gap-3" aria-hidden="true">
                <span className="font-cairo text-sm font-extrabold text-secondary-ink">0{i + 1}</span>
                <span className="h-px flex-1 border-t border-dashed border-primary/25" />
              </div>
              <h3 className="font-cairo text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
