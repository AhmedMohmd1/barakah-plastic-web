import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Calculator } from "lucide-react";
import RequestQuoteModal from "./LazyRequestQuoteModal";
import ErrorBoundary from "./ErrorBoundary";
import SectionHeader from "./SectionHeader";
import ProductCardLink from "./products/ProductCardLink";
import PageLinks from "./PageLinks";
import { CALCULATOR_ID, CALCULATOR_PATH } from "@/constants/pages";
import { useProductQuote } from "@/hooks/useProductQuote";
import { useLocale } from "@/i18n/useLocale";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { QUOTE_EVENT, requestQuote } from "@/utils/quote";

const Products = () => {
  const { t, products, pages, path } = useLocale();
  const ref = useScrollAnimation();
  const { isModalOpen, selectedProduct, openQuoteModal, closeQuoteModal } = useProductQuote();

  // The home page's one generic quote modal: Hero, the mobile dock and other sections
  // open it through requestQuote(). No product preselected, so it shows the product picker.
  useEffect(() => {
    const handler = () => openQuoteModal();
    window.addEventListener(QUOTE_EVENT, handler);
    return () => window.removeEventListener(QUOTE_EVENT, handler);
  }, [openQuoteModal]);

  return (
    <ErrorBoundary>
      <section id="products" className="section-padding bg-muted" ref={ref}>
        <div className="container-custom">
          <SectionHeader
            eyebrow={t("products.eyebrow")}
            title={t("products.title")}
            intro={t("products.intro")}
          />

          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.id} className="scroll-animate" style={{ transitionDelay: `${(index % 3) * 75}ms` }}>
                <ProductCardLink product={product} />
              </li>
            ))}

            {/* Sixth tile: completes the grid and catches visitors who need something custom. */}
            <li className="scroll-animate" style={{ transitionDelay: '150ms' }}>
              <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-2xl bg-primary p-8 text-white">
                <div>
                  <span className="eyebrow !text-white/75">{t("products.customEyebrow")}</span>
                  <h3 className="font-cairo text-2xl font-bold leading-snug">{t("products.customTitle")}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">
                    {t("products.customText")}
                  </p>
                </div>
                <button type="button" onClick={requestQuote} className="btn-cta mt-8 self-start">
                  {t("common.getQuote")}
                </button>
              </div>
            </li>
          </ul>

          {/* The only pointer to the calculator that phones show without opening the menu. */}
          <div className="scroll-animate mt-12 flex flex-col gap-5 rounded-2xl bg-background p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8">
            <div className="flex items-start gap-4">
              <Calculator className="mt-0.5 h-7 w-7 shrink-0 text-secondary" aria-hidden="true" />
              <div>
                <h3 className="font-cairo text-xl font-bold text-foreground">{t("products.calculatorTitle")}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{t("products.calculatorText")}</p>
              </div>
            </div>
            <Link to={`${path(CALCULATOR_PATH)}#${CALCULATOR_ID}`} className="btn-outline shrink-0">
              {t("nav.calculator")}
            </Link>
          </div>

          <div className="scroll-animate mt-16">
            <h3 className="font-cairo text-xl font-bold text-foreground">{t("products.byBusiness")}</h3>
            <PageLinks pages={pages.filter((page) => page.kind === "use")} className="mt-4 lg:grid lg:grid-cols-3 lg:gap-x-6" />
          </div>
        </div>

        <RequestQuoteModal isOpen={isModalOpen} onClose={closeQuoteModal} product={selectedProduct} />
      </section>
    </ErrorBoundary>
  );
};

export default Products;
