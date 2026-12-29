import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Package, FileText, Phone, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSectionNav } from '@/hooks/useSectionNav';
import { COMPANY_PHONE_TEL, WHATSAPP_URL } from '@/constants/company';
import { requestQuote } from '@/utils/quote';
import { useLocale } from '@/i18n/useLocale';

interface MobileDockProps {
  /** Page-specific quote action (e.g. the product page quotes its own product).
   *  Without it, the dock opens the generic quote modal on the home page. */
  onQuote?: () => void;
}

type DockItem =
  | { key: string; label: string; icon: typeof Home; onClick: () => void; href?: undefined; external?: undefined }
  | { key: string; label: string; icon: typeof Home; href: string; external?: boolean; onClick?: undefined };

/**
 * Mobile-only bottom dock for one-thumb navigation.
 * Visible under md breakpoint. Central "Request Quote" action is elevated.
 */
const MobileDock: React.FC<MobileDockProps> = ({ onQuote }) => {
  const { t, path } = useLocale();
  const navigate = useNavigate();
  const { goToSection, isHome } = useSectionNav();

  const openQuote = () => {
    if (onQuote) {
      onQuote();
      return;
    }
    // The generic quote modal lives in the Products section on the home page.
    if (!isHome) {
      navigate(path('/'));
      setTimeout(() => requestQuote(), 150);
    } else {
      requestQuote();
    }
  };

  const items: DockItem[] = [
    { key: 'home', label: t('nav.home'), icon: Home, onClick: () => goToSection('top') },
    { key: 'products', label: t('nav.products'), icon: Package, onClick: () => goToSection('products') },
    { key: 'whatsapp', label: t('nav.whatsapp'), icon: MessageCircle, href: WHATSAPP_URL, external: true },
    { key: 'call', label: t('dock.call'), icon: Phone, href: COMPANY_PHONE_TEL },
  ];

  const itemClass =
    "flex-1 min-h-11 flex flex-col items-center justify-center gap-1 text-primary/80 hover:text-primary active:scale-95 transition-all motion-reduce:transition-none motion-reduce:active:scale-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg";

  const renderItem = (item: DockItem) => {
    const Icon = item.icon;
    const content = (
      <>
        <Icon className="w-5 h-5" aria-hidden="true" />
        <span className="text-xs font-bold">{item.label}</span>
      </>
    );
    return item.href ? (
      <a
        key={item.key}
        href={item.href}
        className={itemClass}
        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    ) : (
      <button key={item.key} type="button" onClick={item.onClick} className={itemClass}>
        {content}
      </button>
    );
  };

  return (
    <nav
      role="navigation"
      aria-label={t('dock.label')}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-[0_-4px_20px_-8px_rgba(15,27,61,0.15)] print:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="relative flex items-stretch justify-around h-16 px-2 font-tajawal">
        {/* First two items */}
        {items.slice(0, 2).map(renderItem)}

        {/* Elevated central quote action */}
        <div className="flex-1 flex items-start justify-center">
          <button
            type="button"
            onClick={openQuote}
            aria-label={t('common.getQuote')}
            className={cn(
              "-mt-6 w-14 h-14 rounded-full bg-cta text-primary hover:bg-cta-hover",
              "shadow-lg shadow-primary/20 border-4 border-white",
              "flex flex-col items-center justify-center gap-0.5",
              "active:scale-95 hover:shadow-xl transition-all motion-reduce:transition-none motion-reduce:active:scale-100",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            )}
          >
            <FileText className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Last two items */}
        {items.slice(2).map(renderItem)}
      </div>
      {/* Label under elevated CTA */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-1 pointer-events-none">
        <span className="text-xs font-bold text-primary" aria-hidden="true" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>{t('dock.quote')}</span>
      </div>
    </nav>
  );
};

export default MobileDock;
