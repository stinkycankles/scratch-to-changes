import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../gtr-engine.js');
require('../audio.js');
require('../data-lessons.js');
require('../data-guitar-lessons.js');
const PP = globalThis.PP;
const G = PP.music.gtr;

const lessons = [];
(PP.GSTAGES || []).forEach((s) => s.lessons.forEach((l) => lessons.push(l)));

function bad(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).filter((tok) => {
    const t = G.token(tok);
    if (t.rest) return false;
    const n = tok.replace(/[~]/g, '').split(':')[0].split('!')[0].split('+').length;
    return t.parts.length !== n;
  });
}

test('guitar lessons have ids, structure and unique ids', () => {
  const seen = new Set();
  for (const l of lessons) {
    assert.match(l.id, /^g\d+\.\d+$/, l.id);
    assert.ok(!seen.has(l.id), 'duplicate ' + l.id); seen.add(l.id);
    assert.ok(l.why && l.chunks && l.chunks.length >= 3 && l.more && l.check && l.check.length, l.id);
  }
});

test('every play string in guitar lessons parses', () => {
  for (const l of lessons) {
    const all = [];
    (l.chunks || []).forEach((c, i) => { if (c.play) all.push(['chunk ' + (i + 1), c.play]); });
    (l.ex || []).forEach((e, i) => { if (e.play != null) all.push(['ex ' + (i + 1), e.play]); });
    for (const [w, p] of all) assert.deepEqual(bad(p), [], `${l.id} ${w}: ${p}`);
  }
});
