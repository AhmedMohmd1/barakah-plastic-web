import React from "react";
import { ArrowLeft } from "lucide-react";
import { FOUNDED_YEAR } from "@/constants/company";
import { requestQuote } from "@/utils/quote";
import HeroProductSlider from "@/components/HeroProductSlider";

const PROOF = [
  `مصنع منذ ${FOUNDED_YEAR}`,
  "طلبك يبدأ من 50 كيلو",
  "تجهيز خلال 7 إلى 10 أيام",
] as const;

const Hero = () => {
  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="bg-background pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="mount-fade-in-up">
          {/* The eyebrow is part of the H1 so the heading carries the search phrase; it keeps its small style. */}
          <h1 className="display text-primary text-balance mb-6">
            <span className="eyebrow flex w-fit font-tajawal">مصنع شنط وأكياس بلاستيك مطبوعة · قليوب</span>{" "}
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
            نصنع ونطبع الشنط البلاستيك والقماش والسوفت بشعارك، مباشرة من
            مصنعنا. نجهّز طلبك خلال 7 إلى 10 أيام بعد اعتماد التصميم ودفع
            العربون، ونوصّله لكل المحافظات.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={requestQuote}
              className="btn-cta group"
            >
              اطلب عرض سعر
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

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm font-bold text-primary-light">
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
