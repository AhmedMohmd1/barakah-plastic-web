# Website leads → order-hub

The website (elbarakaplast.com) sends every form submission to order-hub, the
owner's internal order system. This file is the contract between the two
projects: change both sides together.

## How a lead travels

1. A visitor sends the contact form (`source: "contact"`) or the quote modal
   (`source: "quote"`, opened from the navbar, the products section or a
   product page).
2. The browser POSTs it to the website's own Vercel function `/api/lead`
   ([api/lead.ts](../api/lead.ts)).
3. `/api/lead` drops bots (hidden `website` honeypot), trims and shortens the
   fields, and sends the lead to **order-hub** (`ORDER_HUB_ENDPOINT`).
4. The visitor sees success only if order-hub accepted it. Otherwise the
   visitor is offered a prefilled WhatsApp message instead.

order-hub is called only by the website's server, never by a browser, so it
needs no CORS. The token never reaches the browser.

## Website configuration (Vercel → Settings → Environment Variables)

| Variable | Value |
|---|---|
| `ORDER_HUB_ENDPOINT` | Full URL of order-hub's receiver, e.g. `https://<order-hub-domain>/api/website-leads` |
| `ORDER_HUB_TOKEN` | Shared secret, same value as order-hub's `WEBSITE_LEADS_TOKEN`. Generate with `openssl rand -hex 32` |
| `ORDER_HUB_BYPASS` | Optional. order-hub's Vercel "Protection Bypass for Automation" secret (order-hub → Settings → Deployment Protection). Sent as `x-vercel-protection-bypass`. Needed while order-hub's address sits behind Vercel Authentication, which covers every `*.vercel.app` address; a custom domain on order-hub makes it unnecessary. |

Set the first two for **Preview** (pointing at order-hub's testing site,
https://orderhubtesting.elbarakaplast.com) and **Production**
(https://orderhub.elbarakaplast.com), then redeploy. While `ORDER_HUB_ENDPOINT` is unset, nothing
is sent to order-hub.

## The request order-hub receives

```
POST <ORDER_HUB_ENDPOINT>
Authorization: Bearer <ORDER_HUB_TOKEN>
Content-Type: application/json; charset=utf-8
```

```json
{
  "leadId": "3f2b8c1e-7a4d-4e0b-9c55-1b2d3e4f5a6b",
  "source": "quote",
  "name": "أحمد محمد",
  "phone": "01012345678",
  "company": "مخبز النور",
  "email": "",
  "product": "شنط قماش",
  "quantity": "1000 قطعة",
  "size": "30×40 سم",
  "message": "",
  "pagePath": "/products/cloth-bags",
  "submittedAt": "2026-12-15T10:30:00.000Z"
}
```

Every key is always present. Text is UTF-8 (mostly Arabic), trimmed, with runs
of whitespace collapsed to one space (`message` keeps its line breaks); a value cut
at its limit ends with `…`, which counts towards the limit.

`message` can carry formatting, as plain text and never HTML: `**bold**`, lines that
start with `- ` for bullet points, and `\n`. The site writes it in
[src/utils/richText.ts](../src/utils/richText.ts) and order-hub reads it in its own
`src/lib/rich-text.ts`. Treat it as untrusted text and escape it wherever it is shown.

The site is in Arabic and English. Both languages send the same fields; there is no
separate language field, because `pagePath` shows it.

| Field | Type | Notes |
|---|---|---|
| `leadId` | lowercase UUID v4 | Made by the browser per lead and **reused when the visitor retries the same lead** after a failure. Use it to deduplicate. |
| `source` | `"contact"` \| `"quote"` | `contact` = contact form at the bottom of the home page; `quote` = quote modal. Same values from both languages |
| `name` | string, 1–80 | Never empty |
| `phone` | string, 1–30 | Never empty. Usually Egyptian `01xxxxxxxxx`; may be international `+…` |
| `company` | string ≤ 80, may be `""` | |
| `email` | string ≤ 100, may be `""` | |
| `product` | string ≤ 80, may be `""` | Arabic catalog product name, or `أخرى / أكثر من منتج` ("other or several", `PRODUCT_OTHER_OPTION` in `src/constants/products.ts`). Always filled for `quote`. **Always the Arabic name**, also from the English site (`leadName` in `PRODUCTS`), so there is one name per product |
| `quantity` | string ≤ 40, may be `""` | Free text, e.g. `200 كجم`, `1000 قطعة`; may be in English (`200 kg`) |
| `size` | string ≤ 60, may be `""` | Size or thickness, free text |
| `message` | string ≤ 600 with its marks, may be `""` | Formatted text, see above. Optional in both forms (since 2026-12-20, the contact form no longer requires it) |
| `pagePath` | string ≤ 200, may be `""` | Page the form was sent from: `/`, `/products/<slug>`, `/uses/<slug>` or `/guides/<slug>` (leads sent before 2026-12-21 have `/products/<id>`). **It tells the visitor's language**: a path that is `/en` or starts with `/en/` (e.g. `/en/products/cloth-bags`) was sent from the English site, anything else from the Arabic one |
| `submittedAt` | ISO-8601 UTC | When the website's server received the lead |

Minimum orders the site states (for context when quoting): 50 kg for plastic
bags (soft bags included), 100 pieces for non-woven fabric bags, 100 kg for cellophane
bags and 100 pieces for ziplock bags.

## What order-hub must answer

| Case | Status | Body |
|---|---|---|
| New lead saved | `201` | `{ "ok": true, "id": "<order-hub id>" }` |
| `leadId` already exists (a retry) | `200` | `{ "ok": true, "id": "<existing id>", "duplicate": true }`; update the stored contact/order fields with the new values, keep status, notes and assignment |
| Token missing or wrong | `401` | `{ "ok": false, "error": "unauthorized" }` |
| Invalid body (not JSON, no name/phone, unknown source, bad leadId) | `400` | `{ "ok": false, "error": "invalid_payload" }` |
| Anything else | `500` | `{ "ok": false, "error": "server_error" }` |

- Any 2xx counts as delivered; anything else is logged on the website as
  `[lead] order-hub rejected the lead` (Vercel → Logs).
- Answer within 5 seconds. The website gives up after 8 seconds and does not
  retry by itself.
- Compare the token in constant time. Reject bodies over 10 KB. Re-apply the
  length limits; don't trust the sender blindly.

## Testing order-hub's receiver without the website

Run these against order-hub with the token set there:

```bash
curl -i -X POST "$ORDER_HUB_ENDPOINT" \
  -H "Authorization: Bearer $ORDER_HUB_TOKEN" \
  -H "Content-Type: application/json; charset=utf-8" \
  --data '{"leadId":"3f2b8c1e-7a4d-4e0b-9c55-1b2d3e4f5a6b","source":"quote","name":"أحمد محمد","phone":"01012345678","company":"مخبز النور","email":"","product":"شنط قماش","quantity":"1000 قطعة","size":"30×40 سم","message":"","pagePath":"/products/cloth-bags","submittedAt":"2026-12-15T10:30:00.000Z"}'
```

Expect `201`; the same command again → `200` with `"duplicate": true`; a wrong
token → `401`; without `phone` → `400`.

## Rollout (done in December 2026)

Both sides are live. The steps, for setting up another environment:

1. Website change deployed (this repo); does nothing until the variables are set.
2. Build the receiver and the "طلبات الموقع" section in order-hub.
3. Set the variables for Preview, send a test lead from a preview deploy, check it in order-hub.
4. Set them for Production.

The CallMeBot WhatsApp alert was removed on 2026-12-19: new leads are announced
by order-hub's own notification bell. The Google Sheet (SheetDB) copy was
removed on 2026-12-20: order-hub is now the only destination.
