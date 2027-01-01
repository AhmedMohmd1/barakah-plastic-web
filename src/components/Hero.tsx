import React from "react";
import { FOUNDED_YEAR } from "@/constants/company";
import { minimumsIn } from "@/content/minimums";
import { requestQuote } from "@/utils/quote";
import ForwardArrow from "@/components/ForwardArrow";
import HeroProductSlider from "@/components/HeroProductSlider";
import { useLocale } from "@/i18n/useLocale";

const Hero = () => {
  const { t, lang } = useLocale();
  const proof = [t("hero.proofSince", { year: FOUNDED_YEAR }), t("hero.proofMinimum", { minimum: minimumsIn(lang).min("printed-plastic-bags") }), t("hero.proofLeadTime")];
  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="bg-background pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="mount-fade-in-up">
          {/* The eyebrow is part of the H1 so the heading carries the search phrase; it keeps its small style. */}
          <h1 className="display text-primary text-balance mb-6">
            <span className="eyebrow flex w-fit font-tajawal">{t("hero.eyebrow")}</span>{" "}
            {t("hero.titleLine1")}
            <br />
            <span className="relative inline-block">
              {t("hero.titleLine2")}
              <span
                className="ink-line absolute -bottom-1 inset-x-0 h-1.5 rounded-full bg-cta"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-9 leading-relaxed">
            {t("hero.intro")}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={requestQuote}
              className="btn-cta group"
            >
              {t("common.getQuote")}
              <ForwardArrow className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollToProducts}
              className="btn-outline"
            >
              {t("common.browseProducts")}
            </button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm font-bold text-primary-light">
            {proof.map((item) => (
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
