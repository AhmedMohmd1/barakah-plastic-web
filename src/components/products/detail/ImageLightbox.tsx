import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLocale } from '@/i18n/useLocale';

interface ImageLightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

/**
 * Full-screen photo viewer. Deliberately not Radix Dialog, so product pages don't load it
 * up front; it still behaves like a modal: focus moves to the close button and returns to
 * the opener, Tab stays inside, Escape or a tap anywhere closes it, and the page can't scroll.
 */
const ImageLightbox: React.FC<ImageLightboxProps> = ({ src, alt, onClose }) => {
  const { t } = useLocale();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // The close button is the only control, so Tab stays on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/90 p-4 cursor-zoom-out"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t('gallery.close')}
        className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-lg hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      <img src={src} alt={alt} className="max-h-full max-w-full rounded-lg object-contain" />
    </div>
  );
};

export default ImageLightbox;
