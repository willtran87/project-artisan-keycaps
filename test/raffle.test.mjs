// The raffle at the meetup: free, fair, settled by the seed, and never fewer than three prizes.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as D from '../src/meetup/stands/raffle.js';
import { comingUp } from '../src/meetup/meetup.js';
import { VENUES, venueOf } from '../src/meetup/hall/venues.js';

const played = new Map();
/** A season at a week's meetup, with nothing done in the weeks before it. */
function meetup(seed, week = 1, more = {}) {
  let weeks = played.get(seed);
  if (!weeks) played.set(seed, weeks = [G.newSeason(seed)]);
  while (weeks.length <= week) {
    const S = structuredClone(weeks.at(-1));
    if (weeks.length > 1) G.nextWeek(S);
    S.phase = 'market';
    G.goToMeetup(S);
    weeks.push(S);
  }
  return Object.assign(structuredClone(weeks[week]), more);
}
const drawAll = (S) => { while (G.drawPrize(S)); return S.door.prizes; };
const copy = (S) => structuredClone(S);
/** With `n` more tickets than anybody gets, so that there is something won to look at. */
const holding = (S, n) => { for (let t = S.door.first; n; t++) if (!S.door.mine.includes(t)) { S.door.mine.push(t); n--; } return S; };

test('every venue has prizes worth its size, and none that makes the rest pointless', () => {
  const counts = {};
  for (let seed = 1; seed <= 12; seed++) for (let week = 1; week <= G.RULES.weeks; week++) {
    const S = meetup(seed, week), { size } = VENUES[venueOf(S)], { prizes } = S.door;
    (counts[size] ??= new Set()).add(prizes.length);
    assert.ok(prizes.length >= 3, `${prizes.length} prizes`);
    assert.ok(prizes.some((p) => p.kind === 'cap'));
    for (const p of prizes) assert.ok((p.cash ?? p.value ?? p.cap.value) <= 500, `${p.kind} worth ${p.value ?? p.cap?.value}`);
    assert.equal(new Set(prizes.map((p) => p.cap?.uid ?? p.set ?? p.kind)).size, prizes.length);
  }
  assert.deepEqual(Object.values(counts).map((s) => [...s]), [[3], [4], [5], [6]]);
});

test('everybody gets one ticket, and it is free', () => {
  for (let seed = 1; seed <= 12; seed++) for (let week = 1; week <= G.RULES.weeks; week++) {
    const S = meetup(seed, week, { cash: 0 }), { mine, first, tickets } = S.door;
    assert.equal(mine.length, 1);
    assert.ok(mine[0] >= first && mine[0] < first + tickets);
    drawAll(S);
    assert.equal(S.cash, D.wins(S.door).reduce((a, p) => a + (p.cash ?? 0), 0));
    assert.ok(D.wins(S.door).length <= 1);
  }
});

test('a draw is settled by the seed, so reloading does not change it', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const S = meetup(seed, 1 + (seed % 8)), again = JSON.parse(JSON.stringify(S));
    G.drawPrize(S);
    assert.deepEqual(drawAll(JSON.parse(JSON.stringify(S))), drawAll(again));
    drawAll(S);
    const numbers = S.door.prizes.map((p) => p.number);
    assert.equal(new Set(numbers).size, numbers.length, 'a ticket won twice');
    assert.equal(G.drawPrize(S), null);
  }
});

test('the odds on the table are the odds of the draw', () => {
  const base = meetup(9, 4), n = 1500;
  let won = 0;
  for (let seed = 1; seed <= n; seed++) { const S = { ...base, seed, door: copy(base.door) }; drawAll(S); won += D.wins(S.door).length > 0; }
  assert.ok(Math.abs(won / n - D.chance(base.door)) < 0.04, `${won / n} against ${D.chance(base.door)}`);
});

test('what you win goes home with you, and is not on the board you showed', () => {
  let caps = 0, sets = 0;
  for (let seed = 1; seed <= 40; seed++) for (const week of [3, 6, 8]) {
    const S = holding(meetup(seed, week), 10), flex = S.result.flex, had = S.caps.length;
    S.result.told = true;                                 // tonight.test.mjs has what happens before that
    const cash = S.cash;
    // Leaving before the draw changes nothing about what you win.
    const early = copy(S);
    G.nextWeek(early); G.nextSeason(early);              // after the convention you are home once the next season begins
    drawAll(S);
    const won = D.wins(S.door), cap = won.filter((p) => p.kind === 'cap'), set = won.filter((p) => p.kind === 'set');
    assert.equal(S.cash, cash + won.reduce((a, p) => a + (p.cash ?? 0), 0));
    assert.equal(S.caps.length, had);
    assert.equal(G.scoreBoard(S).flex, flex);
    G.nextWeek(S);
    if (week === G.RULES.weeks) assert.deepEqual([S.caps.length, G.scoreBoard(S).flex], [had, flex], 'the end screen shows another score');
    G.nextSeason(S);
    assert.equal(S.caps.length, had + cap.length);
    assert.deepEqual(early, S);
    for (const p of cap) assert.ok(S.caps.some((c) => c.uid === p.cap.uid && c.week === week % G.RULES.weeks && !c.raffle), 'a cap that did not come home');
    for (const p of set) assert.ok(S.keysets.some((k) => k.id === p.set && (k.value === p.value || S.news?.id === 'rerun')), 'a set that did not come home'); // a second run halves the value of your best one
    caps += cap.length; sets += set.length;
  }
  assert.ok(caps > 20 && sets > 3, `${caps} caps and ${sets} sets`);
});

test('the raffle leaves the season as it was', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const S = meetup(seed, 5), next = comingUp(S).map((d) => d.cap.name), rng = S.rng;
    drawAll(S);
    assert.equal(S.rng, rng);
    assert.deepEqual(comingUp(S).map((d) => d.cap.name), next);
    G.nextWeek(S);
    assert.deepEqual(S.drops.filter((d) => d.kind === 'raffle' && !d.private).map((d) => d.cap.name), next);
  }
});

test('a meetup saved before there were raffles gets one', () => {
  const S = meetup(6, 3);
  const door = S.door;
  delete S.door;
  G.upgrade(S);
  assert.equal(S.door.prizes.length, door.prizes.length);
  assert.ok(G.nextWeek(S));
});

test('a raffle saved when tickets were for sale becomes a free one', () => {
  const old = (S, bought) => { const { tickets, mine, ...door } = S.door; return Object.assign(S, { door: { ...door, price: [5, 20], others: tickets - 1, free: mine[0] - door.first, bought } }); };
  // Before the draw: your money back, and this week's prizes.
  const S = old(meetup(6, 1, { cash: 40 }), 3);
  S.door.prizes.pop();
  G.upgrade(S);
  assert.equal(S.cash, 55);
  assert.deepEqual([S.door.mine.length, S.door.prizes.length, 'price' in S.door], [1, 3, false]);
  // Once it has started, the tickets you had are still yours.
  const T = meetup(6, 1, { cash: 40 });
  G.drawPrize(T);
  old(T, 3);
  const { first, others, free } = T.door;
  G.upgrade(T);
  assert.equal(T.cash, 40 + D.wins(T.door).reduce((a, p) => a + (p.cash ?? 0), 0));
  assert.deepEqual(T.door.mine, [first + free, first + others + 1, first + others + 2, first + others + 3]);
  assert.equal(T.door.tickets, others + 4);
  assert.equal(drawAll(T).length, 3);
});

test('a free ticket is a treat, and not what a season lives on', () => {
  let won = 0, worth = 0, seasons = 60;
  for (let seed = 1; seed <= seasons; seed++) for (let week = 1; week <= G.RULES.weeks; week++) {
    const { door } = meetup(seed * 31, week);
    won += D.chance(door);
    worth += door.prizes.reduce((a, p) => a + (p.cash ?? p.cap?.value ?? p.value), 0) / door.tickets;
  }
  assert.ok(won / seasons > 0.9 && won / seasons < 1.4, `${won / seasons} prizes a season`);
  assert.ok(worth / seasons < 160, `worth $${worth / seasons} a season`);
});
