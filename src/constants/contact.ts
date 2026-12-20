/**
 * Single endpoint for all lead-capture forms (Contact form + product quote
 * modal). It is a Vercel function (api/lead.ts) that forwards each lead to
 * order-hub, so its token never reaches the browser.
 */
export const LEAD_FORM_ENDPOINT = '/api/lead';
