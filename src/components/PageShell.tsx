import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import BackToTop from '@/components/BackToTop';
import MobileDock from '@/components/MobileDock';
import { MessageCircle } from 'lucide-react';
import RequestQuoteModal from '@/components/LazyRequestQuoteModal';
import { WHATSAPP_URL } from '@/constants/company';
import { useLocale } from '@/i18n/useLocale';

/** Shared chrome for pages other than the landing page: header, footer, contact shortcuts. */
export const PageShell = ({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) => {
  const { t } = useLocale();
  return (
  <div className="min-h-screen font-tajawal bg-background">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
    >
      {t('common.skipToContent')}
    </a>
    <Navbar />
    <main id="main-content" className="container-custom pt-6 pb-16 md:pt-8 md:pb-24">
      {children}
    </main>
    <Footer />
    <BackToTop />
    <FloatingButtons />
    {dock && <MobileDock />}
  </div>
  );
};

/** A page that doesn't exist: never a dead end, and kept out of search results (noindex).
 *  It mounts its own quote modal: `requestQuote()` only reaches the one in Products, which
 *  isn't on this page. */
export const NotFoundState = ({ title, text }: { title: string; text: string }) => {
  const { t, company, path } = useLocale();
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <PageShell>
      <Helmet>
        <title>{`${title} | ${company.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="max-w-2xl py-16 md:py-24">
        <span className="eyebrow">{t('notFound.eyebrow')}</span>
        <h1 className="heading-2 text-primary mb-4">{title}</h1>
        <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{text}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={() => setQuoteOpen(true)} className="btn-cta">
            {t('common.getQuote')}
          </button>
          <Link to={path('/#products')} className="btn-outline">
            {t('common.browseProducts')}
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t('common.whatsappUs')}
          </a>
        </div>
      </div>
      <RequestQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </PageShell>
  );
};
