/**
 * Product utility functions for managing product data and operations
 */

import { Product } from '@/types/product';

/**
 * Retrieves a product by its ID from the products array
 * @param products Array of products to search through
 * @param id Product ID to find
 * @returns Product object if found, undefined otherwise
 */
export const getProductById = (products: Product[], id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

/**
 * The 160px gallery thumbnail of a product photo (written by scripts/pull-content.ts for uploaded photos, by scripts/make-thumbs.py for the others):
 * /images/foo.webp -> /images/thumbs/foo.webp
 */
export const thumbPath = (src: string) =>
  src.replace(/^\/images\/(?:.*\/)?([^/]+)\.[a-z0-9]+$/i, '/images/thumbs/$1.webp');

/**
 * The card photo of a product: 4:3 crops of its main photo, shared with the hero slider
 * (cut by scripts/pull-content.ts). Falls back to the photo itself when there are no crops.
 */
export const cardImage = ({ card, image }: Pick<Product, 'card' | 'image'>): { src: string; srcSet?: string } =>
  card ? { src: `${card}-800.webp`, srcSet: `${card}-480.webp 480w, ${card}-800.webp 800w` } : { src: image };

/** Site-relative path of a product page. */
export const productPath = (product: Pick<Product, 'slug'>) => `/products/${product.slug}`;

export const getProductBySlug = (products: Product[], slug: string): Product | undefined =>
  products.find((product) => product.slug === slug);

/**
 * Gets all images for a product, using the main image as fallback
 * @param product Product object containing image data
 * @returns Array of image URLs
 */
export const getProductImages = (product: Product): readonly string[] => {
  if (!product.images?.length) {
    return [product.image];
  }
  return product.images.filter(img => img && img.trim() !== '');
};

/**
 * Gets product specifications with fallback to empty array
 * @param product Product object containing specifications
 * @returns Array of product specifications
 */
export const getProductSpecs = (product: Product) => {
  return product.specifications || [];
};
