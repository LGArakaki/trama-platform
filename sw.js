/**
 * TRAMA PLATFORM — Service Worker (v0.1.3)
 * Estratégia:
 * - Prefixo exclusivo (trama-platform-) e consultas restritas ao CACHE_NAME atual.
 * - Navegação HTML: Network-First com fallback para cache offline do TRAMA.
 * - Ativos estáticos: Cache-First com armazenamento apenas de respostas HTTP válidas.
 */
const CACHE_PREFIX = 'trama-platform-';
const CACHE_NAME = CACHE_PREFIX + 'v0.1.3';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './solucoes.html',
  './como-funciona.html',
  './sobre.html',
  './contato.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

function isCacheableResponse(response) {
  return (
    response &&
    response.ok &&
    response.status === 200 &&
    (response.type === 'basic' || response.type === 'default')
  );
}

function matchInTramaCache(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(request);
  });
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (cacheNames) {
        return Promise.all(
          cacheNames.map(function (cacheName) {
            if (cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
            return null;
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  const acceptHeader = event.request.headers.get('accept') || '';
  const isHtmlRequest =
    event.request.mode === 'navigate' || acceptHeader.indexOf('text/html') !== -1;

  if (isHtmlRequest) {
    event.respondWith(
      fetch(event.request)
        .then(function (networkResponse) {
          if (isCacheableResponse(networkResponse)) {
            const responseClone = networkResponse.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(function (cache) {
                return cache.put(event.request, responseClone);
              })
            );
          }
          return networkResponse;
        })
        .catch(function () {
          return matchInTramaCache(event.request).then(function (cached) {
            return cached || matchInTramaCache('./index.html');
          });
        })
    );
    return;
  }

  event.respondWith(
    matchInTramaCache(event.request).then(function (cachedResponse) {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then(function (networkResponse) {
        if (isCacheableResponse(networkResponse)) {
          const responseClone = networkResponse.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then(function (cache) {
              return cache.put(event.request, responseClone);
            })
          );
        }
        return networkResponse;
      });
    })
  );
});
