import React, { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Phone, Mail, MapPin, Send, Loader2, MessageCircle, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { RichTextField } from "@/components/ui/rich-text-field";
import SectionHeader from './SectionHeader';
import { toast } from 'sonner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { trackEvent } from '@/utils/analytics';
import { newLeadId, sendLead, toastLeadFailed, type Lead } from '@/utils/lead';
import { useProductNames } from '@/hooks/useProductNames';
import { useLocale } from '@/i18n/useLocale';
import { COMPANY_PHONE_TEL, COMPANY_EMAIL, WHATSAPP_URL, COMPANY_MAPS_URL } from '@/constants/company';
import { validatePhone, validateEmail, validateDetails, normalizePhone, type ValidationError } from '@/utils/validation';

const FIELD_ORDER = ['name', 'phone', 'email', 'message'] as const;

/** Form label in the Label style; the asterisk is visual only (the input carries `required`). */
const FieldLabel = ({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: React.ReactNode }) => (
  <label htmlFor={htmlFor} className="block text-sm font-bold text-foreground">
    {children}
    {required && <span className="text-destructive" aria-hidden="true"> *</span>}
  </label>
);

const Contact = () => {
  const { t, company } = useLocale();
  const { options: productOptions, displayName: productName } = useProductNames();
  const ref = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: '',
    quantity: '',
    size: '',
    message: ''
  });
  const [honeypot, setHoneypot] = useState('');
  // One id per lead: kept while the visitor retries a failed send, cleared once it goes through.
  const leadIdRef = useRef<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ValidationError>({});

  const setField = (name: string, value: string) => {
    if (errors[name]) {
      setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setField(e.target.name, e.target.value);

  const validateForm = () => {
    const newErrors: ValidationError = {};
    if (!formData.name.trim()) newErrors.name = 'form.errors.nameRequired';
    const phoneError = validatePhone(formData.phone);
    if (phoneError) newErrors.phone = phoneError;
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;
    const messageError = validateDetails(formData.message);
    if (messageError) newErrors.message = messageError;
    setErrors(newErrors);
    // Focus the first invalid field so keyboard and screen-reader users land on the problem.
    const firstInvalid = FIELD_ORDER.find((key) => newErrors[key]);
    if (firstInvalid) setTimeout(() => document.getElementById(firstInvalid)?.focus(), 0);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) { toast.error(t('form.validation')); return; }
    setIsSubmitting(true);
    leadIdRef.current ??= newLeadId();
    const lead: Lead = {
      source: 'contact',
      leadId: leadIdRef.current,
      pagePath: window.location.pathname,
      name: formData.name,
      company: formData.company,
      phone: normalizePhone(formData.phone),
      email: formData.email,
      product: formData.product,
      quantity: formData.quantity,
      size: formData.size,
      message: formData.message,
      website: honeypot,
    };
    try {
      await sendLead(lead);
      // Bots that fill the honeypot get a success reply too; don't count them.
      if (!honeypot.trim()) trackEvent('generate_lead');
      leadIdRef.current = null;
      toast.success(t('form.success'));
      setFormData({ name: '', company: '', phone: '', email: '', product: '', quantity: '', size: '', message: '' });
      setErrors({});
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toastLeadFailed(t('form.failure'), lead, { t, productName });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          intro={t('contact.intro')}
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6 scroll-animate">
            <h3 className="font-cairo text-xl font-bold leading-normal text-foreground">{t('contact.infoTitle')}</h3>

            {[
              { icon: Phone, label: t('contact.phone'), value: company.phone, href: COMPANY_PHONE_TEL, dir: 'ltr' as const, strong: true },
              { icon: Mail, label: t('contact.email'), value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}`, strong: true },
              { icon: MapPin, label: t('contact.address'), value: company.address, href: COMPANY_MAPS_URL, external: true },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="bg-secondary/10 p-3 rounded-xl shrink-0">
                  <item.icon className="h-5 w-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  {/* The value is the thing to read and tap, so it outranks its label. */}
                  <h4 className="text-sm text-muted-foreground">{item.label}</h4>
                  <a
                    href={item.href}
                    dir={item.dir}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`inline-flex min-h-11 items-center text-foreground hover:text-secondary-ink underline-offset-4 hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${item.strong ? 'text-lg font-bold' : ''}`}
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {t('common.whatsappUs')}
            </a>

            <div className="pt-4">
              <h4 className="font-cairo text-xl font-bold leading-normal mb-3 text-foreground">{t('contact.hours')}</h4>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                {company.hours.map((h) => (
                  <React.Fragment key={h.days}>
                    <dt className="text-muted-foreground">{h.days}</dt>
                    <dd className="font-bold text-foreground">{h.time}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-3 scroll-animate bg-muted p-6 md:p-10 rounded-2xl" style={{ transitionDelay: '150ms' }}>
            <h3 className="heading-3 text-foreground mb-2">{t('contact.formTitle')}</h3>
            <p className="text-muted-foreground text-sm">{t('contact.formIntro')}</p>
            <p className="text-muted-foreground text-sm mt-1 mb-6">{t('form.requiredNote')}</p>

            {/* Same fields, labels and order as the quote modal. */}
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot for spam bots: hidden from people and assistive tech. */}
              <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <div className="space-y-2">
                <FieldLabel htmlFor="product">{t('form.labels.productOptional')}</FieldLabel>
                <div className="relative">
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className={`modern-input h-11 py-0 pe-10 appearance-none cursor-pointer ${formData.product ? 'text-foreground' : 'text-muted-foreground'}`}
                  >
                    <option value="">{t('form.placeholders.productPicker')}</option>
                    {productOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} className="text-foreground">{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <FieldLabel htmlFor="name" required>{t('form.labels.name')}</FieldLabel>
                  <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className={`modern-input ${errors.name ? 'border-destructive' : ''}`} required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'name-error' : undefined} />
                  {errors.name && <p id="name-error" role="alert" className="text-sm text-destructive">{t(errors.name)}</p>}
                </div>
                <div className="space-y-2">
                  <FieldLabel htmlFor="phone" required>{t('form.labels.phone')}</FieldLabel>
                  <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={formData.phone} onChange={handleChange} placeholder={t('form.placeholders.phone')} className={`modern-input rtl:text-left ${errors.phone ? 'border-destructive' : ''}`} required aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? 'phone-error' : undefined} />
                  {errors.phone && <p id="phone-error" role="alert" className="text-sm text-destructive">{t(errors.phone)}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <FieldLabel htmlFor="quantity">{t('form.labels.quantity')}</FieldLabel>
                  <Input id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder={t('form.placeholders.quantity')} className="modern-input" />
                </div>
                <div className="space-y-2">
                  <FieldLabel htmlFor="size">{t('form.labels.size')}</FieldLabel>
                  <Input id="size" name="size" value={formData.size} onChange={handleChange} placeholder={t('form.placeholders.size')} className="modern-input" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <FieldLabel htmlFor="company">{t('form.labels.company')}</FieldLabel>
                  <Input id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} className="modern-input" />
                </div>
                <div className="space-y-2">
                  <FieldLabel htmlFor="email">{t('form.labels.email')}</FieldLabel>
                  <Input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} className={`modern-input ${errors.email ? 'border-destructive' : ''}`} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'email-error' : undefined} />
                  {errors.email && <p id="email-error" role="alert" className="text-sm text-destructive">{t(errors.email)}</p>}
                </div>
              </div>

              <RichTextField
                id="message"
                label={t('form.labels.details')}
                value={formData.message}
                onChange={(value) => setField('message', value)}
                placeholder={t('form.placeholders.details')}
                error={errors.message}
              />

              <button type="submit" className="btn-cta w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    {t('form.sending')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    {t('form.submit')}
                    <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
