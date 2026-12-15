/**
 * Single endpoint for all lead-capture forms (Contact form + product quote
 * modal). It is a Vercel function (api/lead.ts) that forwards each lead to the
 * owner's WhatsApp, the Google Sheet and order-hub, so their keys never reach
 * the browser.
 */
export const LEAD_FORM_ENDPOINT = '/api/lead';
