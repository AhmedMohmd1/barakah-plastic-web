import { Toaster } from "@/components/ui/sonner";
import { Helmet } from "react-helmet-async";
import { Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import { lazy, Suspense, useEffect } from "react";
import { preloadCriticalResources } from "@/utils/preloader";
import { trackWhatsAppClicks } from "@/utils/analytics";

// Index is the landing page and stays in the main bundle; the other routes load on demand.
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const ContentPage = lazy(() => import("./pages/ContentPage"));
const English = lazy(() => import("./pages/English"));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageFallback = <div className="min-h-screen bg-background" />;

const App = () => {
  useEffect(() => trackWhatsAppClicks(), []);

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
    <ErrorBoundary>
      {/* The site is Arabic; the English page overrides this while it is open. */}
      <Helmet htmlAttributes={{ lang: "ar", dir: "rtl" }} />
      <Toaster />
      {/* The router comes from outside: BrowserRouter in main.tsx, StaticRouter in entry-server.tsx. */}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/products/:slug" element={<Suspense fallback={pageFallback}><ProductDetails /></Suspense>} />
        <Route path="/uses/:slug" element={<Suspense fallback={pageFallback}><ContentPage /></Suspense>} />
        <Route path="/guides/:slug" element={<Suspense fallback={pageFallback}><ContentPage /></Suspense>} />
        <Route path="/en" element={<Suspense fallback={pageFallback}><English /></Suspense>} />
        <Route path="*" element={<Suspense fallback={pageFallback}><NotFound /></Suspense>} />
      </Routes>
    </ErrorBoundary>
  );
};

export default App;
