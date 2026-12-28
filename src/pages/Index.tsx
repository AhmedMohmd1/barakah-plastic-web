
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import HowItWorks from '@/components/HowItWorks';
import FactoryProof from '@/components/FactoryProof';
import Faq from '@/components/Faq';
import { faqJsonLd } from '@/components/faqData';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import MobileDock from '@/components/MobileDock';
import { useScrollToSectionOnArrival } from '@/hooks/useSectionNav';
import { SITE_URL } from '@/constants/company';
import { HOME_DESCRIPTION, HOME_TITLE, homeJsonLd, languageAlternates } from '@/utils/seo';

const Index = () => {
  useScrollToSectionOnArrival();

  return (
    <div className="min-h-screen font-tajawal bg-background">
      {/* Set explicitly so in-app navigation back from a product page resets the head tags. */}
      <Helmet>
        <title>{HOME_TITLE}</title>
        <meta name="description" content={HOME_DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        {languageAlternates.map((l) => (
          <link key={l.lang} rel="alternate" hrefLang={l.lang} href={l.href} />
        ))}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={HOME_TITLE} />
        <meta property="og:description" content={HOME_DESCRIPTION} />
        <meta name="twitter:title" content={HOME_TITLE} />
        <meta name="twitter:description" content={HOME_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(homeJsonLd())}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd())}</script>
      </Helmet>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
      >
        تخطَّ إلى المحتوى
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
      <FloatingButtons />
      <MobileDock />
    </div>
  );
};

export default Index;
