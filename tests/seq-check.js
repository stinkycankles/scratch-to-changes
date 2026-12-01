// Checks that every string in the data files parses the same with the guitar-aware parser
// as with the original piano-only one, and that notation.fromSeq agrees on note counts.
// Run: node tests/seq-check.js
global.window = global;
global.document = undefined;
const path = require('path');
const root = path.join(__dirname, '..');
require(path.join(root, 'music.js'));
const M = PP.music;
function oldParse(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).map(function (tok) {
    const tie = tok.indexOf('~') >= 0;
    const parts = tok.replace(/~/g, '').split(':');
    const beats = parts[1] ? parseFloat(parts[1]) : 1;
    const midis = parts[0] === '_' ? [] : parts[0].split('+').map(function (n) {
      const p = M.parseName(n); return p ? p.midi : null;
    }).filter(function (x) { return x !== null; });
    return { midis: midis, beats: beats, tie: tie };
  });
}
// audio.js parseSeq, pulled out of the file so no AudioContext is needed.
const src = require('fs').readFileSync(path.join(root, 'audio.js'), 'utf8');
const body = src.slice(src.indexOf('function parseSeq'), src.indexOf('let active'));
const newParse = new Function('M', body + '; return parseSeq;')(M);

['data-lessons.js', 'data-theory.js', 'data-drills.js', 'data-standards.js'].forEach(function (f) {
  try { require(path.join(root, f)); } catch (e) { console.log('skip', f, e.message); }
});
const SEQ_TOK = /^(_|[A-G](#{1,2}|b{1,2})?-?\d(\+[A-G](#{1,2}|b{1,2})?-?\d)*)(:[\d.]+)?~?$/;
const strings = [];
(function walk(o, seen) {
  if (typeof o === 'string') { if (/\d/.test(o) && o.trim().split(/\s+/).every(function (t) { return SEQ_TOK.test(t); })) strings.push(o); return; }
  if (!o || typeof o !== 'object' || seen.has(o)) return;
  seen.add(o);
  Object.keys(o).forEach(function (k) { walk(o[k], seen); });
})(PP, new Set());
let diff = 0;
strings.forEach(function (s) {
  if (JSON.stringify(oldParse(s)) !== JSON.stringify(newParse(s))) { diff++; if (diff < 5) console.log('DIFF', s); }
});
const g = newParse('6/0!pm:0.5 5/2h:0.5 5/4:1~ C4@3b!lr:2 E4+G4+3/0');
const want = [[40], [47], [49], [60], [64, 67, 55]];
const ok = JSON.stringify(g.map(function (e) { return e.midis; })) === JSON.stringify(want);
console.log(strings.length + ' strings checked, ' + diff + ' differ; guitar sample ' + (ok ? 'ok' : 'WRONG ' + JSON.stringify(g)));
process.exit(diff || !ok ? 1 : 0);
