/* sw.js: offline cache for Scratch to Changes.
   Bump VERSION whenever any file below changes; the app then offers "Update available, reload".
   Every app file must be listed. PROGRESS.md and other notes are deliberately left out. */
const VERSION = 'v11';
const CACHE = 'stc-' + VERSION;
const FILES = [
  './', 'index.html', 'style.css', 'components.css', 'layout.css', 'screens.css', 'icons.js', 'shell.js', 'comingsoon.js', 'manifest.webmanifest',
  'music.js', 'audio.js', 'mic.js', 'recorder.js', 'shape.js', 'ui.js', 'notation.js', 'sync.js', 'backup.js',
  'data-lessons.js', 'data-theory.js', 'data-drills.js', 'data-standards.js',
  'analysis.js', 'ear.js', 'jazz.js', 'session.js', 'drills.js', 'reading.js', 'views.js', 'pwa.js', 'main.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/bricolage-grotesque-latin.woff2', 'fonts/ibm-plex-sans-latin.woff2',
  'fonts/ibm-plex-mono-400-latin.woff2', 'fonts/ibm-plex-mono-500-latin.woff2'
];

self.addEventListener('install', function (e) {
  // No skipWaiting here: a new version waits until the user chooses to reload.
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('stc-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // sync server and other hosts: straight to the network
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).catch(function () {
        if (req.mode === 'navigate') return c.match('index.html');
        throw new Error('offline');
      });
    });
  }));
});
