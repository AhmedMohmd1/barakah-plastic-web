import React from "react";
import { ArrowLeft } from "lucide-react";
import { FOUNDED_YEAR } from "@/constants/company";
import { requestQuote } from "@/utils/quote";
import HeroProductSlider from "@/components/HeroProductSlider";

const PROOF = [
  `مصنع منذ ${FOUNDED_YEAR}`,
  "طلبك يبدأ من 50 كيلو",
  "تسليم خلال 7–10 أيام",
] as const;

const Hero = () => {
  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="bg-background pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="mount-fade-in-up">
          <span className="eyebrow">مصنع شُنط وطباعة · قليوب</span>

          <h1 className="font-cairo font-extrabold text-primary leading-[1.25] text-balance text-4xl md:text-5xl lg:text-[2.5rem] xl:text-[3.15rem] mb-6">
            كل شنطة بتخرج من محلك
            <br />
            <span className="relative inline-block">
              إعلان يحمل شعارك
              <span
                className="ink-line absolute -bottom-1 right-0 left-0 h-1.5 rounded-full bg-cta"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-9 leading-relaxed">
            نصنع ونطبع الشُنط البلاستيك والقماش والسوفت بشعارك,  مباشرة من
            مصنعنا. واستلم طلبك في أي محافظة خلال 7 إلى 10
            أيام من اعتماد التصميم.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={requestQuote}
              className="btn-cta group"
            >
              أطلب عرض سعر
              <ArrowLeft
                className="h-5 w-5 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={scrollToProducts}
              className="btn-outline"
            >
              تصفح المنتجات
            </button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm font-semibold text-primary-light">
            {PROOF.map((item) => (
              <li key={item} className="tri-mark">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroProductSlider />
      </div>
    </section>
  );
};

export default Hero;
