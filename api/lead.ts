/**
 * POST /api/lead — receives a lead from the site's forms (contact form, quote
 * modal) and sends it to order-hub (the internal order system). The lead
 * counts as delivered only if order-hub accepts it; otherwise the visitor is
 * offered a prefilled WhatsApp message instead.
 *
 * Environment (Vercel project settings):
 *   ORDER_HUB_ENDPOINT  required — order-hub's receiver,
 *                       e.g. https://<order-hub-domain>/api/website-leads
 *   ORDER_HUB_TOKEN     required with ORDER_HUB_ENDPOINT — shared secret, sent
 *                       as "Authorization: Bearer <token>"
 *   ORDER_HUB_BYPASS    optional — order-hub's Vercel "Protection Bypass for
 *                       Automation" secret, sent as x-vercel-protection-bypass.
 *                       Needed while order-hub sits behind Vercel's login.
 *
 * Self-contained on purpose: Vercel bundles each function on its own, so this
 * file does not import from src/.
 */

/** Max characters kept per field (order-hub validates the same limits). */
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
type Lead = Record<Field, string> & {
  source: string;
  /** UUID made by the browser per submission (kept across retries), so order-hub can skip duplicates. */
  leadId: string;
  /** Page the form was sent from, e.g. /products/cloth-bags. */
  pagePath: string;
  /** When this function received the lead (ISO-8601, UTC). */
  submittedAt: string;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const cleanLeadId = (value: unknown): string =>
  typeof value === 'string' && UUID_RE.test(value.trim()) ? value.trim().toLowerCase() : crypto.randomUUID();

const cleanPagePath = (value: unknown): string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value.slice(0, 200) : '';

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

/** A cut value ends with "…" and still fits the limit: order-hub refuses a lead with a longer one. */
const cut = (v: string, max: number): string => (v.length > max ? `${v.slice(0, max - 1).trimEnd()}…` : v);

const clean = (value: unknown, max: number): string =>
  typeof value === 'string' ? cut(value.replace(/\s+/g, ' ').trim(), max) : '';

/** The details keep their lines: "- " starts a bullet point and **…** is bold (src/utils/richText.ts). */
const cleanMultiline = (value: unknown, max: number): string =>
  typeof value === 'string'
    ? cut(value.replace(/\r\n?/g, '\n').replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim(), max)
    : '';

const sendToOrderHub = async (lead: Lead): Promise<boolean> => {
  const endpoint = process.env.ORDER_HUB_ENDPOINT;
  if (!endpoint) {
    console.error('[lead] ORDER_HUB_ENDPOINT is not set');
    return false;
  }
  const token = process.env.ORDER_HUB_TOKEN;
  if (!token) {
    console.error('[lead] ORDER_HUB_ENDPOINT is set but ORDER_HUB_TOKEN is not');
    return false;
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        Authorization: `Bearer ${token}`,
        ...(process.env.ORDER_HUB_BYPASS ? { 'x-vercel-protection-bypass': process.env.ORDER_HUB_BYPASS } : {}),
      },
      body: JSON.stringify({
        leadId: lead.leadId,
        source: lead.source,
        name: lead.name,
        phone: lead.phone,
        company: lead.company,
        email: lead.email,
        product: lead.product,
        quantity: lead.quantity,
        size: lead.size,
        message: lead.message,
        pagePath: lead.pagePath,
        submittedAt: lead.submittedAt,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) console.error('[lead] order-hub rejected the lead', res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (error) {
    console.error('[lead] order-hub request failed', error);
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

  const lead = {
    source: body.source === 'quote' ? 'quote' : 'contact',
    leadId: cleanLeadId(body.leadId),
    pagePath: cleanPagePath(body.pagePath),
    submittedAt: new Date().toISOString(),
  } as Lead;
  for (const field of Object.keys(LIMITS) as Field[]) {
    lead[field] = (field === 'message' ? cleanMultiline : clean)(body[field], LIMITS[field]);
  }

  if (!lead.name || !lead.phone) return json(400, { ok: false, error: 'missing_fields' });

  if (!(await sendToOrderHub(lead))) return json(502, { ok: false, error: 'delivery_failed' });
  return json(200, { ok: true });
}
