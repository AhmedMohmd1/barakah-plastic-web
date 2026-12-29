const STATIC_CACHE = 'barakah-static-v6';
const DYNAMIC_CACHE = 'barakah-dynamic-v6';
const LEGACY_CACHES = ['static-v1', 'static-v2', 'dynamic-v1'];

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/placeholder.svg',
  '/favicon.ico?v=2',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  self.skipWaiting();

  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).catch(() => undefined)
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => {
            return (
              LEGACY_CACHES.includes(cacheName) ||
              (cacheName.startsWith('barakah-') &&
                cacheName !== STATIC_CACHE &&
                cacheName !== DYNAMIC_CACHE)
            );
          })
          .map((cacheName) => {
            return caches.delete(cacheName);
          })
      );
    }).then(() => self.clients.claim())
  );
});

const shouldBypassCache = (request) => {
  const url = new URL(request.url);

  return (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@vite') ||
    url.pathname === '/@react-refresh' ||
    request.destination === 'script'
  );
};

const shouldStoreResponse = (request, response) => {
  return (
    response &&
    response.status === 200 &&
    response.type === 'basic' &&
    ['document', 'image', 'font', 'style'].includes(request.destination)
  );
};

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (shouldBypassCache(request)) {
    return;
  }

  // Handle same-origin assets with network-first caching to avoid stale app code
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (shouldStoreResponse(request, response)) {
          const responseClone = response.clone();

          caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, responseClone);
          });
        }

        return response;
      })
      .catch(() => {
        return caches.match(request).then((response) => {
          return response || caches.match('/index.html');
        });
      })
  );
});
