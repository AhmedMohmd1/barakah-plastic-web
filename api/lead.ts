/**
 * POST /api/lead — receives a lead from the site's forms (contact form, quote
 * modal) and forwards it to the owner's WhatsApp through CallMeBot. When
 * SHEETDB_ENDPOINT is set, the lead is also appended to the Google Sheet.
 *
 * Environment (Vercel project settings):
 *   CALLMEBOT_APIKEY  required — the key CallMeBot sent to the owner's WhatsApp
 *   CALLMEBOT_PHONE   optional — the number that registered with CallMeBot
 *                     (defaults to the company WhatsApp number)
 *   SHEETDB_ENDPOINT  optional — e.g. https://sheetdb.io/api/v1/<id>
 *
 * Self-contained on purpose: Vercel bundles each function on its own, so this
 * file does not import from src/.
 */

const DEFAULT_PHONE = '+201009923040';

const SOURCES: Record<string, string> = {
  contact: 'نموذج التواصل',
  quote: 'طلب عرض سعر',
};

/** Max characters kept per field. The message travels in a GET query string. */
const LIMITS = {
  name: 80,
  company: 80,
  phone: 30,
  email: 100,
  product: 80,
  quantity: 40,
  size: 60,
  message: 600,
} as const;

type Field = keyof typeof LIMITS;
type Lead = Record<Field, string> & { source: string };

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const clean = (value: unknown, max: number): string => {
  if (typeof value !== 'string') return '';
  const v = value.replace(/\s+/g, ' ').trim();
  return v.length > max ? `${v.slice(0, max)}…` : v;
};

/** wa.me link so the owner can open a chat with the customer in one tap. */
const customerWhatsApp = (phone: string): string | null => {
  const digits = phone.replace(/\D/g, '');
  if (/^01[0125]\d{8}$/.test(digits)) return `https://wa.me/2${digits}`;
  if (phone.startsWith('+') && /^[1-9]\d{9,14}$/.test(digits)) return `https://wa.me/${digits}`;
  return null;
};

const buildMessage = (lead: Lead): string => {
  const rows: [string, string][] = [
    ['الاسم', lead.name],
    ['الشركة', lead.company],
    ['الهاتف', lead.phone],
    ['البريد', lead.email],
    ['المنتج', lead.product],
    ['الكمية', lead.quantity],
    ['المقاس/السماكة', lead.size],
    ['الرسالة', lead.message],
  ];
  const lines = [`*طلب جديد من الموقع — ${SOURCES[lead.source] ?? 'نموذج الموقع'}*`, ''];
  for (const [label, value] of rows) if (value) lines.push(`*${label}:* ${value}`);
  const chat = customerWhatsApp(lead.phone);
  if (chat) lines.push('', `مراسلة العميل: ${chat}`);
  return lines.join('\n');
};

const sendWhatsApp = async (text: string): Promise<boolean> => {
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!apikey) {
    console.error('[lead] CALLMEBOT_APIKEY is not set');
    return false;
  }
  const url = new URL('https://api.callmebot.com/whatsapp.php');
  url.searchParams.set('phone', process.env.CALLMEBOT_PHONE || DEFAULT_PHONE);
  url.searchParams.set('text', text);
  url.searchParams.set('apikey', apikey);
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    const body = await res.text();
    // CallMeBot answers with an HTML/text page; errors can still come back as 200.
    const ok = res.status === 200 && !/invalid|error|not (?:been )?(?:registered|activated)|wrong/i.test(body);
    if (!ok) console.error('[lead] CallMeBot rejected the message', res.status, body.slice(0, 300));
    return ok;
  } catch (error) {
    console.error('[lead] CallMeBot request failed', error);
    return false;
  }
};

const saveToSheet = async (lead: Lead): Promise<boolean> => {
  const endpoint = process.env.SHEETDB_ENDPOINT;
  if (!endpoint) return false;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: [
          {
            'الأسم': lead.name,
            'اسم الشركة': lead.company,
            'رقم التليفون': lead.phone,
            'البريد الالكتروني': lead.email,
            'الموضوع': lead.product,
            'الكمية المطلوبة': lead.quantity,
            'المقاس أو السماكة': lead.size,
            'الرسالة': lead.message,
          },
        ],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error('[lead] SheetDB rejected the row', res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (error) {
    console.error('[lead] SheetDB request failed', error);
    return false;
  }
};

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }
  if (!body || typeof body !== 'object') return json(400, { ok: false, error: 'invalid_json' });

  // Honeypot: a hidden field real visitors never fill. Pretend success so bots move on.
  if (typeof body.website === 'string' && body.website.trim()) return json(200, { ok: true });

  const lead = { source: typeof body.source === 'string' ? body.source : '' } as Lead;
  for (const field of Object.keys(LIMITS) as Field[]) lead[field] = clean(body[field], LIMITS[field]);

  if (!lead.name || !lead.phone) return json(400, { ok: false, error: 'missing_fields' });

  const [whatsapp, sheet] = await Promise.all([sendWhatsApp(buildMessage(lead)), saveToSheet(lead)]);
  if (!whatsapp && !sheet) return json(502, { ok: false, error: 'delivery_failed' });
  return json(200, { ok: true, whatsapp, sheet });
}
