/* Microphone input: pitch (YIN) and loudness onsets.
   Audio is analysed live, frame by frame, and thrown away. Nothing is recorded, stored or uploaded.
   The pure functions at the top have no browser dependencies and are tested in Node. */
(function () {
  const PP = window.PP = window.PP || {};

  // ---------- pure helpers (tested in Node) ----------
  function rms(buf, from, to) {
    from = from || 0; to = to === undefined ? buf.length : to;
    let s = 0;
    for (let i = from; i < to; i++) s += buf[i] * buf[i];
    return to > from ? Math.sqrt(s / (to - from)) : 0;
  }

  // YIN (de Cheveigné and Kawahara, 2002). Returns {freq, clarity} or null when there is no clear pitch.
  function yin(buf, sampleRate, opts) {
    opts = opts || {};
    const threshold = opts.threshold || 0.12;
    const minFreq = opts.minFreq || 60, maxFreq = opts.maxFreq || 1600;
    if (rms(buf) < (opts.minRms === undefined ? 0.01 : opts.minRms)) return null;
    const minTau = Math.max(2, Math.floor(sampleRate / maxFreq));
    const maxTau = Math.min(Math.ceil(sampleRate / minFreq), Math.floor(buf.length / 2));
    if (maxTau <= minTau + 1) return null;
    const W = buf.length - maxTau;
    // 1. difference function, 2. cumulative mean normalised difference
    const c = new Float32Array(maxTau + 2);
    c[0] = 1;
    let running = 0;
    for (let tau = 1; tau <= maxTau; tau++) {
      let d = 0;
      for (let i = 0; i < W; i++) { const x = buf[i] - buf[i + tau]; d += x * x; }
      running += d;
      c[tau] = running ? d * tau / running : 1;
    }
    // 3. absolute threshold: first dip under the threshold, then walk down to its local minimum
    let tau = -1;
    for (let t = minTau; t <= maxTau; t++) {
      if (c[t] < threshold) {
        while (t + 1 <= maxTau && c[t + 1] < c[t]) t++;
        tau = t; break;
      }
    }
    if (tau < 0) return null;
    // 4. parabolic interpolation for sub-sample accuracy
    let better = tau;
    if (tau > 1 && tau < maxTau) {
      const a = c[tau - 1], b = c[tau], d2 = c[tau + 1];
      const den = a + d2 - 2 * b;
      if (den > 0) better = tau + (a - d2) / (2 * den);
    }
    const freq = sampleRate / better;
    if (freq < minFreq || freq > maxFreq) return null;
    return { freq: freq, clarity: Math.max(0, Math.min(1, 1 - c[tau])) };
  }

  function freqToMidi(f) { return 69 + 12 * Math.log2(f / 440); }
  // Nearest equal-tempered note and how far off it is, in cents (-50..50).
  function nearest(f) {
    const x = freqToMidi(f), m = Math.round(x);
    return { midi: m, cents: Math.round((x - m) * 100) };
  }

  // Turns a stream of per-frame pitches into discrete notes, for "play it back" exercises.
  // A note counts once it holds steady for `hold` frames. The same note again needs a gap
  // (a few frames without pitch) or a new attack, so one long note is never counted twice.
  function NoteTracker(opts) {
    opts = opts || {};
    const hold = opts.hold || 4, gap = opts.gap || 3;
    let cand = null, count = 0, last = null, quiet = gap;
    return {
      feed: function (midi, attack) {
        if (midi === null || midi === undefined) { quiet++; cand = null; count = 0; return null; }
        if (attack) { quiet = gap; count = 0; } // a fresh attack starts the count again
        if (midi !== cand) { cand = midi; count = 0; }
        count++;
        if (count === hold && (midi !== last || quiet >= gap)) { last = midi; quiet = 0; return midi; }
        if (count > hold) quiet = 0;
        return null;
      },
      reset: function () { cand = null; count = 0; last = null; quiet = gap; }
    };
  }

  // Loudness onsets. Feed one level (RMS) per frame; returns true when a new attack starts.
  // An attack is a level above `floor` that jumps by `ratio` over the quietest of the last few frames,
  // at least `refractory` seconds after the previous one.
  function OnsetDetector(opts) {
    opts = opts || {};
    const floor = opts.floor || 0.02, ratio = opts.ratio || 2, refractory = opts.refractory || 0.1, look = opts.look || 4;
    const hist = [];
    let lastT = -Infinity;
    return {
      feed: function (level, t) {
        const base = hist.length ? Math.min.apply(null, hist) : 0;
        hist.push(level); if (hist.length > look) hist.shift();
        if (level >= floor && level >= Math.max(base, 0.002) * ratio && t - lastT >= refractory) { lastT = t; return true; }
        return false;
      }
    };
  }
  function onsets(levels, frameTime, opts) {
    const d = OnsetDetector(opts), out = [];
    levels.forEach(function (l, i) { const t = i * frameTime; if (d.feed(l, t)) out.push(t); });
    return out;
  }

  // Target times for a rhythm take. sub 1 = quarter notes, 2 = eighths.
  // With swing the off-beat eighth lands two thirds of the way through the beat (triplet feel).
  function rhythmGrid(start, spb, beats, sub, swing) {
    const g = [];
    for (let b = 0; b < beats; b++) {
      const t = start + b * spb;
      g.push(t);
      if (sub === 2) g.push(t + spb * (swing ? 2 / 3 : 1 / 2));
    }
    return g;
  }

  // Match each target to the nearest unused onset within `tol` seconds.
  // Returns per-target offsets (seconds, + is late), plus counts of misses and extra hits.
  function scoreRhythm(onsetTimes, grid, tol) {
    tol = tol || 0.09;
    const used = onsetTimes.map(function () { return false; });
    const results = grid.map(function (g) {
      let best = -1, bd = Infinity;
      onsetTimes.forEach(function (o, i) { const d = Math.abs(o - g); if (!used[i] && d < bd) { bd = d; best = i; } });
      if (best >= 0 && bd <= tol) { used[best] = true; return { target: g, offset: onsetTimes[best] - g }; }
      return { target: g, offset: null };
    });
    const hits = results.filter(function (r) { return r.offset !== null; });
    const mean = hits.length ? hits.reduce(function (s, r) { return s + r.offset; }, 0) / hits.length : 0;
    const spread = hits.length ? Math.sqrt(hits.reduce(function (s, r) { return s + (r.offset - mean) * (r.offset - mean); }, 0) / hits.length) : 0;
    return {
      results: results,
      hits: hits.length,
      misses: results.length - hits.length,
      extras: used.filter(function (u) { return !u; }).length,
      mean: mean,
      spread: spread
    };
  }

  PP.mic = { rms: rms, yin: yin, freqToMidi: freqToMidi, nearest: nearest, NoteTracker: NoteTracker, OnsetDetector: OnsetDetector, onsets: onsets, rhythmGrid: rhythmGrid, scoreRhythm: scoreRhythm };
  if (typeof document === 'undefined') return; // Node: pure helpers only

  // ---------- browser capture ----------
  let stream = null, src = null, an = null, buf = null, raf = 0, starting = null;
  let state = 'off', error = '', muteUntil = 0;
  const subs = [], watchers = [];
  function set(s, msg) { state = s; error = msg || ''; watchers.forEach(function (f) { try { f(state, error); } catch (e) {} }); }

  function loop() {
    raf = requestAnimationFrame(loop);
    const ctx = PP.audio.ensure();
    an.getFloatTimeDomainData(buf);
    const t = ctx.currentTime;
    const muted = t < muteUntil;
    // Loudness from the newest 256 samples, for sharp onset timing. Pitch from the whole window.
    const level = muted ? 0 : rms(buf, buf.length - 256, buf.length);
    const p = muted ? null : yin(buf, ctx.sampleRate, { minFreq: 65, maxFreq: 1600 });
    const n = p && p.clarity > 0.8 ? nearest(p.freq) : null;
    const frame = { t: t, level: level, freq: p ? p.freq : null, clarity: p ? p.clarity : 0, midi: n ? n.midi : null, cents: n ? n.cents : 0, muted: muted };
    subs.slice().forEach(function (f) { try { f(frame); } catch (e) { console.error(e); } });
  }

  // Asks for the microphone. Only call this from a click: the browser shows its permission prompt.
  function start() {
    if (state === 'on') return Promise.resolve(true);
    if (starting) return starting;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      set('error', 'This browser cannot use a microphone here. Use the keyboard instead.');
      return Promise.resolve(false);
    }
    const ctx = PP.audio.ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    set('asking');
    starting = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      .then(function (s) {
        stream = s;
        src = ctx.createMediaStreamSource(s);
        an = ctx.createAnalyser(); an.fftSize = 2048;
        buf = new Float32Array(an.fftSize);
        src.connect(an); // not connected to the speakers, and never to a recorder
        set('on'); loop();
        return true;
      })
      .catch(function (e) {
        const denied = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
        set('error', denied ? 'Microphone access was blocked. You can keep using the keyboard, or allow the mic in your browser settings and try again.'
          : e && e.name === 'NotFoundError' ? 'No microphone found. You can keep using the keyboard.' : 'Could not start the microphone. You can keep using the keyboard.');
        return false;
      })
      .then(function (ok) { starting = null; return ok; });
    return starting;
  }
  function stop() {
    cancelAnimationFrame(raf); raf = 0;
    if (src) { try { src.disconnect(); } catch (e) {} }
    if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
    stream = src = an = buf = null;
    if (state !== 'off') set('off');
  }

  // A small "Listen to me" toggle with a listening indicator. onFrame gets every analysed frame.
  // Returns {el, stop}. The mic stops when the view is left (pass the view's cleanup list).
  function toggle(label, onFrame, cleanup, onChange) {
    const dot = PP.h('span', { class: 'mic-dot', 'aria-hidden': 'true' });
    const text = PP.h('span', { text: label });
    const b = PP.h('button', { class: 'btn mic-btn', type: 'button', 'aria-pressed': 'false' }, dot, text);
    const msg = PP.h('p', { class: 'small mic-msg', 'aria-live': 'polite', hidden: true });
    let mine = false;
    function render() {
      const on = mine && state === 'on';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('listening', on);
      text.textContent = on ? 'Listening… (stop)' : state === 'asking' && mine ? 'Waiting for permission…' : label;
      msg.hidden = !(mine && state === 'error');
      msg.textContent = state === 'error' ? error : '';
      if (onChange) onChange(on);
    }
    function off() { mine = false; const i = subs.indexOf(onFrame); if (i >= 0) subs.splice(i, 1); if (!subs.length) stop(); render(); }
    b.addEventListener('click', function () {
      if (mine && state === 'on') { off(); return; }
      mine = true; render();
      start().then(function (ok) { if (ok && mine && subs.indexOf(onFrame) < 0) subs.push(onFrame); if (!ok) mine = true; render(); });
    });
    const unwatch = (function () { watchers.push(render); return function () { const i = watchers.indexOf(render); if (i >= 0) watchers.splice(i, 1); }; })();
    if (cleanup) cleanup.push(function () { unwatch(); off(); });
    const el = PP.h('div', { class: 'mic-wrap' }, b, msg);
    return { el: el, stop: off, get on() { return mine && state === 'on'; } };
  }

  Object.assign(PP.mic, {
    start: start, stop: stop, toggle: toggle,
    // Ignore the mic for a while, so the app's own sound is not taken for the player's.
    mute: function (seconds) { const ctx = PP.audio.ensure(); if (ctx) muteUntil = Math.max(muteUntil, ctx.currentTime + seconds); },
    get state() { return state; },
    PRIVACY: 'The mic is analysed live in this browser and thrown away. Nothing is recorded, stored or uploaded.'
  });
})();
