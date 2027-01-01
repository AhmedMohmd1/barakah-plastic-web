import { COMPANY_PHONE_INTL, FOUNDED_YEAR } from '@/constants/company';
import type { CompanyText } from '@/content/types';
import { local } from './local';

const { address, hours, leadTime, payment, delivery, design } = local.facts;

export const company: CompanyText = {
  name: 'El Baraka Plast',
  phone: COMPANY_PHONE_INTL,
  address,
  city: 'Qalyub',
  region: 'Qalyubia',
  country: 'Egypt',
  hours: [
    { days: 'Saturday to Thursday', time: hours },
    { days: 'Friday', time: 'Closed' },
  ],
  orderTerms: { minOrderFallback: 'Depends on the product, ask us', leadTime, payment, delivery, design },
  homeTitle: 'Custom Printed Bag Factory in Egypt | El Baraka Plast',
  // Keep under ~155 characters, or search results cut it off.
  homeDescription: `Wholesale bag factory in Qalyub, since ${FOUNDED_YEAR}. Plastic, soft, non-woven, cellophane and ziplock bags with your logo. Free sample, delivery across Egypt.`,
  shareImage: '/og-image-en.jpg?v=1',
  shareImageAlt: `El Baraka Plast: wholesale printed bags with your logo, from a bag factory in Qalyub, Egypt, since ${FOUNDED_YEAR}`,
  webManifest: '/site-en.webmanifest',
  ogLocale: 'en_US',
};
