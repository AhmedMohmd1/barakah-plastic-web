
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import HowItWorks from '@/components/HowItWorks';
import FactoryProof from '@/components/FactoryProof';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import BackToTop from '@/components/BackToTop';
import MobileDock from '@/components/MobileDock';
import { useScrollToSectionOnArrival } from '@/hooks/useSectionNav';
import { useLocale } from '@/i18n/useLocale';
import { faqJsonLd, homeJsonLd, languageAlternates, pageUrl } from '@/utils/seo';

const Index = () => {
  const { t, ...locale } = useLocale();
  const { homeTitle, homeDescription } = locale.company;
  const url = pageUrl(locale, '/');
  useScrollToSectionOnArrival();

  return (
    <div className="min-h-screen font-tajawal bg-background">
      {/* Set explicitly so in-app navigation back from a product page resets the head tags. */}
      <Helmet>
        <title>{homeTitle}</title>
        <meta name="description" content={homeDescription} />
        <link rel="canonical" href={url} />
        {languageAlternates('/').map((l) => (
          <link key={l.lang} rel="alternate" hrefLang={l.lang} href={l.href} />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={homeTitle} />
        <meta property="og:description" content={homeDescription} />
        <meta name="twitter:title" content={homeTitle} />
        <meta name="twitter:description" content={homeDescription} />
        <script type="application/ld+json">{JSON.stringify(homeJsonLd(locale))}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd(locale.faqs))}</script>
      </Helmet>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
      >
        {t('common.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Products />
        <FactoryProof />
        <HowItWorks />
        {/* TODO: add a client-logos strip here once the owner sends real logos (never placeholders). */}
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingButtons />
      <MobileDock />
    </div>
  );
};

export default Index;
