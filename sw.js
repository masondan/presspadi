// PressPadi — Service Worker
// Cache-first strategy for full offline operation (zero signal required).

const CACHE_VERSION = 'presspadi-v241';
const CACHE_NAME = CACHE_VERSION;

const APP_SHELL = [
  './',
  './index.html',
  './data.js',
  './electoral-act.js',
  './act-search.js',
  './docs/ElectoralAct2026.pdf',
  './manifest.json',
];

const FONT_FILES = [
  './fonts/CormorantGaramond-Italic-VariableFont_wght.ttf',
  './fonts/CormorantGaramond-VariableFont_wght.ttf',
  './fonts/Inter-Italic-VariableFont_opsz,wght.ttf',
  './fonts/Inter-VariableFont_opsz,wght.ttf',
  './fonts/LibreBaskerville-Italic-VariableFont_wght.ttf',
  './fonts/LibreBaskerville-VariableFont_wght.ttf',
  './fonts/Montserrat-Italic-VariableFont_wght.ttf',
  './fonts/Montserrat-VariableFont_wght.ttf',
  './fonts/Newsreader-Italic-VariableFont_opsz,wght.ttf',
  './fonts/Newsreader-VariableFont_opsz,wght.ttf',
  './fonts/Oswald-VariableFont_wght.ttf',
  './fonts/PlayfairDisplay-Italic-VariableFont_wght.ttf',
  './fonts/PlayfairDisplay-VariableFont_wght.ttf',
  './fonts/SpaceGrotesk-VariableFont_wght.ttf',
  './fonts/Syne-VariableFont_wght.ttf',
];

const ICON_FILES = [
  './icons/icon-alert.svg',
  './icons/icon-app.svg',
  './icons/icon-archive-fill.svg',
  './icons/icon-archive.svg',
  './icons/icon-ballot.svg',
  './icons/icon-chart.svg',
  './icons/icon-close.svg',
  './icons/icon-collapse.svg',
  './icons/icon-copy.svg',
  './icons/icon-cycle.svg',
  './icons/icon-dispatch.svg',
  './icons/icon-download.svg',
  './icons/icon-ec8a.svg',
  './icons/icon-edit.svg',
  './icons/icon-emergency.svg',
  './icons/icon-expand.svg',
  './icons/icon-info.svg',
  './icons/icon-facebook-fill.svg',
  './icons/icon-instagram-fill.svg',
  './icons/icon-x-fill.svg',
  './icons/icon-youtube-fill.svg',
  './icons/icon-law.svg',
  './icons/icon-drum.svg',
  './icons/icon-more-tools.svg',
  './icons/icon-new-note.svg',
  './icons/icon-ng-map.svg',
  './icons/icon-person.svg',
  './icons/icon-waffle-person.svg',
  './icons/icon-prompts.svg',
  './icons/icon-protect.svg',
  './icons/icon-quote.svg',
  './icons/icon-quote-impact.svg',
  './icons/icon-quote-modern.svg',
  './icons/icon-quote-classic.svg',
  './icons/icon-reset.svg',
  './icons/icon-search.svg',
  './icons/icon-share.svg',
  './icons/icon-smartphone.svg',
  './icons/icon-trash.svg',
  './icons/icon-vote.svg',
  './icons/icon-whatsapp.svg',
];

const LOGO_FILES = [
  './logos/logo-notebook.png',
  './logos/logo-logotype-presspadi.png',
  './logos/icon-192.png',
  './logos/icon-512.png',
  './logos/icon-maskable-512.png',
  './logos/apple-touch-icon-180.png',
  './logos/favicon-32.png',
  './logos/favicon-16.png',
  './logos/favicon.ico',
  './logos/og-image.png',
  './logos/og-share-1200x630.png',
  './logos/apple-splash-1170x2532.png',
  './logos/apple-splash-1284x2778.png',
  './logos/apple-splash-1179x2556.png',
];

// Quick Start drawer thumbnails (videos in ./videos/ are streamed, never cached)
const THUMB_FILES = [
  './thumbs/thumb-graphic-studio-quote.webp',
  './thumbs/thumb-graphic-studio-race.webp',
  './thumbs/thumb-graphic-studio-stat.webp',
  './thumbs/thumb-verify-prompts.webp',
  './thumbs/thumb-verify-tools.webp',
  './thumbs/thumb-pocket-law.webp',
  './thumbs/thumb-voting-check.webp',
  './thumbs/thumb-notebook-contacts.webp',
];

const PRECACHE_URLS = [...APP_SHELL, ...FONT_FILES, ...ICON_FILES, ...LOGO_FILES, ...THUMB_FILES];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[sw] Failed to precache:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  // Quick Start MP4s are streamed natively (Range requests), never cached
  if (new URL(request.url).pathname.includes('/videos/')) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          if (
            !response ||
            response.status !== 200 ||
            response.type === 'opaque'
          ) {
            return response;
          }

          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });

          return response;
        })
        .catch(async () => {
          if (request.mode === 'navigate') {
            return (await caches.match('./')) || (await caches.match('./index.html'));
          }
          return Response.error();
        });
    })
  );
});
