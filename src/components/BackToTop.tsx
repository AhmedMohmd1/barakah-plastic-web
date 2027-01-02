import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/i18n/useLocale';

/** Returns to the top of the page. Appears once the reader is more than a screen down;
 *  sits above the WhatsApp button on desktop and above the dock on a phone. */
const BackToTop = () => {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const goUp = (e: React.MouseEvent) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    // Pressed from the keyboard (detail 0): the button is about to hide, so carry on from the header.
    if (e.detail === 0) document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={goUp}
      aria-label={t('footer.backToTop')}
      title={t('footer.backToTop')}
      className={cn(
        'fixed end-2 bottom-[calc(5rem+env(safe-area-inset-bottom))] md:end-7 md:bottom-[5.75rem] z-30 flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full border border-border bg-white text-primary shadow-lg transition-[opacity,visibility,background-color] duration-200 hover:bg-muted motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 print:hidden',
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
