import { COMPANY_PHONE_DISPLAY, FOUNDED_YEAR } from '@/constants/company';
import { minimumsIn } from '@/content/minimums';
import type { CompanyText } from '@/content/types';
import { local } from './local';

const { address, hours, leadTime, payment, delivery, design } = local.facts;

export const company: CompanyText = {
  name: 'البركة بلاست',
  phone: COMPANY_PHONE_DISPLAY,
  address,
  city: 'قليوب',
  region: 'القليوبية',
  country: 'مصر',
  hours: [
    { days: 'السبت - الخميس', time: hours },
    { days: 'الجمعة', time: 'مغلق' },
  ],
  orderTerms: { minOrderFallback: 'حسب المنتج، اسألنا', leadTime, payment, delivery, design },
  homeTitle: 'مصنع شنط بلاستيك مطبوعة بالجملة في قليوب | البركة بلاست',
  // Keep under ~155 characters, or search results cut it off.
  homeDescription: `مصنع شنط وأكياس بلاستيك مطبوعة بشعارك منذ ${FOUNDED_YEAR}: شنط بلاستيك وسوفت وقماش وأكياس سلوفان وزيبلوك بالجملة. من ${minimumsIn('ar').min('printed-plastic-bags')}، عينة مجانية، وتوصيل لكل المحافظات.`,
  shareImage: '/og-image.jpg?v=2',
  shareImageAlt: `البركة بلاست: شنط وأكياس بلاستيك مطبوعة بشعارك بالجملة، مصنع في قليوب منذ ${FOUNDED_YEAR}`,
  webManifest: '/site.webmanifest',
  ogLocale: 'ar_AR',
};
