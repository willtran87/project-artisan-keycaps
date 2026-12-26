// Meetups with everything that can be done there, in any order. season.test.mjs plays the rest of the week like that.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { layoutOf } from '../src/gear/boards/boards.js';
import { sizeOfCap } from '../src/caps/caps.js';
import { getGear } from '../src/gear/deskgear.js';
import { feel, guess } from '../src/meetup/stands/fair.js';
import { readyStops } from '../src/meetup/meetup.js';
import { handle } from '../src/meetup/stands/unclaimed.js';
import { goesOn } from '../src/caps/sizes.js';
import { offersOf } from '../src/meetup/tables.js';
import { RESIN, VENUES } from '../src/meetup/hall/venues.js';
import { mouldsOf } from '../src/meetup/stands/workshop.js';

const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
function toMarket(S) { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); G.finishMail(S); }
/** The meetup of this week, with a few caps to spare. */
function arrive(seed, week) {
  const S = G.newSeason(seed);
  G.openBag(S);
  toMarket(S);
  while (S.week < week) { G.goToMeetup(S); G.nextWeek(S); toMarket(S); }
  for (const d of S.drops.filter((x) => x.cap).slice(0, 5)) S.caps.push({ ...d.cap, uid: S.nextId++ });
  G.arrange(S);
  G.goToMeetup(S);
  return S;
}
const people = (S) => readyStops(S).filter((w) => w.id !== 'you' && w.own);

function check(S) {
  const ids = S.caps.map((c) => c.uid), on = S.board.filter(Boolean), own = S.owned.map((g) => g.id), { seats, places } = layoutOf(S);
  assert.ok(S.cash >= 0, `cash ${S.cash}`);
  assert.equal(new Set(ids).size, ids.length, 'a cap that you have twice');
  assert.equal(new Set(on).size, on.length, 'a cap on two keys');
  assert.ok(on.every((uid) => ids.includes(uid)), 'a cap on your board that isn\'t yours');
  assert.ok(S.layouts.includes(S.layout), `you use the ${S.layout}, and have ${S.layouts}`);
  assert.ok(!S.mat || own.includes(S.mat), 'a mat that isn\'t yours');
  assert.ok(!S.switch || own.includes(S.switch), 'switches that aren\'t yours');
  assert.ok(!S.worn || S.keysets.some((k) => k.uid === S.worn), 'keycaps that aren\'t yours');
  assert.equal(S.board.length, places);
  S.board.forEach((uid, i) => { if (uid) assert.ok(goesOn(sizeOfCap(G.capById(S, uid)), seats[i])); });
  if (G.canAdjust(S)) assert.equal(S.result.flex, G.scoreBoard(S).flex, 'the verdict is about another board');
}

test('whatever you do at a meetup, and in whatever order, you only have what is yours and never owe money', () => {
  let deals = 0;
  for (let seed = 1; seed <= 6; seed++) {
    const S = arrive(seed, [2, 5, 6][seed % 3]), r = rng(seed), any = (list) => list[Math.floor(r() * list.length)];
    for (let evening = 0; evening < 4; evening++) {
      const crowd = people(S);
      for (let i = 0; i < 90; i++) {
        const who = any(crowd), what = any([...Object.keys(offersOf(S, who).caps).map(Number), 'board', 'mat', 'switch', 'set', 'case']);
        const mine = any([...S.caps.map((c) => c.uid), ...S.keysets.map((k) => k.uid), ...S.owned.map((g) => g.id)]);
        if (r() < 0.01) S.result.told = true;
        const did = any([() => G.buyFrom(S, who, what), () => G.sellTo(S, who, mine), () => G.swapWith(S, who, what, mine), () => G.drawPrize(S), () => G.arrange(S), () => G.useLayout(S, any(S.layouts)),
          () => G.takeOff(S, any(S.board.filter(Boolean))), () => G.pourCap(S, { mould: any(mouldsOf(S)), a: 0, b: 1, way: 0, name: '' }), () => G.takeThanks(S, 'cap'),
          // and what there is to do in the places with an evening of their own
          () => G.collectPost(S), () => G.keepParcel(S, 1), () => handle(S, 2, 'weigh') && null, () => G.giveBack(S, crowd.filter((p) => p.lost), Math.floor(r() * 3), who.name)?.yes, () => G.grabCap(S, r()), () => G.buyPrize(S, Math.floor(r() * 4)), () => !!S.event?.scale && guess(S, 1 + r()) && null, () => !!S.event?.trays && feel(S, any(S.event.trays[S.event.felt.length] ?? ['none'])) && null])();
        if (did) { deals++; G.judgeAgain(S); check(S); }
      }
      G.nextWeek(S);
      if (S.phase === 'over') G.nextSeason(S);
      check(S);
      toMarket(S);
      S.cash += 120;
      G.goToMeetup(S);
    }
  }
  assert.ok(deals > 400, `only ${deals} things done`);
});

/** The convention, after they have seen your board. Somebody gets the keyboard under it. */
function sellYours() {
  const S = arrive(4, 8);
  getGear(S, { id: 'keychron-c3-pro', colour: 'Black', switch: null, value: 30 });
  S.result.told = true;
  const sold = S.layout, who = people(S)[0];
  assert.ok(G.sellTo(S, who, sold));
  G.nextWeek(S);
  assert.equal(S.layout, sold, 'the season ends with the keyboard they saw');
  return { S, sold };
}
test('without the keyboard that you brought to the convention, you begin the next season on another', () => {
  const { S, sold } = sellYours();
  assert.ok(G.nextSeason(S));
  assert.ok(!S.layouts.includes(sold) && S.layout !== sold);
  check(S);
});
test('and a save that went on with it gets another one too', () => {
  const { S, sold } = sellYours();
  G.nextSeason(S);
  S.layout = sold;
  S.board = Array(layoutOf(S).places).fill(null);
  G.upgrade(S);
  assert.ok(S.layouts.includes(S.layout));
  check(S);
});

test('the prize for tonight is not to be spent before anybody has told you about it', () => {
  let seed = 0, week = 0;
  while (!week) week = G.newSeason(++seed).tour.findIndex((id) => VENUES[id].tables.pour) + 1;
  const S = arrive(seed, week);
  assert.ok(G.hasBench(S));
  S.result.passed = true;
  S.cash = G.prizeOf(S) + RESIN - 1;
  assert.equal(G.purseOf(S), RESIN - 1);
  assert.ok(!G.canPour(S), 'that is money you may not get');
  S.result.told = true;
  assert.equal(G.purseOf(S), S.cash);
  assert.ok(G.canPour(S));
});

test('the end of a season counts the caps that you go home with', () => {
  const S = arrive(6, 8);
  S.result.told = true;
  const gone = S.caps[0].uid;
  assert.ok(G.sellTo(S, people(S)[0], gone));
  G.nextWeek(S);
  const caps = G.capsAtHome(S).map((c) => c.uid), before = JSON.stringify(S);
  assert.ok(!caps.includes(gone));
  G.capsAtHome(S);
  assert.equal(JSON.stringify(S), before, 'asking changes nothing');
  G.nextSeason(S);
  assert.deepEqual(S.caps.map((c) => c.uid).sort(), caps.sort());
});
