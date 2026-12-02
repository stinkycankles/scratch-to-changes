/* sw.js: offline cache for Scratch to Changes.
   Bump VERSION whenever any file below changes; the app then offers "Update available, reload".
   Every app file must be listed. PROGRESS.md and other notes are deliberately left out. */
const VERSION = 'v65';
const CACHE = 'stc-' + VERSION;
const FILES = [
  './', 'index.html', 'style.css', 'components.css', 'layout.css', 'screens.css', 'motion.css', 'icons.js', 'shell.js', 'comingsoon.js', 'manifest.webmanifest',
  'music.js',
  'gtr-engine.js', 'audio.js', 'mic.js', 'pitch.js', 'mic-help.js', 'mic-panel.js', 'recorder.js', 'shape.js', 'ui.js', 'notation.js', 'tab.js', 'sync.js', 'backup.js',
  'data-lessons.js', 'data-guitar-lessons.js', 'data-theory.js', 'data-theory-deeper.js', 'data-theory-new.js', 'data-drills.js', 'data-guitar-drills.js', 'data-guitar-drills-2.js', 'data-guitar-drills-3.js', 'data-analysis-drills.js', 'data-standards.js', 'data-standards-gtr.js', 'data-standards-meta.js',
  'analysis.js', 'ear.js', 'jazz.js', 'jazz-gtr.js','practice-log.js', 'nav.js', 'session.js', 'levels.js', 'drills.js', 'reading.js', 'reading-gtr.js', 'fretboard.js', 'mic-practice.js', 'sources.js', 'views.js', 'motion.js', 'pwa.js', 'main.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/Inter-Variable.woff2',
  'fonts/ibm-plex-mono-400-latin.woff2', 'fonts/ibm-plex-mono-500-latin.woff2'
];

// Hosts may redirect (Cloudflare sends /index.html to /). Browsers refuse a redirected response
// served by a service worker for a page load, so keep a clean, unredirected copy instead.
function clean(res) {
  if (!res || !res.redirected) return Promise.resolve(res);
  return res.blob().then(function (body) {
    return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
  });
}

self.addEventListener('install', function (e) {
  // No skipWaiting here: a new version waits until the user chooses to reload.
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f, { cache: 'reload' }).then(function (res) {
        if (!res.ok) throw new Error(f + ' ' + res.status);
        return clean(res).then(function (r) { return c.put(f, r); });
      });
    }));
  }).then(function () {
    // v12 cached a redirected index.html, so an installed app opened on it can't show the Reload bar.
    // Only in that case take over at once.
    return caches.has('stc-v12').then(function (broken) { if (broken) self.skipWaiting(); });
  }));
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
      if (hit) return clean(hit);
      return fetch(req).then(clean).catch(function () {
        if (req.mode === 'navigate') return c.match('./').then(clean);
        throw new Error('offline');
      });
    });
  }));
});
