import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import MobileDock from '@/components/MobileDock';

import ProductDetailContent from '@/components/products/ProductDetailContent';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { getProductById } from '@/utils/productUtils';
import { PRODUCTS } from '@/constants/products';
import { SITE_URL } from '@/constants/company';

/** Shared chrome so the product page is never a dead end: header, footer, contact shortcuts. */
const PageShell = ({ children, dock = true }: { children: React.ReactNode; dock?: boolean }) => (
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

const NotFoundState = ({ title, text }: { title: string; text: string }) => (
  <PageShell>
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

const ProductDetails = () => {
  const { productId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  const product = productId && /^\d+$/.test(productId) ? getProductById(PRODUCTS, parseInt(productId, 10)) : undefined;

  if (!product) {
    return (
      <NotFoundState
        title="المنتج غير موجود"
        text="ربما تغيّر رابط المنتج. تصفح منتجاتنا الخمسة أو تواصل معنا مباشرة."
      />
    );
  }

  const url = `${SITE_URL}/products/${product.id}`;
  const title = `${product.name} | البركة بلاست`;
  const description = product.description.slice(0, 155);
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: (product.images?.length ? product.images : [product.image]).map((src) => `${SITE_URL}${src}`),
    url,
    brand: { '@type': 'Brand', name: 'البركة بلاست' },
    additionalProperty: (product.specifications ?? []).map((s) => ({ '@type': 'PropertyValue', name: s.name, value: s.value })),
  };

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
        <script type="application/ld+json">{JSON.stringify(productLd)}</script>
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
