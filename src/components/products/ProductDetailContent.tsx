
import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import ImageGallery from './detail/ImageGallery';
import ProductInfo from './detail/ProductInfo';
import ProductSpecifications from './detail/ProductSpecifications';
import OrderFacts from './detail/OrderFacts';
import ProductCardLink from './ProductCardLink';
import SectionHeader from '@/components/SectionHeader';
import RequestQuoteModal from '@/components/LazyRequestQuoteModal';
import MobileDock from '@/components/MobileDock';
import { WHATSAPP_URL } from '@/constants/company';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useProductQuote } from '@/hooks/useProductQuote';
import { getProductById, getProductImages, getProductSpecs } from '@/utils/productUtils';
import { PRODUCTS } from '@/constants/products';

// Claims already made elsewhere on the site; never add numbers the owner hasn't confirmed.
const TRUST_POINTS = ['طباعة شعارك داخل المصنع', 'مقاس وسماكة حسب طلبك', 'توصيل لكل المحافظات'] as const;

interface ProductDetailContentProps {
  productId: number;
}

const ProductDetailContent: React.FC<ProductDetailContentProps> = ({ productId }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  const {
    isModalOpen,
    selectedProduct,
    openQuoteModal,
    closeQuoteModal,
  } = useProductQuote();

  // Close the zoomed image with Escape.
  useEffect(() => {
    if (!zoomedImage) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoomedImage(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoomedImage]);

  const product = getProductById(PRODUCTS, productId);

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-primary mb-4">المنتج غير موجود</h2>
        <p className="text-muted-foreground">عذراً، لم نتمكن من العثور على المنتج المطلوب.</p>
      </div>
    );
  }

  const images = getProductImages(product);
  const related = PRODUCTS.filter((p) => p.id !== product.id);
  const specs = getProductSpecs(product);

  const handleZoom = (image: string) => {
    setZoomedImage(image);
  };

  const handleQuoteRequest = () => {
    openQuoteModal(product.name, product.image);
  };

  return (
    <ErrorBoundary>
      {/* DOM order is the phone order: name, photo, then facts and specs.
          On lg the gallery moves to the first (right, in RTL) column and spans both rows. */}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-start-2 lg:row-start-1">
          <ProductInfo
            title={product.name}
            description={product.description}
          />
        </div>

        <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 lg:self-start">
          <ImageGallery
            images={images}
            productName={product.name}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
            onZoom={handleZoom}
          />
        </div>

        <div className="space-y-10 lg:col-start-2">
          <OrderFacts minOrder={product.minOrder} />

          {specs.length > 0 && <ProductSpecifications specs={specs} />}

          <div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={handleQuoteRequest} className="btn-cta sm:flex-1">
                أطلب عرض سعر لهذا المنتج
              </button>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(`مرحبًا، أريد عرض سعر لـ ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline sm:flex-1"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                اسأل على واتساب
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary-light">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="tri-mark">{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-24 border-t border-border pt-16">
          <SectionHeader eyebrow="منتجات أخرى" title={<span id="related-heading">من نفس المصنع</span>} className="!mb-10" animate={false} />
          {/* Phones: one sideways swipe row (bleeds to the screen edge) instead of four stacked cards. */}
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id} className="w-64 shrink-0 snap-start sm:w-auto">
                <ProductCardLink product={p} surface="background" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} — صورة مكبرة`}
          onClick={() => setZoomedImage(null)}
        >
          <img
            src={zoomedImage}
            alt={`${product.name} — صورة مكبرة`}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* Mobile dock on this page requests a quote for THIS product instead of leaving the page. */}
      <MobileDock onQuote={handleQuoteRequest} />

      <RequestQuoteModal
        isOpen={isModalOpen}
        onClose={closeQuoteModal}
        productName={selectedProduct.name}
        productImage={selectedProduct.image}
      />
    </ErrorBoundary>
  );
};

export default ProductDetailContent;
