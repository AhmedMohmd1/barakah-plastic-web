import { CLOTH_BAG_PRICES, formatPrice } from '@/constants/clothBagPrices';
import { bagsPerKilo, sizeText } from '@/utils/bagWeight';
import type { ContentTable } from './types';

export const clothPriceTable: ContentTable = {
  caption: 'أسعار شنط القماش غير المنسوج المطبوعة (ديسمبر 2026)',
  head: ['المقاس (سم)', 'سعر القطعة بالجنيه'],
  rows: CLOTH_BAG_PRICES.map((p) => [sizeText(p.width, p.height), formatPrice(p.price)]),
  note: 'الأسعار شاملة الطباعة بلون واحد على وجه واحد، وأقل كمية 100 قطعة. اسألنا عن السعر الحالي وعن الطباعة بأكثر من لون.',
};

const SIZES = [[20, 30], [25, 35], [30, 40], [35, 45], [40, 50]] as const;
const MICRONS = [40, 50, 60, 80] as const;

export const bagsPerKiloTable: ContentTable = {
  caption: 'عدد الشنط التقريبي في الكيلو حسب المقاس وسماكة الوجه الواحد',
  head: ['المقاس (سم)', ...MICRONS.map((m) => `${m} ميكرون`)],
  rows: SIZES.map(([w, h]) => [sizeText(w, h), ...MICRONS.map((m) => String(bagsPerKilo(w, h, m)))]),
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
    ['أقل كمية', '50 كيلو', '50 كيلو', '100 قطعة'],
    ['الأنسب لـ', 'الصيدليات والبيع اليومي', 'الملابس والأحذية', 'الهدايا والمشتريات الأعلى قيمة'],
  ],
};
