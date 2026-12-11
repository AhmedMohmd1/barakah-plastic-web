import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import MobileDock from '@/components/MobileDock';
import { Button } from '@/components/ui/button';
import { SITE_NAME } from '@/utils/seo';

/** Shared chrome for pages other than the landing page: header, footer, contact shortcuts. */
export const PageShell = ({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) => (
  <div className="min-h-screen font-tajawal bg-background">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
    >
      تخطَّ إلى المحتوى
    </a>
    <Navbar />
    <main id="main-content" className="container-custom pt-6 pb-28 md:pt-8 md:pb-24">
      {children}
    </main>
    <Footer />
    <FloatingButtons />
    {dock && <MobileDock />}
  </div>
);

/** A page that doesn't exist: never a dead end, and kept out of search results (noindex). */
export const NotFoundState = ({ title, text }: { title: string; text: string }) => (
  <PageShell>
    <Helmet>
      <title>{`${title} | ${SITE_NAME}`}</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="text-center py-16">
      <h1 className="text-2xl font-bold text-primary mb-4">{title}</h1>
      <p className="text-muted-foreground mb-6">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/#products">تصفح منتجاتنا</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">العودة للرئيسية</Link>
        </Button>
      </div>
    </div>
  </PageShell>
);
