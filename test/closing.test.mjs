// The last night of the first season: who comes to say goodbye, and what is on the tables.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as G from '../src/season/season.js';
import { FIRST_TIMERS, lastNight, supper } from '../src/story/lastnight.js';
import { dishBy } from '../src/meetup/hall/hall-boards.js';
import { kitFor } from '../src/season/kits.js';
import { LOCALS, REGULARS } from '../src/season/community.js';
import { STARTER } from '../src/gear/deskgear.js';
import { VENUES, venueOf } from '../src/meetup/hall/venues.js';
import { planOf } from '../src/meetup/hall/hall-map.js';
import { firstMeetup } from '../src/meetup/firstmeetup.js';
import { askedFor, endOf } from '../src/story/preview.js';
import { layoutOf, seatOf } from '../src/gear/boards/boards.js';
import { goesOn } from '../src/caps/sizes.js';
import { sizeOfCap } from '../src/caps/caps.js';

/** A season after its convention, with some people met on the way. */
function over(seed, met = []) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.phase !== 'over') { G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); for (const [name, week] of met) if (week === S.week) G.meet(S, name); G.nextWeek(S); }
  return S;
}

test('there are always enough people on the last night, and nobody is there twice', () => {
  const all = [...REGULARS, ...LOCALS];
  for (let seed = 1; seed <= 30; seed++) for (const n of [0, 1, 3, 9]) {
    const S = over(seed, all.slice(seed % 5, seed % 5 + n).map((name, i) => [name, 1 + (i % 8)])), night = lastNight(S), names = night.people.map((p) => p.name);
    assert.deepEqual([night.friends.length, night.people.length, new Set(names).size, night.strangers], [3, 6, 6, n === 0], `seed ${seed}, ${n} met`);
    assert.deepEqual(night.friends.map((f) => f.name), names.slice(1, 4));
    for (const name of G.peopleMet(S).slice(0, 5)) assert.ok(names.includes(name), `${name} is missing`);
    assert.equal(new Set(night.friends.map((f) => f.says)).size, 3);
    assert.ok(FIRST_TIMERS.includes(night.fresh.name) && names[0] === night.fresh.name);
    assert.deepEqual(lastNight(S), night, 'it is the same night whenever you look');
  }
});

test('whoever is by the door is new to everybody, and has what you had', () => {
  for (const name of FIRST_TIMERS) assert.ok(!REGULARS.includes(name) && !LOCALS.includes(name), name);
  const { theirs } = lastNight(over(4));
  assert.deepEqual([theirs.layout, theirs.board.some(Boolean)], [STARTER.id, false]);
});

test('they remember where you met, and the ones you saw most come first', () => {
  const S = over(9, [['tactile_tina', 2], ['tactile_tina', 3], ['tactile_tina', 5], ['gasket_gus', 4], ['clackmaster9k', 8]]), { friends, people } = lastNight(S), place = VENUES[S.met.tactile_tina.at];
  assert.equal(friends[0].name, 'tactile_tina');
  assert.ok(friends[0].says.includes(place.name), friends[0].says);
  assert.ok(friends.every((f) => f.says.length <= 110));
  assert.equal(people.find((p) => p.name === 'clackmaster9k').where, 'At the convention');
  assert.equal(venueOf(S), S.met.clackmaster9k.at);
  // A save from before the game knew that has the names, but not the places.
  const old = over(9);
  Object.assign(old, { known: ['tactile_tina'] });
  delete old.met;
  G.upgrade(old);
  assert.equal(lastNight(old).people.find((p) => p.name === 'tactile_tina').where, 'At a meetup');
});

test('at supper there is a keyboard on every table, with a bowl beside it, and nobody asks about Clout any more', () => {
  for (const seed of [1, 2, 3, 5, 77]) {
    const S = over(seed), tables = supper(S, 'noodles', kitFor(8)), plan = planOf('noodles').boards;
    assert.equal(tables.length, plan.length);
    for (const b of tables) assert.ok(b.layout.keys.length > 10 && b.set && b.shell && b.beside.length > 2);
    assert.deepEqual(tables[plan.findIndex((b) => b.id === 'you')].caps.filter(Boolean).length, S.board.filter(Boolean).length);
    const dishes = tables.map((b) => dishBy(b.layout));
    assert.ok(dishes.filter(Boolean).length >= 2, `${seed}`);
    for (const d of dishes) if (d) assert.ok(d.x + d.r <= 19.84 && d.y + d.r <= 8 && d.y > d.r, JSON.stringify(d));
  }
  const text = readFileSync(new URL('../src/story/closing.js', import.meta.url), 'utf8');
  assert.ok(/By Tuesday nobody will remember the number/.test(text) && /telling them about people/.test(text));
});

test('the bag you gave away has one cap in it that fits on Esc, and it is not one of yours', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const S = over(seed), { gift, opened, theirs } = lastNight(S);
    assert.deepEqual([opened.board.filter(Boolean), opened.caps, theirs.board.some(Boolean)], [[gift.uid], [gift], false]);
    assert.equal(seatOf(layoutOf(opened), opened.board.indexOf(gift.uid)).zone, 'esc');
    assert.ok(G.fitsOn(opened, gift) && goesOn(sizeOfCap(gift), layoutOf(opened).seats[opened.board.indexOf(gift.uid)]), gift.name);
    assert.ok(!S.caps.some((c) => c.name === gift.name && c.sculpt === gift.sculpt), `seed ${seed}: ${gift.name}`);
  }
});

test('the story ends on a Saturday, 8 pm, as it began, and that is where the next season takes you', () => {
  const S = over(6), { next } = lastNight(S), { venue } = firstMeetup(next);
  G.nextSeason(S);
  assert.deepEqual([next.seed, venueOf(S)], [S.seed, venue]);
  const [first, last] = ['opening', 'closing'].map((f) => [...readFileSync(new URL(`../src/story/${f}.js`, import.meta.url), 'utf8').matchAll(/head: \(\) => '([^']+)'/g)].map((m) => m[1]));
  assert.equal(first[0], last.at(-1));
  assert.ok(last.includes('2:11 am'));
});

test('index.html?closing tells it by itself, with a game of its own', () => {
  assert.deepEqual(['', '?play', '?closing', '?closing&seed=5', '?opening'].map(askedFor), [null, null, 'closing', 'closing', 'opening']);
  for (const seed of [1, 5, 77]) {
    const S = endOf(seed);
    assert.deepEqual([S.phase, S.season, S.ending, lastNight(S).strangers], ['over', 1, true, false]);
    assert.ok(S.board.filter(Boolean).length >= 6 && G.peopleMet(S).length >= 5);
  }
  // Nothing that it does may end up in the player's save.
  const play = readFileSync(new URL('../src/play.js', import.meta.url), 'utf8');
  assert.ok(/function save\(\) \{\s+if \(preview\) return;/.test(play) && play.match(/if \(preview\) \{ slowly\(again\); return; \}/g).length === 2);
});
