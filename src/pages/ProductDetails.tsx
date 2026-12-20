import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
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
import { getProductById } from '@/utils/productUtils';
import { PRODUCTS } from '@/constants/products';
import { productDescription, productJsonLd, productTitle, productUrl } from '@/utils/seo';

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
        text="ربما تغيّر رابط المنتج. تصفح المنتجات أو راسلنا على واتساب وسنرسل لك التفاصيل."
      />
    );
  }

  const url = productUrl(product);
  const title = productTitle(product);
  const description = productDescription(product);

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
        <script type="application/ld+json">{JSON.stringify(productJsonLd(product))}</script>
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
