
import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageGallery from './detail/ImageGallery';
import ProductInfo from './detail/ProductInfo';
import ProductSpecifications from './detail/ProductSpecifications';
import RequestQuoteModal from '@/components/RequestQuoteModal';
import MobileDock from '@/components/MobileDock';
import { WHATSAPP_URL } from '@/constants/company';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useProductQuote } from '@/hooks/useProductQuote';
import { getProductById, getProductImages, getProductSpecs } from '@/utils/productUtils';
import { PRODUCTS } from '@/constants/products';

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

  // Reset the gallery when moving between products.
  useEffect(() => {
    setSelectedImage(0);
    setZoomedImage(null);
  }, [productId]);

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
  const specs = getProductSpecs(product);

  const handleZoom = (image: string) => {
    setZoomedImage(image);
  };

  const handleQuoteRequest = () => {
    openQuoteModal(product.name, product.image);
  };

  return (
    <ErrorBoundary>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-4">
          <ImageGallery
            images={images}
            productName={product.name}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
            onZoom={handleZoom}
          />
        </div>

        <div className="space-y-6">
          <ProductInfo
            title={product.name}
            description={product.description}
          />

          {specs.length > 0 && <ProductSpecifications specs={specs} />}

          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full bg-secondary hover:bg-secondary-dark text-secondary-foreground rounded-xl text-base font-bold"
              onClick={handleQuoteRequest}
            >
              اطلب عرض سعر لهذا المنتج
            </Button>
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(`مرحبًا، أريد عرض سعر لـ ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border font-semibold text-secondary-ink hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              اسأل عن هذا المنتج على واتساب
            </a>
          </div>
        </div>
      </div>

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
