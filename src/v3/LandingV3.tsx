import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import RequestQuoteModal from '@/components/LazyRequestQuoteModal';
import Contact from '@/components/Contact';
import { PRODUCTS } from '@/constants/products';
import { cn } from '@/lib/utils';
import logoInv from '@/assets/logo-inv.png';
import { ctaClass, Factory, Faq, Hero, HowToOrder, Products, Who } from './Sections';
import { ADDRESS, CTA, EMAIL, NAV, PHONE, TEL_HREF, WA_HREF } from './content';

type Quote = { open: boolean; name?: string; image?: string; n: number };

const Header = ({ onQuote }: { onQuote: () => void }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-white/95 backdrop-blur-md">
      <div className="container-custom flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#hero" className="shrink-0" aria-label="البركة بلاست — أعلى الصفحة">
          <img src="/logo.png" alt="البركة بلاست" className="h-10 md:h-12" />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="أقسام الصفحة">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-semibold text-primary-light transition-colors hover:text-secondary-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onQuote} className={cn(ctaClass, 'hidden px-5 py-2.5 text-sm sm:inline-flex')}>
            {CTA}
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-primary hover:bg-primary/5 lg:hidden"
            aria-expanded={open}
            aria-controls="v3-menu"
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="v3-menu" hidden={!open} className="border-t border-primary/10 bg-white lg:hidden" aria-label="أقسام الصفحة">
        <div className="container-custom flex flex-col py-3">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-primary/5">
              {n.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-primary-dark text-white">
    <div className="container-custom grid gap-10 py-14 md:grid-cols-3">
      <div>
        <img src={logoInv} alt="البركة بلاست" width={160} loading="lazy" className="mb-4" />
        <p className="text-sm leading-relaxed text-white/65">
          مصنع شنط وأكياس بلاستيك وسوفت وقماش وسلوفان وزيبلوك، بالجملة وبطباعة الشعار، منذ سنة 2011.
        </p>
      </div>
      <nav aria-label="المنتجات">
        <h3 className="mb-4 font-cairo font-bold">المنتجات</h3>
        <ul className="space-y-2 text-sm text-white/70">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <Link to={`/products/${p.id}`} className="hover:text-white">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h3 className="mb-4 font-cairo font-bold">تواصل</h3>
        <ul className="space-y-2 text-sm text-white/70">
          <li>
            <a href={TEL_HREF} dir="ltr" className="hover:text-white">
              {PHONE}
            </a>
          </li>
          <li>
            <a href={WA_HREF} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              واتساب
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className="hover:text-white">
              {EMAIL}
            </a>
          </li>
          <li>{ADDRESS}</li>
        </ul>
      </div>
    </div>
    <p className="border-t border-white/10 py-5 text-center text-xs text-white/50">
      © {new Date().getFullYear()} البركة بلاست · جميع الحقوق محفوظة
    </p>
  </footer>
);

// Phones only: the quote action plus the two direct channels, always one thumb away.
const MobileBar = ({ onQuote }: { onQuote: () => void }) => (
  <div
    className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-primary/10 bg-white/95 p-3 backdrop-blur-md md:hidden"
    style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
  >
    <button type="button" onClick={onQuote} className={cn(ctaClass, 'flex-1 py-3')}>
      {CTA}
    </button>
    <a href={WA_HREF} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className="flex w-12 items-center justify-center rounded-xl bg-[#25D366] text-white">
      <MessageCircle size={22} aria-hidden="true" />
    </a>
    <a href={TEL_HREF} aria-label="اتصل بنا" className="flex w-12 items-center justify-center rounded-xl border border-primary/15 text-primary">
      <Phone size={22} aria-hidden="true" />
    </a>
  </div>
);

const LandingV3 = () => {
  const [quote, setQuote] = useState<Quote>({ open: false, n: 0 });
  // each open mounts a fresh modal, so a product chosen earlier never leaks into a generic request
  const openQuote = useCallback((name?: string, image?: string) => setQuote((q) => ({ open: true, name, image, n: q.n + 1 })), []);
  const openGeneric = useCallback(() => openQuote(), [openQuote]);

  useEffect(() => {
    const prev = document.title;
    document.title = 'البركة بلاست — شنط وأكياس بالجملة بطباعة اسم محلك';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background pb-20 font-tajawal md:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        تخطَّ إلى المحتوى
      </a>
      <Header onQuote={openGeneric} />
      <main id="main">
        <Hero onQuote={openGeneric} />
        <Products onQuote={openQuote} />
        <Factory />
        <Who />
        <HowToOrder />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar onQuote={openGeneric} />
      <RequestQuoteModal
        key={quote.n}
        isOpen={quote.open}
        onClose={() => setQuote((q) => ({ ...q, open: false }))}
        productName={quote.name}
        productImage={quote.image}
      />
    </div>
  );
};

export default LandingV3;
