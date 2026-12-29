import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { langFromPath } from './config';
import { restorePlace } from './keepPlace';
import { getLocale, loadLocale } from './locale';
import { LocaleContext } from './useLocale';

// React warns about useLayoutEffect on the server, where effects never run anyway.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Gives the app the language of the current URL. */
const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const lang = langFromPath(useLocation().pathname);
  const current = getLocale(lang);

  // <SiteHead> writes these for the prerendered pages, but Helmet updates the browser a frame
  // late. On a language switch, set them before the new text is painted.
  useBrowserLayoutEffect(() => {
    if (!current) return;
    document.documentElement.lang = current.locale.lang;
    document.documentElement.dir = current.locale.dir;
    restorePlace();
  }, [current]);

  // Only when the back button reaches a language this visit has not loaded: main.tsx and the
  // language switch load it beforehand. The Suspense boundary in App waits.
  // If the file can't be loaded, the browser loads the page itself.
  if (!current) throw loadLocale(lang).catch(() => new Promise<void>(() => window.location.reload()));

  return (
    <I18nextProvider i18n={current.i18n}>
      <LocaleContext.Provider value={current.locale}>{children}</LocaleContext.Provider>
    </I18nextProvider>
  );
};

export default LocaleProvider;
