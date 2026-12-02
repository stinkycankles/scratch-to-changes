/* pwa.js: service worker registration, update prompt, offline indicator,
   one-time install hint, and persistent storage. */
(function (PP) {
  const h = PP.h;
  const HINT_KEY = 'scratchToChanges.installHint'; // kept out of the progress store so it never syncs
  const api = PP.pwa = { persisted: false };

  // ---------- notice bar (bottom of screen, non-blocking) ----------
  const bar = h('div', { class: 'pwa-bar', role: 'status', 'aria-live': 'polite' });
  document.body.appendChild(bar);
  function notice(id, content) {
    let n = bar.querySelector('[data-id="' + id + '"]');
    if (n) return n;
    n = h('div', { class: 'pwa-note', 'data-id': id }, content);
    bar.appendChild(n);
    return n;
  }
  function drop(id) { const n = bar.querySelector('[data-id="' + id + '"]'); if (n) { if (PP.motion) PP.motion.out(n, 300); else n.remove(); } }

  // ---------- offline indicator ----------
  function online() {
    if (navigator.onLine === false) {
      notice('offline', [h('span', { class: 'dot', 'aria-hidden': 'true' }), h('span', { text: 'Offline. Lessons and practice still work; sync waits until you are back.' })]);
    } else drop('offline');
  }
  window.addEventListener('online', online);
  window.addEventListener('offline', online);
  online();

  // ---------- service worker ----------
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || local)) {
    let chosen = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (chosen) location.reload(); // only after the user pressed Reload
    });
    function offer(worker) {
      if (!navigator.serviceWorker.controller) return; // first install: nothing to update
      notice('update', [h('span', { text: 'Update available.' }),
        h('button', { class: 'btn small primary', type: 'button', text: 'Reload', onclick: function () { chosen = true; worker.postMessage('skipWaiting'); } }),
        h('button', { class: 'btn small', type: 'button', text: 'Later', onclick: function () { drop('update'); } })]);
    }
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg.waiting) offer(reg.waiting);
        reg.addEventListener('updatefound', function () {
          const w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed') offer(w); });
        });
      }).catch(function () {});
    });
  }

  // ---------- install hint (shown once, dismissible) ----------
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function seen() { try { return !!localStorage.getItem(HINT_KEY); } catch (e) { return true; } }
  function dismiss() { try { localStorage.setItem(HINT_KEY, '1'); } catch (e) {} drop('install'); }
  const closeBtn = function () { return h('button', { class: 'btn small', type: 'button', text: 'Dismiss', onclick: dismiss }); };
  if (!standalone && !seen()) {
    if (ios) {
      notice('install', [h('span', { text: 'Add to your Home Screen: tap Share, then Add to Home Screen. Sound starts after your first tap; if you hear nothing, check the ringer switch is not on silent.' }), closeBtn()]);
    }
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      if (seen()) return;
      notice('install', [h('span', { text: 'Install Scratch to Changes to practise offline from your home screen.' }),
        h('button', { class: 'btn small primary', type: 'button', text: 'Install', onclick: function () { e.prompt(); dismiss(); } }), closeBtn()]);
    });
  }
  window.addEventListener('appinstalled', dismiss);

  // ---------- persistent storage ----------
  // Ask once there is something worth keeping: a completed lesson or a logged practice.
  const st = navigator.storage;
  if (st && st.persisted) st.persisted().then(function (p) { api.persisted = p; }).catch(function () {});
  function worthKeeping(root) {
    return Object.keys(root.inst).some(function (i) { return worthKeepingNs(root.inst[i]); });
  }
  function worthKeepingNs(s) {
    return Object.keys(s.done).some(function (k) { return s.done[k]; }) ||
      Object.keys(s.log).some(function (k) { return s.log[k] > 0; });
  }
  let asked = false;
  PP.store.onSave(function () {
    if (asked || api.persisted || !st || !st.persist || !worthKeeping(PP.store.root)) return;
    asked = true;
    st.persist().then(function (p) { api.persisted = p; }).catch(function () {});
  });
})(window.PP);
