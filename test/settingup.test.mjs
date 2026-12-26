// Your own table at a meetup: what is on it from the first week, and changing it before anybody has seen it.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { STARTER, STARTER_MAT, deskFlex, isMat, matFlex, ownedMats, underYours } from '../src/gear/deskgear.js';
import { MATS } from '../src/gear/mats/deskmats.js';
import { facts, wornSet } from '../src/season/setmarket.js';
import { onTable } from '../src/collection/collection.js';
import { stops } from '../src/meetup/meetup.js';

/** A season at the market of `week`, with caps to put on a board. */
function atMarket(seed, week = 1) {
  const S = G.newSeason(seed);
  G.openBag(S);
  const toMarket = () => { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); G.finishMail(S); };
  toMarket();
  while (S.week < week) { G.goToMeetup(S); G.nextWeek(S); toMarket(); }
  for (const d of S.drops.filter((x) => x.cap).slice(0, 8)) S.caps.push({ ...d.cap, uid: S.nextId++ });
  G.arrange(S);
  return S;
}
const bare = (S) => { for (const uid of [...S.board]) if (uid) G.takeOff(S, uid); };

test('you start with a keyboard, its keycaps and a basic mat, and none of them adds Clout', () => {
  const S = G.newSeason(5);
  assert.deepEqual(S.owned, [STARTER, STARTER_MAT]);
  assert.equal(S.mat, STARTER_MAT.id);
  assert.ok(MATS[STARTER_MAT.id].price < 10, 'a cheap one');
  assert.equal(facts(wornSet(S)).name, 'Stock Black');
  assert.equal(deskFlex(S).flex, 0);
  G.openBag(S);
  S.phase = 'market';
  G.goToMeetup(S);
  const you = stops(S).find((s) => s.id === 'you');
  assert.equal(you.own.mat, STARTER_MAT.id, 'and they are on your table on the first evening');
});

test('the first mat you get takes the place of the basic one, and the basic one is still yours', () => {
  const S = atMarket(3, 2), l = Object.values(S.market.gear).flat().find((x) => isMat(x.item) && x.item !== STARTER_MAT.id);
  S.cash = 900;
  assert.ok(G.buyGear(S, l.id));
  G.goToMeetup(S); G.nextWeek(S); G.closeDrops(S);
  assert.equal(S.mat, l.item);
  assert.ok(deskFlex(S).mat > 0);
  // After that your own choice stands.
  assert.ok(G.useMat(S, STARTER_MAT.id));
  assert.equal(deskFlex(S).mat, 0);
  assert.equal(underYours(S, l.item), matFlex(l.item, facts(wornSet(S))));
  assert.ok(ownedMats(S).length >= 2);
});

test('an older season gets the basic mat once, and not again after you have sold it', () => {
  const old = atMarket(8, 3), flex = G.scoreBoard(old).flex;
  Object.assign(old, { owned: old.owned.filter((g) => !isMat(g.id)), mat: null });
  delete old.basics;
  G.upgrade(old);
  assert.equal(old.mat, STARTER_MAT.id);
  assert.equal(G.scoreBoard(old).flex, flex, 'it adds nothing');
  assert.ok(G.sellGear(old, STARTER_MAT.id));
  G.upgrade(old);
  assert.equal(old.mat, null);
  // Whoever has a mat already doesn't need it.
  const has = atMarket(8, 3);
  Object.assign(has, { owned: [{ ...STARTER }, { id: 'ot-botanical-light', value: 20 }], mat: 'ot-botanical-light' });
  delete has.basics;
  G.upgrade(has);
  assert.deepEqual([has.mat, ownedMats(has).length], ['ot-botanical-light', 1]);
});

test('until you show your board you can change it, and only the board you show counts', () => {
  let better = 0, worse = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const S = atMarket(seed, 2), board = [...S.board], { cash, stats: { passed } } = S;
    G.goToMeetup(S);
    const first = { ...S.result };
    bare(S);
    assert.ok(G.judgeAgain(S));
    assert.deepEqual([S.result.passed, S.result.flex], [false, G.scoreBoard(S).flex]);
    assert.deepEqual([S.cash, S.stats.passed], [cash, passed], 'the prize went back');
    if (first.passed) worse++;
    // Put everything back and it is as if you had never touched it.
    board.forEach((uid, slot) => { if (uid) G.place(S, uid, slot); });
    assert.ok(G.judgeAgain(S));
    assert.deepEqual(S.result, first);
    assert.deepEqual([S.cash, S.stats.passed], first.passed ? [cash + G.RULES.prize, passed + 1] : [cash, passed]);
    if (first.passed) better++;
    // It can be done any number of times.
    const now = JSON.stringify(S);
    for (let i = 0; i < 5; i++) G.judgeAgain(S);
    assert.equal(JSON.stringify(S), now);
  }
  assert.ok(better > 2 && worse > 2, `${better} and ${worse} of 12`);
});

test('with an empty board you can still turn it round, and once they have seen it you cannot', () => {
  const S = atMarket(4, 2), uids = [...S.board];
  bare(S);
  G.goToMeetup(S);
  assert.equal(S.result.passed, false);
  assert.equal(G.canAdjust(S), true);
  uids.forEach((uid, slot) => { if (uid) G.place(S, uid, slot); });
  G.judgeAgain(S);
  assert.equal(S.result.passed, true);
  S.result.told = true;
  bare(S);
  assert.equal(G.canAdjust(S), false);
  assert.equal(G.judgeAgain(S), false);
  assert.equal(S.result.passed, true);
  assert.ok(G.nextWeek(S));
  assert.equal(G.judgeAgain(S), false, 'and not on another day');
});

test('what lies in a case on somebody\'s table counts for your collection, and so does the case', () => {
  let some = 0;
  for (let seed = 1; seed <= 6; seed++) {
    const S = atMarket(seed, 5);
    G.goToMeetup(S);
    for (const s of stops(S).filter((x) => x.own?.case && x.id !== 'you')) {
      const seen = onTable(s, S);
      assert.ok(seen.some(([kind, id]) => kind === 'case' && id === s.own.case));
      assert.ok(seen.filter(([kind]) => kind === 'cap').length >= G.inCase(s.own).length);
      some++;
    }
  }
  assert.ok(some > 5);
});
