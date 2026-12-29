import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { NotFoundState, PageShell } from '@/components/PageShell';
import MobileDock from '@/components/MobileDock';
import SectionHeader from '@/components/SectionHeader';
import RequestQuoteModal from '@/components/LazyRequestQuoteModal';
import ContentSections from '@/components/content/ContentSections';
import ProductCardLink from '@/components/products/ProductCardLink';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { WHATSAPP_URL } from '@/constants/company';
import { basePath } from '@/i18n/config';
import { useLocale } from '@/i18n/useLocale';
import { PAGE_CONTENT } from '@/content/pages';
import { getProductById } from '@/utils/productUtils';
import { pageUrl, sitePageJsonLd } from '@/utils/seo';
import type { Product } from '@/types/product';

/** A use-case page (/uses/...) or guide (/guides/...). The copy comes from src/content/pages.ts. */
const ContentPage = () => {
  const locale = useLocale();
  const { pathname } = useLocation();
  const path = basePath(pathname);
  const page = locale.pages.find((p) => p.path === path);
  const content = PAGE_CONTENT[path];
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  if (!page || !content) {
    return (
      <NotFoundState
        title="الصفحة غير موجودة"
        text="ربما تغيّر الرابط أو كُتب بشكل خاطئ. تصفح المنتجات، أو اطلب عرض سعر مباشرة، أو راسلنا على واتساب."
      />
    );
  }

  const url = pageUrl(locale, page.path);
  const products = content.productIds
    .map((id) => getProductById(locale.products, id))
    .filter((p): p is Product => Boolean(p));

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <button type="button" onClick={() => setQuoteOpen(true)} className="btn-cta">
        اطلب عرض سعر
      </button>
      <a
        href={`${WHATSAPP_URL}?text=${encodeURIComponent(`مرحبًا، أريد الاستفسار عن: ${page.label}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        اسأل على واتساب
      </a>
    </div>
  );

  return (
    <PageShell dock={false}>
      <Helmet>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.seoDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={page.seoTitle} />
        <meta property="og:description" content={page.seoDescription} />
        <meta property="og:type" content={page.kind === 'guide' ? 'article' : 'website'} />
        <meta name="twitter:title" content={page.seoTitle} />
        <meta name="twitter:description" content={page.seoDescription} />
        <script type="application/ld+json">{JSON.stringify(sitePageJsonLd(locale, page, content))}</script>
      </Helmet>

      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
              <Link to="/">الرئيسية</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{page.label}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className={page.image ? 'grid items-center gap-8 lg:grid-cols-2 lg:gap-16' : 'max-w-3xl'}>
        <div>
          <span className="eyebrow">{page.kind === 'guide' ? 'دليل الشراء' : 'حسب نشاطك'}</span>
          <h1 className="heading-2 text-balance text-foreground">{content.title}</h1>
          <p className="mb-8 mt-4 text-lg leading-relaxed text-muted-foreground">{content.intro}</p>
          {actions}
        </div>
        {page.image && (
          <img
            src={page.image}
            alt={locale.imageAlts[page.image] ?? content.title}
            width={1024}
            height={1024}
            {...{ fetchpriority: 'high' }}
            className="aspect-[4/3] w-full rounded-2xl bg-muted object-cover object-bottom"
          />
        )}
      </header>

      <div className="mt-16 border-t border-border pt-16">
        <ContentSections content={content} />
      </div>

      <section aria-labelledby="page-products-heading" className="mt-24 border-t border-border pt-16">
        <SectionHeader
          eyebrow="المنتجات"
          title={<span id="page-products-heading">اختر النوع واطلب سعره</span>}
          className="!mb-10"
          animate={false}
        />
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCardLink product={product} surface="background" />
            </li>
          ))}
        </ul>
      </section>

      {/* No dock from PageShell: this one opens the quote dialog on this page. */}
      <MobileDock onQuote={() => setQuoteOpen(true)} />
      <RequestQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </PageShell>
  );
};

export default ContentPage;
