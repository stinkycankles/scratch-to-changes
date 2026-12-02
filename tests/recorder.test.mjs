import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

globalThis.window = globalThis;
createRequire(import.meta.url)('../recorder.js');
const rec = globalThis.PP.rec;

test('pickMime takes the first supported container, or lets the browser choose', () => {
  assert.equal(rec.pickMime((m) => m.startsWith('audio/webm')), 'audio/webm;codecs=opus');
  assert.equal(rec.pickMime((m) => m === 'audio/mp4'), 'audio/mp4'); // Safari
  assert.equal(rec.pickMime(() => false), '');
  assert.equal(rec.pickMime(undefined), '');
  assert.equal(rec.pickMime(() => { throw new Error('x'); }), '');
});

test('formatDuration gives m:ss and h:mm:ss', () => {
  assert.equal(rec.formatDuration(0), '0:00');
  assert.equal(rec.formatDuration(9.9), '0:09');
  assert.equal(rec.formatDuration(75.4), '1:15');
  assert.equal(rec.formatDuration(600), '10:00');
  assert.equal(rec.formatDuration(3725), '1:02:05');
  assert.equal(rec.formatDuration(-3), '0:00');
  assert.equal(rec.formatDuration(NaN), '0:00');
});

test('takeName and numberTakes: oldest is Take 1, numbers stay put', () => {
  const t = new Date(2026, 10, 30, 14, 5).getTime();
  assert.equal(rec.takeName(3, t), 'Take 3 · 30 Nov 2026, 14:05');
  const takes = rec.numberTakes([{ id: 9, created: 300 }, { id: 4, created: 100 }, { id: 7, created: 200 }]);
  assert.deepEqual(takes.map((x) => [x.id, x.n]), [[4, 1], [7, 2], [9, 3]]);
});

test('takes are never part of the synced store', () => {
  // Sync sends only PP.store state; the recorder must not write to it or to localStorage.
  const src = readFileSync(new URL('../recorder.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/PP\.store|localStorage|fetch\(|XMLHttpRequest|sendBeacon/.test(src));
  assert.match(rec.PRIVACY, /never uploaded or synced/);
});

test('slug makes short, safe file-name parts', () => {
  assert.equal(rec.slug('Lesson 1.2: Hands together!'), 'lesson-1-2-hands-together');
  assert.equal(rec.slug(''), 'take');
  assert.equal(rec.slug('!!!'), 'take');
  const long = rec.slug('a '.repeat(60));
  assert.ok(long.length <= 48 && !long.endsWith('-'));
});

test('extFor and fileName match the container', () => {
  assert.equal(rec.extFor('audio/webm;codecs=opus'), 'webm');
  assert.equal(rec.extFor('audio/mp4'), 'm4a');
  assert.equal(rec.extFor('audio/ogg'), 'ogg');
  assert.equal(rec.extFor(''), 'webm');
  const created = new Date(2026, 10, 30, 14, 5).getTime();
  assert.equal(rec.fileName({ created, n: 3, mime: 'audio/webm' }, 'Lesson 1.2'),
    'scratch-to-changes_lesson-1-2_2026-11-30_1405_take-3.webm');
  assert.equal(rec.fileName({ created, n: 1, title: 'Best one', mime: 'audio/mp4' }, 'Drill: Scales'),
    'scratch-to-changes_drill-scales_2026-11-30_1405_best-one.m4a');
});

test('formatBytes and totalBytes', () => {
  assert.equal(rec.formatBytes(0), '0 B');
  assert.equal(rec.formatBytes(512), '512 B');
  assert.equal(rec.formatBytes(1536), '1.5 KB');
  assert.equal(rec.formatBytes(50 * 1024), '50 KB');
  assert.equal(rec.formatBytes(3 * 1024 * 1024), '3.0 MB');
  assert.equal(rec.formatBytes(-5), '0 B');
  assert.equal(rec.totalBytes([{ blob: { size: 10 } }, { blob: { size: 5 } }, {}]), 15);
  assert.equal(rec.totalBytes(undefined), 0);
});

test('withDefaults reads pre-step-6 takes without a DB upgrade', () => {
  const old = { id: 1, lessonId: '1.1', created: 5 };
  const t = rec.withDefaults(old);
  assert.deepEqual([t.title, t.note, t.bpm, t.band], ['', '', 0, false]);
  assert.equal(t.lessonId, '1.1');
  assert.equal(old.title, undefined); // input untouched
});

test('numberBySource numbers takes within each lesson or drill', () => {
  const out = rec.numberBySource([
    { id: 'a', lessonId: '1.1', created: 3 },
    { id: 'b', lessonId: 'drill-x', created: 1 },
    { id: 'c', lessonId: '1.1', created: 1 },
  ]);
  const n = Object.fromEntries(out.map((t) => [t.id, t.n]));
  assert.deepEqual(n, { a: 2, b: 1, c: 1 });
});

test('makeZip builds a valid stored zip with correct CRCs', async () => {
  const { execFileSync } = await import('node:child_process');
  const { writeFileSync, mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const files = [{ name: 'a.txt', bytes: new TextEncoder().encode('hello') }, { name: 'b/c.webm', bytes: new Uint8Array([1, 2, 3, 250]) }];
  assert.equal(rec.crc32(files[0].bytes), 0x3610a686);
  const buf = Buffer.from(await rec.makeZip(files).arrayBuffer());
  const dir = mkdtempSync(join(tmpdir(), 'zip-')); const f = join(dir, 't.zip');
  writeFileSync(f, buf);
  let ok = true;
  try { execFileSync('python', ['-c', 'import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;assert z.read("a.txt")==b"hello";assert len(z.namelist())==2', f]); } catch (e) { if (e.code === 'ENOENT') ok = true; else ok = false; }
  assert.ok(ok);
});
