import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import RequestQuoteModal from "./LazyRequestQuoteModal";
import ErrorBoundary from "./ErrorBoundary";
import SectionHeader from "./SectionHeader";
import LazyImage from "@/components/ui/lazy-image";
import { useProductQuote } from "@/hooks/useProductQuote";
import { PRODUCTS, PRODUCT_IMAGE_FALLBACK } from "@/constants/products";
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
            title="خمس فئات من الأكياس، من مصنع واحد"
            intro="اختر الفئة لتعرف مواصفاتها، أو اطلب تسعيرة مباشرة بالكمية والمقاس الذي تحتاجه."
          />

          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <li key={product.id} className="scroll-animate" style={{ transitionDelay: `${(index % 3) * 75}ms` }}>
                <Link
                  to={`/products/${product.id}`}
                  className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-muted"
                >
                  <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3]">
                    <LazyImage
                      src={product.image}
                      alt={product.name}
                      fallbackSrc={PRODUCT_IMAGE_FALLBACK}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <h3 className="mt-5 font-cairo text-xl font-bold text-foreground">{product.name}</h3>
                  <p className="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">{product.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-secondary-ink">
                    المواصفات والتفاصيل
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}

            {/* Sixth tile: completes the grid and catches visitors who need something custom. */}
            <li className="scroll-animate" style={{ transitionDelay: '150ms' }}>
              <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-2xl bg-primary p-8 text-white">
                <div>
                  <span className="eyebrow !text-white/75">طلب خاص</span>
                  <h3 className="font-cairo text-2xl font-bold leading-snug">مقاس أو خامة مختلفة؟</h3>
                  <p className="mt-3 leading-relaxed text-white/75">
                    نصنع المقاس والسماكة واللون حسب طلبك. قل لنا ما تحتاجه ونرد عليك بعرض سعر.
                  </p>
                </div>
                <button type="button" onClick={requestQuote} className="btn-cta mt-8 self-start">
                  اطلب تسعيرة
                </button>
              </div>
            </li>
          </ul>
        </div>

        <RequestQuoteModal isOpen={isModalOpen} onClose={closeQuoteModal} productName={selectedProduct.name} productImage={selectedProduct.image} />
      </section>
    </ErrorBoundary>
  );
};

export default Products;
