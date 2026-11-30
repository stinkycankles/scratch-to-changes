/* main.js: navigation, computer-keyboard piano, boot. */
(function (PP) {
  const nav = document.getElementById('nav');
  PP.NAV.forEach(function (n) {
    nav.appendChild(PP.h('a', { href: '#' + n[0], 'data-v': n[0], text: n[1] }));
  });
  window.addEventListener('hashchange', PP.render);

  const MAP = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16 };
  let shift = 0;
  const held = {};
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const k = e.key.toLowerCase();
    if (k === 'z') { shift = Math.max(-2, shift - 1); return; }
    if (k === 'x') { shift = Math.min(2, shift + 1); return; }
    if (MAP[k] === undefined || e.repeat || !PP.activeKb) return;
    const m = 60 + 12 * shift + MAP[k];
    held[k] = m;
    PP.activeKb.press(m);
  });
  document.addEventListener('keyup', function (e) {
    const k = e.key.toLowerCase();
    if (held[k] !== undefined) { if (PP.activeKb) PP.activeKb.release(held[k]); delete held[k]; }
  });

  PP.render();
})(window.PP);
