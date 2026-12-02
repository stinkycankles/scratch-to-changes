/* motion.js: Phase 7 motion (PP.motion). Slow, floaty, smooth. Web Animations API only; no library.
   Numbers are listed in README.md (MOTION). Rules: transform and opacity (plus a short blur) only; every animation
   is skipped under prefers-reduced-motion (plain fades remain); a new route or tap cancels running animations and
   jumps to the end state first; audio and timers never wait for an animation. Loaded after views.js and shell.js. */
(function (PP) {
  'use strict';
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const can = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
  const M = PP.motion = { EASE: EASE };
  const $ = function (id) { return document.getElementById(id); };
  const reduced = function () { return !!mq.matches; };
  M.reduced = reduced;
  const slice = Array.prototype.slice;

  // ---------- play: WAAPI with a reduced-motion fallback (a plain fade, or nothing) ----------
  function play(el, kf, opt) {
    if (!can || !el) return null;
    if (reduced()) {
      if (!kf.some(function (k) { return 'opacity' in k; })) return null;
      kf = kf.map(function (k) { return 'opacity' in k ? { opacity: k.opacity } : {}; });
      opt = { duration: Math.min(opt.duration || 200, 200), easing: 'linear', fill: opt.fill === 'both' || opt.fill === 'forwards' ? opt.fill : undefined };
    }
    try { return el.animate(kf, opt); } catch (e) { return null; }
  }
  M.play = play;
  function done(a, fn) { if (!a) { fn(); return; } a.finished.then(fn, function () {}); }

  // ---------- running route animations (cancelled when a new route starts) ----------
  let live = [], slideA = [], cleanups = [];
  function track(a) { if (a) live.push(a); return a; }
  function strack(a) { if (a) slideA.push(a); return a; }
  function endSlide() {
    slideA.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    slideA = [];
    cleanups.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
  }
  function finishAll() {
    live.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    live = [];
    endSlide();
  }
  M.finish = finishAll;

  // ---------- route classes ----------
  const ORDER = ['pick', 'home', 'path', 'theory', 'drills', 'ear', 'jazz', 'keys', 'settings', 'more', 'listen', 'recordings', 'sources'];
  function info(hash) {
    const raw = String(hash || '').replace(/^#/, '') || 'pick';
    const v = raw.split('-')[0];
    const deep = /^(lesson|theory|ear|drill|read)-.+/.test(raw);
    const sec = { lesson: 'path', drill: 'drills', read: 'drills' }[v] || v;
    return { raw: raw, v: v, deep: deep, sec: sec, level: v === 'pick' ? 0 : deep ? 2 : 1 };
  }
  // What to play when going from route `a` to route `b`. null = nothing (same page redrawn in place).
  function decide(a, b, switched) {
    if (!a) return { kind: 'land', delay: 100, appbar: true };
    if (a.raw === b.raw) return switched ? { kind: 'land', delay: 150, appbar: true } : null;
    if (a.level === 0) return { kind: 'push', delay: 220, chrome: true };
    if (b.level === 0) return { kind: 'pop', delay: 150 };
    if (b.deep) return { kind: 'push', delay: 220 };
    if (a.deep) return { kind: 'pop', delay: 150 };
    if (a.sec !== b.sec) { return { kind: 'slide', dir: ORDER.indexOf(b.sec) >= ORDER.indexOf(a.sec) ? 1 : -1, delay: 150 }; }
    return { kind: 'land', delay: 150 };
  }
  M.info = info; M.decide = decide;

  // ---------- ghost: a still copy of the page that is leaving, kept above or below the live page ----------
  function makeGhost() {
    const view = $('view'), stage = $('m-stage');
    if (!view || !stage || !view.firstChild) return null;
    const bar = $('appbar');
    const sr = stage.getBoundingClientRect(), vr = view.getBoundingClientRect();
    const top = Math.max(0, bar && bar.offsetParent !== null ? bar.getBoundingClientRect().bottom : 0);
    const box = document.createElement('div');
    box.className = 'm-ghost';
    box.style.cssText = 'top:' + top + 'px;left:' + sr.left + 'px;width:' + sr.width + 'px;height:' + Math.max(0, window.innerHeight - top) + 'px';
    const copy = view.cloneNode(true);
    copy.id = 'view-ghost'; copy.removeAttribute('tabindex');
    slice.call(copy.querySelectorAll('[id]')).forEach(function (n) { n.removeAttribute('id'); });
    copy.style.cssText = 'left:0;top:' + (vr.top - top) + 'px;width:' + vr.width + 'px';
    const inner = document.createElement('div');
    inner.className = 'm-ghost-in';
    inner.appendChild(copy); box.appendChild(inner);
    box.setAttribute('inert', ''); box.setAttribute('aria-hidden', 'true');
    return { el: box, inner: inner, rect: { top: top, left: sr.left, width: sr.width, height: Math.max(0, window.innerHeight - top) } };
  }
  function mountGhost(g, z) { if (g && !g.el.parentNode) document.body.appendChild(g.el); if (g) g.el.style.zIndex = z; }
  function makeDim(g, z) {
    const d = document.createElement('div');
    d.className = 'm-dim';
    d.style.cssText = 'top:' + g.rect.top + 'px;left:' + g.rect.left + 'px;width:' + g.rect.width + 'px;height:' + g.rect.height + 'px;z-index:' + z;
    document.body.appendChild(d);
    return d;
  }

  const T = function (x, p) { return 'translate3d(' + x + (p ? '%' : 'px') + ',0,0)'; };
  function layer(view, z) {
    view.classList.add('m-layer'); view.style.zIndex = z;
    const st = $('m-stage');
    view.style.minHeight = Math.max(0, window.innerHeight - (st ? st.getBoundingClientRect().top : 0)) + 'px';
    cleanups.push(function () { view.classList.remove('m-layer'); view.style.zIndex = ''; view.style.minHeight = ''; });
  }
  function slideIn(plan, ghost, view) {
    if (!can || reduced()) { if (ghost) ghost.el.remove(); return; }
    const k = plan.kind;
    if (ghost) cleanups.push(function () { ghost.el.remove(); });
    if (k === 'push') {
      layer(view, 12);
      if (ghost) {
        mountGhost(ghost, 10);
        const dim = makeDim(ghost, 11); cleanups.push(function () { dim.remove(); });
        strack(ghost.inner.animate([{ transform: T(0, 1) }, { transform: T(-26, 1) }], { duration: 900, easing: EASE, fill: 'both' }));
        strack(dim.animate([{ opacity: 0 }, { opacity: 0.18 }], { duration: 900, easing: EASE, fill: 'both' }));
      }
      strack(view.animate([{ transform: T(100, 1) }, { transform: T(0, 1) }], { duration: 900, easing: EASE, fill: 'both' }));
    } else if (k === 'pop') {
      layer(view, 10);
      if (ghost) {
        mountGhost(ghost, 12);
        const dim = makeDim(ghost, 11); cleanups.push(function () { dim.remove(); });
        strack(ghost.inner.animate([{ transform: T(0, 1) }, { transform: T(100, 1) }], { duration: 760, easing: EASE, fill: 'both' }));
        strack(dim.animate([{ opacity: 0.18 }, { opacity: 0 }], { duration: 760, easing: EASE, fill: 'both' }));
      }
      strack(view.animate([{ transform: T(-26, 1) }, { transform: T(0, 1) }], { duration: 760, easing: EASE, fill: 'both' }));
    } else {
      layer(view, 10);
      if (ghost) {
        mountGhost(ghost, 10);
        strack(ghost.inner.animate([{ transform: T(0, 1) }, { transform: T(-plan.dir * 100, 1) }], { duration: 850, easing: EASE, fill: 'both' }));
      }
      strack(view.animate([{ transform: T(plan.dir * 100, 1) }, { transform: T(0, 1) }], { duration: 850, easing: EASE, fill: 'both' }));
    }
    const last = slideA[slideA.length - 1];
    done(last, endSlide);
  }

  // ---------- landing: header and every direct child rise in, 38 ms apart ----------
  const LAND = [{ opacity: 0, transform: 'translateY(22px)', filter: 'blur(3px)' }, { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' }];
  function land(els, delay) {
    els.forEach(function (el, i) {
      track(play(el, LAND, { duration: 570, delay: delay + Math.min(i, 12) * 38, easing: EASE, fill: 'backwards' }));
    });
  }
  function fadeIn(els, delay) {
    els.forEach(function (el) { track(play(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 570, delay: delay, easing: EASE, fill: 'backwards' })); });
  }

  // ---------- numbers ----------
  function numParts(s) {
    const m = /^(\D*?)(-?\d+(?:\.\d+)?)(\D*)$/.exec(String(s).trim());
    return m ? { pre: m[1], n: parseFloat(m[2]), post: m[3], dec: (m[2].split('.')[1] || '').length } : null;
  }
  function stopCount(el) { if (el._cnt && el._cnt.raf) cancelAnimationFrame(el._cnt.raf); if (el._cnt) el._cnt.raf = 0; }
  // Count el's number from `from` to `to` (the number in its current text). ease-out cubic.
  function count(el, from, to, dur, delay, parts) {
    stopCount(el);
    const c = el._cnt = el._cnt || {};
    const write = function (v) { c.cur = v; c.last = parts.pre + v.toFixed(parts.dec) + parts.post; el.textContent = c.last; };
    const final = parts.pre + to.toFixed(parts.dec) + parts.post;
    if (reduced() || from === to || !window.requestAnimationFrame) { c.cur = to; c.last = final; el.textContent = final; return; }
    write(from);
    const t0 = performance.now() + (delay || 0);
    (function step(now) {
      const p = Math.min(1, Math.max(0, (now - t0) / dur));
      write(p >= 1 ? to : from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) c.raf = requestAnimationFrame(step); else c.raf = 0;
    })(performance.now());
  }
  M.count = function (el, to, dur) {
    const p = numParts(el.textContent); if (!p) return;
    count(el, p.n, to === undefined ? p.n : to, dur || 600, 0, p);
  };
  function onNumber(el, oldText) {
    if (el._cnt && el.textContent === el._cnt.last) return; // our own write
    const nu = numParts(el.textContent);
    const old = el._cnt && el._cnt.raf ? { n: el._cnt.cur } : numParts(oldText || '');
    stopCount(el);
    if (!nu || !old || old.n === nu.n || reduced()) return;
    count(el, old.n, nu.n, 600, 0, nu);
  }
  const NUM = '.num, .sess-bpm, [data-count]';

  // ---------- progress bars ----------
  function bars(view, delay) {
    slice.call(view.querySelectorAll('.meter > span')).forEach(function (s) {
      track(play(s, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 800, delay: delay + 200, easing: EASE, fill: 'backwards' }));
    });
  }

  // ---------- press feedback ----------
  const LG = '.row, a.card, .card.link, .picker-card, .sheet-opt, .btn.big, .btn.block, summary';
  const SM = 'button, a.btn, [role="button"], .pill, .chip.link, a.chip, .seg a, .tabbar a, .navrail a, .brand, .appbar-title, .sess-chip, label.btn, .linkbtn';
  const KEYS = '.wk, .bk, .fb-cell';
  const PRIMARY = '.btn.primary.big, .sess-go, dialog.session .btn.primary';
  const downs = new Map();
  function target(n) {
    if (!n || !n.closest) return null;
    const k = n.closest(KEYS);
    if (k) return { el: k, mode: 'key' };
    const el = n.closest(LG + ',' + SM);
    if (!el || el.disabled || el.closest('[data-nopress]') || el.getAttribute('aria-disabled') === 'true') return null;
    if (el.matches('.m-ghost *, input, select, textarea')) return null;
    const lg = el.matches(LG) || (el.offsetWidth > 240 && el.offsetHeight >= 44 && !el.matches('.chip, .pill, .seg a'));
    return { el: el, mode: lg ? 'lg' : 'sm' };
  }
  function scaleOf(el) { const s = parseFloat(window.getComputedStyle(el).scale); return isFinite(s) ? s : 1; }
  function pressDown(e) {
    if (reduced() || !can) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const t = target(e.target);
    if (!t) return;
    const to = t.mode === 'key' ? 0.97 : t.mode === 'lg' ? 0.97 : 0.9;
    const dur = t.mode === 'key' ? 70 : 120;
    const go = function () {
      const old = downs.get(e.pointerId);
      if (old && old.anim) old.anim.cancel();
      const from = scaleOf(t.el);
      const a = t.el.animate([{ scale: from }, { scale: to }], { duration: dur, easing: 'ease-out', fill: 'forwards' });
      downs.set(e.pointerId, { el: t.el, mode: t.mode, anim: a, to: to });
    };
    // keys: the sound starts first; the highlight follows on the next frame
    downs.set(e.pointerId, { el: t.el, mode: t.mode, anim: null, to: to });
    if (t.mode === 'key') requestAnimationFrame(go); else go();
  }
  function pressUp(e) {
    const d = downs.get(e.pointerId);
    if (!d) return;
    downs.delete(e.pointerId);
    const el = d.el;
    if (d.anim) d.anim.cancel();
    const from = d.anim ? Math.min(1, Math.max(d.to, scaleOf(el))) : 1;
    const primary = d.mode !== 'key' && el.matches(PRIMARY);
    if (primary) {
      el.animate([{ scale: from, easing: EASE }, { scale: 1.05, offset: 0.3, easing: EASE }, { scale: 1 }], { duration: 900 });
    } else {
      el.animate([{ scale: from }, { scale: 1 }], { duration: d.mode === 'key' ? 120 : 380, easing: EASE });
    }
  }
  document.addEventListener('pointerdown', pressDown, true);
  window.addEventListener('pointerup', pressUp, true);
  window.addEventListener('pointercancel', pressUp, true);

  // ---------- dropdowns: native <details>, with a measured-height animation ----------
  function kids(d) { return slice.call(d.children).filter(function (c) { return c.tagName !== 'SUMMARY'; }); }
  function settle(d) {
    (d._m || []).forEach(function (a) { try { a.cancel(); } catch (e) {} });
    d._m = null;
    if (d._wantOpen !== undefined) d.open = d._wantOpen;
    d._wantOpen = undefined;
    d.classList.remove('closing', 'm-busy');
  }
  function toggle(d, open) {
    if (!d || d.tagName !== 'DETAILS') return;
    if (d._m) settle(d);
    if (d.open === open) return;
    const sum = d.querySelector(':scope > summary');
    if (!can || reduced() || !sum) { d.open = open; return; }
    const cs = window.getComputedStyle(d);
    const edge = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
    const closedH = sum.getBoundingClientRect().height + edge;
    const body = kids(d);
    d.classList.add('m-busy');
    let h1, a;
    if (open) {
      d.open = true;
      h1 = d.getBoundingClientRect().height;
      d._wantOpen = true;
      a = [d.animate([{ height: closedH + 'px' }, { height: h1 + 'px' }], { duration: 600, easing: EASE })];
      body.forEach(function (c) { a.push(c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 100, easing: EASE, fill: 'backwards' })); });
    } else {
      h1 = d.getBoundingClientRect().height;
      d._wantOpen = false;
      d.classList.add('closing');
      a = [d.animate([{ height: h1 + 'px' }, { height: closedH + 'px' }], { duration: 450, easing: EASE, fill: 'forwards' })];
      body.forEach(function (c) { a.push(c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: EASE, fill: 'forwards' })); });
    }
    d._m = a;
    a[0].finished.then(function () { if (d._m === a) settle(d); }, function () {});
  }
  M.toggle = function (d, open, delay) {
    if (delay) setTimeout(function () { toggle(d, open); }, delay); else toggle(d, open);
  };
  // Expand all / Collapse all: the ones that change move 60 ms apart.
  M.toggleAll = function (list, open) {
    let i = 0;
    slice.call(list).forEach(function (d) { if (d.open === open) return; M.toggle(d, open, i++ * 60); });
  };
  document.addEventListener('click', function (e) {
    const s = e.target.closest && e.target.closest('summary');
    if (!s || s.parentNode.tagName !== 'DETAILS' || e.defaultPrevented) return;
    if (!can || reduced()) return;
    e.preventDefault();
    const d = s.parentNode;
    toggle(d, d._m ? d._wantOpen === false : !d.open);
  });

  // ---------- sheets, dialogs and the scrim ----------
  function dlgKind(d) { return d.classList.contains('session') ? 'page' : d.classList.contains('sheet') && window.innerWidth < 700 ? 'sheet' : 'dialog'; }
  function scrimFor(d, dur) {
    if (d.classList.contains('session')) return null;
    const s = document.createElement('div');
    s.className = 'm-scrim';
    document.body.appendChild(s);
    d._scrim = s;
    return s;
  }
  function dialogIn(d) {
    if (!can) return;
    (d._m || []).forEach(function (a) { try { a.cancel(); } catch (e) {} });
    const k = dlgKind(d);
    const dur = k === 'dialog' ? 400 : 900;
    const kf = k === 'sheet' ? [{ transform: 'translate3d(0,100%,0)' }, { transform: 'translate3d(0,0,0)' }]
      : k === 'page' ? [{ transform: T(100, 1) }, { transform: T(0, 1) }]
      : [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'scale(1)' }];
    const a = [play(d, kf, { duration: dur, easing: EASE })];
    const s = scrimFor(d);
    if (s) a.push(play(s, [{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing: EASE }));
    d._m = a.filter(Boolean);
  }
  function dialogOut(d, fin) {
    if (!can) { fin(); return; }
    (d._m || []).forEach(function (a) { try { a.cancel(); } catch (e) {} });
    const k = dlgKind(d);
    const dur = k === 'dialog' ? 250 : 760;
    const kf = k === 'sheet' ? [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,100%,0)' }]
      : k === 'page' ? [{ transform: T(0, 1) }, { transform: T(100, 1) }]
      : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.96)' }];
    const a = [play(d, kf, { duration: dur, easing: EASE, fill: 'forwards' })];
    if (d._scrim) a.push(play(d._scrim, [{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: EASE, fill: 'forwards' }));
    d._m = a.filter(Boolean);
    const scrim = d._scrim; d._scrim = null;
    const end = function () { if (scrim) scrim.remove(); fin(); (d._m || []).forEach(function (x) { try { x.cancel(); } catch (e) {} }); d._m = null; };
    if (d._m[0]) d._m[0].finished.then(end, function () { if (scrim) scrim.remove(); }); else end();
  }
  if (typeof HTMLDialogElement !== 'undefined') {
    const showModal = HTMLDialogElement.prototype.showModal, close = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal = function () {
      const was = this.open;
      showModal.apply(this, arguments);
      if (!was) { this._closing = false; try { dialogIn(this); } catch (e) {} }
    };
    HTMLDialogElement.prototype.close = function (rv) {
      const d = this;
      if (!d.open || d._closing) return close.call(d, rv);
      d._closing = true;
      try { dialogOut(d, function () { d._closing = false; close.call(d, rv); }); } catch (e) { d._closing = false; close.call(d, rv); }
    };
    // Escape on a sheet or confirm closes with the same animation (the session screen handles its own Escape).
    document.addEventListener('cancel', function (e) {
      const d = e.target;
      if (d && d.tagName === 'DIALOG' && !d.classList.contains('session') && can) { e.preventDefault(); d.close(); }
    }, true);
  }

  // A confirm dialog in the app's own style (replaces window.confirm). Returns a Promise<boolean>.
  PP.confirm = function (text, okLabel, cancelLabel) {
    const h = PP.h;
    return new Promise(function (resolve) {
      const d = h('dialog', { class: 'dlg', 'aria-label': text });
      let result = false;
      const ok = h('button', { class: 'btn primary', type: 'button', text: okLabel || 'OK', onclick: function () { result = true; d.close(); } });
      const no = h('button', { class: 'btn', type: 'button', text: cancelLabel || 'Cancel', onclick: function () { d.close(); } });
      d.appendChild(h('div', { class: 'dlg-body' }, h('p', { class: 'dlg-text', text: text }), h('div', { class: 'dlg-actions' }, no, ok)));
      d.addEventListener('close', function () { d.remove(); resolve(result); });
      document.body.appendChild(d);
      d.showModal();
      no.focus();
    });
  };

  // ---------- toasts ----------
  function toastIn(n) {
    track(play(n, [{ opacity: 0, transform: 'translate3d(0,24px,0)' }, { opacity: 1, transform: 'translate3d(0,0,0)' }], { duration: 450, easing: EASE }));
  }
  M.out = function (n, dur) {
    if (!n) return Promise.resolve();
    return new Promise(function (resolve) {
      const a = play(n, [{ opacity: 1, transform: 'translate3d(0,0,0)' }, { opacity: 0, transform: 'translate3d(0,24px,0)' }], { duration: dur || 300, easing: EASE, fill: 'forwards' });
      done(a, function () { n.remove(); resolve(); });
    });
  };

  // ---------- list rows ----------
  let keys = new Set();
  function rowKeys() { keys = new Set(slice.call(document.querySelectorAll('[data-key]')).map(function (n) { return n.getAttribute('data-key'); })); }
  M.rowIn = function (el) {
    if (!can || reduced()) return;
    const hgt = el.getBoundingClientRect().height;
    const a = el.animate([{ height: '0px', opacity: 0, overflow: 'hidden' }, { height: hgt + 'px', opacity: 1, overflow: 'hidden' }], { duration: 500, easing: EASE });
    a.finished.then(function () {}, function () {});
  };
  M.rowOut = function (el) {
    if (el && el.getAttribute) keys.delete(el.getAttribute('data-key'));
    if (!can || reduced() || !el) return Promise.resolve();
    const hgt = el.getBoundingClientRect().height;
    return new Promise(function (resolve) {
      const a = el.animate([{ height: hgt + 'px', opacity: 1, overflow: 'hidden' }, { height: '0px', opacity: 0, overflow: 'hidden', paddingTop: 0, paddingBottom: 0, marginTop: 0, marginBottom: 0 }], { duration: 400, easing: EASE, fill: 'forwards' });
      done(a, resolve);
    });
  };

  // ---------- filters: old results fade out (150 ms), new ones rise in 38 ms apart ----------
  M.swap = function (box, fn) {
    if (!can || reduced() || !box.firstChild || !box.isConnected) { fn(); return; }
    const tok = box._tok = (box._tok || 0) + 1;
    if (box._fade) box._fade.cancel();
    const a = box._fade = box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' });
    a.finished.then(function () {
      if (tok !== box._tok) return;
      fn(); a.cancel(); box._fade = null;
      slice.call(box.children).forEach(function (c, i) {
        c.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 450, delay: Math.min(i, 12) * 38, easing: EASE, fill: 'backwards' });
      });
    }, function () {});
  };

  // ---------- timer end: a gentle breath on the time ----------
  M.breathe = function (el) {
    if (!can || reduced() || !el) return;
    el.animate([{ scale: 1 }, { scale: 1.03 }, { scale: 1 }], { duration: 900, iterations: 2, easing: 'ease-in-out' });
  };

  // ---------- segmented controls: the highlight slides, labels cross-fade ----------
  const SELECTED = '[aria-pressed="true"], [aria-current="true"], .on';
  let segClick = null;
  function segRect(seg) {
    const b = seg.querySelector(SELECTED);
    return b ? { x: b.offsetLeft, w: b.offsetWidth } : null;
  }
  function segPlace(seg, from) {
    let ind = seg._ind;
    if (!ind || ind.parentNode !== seg) {
      ind = seg._ind = document.createElement('span');
      ind.className = 'm-seg-ind'; ind.setAttribute('aria-hidden', 'true');
      seg.insertBefore(ind, seg.firstChild);
    }
    const r = segRect(seg);
    if (!r) { ind.style.opacity = '0'; seg._last = null; return; }
    if (from === undefined) from = seg._last;
    if (from && !from.w) from = null;
    ind.style.opacity = '1'; ind.style.width = r.w + 'px'; ind.style.transform = 'translateX(' + r.x + 'px)';
    if (from && (from.x !== r.x || from.w !== r.w) && can && !reduced() && seg.isConnected) {
      if (seg._anim) seg._anim.cancel();
      seg._anim = ind.animate([{ transform: 'translateX(' + from.x + 'px)', width: from.w + 'px' }, { transform: 'translateX(' + r.x + 'px)', width: r.w + 'px' }], { duration: 400, easing: EASE });
    }
    seg._last = r;
  }
  function segEnhance(seg) {
    if (seg._enh) return;
    seg._enh = true;
    seg.classList.add('m-seg');
    const key = seg.getAttribute('aria-label') || '';
    const from = segClick && segClick.key === key && performance.now() - segClick.t < 800 ? segClick.rect : null;
    segPlace(seg, from);
    // A seg built while hidden (the picker hides the app bar) measures 0: place it again once it has a size.
    if (window.ResizeObserver) new ResizeObserver(function () { const r = segRect(seg); if (r && seg._last && (r.x !== seg._last.x || r.w !== seg._last.w)) segPlace(seg, false); else if (r && !seg._last) segPlace(seg, false); }).observe(seg);
    new MutationObserver(function () { segPlace(seg); }).observe(seg, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-current', 'class'] });
  }
  document.addEventListener('pointerdown', function (e) {
    const seg = e.target.closest && e.target.closest('.seg');
    if (seg && seg._last) segClick = { key: seg.getAttribute('aria-label') || '', rect: seg._last, t: performance.now() };
  }, true);

  // ---------- what happens when nodes appear or text changes anywhere ----------
  function scan(n) {
    if (n.nodeType !== 1) return;
    if (n.matches('.seg')) segEnhance(n);
    slice.call(n.querySelectorAll('.seg')).forEach(segEnhance);
    if (n.classList.contains('pwa-note')) toastIn(n);
    const rows = n.matches('[data-key]') ? [n] : slice.call(n.querySelectorAll('[data-key]'));
    rows.forEach(function (r) {
      const k = r.getAttribute('data-key');
      if (!keys.has(k)) { keys.add(k); M.rowIn(r); }
    });
  }
  new MutationObserver(function (list) {
    list.forEach(function (r) {
      if (r.type === 'childList') {
        slice.call(r.addedNodes).forEach(scan);
        const el = r.target.nodeType === 1 ? r.target : null;
        if (el && el.matches && el.matches(NUM) && r.removedNodes.length) {
          onNumber(el, slice.call(r.removedNodes).map(function (x) { return x.textContent; }).join(''));
        }
      } else if (r.type === 'characterData') {
        const el = r.target.parentNode;
        if (el && el.matches && el.matches(NUM)) onNumber(el, r.oldValue);
      }
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, characterDataOldValue: true });

  // ---------- theme switch: colours cross-fade on every screen at once ----------
  (function () {
    let t = 0;
    function fade() {
      if (reduced()) return;
      const r = document.documentElement;
      r.classList.add('m-theme'); clearTimeout(t);
      t = setTimeout(function () { r.classList.remove('m-theme'); }, 420);
    }
    new MutationObserver(fade).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (window.matchMedia) {
      const dq = window.matchMedia('(prefers-color-scheme: dark)');
      if (dq.addEventListener) dq.addEventListener('change', fade);
    }
  })();

  // ---------- the router hook ----------
  const orig = PP.render;
  let prev = null, prevInstr = null, carry = null;
  const instr = function () { try { return PP.shell.instrument(); } catch (e) { return 'piano'; } };

  PP.render = function () {
    finishAll(); // a tap during a transition: jump to the end state, then go on
    const nu = info(location.hash);
    // #piano and #guitar only set the instrument and redirect to #home: keep the old page up meanwhile.
    if (nu.v === 'piano' || nu.v === 'guitar') {
      if (!carry && prev && !reduced()) carry = makeGhost();
      if (carry) mountGhost(carry, 10);
      try { orig(); } catch (e) { if (carry) { carry.el.remove(); carry = null; } throw e; }
      return;
    }
    const now = instr();
    const switched = prevInstr !== null && now !== prevInstr && !carry;
    let plan = decide(prev, nu, switched);
    if (plan && reduced()) plan = { kind: 'land', delay: 0, appbar: !prev };
    let ghost = carry; carry = null;
    if (!ghost && plan && (plan.kind === 'push' || plan.kind === 'pop' || plan.kind === 'slide')) ghost = makeGhost();
    const wasPicking = document.body.classList.contains('picking');
    try { orig(); } catch (e) { if (ghost) ghost.el.remove(); throw e; }
    prev = nu; prevInstr = instr();
    rowKeys();
    const view = $('view');
    if (!plan || !view) { if (ghost) ghost.el.remove(); return; }
    if (plan.kind === 'land') { if (ghost) ghost.el.remove(); ghost = null; } else slideIn(plan, ghost, view);
    land(slice.call(view.children), plan.delay);
    bars(view, plan.delay);
    if (nu.v === 'home' && !reduced()) {
      slice.call(view.querySelectorAll('.today-stats .num')).forEach(function (el) {
        const p = numParts(el.textContent);
        if (p) count(el, 0, p.n, 1150, plan.delay, p);
      });
    }
    const chrome = [];
    if (plan.appbar) chrome.push($('appbar'));
    if (plan.chrome || wasPicking) { chrome.push($('appbar'), $('tabbar'), document.querySelector('.rail')); }
    fadeIn(chrome.filter(function (c, i, a) { return c && a.indexOf(c) === i && c.getClientRects().length > 0; }), plan.delay);
  };
  // Boot already ran PP.render? (motion.js loads before main.js, so no.) Keep the native listener pointing at the hook.
  M.orig = orig;
})(window.PP);
