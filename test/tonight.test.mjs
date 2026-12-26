// What you win, buy and swap at a meetup while nobody has seen your board: it is yours at once, so it can go on it.
// raffle.test.mjs, deals.test.mjs and meetupcases.test.mjs have what happens once they have.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as D from '../src/meetup/stands/raffle.js';
import { bagOf, dealtWith, evenUp, fromThem, gotTonight, hadFrom, haveThis, offersOf, theirs } from '../src/meetup/tables.js';
import { lighter, readyStops, stops } from '../src/meetup/meetup.js';
import { owns } from '../src/season/setmarket.js';
import { ownsGear } from '../src/gear/deskgear.js';

/** A meetup that you have just walked into, with money and a few caps to spare. */
function arrive(seed, week) {
  const S = G.newSeason(seed), toMarket = () => { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); G.finishMail(S); };
  G.openBag(S);
  toMarket();
  while (S.week < week) { G.goToMeetup(S); G.nextWeek(S); toMarket(); }
  for (const d of S.drops.filter((x) => x.cap).slice(0, 5)) S.caps.push({ ...d.cap, uid: S.nextId++ });
  S.cash = 5000;
  G.arrange(S);
  G.goToMeetup(S);
  return S;
}
const people = (S) => readyStops(S).filter((w) => w.id !== 'you');
/** What `who` has for sale: which of it, and the thing itself. */
const sales = (S, who) => [...Object.keys(offersOf(S, who).caps).map(Number), 'board', 'mat', 'switch', 'set', 'case'].map((what) => ({ who, what, it: theirs(S, who, what) })).filter(({ it }) => it && !haveThis(S, it));
const all = (S) => people(S).flatMap((who) => sales(S, who));
/** The money you have without the prize for tonight, which is in there before anybody has told you. */
const purse = (S) => S.cash - (S.result.passed ? G.prizeOf(S) : 0);
/** What always has to be true until you show your board. */
function check(S) {
  const uids = S.caps.map((c) => c.uid), on = S.board.filter(Boolean);
  assert.equal(new Set(uids).size, uids.length, 'a cap that you have twice');
  assert.equal(new Set(on).size, on.length);
  for (const uid of on) assert.ok(uids.includes(uid), 'a cap on your board that isn\'t yours');
  assert.equal(S.result.flex, G.scoreBoard(S).flex, 'the verdict is about another board');
  assert.equal(S.result.passed, S.result.flex >= G.target(S));
}
/** See the raffle out, go home, and see that nothing comes twice. */
function goHome(S) {
  while (G.drawPrize(S));
  const had = S.caps.map((c) => c.uid), sets = S.keysets.length, gear = S.owned.length, worth = new Map(S.caps.map((c) => [c.uid, c.value])), fresh = [...(S.fresh ?? [])];
  G.nextWeek(S);
  if (S.phase === 'over') G.nextSeason(S);
  assert.deepEqual(S.caps.map((c) => c.uid), had, 'nothing comes home that you have already');
  assert.deepEqual([S.keysets.length, S.owned.length], [sets, gear]);
  assert.deepEqual([S.tables, S.fresh], [null, undefined]);
  return { fresh, worth };
}

test('a cap that you win can go on your board there and then', () => {
  let caps = 0, sets = 0, better = 0;
  for (let seed = 1; seed <= 14; seed++) for (const week of [2, G.RULES.weeks]) {
    const S = arrive(seed, week);
    for (let t = S.door.first, n = 12; n; t++) if (!S.door.mine.includes(t)) { S.door.mine.push(t); n--; }
    for (let p; (p = G.drawPrize(S));) {
      check(S);
      if (!p.mine || p.cash) continue;
      if (p.kind === 'set') { assert.ok(owns(S, p.set)); sets++; continue; }
      caps++;
      const cap = S.caps.at(-1), was = S.result.flex;
      assert.deepEqual([cap.uid, cap.week, cap.raffle], [p.cap.uid, S.week, false]);
      assert.ok(!S.board.includes(cap.uid), 'you put it there yourself');
      const slot = S.board.findIndex((uid, i) => uid === null && G.place(structuredClone(S), cap.uid, i));
      if (slot < 0) continue;
      G.place(S, cap.uid, slot);
      if (!S.board.includes(cap.uid)) continue;
      G.judgeAgain(S);
      check(S);
      if (S.result.flex > was) better++;
    }
    const won = D.wins(S.door).filter((p) => !p.cash);
    assert.ok(won.every((p) => p.given));
    const { fresh, worth } = goHome(S);
    for (const uid of fresh) assert.equal(S.caps.find((c) => c.uid === uid).value, worth.get(uid), 'it was in its bag all evening');
  }
  assert.ok(caps > 12 && sets > 1 && better > 8, `${caps} caps, ${sets} sets, ${better} times more Clout`);
});

test('so can one that you buy, and it is gone from their table', () => {
  let bought = 0;
  for (const seed of [2, 5, 11, 42]) for (const week of [3, G.RULES.weeks]) {
    const S = arrive(seed, week), one = all(S).find(({ it }) => it.cap && it.price);
    if (!one) continue;
    const { who, what, it } = one, had = S.caps.length, cash = purse(S), after = G.dealFlex(S, who, { what });
    assert.ok(G.buyFrom(S, who, what, cash));
    assert.equal(purse(S), cash - it.price);
    assert.equal(S.caps.length, had + 1);
    const cap = S.caps.at(-1);
    assert.deepEqual([cap.name, cap.sculpt, S.board.includes(cap.uid)], [it.cap.name, it.cap.sculpt, false]);
    assert.equal(G.homeFlex(S), after, 'the card said how much Clout it is good for tonight');
    check(S);
    assert.equal(bagOf(S), 'a cap');
    assert.equal(hadFrom(S, who, what).cap.uid, cap.uid);
    assert.deepEqual([theirs(S, who, what), G.buyFrom(S, who, what)], [null, false]);
    const now = lighter(S, stops(S).find((s) => s.name === who.name));
    assert.ok(!now.own.caps.some((c) => c.uid === what) && !now.own.board.includes(what));
    assert.equal(now.flex, G.scoreBoard(now.own).flex);
    // They don't want it back, but somebody else may.
    assert.ok(fromThem(S, who, cap) && !G.spareAt(S, who).includes(cap) && G.spareAt(S).includes(cap));
    assert.equal(G.sellTo(S, who, cap.uid), false);
    const { name } = who;
    if (seed === 5) {
      const other = people(S).find((w) => w.name !== name), before = purse(S);
      assert.ok(G.sellTo(S, other, cap.uid));
      assert.ok(purse(S) > before && !S.caps.some((c) => c.uid === cap.uid));
      assert.deepEqual([bagOf(S), gotTonight(S)], ['', []]);
      check(S);
    }
    goHome(S);
    assert.ok(S.known.includes(name));
    bought++;
  }
  assert.ok(bought > 5, `${bought}`);
});

test('a cap that you swap for goes where the other one was, if it fits there', () => {
  let same = 0, swaps = 0;
  for (const seed of [1, 2, 3, 5, 8, 11, 13, 42]) {
    const S = arrive(seed, 4), pair = all(S).filter(({ it }) => it.cap).flatMap((x) => S.board.filter(Boolean).map((id) => ({ ...x, id, extra: evenUp(S, x.who, x.what, G.capById(S, id)) }))).find(({ extra }) => extra !== null);
    if (!pair) continue;
    const { who, what, id, extra } = pair, seat = S.board.indexOf(id), had = S.caps.length, cash = purse(S);
    assert.ok(G.swapWith(S, who, what, id, cash));
    const cap = S.caps.at(-1), at = S.board.indexOf(cap.uid);
    assert.deepEqual([S.caps.length, purse(S), S.board.includes(id)], [had, cash - extra, false]);
    assert.ok(at === seat || at === -1);
    assert.deepEqual([dealtWith(S, who).swapped, S.tables.gone, S.tables.got], [id, [], []]);
    check(S);
    if (at === seat) same++;
    swaps++;
    goHome(S);
  }
  assert.ok(swaps > 3 && same > 1, `${same} of ${swaps}`);
});

test('a keyboard, a mat, switches, a keyset or a case is yours to use at once', () => {
  const kinds = new Set();
  for (const seed of [2, 4, 7, 11, 19, 23, 42]) {
    const S = arrive(seed, 3);
    for (const { who, what, it } of all(S).filter(({ it }) => !it.cap)) {
      if (haveThis(S, it) || purse(S) < it.price) continue;
      assert.ok(G.buyFrom(S, who, what, purse(S)));
      if (it.set) assert.ok(owns(S, it.set.id)); else if (what === 'case') assert.equal(S.case, it.gear.id); else assert.ok(ownsGear(S, it.gear.id));
      assert.equal(G.buyFrom(S, who, what), false);
      kinds.add(what);
      check(S);
    }
    const { layout, layouts, switch: inside } = S;
    goHome(S);
    assert.deepEqual([S.layout, S.layouts, S.switch], [layout, layouts, inside]);
  }
  assert.deepEqual([...kinds].sort(), ['board', 'case', 'mat', 'set', 'switch']);
});

test('what you sell is off your board, and the verdict and its prize follow', () => {
  let lost = 0;
  for (const seed of [1, 2, 3, 4, 6, 8, 9, 12]) {
    const S = arrive(seed, 4), passed = S.stats.passed - S.result.passed;
    for (const who of people(S)) {
      const id = S.board.find(Boolean), was = S.result.passed;
      if (!id) break;
      const before = purse(S);
      assert.ok(G.sellTo(S, who, id));
      assert.ok(purse(S) > before && !S.board.includes(id));
      assert.equal(G.sellTo(S, who, S.caps[0]?.uid), false, 'each of them buys one thing');
      check(S);
      assert.equal(S.stats.passed, passed + S.result.passed);
      if (was && !S.result.passed) lost++;
    }
    goHome(S);
  }
  assert.ok(lost > 0);
});

test('the cap that you get for your help is yours at once, and once only', () => {
  let n = 0;
  for (let seed = 1; seed <= 30 && n < 4; seed++) for (let week = 3; week <= 7 && n < 4; week++) {
    const S = arrive(seed, week);
    if (S.tonight?.what !== 'swap') continue;
    n++;
    S.tonight.done = people(S).slice(0, 3).map((p) => p.name);
    const { cap } = S.tonight, had = S.caps.length, shown = structuredClone(S);
    assert.ok(G.takeThanks(S, 'cap'));
    assert.deepEqual([S.caps.length, S.caps.at(-1).uid], [had + 1, cap.uid]);
    assert.match(G.thanksFor(S), / for your help$/);
    check(S);
    goHome(S);
    // Once they have seen your board it waits until you go home.
    shown.result.told = true;
    assert.ok(G.takeThanks(shown, 'cap'));
    assert.equal(shown.caps.length, had);
    G.nextWeek(shown);
    assert.equal(shown.caps.filter((c) => c.uid === cap.uid).length, 1);
  }
  assert.ok(n > 1);
});

test('an evening saved when all of it still waited until you went home', () => {
  const S = arrive(11, 3), one = all(S).find(({ it }) => it.cap && it.price), mine = S.board.find(Boolean), other = people(S).find((w) => w !== one.who);
  for (let t = S.door.first, n = 12; n; t++) if (!S.door.mine.includes(t)) { S.door.mine.push(t); n--; }
  while (D.draw(S));
  const won = D.wins(S.door).filter((p) => p.kind === 'cap').length, had = S.caps.length;
  S.tables = { got: [{ cap: one.it.cap, from: one.who.name }], gone: [mine], with: { [one.who.name]: { got: [one.what], sold: null, swapped: null }, [other.name]: { got: [], sold: mine, swapped: null } } };
  // They have seen your board: nothing changes until you go home.
  const shown = structuredClone(S);
  shown.result.told = true;
  const as = JSON.stringify(shown);
  assert.equal(JSON.stringify(G.upgrade(shown)), as);
  G.upgrade(S);
  assert.equal(S.caps.length, had + won);
  assert.ok(!S.board.includes(mine) && S.caps.some((c) => c.name === one.it.cap.name));
  check(S);
  const again = JSON.stringify(S);
  assert.equal(JSON.stringify(G.upgrade(JSON.parse(again))), again, 'and only once');
  goHome(S);
  G.nextWeek(shown);
  assert.deepEqual(shown.caps.map((c) => c.name).sort(), S.caps.map((c) => c.name).sort());
});
