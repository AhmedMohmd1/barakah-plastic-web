import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Loader2, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormField } from '@/components/ui/form-field';
import { RichTextField } from '@/components/ui/rich-text-field';
import { useForm } from '@/hooks/useForm';
import { useProductNames } from "@/hooks/useProductNames";
import { useLocale } from "@/i18n/useLocale";
import type { Product } from "@/types/product";
import { PRODUCT_IMAGE_FALLBACK } from "@/constants/products";
import { LEAD_FORM_ENDPOINT } from "@/constants/contact";
import { trackEvent } from "@/utils/analytics";
import { leadWhatsAppUrl, newLeadId, toastLeadFailed, type Lead } from "@/utils/lead";
import { normalizePhone } from "@/utils/validation";

interface RequestQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** When set, the modal is scoped to a single product: it preselects that
   *  product and shows its thumbnail instead of the product picker. */
  product?: Product;
}

/** Field ids are prefixed so they never collide with the Contact form's ids on the same page. */
const ID_PREFIX = 'quote-';

const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({ isOpen, onClose, product }) => {
  const { t, dir, company } = useLocale();
  const { options: productOptions, displayName: productName } = useProductNames();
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
      note: 'details',
    },
    requiredMessages: { product: 'form.errors.productRequired', name: 'form.errors.nameRequired' },
    idPrefix: ID_PREFIX,
    endpoint: LEAD_FORM_ENDPOINT,
    successMessage: t('form.success'),
    errorMessage: t('form.failure'),
    validationMessage: t('form.validation'),
    errorToast: (message, submitted) => toastLeadFailed(message, submitted as unknown as Lead, { t, productName }),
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
    updateFormData({ product: product?.leadName ?? '' });
    setErrors({});
    leadIdRef.current = null;
  }, [isOpen, product?.id]); // eslint-disable-line react-hooks/exhaustive-deps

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
  }, { t, productName });

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir={dir}
        onCloseAutoFocus={(e) => {
          const target = returnFocusRef.current;
          if (target && document.contains(target)) {
            e.preventDefault();
            target.focus();
          }
        }}
        className="w-[calc(100%-1.5rem)] sm:max-w-lg rounded-2xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain scroll-pb-40 p-5 sm:p-6"
      >
        <DialogHeader className="text-start sm:text-start space-y-2 pe-10">
          <span className="eyebrow !mb-0" aria-hidden="true">{company.name}</span>
          <DialogTitle className="font-cairo text-2xl font-bold leading-snug text-foreground">{t('quote.title')}</DialogTitle>
          <DialogDescription className="text-start text-base leading-relaxed">
            {t('quote.intro')}
          </DialogDescription>
        </DialogHeader>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label={t('quote.close')}
          className="absolute end-3 top-3 h-11 w-11 rounded-full"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <p className="text-sm text-muted-foreground">{t('form.requiredNote')}</p>
          {/* Honeypot: hidden from people; bots that fill it are dropped by /api/lead. */}
          <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {product ? (
            <div className="flex items-center gap-4 rounded-xl bg-muted p-3">
              <img
                src={product.image}
                alt=""
                className="h-14 w-14 shrink-0 rounded-lg object-cover bg-muted"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.indexOf(PRODUCT_IMAGE_FALLBACK) === -1) img.src = PRODUCT_IMAGE_FALLBACK;
                }}
              />
              <div>
                <p className="font-bold text-primary">{product.name}</p>
                <p className="text-sm text-muted-foreground">{t('quote.forThisProduct')}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`${ID_PREFIX}product`} className="block text-sm font-bold">
                {t('form.labels.product')}<span className="text-destructive" aria-hidden="true"> *</span>
              </label>
              <Select dir={dir} value={formData.product} onValueChange={(value) => handleSelectChange(value, 'product')}>
                <SelectTrigger
                  id={`${ID_PREFIX}product`}
                  aria-required="true"
                  aria-invalid={errors.product ? true : undefined}
                  aria-describedby={errors.product ? `${ID_PREFIX}product-error` : undefined}
                  className={`modern-input text-start ${errors.product ? 'border-destructive' : ''}`}
                  dir={dir}
                >
                  <SelectValue placeholder={t('form.placeholders.productPicker')} />
                </SelectTrigger>
                <SelectContent dir={dir} className="text-start">
                  {productOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="text-start">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.product && (
                <p id={`${ID_PREFIX}product-error`} className="text-sm text-destructive" role="alert">{t(errors.product)}</p>
              )}
            </div>
          )}

          {/* Required contact fields first, then the order details, then optional fields. */}
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="name"
              label={t('form.labels.name')}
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
              label={t('form.labels.phone')}
              value={formData.phone}
              onChange={handleChange}
              required
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="tel"
              inputMode="tel"
              placeholder={t('form.placeholders.phone')}
              className="rtl:text-left"
              dir="ltr"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="quantity"
              label={t('form.labels.quantity')}
              value={formData.quantity}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder={t('form.placeholders.quantity')}
            />
            <FormField
              type="text"
              name="size"
              label={t('form.labels.size')}
              value={formData.size}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              placeholder={t('form.placeholders.size')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              type="text"
              name="company"
              label={t('form.labels.company')}
              value={formData.company}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="organization"
            />
            <FormField
              type="email"
              name="email"
              label={t('form.labels.email')}
              value={formData.email}
              onChange={handleChange}
              errors={errors}
              idPrefix={ID_PREFIX}
              autoComplete="email"
            />
          </div>

          <RichTextField
            id={`${ID_PREFIX}note`}
            label={t('form.labels.details')}
            value={formData.note}
            onChange={(value) => handleSelectChange(value, 'note')}
            placeholder={t('form.placeholders.details')}
            error={errors.note}
          />

          {/* Sticky so the submit button stays in reach on phones, where the form is taller than the screen. */}
          <div className="sticky -bottom-5 sm:-bottom-6 z-10 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 space-y-3 border-t border-border bg-background px-5 sm:px-6 pt-3 pb-5 sm:pb-6">
            <button type="submit" className="btn-cta w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {t('form.sending')}
                </span>
              ) : (
                t('form.submit')
              )}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t('quote.orWhatsapp')}
            </a>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RequestQuoteModal;
