/**
 * Copy shared by the two lead forms (the Contact section and the quote modal), so a buyer
 * sees the same labels, hints and messages whichever button they pressed.
 * Optional fields say so in the label (a placeholder disappears once the buyer types).
 */
export const LEAD_LABELS = {
  name: 'الاسم',
  phone: 'رقم الهاتف',
  product: 'المنتج',
  productOptional: 'المنتج (اختياري)',
  quantity: 'الكمية (اختياري)',
  size: 'المقاس أو السماكة (اختياري)',
  company: 'اسم الشركة أو المحل (اختياري)',
  email: 'البريد الإلكتروني (اختياري)',
  /** The Contact form's details field: required until order-hub accepts an empty message. */
  details: 'تفاصيل الطلب',
  /** The quote modal's details field, which is optional. */
  detailsOptional: 'تفاصيل إضافية (اختياري)',
} as const;

export const LEAD_PLACEHOLDERS = {
  phone: '01012345678',
  productPicker: 'اختر المنتج',
  quantity: 'مثال: 100 كيلو أو 5000 شنطة',
  size: 'مثال: 30×40 سم',
  details: 'مثال: طباعة بلونين على وجه واحد، والشعار في المنتصف',
} as const;

export const LEAD_MESSAGES = {
  requiredNote: 'الحقول المعلَّمة بـ * مطلوبة.',
  nameRequired: 'يرجى إدخال الاسم',
  productRequired: 'يرجى اختيار المنتج',
  detailsRequired: 'اكتب تفاصيل طلبك: النوع والكمية والطباعة',
  validation: 'بعض الحقول تحتاج تصحيحًا. راجع الرسالة تحت كل حقل.',
  success: 'وصلنا طلبك. سنتواصل معك بعرض السعر خلال ساعات العمل.',
  failure: 'تعذّر إرسال الطلب. أرسله لنا على واتساب بضغطة واحدة.',
  sending: 'جاري الإرسال…',
} as const;
