/**
 * Copy of the English page (/en). It is an English version of what the Arabic site already says:
 * change it together with PRODUCTS, ORDER_TERMS and the FAQ. Never add a price, size or claim
 * the owner hasn't confirmed.
 */
import { CLOTH_BAG_MIN_PIECES, CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import { COMPANY_EMAIL, COMPANY_PHONE_INTL, FOUNDED_YEAR } from '@/constants/company';
import type { ContentFaq } from './types';

export const EN_TITLE = 'Custom Printed Bags Factory in Egypt | El Baraka Plast';
export const EN_DESCRIPTION =
  `Bag factory in Qalyub, Egypt, since ${FOUNDED_YEAR}. Printed plastic, soft, non-woven, cellophane and ziplock bags with your logo. From 50 kg or 100 pieces.`;

export const EN_H1 = 'Custom printed bag factory in Qalyub, Egypt';
export const EN_INTRO =
  `El Baraka Plast (البركة بلاست) has made and printed bags for shops and brands since ${FOUNDED_YEAR}. We make five types of bag in our own factory, print your logo on them, and deliver to every governorate in Egypt.`;

const lowest = CLOTH_BAG_PRICES[0];
const highest = CLOTH_BAG_PRICES[CLOTH_BAG_PRICES.length - 1];
const priceRange = `EGP ${formatPrice(lowest.price)} (${lowest.width}×${lowest.height} cm) to EGP ${formatPrice(highest.price)} (${highest.width}×${highest.height} cm)`;

/** Label and value rows, in the order a buyer checks a supplier. */
export const EN_FACTS: { label: string; value: string }[] = [
  { label: 'Business', value: `Bag manufacturer and printer since ${FOUNDED_YEAR}, not a reseller` },
  { label: 'Minimum order', value: '50 kg for plastic and soft bags, 100 pieces for non-woven and ziplock bags, 100 kg for cellophane bags' },
  { label: 'Lead time', value: '7 to 10 days for most products, after you approve the design and pay the deposit' },
  { label: 'Printing', value: 'One or more colours, on one or both sides, included in the quote' },
  { label: 'Sample', value: 'Free sample before production' },
  { label: 'Payment', value: '50% deposit, balance on delivery: cash, InstaPay or Vodafone Cash' },
  { label: 'Delivery', value: 'All 27 governorates of Egypt. The customer pays delivery, which depends on the governorate' },
];

/** Keyed by product id (src/constants/products.ts). */
export const EN_PRODUCTS: { id: number; name: string; text: string; minOrder: string; alt: string }[] = [
  {
    id: 1,
    name: 'Printed plastic bags',
    text: 'Strong plastic bags with your logo on one or both sides, in virgin or blended material. Size and thickness are made to order. A good fit for pharmacies and shops.',
    minOrder: '50 kg',
    alt: 'White plastic bag with a die-cut handle, printed with a pharmacy logo in green',
  },
  {
    id: 2,
    name: 'Soft bags for clothing stores',
    text: 'Smooth, flexible LDPE bags for clothing and shoe shops, in small, medium and large.',
    minOrder: '50 kg',
    alt: 'Yellow soft plastic bag with a black handle, printed with a shop logo',
  },
  {
    id: 3,
    name: 'Non-woven fabric bags',
    text: 'Washable, reusable bags with a die-cut handle that carry 10 to 15 kg. 15 sizes, from 16×23 to 50×60 cm.',
    minOrder: '100 pieces',
    alt: 'White non-woven fabric bag with a die-cut handle, printed with a company logo',
  },
  {
    id: 4,
    name: 'Cellophane bags with adhesive tape',
    text: 'Clear self-sealing bags for folded clothes, gifts and small products.',
    minOrder: '100 kg',
    alt: 'Clear cellophane bags with adhesive tape, one holding a folded shirt',
  },
  {
    id: 5,
    name: 'Ziplock bags',
    text: 'Zip bags that open and close many times, for clothes, food and products, in small, medium and large.',
    minOrder: '100 pieces',
    alt: 'White ziplock bag with a zip closure',
  },
];

export const EN_PRICE_ROWS = CLOTH_BAG_PRICES.map((p) => ({
  size: `${p.width}×${p.height} cm`,
  price: `EGP ${formatPrice(p.price)}`,
}));
export const EN_PRICE_NOTE = `Price per piece, printed in one colour on one side, from ${CLOTH_BAG_MIN_PIECES} pieces. December 2026 price list.`;

export const EN_FAQS: ContentFaq[] = [
  {
    question: 'What is the minimum order for custom printed bags?',
    answer: '50 kg for plastic bags, including soft bags. 100 pieces for non-woven fabric bags and for ziplock bags. 100 kg for cellophane bags.',
  },
  {
    question: 'How much do printed bags cost?',
    answer: `Non-woven bags cost ${priceRange} per piece, printed in one colour on one side (December 2026 price list). Plastic bags are priced by weight, and the price depends on material, thickness, size, print colours and quantity, so we quote each order.`,
  },
  {
    question: 'How long does an order take?',
    answer: '7 to 10 days for most products. The time starts after you approve the design and pay the deposit.',
  },
  {
    question: 'Can I see a sample first?',
    answer: 'Yes. We make a free sample before we produce your order.',
  },
  {
    question: 'I do not have a print-ready design. Can you help?',
    answer: 'Yes. We can adjust your design or make one from scratch. If you have a file ready, PDF is best.',
  },
  {
    question: 'Where do you deliver?',
    answer: 'To every governorate in Egypt. The customer pays for delivery. The cost depends on the governorate, and we include it with the quote.',
  },
  {
    question: 'How do I get a quote?',
    answer: `Send the bag type, size, quantity, number of logo colours and your governorate on WhatsApp or by phone to ${COMPANY_PHONE_INTL}, or by email to ${COMPANY_EMAIL}.`,
  },
];
