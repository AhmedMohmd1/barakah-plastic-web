import React from "react";
import { ArrowLeft } from "lucide-react";
import { FOUNDED_YEAR } from "@/constants/company";
import { requestQuote } from "@/utils/quote";

// Keep in sync with the hero preload in index.html (same srcset and sizes).
const HERO_SRC = "/images/hero-800.webp";
const HERO_SRCSET = "/images/hero-480.webp 480w, /images/hero-800.webp 800w";
const HERO_SIZES = "(min-width: 1024px) 45vw, 100vw";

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
          <span className="eyebrow">مصنع أكياس وطباعة · قليوب</span>

          <h1 className="font-cairo font-extrabold text-primary leading-[1.25] text-balance text-4xl md:text-5xl lg:text-[2.5rem] xl:text-[3.15rem] mb-6">
            كل كيس يخرج من محلك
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
            نصنع ونطبع الشُنط البلاستيك والقماش والسوفت بشعارك بالجملة، مباشرة من
            مصنعنا. ابدأ من 50 كيلو فقط، واستلم طلبك في أي محافظة خلال 7 إلى 10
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

        <figure className="relative">
          {/* Print crop marks: a quiet nod to the printing side of the factory. */}
          <span
            className="absolute -top-3 -right-3 h-8 w-8 border-t-2 border-r-2 border-cta"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-3 -left-3 h-8 w-8 border-b-2 border-l-2 border-cta"
            aria-hidden="true"
          />
          <img
            src={HERO_SRC}
            srcSet={HERO_SRCSET}
            sizes={HERO_SIZES}
            width={800}
            height={533}
            alt="خطوط إنتاج الأكياس داخل مصنع البركة بلاست في قليوب"
            className="aspect-[4/3] w-full rounded-2xl object-cover bg-muted"
            loading="eager"
            decoding="async"
            {...{ fetchpriority: "high" }}
          />
          <figcaption className="absolute bottom-4 right-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            داخل مصنعنا في قليوب
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
