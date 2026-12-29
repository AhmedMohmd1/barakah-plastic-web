import { COMPANY_ADDRESS, COMPANY_HOURS, COMPANY_PHONE_DISPLAY, FOUNDED_YEAR, ORDER_TERMS } from '@/constants/company';
import type { CompanyText } from '@/content/types';

export const company: CompanyText = {
  name: 'البركة بلاست',
  phone: COMPANY_PHONE_DISPLAY,
  address: COMPANY_ADDRESS,
  city: 'قليوب',
  region: 'القليوبية',
  country: 'مصر',
  hours: COMPANY_HOURS,
  orderTerms: ORDER_TERMS,
  homeTitle: 'مصنع شنط بلاستيك مطبوعة بالجملة في قليوب | البركة بلاست',
  // Keep under ~155 characters, or search results cut it off.
  homeDescription: `مصنع شنط وأكياس بلاستيك مطبوعة بشعارك منذ ${FOUNDED_YEAR}: شنط بلاستيك وسوفت وقماش وأكياس سلوفان وزيبلوك بالجملة. من 50 كيلو، عينة مجانية، وتوصيل لكل المحافظات.`,
  shareImage: '/og-image.jpg?v=2',
  shareImageAlt: `البركة بلاست: شنط وأكياس بلاستيك مطبوعة بشعارك بالجملة، مصنع في قليوب منذ ${FOUNDED_YEAR}`,
  webManifest: '/site.webmanifest',
  ogLocale: 'ar_AR',
};
