// nav.js: PP.nav, the Back button on deep pages (lessons, drills, theory topics, standards).
// It goes to the page you came from with history. With no earlier page in the app (a deep link, a refresh of the
// first page, the installed app opening on a lesson) it goes to a fallback instead, replacing the entry so Back never loops.
(function () {
  const PP = window.PP = window.PP || {};
  let lastLen = history.length, lastFirst = false;

  // The first entry the app sees is marked in history.state, which survives a reload.
  try { if (!history.state) history.replaceState({ first: true }, ''); lastFirst = !!(history.state && history.state.first); } catch (e) {}
  window.addEventListener('hashchange', function () {
    try {
      const st = history.state;
      if (!st) {
        // a new entry has no state yet. Same history length means it replaced the current one (it stays "first").
        const first = history.length === lastLen && lastFirst;
        history.replaceState(first ? { first: true } : {}, '');
        lastFirst = first;
      } else lastFirst = !!st.first;
    } catch (e) {}
    lastLen = history.length;
  });

  function canBack() { try { return !(history.state && history.state.first); } catch (e) { return false; } }
  function back(fallback) {
    if (canBack()) history.back();
    else location.replace(fallback);
  }
  // The control: chevron and "Back", at least 44px tall. `fallback` is a hash such as '#path'.
  function link(fallback, label) {
    const a = PP.h('a', { class: 'back-btn', href: fallback, onclick: function (e) { e.preventDefault(); back(fallback); } },
      PP.iconEl('chevron-left', 18), PP.h('span', { text: label || 'Back' }));
    a.dataset.fallback = fallback;
    return a;
  }

  // Escape goes back on a deep page, but never while a dialog, sheet or the timer popup is open, or while typing.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (document.querySelector('dialog[open], .sess-pop')) return;
    const a = document.querySelector('#view a.back-btn');
    if (a) { e.preventDefault(); back(a.dataset.fallback); }
  });

  PP.nav = { canBack: canBack, back: back, link: link };
})();
