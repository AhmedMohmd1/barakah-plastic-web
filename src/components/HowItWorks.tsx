import React from 'react';
import { ArrowLeft } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { requestQuote } from '@/utils/quote';

const STEPS = [
  { title: 'أرسل طلبك', text: 'من النموذج أو واتساب: المنتج والكمية والمقاس الذي تحتاجه.' },
  { title: 'استلم عرض السعر', text: 'نراجع المواصفات ونرسل لك عرض سعر مفصلًا يناسب طلبك وكميتك.' },
  { title: 'أكّد الطلب', text: 'بعد موافقتك على العرض نثبّت التفاصيل وموعد التسليم.' },
  { title: 'الإنتاج والطباعة', text: 'يدخل طلبك خط الإنتاج ونطبع شعارك داخل المصنع.' },
  { title: 'التسليم', text: 'نوصّل طلبك جاهزًا إلى موقعك في أي محافظة.' },
] as const;

const HowItWorks = () => {
  const ref = useScrollAnimation();

  return (
    <section id="how-it-works" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          eyebrow="طريقة الطلب"
          title="من أول رسالة إلى باب محلك"
          intro="خمس خطوات واضحة، ونؤكد معك كل تفصيلة قبل أن نبدأ الإنتاج."
          action={
            <button type="button" onClick={requestQuote} className="btn-cta group">
              ابدأ بطلب عرض سعر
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
