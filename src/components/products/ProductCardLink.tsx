import React from 'react';
import { Link } from 'react-router-dom';
import ForwardArrow from '@/components/ForwardArrow';
import LazyImage from '@/components/ui/lazy-image';
import { PRODUCT_IMAGE_FALLBACK } from '@/constants/products';
import { useLocale } from '@/i18n/useLocale';
import type { Product } from '@/types/product';
import { cardSrcSet, productPath } from '@/utils/productUtils';

interface ProductCardLinkProps {
  product: Product;
  /** Colour of the section behind the card, so the focus ring offset matches it. */
  surface?: 'muted' | 'background';
}

/**
 * The one product card: the whole card links to the product page.
 * The photo is the 4:3 crop of the main image the hero slider also uses (cut from the
 * bottom, because the source images carry a printed title band at the top): about 20 KB
 * instead of the full-size poster.
 */
const ProductCardLink = ({ product, surface = 'muted' }: ProductCardLinkProps) => {
  const { t, path, imageAlts } = useLocale();
  return (
  <Link
    to={path(productPath(product))}
    className={`group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 ${
      surface === 'muted' ? 'focus-visible:ring-offset-muted' : 'focus-visible:ring-offset-background'
    }`}
  >
    <div className={`overflow-hidden rounded-2xl aspect-[4/3] ${surface === 'muted' ? 'bg-white' : 'bg-muted'}`}>
      <LazyImage
        src={`/images/slides/product-${product.id}-800.webp`}
        srcSet={cardSrcSet(product.id)}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        width={800}
        height={600}
        // Describes the bag (search engines index it); the heading below names the product.
        alt={imageAlts[product.image] ?? product.name}
        fallbackSrc={PRODUCT_IMAGE_FALLBACK}
        className="h-full w-full"
        imgClassName="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
    <h3 className="mt-5 font-cairo text-xl font-bold text-foreground">{product.name}</h3>
    <p className="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">{product.description}</p>
    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-secondary-ink">
      {t('products.details')}
      <ForwardArrow className="h-4 w-4" />
    </span>
  </Link>
  );
};

export default ProductCardLink;
