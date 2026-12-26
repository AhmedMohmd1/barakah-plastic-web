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

export const COMPANY_PHONE_DISPLAY = '01009923040';
export const COMPANY_PHONE_TEL = 'tel:+201009923040';
export const COMPANY_EMAIL = 'info@elbarakaplast.com';
export const WHATSAPP_URL = 'https://wa.me/201009923040';

export const COMPANY_ADDRESS = 'قليوب - طريق مصر الإسكندرية الزراعي، المنطقة الصناعية الأولى';
/** The factory's Google Business Profile on Maps (the id from its review link, g.page/r/Cdt2CnxBldviEBM). */
export const COMPANY_MAPS_URL = 'https://www.google.com/maps?cid=16346823380957820635';
/** The factory's own Facebook page. */
export const COMPANY_FACEBOOK_URL = 'https://www.facebook.com/elbarakaplasteg';
/** Pages about this business elsewhere: `sameAs` in the structured data. Add social pages once the owner confirms them. */
export const COMPANY_PROFILES = [
  COMPANY_MAPS_URL,
  COMPANY_FACEBOOK_URL,
  'https://yellowpages.com.eg/en/profile/el-baraka-plast/691602',
] as const;
export const COMPANY_HOURS = [
  { days: 'السبت - الخميس', time: '8:00 ص - 5:00 م' },
  { days: 'الجمعة', time: 'مغلق' },
] as const;

/**
 * Order terms shown on every product page (OrderFacts). They restate the
 * owner's FAQ answers in src/components/Faq.tsx: change both together.
 */
export const ORDER_TERMS = {
  minOrderFallback: 'حسب المنتج، اسألنا',
  leadTime: '7 إلى 10 أيام لأغلب المنتجات، بعد اعتماد التصميم ودفع العربون',
  payment: 'عربون 50% والباقي عند الاستلام (نقدًا، إنستاباي، فودافون كاش)',
  delivery: 'لكل المحافظات، وتكلفته على العميل حسب المحافظة',
  design: 'نصمم لك أو نعدّل تصميمك',
} as const;

/** Canonical production origin (Vercel). Used for canonical, og:url and structured data. */
export const SITE_URL = "https://elbarakaplast.com";
