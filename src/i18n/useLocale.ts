import { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import type { Locale } from './locale';

export const LocaleContext = createContext<Locale | null>(null);

/**
 * The current language for a component: `t` for interface text (src/i18n/locales), the
 * translated catalog and company facts, `dir`, and `path()` for links that stay in the language.
 */
export const useLocale = () => {
  const locale = useContext(LocaleContext);
  if (!locale) throw new Error('useLocale needs a LocaleProvider');
  const { t } = useTranslation();
  return { ...locale, t };
};
