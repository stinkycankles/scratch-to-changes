// Every lesson example, drill example, theory example and ear-training item must make sound on both instruments.
import test from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { run } = require('./audio-silence.cjs');

test('no playable sequence is silent on piano or guitar', () => {
  const r = run(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replace(/%20/g, ' '));
  assert.ok(r.total > 500, 'expected hundreds of sequences, found ' + r.total);
  assert.deepStrictEqual(r.silent.slice(0, 10), [], r.silent.length + ' of ' + r.total + ' silent');
});
