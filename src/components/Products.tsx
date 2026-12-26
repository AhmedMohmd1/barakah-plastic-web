import React, { useEffect } from "react";
import RequestQuoteModal from "./LazyRequestQuoteModal";
import ErrorBoundary from "./ErrorBoundary";
import SectionHeader from "./SectionHeader";
import ProductCardLink from "./products/ProductCardLink";
import PageLinks from "./PageLinks";
import { useProductQuote } from "@/hooks/useProductQuote";
import { PRODUCTS } from "@/constants/products";
import { USE_PAGES } from "@/constants/pages";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { QUOTE_EVENT, requestQuote } from "@/utils/quote";

const Products = () => {
  const ref = useScrollAnimation();
  const { isModalOpen, selectedProduct, openQuoteModal, closeQuoteModal } = useProductQuote();

  // The home page's one generic quote modal: Hero, the mobile dock and other sections
  // open it through requestQuote(). No product preselected, so it shows the product picker.
  useEffect(() => {
    const handler = () => openQuoteModal('', '');
    window.addEventListener(QUOTE_EVENT, handler);
    return () => window.removeEventListener(QUOTE_EVENT, handler);
  }, [openQuoteModal]);

  return (
    <ErrorBoundary>
      <section id="products" className="section-padding bg-muted" ref={ref}>
        <div className="container-custom">
          <SectionHeader
            eyebrow="المنتجات"
            title="كل الشنط والأكياس التي يحتاجها محلك، من مصنع واحد"
            intro="بلاستيك، سوفت، قماش، سلوفان وزيبلوك بالجملة. اختر النوع لترى المواصفات، أو اطلب سعرًا بالكمية والمقاس الذي يناسبك."
          />

          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <li key={product.id} className="scroll-animate" style={{ transitionDelay: `${(index % 3) * 75}ms` }}>
                <ProductCardLink product={product} />
              </li>
            ))}

            {/* Sixth tile: completes the grid and catches visitors who need something custom. */}
            <li className="scroll-animate" style={{ transitionDelay: '150ms' }}>
              <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-2xl bg-primary p-8 text-white">
                <div>
                  <span className="eyebrow !text-white/75">طلب خاص</span>
                  <h3 className="font-cairo text-2xl font-bold leading-snug">عندك مقاس أو فكرة خاصة؟</h3>
                  <p className="mt-3 leading-relaxed text-white/75">
                    نصنع الكيس بالمقاس والسماكة واللون الذي تختاره، ونساعدك في تجهيز التصميم. أرسل لنا فكرتك ونرد عليك بعرض سعر.
                  </p>
                </div>
                <button type="button" onClick={requestQuote} className="btn-cta mt-8 self-start">
                  اطلب عرض سعر
                </button>
              </div>
            </li>
          </ul>

          <div className="scroll-animate mt-16">
            <h3 className="font-cairo text-xl font-bold text-foreground">اختر حسب نشاطك</h3>
            <PageLinks pages={USE_PAGES} className="mt-4 lg:grid lg:grid-cols-3 lg:gap-x-6" />
          </div>
        </div>

        <RequestQuoteModal isOpen={isModalOpen} onClose={closeQuoteModal} productName={selectedProduct.name} productImage={selectedProduct.image} />
      </section>
    </ErrorBoundary>
  );
};

export default Products;
