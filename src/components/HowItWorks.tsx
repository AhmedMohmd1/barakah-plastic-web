import React from 'react';
import { ArrowLeft } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { requestQuote } from '@/utils/quote';

const STEPS = [
  { title: 'أرسل طلبك', text: 'من النموذج أو واتساب: نوع الكيس والكمية والمقاس، وشعارك إن وجد.' },
  { title: 'استلم عرض السعر', text: 'نراجع طلبك ونرسل لك عرض سعر واضحًا بكل التفاصيل.' },
  { title: 'أكّد الطلب', text: 'توافق على التصميم وتدفع 50% عربونًا، ونحدد معك موعد التسليم.' },
  { title: 'الإنتاج والطباعة', text: 'يدخل طلبك خط الإنتاج ونطبع شعارك داخل المصنع.' },
  { title: 'التسليم', text: 'بعد 7 إلى 10 أيام من التجهيز لأغلب المنتجات، نوصّل طلبك لأي محافظة (التكلفة حسب المحافظة)، وتدفع الباقي عند الاستلام.' },
] as const;

const HowItWorks = () => {
  const ref = useScrollAnimation();

  return (
    <section id="how-it-works" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          eyebrow="طريقة الطلب"
          title="من أول رسالة إلى باب محلك"
          intro="خمس خطوات واضحة، ولا يبدأ الإنتاج قبل أن توافق على التصميم والسعر."
          action={
            <button type="button" onClick={requestQuote} className="btn-cta group">
              اطلب عرض سعر
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </button>
          }
        />

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {STEPS.map((step, i) => (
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
