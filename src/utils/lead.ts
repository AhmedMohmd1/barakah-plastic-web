import { toast } from 'sonner';
import { LEAD_FORM_ENDPOINT } from '@/constants/contact';
import { WHATSAPP_URL } from '@/constants/company';
import { trackEvent } from '@/utils/analytics';

/** Payload accepted by api/lead.ts. Keep the keys in step with that file. */
export interface Lead {
  source: 'contact' | 'quote';
  name: string;
  phone: string;
  company?: string;
  email?: string;
  product?: string;
  quantity?: string;
  size?: string;
  message?: string;
  /** Honeypot: hidden from people, filled by bots. */
  website?: string;
  /** Per-submission UUID from newLeadId(); reuse it when the visitor retries, so order-hub can skip duplicates. */
  leadId?: string;
  /** Page the form was sent from, e.g. /products/cloth-bags. Read at submit time only (never during render). */
  pagePath?: string;
}

/** Random UUID v4 for a lead. Falls back to getRandomValues where randomUUID is missing (older Safari). */
export const newLeadId = (): string => {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

/** Sends a lead to /api/lead, which forwards it to order-hub. Throws when it was not delivered. */
export const sendLead = async (lead: Lead): Promise<void> => {
  const response = await fetch(LEAD_FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  if (!response.ok) throw new Error(`Lead not delivered: HTTP ${response.status}`);
};

/** wa.me link with the lead already written out, for the customer to send themselves. */
export const leadWhatsAppUrl = (lead: Lead): string => {
  const rows: [string, string | undefined][] = [
    ['الاسم', lead.name],
    ['الشركة', lead.company],
    ['الهاتف', lead.phone],
    ['البريد', lead.email],
    ['المنتج', lead.product],
    ['الكمية', lead.quantity],
    ['المقاس/السماكة', lead.size],
    ['تفاصيل', lead.message],
  ];
  const text = [
    'مرحبًا، أريد عرض سعر:',
    ...rows.filter(([, value]) => value?.trim()).map(([label, value]) => `${label}: ${value!.trim()}`),
  ].join('\n');
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
};

/** Error toast with a one-tap way to send the same lead over WhatsApp, so it is never lost. */
export const toastLeadFailed = (message: string, lead: Lead) => {
  toast.error(message, {
    duration: 20000,
    action: {
      label: 'أرسله على واتساب',
      onClick: () => {
        trackEvent('whatsapp_click');
        window.open(leadWhatsAppUrl(lead), '_blank', 'noopener,noreferrer');
      },
    },
  });
};
