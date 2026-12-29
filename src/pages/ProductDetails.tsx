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
import { PRODUCT_CONTENT } from '@/content/products';
import { clip, pageUrl, productJsonLd } from '@/utils/seo';

const ProductDetails = () => {
  const locale = useLocale();
  const { products } = locale;
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Old numeric URLs (/products/1). In production vercel.json redirects them before
  // the app loads; this covers the dev server and any in-app link left behind.
  const legacy = slug && /^\d+$/.test(slug) ? getProductById(products, parseInt(slug, 10)) : undefined;
  if (legacy) return <Navigate to={productPath(legacy)} replace />;

  const product = slug ? getProductBySlug(products, slug) : undefined;

  if (!product) {
    return (
      <NotFoundState
        title="المنتج غير موجود"
        text="ربما تغيّر رابط المنتج. تصفح المنتجات أو راسلنا على واتساب وسنرسل لك التفاصيل."
      />
    );
  }

  const url = pageUrl(locale, productPath(product));
  const title = product.seoTitle;
  const description = clip(product.seoDescription);

  return (
    <PageShell dock={false}>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="product" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{JSON.stringify(productJsonLd(locale, product, PRODUCT_CONTENT[product.slug]?.faqs))}</script>
      </Helmet>
      <div className="mb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
                <Link to="/">الرئيسية</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="inline-flex min-h-11 items-center hover:text-primary transition-colors">
                <Link to="/#products">المنتجات</Link>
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
      <ProductDetailContent key={product.id} productId={product.id} />
    </PageShell>
  );
};

export default ProductDetails;
