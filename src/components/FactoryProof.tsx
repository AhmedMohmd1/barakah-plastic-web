import React from 'react';
import SectionHeader from './SectionHeader';
import { FOUNDED_YEAR } from '@/constants/company';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Real, verifiable facts only — never invent capacity, MOQ, certifications or testimonials.
const FACTS = [
  { value: String(FOUNDED_YEAR), label: 'بداية التشغيل', note: 'بدأنا بخط إنتاج واحد في قليوب' },
  { value: '5+', label: 'خطوط إنتاج', note: 'مصنع متكامل، لا وسيط ولا موزّع' },
  { value: '5', label: 'فئات أكياس', note: 'بلاستيك، سوفت، قماش، سلوفان، زيبلوك' },
  { value: '27', label: 'محافظة', note: 'نوصّل طلبك لكل محافظات مصر' },
] as const;

const REASONS = [
  { title: 'مقاسات حسب طلبك', text: 'نصنع المقاس والسماكة حسب مواصفاتك، بدل أن تختار من مقاسات جاهزة لا تناسبك.' },
  { title: 'طباعة شعارك', text: 'نطبع شعار علامتك على الأكياس بلون واحد أو أكثر، على وجه واحد أو وجهين.' },
  { title: 'سعر الجملة من المصنع', text: 'تتعامل مباشرة مع المصنع، ويُحسب السعر حسب المنتج والكمية والمواصفات.' },
] as const;

const FactoryProof = () => {
  const ref = useScrollAnimation();
  return (
    <section id="factory" className="section-padding bg-primary text-white" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          tone="dark"
          eyebrow="المصنع"
          title="كل أكياسك من مكان واحد"
          intro="بدل أن تتعامل مع مورّد لكل نوع، نصنع ونطبع الفئات الخمس في نفس المصنع: جودة واحدة، وسعر جملة، ومسؤول واحد عن طلبك."
        />

        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {FACTS.map((f, i) => (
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
          {REASONS.map((r, i) => (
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
