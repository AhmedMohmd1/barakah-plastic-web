
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProductDetails from "./pages/ProductDetails";
import { lazy, Suspense, useEffect } from "react";
import { preloadCriticalResources } from "@/utils/preloader";

const loadLandingV2 = () => import("./v2/LandingV2");
if (typeof window !== "undefined" && window.location.pathname.startsWith("/v2")) loadLandingV2();
const LandingV2 = lazy(loadLandingV2);
const LandingV3 = lazy(() => import("./v3/LandingV3"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
      staleTime: 5 * 60 * 1000,
    },
  },
});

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
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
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
              <Route
                path="/v3"
                element={
                  <Suspense fallback={<div className="min-h-screen bg-background" />}>
                    <LandingV3 />
                  </Suspense>
                }
              />
              <Route path="/products/:productId" element={<ProductDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
