import generated from './generated/shared.json';
import type { LocalContent, SharedContent } from './model';

/**
 * The editable content in this build. In the preview that Order Hub opens (dist/preview.html,
 * written by scripts/prerender.ts) the page first receives a draft, and everything that reads
 * the content through this file shows the draft instead.
 */
export type Draft = { shared: SharedContent; ar: LocalContent; en: LocalContent };

declare global {
  interface Window {
    __SITE_DRAFT__?: Draft;
  }
}

export const draft = typeof window === 'undefined' ? undefined : window.__SITE_DRAFT__;
export const shared = draft?.shared ?? (generated as SharedContent);
