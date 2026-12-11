
import React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, MessageCircle } from 'lucide-react';
import { cn } from "@/lib/utils";
import SectionHeader from './SectionHeader';
import { WHATSAPP_URL } from '@/constants/company';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Faq = () => {
  const ref = useScrollAnimation();

  const faqs = [
    {
      question: "كيف يمكنني الشراء؟",
      answer: (
        <div className="space-y-2">
          <p>هناك طرق مختلفة لتقديم طلبك:</p>
          <ul className="space-y-2 pr-6 list-disc">
            <li>مكالمة هاتفية أو عن طريق واتساب: <span dir="ltr" className="text-primary font-bold">01009923040</span></li>
            <li>عبر الايميل الرسمي: <span className="text-primary font-bold">info@elbarkaplast.com</span></li>
          </ul>
        </div>
      )
    },
    {
      question: "ما هي مواصفات المنتجات المتاحة؟",
      answer: "نوفر 5 فئات من الأكياس (مطبوعة بالشعار، سوفت، قماش، سلوفان، زيبلوك) — كل فئة لها صفحة تفاصيل بمواصفاتها الأساسية. للمقاسات والسماكات الدقيقة لطلبك، تواصل معنا وسنؤكدها لك."
      // TODO: أضِف نطاقات دقيقة للسماكة/المقاس لكل فئة عند توفرها من المصنع
    },
    {
      question: "هل يمكن طباعة شعار شركتنا على الأكياس؟",
      answer: "نعم، نقدم خدمة طباعة الشعارات والعلامات التجارية على الأكياس البلاستيكية بجودة عالية وألوان متعددة."
    },
    {
      question: "ما هو الحد الأدنى للطلب؟",
      answer: (
        <ul className="space-y-2 pr-6 list-disc">
          <li>
            الشنط البلاستيك بإختلاف انواعها{" "}
            <span className="text-primary font-bold">50 كيلو</span>
          </li>
          <li>
            الشنط القماش:{" "}
            <span className="text-primary font-bold">100 قطعة</span>
          </li>
        </ul>
      ),
    },
    {
      question: "كم تستغرق مدة التوصيل؟",
      answer: "تختلف مدة التوصيل حسب حجم الطلب والمحافظة. نوضح لك الموعد المتوقع عند تأكيد طلبك في عرض السعر."
      // TODO: أضِف نطاق زمني تقريبي (مثال: 3-7 أيام عمل حسب المحافظة) عند توفره
    },
    {
      question: "ما هي طريقة التسعير؟",
      answer: "نحدد السعر بناءً على المنتج والكمية والمواصفات المطلوبة — أرسل تفاصيل طلبك وسنرد بعرض سعر مخصص."
      // TODO: أضِف تفاصيل نموذج التسعير (سعر ثابت/حسب الكمية) عند توفرها
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "تواصل معنا لمعرفة طرق الدفع المتاحة لطلبك."
      // TODO: أضِف طرق الدفع الفعلية (نقدًا، تحويل بنكي، دفعة مقدمة...) عند توفرها
    }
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

const FaqItem = ({ question, answer }: FaqItemProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-primary/15">
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-full"
      >
        <CollapsibleTrigger className="flex w-full justify-between items-center gap-4 text-right py-6 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <h3 className="font-cairo text-lg font-bold text-foreground">{question}</h3>
          <ChevronDown
            className={cn("h-5 w-5 shrink-0 text-primary/60 transition-transform duration-300 motion-reduce:transition-none", isOpen && "rotate-180")}
            aria-hidden="true"
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pb-6 pe-10 text-muted-foreground leading-relaxed">
          {answer}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default Faq;
