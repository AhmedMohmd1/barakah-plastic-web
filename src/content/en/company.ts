import {
  COMPANY_ADDRESS_EN,
  COMPANY_HOURS_EN,
  COMPANY_PHONE_INTL,
  FOUNDED_YEAR,
  ORDER_TERMS_EN,
} from '@/constants/company';
import type { CompanyText } from '@/content/types';

export const company: CompanyText = {
  name: 'El Baraka Plast',
  phone: COMPANY_PHONE_INTL,
  address: COMPANY_ADDRESS_EN,
  city: 'Qalyub',
  region: 'Qalyubia',
  country: 'Egypt',
  hours: COMPANY_HOURS_EN,
  orderTerms: ORDER_TERMS_EN,
  homeTitle: 'Custom Printed Bags Factory in Egypt | El Baraka Plast',
  // Keep under ~155 characters, or search results cut it off.
  homeDescription: `Bag factory in Qalyub, Egypt, since ${FOUNDED_YEAR}. Printed plastic, soft, non-woven, cellophane and ziplock bags with your logo. From 50 kg or 100 pieces.`,
  shareImage: '/og-image.jpg?v=2',
  shareImageAlt: `El Baraka Plast: wholesale plastic bags printed with your logo, made in Qalyub, Egypt, since ${FOUNDED_YEAR}`,
  ogLocale: 'en_US',
};
