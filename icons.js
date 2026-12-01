/* icons.js: inline SVG icon helper. Path data from ui-reference/ (Tabler-style, MIT), sub-paths split on '|'.
   PP.icon(name, size, label) returns an SVG string; PP.iconEl returns an element.
   With no label the icon is decorative (aria-hidden); give icon-only buttons their own aria-label. */
window.PP = window.PP || {};
(function (PP) {
  const P = {
    home: 'M5 12l-2 0l9 -9l9 9l-2 0|M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7|M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6',
    route: 'M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0|M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z|M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5',
    book: 'M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0|M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0|M3 6v13|M12 6v13|M21 6v13',
    barbell: 'M2 12h1|M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2|M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1z|M9 12h6|M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1z|M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2|M22 12h-1',
    ear: 'M6 10a6 6 0 1 1 12 0c0 3 -2 4 -2.5 6.5a3.5 3.5 0 0 1 -6.5 .5|M10 10a2 2 0 1 1 4 0c0 1 -2 1.5 -2 3',
    music: 'M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0|M13 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0|M9 17v-13h10v13|M9 8h10',
    grid: 'M4 4h6v6h-6z|M14 4h6v6h-6z|M4 14h6v6h-6z|M14 14h6v6h-6z',
    dots: 'M5 12h.01|M12 12h.01|M19 12h.01',
    'chevron-right': 'M9 6l6 6l-6 6',
    'chevron-left': 'M15 6l-6 6l6 6',
    play: 'M7 4v16l13 -8z',
    pause: 'M6 5h4v14h-4z|M14 5h4v14h-4z',
    circle: 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0',
    check: 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0|M8.5 12.5l2.5 2.5l4.5 -5',
    pick: 'M12 21c-3 -2 -6 -6 -6 -10a6 6 0 0 1 12 0c0 4 -3 8 -6 10z',
    piano: 'M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z|M9 5v8|M15 5v8|M9 13v6|M15 13v6',
    stopwatch: 'M5 13a7 7 0 1 0 14 0a7 7 0 0 0 -14 0|M14.5 10.5l-2.5 2.5|M17 8l1 -1|M14 3h-4',
    hourglass: 'M6.5 7h11|M6.5 17h11|M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1z|M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1z',
    ban: 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0|M5.7 5.7l12.6 12.6',
    x: 'M18 6l-12 12|M6 6l12 12',
    plus: 'M12 5v14|M5 12h14',
    minus: 'M5 12h14',
    settings: 'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0 -6z|M12 2v3|M12 19v3|M4.2 4.2l2.1 2.1|M17.7 17.7l2.1 2.1|M2 12h3|M19 12h3|M4.2 19.8l2.1 -2.1|M17.7 6.3l2.1 -2.1',
    mic: 'M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z|M5 10a7 7 0 0 0 14 0|M8 21h8|M12 17v4',
    clock: 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0|M12 7v5l3 3',
    flame: 'M12 12c2 -2.96 0 -7 -1 -8c0 3.04 -1.77 4.74 -3 6c-1.23 1.27 -2 3.26 -2 5a6 6 0 1 0 12 0c0 -1.5 -1.06 -3.86 -2 -5c-1.78 3 -2.78 3 -4 2z',
    switch: 'M16 3l4 4l-4 4|M10 7h10|M8 13l-4 4l4 4|M4 17h9'
  };
  function icon(name, size, label) {
    const d = P[name] || P.circle;
    const s = size || 20;
    const a = label ? ' role="img" aria-label="' + String(label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="ic" width="' + s + '" height="' + s + '" style="width:' + s + 'px;height:' + s + 'px" viewBox="0 0 24 24"' + a + '>' +
      d.split('|').map(function (p) { return '<path d="' + p + '"/>'; }).join('') + '</svg>';
  }
  function iconEl(name, size, label) {
    const t = document.createElement('span');
    t.innerHTML = icon(name, size, label);
    return t.firstChild;
  }
  PP.icon = icon;
  PP.iconEl = iconEl;
  PP.iconNames = Object.keys(P);
})(window.PP);
