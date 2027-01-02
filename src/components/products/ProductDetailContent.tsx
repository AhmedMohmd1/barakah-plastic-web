
import React, { useState, useCallback } from 'react';
import { MessageCircle } from 'lucide-react';
import ImageGallery from './detail/ImageGallery';
import ProductInfo from './detail/ProductInfo';
import ProductSpecifications from './detail/ProductSpecifications';
import ImageLightbox from './detail/ImageLightbox';
import OrderFacts from './detail/OrderFacts';
import ProductCardLink from './ProductCardLink';
import ContentSections from '@/components/content/ContentSections';
import SectionHeader from '@/components/SectionHeader';
import RequestQuoteModal from '@/components/LazyRequestQuoteModal';
import MobileDock from '@/components/MobileDock';
import { WHATSAPP_URL } from '@/constants/company';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useProductQuote } from '@/hooks/useProductQuote';
import type { Content } from '@/content/types';
import { useLocale } from '@/i18n/useLocale';
import { getProductById, getProductImages, getProductSpecs } from '@/utils/productUtils';

interface ProductDetailContentProps {
  productId: number;
  /** The long section under the specs; a product added in Order Hub has none. */
  content?: Content;
}

const ProductDetailContent: React.FC<ProductDetailContentProps> = ({ productId, content }) => {
  const { t, products, imageAlts } = useLocale();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  const {
    isModalOpen,
    selectedProduct,
    openQuoteModal,
    closeQuoteModal,
  } = useProductQuote();

  const closeZoom = useCallback(() => setZoomedImage(null), []);

  const product = getProductById(products, productId);

  // ProductDetails shows the not-found page before rendering this, so this is only a guard.
  if (!product) return null;

  const images = getProductImages(product);
  const related = products.filter((p) => p.id !== product.id);
  const specs = getProductSpecs(product);
  // Claims already made elsewhere on the site; never add numbers the owner hasn't confirmed.
  const trustPoints = t('product.trust', { returnObjects: true });

  const handleZoom = (image: string) => {
    setZoomedImage(image);
  };

  const handleQuoteRequest = () => {
    openQuoteModal(product);
  };

  return (
    <ErrorBoundary>
      {/* DOM order is the phone order: name, photo, then facts and specs.
          On lg the gallery moves to the first column (right in Arabic, left in English) and spans both rows.
          grid-cols-1 keeps the phone column at the screen width; without it a long row of thumbnails widens the page. */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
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
                {t('product.quoteThis')}
              </button>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(t('product.whatsappText', { name: product.name }))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline sm:flex-1"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t('common.askOnWhatsapp')}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-primary-light">
              {trustPoints.map((point, i) => (
                <li key={i} className="tri-mark">{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {content && (
        <div className="mt-20 border-t border-border pt-16">
          <ContentSections content={content} />
        </div>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-24 border-t border-border pt-16">
          <SectionHeader eyebrow={t('product.relatedEyebrow')} title={<span id="related-heading">{t('product.relatedTitle')}</span>} className="!mb-10" animate={false} />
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
        <ImageLightbox src={zoomedImage} alt={imageAlts[zoomedImage] ?? t('gallery.enlarged', { name: product.name })} onClose={closeZoom} />
      )}

      {/* Mobile dock on this page requests a quote for THIS product instead of leaving the page. */}
      <MobileDock onQuote={handleQuoteRequest} />

      <RequestQuoteModal
        isOpen={isModalOpen}
        onClose={closeQuoteModal}
        product={selectedProduct}
      />
    </ErrorBoundary>
  );
};

export default ProductDetailContent;
