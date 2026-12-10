
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import About from '@/components/About';
import FactoryProof from '@/components/FactoryProof';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import MobileDock from '@/components/MobileDock';
import { useScrollToSectionOnArrival } from '@/hooks/useSectionNav';

const Index = () => {
  useScrollToSectionOnArrival();

  return (
    <div className="min-h-screen font-tajawal bg-background pb-20 md:pb-0">
      {/* Set explicitly so in-app navigation back from a product page resets the head tags. */}
      <Helmet>
        <title>البركة بلاست - مصنع أكياس البلاستيك والشنط في مصر</title>
        <meta name="description" content="البركة بلاست: مصنع متخصص في إنتاج أكياس البلاستيك، الشنط السوفت، أكياس السلوفان، وأكياس الزيبلوك بجودة عالية منذ عام 2011. اطلب عرض سعر الآن." />
        <meta property="og:title" content="البركة بلاست - مصنع أكياس البلاستيك والشنط في مصر" />
        <meta property="og:description" content="مصنع متخصص في إنتاج أكياس البلاستيك بأنواعها بجودة عالية منذ عام 2011." />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="البركة بلاست - مصنع أكياس البلاستيك والشنط في مصر" />
        <meta name="twitter:description" content="مصنع متخصص في إنتاج أكياس البلاستيك بأنواعها بجودة عالية منذ عام 2011." />
        <link rel="canonical" href="https://barakah-plastic-web.lovable.app/" />
        <meta property="og:url" content="https://barakah-plastic-web.lovable.app/" />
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
        <HowItWorks />
        <Features />
        <About />

        {/* عملاؤنا — TODO: أضِف شعارات العملاء الحقيقية هنا عند توفرها */}
        <section aria-label="عملاؤنا" className="bg-card/50 border-y border-primary/5 py-6">
          <div className="container-custom text-center">
            <p className="text-sm md:text-base font-semibold text-primary-light font-tajawal">
              نفخر بخدمة عملائنا في مختلف المحافظات منذ عام 2011
            </p>
          </div>
        </section>

        <FactoryProof />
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
