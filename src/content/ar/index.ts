import ui from '@/i18n/locales/ar.json';
import type { LocaleData } from '@/i18n/locale';
import { company } from './company';
import { faqs } from './faq';
import { pages } from './pages';
import { imageAlts, products } from './products';

/** Everything in Arabic that every page needs. Loaded only when the page is in this language. */
const data: LocaleData = { ui, company, faqs, pages, imageAlts, products };

export default data;
