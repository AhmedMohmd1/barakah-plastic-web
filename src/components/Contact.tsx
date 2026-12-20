import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Phone, Mail, MapPin, Send, Loader2, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionHeader from './SectionHeader';
import { toast } from 'sonner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { newLeadId, sendLead, toastLeadFailed, type Lead } from '@/utils/lead';
import { PRODUCTS, PRODUCT_OTHER_OPTION } from '@/constants/products';
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL, COMPANY_EMAIL, WHATSAPP_URL, COMPANY_ADDRESS, COMPANY_MAPS_URL, COMPANY_HOURS } from '@/constants/company';
import { validatePhone, validateEmail, normalizePhone } from '@/utils/validation';

// Same names as the catalog, so leads in order-hub match the product pages.
const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => p.name), PRODUCT_OTHER_OPTION];

const FIELD_ORDER = ['name', 'phone', 'email', 'message'] as const;

const Contact = () => {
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
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (errors[name]) {
      setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'يرجى إدخال الاسم الكامل';
    const phoneError = validatePhone(formData.phone);
    if (phoneError) newErrors.phone = phoneError;
    const emailError = validateEmail(formData.email);
    if (emailError) newErrors.email = emailError;
    if (!formData.message.trim()) newErrors.message = 'يرجى كتابة تفاصيل طلبك';
    setErrors(newErrors);
    // Focus the first invalid field so keyboard and screen-reader users land on the problem.
    const firstInvalid = FIELD_ORDER.find((key) => newErrors[key]);
    if (firstInvalid) setTimeout(() => document.getElementById(firstInvalid)?.focus(), 0);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) { toast.error('يرجى تصحيح الأخطاء في النموذج'); return; }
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
      leadIdRef.current = null;
      toast.success('وصلنا طلبك. سنتواصل معك قريبًا بعرض السعر.');
      setFormData({ name: '', company: '', phone: '', email: '', product: '', quantity: '', size: '', message: '' });
      setErrors({});
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toastLeadFailed('تعذّر إرسال الرسالة. أرسلها لنا على واتساب بضغطة واحدة.', lead);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <SectionHeader
          eyebrow="تواصل معنا"
          title="أرسل تفاصيل طلبك، ونرد عليك بعرض سعر"
          intro="املأ النموذج بالمنتج والكمية والمقاس، أو راسلنا على واتساب إن كنت تفضّل المحادثة المباشرة."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6 scroll-animate">
            <h3 className="heading-3 text-foreground mb-6">معلومات التواصل</h3>

            {[
              { icon: Phone, label: 'رقم الهاتف', value: COMPANY_PHONE_DISPLAY, href: COMPANY_PHONE_TEL, dir: 'ltr' as const },
              { icon: Mail, label: 'البريد الإلكتروني', value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
              { icon: MapPin, label: 'العنوان', value: COMPANY_ADDRESS, href: COMPANY_MAPS_URL, external: true },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="bg-secondary/10 p-3 rounded-xl shrink-0">
                  <item.icon className="h-5 w-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-foreground">{item.label}</h4>
                  {item.href ? (
                    <a
                      href={item.href}
                      dir={item.dir}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex min-h-11 items-center text-muted-foreground hover:text-secondary-ink underline-offset-4 hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground whitespace-pre-line">{item.value}</p>
                  )}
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
              تواصل معنا مباشرة على واتساب
            </a>

            <div className="pt-4">
              <h4 className="font-bold mb-3 text-foreground">ساعات العمل</h4>
              <div className="space-y-2">
                {COMPANY_HOURS.map((h) => (
                  <p key={h.days} className="flex justify-between gap-4"><span className="text-muted-foreground">{h.days}:</span><span className="font-medium text-foreground">{h.time}</span></p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 scroll-animate bg-muted p-6 md:p-10 rounded-2xl" style={{ transitionDelay: '150ms' }}>
            <h3 className="heading-3 text-foreground mb-2">أرسل تفاصيل طلبك</h3>
            <p className="text-muted-foreground text-sm mb-6">كلما زادت التفاصيل، كان عرض السعر أدق. نرد عليك في أقرب وقت خلال ساعات العمل.</p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot for spam bots: hidden from people and assistive tech. */}
              <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="block font-medium text-foreground text-sm">الاسم الكامل *</label>
                  <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="أدخل اسمك الكامل" className={`modern-input ${errors.name ? 'border-destructive' : ''}`} required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'name-error' : undefined} />
                  {errors.name && <p id="name-error" role="alert" className="text-sm text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="block font-medium text-foreground text-sm">اسم الشركة</label>
                  <Input id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} placeholder="اسم شركتك (اختياري)" className="modern-input" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="phone" className="block font-medium text-foreground text-sm">رقم الهاتف *</label>
                  <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={formData.phone} onChange={handleChange} placeholder="01012345678" className={`modern-input text-left ${errors.phone ? 'border-destructive' : ''}`} required aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? 'phone-error' : undefined} />
                  {errors.phone && <p id="phone-error" role="alert" className="text-sm text-destructive">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block font-medium text-foreground text-sm">البريد الإلكتروني</label>
                  <Input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="أدخل بريدك الإلكتروني" className={`modern-input ${errors.email ? 'border-destructive' : ''}`} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'email-error' : undefined} />
                  {errors.email && <p id="email-error" role="alert" className="text-sm text-destructive">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="product" className="block font-medium text-foreground text-sm">المنتج المطلوب</label>
                <select
                  id="product"
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="modern-input min-h-11 appearance-none cursor-pointer"
                >
                  <option value="">اختر المنتج المطلوب</option>
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="quantity" className="block font-medium text-foreground text-sm">الكمية المطلوبة</label>
                  <Input id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="مثال: 5000 قطعة" className="modern-input" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="size" className="block font-medium text-foreground text-sm">المقاس أو السماكة</label>
                  <Input id="size" name="size" value={formData.size} onChange={handleChange} placeholder="إن وجد (اختياري)" className="modern-input" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block font-medium text-foreground text-sm">الرسالة *</label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="مثال: 3000 شنطة بشعار المحل بلونين، مقاس 30×40" rows={4} maxLength={600} className={`modern-input resize-none ${errors.message ? 'border-destructive' : ''}`} required aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? 'message-error' : undefined} />
                {errors.message && <p id="message-error" role="alert" className="text-sm text-destructive">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-cta w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    جاري الإرسال...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    أرسل الطلب
                    <Send className="h-4 w-4 -scale-x-100" aria-hidden="true" />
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
