// The crowd of a meetup is dealt a little at a time while you are at the market. It has to be the same one as when it is dealt at once.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { readySome, readyStops } from '../src/meetup/meetup.js';
import { readyStops as atOnce } from '../src/meetup/meetup.js?again';

const before = (seed) => { const S = G.newSeason(seed); G.openBag(S); return S; };

test('a crowd that is dealt a little at a time is the same as one that is dealt at once', () => {
  for (const seed of [3, 41]) {
    const S = before(seed), all = atOnce(S);
    let steps = 0;
    while (readySome(S)) assert.ok(++steps < 200, 'it comes to an end');
    assert.ok(steps > 1, 'it takes more than one step');
    assert.deepEqual(readyStops(S), all);
  }
});

test('when you are there before it is done, the rest is dealt at once', () => {
  for (const seed of [5, 77]) {
    const S = before(seed);
    readySome(S); readySome(S);
    assert.deepEqual(readyStops(S), atOnce(S));
  }
});

test('one that was begun for another season is not mixed up with this one', () => {
  const S = before(12), other = before(13);
  readySome(other); readySome(other);
  assert.deepEqual(readyStops(S), atOnce(S));
});
