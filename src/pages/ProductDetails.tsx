import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link, Navigate } from 'react-router-dom';
import { NotFoundState, PageShell } from '@/components/PageShell';

import ProductDetailContent from '@/components/products/ProductDetailContent';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getProductById, getProductBySlug, productPath } from '@/utils/productUtils';
import { useLocale } from '@/i18n/useLocale';
import { readCopy } from '@/content/copy';
import { clip, languageAlternates, pageUrl, productJsonLd } from '@/utils/seo';

const ProductDetails = () => {
  const locale = useLocale();
  const { t, lang, path, products } = locale;
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Old numeric URLs (/products/1). In production vercel.json redirects them before
  // the app loads; this covers the dev server and any in-app link left behind.
  const legacy = slug && /^\d+$/.test(slug) ? getProductById(products, parseInt(slug, 10)) : undefined;
  if (legacy) return <Navigate to={path(productPath(legacy))} replace />;

  const product = slug ? getProductBySlug(products, slug) : undefined;

  if (!product) {
    return (
      <NotFoundState
        title={t('product.notFoundTitle')}
        text={t('product.notFoundText')}
      />
    );
  }

  const content = readCopy('products', lang)[product.slug];
  const url = pageUrl(locale, productPath(product));
  const title = product.seoTitle;
  const description = clip(product.seoDescription);

  return (
    <PageShell dock={false}>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        {languageAlternates(productPath(product)).map((l) => (
          <link key={l.lang} rel="alternate" hrefLang={l.lang} href={l.href} />
        ))}
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="product" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{JSON.stringify(productJsonLd(locale, product, content?.faqs))}</script>
      </Helmet>
      <div className="mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
                <Link to={path('/')}>{t('nav.home')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
                <Link to={path('/#products')}>{t('nav.products')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      {/* key resets the gallery/zoom state when moving between products. */}
      <ProductDetailContent key={product.id} productId={product.id} content={content} />
    </PageShell>
  );
};

export default ProductDetails;
