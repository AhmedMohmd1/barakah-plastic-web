import React, { useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Loader2, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormField } from '@/components/ui/form-field';
import { useForm } from '@/hooks/useForm';
import { PRODUCTS, PRODUCT_IMAGE_FALLBACK } from "@/constants/products";
import { LEAD_FORM_ENDPOINT } from "@/constants/contact";
import { WHATSAPP_URL } from "@/constants/company";

interface RequestQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** When set, the modal is scoped to a single product: it preselects that
   *  product and shows its thumbnail instead of the product picker. */
  productName?: string;
  productImage?: string;
}

/** Field ids are prefixed so they never collide with the Contact form's ids on the same page. */
const ID_PREFIX = 'quote-';

const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({ isOpen, onClose, productName, productImage }) => {
  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSelectChange,
    handleSubmit,
    updateFormData,
  } = useForm({
    initialData: {
      product: '',
      name: '',
      company: '',
      phone: '',
      email: '',
      quantity: '',
      size: '',
      note: '',
    },
    validationSchema: {
      product: 'required',
      name: 'required',
      phone: 'phone',
      email: 'email',
    },
    fieldLabels: { name: 'الاسم' },
    requiredMessages: { product: 'يرجى اختيار المنتج' },
    idPrefix: ID_PREFIX,
    endpoint: LEAD_FORM_ENDPOINT,
    successMessage: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً',
    errorMessage: 'تعذّر إرسال الطلب. تحقق من الاتصال وحاول مرة أخرى، أو راسلنا على واتساب',
    onSuccess: onClose
  });

  // Preselect the product when the modal is opened for a specific one.
  useEffect(() => {
    if (isOpen && productName) {
      updateFormData({ product: productName });
    }
  }, [isOpen, productName]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = (e: React.FormEvent) => {
    handleSubmit(e, {
      "الأسم": formData.name,
      "اسم الشركة": formData.company || '',
      "رقم التليفون": formData.phone,
      "البريد الالكتروني": formData.email || '',
      "الموضوع": formData.product,
      "الكمية المطلوبة": formData.quantity || '',
      "المقاس أو السماكة": formData.size || '',
      "الرسالة": formData.note || ''
    });
  };

  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `مرحبًا، أريد عرض سعر${formData.product ? ` لـ ${formData.product}` : ''}`
  )}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir="rtl"
        className="w-[calc(100%-1.5rem)] sm:max-w-lg rounded-2xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain p-5 sm:p-6"
      >
        <DialogHeader className="text-right sm:text-right space-y-1 pl-10">
          <DialogTitle className="text-xl font-cairo">طلب عرض سعر</DialogTitle>
          <DialogDescription className="text-right">
            أخبرنا بالمنتج والكمية، وسنرسل لك عرض سعر مفصلًا.
          </DialogDescription>
        </DialogHeader>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-3 top-3 h-10 w-10 rounded-full"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {productName ? (
            <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/40 p-3">
              <img
                src={productImage || PRODUCT_IMAGE_FALLBACK}
                alt=""
                className="h-14 w-14 shrink-0 rounded-lg object-cover bg-muted"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.indexOf(PRODUCT_IMAGE_FALLBACK) === -1) img.src = PRODUCT_IMAGE_FALLBACK;
                }}
              />
              <div>
                <p className="font-semibold text-primary">{productName}</p>
                <p className="text-sm text-muted-foreground">طلب عرض سعر لهذا المنتج</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`${ID_PREFIX}product`} className="block text-sm font-medium">
                المنتج<span className="text-destructive" aria-hidden="true"> *</span>
              </label>
              <Select value={formData.product} onValueChange={(value) => handleSelectChange(value, 'product')}>
                <SelectTrigger
                  id={`${ID_PREFIX}product`}
                  aria-required="true"
                  aria-invalid={errors.product ? true : undefined}
                  aria-describedby={errors.product ? `${ID_PREFIX}product-error` : undefined}
                  className={`modern-input text-right ${errors.product ? 'border-destructive' : ''}`}
                  dir="rtl"
                >
                  <SelectValue placeholder="اختر المنتج" />
                </SelectTrigger>
                <SelectContent dir="rtl" className="text-right">
                  {PRODUCTS.map((product) => (
                    <SelectItem key={product.id} value={product.name} className="text-right">
                      {product.name}
                    </SelectItem>
                  ))}
                  <SelectItem value="أخرى" className="text-right">أخرى / أكثر من منتج</SelectItem>
                </SelectContent>
              </Select>
              {errors.product && (
                <p id={`${ID_PREFIX}product-error`} className="text-sm text-destructive" role="alert">{errors.product}</p>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="name"
              label="الاسم"
              value={formData.name}
              onChange={handleChange}
              required
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="name"
            />
            <FormField
              type="text"
              name="company"
              label="اسم الشركة أو المحل"
              value={formData.company}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="organization"
              placeholder="اختياري"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="tel"
              name="phone"
              label="رقم الهاتف"
              value={formData.phone}
              onChange={handleChange}
              required
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="tel"
              inputMode="tel"
              placeholder="01012345678"
              className="text-left"
              dir="ltr"
            />
            <FormField
              type="email"
              name="email"
              label="البريد الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="email"
              placeholder="اختياري"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="quantity"
              label="الكمية المطلوبة"
              value={formData.quantity}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder="مثال: 5000 قطعة"
            />
            <FormField
              type="text"
              name="size"
              label="المقاس أو السماكة"
              value={formData.size}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder="إن وجد"
            />
          </div>

          <FormField
            type="textarea"
            name="note"
            label="ملاحظات"
            value={formData.note}
            onChange={handleChange}
            errors={errors}
            idPrefix={ID_PREFIX}
            rows={2}
            placeholder="ألوان الطباعة، مكان الشعار، موعد تحتاجه…"
          />

          <div className="pt-2 space-y-3">
            <Button
              type="submit"
              className="w-full bg-secondary hover:bg-secondary-dark text-secondary-foreground rounded-xl text-base font-bold py-5"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  جاري الإرسال...
                </span>
              ) : (
                'أرسل طلب التسعير'
              )}
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-secondary-ink hover:bg-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              تفضّل الرد السريع؟ راسلنا على واتساب
            </a>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RequestQuoteModal;
