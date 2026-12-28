/**
 * The use-case pages (/uses/...) and guides (/guides/...): paths, link labels and search tags.
 * This list is light on purpose, because the home page and footer import it. The body copy is
 * in src/content/pages.ts, which only the page itself loads.
 * The routes, the prerender script and the sitemap all read this list, so a page added here
 * needs only its copy. Never change a published path without a redirect in vercel.json.
 */
export interface SitePage {
  path: string;
  kind: 'use' | 'guide';
  /** Link text in the footer, the home page and related links. */
  label: string;
  /** One line under the link on the home page. */
  summary: string;
  /** Search-result title (≤60 characters) and meta description (≤155). */
  seoTitle: string;
  seoDescription: string;
  /** Photo at the top of the page and in the sitemap; must have an entry in PRODUCT_IMAGE_ALTS. */
  image?: string;
  /** ISO dates for the guides' Article data. Change `modified` only when the copy changes. */
  published: string;
  modified: string;
}

export const SITE_PAGES: SitePage[] = [
  {
    path: '/uses/pharmacy-bags',
    kind: 'use',
    label: 'شنط الصيدليات',
    summary: 'اسم الصيدلية ورقم التوصيل على كل شنطة',
    seoTitle: 'شنط صيدليات مطبوعة باسم الصيدلية | البركة بلاست',
    seoDescription:
      'شنط بلاستيك مطبوعة باسم صيدليتك وشعارها، بلون أو عدة ألوان على وجه أو وجهين. من 50 كيلو، عينة مجانية قبل التنفيذ، وتوصيل لكل محافظات مصر.',
    image: '/images/صيدليات_الصيرفي_النسخة_النهائية.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/uses/clothing-store-bags',
    kind: 'use',
    label: 'شنط محلات الملابس',
    summary: 'شنط سوفت وقماش، وأكياس لتغليف القطع',
    seoTitle: 'شنط وأكياس محلات الملابس بشعارك | البركة بلاست',
    seoDescription:
      'كل ما يحتاجه محل الملابس من مصنع واحد: شنط سوفت مطبوعة، شنط قماش، أكياس سلوفان لتغليف القمصان، وأكياس زيبلوك. اطلب عرض سعر وعينة مجانية.',
    image: '/images/ROJADA_النسخة_النهائية.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/uses/online-store-packaging',
    kind: 'use',
    label: 'تغليف المتاجر الأونلاين',
    summary: 'أكياس بشعارك تبدأ من 100 قطعة',
    seoTitle: 'أكياس تغليف للمتاجر الأونلاين بشعارك | البركة بلاست',
    seoDescription:
      'غلّف طلبات متجرك الأونلاين بأكياس زيبلوك أو سلوفان بلاصق أو شنط مطبوع عليها شعارك. كميات تبدأ من 100 قطعة، وتوصيل لكل المحافظات.',
    image: '/images/ziplockBag.webp',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/guides/printed-bags-prices',
    kind: 'guide',
    label: 'أسعار الشنط المطبوعة',
    summary: 'ما الذي يحدد السعر، وكيف تقارن بين العروض',
    seoTitle: 'أسعار الشنط البلاستيك المطبوعة: ما الذي يحدد السعر؟',
    seoDescription:
      'سعر الشنط البلاستيك المطبوعة تحدده الخامة والسماكة والمقاس وألوان الطباعة والكمية. اعرف كل عامل، وكيف تقارن العروض وتقلل التكلفة قبل أن تطلب.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/guides/bags-per-kilo',
    kind: 'guide',
    label: 'الكيلو كام شنطة؟',
    summary: 'احسب عدد الشنط في الكيلو من المقاس والسماكة',
    seoTitle: 'الكيلو كام شنطة؟ احسب عدد الشنط البلاستيك في الكيلو',
    seoDescription:
      'حاسبة وجدول لعدد الشنط البلاستيك في الكيلو حسب المقاس والسماكة بالميكرون، لتعرف كم كيلو يحتاج محلك وتقارن عروض الأسعار بالشنطة لا بالكيلو.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
  {
    path: '/guides/soft-vs-plastic-vs-cloth-bags',
    kind: 'guide',
    label: 'سوفت أم بلاستيك أم قماش؟',
    summary: 'مقارنة سريعة لتختار الأنسب لمحلك',
    seoTitle: 'الفرق بين الشنط السوفت والبلاستيك والقماش | البركة بلاست',
    seoDescription:
      'شنط سوفت أم بلاستيك أم قماش؟ مقارنة في المظهر والملمس وإعادة الاستخدام وأقل كمية وطريقة التسعير، لتختار الأنسب لمحلك قبل طباعة شعارك.',
    published: '2026-12-26',
    modified: '2026-12-26',
  },
];

export const USE_PAGES = SITE_PAGES.filter((p) => p.kind === 'use');
export const GUIDE_PAGES = SITE_PAGES.filter((p) => p.kind === 'guide');

export const getSitePage = (path: string): SitePage | undefined => SITE_PAGES.find((p) => p.path === path);

/** The one English page (src/pages/English.tsx). Not in SITE_PAGES, whose readers are all Arabic. */
export const ENGLISH_PATH = '/en';
