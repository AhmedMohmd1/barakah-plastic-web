
import React from 'react';
import { ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UNCROPPED_IMAGES } from '@/constants/products';
import { useLocale } from '@/i18n/useLocale';
import { thumbPath } from '@/utils/productUtils';

interface ImageGalleryProps {
  images: readonly string[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
  onZoom: (image: string) => void;
  productName?: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  selectedImage,
  onImageSelect,
  onZoom,
  productName = 'المنتج',
}) => {
  const { imageAlts } = useLocale();
  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    console.log('Image failed to load:', event.currentTarget.src);
    event.currentTarget.src = '/placeholder.svg';
  };

  const goToPrevious = () => {
    onImageSelect(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
  };

  const goToNext = () => {
    onImageSelect(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
  };

  return (
    <div className="relative group">
      {/* Main Image */}
      {/* Shorter frame on phones so the name and order facts stay close; contain keeps the whole poster visible. */}
      <div className="relative overflow-hidden rounded-2xl bg-muted aspect-[4/3] lg:aspect-square">
        <img
          src={images[selectedImage]}
          alt={imageAlts[images[selectedImage]] ?? `${productName}: صورة ${selectedImage + 1}`}
          // The main photo is the page's largest element (LCP): fetch it first.
          {...{ fetchpriority: 'high' }}
          width={1024}
          height={1024}
          className={`w-full h-full object-contain transition-transform duration-300 ${
            UNCROPPED_IMAGES.has(images[selectedImage]) ? '' : 'lg:object-cover'
          }`}
          onError={handleImageError}
        />
        
        {/* Navigation Arrows - Show only if multiple images */}
        {images.length > 1 && (
          <>
            {/* RTL: "previous" sits on the right and "next" on the left, each pointing its way.
                Hover-reveal only on large screens with a mouse; touch screens always see them. */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-foreground hover:bg-white lg:opacity-0 lg:group-hover:opacity-100 [@media(hover:none)]:opacity-100 focus-visible:opacity-100 transition-opacity"
              onClick={goToPrevious}
              aria-label="الصورة السابقة"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-foreground hover:bg-white lg:opacity-0 lg:group-hover:opacity-100 [@media(hover:none)]:opacity-100 focus-visible:opacity-100 transition-opacity"
              onClick={goToNext}
              aria-label="الصورة التالية"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </>
        )}
        
        {/* Zoom Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onZoom(images[selectedImage])}
          className="absolute bottom-4 right-4 rounded-full bg-white/80 hover:bg-white text-foreground"
          aria-label="تكبير الصورة"
        >
          <ZoomIn className="w-5 h-5" />
        </Button>
      </div>

      {/* Thumbnail Gallery - Show only if multiple images */}
      {images.length > 1 && (
        <div className="mt-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => onImageSelect(index)}
                aria-label={`عرض الصورة ${index + 1}`}
                aria-current={selectedImage === index}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === index
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'border-border hover:border-primary/40'
                }`}
              >
                <img
                  src={thumbPath(img)}
                  alt={imageAlts[img] ?? `${productName}: صورة ${index + 1}`}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  // A missing thumbnail falls back to the full photo before the placeholder.
                  onError={(event) => {
                    if (event.currentTarget.src.includes('/images/thumbs/')) event.currentTarget.src = img;
                    else handleImageError(event);
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
