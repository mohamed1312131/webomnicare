import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findColours } from './check-tokens.mjs';

const hits = (s) => findColours(s).map((f) => f.match);

test('detects every colour form with the full value', () => {
  assert.deepEqual(hits('a{color:#abc}'), ['#abc']);
  assert.deepEqual(hits('a{color:#aabbcc}'), ['#aabbcc']);
  assert.deepEqual(hits('a{color:#FF0000}'), ['#FF0000']);
  assert.deepEqual(hits('a{color:#aabbccdd}'), ['#aabbccdd']);
  assert.equal(hits('a{color:rgb(0,0,0)}').length, 1);
  assert.equal(hits('a{color:rgba(0,0,0,.5)}').length, 1);
  assert.equal(hits('a{color:hsl(0 0% 0%)}').length, 1);
  assert.equal(hits('a{color:hsla(0,0%,0%,.5)}').length, 1);
});

test('no false positives on anchors and ids', () => {
  assert.deepEqual(hits('<a href="#contenu">x</a>'), []);
  assert.deepEqual(hits('<a href="#section-2">x</a>'), []);
  assert.deepEqual(hits('<a href="/aide/#faq">x</a>'), []);
  assert.deepEqual(hits('&#39; &#x27;'), []);
});
