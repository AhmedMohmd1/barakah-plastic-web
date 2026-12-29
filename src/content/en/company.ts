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
  homeTitle: 'Custom Printed Bag Factory in Egypt | El Baraka Plast',
  // Keep under ~155 characters, or search results cut it off.
  homeDescription: `Wholesale bag factory in Qalyub, since ${FOUNDED_YEAR}. Plastic, soft, non-woven, cellophane and ziplock bags with your logo. Free sample, delivery across Egypt.`,
  shareImage: '/og-image-en.jpg?v=1',
  shareImageAlt: `El Baraka Plast: wholesale printed bags with your logo, from a bag factory in Qalyub, Egypt, since ${FOUNDED_YEAR}`,
  webManifest: '/site-en.webmanifest',
  ogLocale: 'en_US',
};
