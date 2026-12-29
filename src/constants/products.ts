/** Neutral image shown if a product photo fails to load — never leave a broken tile. */
export const PRODUCT_IMAGE_FALLBACK = "/placeholder.svg";

/**
 * The catalog without its words: ids, URL slugs and photos, the same in both languages.
 * Names, descriptions and specifications are in src/content/ar/products.ts and
 * src/content/en/products.ts; components read the merged list from useLocale().products.
 */
export const PRODUCTS = [
  {
    id: 1,
    slug: "printed-plastic-bags",
    image: "/images/01_شنط_مطبوعة_بشعارك_1x1.webp",
    images: [
      "/images/plasticbag2.webp",
      "/images/صيدليات_الصيرفي_النسخة_النهائية.webp",
    ],
  },
  {
    id: 2,
    slug: "soft-bags",
    image: "/images/softbagsCover.webp",
    images: [
      "/images/softbagsCover.webp",
      "/images/softbag2.webp",
      "/images/ROJADA_النسخة_النهائية.webp",
    ],
  },
  {
    id: 3,
    slug: "cloth-bags",
    image: "/images/canvas.webp",
    images: [
      "/images/canvas.webp",
      "/images/canvas2.webp",
      "/images/cloth-bags-price-list-2026-12.webp",
    ],
  },
  {
    id: 4,
    slug: "cellophane-bags",
    image: "/images/solfan1.webp",
    images: [
      "/images/solfan1.webp",
      "/images/solfan2.webp",
    ],
  },
  {
    id: 5,
    slug: "ziplock-bags",
    image: "/images/ziplock-bag-2.webp",
    images: [
      "/images/ziplock-bag-2.webp",
      "/images/ziplockBag.webp",
      "/images/ziplockBag1.webp",
    ],
  },
] as const;

export type ProductSlug = (typeof PRODUCTS)[number]["slug"];
export type ProductImage =
  | (typeof PRODUCTS)[number]["image"]
  | (typeof PRODUCTS)[number]["images"][number];

/**
 * The product names sent to order-hub, from both languages, so the team sees one name per
 * product. They are also the Arabic display names. English visitors see the English name.
 */
export const PRODUCT_LEAD_NAMES: Record<ProductSlug, string> = {
  "printed-plastic-bags": "شنط بلاستيك مطبوعة بشعارك",
  "soft-bags": "شنط سوفت لمحلات الملابس",
  "cloth-bags": "شنط قماش غير منسوج مطبوعة",
  "cellophane-bags": "أكياس سلوفان بشريط لاصق",
  "ziplock-bags": "أكياس زيبلوك بسحاب",
};

/** Picker value for "other / several products", sent to order-hub from both languages. */
export const PRODUCT_OTHER_OPTION = "أخرى / أكثر من منتج";

/**
 * Gallery images with text that must stay whole (price lists). The desktop gallery crops
 * photos to a square; these are fitted inside it instead.
 */
export const UNCROPPED_IMAGES: ReadonlySet<string> = new Set([
  "/images/cloth-bags-price-list-2026-12.webp",
]);
