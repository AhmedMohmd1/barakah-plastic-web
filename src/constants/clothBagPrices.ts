import { shared } from '@/content/data';

/**
 * The owner's price list for non-woven cloth bags: EGP per piece, printed one colour on one
 * side. Edited in Order Hub, where a changed price also reminds people to replace the photo
 * of the list. The month it last changed is `clothPriceMonth` in src/content/<lang>/tables.ts.
 */
export const CLOTH_BAG_PRICES = shared.clothPrices;

const minimum = shared.minimums['cloth-bags'];
export const CLOTH_BAG_MIN_PIECES = minimum?.unit === 'pc' && minimum.qty ? minimum.qty : 100;

export const formatPrice = (price: number) => price.toFixed(2);
