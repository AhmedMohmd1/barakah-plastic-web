import { minimumsIn } from '@/content/minimums';
import type { PagePath, PageText } from '@/constants/pages';

const { min, fewestPieces } = minimumsIn('en');

export const pages: Record<PagePath, PageText> = {
  '/uses/pharmacy-bags': {
    label: 'Pharmacy bags',
    summary: 'Your pharmacy name and delivery phone number on every bag',
    seoTitle: 'Printed Pharmacy Bags with Your Name | El Baraka Plast',
    seoDescription:
      `Plastic bags printed with your pharmacy name and logo, in one or more colours. From ${min('printed-plastic-bags')}, with a free sample first and delivery across Egypt.`,
  },
  '/uses/clothing-store-bags': {
    label: 'Clothing store bags',
    summary: 'Soft and non-woven bags, plus bags for packing each item',
    seoTitle: 'Clothing Store Bags with Your Logo | El Baraka Plast',
    seoDescription:
      'All the bags a clothing store needs from one factory: printed soft bags, non-woven bags, cellophane for shirts and ziplock bags. Ask for a free sample.',
  },
  '/uses/online-store-packaging': {
    label: 'Online store packaging',
    summary: `Bags with your logo, from ${fewestPieces()}`,
    seoTitle: 'Online Store Packaging Bags in Egypt | El Baraka Plast',
    seoDescription:
      `Pack your online orders in printed ziplock, non-woven, soft or cellophane bags. Some types start from ${fewestPieces()}. Delivery to every governorate in Egypt.`,
  },
  '/guides/printed-bags-prices': {
    label: 'Printed bag prices',
    summary: 'What sets the price, and how to compare quotes',
    seoTitle: 'Printed Plastic Bag Prices: What Sets the Cost?',
    seoDescription:
      'Material, thickness, size, print colours and quantity set the price of printed plastic bags. See how each one works and how to compare quotes.',
  },
  '/guides/bags-per-kilo': {
    label: 'How many bags are in a kilo?',
    summary: 'Work out plastic bags per kg from the size, thickness and gusset',
    seoTitle: 'How Many Plastic Bags Are in a Kilo? Calculator and Table',
    seoDescription:
      'A calculator and table for the number of plastic bags per kg by size, thickness in microns and side gusset, so you know how many kilos you need.',
  },
  '/guides/soft-vs-plastic-vs-cloth-bags': {
    label: 'Soft, plastic or non-woven?',
    summary: 'A quick comparison to help you choose for your shop',
    seoTitle: 'Soft vs Plastic vs Non-Woven Bags | El Baraka Plast',
    seoDescription:
      'Soft, plastic or non-woven bags? Compare look, feel, reuse, minimum order and pricing, and choose the right one before you print your logo.',
  },
};
