'use strict';

const scope = self.registration.scope;
const launchUrl = new URL('./', scope).href;
const homePaths = new Set(['./', 'index', 'index.html'].map(file => new URL(file, scope).pathname));
const aerodromesUrl = new URL('aerodromes.html', scope);
const revision = new URL(self.location.href).searchParams.get('v');
const cachePrefix = `airstry-shell:${scope}:`;
const cacheName = `${cachePrefix}${revision || 'local'}`;
const shell = new Set([
  'styles.css', 'airports-data.js', 'aerodrome-egll.js', 'airports.js', 'aerodromes.js', 'progression.js', 'simulation.js', 'menu-demo.js',
  'airport-map.js', 'vendor/vector-tile.js', 'street-map.js', 'custom-geography.js', 'openmap.js',
  'weather-effects.js', 'radio-kokoro.js', 'radio-speech.js', 'tutorial.js', 'airport-builder.js',
  'airport-builder-ui.js', 'app.js', 'pwa.js', 'manifest.webmanifest', 'assets/favicon.svg',
  'assets/airstry-logo.svg', 'assets/roboto.woff2', 'assets/airstry-touch-icon.png',
  'assets/airstry-icon-192.png', 'assets/airstry-icon-512.png', 'assets/airstry-icon-maskable.png'
].map(file => {
  const url = new URL(file, scope);
  if (revision && /\.(?:js|css)$/.test(file)) url.searchParams.set('v', revision);
  return url.href;
}));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([launchUrl, aerodromesUrl, ...shell].map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function fetchWithFallback(request, key) {
  try {
    const response = await fetch(request);
    // Unversioned static hosts can ship changes while this worker is already installed.
    if (!revision && response.ok && !response.redirected) {
      try {
        const cache = await caches.open(cacheName);
        await cache.put(key, response.clone());
      } catch {
        // Storage limits should never prevent an online visit.
      }
    }
    return response;
  } catch {
    return await caches.match(key, { cacheName }) || Response.error();
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && homePaths.has(url.pathname)) {
    event.respondWith(fetchWithFallback(request, launchUrl));
  } else if (request.mode === 'navigate' && (url.pathname === aerodromesUrl.pathname || url.pathname + '.html' === aerodromesUrl.pathname)) {
    event.respondWith(fetchWithFallback(request, aerodromesUrl.href));
  } else if (shell.has(url.href)) {
    // Keep each Docker build’s offline files together until the new worker takes over.
    event.respondWith(revision ? caches.match(request, { cacheName }).then(response => response || fetch(request))
      : fetchWithFallback(request, request.url));
  }
});
