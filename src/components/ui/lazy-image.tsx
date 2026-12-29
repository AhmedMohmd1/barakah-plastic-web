import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from '@/i18n/useLocale';
import { cn } from '@/lib/utils';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackSrc?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  onLoad?: () => void;
  onError?: () => void;
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className,
  imgClassName,
  fallbackSrc,
  srcSet,
  sizes,
  width,
  height,
  onLoad,
  onError,
}) => {
  const { t } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);

  // The <img> is always in the markup (native lazy loading), so prerendered pages and
  // crawlers see it. An image that finished loading before React hydrated never fires
  // onLoad, so check once on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setIsLoaded(true);
  }, []);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setHasError(true);
    onError?.();
  };

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}

      {hasError && (
        <div className="absolute inset-0 bg-muted flex items-center justify-center">
          <span className="text-muted-foreground text-sm">{t('common.imageUnavailable')}</span>
        </div>
      )}

      {!hasError && (
        <img
          ref={imgRef}
          src={currentSrc}
          // Drop the srcset once we fall back, or the browser keeps picking the broken candidates.
          srcSet={currentSrc === src ? srcSet : undefined}
          sizes={currentSrc === src ? sizes : undefined}
          width={width}
          height={height}
          alt={alt}
          className={cn(
            'transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0',
            imgClassName
          )}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default LazyImage;
