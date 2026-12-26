/**
 * The owner's price list for non-woven cloth bags, as published in
 * /images/cloth-bags-price-list-2026-12.webp: EGP per piece, printed one colour on one side.
 * When the list changes, replace the photo (new filename) and these numbers together.
 */
export const CLOTH_BAG_PRICES = [
  { width: 16, height: 23, price: 7.85 },
  { width: 20, height: 25, price: 8.35 },
  { width: 25, height: 30, price: 9.9 },
  { width: 30, height: 30, price: 10.2 },
  { width: 30, height: 35, price: 10.5 },
  { width: 30, height: 40, price: 10.75 },
  { width: 35, height: 40, price: 11.15 },
  { width: 40, height: 35, price: 11.6 },
  { width: 40, height: 40, price: 12 },
  { width: 40, height: 45, price: 12.4 },
  { width: 40, height: 50, price: 12.5 },
  { width: 45, height: 50, price: 13.5 },
  { width: 50, height: 40, price: 14.25 },
  { width: 50, height: 50, price: 15.5 },
  { width: 50, height: 60, price: 16.5 },
] as const;

export const CLOTH_BAG_MIN_PIECES = 100;

export const formatPrice = (price: number) => price.toFixed(2);
