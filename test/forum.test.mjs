// The price check thread on r/mechmarket, and the interest checks on Thockboard.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as M from '../src/season/mechmarket.js';
import * as P from '../src/season/pricecheck.js';
import * as I from '../src/season/interest.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';

const save = (S) => JSON.parse(JSON.stringify(S));
/** A season in its market, `week` weeks in, with no news to close r/mechmarket. */
function market(seed, week = 1) {
  const S = G.newSeason(seed);
  for (;;) {
    G.closeDrops(S);
    G.finishMail(S);
    if (S.week === week) return S;
    next(S);
  }
}
/** From the market or the drops to the next week. */
function next(S) {
  if (S.phase === 'drops') { G.closeDrops(S); G.finishMail(S); }
  G.goToMeetup(S);
  G.nextWeek(S);
  return S;
}

// --- what a post brings in ------------------------------------------------------------------

test('each ask works as often as it says, and a price sells when it isn\'t more than anybody would pay', () => {
  const sold = {}, said = {};
  let n = 0;
  for (let seed = 1; seed <= 1200; seed++) for (const [value, hype] of [[6, ''], [24, ''], [70, 'Soft'], [133, 'Hyped'], [420, '']]) {
    const S = { seed, week: 1 + (seed % 7), mm: { trades: seed % 7 } }, it = { uid: seed * 9 + value, sculpt: 'x', value, hype }, top = M.topOf(S, it);
    n++;
    assert.ok(top >= value * MM_LEAST - 1 && top <= value * M.MM.top + 1, `$${top} for something worth $${value}`);
    for (const ask of Object.keys(M.MM.asks)) {
      sold[ask] = (sold[ask] ?? 0) + (M.askPrice(it, ask) <= top);
      said[ask] = (said[ask] ?? 0) + M.askOdds(S, it, ask);
    }
  }
  for (const ask of Object.keys(sold)) assert.ok(Math.abs(sold[ask] - said[ask]) / n < 0.02, `${ask}: ${sold[ask] / n} of the time, and it says ${said[ask] / n}`);
});
const MM_LEAST = M.MM.least - 0.03;                 // whole dollars

test('a post sells on Mail Day exactly when nobody would have paid less', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 24; seed++) for (const ask of Object.keys(M.MM.asks)) {
    const S = market(seed), cap = S.caps[0];
    assert.ok(G.postSale(S, cap.uid, ask));
    const { price, top } = S.mm.post;
    next(S);
    G.closeDrops(S);
    const letter = S.mail.deals.find((d) => ['sold', 'unsold'].includes(d.kind));
    if (!letter) continue;                          // Reddit went dark, so nobody has read it yet
    assert.equal(letter.kind, price <= top ? 'sold' : 'unsold');
    seen.add(letter.kind);
  }
  assert.equal(seen.size, 2);
});

test('a post from before there was a price check thread is still answered', () => {
  const S = market(3);
  G.postSale(S, S.caps[0].uid, 'fair');
  delete S.mm.post.top;
  delete S.checks;
  delete S.ics;
  const old = next(G.upgrade(save(S)));
  G.closeDrops(old);
  assert.ok(old.mm.post || old.mail.deals.some((d) => ['sold', 'unsold'].includes(d.kind)));
  assert.deepEqual([old.checks, Array.isArray(old.ics)], [[], true]);
});

// --- the price check thread ---------------------------------------------------------------------

test('three people answer, once a week and for nothing, and it is the same after a reload', () => {
  const S = market(8), T = save(S), [cap, other] = S.caps, { cash, hours, rep, rng } = S;
  assert.ok(G.canCheck(S) && G.checkPrice(S, cap.uid));
  const c = P.askedNow(S);
  assert.deepEqual([S.cash, S.hours, S.rep, S.rng, c.said.length, new Set(c.said.map((r) => r.who)).size], [cash, hours, rep, rng, 3, 3]);
  assert.equal(G.checkPrice(S, other.uid), false);
  G.checkPrice(T, cap.uid);
  assert.deepEqual(T.checks, S.checks);
  assert.equal(G.checkPrice(market(8), 99999), false, 'something you don\'t own');
});

test('of three answers at least one is right, at least one is far off, and whoever is right never says too much', () => {
  let middle = 0;
  const all = 600;
  for (let seed = 1; seed <= all; seed++) {
    const S = { seed, week: 1 + (seed % 7), mm: { trades: 0 }, checks: [] };
    P.askThread(S, { uid: seed, sculpt: 'x', value: 18 + ((seed * 37) % 400), hype: '' });
    const [c] = S.checks, right = c.said.filter((r) => P.wasRight(c, r)), wrong = c.said.filter((r) => !P.wasRight(c, r));
    assert.ok(right.length >= 1 && wrong.length >= 1);
    for (const r of right) assert.ok(r.price <= c.top);
    for (const r of wrong) assert.ok(r.price > c.top * 1.15 || r.price < c.top * 0.85, `$${r.price}, when the top was $${c.top}`);
    middle += P.wasRight(c, [...c.said].sort((a, b) => a.price - b.price)[1]);
  }
  assert.ok(middle / all > 0.5 && middle / all < 0.75, `the one in the middle is right ${middle / all} of the time, so it has to be worth finding out more`);
});

test('everybody keeps the same eye all season, and another season shares them out again', () => {
  const sharp = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const eyes = P.eyesOf({ seed }), S = { seed, week: 0, mm: { trades: 0 }, checks: [] };
    sharp.add(eyes.sharp);
    for (S.week = 1; S.week <= 7; S.week++) P.askThread(S, { uid: S.week, sculpt: 'x', value: S.week % 2 ? 60 : 240, hype: '' });
    for (const c of S.checks) for (const r of c.said) {
      const eye = Object.keys(eyes).find((e) => eyes[e] === r.who), dear = c.week % 2 === 0;
      assert.equal(P.wasRight(c, r), eye === 'sharp' || eye === (dear ? 'dear' : 'cheap'), `${eye} about something ${dear ? 'dear' : 'cheap'}`);
      if (!P.wasRight(c, r)) assert.equal(r.price > c.top, eye === 'dreamer' || eye === 'dear');
    }
    assert.deepEqual(P.recordOf(S, eyes.sharp), { right: S.checks.filter((c) => c.said.some((r) => r.who === eyes.sharp)).length, of: S.checks.filter((c) => c.said.some((r) => r.who === eyes.sharp)).length });
  }
  assert.equal(sharp.size, 5);
});

test('you learn who was right a week later, not at once', () => {
  const S = market(8);
  G.checkPrice(S, S.caps[0].uid);
  const [{ who }] = P.askedNow(S).said;
  assert.deepEqual([P.recordOf(S, who).of, P.askedLast(S), P.regulars(S).length], [0, null, 0]);
  next(S);
  assert.deepEqual([P.askedNow(S), P.recordOf(S, who).of, P.askedLast(S).week, P.regulars(S).length], [null, 1, 1, 3]);
});

test('a price that somebody named can be asked, and one who was right means a sale', () => {
  let sales = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const S = market(seed), cap = S.caps[0];
    assert.equal(G.postSale(S, cap.uid, 50), false, 'nobody named that');
    G.checkPrice(S, cap.uid);
    const c = P.askedNow(S), r = c.said.find((x) => P.wasRight(c, x)), { hours } = S;
    assert.equal(G.postSale(S, S.caps[1].uid, r.price), false, 'they said it about another cap');
    assert.ok(G.postSale(S, cap.uid, r.price));
    assert.deepEqual([S.mm.post.price, S.hours, G.yours(S, cap.uid) === cap], [r.price, hours - M.MM.post, true]);
    next(S);
    G.closeDrops(S);
    const letter = S.mail.deals.find((d) => ['sold', 'unsold'].includes(d.kind));
    if (!letter) continue;
    assert.equal(letter.kind, 'sold');
    sales++;
  }
  assert.ok(sales > 15);
});

test('keysets, keyboards, mats and switches can be priced too, but not the only keyboard you have', () => {
  const S = market(8);
  S.keysets.push({ uid: 900, id: 'olivia', value: 200, shine: 1, sealed: true, week: 1 });
  assert.equal(G.checkPrice(S, S.layout), false);
  assert.ok(G.checkPrice(S, 900));
  const c = P.askedNow(save(S));
  assert.equal(c.it.set.id, 'olivia');
  assert.ok(G.postSale(S, 900, c.said[0].price));
});

test('there is no thread when Reddit is dark, and in the last week there is one as always', () => {
  const S = market(8);
  S.news = { id: 'blackout' };
  assert.equal(G.checkPrice(S, S.caps[0].uid), false);
  const last = market(8, G.RULES.weeks);
  if (last.news?.id === 'blackout') last.news = null;
  assert.ok(G.checkPrice(last, last.caps[0].uid));
  assert.equal(G.checkPrice(G.newSeason(8), 1), false, 'the market isn\'t open yet');
});

// --- interest checks --------------------------------------------------------------------------------

test('there is one interest check a week, always about a real set that isn\'t on sale', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const S = G.newSeason(seed), sets = [];
    for (let week = 1; week <= G.RULES.weeks; week++) {
      const c = I.checkNow(S);
      assert.ok(c, `week ${week}`);
      if (c) {
        sets.push(c.set);
        assert.ok(!KEYSETS[c.set].generic && KEYSETS[c.like] && c.like !== c.set);
        assert.ok(!S.shop.some((o) => o.set === c.set) && c.odds >= I.IC.odds[0] - 0.03 && c.odds <= I.IC.odds[1] + 0.03);
      }
      for (const o of S.shop) assert.ok(o.forum || !I.askedAbout(S).includes(o.set), 'a set for sale that people are still being asked about');
      if (week < G.RULES.weeks) next(S);
    }
    assert.equal(new Set(sets).size, sets.length);
  }
});

test('a yes makes it likelier, a smaller kit cheaper, and each takes an hour, once', () => {
  const [yes, small] = ['yes', 'small'].map((say) => { const S = G.newSeason(4), was = { ...I.checkNow(S) }; assert.ok(G.fillIn(S, say)); return { S, was, c: I.checkNow(S) }; });
  assert.ok(yes.c.odds > was(yes).odds && yes.c.price === was(yes).price);
  assert.ok(small.c.price === Math.round(was(small).price * (1 - I.IC.cut)) && small.c.odds === was(small).odds);
  for (const { S } of [yes, small]) {
    assert.deepEqual([S.hours, S.rep, G.fillIn(S, 'yes')], [G.RULES.hours - 1, G.RULES.rep, false]);
  }
  const S = G.newSeason(4);
  assert.equal(G.fillIn(S, 'maybe'), false);
  S.hours = 0;
  assert.equal(G.fillIn(S, 'yes'), false);
  assert.equal(G.fillIn(market(4), 'yes'), false, 'the drops are over');
  function was(x) { return x.was; }
});

test('saying that two sets look the same earns Rep only when they do', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const S = G.newSeason(seed), c = I.checkNow(S), gap = I.gapOf(KEYSETS[c.set], KEYSETS[c.like]), { odds } = c;
    assert.equal(c.same, gap < I.IC.near);
    if (!c.same) assert.ok(gap > I.IC.near * 1.5, `${c.set} and ${c.like} are too close to call`);
    G.fillIn(S, 'same');
    assert.deepEqual([S.rep, c.odds < odds], [G.RULES.rep + (c.same ? 1 : 0), c.same]);
    seen.add(c.same);
    S.rep = G.RULES.maxRep;
  }
  assert.equal(seen.size, 2);
});

test('two weeks later the group buy opens on Setlist at the price that was said, or it never does', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 30; seed++) {
    const S = G.newSeason(seed), T = G.newSeason(seed);
    G.fillIn(S, 'small');
    next(next(S));
    next(next(T));
    const c = I.checkDone(S), offer = S.shop.find((o) => o.forum);
    assert.ok(['made', 'dropped'].includes(c.state));
    assert.equal(!!offer, c.state === 'made');
    assert.equal(S.shop.filter((o) => o.kind === 'run').length, T.shop.filter((o) => o.kind === 'run').length, 'it takes the place of another');
    if (offer) {
      assert.deepEqual([offer.set, offer.price - offer.shipping, offer.small], [c.set, c.price, true]);
      assert.ok(offer.due >= S.week + 2 && offer.due <= G.RULES.weeks);
    }
    seen.add(c.state);
  }
  assert.equal(seen.size, 2);
});

test('a yes never keeps a set from opening', () => {
  let helped = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const [quiet, yes] = [null, 'yes'].map((say) => { const S = G.newSeason(seed); if (say) G.fillIn(S, say); next(next(S)); return I.checkDone(S).state; });
    if (quiet === 'made') assert.equal(yes, 'made');
    helped += quiet !== yes;
  }
  assert.ok(helped > 4, `${helped} of 60`);
});

test('a set with a smaller kit sells for less later, so asking for one is no way to make money', () => {
  const value = (small) => {
    const S = next(next(G.newSeason(1)));
    S.shop = [{ id: 700, kind: 'run', set: 'mizu', price: 100, shipping: 12, odds: 1, due: S.week, ...(small && { small }) }];
    S.cash = 500;
    S.keysets = [];
    G.joinRun(S, 700);
    next(S);
    for (let i = 0; i < 3 && !S.keysets.length; i++) { G.closeDrops(S); if (!S.keysets.length) { G.finishMail(S); next(S); } }
    return S.keysets[0].value;
  };
  assert.ok(Math.abs(value(true) / value(false) - 0.8) < 0.02);
  for (const k of Object.values(KEYSETS)) if (!k.generic && k.buy >= 90) assert.ok(k.resale <= I.plannedPrice(k) * 1.36, k.name);
});

test('the forum has dice of its own: what you say there leaves the season\'s raffles alone', () => {
  const a = G.newSeason(77), b = G.newSeason(77);
  G.fillIn(a, 'yes');
  for (const S of [a, b]) { G.closeDrops(S); G.finishMail(S); }
  G.checkPrice(a, a.caps[0].uid);
  for (const S of [a, b]) next(S);
  assert.equal(a.rng, b.rng);
  assert.deepEqual(a.drops, b.drops);
});
