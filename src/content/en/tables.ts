import { CLOTH_BAG_MIN_PIECES, CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import { minimumsIn } from '@/content/minimums';
import type { ContentTable } from '@/content/types';
import { bagsPerKilo, TABLE_MICRONS, TABLE_SIZES } from '@/utils/bagWeight';
import { local } from './local';

/** The month the prices last changed. */
export const { clothPriceMonth } = local;

const { min } = minimumsIn('en');

// A no-break space, so a narrow table column keeps the size on one line.
const size = (width: number, height: number) => `${width}×${height}\u00A0cm`;
const priceOf = (p: (typeof CLOTH_BAG_PRICES)[number]) => `EGP ${formatPrice(p.price)} for ${size(p.width, p.height)}`;
export const cheapestClothBag = priceOf(CLOTH_BAG_PRICES[0]);
export const dearestClothBag = priceOf(CLOTH_BAG_PRICES[CLOTH_BAG_PRICES.length - 1]);

export const clothPriceTable: ContentTable = {
  caption: `Prices of printed non-woven fabric bags (${clothPriceMonth})`,
  head: ['Size', 'Price per piece'],
  rows: CLOTH_BAG_PRICES.map((p) => [size(p.width, p.height), `EGP ${formatPrice(p.price)}`]),
  note: `Prices include printing in one colour on one side. The minimum order is ${CLOTH_BAG_MIN_PIECES} pieces. Ask us for the current price, or for a price with more colours.`,
};

export const bagsPerKiloTable: ContentTable = {
  caption: 'Approximate number of bags per kg, by size and thickness per side',
  head: ['Size', ...TABLE_MICRONS.map((m) => `${m} microns`)],
  rows: TABLE_SIZES.map(([w, h]) => [size(w, h), ...TABLE_MICRONS.map((m) => String(bagsPerKilo(w, h, m)))]),
  note: 'Calculated for a flat bag with no side gussets and no attached handle. The real number differs slightly, and we confirm it with your quote.',
};

export const bagTypesTable: ContentTable = {
  caption: 'Printed plastic, soft and non-woven bags compared',
  head: ['Feature', 'Printed plastic', 'Soft', 'Non-woven'],
  rows: [
    ['Material', 'Virgin or blended plastic', 'Low-density plastic (LDPE)', 'Non-woven fabric'],
    ['Look and feel', 'Practical and light', 'Smooth and more elegant', 'Feels like fabric, not shiny'],
    ['Reuse', 'Limited', 'Possible', 'Best: reusable'],
    ['Priced by', 'Weight (kg)', 'Weight (kg)', 'Piece'],
    ['Minimum order', min('printed-plastic-bags'), min('soft-bags'), min('cloth-bags')],
    ['Best for', 'Pharmacies and everyday sales', 'Clothes and shoes', 'Gifts and higher-value purchases'],
  ],
};
