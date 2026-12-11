/**
 * Opens the generic quote modal on the home page. The modal instance lives in the
 * Products section, which listens for this event, so sections don't each mount their own.
 */
export const QUOTE_EVENT = 'open-quote-modal';

export const requestQuote = () => window.dispatchEvent(new CustomEvent(QUOTE_EVENT));
