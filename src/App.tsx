import { Toaster } from "@/components/ui/sonner";
import { Routes, Route, useLocation } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import SiteHead from "@/components/SiteHead";
import LocaleProvider from "@/i18n/LocaleProvider";
import { loadCopy } from "@/content/copy";
import { langFromPath } from "@/i18n/config";
import Index from "./pages/Index";
import { lazy, Suspense, useEffect } from "react";
import { toast } from "sonner";
import { preloadCriticalResources } from "@/utils/preloader";
import { trackWhatsAppClicks } from "@/utils/analytics";

// Index is the landing page and stays in the main bundle; the other routes load on demand.
// Product, use-case and guide pages fetch their long copy at the same time as their code.
const withCopy = <T,>(load: () => Promise<T>) => () => {
  if (typeof window !== "undefined") loadCopy(window.location.pathname).catch(() => undefined); // the page reports it
  return load();
};
const ProductDetails = lazy(withCopy(() => import("./pages/ProductDetails")));
const ContentPage = lazy(withCopy(() => import("./pages/ContentPage")));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageFallback = <div className="min-h-screen bg-background" />;

/**
 * Every page exists twice, under "/" in Arabic and under "/en" in English (LocaleProvider reads
 * the language from the URL). Keep both sets identical and without keys: React then keeps the
 * page mounted when only the language changes, and with it anything typed in a form.
 */
const routesUnder = (prefix: "" | "/en") => [
  <Route key={`${prefix}/`} path={`${prefix}/`} element={<Index />} />,
  <Route key={`${prefix}/products`} path={`${prefix}/products/:slug`} element={<Suspense fallback={pageFallback}><ProductDetails /></Suspense>} />,
  <Route key={`${prefix}/uses`} path={`${prefix}/uses/:slug`} element={<Suspense fallback={pageFallback}><ContentPage /></Suspense>} />,
  <Route key={`${prefix}/guides`} path={`${prefix}/guides/:slug`} element={<Suspense fallback={pageFallback}><ContentPage /></Suspense>} />,
  <Route key={`${prefix}/*`} path={`${prefix}/*`} element={<Suspense fallback={pageFallback}><NotFound /></Suspense>} />,
];

const App = () => {
  const lang = langFromPath(useLocation().pathname);

  useEffect(() => trackWhatsAppClicks(), []);

  // A message from before the language switch would stay on screen in the old language.
  useEffect(() => () => void toast.dismiss(), [lang]);

  useEffect(() => {
    preloadCriticalResources();

    if ('serviceWorker' in navigator) {
      if (!import.meta.env.PROD) {
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          registrations.forEach((registration) => {
            registration.unregister();
          });
        });

        if ('caches' in window) {
          caches.keys().then((cacheNames) => {
            cacheNames.forEach((cacheName) => {
              caches.delete(cacheName);
            });
          });
        }

        return;
      }

      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }
  }, []);

  return (
    <Suspense fallback={pageFallback}>
      <LocaleProvider>
        <ErrorBoundary>
          <SiteHead />
          <Toaster />
          {/* The router comes from outside: BrowserRouter in main.tsx, StaticRouter in entry-server.tsx. */}
          <Routes>
            {routesUnder("")}
            {routesUnder("/en")}
          </Routes>
        </ErrorBoundary>
      </LocaleProvider>
    </Suspense>
  );
};

export default App;
