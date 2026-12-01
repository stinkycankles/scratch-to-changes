// Precache list in sw.js must cover every app file and nothing that is not one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const files = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));

test('every script, stylesheet and icon the page uses is precached', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 20);
  for (const r of refs) assert.ok(files.includes(r), r + ' missing from sw.js FILES');
});

test('every root app file, icon and font is precached, and each listed file exists', () => {
  // Design mock-ups (ui_*.html, ui-reference/) sit beside the app but are not app files.
  const isScratch = (f) => /^ui[_ -]/i.test(f);
  const app = fs.readdirSync(root).filter((f) => /\.(js|css|html|webmanifest)$/.test(f) && f !== 'sw.js' && !isScratch(f));
  for (const f of app) assert.ok(files.includes(f), f + ' missing from sw.js FILES');
  for (const f of fs.readdirSync(path.join(root, 'icons'))) assert.ok(files.includes('icons/' + f), f);
  for (const f of fs.readdirSync(path.join(root, 'fonts'))) assert.ok(files.includes('fonts/' + f), f);
  for (const f of files) if (f !== './') assert.ok(fs.existsSync(path.join(root, f)), f + ' does not exist');
});

test('notes and tooling are not precached', () => {
  for (const f of files) assert.ok(!/PROGRESS|CLAUDE|README|final-prompt|tests\/|sync-server|\.trail|graft/i.test(f), f);
});

test('manifest matches the spec', () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(m.name, 'Scratch to Changes');
  assert.equal(m.short_name, 'Changes');
  assert.equal(m.display, 'standalone');
  assert.equal(m.start_url, './');
  assert.equal(m.scope, './');
  assert.ok(m.icons.some((i) => i.purpose === 'maskable' && i.sizes === '512x512'));
});

test('fonts are self-hosted: no Google Fonts requests, every @font-face file exists', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
  assert.ok(!/fonts\.(googleapis|gstatic)\.com/.test(html + css));
  const urls = [...css.matchAll(/url\((fonts\/[^)]+)\)/g)].map((m) => m[1]);
  assert.equal(urls.length, 3); // Inter variable + Plex Mono 400 and 500
  for (const u of urls) assert.ok(fs.existsSync(path.join(root, u)) && files.includes(u), u);
});

test('redirected responses are cleaned before they are cached or served', () => {
  // Cloudflare redirects /index.html to /; a redirected response breaks page loads on Safari.
  assert.match(sw, /function clean\(res\)/);
  assert.match(sw, /res\.redirected/);
  assert.match(sw, /if \(hit\) return clean\(hit\)/);
  assert.ok(!/addAll\(FILES\)/.test(sw), 'cache.addAll would store redirected responses as they are');
});
