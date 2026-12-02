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

  // Steadies the live pitch. Feed one MIDI number (or null) per frame; returns the stable note or null.
  // A note counts once `need` of the last `size` frames agree. A reading exactly one or two octaves away
  // from the current stable note (a common YIN slip on piano, where the 2nd harmonic is strong) is folded
  // back onto it, unless it keeps that new octave for a whole window.
  function PitchStabilizer(opts) {
    opts = opts || {};
    const size = opts.size || 5, need = opts.need || 3;
    const win = [];
    let stable = null, jump = 0;
    return {
      feed: function (midi) {
        let m = midi;
        if (m !== null && m !== undefined && stable !== null) {
          const d = m - stable;
          if (d !== 0 && Math.abs(d) % 12 === 0 && Math.abs(d) <= 24) {
            jump++;
            if (jump < size) m = stable; // a short octave slip: keep the note we had
          } else jump = 0;
        } else jump = 0;
        win.push(m === undefined ? null : m); if (win.length > size) win.shift();
        const counts = {};
        let best = null, bc = 0;
        win.forEach(function (v) { if (v === null) return; counts[v] = (counts[v] || 0) + 1; if (counts[v] > bc) { bc = counts[v]; best = v; } });
        stable = bc >= need ? best : (win.filter(function (v) { return v === null; }).length >= need ? null : stable);
        return stable;
      },
      reset: function () { win.length = 0; stable = null; jump = 0; },
      get value() { return stable; }
    };
  }

  // ---------- chords (chroma) ----------
  // Fold a magnitude spectrum (dB, as AnalyserNode.getFloatFrequencyData gives) into 12 pitch classes,
  // C = 0. Only 80-2000 Hz is used, where piano fundamentals and the first harmonics sit. Normalised to max 1.
  function chroma(db, sampleRate, fftSize) {
    const out = new Array(12).fill(0);
    const binHz = sampleRate / fftSize;
    const lo = Math.max(1, Math.floor(80 / binHz)), hi = Math.min(db.length - 1, Math.ceil(2000 / binHz));
    for (let i = lo; i <= hi; i++) {
      const mag = Math.pow(10, db[i] / 20);
      if (!(mag > 0)) continue;
      const midi = freqToMidi(i * binHz);
      const pc = ((Math.round(midi) % 12) + 12) % 12;
      // Higher bins are spread across more semitones' worth of harmonics; weight them down a little.
      out[pc] += mag * mag / Math.sqrt(i);
    }
    const mx = Math.max.apply(null, out);
    return mx > 0 ? out.map(function (v) { return v / mx; }) : out;
  }
  const CHORD_SHAPES = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], dim: [0, 3, 6], m7b5: [0, 3, 6, 10], '+': [0, 4, 8], sus4: [0, 5, 7], '6': [0, 4, 7, 9] };
  // Best chord for a chroma vector by cosine similarity against simple templates.
  // Returns {root (pitch class), quality, score 0..1}, or null when the input is silent.
  function matchChord(ch) {
    const norm = Math.sqrt(ch.reduce(function (s, v) { return s + v * v; }, 0));
    if (!norm) return null;
    let best = null;
    Object.keys(CHORD_SHAPES).forEach(function (q) {
      const shape = CHORD_SHAPES[q];
      for (let r = 0; r < 12; r++) {
        let dot = 0;
        shape.forEach(function (iv) { dot += ch[(r + iv) % 12]; });
        // Cosine against a 0/1 template, with a small penalty per extra note so triads beat 7ths they sit in.
        // A 6 chord has the same notes as a m7 (F6 = Dm7); in jazz the m7 reading is the likelier one.
        const score = dot / (norm * Math.sqrt(shape.length)) - shape.length * 0.005 - (q === '6' ? 0.01 : 0);
        if (!best || score > best.score) best = { root: r, quality: q, score: score };
      }
    });
    return best;
  }
  // Are these pitch classes all sounding? Each must reach `min` of the loudest class, and the sounding
  // classes outside the set must stay below `stray`. Order and octave don't matter.
  function hasPitchClasses(ch, pcs, opts) {
    opts = opts || {};
    const min = opts.min || 0.25, stray = opts.stray || 0.6;
    const want = {};
    pcs.forEach(function (p) { want[((p % 12) + 12) % 12] = true; });
    const missing = [], extra = [];
    for (let pc = 0; pc < 12; pc++) {
      if (want[pc] && ch[pc] < min) missing.push(pc);
      if (!want[pc] && ch[pc] >= stray) extra.push(pc);
    }
    return { ok: !missing.length && !extra.length, missing: missing, extra: extra };
  }

  // Play-along follower. Give it parsed events ([{midis, beats, tie}], as from PP.audio.parseSeq) and feed it
  // mic frames; it moves through the notes as they are heard. Rests and tied continuations are skipped.
  // Single notes match by pitch class (octave slips on cheap mics are common), on the steadied note.
  // A repeated note needs a release (silence or another note) in between, so one long note counts once.
  // Chords pass when the chroma shows all their pitch classes for `hold` frames, or, as the fallback,
  // when each of their notes has been heard one at a time.
  function Follower(events, opts) {
    opts = opts || {};
    const hold = opts.hold || 3;
    const steps = [];
    events.forEach(function (e, i) {
      if (!e.midis || !e.midis.length) return;
      const prev = events[i - 1];
      if (prev && prev.tie && prev.midis.join() === e.midis.join()) return;
      const pcs = [];
      e.midis.forEach(function (m) { const pc = ((m % 12) + 12) % 12; if (pcs.indexOf(pc) < 0) pcs.push(pc); });
      steps.push({ index: i, midis: e.midis, pcs: pcs });
    });
    let pos = 0, held = 0, released = true, lastPc = null, heard = {};
    function advance() { pos++; held = 0; heard = {}; released = false; return { advanced: true, pos: pos, index: steps[pos - 1].index, done: pos >= steps.length }; }
    const api = {
      steps: steps,
      get pos() { return pos; },
      get done() { return pos >= steps.length; },
      current: function () { return steps[pos] || null; },
      feed: function (f) {
        if (pos >= steps.length) return { advanced: false, pos: pos, done: true };
        const st = steps[pos];
        const m = f ? f.stable : null;
        const pc = m === null || m === undefined ? null : ((m % 12) + 12) % 12;
        if (pc !== lastPc) released = true; // something changed since the last match
        lastPc = pc;
        if (st.pcs.length === 1) {
          if (pc === st.pcs[0] && released) { lastPc = pc; return advance(); }
        } else {
          if (f && f.chroma && hasPitchClasses(f.chroma, st.pcs, opts).ok) held++; else held = 0;
          if (pc !== null && st.pcs.indexOf(pc) >= 0) heard[pc] = true;
          const all = st.pcs.every(function (p) { return heard[p]; });
          if (held >= hold || all) return advance();
        }
        return { advanced: false, pos: pos, done: false };
      },
      reset: function () { pos = 0; held = 0; released = true; lastPc = null; heard = {}; }
    };
    return api;
  }

  PP.mic = { rms: rms, yin: yin, freqToMidi: freqToMidi, nearest: nearest, NoteTracker: NoteTracker, OnsetDetector: OnsetDetector, onsets: onsets, rhythmGrid: rhythmGrid, scoreRhythm: scoreRhythm,
    PitchStabilizer: PitchStabilizer, chroma: chroma, matchChord: matchChord, hasPitchClasses: hasPitchClasses, Follower: Follower, CHORD_SHAPES: CHORD_SHAPES };
  if (typeof document === 'undefined') return; // Node: pure helpers only

  // ---------- browser capture ----------
  let stream = null, src = null, an = null, buf = null, fbuf = null, raf = 0, starting = null;
  let state = 'off', error = '', muteUntil = 0, chromaUsers = 0;
  const steady = PitchStabilizer({ size: 5, need: 3 });
  const subs = [], watchers = [];
  function set(s, msg) { state = s; error = msg || ''; watchers.forEach(function (f) { try { f(state, error); } catch (e) {} }); }

  // What the app remembers about the mic: whether it was allowed or blocked, and the chosen input. Lives in pref.mic.
  function memory() { const p = PP.store && PP.store.s && PP.store.s.pref; return (p && p.mic && typeof p.mic === 'object') ? p.mic : {}; }
  function remember(patch) {
    try {
      const p = PP.store.s.pref;
      if (!p.mic || typeof p.mic !== 'object') p.mic = {};
      let changed = false;
      Object.keys(patch).forEach(function (k) { if (p.mic[k] !== patch[k]) { p.mic[k] = patch[k]; changed = true; } });
      if (changed) PP.store.save();
    } catch (e) {}
  }
  // Inputs the browser lists. Names appear only after the mic has been allowed once.
  function devices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return Promise.resolve([]);
    return navigator.mediaDevices.enumerateDevices().then(function (l) {
      return l.filter(function (d) { return d.kind === 'audioinput'; }).map(function (d, i) { return { id: d.deviceId, label: d.label || 'Microphone ' + (i + 1) }; });
    }).catch(function () { return []; });
  }
  let lastLevel = 0;

  function loop() {
    raf = requestAnimationFrame(loop);
    const ctx = PP.audio.ensure();
    an.getFloatTimeDomainData(buf);
    const t = ctx.currentTime;
    const muted = t < muteUntil;
    // Loudness from the newest 256 samples, for sharp onset timing. Pitch from the whole window.
    const level = muted ? 0 : rms(buf, buf.length - 256, buf.length);
    const rg = PP.pitch ? PP.pitch.range(PP.shell && PP.shell.instrument ? PP.shell.instrument() : 'piano') : { minFreq: 65, maxFreq: 1600, minRms: 0.01, minClarity: 0.8, lowMidi: 0, highMidi: 127 };
    const p = muted ? null : yin(buf, ctx.sampleRate, { minFreq: rg.minFreq, maxFreq: rg.maxFreq, minRms: rg.minRms });
    let n = p && p.clarity > rg.minClarity ? nearest(p.freq) : null;
    if (n && (n.midi < rg.lowMidi - 1 || n.midi > rg.highMidi)) n = null;
    // `stable` is the steadied note (majority of recent frames, octave slips folded back); use it for answers.
    const stable = muted ? (steady.reset(), null) : steady.feed(n ? n.midi : null);
    let ch = null;
    if (chromaUsers > 0 && !muted && level > 0.01) { an.getFloatFrequencyData(fbuf); ch = chroma(fbuf, ctx.sampleRate, an.fftSize); }
    lastLevel = level;
    const frame = { t: t, level: level, freq: p ? p.freq : null, clarity: p ? p.clarity : 0, midi: n ? n.midi : null, cents: n ? n.cents : 0, stable: stable, chroma: ch, muted: muted };
    subs.slice().forEach(function (f) { try { f(frame); } catch (e) { console.error(e); } });
  }

  // Asks for the microphone. Only call this from a click: the browser shows its permission prompt.
  function start() {
    if (state === 'on') return Promise.resolve(true);
    if (starting) return starting;
    if (window.isSecureContext === false) {
      set('error', 'The microphone only works on a secure page: an https:// address, or http://localhost on this computer. Open the app that way, or keep using the keyboard.');
      return Promise.resolve(false);
    }
    if (!supported()) {
      set('error', 'This browser cannot use a microphone here. Use the keyboard instead.');
      return Promise.resolve(false);
    }
    const ctx = PP.audio.ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    set('asking');
    const dev = memory().device;
    function ask(exact) {
      const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
      if (exact) audio.deviceId = { exact: exact };
      return navigator.mediaDevices.getUserMedia({ audio: audio });
    }
    starting = (dev ? ask(dev).catch(function (e) {
      // The remembered input is unplugged: fall back to the default one.
      if (e && (e.name === 'OverconstrainedError' || e.name === 'NotFoundError')) { remember({ device: '' }); return ask(); }
      throw e;
    }) : ask())
      .then(function (s) {
        stream = s;
        src = ctx.createMediaStreamSource(s);
        an = ctx.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0.5;
        buf = new Float32Array(an.fftSize); fbuf = new Float32Array(an.frequencyBinCount);
        steady.reset();
        src.connect(an); // not connected to the speakers, and never to a recorder
        remember({ perm: 'granted' });
        set('on'); loop();
        return true;
      })
      .catch(function (e) {
        const denied = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
        if (denied) remember({ perm: 'denied' });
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
    stream = src = an = buf = fbuf = null; steady.reset();
    lastLevel = 0;
    if (state !== 'off') set('off');
  }
  // Choose another input. If the mic is on it restarts on the new one.
  function setDevice(id) {
    remember({ device: id || '' });
    if (state !== 'on') return Promise.resolve(true);
    stop(); return start();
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

  function supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }

  // A live readout of what the mic hears: the steadied note, spelled, plus how sharp or flat it is.
  // Feed it frames: display.update(frame). Shows "-" when nothing steady is heard.
  function noteDisplay(opts) {
    opts = opts || {};
    const name = PP.h('span', { class: 'mic-note-name', text: '-' });
    const cents = PP.h('span', { class: 'mic-note-cents small' });
    const el = PP.h('div', { class: 'mic-note', 'aria-live': 'off', title: 'What the mic hears' }, PP.h('span', { class: 'small muted', text: opts.label || 'Hearing' }), name, cents);
    let last = null;
    return {
      el: el,
      update: function (f) {
        const m = f && f.stable !== undefined ? f.stable : f && f.midi;
        if (m === null || m === undefined) { if (last !== null) { name.textContent = '-'; cents.textContent = ''; last = null; } return; }
        if (m !== last) { name.textContent = PP.music.pretty(PP.music.midiName((opts.inst || (PP.shell && PP.shell.instrument && PP.shell.instrument())) === 'guitar' ? m + 12 : m, opts.sharps)); last = m; }
        const c = f.midi === m ? Math.round(f.cents) : 0;
        cents.textContent = Math.abs(c) < 6 ? 'in tune' : (c > 0 ? '+' : '') + c + ' cents';
      },
      clear: function () { name.textContent = '-'; cents.textContent = ''; last = null; }
    };
  }

  // Play-along check: follow the player through a sequence by mic and light each note on the staff
  // as it is heard. No score, no pass or fail: it just waits for the next note.
  const ACCURACY = 'Works best on an acoustic piano. A digital piano through speakers is fine; headphones hide it from the mic. Phone mics are rougher, so play a little louder and hold each note.';

  function playAlong(seq, staff, cleanup) {
    if (!supported()) return PP.h('p', { class: 'small muted', text: 'Play-along needs a microphone, which this browser does not offer.' });
    const events = typeof seq === 'string' ? PP.audio.parseSeq(seq) : seq;
    const follow = PP.mic.Follower(events);
    if (!follow.steps.length) return PP.h('span');
    const chords = follow.steps.some(function (s) { return s.pcs.length > 1; });
    const disp = noteDisplay();
    const status = PP.h('span', { class: 'small muted play-along-status', 'aria-live': 'polite' });
    let chroma = false, wasOn = false;
    function show() {
      status.textContent = follow.done ? 'Done! Every note heard.' : 'Note ' + (follow.pos + 1) + ' of ' + follow.steps.length;
    }
    function restart() { follow.reset(); if (staff) staff.clear(); disp.clear(); show(); }
    const again = PP.h('button', { class: 'btn ghost small', type: 'button', text: 'Start over' });
    again.addEventListener('click', restart);
    const live = PP.h('div', { class: 'play-along-live', hidden: true }, disp.el, status, again);
    const t = toggle('Play along (mic)', function (f) {
      disp.update(f);
      if (follow.done) return;
      const r = follow.feed(f);
      if (r.advanced) { if (staff) staff.highlight(r.index); show(); }
    }, cleanup, function (on) {
      live.hidden = !on;
      if (on && chords && !chroma) { PP.mic.wantChroma(true); chroma = true; }
      if (!on && chroma) { PP.mic.wantChroma(false); chroma = false; }
      if (on && !wasOn) restart();
      wasOn = on;
    });
    const note = PP.h('p', { class: 'small muted', text: (chords ? 'Chords by mic are a rough guess. If it misses one, play its notes one at a time. ' : '') + ACCURACY });
    live.appendChild(note);
    return PP.h('div', { class: 'play-along' }, t.el, live);
  }

  Object.assign(PP.mic, {
    start: start, stop: stop, toggle: toggle, supported: supported, noteDisplay: noteDisplay, playAlong: playAlong,
    // Views that check chords ask for the chroma (12 pitch-class strengths) on each frame; it costs an FFT read.
    wantChroma: function (on) { chromaUsers = Math.max(0, chromaUsers + (on ? 1 : -1)); },
    // Ignore the mic for a while, so the app's own sound is not taken for the player's.
    mute: function (seconds) { const ctx = PP.audio.ensure(); if (ctx) muteUntil = Math.max(muteUntil, ctx.currentTime + seconds); },
    get state() { return state; },
    get level() { return lastLevel; },
    memory: memory, devices: devices, setDevice: setDevice, subscribe: function (f) { subs.push(f); return function () { const i = subs.indexOf(f); if (i >= 0) subs.splice(i, 1); if (!subs.length) stop(); }; },
    ACCURACY: ACCURACY,
    PRIVACY: 'The mic is analysed live in this browser and thrown away. Nothing is recorded, stored or uploaded.'
  });
})();
