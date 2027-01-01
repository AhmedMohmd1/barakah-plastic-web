import { CLOTH_BAG_MIN_PIECES, CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import { minimumsIn } from '@/content/minimums';
import type { ContentTable } from '@/content/types';
import { bagsPerKilo, sizeText, TABLE_MICRONS, TABLE_SIZES } from '@/utils/bagWeight';
import { local } from './local';

/** The month the prices last changed. */
export const { clothPriceMonth } = local;

const { min } = minimumsIn('ar');

const priceOf = (p: (typeof CLOTH_BAG_PRICES)[number]) => `${formatPrice(p.price)} جنيه للمقاس ${p.width}×${p.height} سم`;
export const cheapestClothBag = priceOf(CLOTH_BAG_PRICES[0]);
export const dearestClothBag = priceOf(CLOTH_BAG_PRICES[CLOTH_BAG_PRICES.length - 1]);

export const clothPriceTable: ContentTable = {
  caption: `أسعار شنط القماش غير المنسوج المطبوعة (${clothPriceMonth})`,
  head: ['المقاس (سم)', 'سعر القطعة بالجنيه'],
  rows: CLOTH_BAG_PRICES.map((p) => [sizeText(p.width, p.height), formatPrice(p.price)]),
  note: `الأسعار شاملة الطباعة بلون واحد على وجه واحد، وأقل كمية ${CLOTH_BAG_MIN_PIECES} قطعة. اسألنا عن السعر الحالي وعن الطباعة بأكثر من لون.`,
};

export const bagsPerKiloTable: ContentTable = {
  caption: 'عدد الشنط التقريبي في الكيلو حسب المقاس وسماكة الوجه الواحد',
  head: ['المقاس (سم)', ...TABLE_MICRONS.map((m) => `${m} ميكرون`)],
  rows: TABLE_SIZES.map(([w, h]) => [sizeText(w, h), ...TABLE_MICRONS.map((m) => String(bagsPerKilo(w, h, m)))]),
  note: 'أرقام محسوبة لشنطة مسطحة بدون دخلة جانبية أو يد مركّبة. العدد الفعلي يختلف قليلًا، ونؤكده لك مع عرض السعر.',
};

export const bagTypesTable: ContentTable = {
  caption: 'مقارنة بين الشنط البلاستيك والسوفت والقماش',
  head: ['المقارنة', 'بلاستيك مطبوعة', 'سوفت', 'قماش غير منسوج'],
  rows: [
    ['الخامة', 'بلاستيك بيور أو مخلوط', 'بلاستيك منخفض الكثافة (LDPE)', 'قماش غير منسوج'],
    ['المظهر والملمس', 'عملية وخفيفة', 'ناعمة وأكثر أناقة', 'ملمس قماش، غير لامعة'],
    ['إعادة الاستخدام', 'محدودة', 'ممكنة', 'الأفضل، تُستخدم أكثر من مرة'],
    ['التسعير', 'بالكيلو', 'بالكيلو', 'بالقطعة'],
    ['أقل كمية', min('printed-plastic-bags'), min('soft-bags'), min('cloth-bags')],
    ['الأنسب لـ', 'الصيدليات والبيع اليومي', 'الملابس والأحذية', 'الهدايا والمشتريات الأعلى قيمة'],
  ],
};
