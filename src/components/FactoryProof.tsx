import React from 'react';
import SectionHeader from './SectionHeader';
import { FOUNDED_YEAR, yearsInBusiness } from '@/constants/company';
import { shared } from '@/content/data';
import { useLocale } from '@/i18n/useLocale';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FactoryProof = () => {
  const { t } = useLocale();
  const ref = useScrollAnimation();

  // Real, verifiable facts only — never invent capacity, certifications or testimonials.
  // The minimum is the plastic bags' own, edited in Order Hub.
  const facts = [
    { value: String(FOUNDED_YEAR), label: t('factory.sinceLabel'), note: t('factory.sinceNote', { count: yearsInBusiness() }) },
    { value: '5+', label: t('factory.linesLabel'), note: t('factory.linesNote') },
    { value: String(shared.minimums['printed-plastic-bags']?.qty ?? 50), label: t('factory.minimumLabel'), note: t('factory.minimumNote') },
    { value: '27', label: t('factory.governoratesLabel'), note: t('factory.governoratesNote') },
  ];

  return (
    <section id="factory" className="section-padding bg-primary text-white" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          tone="dark"
          eyebrow={t('factory.eyebrow')}
          title={t('factory.title')}
          intro={t('factory.intro')}
        />

        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className="scroll-animate flex flex-col border-b border-white/15 py-8 pe-6 lg:border-b-0 lg:border-s lg:ps-6 lg:first:border-s-0 lg:first:ps-0"
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              <dt className="order-2 mt-3 font-cairo text-lg font-bold">{f.label}</dt>
              {/* Inline LTR span keeps "5+" in order; putting dir="ltr" on the block would push it to the left edge. */}
              <dd className="order-1 font-cairo text-5xl font-extrabold leading-none md:text-6xl">
                <span dir="ltr">{f.value}</span>
              </dd>
              <dd className="order-3 mt-1 text-sm leading-relaxed text-white/70">{f.note}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {t('factory.reasons', { returnObjects: true }).map((r, i) => (
            <li key={r.title} className="scroll-animate" style={{ transitionDelay: `${i * 75}ms` }}>
              <h3 className="tri-mark font-cairo text-xl font-bold">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FactoryProof;
