import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import { lazy, Suspense, useEffect } from "react";
import { preloadCriticalResources } from "@/utils/preloader";

const loadLandingV2 = () => import("./v2/LandingV2");
if (typeof window !== "undefined" && window.location.pathname.startsWith("/v2")) loadLandingV2();
const LandingV2 = lazy(loadLandingV2);
const LandingV3 = lazy(() => import("./v3/LandingV3"));
// Index is the landing page and stays in the main bundle; the other routes load on demand.
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageFallback = <div className="min-h-screen bg-background" />;

const App = () => {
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
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route
            path="/v2"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#0f1b3d]" />}>
                <LandingV2 />
              </Suspense>
            }
          />
          <Route path="/v3" element={<Suspense fallback={pageFallback}><LandingV3 /></Suspense>} />
          <Route path="/products/:productId" element={<Suspense fallback={pageFallback}><ProductDetails /></Suspense>} />
          <Route path="*" element={<Suspense fallback={pageFallback}><NotFound /></Suspense>} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
