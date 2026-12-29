import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import { langFromPath } from './i18n/config';
import { loadLocale } from './i18n/locale';

/**
 * Server entry for build-time prerendering (scripts/prerender.ts).
 * Returns the app for one URL plus the Helmet context that fills with that page's head tags
 * once rendering finishes. Rendering itself happens in the script, with react-dom/server.
 */
export const createApp = async (url: string) => {
  await loadLocale(langFromPath(url));
  const helmetContext: { helmet?: HelmetServerState | null } = {};
  const element = (
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  return { element, helmetContext };
};
