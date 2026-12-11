import React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Faq = () => {
  const ref = useScrollAnimation();

  const faqs = [
    {
      question: "كيف يمكنني الشراء؟",
      answer: (
        <div className="space-y-2">
          <p>هناك طرق مختلفة لتقديم طلبك:</p>
          <ul className="space-y-2 pr-6 list-disc">
            <li>
              مكالمة هاتفية أو عن طريق واتساب:{" "}
              <span dir="ltr" className="text-primary font-bold">
                01009923040
              </span>
            </li>
            <li>
              عبر الايميل الرسمي:{" "}
              <span className="text-primary font-bold">
                info@elbarkaplast.com
              </span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "هل تقدمون خدمة التصميم؟",
      answer:
        "يمكنك إرسال تصميمك جاهزًا ويفضّل بصيغة PDF، ونقدم تعديل التصميمات أو تصميمها من البداية حسب احتياجك.",
    },
    {
      question: "هل يمكن طباعة شعار شركتنا على الأكياس؟",
      answer:
        "نعم، نقدم خدمة طباعة الشعارات والعلامات التجارية على الأكياس البلاستيكية بجودة عالية وألوان متعددة.",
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
      answer:
        "من 7 إلى 10 أيام لأغلب المنتجات، وتبدأ المدة بعد اعتماد التصميم ودفع العربون.",
      // TODO: أضِف نطاق زمني تقريبي (مثال: 3-7 أيام عمل حسب المحافظة) عند توفره
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer:
        "يُدفع 50% من قيمة الطلب كعربون عند التأكيد، والباقي عند الاستلام. نقبل الدفع نقدًا وعبر إنستاباي وفودافون كاش.",
      // TODO: أضِف طرق الدفع الفعلية (نقدًا، تحويل بنكي، دفعة مقدمة...) عند توفرها
    },
  ];

  return (
    <section id="faq" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <div className="text-center mb-14 scroll-animate">
          <span className="eyebrow">هل لديك سؤال؟</span>
          <h2 className="heading-2 text-foreground mb-4">الأسئلة المتكررة</h2>
          <p className="text-muted-foreground max-w-[65ch] mx-auto leading-relaxed text-balance">
            نجيب على أكثر الأسئلة شيوعاً لمساعدتك في الحصول على المعلومات التي
            تحتاجها
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ transitionDelay: `${index * 75}ms` }}
            >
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
    <Card
      variant="elevated"
      className={cn(
        "transition-all duration-300",
        isOpen
          ? "border-secondary/40 shadow-md"
          : "hover:border-border hover:shadow-md",
      )}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        <CollapsibleTrigger className="flex w-full justify-between items-center gap-4 text-right px-6 py-5">
          <h3 className="text-lg font-semibold text-foreground">{question}</h3>
          <span
            className={cn(
              "shrink-0 rounded-full p-1.5 transition-all duration-300",
              isOpen
                ? "bg-secondary/10 text-secondary rotate-180"
                : "bg-muted text-foreground/60",
            )}
          >
            <ChevronDown className="h-5 w-5" />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="px-6 pb-5 text-muted-foreground leading-relaxed">
          {answer}
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

export default Faq;
