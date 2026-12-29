import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_PHONE_TEL, WHATSAPP_URL } from '@/constants/company';
import { cn } from '@/lib/utils';
import RequestQuoteModal from './LazyRequestQuoteModal';
import LanguageSwitch from './LanguageSwitch';
import { useLocale } from '@/i18n/useLocale';
import { useThrottle } from '@/hooks/useDebounce';
import { useSectionNav } from '@/hooks/useSectionNav';

const NAV_ITEMS = [
  { label: 'nav.products', id: 'products' },
  { label: 'nav.factory', id: 'factory' },
  { label: 'nav.howToOrder', id: 'how-it-works' },
  { label: 'nav.faq', id: 'faq' },
  { label: 'nav.contact', id: 'contact' },
] as const;

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const Navbar = () => {
  const { t, path } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const { goToSection, sectionHref } = useSectionNav();

  // Plain anchors work on the home page; elsewhere route home first, then scroll.
  const onNavClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setIsOpen(false);
    goToSection(id);
  };

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);
  const throttledHandleScroll = useThrottle(handleScroll, 16);

  useEffect(() => {
    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    return () => window.removeEventListener('scroll', throttledHandleScroll);
  }, [throttledHandleScroll]);

  const closeMenu = useCallback(() => setIsOpen(false), []);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const openQuoteModal = () => setShowQuoteModal(true);

  // While the drawer is open: lock body scroll, close on Esc (returning focus to
  // the trigger), and move focus into the panel. Restore everything on close.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    // Move focus to the first link inside the drawer for keyboard/screen-reader users.
    const firstLink = panelRef.current?.querySelector<HTMLElement>('a, button');
    firstLink?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return <>
    <header className={cn(
      "sticky top-0 z-50 bg-white border-b transition-shadow duration-300",
      scrolled ? "border-border shadow-sm" : "border-transparent"
    )}>
      <div className="container-custom">
        <div className="flex h-[4.5rem] md:h-20 items-center justify-between">
          <div className="flex items-center gap-6 md:gap-12">
            <a href={path('/')} onClick={onNavClick('top')} className={cn("flex min-h-11 items-center rounded-lg shrink-0", focusRing)}>
              {/* 320px copy of logo.png (keep logo.png for structured data and icons). */}
              <img src="/logo-320.webp" alt={t('common.homeLogoAlt')} width={320} height={138} className="h-10 w-auto md:h-12" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={sectionHref(item.id)}
                  onClick={onNavClick(item.id)}
                  className={cn("group inline-flex min-h-11 items-center font-bold text-[0.95rem] text-primary hover:text-secondary-ink transition-colors rounded", focusRing)}
                >
                  {/* Underline grows from the reading start (right in Arabic, left in English) on hover/focus. */}
                  <span className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-secondary rtl:after:origin-right ltr:after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:after:transition-none">
                    {t(item.label)}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitch
              className={cn("hidden lg:inline-flex min-h-11 items-center px-3 font-bold text-[0.95rem] text-primary hover:text-secondary-ink transition-colors rounded", focusRing)}
            />
            {/* From md the quote action is always in the header (the mobile dock covers phones). */}
            <button type="button" onClick={openQuoteModal} className="btn-cta btn-sm hidden md:inline-flex lg:min-h-11 lg:px-6 lg:text-base">
              {t('common.getQuote')}
            </button>

            {/* Mobile menu button */}
            <button
              ref={menuButtonRef}
              type="button"
              className={cn("lg:hidden text-primary p-2.5 rounded-lg hover:bg-primary/5 transition-colors", focusRing)}
              onClick={toggleMenu}
              aria-label={isOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop — dismiss by tapping outside the panel */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-[4.5rem] md:top-20 bg-primary/40 backdrop-blur-[1px] transition-opacity duration-300 z-40",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        aria-hidden="true"
        onClick={closeMenu}
      />

      {/* Mobile Navigation */}
      <div
        id="mobile-nav-panel"
        ref={panelRef}
        className={cn(
          "lg:hidden absolute w-full bg-card shadow-lg transition-all duration-300 ease-in-out z-50 border-t border-border/50",
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden pointer-events-none"
        )}
      >
        <div className="container-custom py-4 flex flex-col space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={sectionHref(item.id)}
              className={cn("-mx-3 px-3 py-3 text-lg font-bold text-primary rounded-xl hover:bg-primary/5 transition-colors", focusRing)}
              onClick={onNavClick(item.id)}
            >
              {t(item.label)}
            </a>
          ))}
          <LanguageSwitch
            onSwitch={closeMenu}
            className={cn("-mx-3 px-3 py-3 text-lg font-bold text-primary rounded-xl hover:bg-primary/5 transition-colors", focusRing)}
          />
          <div className="pt-3">
            <button type="button" onClick={() => { openQuoteModal(); closeMenu(); }} className="btn-cta w-full">
              {t('common.getQuote')}
            </button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline px-4">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t('nav.whatsapp')}
              </a>
              <a href={COMPANY_PHONE_TEL} className="btn-outline px-4">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {t('nav.callUs')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <RequestQuoteModal isOpen={showQuoteModal} onClose={() => setShowQuoteModal(false)} />
  </>;
};
export default Navbar;
