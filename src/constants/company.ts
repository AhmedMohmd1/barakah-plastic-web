/**
 * Company facts shared across the site. Keep numbers here so they never drift
 * between sections (the hero, About and FactoryProof all quote them).
 */
export const FOUNDED_YEAR = 2011;

/** Full years in operation, computed so the claim never goes stale. */
export const yearsInBusiness = (now: Date = new Date()) => now.getFullYear() - FOUNDED_YEAR;

export const COMPANY_PHONE_DISPLAY = '01009923040';
export const COMPANY_PHONE_TEL = 'tel:+201009923040';
export const COMPANY_EMAIL = 'info@elbarkaplast.com';
export const WHATSAPP_URL = 'https://wa.me/201009923040';

export const COMPANY_ADDRESS = 'قليوب - طريق مصر اسكندرية الزراعي، المنطقة الصناعية الأولى';
export const COMPANY_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('قليوب المنطقة الصناعية الأولى')}`;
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
  design: 'نصمم لك أو نعدّل تصميمك',
} as const;

/** Canonical production origin (Vercel). Used for canonical, og:url and structured data. */
export const SITE_URL = "https://barakah-plastic-web.vercel.app";
