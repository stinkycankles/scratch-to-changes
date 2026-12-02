/* audio.js: Web Audio synth (piano, bass, drums), sequence player, transport, band. */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music;
  let ctx = null, master = null, comp = null, noiseBuf = null;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.85;
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      master.connect(comp); comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function now() { return ctx ? ctx.currentTime : 0; }

  // Mix a mic stream with everything the app plays (band, metronome, examples) into one stream
  // for recording. The speakers still get the app's sound as before. Returns null without Web Audio.
  function mix(micStream) {
    if (!ensure() || !ctx.createMediaStreamDestination) return null;
    const dest = ctx.createMediaStreamDestination();
    const src = ctx.createMediaStreamSource(micStream);
    src.connect(dest);
    comp.connect(dest);
    return {
      stream: dest.stream,
      release: function () {
        try { src.disconnect(); } catch (e) {}
        try { comp.disconnect(dest); } catch (e) {}
      }
    };
  }

  // Piano-like voice. dur === Infinity means held until release().
  function piano(midi, t, dur, vel) {
    if (!ensure()) return { release: function () {} };
    t = t === undefined ? ctx.currentTime : t;
    vel = vel === undefined ? 0.8 : vel;
    const f = M.freq(midi);
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(9000, f * 7 + 900), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(500, f * 1.6), t + 0.9);
    const peak = 0.2 * vel;
    const tau = Math.max(0.35, 1.5 - midi / 90);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.setTargetAtTime(peak * 0.05, t + 0.006, tau);
    const parts = [['triangle', 1, 1], ['sine', 2, 0.42], ['sine', 3, 0.16], ['sine', 4, 0.06]];
    const oscs = parts.map(function (p, i) {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = p[0]; o.frequency.value = f * p[1]; o.detune.value = i === 0 ? 0 : (i % 2 ? 3 : -3);
      og.gain.value = p[2];
      o.connect(og); og.connect(lp); o.start(t);
      return o;
    });
    lp.connect(g); g.connect(master);
    function stopAt(when) {
      oscs.forEach(function (o) { try { o.stop(when); } catch (e) {} });
    }
    if (isFinite(dur)) {
      g.gain.setTargetAtTime(0, t + dur, 0.07);
      stopAt(t + dur + 0.7);
      return { release: function () {} };
    }
    return {
      release: function () {
        const n = ctx.currentTime;
        const v = Math.max(0.0001, g.gain.value);
        g.gain.cancelScheduledValues(n);
        g.gain.setValueAtTime(v, n);
        g.gain.setTargetAtTime(0, n, 0.09);
        stopAt(n + 0.7);
      }
    };
  }

  // Plucked-string voice: clean electric-ish tone, bright pick attack that settles. opts {damp: short palm-muted, long}.
  function pluck(midi, t, dur, vel, o) {
    if (!ensure()) return { release: function () {} };
    o = o || {};
    t = t === undefined ? ctx.currentTime : t;
    vel = vel === undefined ? 0.8 : vel;
    const f = M.freq(midi);
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(7000, f * 8 + 1200), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(600, f * 2.2), t + (o.damp ? 0.1 : 0.5));
    const peak = 0.19 * vel;
    const tau = o.damp ? 0.07 : Math.max(0.5, 1.8 - midi / 70);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.003);
    g.gain.setTargetAtTime(peak * 0.04, t + 0.003, tau);
    const parts = [['sawtooth', 1, 0.5], ['triangle', 2, 0.35], ['sine', 3, 0.14]];
    const oscs = parts.map(function (p, i) {
      const os = ctx.createOscillator(), og = ctx.createGain();
      os.type = p[0]; os.frequency.value = f * p[1]; os.detune.value = i ? (i % 2 ? 4 : -4) : 0;
      og.gain.value = p[2];
      os.connect(og); og.connect(lp); os.start(t);
      return os;
    });
    lp.connect(g); g.connect(master);
    function stopAt(when) { oscs.forEach(function (os) { try { os.stop(when); } catch (e) {} }); }
    const len = o.damp ? Math.min(dur, 0.2) : dur;
    if (isFinite(len)) { g.gain.setTargetAtTime(0, t + len, o.damp ? 0.03 : 0.12); stopAt(t + len + 0.8); return { release: function () {} }; }
    return { release: function () {
      const n = ctx.currentTime, v = Math.max(0.0001, g.gain.value);
      g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(v, n); g.gain.setTargetAtTime(0, n, 0.1); stopAt(n + 0.8);
    } };
  }
  function isGuitar() { return !!(PP.shell && PP.shell.instrument && PP.shell.instrument() === 'guitar'); }
  // Voice for a note: opts.voice 'piano' | 'guitar', else the current instrument. Flags: pm = palm mute, lr = let ring.
  function note(guitar, midi, t, dur, vel, flags) {
    if (!guitar) return piano(midi, t, dur, vel);
    const fl = flags || [];
    const damp = fl.indexOf('pm') >= 0;
    return pluck(midi, t, fl.indexOf('lr') >= 0 ? dur * 1.6 : dur, vel, { damp: damp });
  }

  function bass(midi, t, dur, vel) {
    if (!ensure()) return;
    vel = vel === undefined ? 0.8 : vel;
    const f = M.freq(midi);
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420;
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain();
    o1.type = 'triangle'; o1.frequency.value = f;
    o2.type = 'sine'; o2.frequency.value = f * 2; g2.gain.value = 0.25;
    o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.42 * vel, t + 0.012);
    g.gain.setTargetAtTime(0.0001, t + dur * 0.8, 0.05);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.4); o2.stop(t + dur + 0.4);
  }

  function noise(t, dur, type, freqHz, peak, q) {
    if (!ensure()) return;
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freqHz; if (q) f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  function ride(t, vel) { noise(t, 0.38, 'highpass', 7200, 0.07 * vel); noise(t, 0.08, 'bandpass', 9500, 0.06 * vel, 2); }
  function hat(t, vel) { noise(t, 0.06, 'highpass', 9000, 0.1 * vel); }
  function click(t, accent) {
    if (!ensure()) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square'; o.frequency.value = accent ? 1600 : 1000;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(accent ? 0.18 : 0.11, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.06);
  }

  // Parse "C4 D4:2 E4+G4+B4 _:1 A4:2~ A4:1" into [{midis, beats, tie}]. A trailing ~ ties into the next event.
  function parseSeq(str) {
    return String(str).trim().split(/\s+/).filter(Boolean).map(function (tok) {
      const tie = tok.indexOf('~') >= 0;
      const parts = tok.replace(/~/g, '').split(':');
      const beats = parts[1] ? parseFloat(parts[1]) : 1;
      const head = parts[0].split('!');
      const midis = head[0] === '_' ? [] : head[0].split('+').map(function (n) {
        const p = M.parseName(n);
        if (p) return p.midi;
        const g = M.gtr && M.gtr.part(n);   // guitar "5/3", "C4@5", "5/5h"
        return g ? g.midi : null;
      }).filter(function (x) { return x !== null; });
      const out = { midis: midis, beats: beats, tie: tie };
      if (head.length > 1) out.flags = head.slice(1).filter(Boolean);
      return out;
    });
  }

  let active = [];
  function stopAll() {
    active.forEach(function (a) { a.cancel(); });
    active = [];
    if (PP.band) PP.band.stop();
    if (PP.metro) PP.metro.stop();
  }

  // Play a sequence; onStep(midis, ms, i) lets the UI light keys (i = event index, rests skipped). Returns {cancel, done}.
  function playSeq(seq, bpm, onStep, opts) {
    if (!ensure()) return { cancel: function () {} };
    opts = opts || {};
    if (typeof seq === 'string') seq = parseSeq(seq);
    const spb = 60 / (bpm || 100);
    let t = ctx.currentTime + 0.06;
    const timers = [];
    const voices = [];
    seq.forEach(function (ev, i) {
      const d = ev.beats * spb;
      const k = opts.legato === false ? 0.85 : 0.97;
      const prev = seq[i - 1];
      // Voice and per-event technique flags (parseSeq gives ev.flags from "!pm !lr !st !ar").
      const gtr = opts.voice ? opts.voice === 'guitar' : isGuitar();
      const fl = ev.flags || [];
      const order = ev.midis.slice().sort(function (a, b) { return a - b; });
      const strum = fl.indexOf('st') >= 0 || opts.strum === true;
      const arp = !strum && (fl.indexOf('ar') >= 0 || opts.arp === true);
      ev.midis.forEach(function (m) {
        // A note tied in from the previous event is already sounding: do not strike it again.
        if (prev && prev.tie && prev.midis.indexOf(m) >= 0) return;
        let len = ev.beats;
        for (let j = i; seq[j] && seq[j].tie && seq[j + 1] && seq[j + 1].midis.indexOf(m) >= 0; j++) len += seq[j + 1].beats;
        const rank = order.indexOf(m);
        const off = strum ? rank * 0.022 : arp ? rank * (d / Math.max(order.length, 1)) : 0;
        voices.push(note(gtr, m, t + off, len * spb * k + 0.05 - (arp ? off : 0), opts.vel || 0.78, fl));
      });
      if (onStep && ev.midis.length) {
        const delay = (t - ctx.currentTime) * 1000;
        timers.push(setTimeout(function () { onStep(ev.midis, d * 1000, i); }, delay));
      }
      t += d;
    });
    const handle = {
      cancel: function () { timers.forEach(clearTimeout); },
      end: t
    };
    timers.push(setTimeout(function () { if (opts.onEnd) opts.onEnd(); }, (t - ctx.currentTime) * 1000));
    active.push(handle);
    return handle;
  }

  class Transport {
    constructor(onBeat) { this.onBeat = onBeat; this.bpm = 100; this.running = false; this.beat = 0; }
    start(startBeat) {
      if (!ensure()) return;
      this.stop();
      this.beat = startBeat || 0;
      this.next = ctx.currentTime + 0.1;
      this.running = true;
      const self = this;
      this.timer = setInterval(function () { self.tick(); }, 25);
      this.tick();
    }
    tick() {
      while (this.running && this.next < ctx.currentTime + 0.14) {
        const spb = 60 / this.bpm;
        this.onBeat(this.beat, this.next, spb);
        this.beat++;
        this.next += spb;
      }
    }
    stop() { this.running = false; clearInterval(this.timer); }
  }

  // Metronome
  const metro = {
    t: null, on: false, beats: 4,
    toggle: function (bpm, beats) { if (this.on) this.stop(); else this.start(bpm, beats); return this.on; },
    start: function (bpm, beats) {
      const self = this;
      self.beats = beats || 4;
      if (!self.t) self.t = new Transport(function (b, time) { click(time, b % self.beats === 0); });
      self.t.bpm = bpm || 80; self.t.start(0); self.on = true;
    },
    setBpm: function (bpm) { if (this.t) this.t.bpm = bpm; },
    stop: function () { if (this.t) this.t.stop(); this.on = false; if (this.onStop) this.onStop(); }
  };

  // Rhythm lab player: pattern is array of {at: beat position, accent}
  function playPattern(pattern, bars, beatsPerBar, bpm, swing) {
    if (!ensure()) return;
    const spb = 60 / bpm;
    const t0 = ctx.currentTime + 0.1;
    for (let b = 0; b < bars; b++) {
      for (let k = 0; k < beatsPerBar; k++) click(t0 + (b * beatsPerBar + k) * spb, false && k === 0);
      pattern.forEach(function (p) {
        let at = p.at;
        if (swing && Math.abs((at % 1) - 0.5) < 0.001) at = Math.floor(at) + 2 / 3;
        const t = t0 + (b * beatsPerBar + at) * spb;
        piano(p.n || 67, t, 0.2, p.accent ? 0.95 : 0.65);
      });
    }
    return (bars * beatsPerBar * spb) * 1000;
  }

  // ----- Band: bass, piano comping, drums over a chord chart -----
  const band = {
    chart: [], // bars: [[sym, sym?], ...]
    bpm: 120, swing: true, inst: { piano: true, bass: true, drums: true }, comp: 'charleston', loop: true,
    countIn: true, onChord: null, onStop: null, transport: null, prevVoicing: null, running: false,
    expand: function () {
      // one chord per beat across the chart
      const out = [];
      band.chart.forEach(function (bar, bi) {
        const chords = bar.filter(Boolean);
        for (let k = 0; k < 4; k++) {
          const ci = chords.length === 1 ? 0 : k < 2 ? 0 : 1;
          out.push({ bar: bi, beat: k, sym: chords[Math.min(ci, chords.length - 1)], ci: Math.min(ci, chords.length - 1), len: chords.length === 1 ? 4 : 2, pos: chords.length === 1 ? k : k % 2 });
        }
      });
      return out;
    },
    start: function (chart) {
      if (!ensure()) return;
      band.stop();
      if (chart) band.chart = chart;
      band.beats = band.expand();
      if (!band.beats.length) return;
      band.prevVoicing = null;
      band.running = true;
      if (!band.transport) {
        band.transport = new Transport(function (b, t, spb) { band.onBeat(b, t, spb); });
      }
      band.transport.bpm = band.bpm;
      band.transport.start(band.countIn ? -4 : 0);
    },
    stop: function () {
      if (band.transport) band.transport.stop();
      const was = band.running;
      band.running = false;
      if (was && band.onStop) band.onStop();
    },
    setBpm: function (b) { band.bpm = b; if (band.transport) band.transport.bpm = b; },
    onBeat: function (b, t, spb) {
      if (b < 0) { click(t, b === -4); if (band.onCount) setTimeout(function () { band.onCount(-b); }, Math.max(0, (t - ctx.currentTime) * 1000)); return; }
      const total = band.beats.length;
      if (!band.loop && b >= total) { setTimeout(band.stop, Math.max(0, (t - ctx.currentTime) * 1000)); band.transport.stop(); return; }
      const i = b % total;
      const e = band.beats[i];
      const nextE = band.beats[(i + 1) % total];
      const swingOff = band.swing ? 2 / 3 : 0.5;
      const rand = function () { return 0.85 + Math.random() * 0.25; };
      const isChordStart = e.pos === 0;
      // UI callback
      if (band.onChord) {
        const nextSegment = band.beats.slice(i + 1).concat(band.beats.slice(0, i + 1)).find(function (x) { return x.sym !== e.sym || x.bar !== e.bar; });
        const delay = Math.max(0, (t - ctx.currentTime) * 1000);
        setTimeout(function () { if (band.running) band.onChord(e, nextSegment ? nextSegment.sym : null, b); }, delay);
      }
      // drums
      if (band.inst.drums) {
        ride(t, 0.9 * rand());
        if (e.beat === 1 || e.beat === 3) { hat(t, 0.9); ride(t + spb * swingOff, 0.55 * rand()); }
      }
      // bass
      if (band.inst.bass) {
        const c = M.parseChord(e.sym);
        if (c) {
          const rootMidi = M.rootMidiNear(c.pc, 36);
          const tones = M.chordMidis(c.root, c.q, rootMidi);
          let note = null;
          const third = tones[1] || rootMidi + 4, fifth = tones[2] || rootMidi + 7;
          if (e.len === 4 && e.pos < 3) note = [rootMidi, third, fifth][e.pos];
          else if (e.len === 2 && e.pos === 0) note = rootMidi;
          if (note === null) {
            // last beat of the chord: approach the next root by a half step
            const n = M.parseChord(nextE.sym);
            const target = n ? M.rootMidiNear(n.pc, 36) : rootMidi;
            note = target === rootMidi ? rootMidi + 9 : target > rootMidi ? target - 1 : target + 1;
          }
          if (note > 55) note -= 12;
          if (note < 33) note += 12;
          bass(note, t, spb * 0.92, 0.9 * rand());
        }
      }
      // piano comping
      if (band.inst.piano && isChordStart) {
        const gv = isGuitar() && M.gtr && M.gtr.bandVoicing;
        const v = (gv && M.gtr.bandVoicing(e.sym, band.prevVoicing)) || M.bestVoicing(e.sym, band.prevVoicing);
        if (v) {
          band.prevVoicing = v.midis;
          const play = function (when, beats, vel) {
            v.midis.forEach(function (m, n) { if (gv) pluck(m, when + n * 0.018, beats * spb, vel * rand()); else piano(m, when, beats * spb, vel * rand()); });
          };
          const segBeats = e.len;
          if (band.comp === 'sustained') play(t, segBeats * 0.95, 0.5);
          else if (band.comp === 'quarters') { for (let k = 0; k < segBeats; k++) play(t + k * spb, 0.5, k ? 0.42 : 0.6); }
          else {
            // Charleston: long on 1, short on the "and" of 2 (full-bar chords only)
            play(t, segBeats === 4 ? 1.4 : 1.8, 0.62);
            if (segBeats === 4) play(t + (1 + swingOff) * spb, 0.5, 0.55);
          }
        }
      }
    }
  };

  PP.audio = {
    ensure: ensure, now: now, unlocked: function () { return !!ctx && ctx.state === 'running'; }, mix: mix, piano: piano, pluck: pluck, bass: bass, click: click, parseSeq: parseSeq, playSeq: playSeq,
    stopAll: stopAll, Transport: Transport, playPattern: playPattern,
    noteOn: function (m) { return piano(m, undefined, Infinity, 0.85); },
    playNotes: function (midis, dur) { ensure(); midis.forEach(function (m) { piano(m, undefined, dur || 1.4, 0.75); }); }
  };
  PP.band = band;
  PP.metro = metro;
})(window.PP);
