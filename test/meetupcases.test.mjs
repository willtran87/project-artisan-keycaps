// Cases for artisans that people bring to a meetup, to sell or to swap.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { CASES, caseBack, caseValue } from '../src/gear/cases.js';
import { bagOf, caseDue, evenUp, haveIt, offersOf, theirs, worthTo } from '../src/meetup/tables.js';
import { selling } from '../src/meetup/dealing.js';
import { readyStops } from '../src/meetup/meetup.js';

/** A season at the meetup of `week`, with money, spare caps and the case `box`. */
function atMeetup(seed, week, box = null) {
  const S = G.newSeason(seed);
  G.openBag(S);
  const toMarket = () => { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); G.finishMail(S); };
  toMarket();
  while (S.week < week) { G.goToMeetup(S); G.nextWeek(S); toMarket(); }
  for (const d of S.drops.filter((x) => x.cap)) S.caps.push({ ...d.cap, uid: S.nextId++ });
  Object.assign(S, { cash: 5000, case: box });
  G.arrange(S);
  G.goToMeetup(S);
  S.result.told = true;                                   // they have seen your board: tonight.test.mjs has what happens before that
  return S;
}
const withCase = (S) => readyStops(S).filter((w) => w.id !== 'you' && offersOf(S, w).case);
/** The first few evenings with a case on somebody's table. */
function evenings(n, box) {
  const out = [];
  for (let seed = 1; out.length < n && seed < 40; seed++) { const S = atMeetup(seed, 2 + (seed % 3), box), who = withCase(S)[0]; if (who) out.push({ S, who, box: offersOf(S, who).case }); }
  assert.equal(out.length, n);
  return out;
}

test('now and then somebody has a case with them, and it is a real one', () => {
  let people = 0, cases = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const S = atMeetup(seed, 3), all = readyStops(S).filter((w) => w.id !== 'you'), some = withCase(S);
    people += all.length; cases += some.length;
    for (const w of some) {
      const { id, price, value } = offersOf(S, w).case;
      assert.ok(CASES[id] && !CASES[id].old && value === caseValue(id) && price >= 5 && price <= value * 1.3);
      assert.match(selling(S, { ...w, kind: 'board' }), /(a|and) case$/);
    }
  }
  assert.ok(cases / people > 0.15 && cases / people < 0.45, `${cases} of ${people}`);
});

test('a case you buy is yours when you go home, and Deskworks takes the old one back', () => {
  for (const { S, who, box } of evenings(4, 'evil')) {
    if (box.id === 'evil') { assert.equal(G.buyFrom(S, who, 'case'), false); continue; }
    const cash = S.cash, back = caseBack(S), flex = G.scoreBoard(S).flex;
    assert.ok(G.buyFrom(S, who, 'case'));
    assert.equal(S.cash, cash - box.price);
    assert.equal(S.case, 'evil', 'not before you go home');
    assert.equal(G.scoreBoard(S).flex, flex, 'tonight nothing moves');
    assert.equal(theirs(S, who, 'case'), null);
    assert.ok(caseDue(S) && Object.keys(CASES).every((id) => haveIt(S, id)), 'one case at a time');
    for (const other of withCase(S)) assert.equal(G.buyFrom(S, other, 'case'), false);
    assert.equal(bagOf(S), 'a case');
    const paid = S.cash;
    G.nextWeek(S);
    assert.equal(S.case, box.id);
    assert.ok(S.cash >= paid + back);
  }
});

test('you can sell your case, or swap it, and then your caps are loose', () => {
  for (const { S, who, box } of evenings(3, 'bliss')) {
    const mine = G.spareAt(S).find((it) => it.id === 'bliss'), other = readyStops(S).find((w) => w.id !== 'you' && w !== who);
    assert.equal(mine.value, caseValue('bliss'));
    if (box.id !== 'bliss') {
      const extra = evenUp(S, who, 'case', mine), cash = S.cash, twin = structuredClone(S);
      assert.ok(G.swapWith(S, who, 'case', 'bliss'));
      assert.equal(S.cash, cash - extra);
      assert.equal(G.sellTo(S, other, 'bliss'), false, 'it is spoken for');
      const paid = S.cash;
      G.nextWeek(S);
      assert.equal(S.case, box.id);
      // The same evening without a case or a deal, for what else the new week brings.
      const had = twin.cash;
      twin.case = null;
      G.nextWeek(twin);
      assert.equal(S.cash - paid, twin.cash - had, 'Deskworks has nothing to take back');
    } else {
      const { price } = worthTo(S, other, mine), cash = S.cash;
      assert.ok(G.sellTo(S, other, 'bliss'));
      assert.equal(S.cash, cash + price);
      G.nextWeek(S);
      assert.equal(S.case, null);
    }
  }
  const S = atMeetup(4, 3, 'evil'), buyer = readyStops(S).find((w) => w.id !== 'you');
  assert.ok(G.sellTo(S, buyer, 'evil'));
  assert.equal(S.case, 'evil');
  G.nextWeek(S);
  assert.equal(S.case, null);
  assert.equal(G.inCase(S).length, 0);
});

test('with a case in the post you can\'t take another one home, and nothing is said to be worth more than it is', () => {
  const [{ S, who }] = evenings(1, null);
  assert.ok(G.dealFlex(S, who, { what: 'case' }) >= G.homeFlex(S), 'a first case never costs Clout');
  const before = JSON.stringify(S);
  G.dealFlex(S, who, { what: 'case' });
  assert.equal(JSON.stringify(S), before, 'asking changes nothing');
  S.gear.push({ id: 'tx', week: S.week + 1 });
  assert.equal(G.buyFrom(S, who, 'case'), false);
  assert.equal(selling(S, { ...who, kind: 'board' })?.includes('a case') ?? false, false);
});

test('at the convention somebody parts with a case as well, and it goes home with you', () => {
  const S = atMeetup(2, G.RULES.weeks), w = withCase(S)[0], { id } = offersOf(S, w).case;             // theirs, or a used one that they brought to sell
  S.cash = 9000;
  assert.ok(G.buyFrom(S, w, 'case'));
  G.nextWeek(S); G.nextSeason(S);
  assert.deepEqual([S.season, S.case], [2, id]);
});
