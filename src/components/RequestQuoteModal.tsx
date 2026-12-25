import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Loader2, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormField } from '@/components/ui/form-field';
import { useForm } from '@/hooks/useForm';
import { PRODUCTS, PRODUCT_IMAGE_FALLBACK, PRODUCT_OTHER_OPTION } from "@/constants/products";
import { LEAD_FORM_ENDPOINT } from "@/constants/contact";
import { trackEvent } from "@/utils/analytics";
import { leadWhatsAppUrl, newLeadId, toastLeadFailed, type Lead } from "@/utils/lead";
import { normalizePhone } from "@/utils/validation";
import { LEAD_LABELS, LEAD_MESSAGES, LEAD_PLACEHOLDERS } from "@/constants/leadForm";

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
  const [honeypot, setHoneypot] = useState('');
  // One id per lead: kept while the visitor retries a failed send, cleared on success and on each open.
  const leadIdRef = useRef<string | null>(null);

  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSelectChange,
    handleSubmit,
    updateFormData,
    setErrors,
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
    fieldLabels: { name: LEAD_LABELS.name },
    requiredMessages: { product: LEAD_MESSAGES.productRequired, name: LEAD_MESSAGES.nameRequired },
    idPrefix: ID_PREFIX,
    endpoint: LEAD_FORM_ENDPOINT,
    successMessage: LEAD_MESSAGES.success,
    errorMessage: LEAD_MESSAGES.failure,
    errorToast: (message, submitted) => toastLeadFailed(message, submitted as unknown as Lead),
    onSuccess: () => {
      // Bots that fill the honeypot get a success reply too; don't count them.
      if (!honeypot.trim()) trackEvent('generate_lead');
      leadIdRef.current = null;
      setHoneypot('');
      onClose();
    }
  });

  // Remember what opened the modal so focus can return there on close
  // (the modal is controlled, so Radix has no DialogTrigger to restore focus to).
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Capture the opener in a layout effect: it runs before Radix's (passive) focus-scope
  // effect moves focus into the dialog, so activeElement is still the trigger here.
  useLayoutEffect(() => {
    if (isOpen) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
  }, [isOpen]);

  // On every open: scope the product to this modal's context (a product, or none for
  // the generic picker) and clear errors left over from a previous attempt.
  useEffect(() => {
    if (!isOpen) return;
    updateFormData({ product: productName || '' });
    setErrors({});
    leadIdRef.current = null;
  }, [isOpen, productName]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = (e: React.FormEvent) => {
    leadIdRef.current ??= newLeadId();
    const lead: Lead = {
      source: 'quote',
      leadId: leadIdRef.current,
      pagePath: window.location.pathname,
      name: formData.name,
      company: formData.company,
      phone: normalizePhone(formData.phone),
      email: formData.email,
      product: formData.product,
      quantity: formData.quantity,
      size: formData.size,
      message: formData.note,
      website: honeypot,
    };
    handleSubmit(e, { ...lead });
  };

  // Carries whatever the visitor has typed so far, so switching to WhatsApp loses nothing.
  const whatsappHref = leadWhatsAppUrl({
    source: 'quote',
    name: formData.name,
    company: formData.company,
    phone: formData.phone,
    email: formData.email,
    product: formData.product,
    quantity: formData.quantity,
    size: formData.size,
    message: formData.note,
  });

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir="rtl"
        onCloseAutoFocus={(e) => {
          const target = returnFocusRef.current;
          if (target && document.contains(target)) {
            e.preventDefault();
            target.focus();
          }
        }}
        className="w-[calc(100%-1.5rem)] sm:max-w-lg rounded-2xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain p-5 sm:p-6"
      >
        <DialogHeader className="text-right sm:text-right space-y-2 pl-10">
          <span className="eyebrow !mb-0" aria-hidden="true">البركة بلاست</span>
          <DialogTitle className="font-cairo text-2xl font-bold leading-snug text-foreground">طلب عرض سعر</DialogTitle>
          <DialogDescription className="text-right text-base leading-relaxed">
            أخبرنا بالمنتج والكمية، وسنرسل لك عرض سعر مفصلًا.
          </DialogDescription>
        </DialogHeader>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-3 top-3 h-11 w-11 rounded-full"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <p className="text-sm text-muted-foreground">{LEAD_MESSAGES.requiredNote}</p>
          {/* Honeypot: hidden from people; bots that fill it are dropped by /api/lead. */}
          <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {productName ? (
            <div className="flex items-center gap-4 rounded-xl bg-muted p-3">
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
                <p className="font-bold text-primary">{productName}</p>
                <p className="text-sm text-muted-foreground">طلب عرض سعر لهذا المنتج</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`${ID_PREFIX}product`} className="block text-sm font-bold">
                {LEAD_LABELS.product}<span className="text-destructive" aria-hidden="true"> *</span>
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
                  <SelectValue placeholder={LEAD_PLACEHOLDERS.productPicker} />
                </SelectTrigger>
                <SelectContent dir="rtl" className="text-right">
                  {PRODUCTS.map((product) => (
                    <SelectItem key={product.id} value={product.name} className="text-right">
                      {product.name}
                    </SelectItem>
                  ))}
                  <SelectItem value={PRODUCT_OTHER_OPTION} className="text-right">{PRODUCT_OTHER_OPTION}</SelectItem>
                </SelectContent>
              </Select>
              {errors.product && (
                <p id={`${ID_PREFIX}product-error`} className="text-sm text-destructive" role="alert">{errors.product}</p>
              )}
            </div>
          )}

          {/* Required contact fields first, then the order details, then optional fields. */}
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="name"
              label={LEAD_LABELS.name}
              value={formData.name}
              onChange={handleChange}
              required
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="name"
            />
            <FormField
              type="tel"
              name="phone"
              label={LEAD_LABELS.phone}
              value={formData.phone}
              onChange={handleChange}
              required
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="tel"
              inputMode="tel"
              placeholder={LEAD_PLACEHOLDERS.phone}
              className="text-left"
              dir="ltr"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="quantity"
              label={LEAD_LABELS.quantity}
              value={formData.quantity}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder={LEAD_PLACEHOLDERS.quantity}
            />
            <FormField
              type="text"
              name="size"
              label={LEAD_LABELS.size}
              value={formData.size}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder={LEAD_PLACEHOLDERS.size}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="company"
              label={LEAD_LABELS.company}
              value={formData.company}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="organization"
            />
            <FormField
              type="email"
              name="email"
              label={LEAD_LABELS.email}
              value={formData.email}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="email"
            />
          </div>

          <FormField
            type="textarea"
            name="note"
            label={LEAD_LABELS.details}
            value={formData.note}
            onChange={handleChange}
            errors={errors}
            idPrefix={ID_PREFIX}
            rows={2}
            placeholder={LEAD_PLACEHOLDERS.details}
          />

          {/* Sticky so the submit button stays in reach on phones, where the form is taller than the screen. */}
          <div className="sticky -bottom-5 sm:-bottom-6 z-10 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 space-y-3 border-t border-border bg-background px-5 sm:px-6 pt-3 pb-5 sm:pb-6">
            <button type="submit" className="btn-cta w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {LEAD_MESSAGES.sending}
                </span>
              ) : (
                LEAD_MESSAGES.submit
              )}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              أو أرسل طلبك على واتساب
            </a>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RequestQuoteModal;
