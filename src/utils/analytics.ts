import { WHATSAPP_URL } from '@/constants/company';

/**
 * Events the Tag Manager container forwards to Google Analytics (tag "GA4 - site events").
 * Renaming or adding one here needs the same change in the container's trigger.
 */
type AnalyticsEvent = 'whatsapp_click' | 'generate_lead';

/**
 * Sends the event name only. Never add names, phones, emails or link URLs: the quote
 * modal's WhatsApp link has the visitor's details written into its address.
 */
export const trackEvent = (event: AnalyticsEvent) => {
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ event });
};

/** Counts clicks on every WhatsApp link on the site. Returns a cleanup function. */
export const trackWhatsAppClicks = () => {
  const onClick = (e: MouseEvent) => {
    if (e.target instanceof Element && e.target.closest(`a[href^="${WHATSAPP_URL}"]`)) trackEvent('whatsapp_click');
  };
  // Capture phase, so a component that stops propagation is still counted.
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
};
