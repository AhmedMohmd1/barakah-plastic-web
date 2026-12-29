import 'i18next';
import type ar from './locales/ar.json';

// The Arabic file is the reference: t() accepts only keys that exist in it.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof ar };
  }
}
