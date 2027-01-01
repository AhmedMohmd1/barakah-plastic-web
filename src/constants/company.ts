import { shared } from '@/content/data';

/**
 * Company facts shared across the site. Keep numbers here so they never drift
 * between sections (the hero, About and FactoryProof all quote them).
 */
export const FOUNDED_YEAR = 2011;

/**
 * Year of the build (Vite `define`). Use this, never `new Date()`, in render output:
 * the server and client renders must match. A new deploy refreshes it.
 * The fallback only applies outside Vite (e.g. tsx scripts).
 */
export const BUILD_YEAR: number =
  typeof __BUILD_YEAR__ !== 'undefined' ? __BUILD_YEAR__ : new Date().getFullYear();

/** Full years in operation as of the build year. */
export const yearsInBusiness = () => BUILD_YEAR - FOUNDED_YEAR;

/** Phone, email and Facebook are edited in Order Hub; the address, hours and order terms are too (src/content/<lang>/company.ts). */
export const COMPANY_PHONE_DISPLAY = shared.facts.phone;
/** Egypt's country code and the number without its leading zero. */
const phoneDigits = `20${COMPANY_PHONE_DISPLAY.replace(/\D/g, '').replace(/^(?:0020|20|0)/, '')}`;
const [, area, first, last] = /^20(\d{3})(\d{3})(\d+)$/.exec(phoneDigits) ?? [];
export const COMPANY_PHONE_TEL = `tel:+${phoneDigits}`;
/** International form, shown on English pages. */
export const COMPANY_PHONE_INTL = area ? `+20 ${area} ${first} ${last}` : `+${phoneDigits}`;
export const COMPANY_EMAIL = shared.facts.email;
export const WHATSAPP_URL = `https://wa.me/${phoneDigits}`;

/** The factory's Google Business Profile on Maps (the id from its review link, g.page/r/Cdt2CnxBldviEBM). */
export const COMPANY_MAPS_URL = 'https://www.google.com/maps?cid=16346823380957820635';
/** The factory's own Facebook page. */
export const COMPANY_FACEBOOK_URL = shared.facts.facebook;
/** Pages about this business elsewhere: `sameAs` in the structured data. Add social pages once the owner confirms them. */
export const COMPANY_PROFILES = [
  COMPANY_MAPS_URL,
  COMPANY_FACEBOOK_URL,
  'https://yellowpages.com.eg/en/profile/el-baraka-plast/691602',
].filter(Boolean);
/** Opening and closing time, Saturday to Thursday (24 hours), or null if the portal's text has none. */
export const COMPANY_OPENS = shared.facts.opens;
export const COMPANY_CLOSES = shared.facts.closes;

/** Canonical production origin (Vercel). Used for canonical, og:url and structured data. */
export const SITE_URL = "https://elbarakaplast.com";
