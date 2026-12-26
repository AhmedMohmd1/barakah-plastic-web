/** Neutral image shown if a product photo fails to load — never leave a broken tile. */
export const PRODUCT_IMAGE_FALLBACK = "/placeholder.svg";

// \u200E (left-to-right mark) around × keeps sizes reading 16×23 in RTL text instead of 23×16.
export const PRODUCTS = [
  {
    id: 1,
    slug: "printed-plastic-bags",
    seoTitle: "شنط بلاستيك مطبوعة بشعارك بالجملة | البركة بلاست",
    seoDescription:
      "شنط بلاستيك مطبوعة باسم محلك وشعارك، خامة بيور أو مخلوطة، طباعة ديجيتال أو فلكسو على وجه أو وجهين. من 50 كيلو، وتجهيز خلال 7 إلى 10 أيام.",
    minOrder: "50 كيلو",
    name: "شنط بلاستيك مطبوعة بشعارك",
    description:
      "شنط بلاستيك متينة بطباعة شعارك على وجه أو وجهين. كل عميل يخرج من محلك يحمل اسمك معه.",
    image: "/images/01_شنط_مطبوعة_بشعارك_1x1.webp",
    images: [
      "/images/plasticbag2.webp",
      "/images/صيدليات_الصيرفي_النسخة_النهائية.webp",
    ],
    specifications: [
      {
        name: "المادة",
        value: "بلاستيك عالي الجودة: خامة بيور (بِكر) أو مخلوطة حسب الطلب",
      },
      { name: "المقاسات", value: "أحجام متعددة حسب الطلب" },
      {
        name: "السماكة",
        value:
          "نعمل بالسماكة المناسبة لكل عميل حسب البراند، ومتوفر بسماكات مختلفة حسب الطلب",
      },
      {
        name: "الطباعة",
        value: "طباعة ديجيتال أو فلكسو بدقة عالية (وجه واحد أو وجهين)",
      },
      {
        name: "الاستخدام المقترح",
        value: "متاجر وعلامات تجارية تريد طباعة شعارها الخاص",
      },
    ],
    // rating: 4.8,
    // reviewCount: "24 تقييم"
  },
  {
    id: 2,
    slug: "soft-bags",
    seoTitle: "شنط سوفت مطبوعة لمحلات الملابس بالجملة | البركة بلاست",
    seoDescription:
      "شنط سوفت ناعمة لمحلات الملابس والأحذية مطبوع عليها شعارك، بمقاسات صغير ومتوسط وكبير. من 50 كيلو، مع توصيل لكل المحافظات.",
    minOrder: "50 كيلو",
    name: "شنط سوفت لمحلات الملابس",
    description:
      "شنط ناعمة بمظهر راقٍ لمحلات الملابس، تعطي محلك صورة أفضل من أول نظرة.",
    image: "/images/softbagsCover.webp",
    images: [
      "/images/softbagsCover.webp",
      "/images/softbag2.webp",
      // "/images/softBag1.webp",
      "/images/ROJADA_النسخة_النهائية.webp",
    ],
    specifications: [
      { name: "المادة", value: "خامة بلاستيك منخفضة الكثافة (LDPE)" },
      { name: "المقاسات", value: "صغير، متوسط، كبير" },
      { name: "الطباعة", value: "طباعة شعارك بلون واحد أو عدة ألوان، على وجه أو وجهين" },
      { name: "الاستخدام المقترح", value: "محلات الملابس والأزياء" },
    ],
    // rating: 4.6,
    // reviewCount: "18 تقييم"
  },
  {
    id: 3,
    slug: "cloth-bags",
    seoTitle: "شنط قماش غير منسوج مطبوعة بالجملة | البركة بلاست",
    seoDescription:
      "شنط قماش غير منسوج بمقبض مفرغ مطبوع عليها شعارك، تتحمل من 10 إلى 15 كيلو وتُغسل، من 16\u200E×\u200E23 إلى 50\u200E×\u200E60 سم. اطلب من 100 قطعة، مع توصيل لكل محافظات مصر.",
    minOrder: "100 قطعة",
    name: "شنط قماش غير منسوج مطبوعة",
    description:
      "شنط قماش غير منسوج بمقبض مفرغ، قابلة للغسيل وإعادة الاستخدام، يحتفظ بها عميلك فيبقى شعارك أمامه لفترة طويلة.",
    image: "/images/canvas.webp",
    images: [
      "/images/canvas.webp",
      "/images/canvas2.webp",
      "/images/cloth-bags-price-list-2026-12.webp",
    ],
    specifications: [
      { name: "المادة", value: "قماش غير منسوج" },
      { name: "المقبض", value: "مقبض مفرغ" },
      { name: "المقاسات", value: "15 مقاسًا، من 16\u200E×\u200E23 إلى 50\u200E×\u200E60 سم" },
      { name: "السعة", value: "من 10 إلى 15 كيلو" },
      {
        name: "الطباعة",
        value:
          "طباعة شعارك بلون واحد أو عدة ألوان، على وجه أو وجهين. أسعار القائمة للون واحد على وجه واحد",
      },
      { name: "إعادة الاستخدام", value: "قابلة للغسيل وإعادة الاستخدام" },
      { name: "الاستخدام المقترح", value: "التسوق اليومي وحمل المشتريات" },
    ],
    // rating: 4.9,
    // reviewCount: "32 تقييم"
  },
  {
    id: 4,
    slug: "cellophane-bags",
    seoTitle: "أكياس سلوفان بلاصق مطبوعة بالجملة | البركة بلاست",
    seoDescription:
      "أكياس سلوفان شفافة بشريط لاصق لتغليف الملابس والهدايا والمنتجات الصغيرة، مع طباعة شعارك. من 100 كيلو، وتجهيز خلال 7 إلى 10 أيام.",
    minOrder: "100 كيلو",
    name: "أكياس سلوفان بشريط لاصق",
    description:
      "أكياس سلوفان شفافة بشريط لاصق، تعرض منتجك بوضوح وتغلقه بإحكام. مناسبة لتغليف الملابس والقمصان والهدايا والمنتجات الصغيرة.",
    image: "/images/solfan1.webp",
    images: ["/images/solfan1.webp", "/images/solfan2.webp"],
    specifications: [
      { name: "المادة", value: "سلوفان شفاف عالي الوضوح" },
      { name: "الطباعة", value: "طباعة شعارك بلون واحد أو عدة ألوان، على وجه أو وجهين" },
      { name: "الإغلاق", value: "شريط لاصق قوي" },
      { name: "الاستخدام المقترح", value: "تغليف الملابس والقمصان والهدايا والمنتجات الصغيرة" },
    ],
    // rating: 4.7,
    // reviewCount: "15 تقييم"
  },
  {
    id: 5,
    slug: "ziplock-bags",
    seoTitle: "أكياس زيبلوك بسحاب مطبوعة بالجملة | البركة بلاست",
    seoDescription:
      "أكياس زيبلوك بسحاب تُفتح وتُغلق أكثر من مرة، لحفظ الطعام والملابس والمنتجات، بمقاسات صغير ومتوسط وكبير وطباعة شعارك. اطلب من 100 قطعة.",
    minOrder: "100 قطعة",
    name: "أكياس زيبلوك بسحاب",
    description:
      "أكياس بسحاب تُفتح وتُغلق أكثر من مرة، لحفظ الطعام والملابس والمنتجات بشكل مرتب، بأحجام مختلفة.",
    image: "/images/ziplock-bag-2.webp",
    images: [
      "/images/ziplock-bag-2.webp",
      "/images/ziplockBag.webp",
      "/images/ziplockBag1.webp",
    ],
    specifications: [
      { name: "المقاسات", value: "صغير، متوسط، كبير" },
      { name: "الطباعة", value: "طباعة شعارك بلون واحد أو عدة ألوان، على وجه أو وجهين" },
      { name: "الإغلاق", value: "سحاب يُفتح ويُغلق أكثر من مرة" },
      {
        name: "الاستخدام المقترح",
        value: "حفظ الطعام والملابس والمنتجات في المنزل أو المتجر",
      },
    ],
    // rating: 4.5,
    // reviewCount: "21 تقييم"
  },
];

export type ProductType = (typeof PRODUCTS)[number];

/**
 * What each gallery photo shows, for its alt text. Describe the bag, not the client:
 * the logos on these samples belong to customers. Add an entry for every new photo.
 */
export const PRODUCT_IMAGE_ALTS: Record<string, string> = {
  "/images/01_شنط_مطبوعة_بشعارك_1x1.webp": "شنطة بلاستيك بيضاء بيد مقصوصة، مطبوع عليها شعار صيدلية بالأخضر",
  "/images/plasticbag2.webp": "شنطة بلاستيك بيضاء بيد مقصوصة، مطبوع عليها شعار محل بالبنفسجي",
  "/images/صيدليات_الصيرفي_النسخة_النهائية.webp": "شنطة بلاستيك بيضاء مطبوع عليها شعار صيدلية بالأخضر والأزرق",
  "/images/softbagsCover.webp": "شنطة سوفت صفراء بيد سوداء، مطبوع عليها شعار محل",
  "/images/softbag2.webp": "شنطة سوفت شفافة بيد سوداء، مطبوع عليها شعار محل أحذية بالأسود",
  "/images/ROJADA_النسخة_النهائية.webp": "شنطة سوفت بيضاء بيد مدمجة، مطبوع عليها شعار محل ملابس",
  "/images/canvas.webp": "شنطة قماش بيضاء بيد مقصوصة، مطبوع عليها شعار شركة",
  "/images/canvas2.webp": "شنطة قماش بيضاء من الأمام، مطبوع عليها شعار شركة وبيانات التواصل",
  "/images/cloth-bags-price-list-2026-12.webp":
    "قائمة مقاسات وأسعار شنط القماش غير المنسوج بمقبض مفرغ، مطبوعة لون واحد على وجه واحد: من 7.85 للقطعة مقاس 16×23 إلى 16.50 للقطعة مقاس 50×60",
  "/images/solfan1.webp": "أكياس سلوفان شفافة بشريط لاصق، أحدها يغلّف قميصًا",
  "/images/solfan2.webp": "رصة أكياس سلوفان شفافة وقميص مغلّف في كيس منها",
  "/images/ziplock-bag-2.webp": "كيس زيبلوك أبيض بسحاب",
  "/images/ziplockBag.webp": "ملابس مطوية داخل أكياس زيبلوك شفافة بسحاب",
  "/images/ziplockBag1.webp": "أكياس زيبلوك شفافة بسحاب",
};

/**
 * Gallery images with text that must stay whole (price lists). The desktop gallery crops
 * photos to a square; these are fitted inside it instead.
 */
export const UNCROPPED_IMAGES: ReadonlySet<string> = new Set([
  "/images/cloth-bags-price-list-2026-12.webp",
]);

/** Picker value for "other / several products", shared by the quote modal and the Contact form. */
export const PRODUCT_OTHER_OPTION = "أخرى / أكثر من منتج";
