// The three places with an evening of their own: lost caps at the cat café, the post at The Sorting Office and the stalls at the funfair.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';

import { priceNew } from '../src/gear/deskgear.js';
import { depthAt, FAIR, feel as Feel, forGuess, guess as Guess, nowFeeling, nowWeighing, pushOf } from '../src/meetup/stands/fair.js';
import { lighter, readyStops, shownOn, stops } from '../src/meetup/meetup.js';
import { onTable } from '../src/collection/collection.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { STRAYS, basket, whoseIs } from '../src/meetup/stands/strays.js';
import { offersOf } from '../src/meetup/tables.js';
import { EVENTS } from '../src/meetup/talk/sayings.js';
import { early, comes, due, paid, swapped } from '../src/season/express.js';
import { LOOKS, couldBe, handle } from '../src/meetup/stands/unclaimed.js';
import { VENUES, eventAt, venueOf } from '../src/meetup/hall/venues.js';

function toMarket(S) { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); S.phase = 'mail'; G.finishMail(S); return S; }
/** The market of the week when a season goes there. */
function market(seed, what) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (eventAt(S) !== what) { toMarket(S); G.goToMeetup(S); G.nextWeek(S); }
  return toMarket(S);
}
const evening = (seed, what) => { const S = market(seed, what); G.goToMeetup(S); assert.equal(S.event.what, what); return S; };
const reload = (S) => { const T = JSON.parse(JSON.stringify(S)); G.upgrade(T); return T; };
const seeds = (n, from = 1) => Array.from({ length: n }, (_, i) => from + i);

test('who has their cap back has its Clout as well, and is still not better than the best of the night', () => {
  // In 10 they can only have been on the letters.
  for (const seed of seeds(14)) {
    const S = evening(seed, 'strays'), people = readyStops(S).filter((p) => p.own && p.id !== 'you'), star = people.find((p) => p.id === 'star'), lost = people.filter((p) => p.lost);
    for (const f of basket(people)) G.giveBack(S, lost, f.nth, f.name);
    for (const p of lost) { const now = lighter(S, p); assert.equal(now.flex, G.scoreBoard(now.own).flex); assert.ok(!now.own.gap); assert.ok(now.flex <= star.flex, `seed ${seed}`); }
  }
});

test('nobody parts with the caps that say whose the lost one is, and what you have bought off them is not in the basket', () => {
  for (const seed of seeds(12, 81)) {
    const S = G.newSeason(seed), mine = [];
    G.openBag(S); toMarket(S); G.goToMeetup(S);
    S.cash = 9000;
    for (const who of readyStops(S).filter((p) => p.own && p.id !== 'you')) for (const uid of Object.keys(offersOf(S, who).caps).map(Number)) if (G.buyFrom(S, who, uid)) mine.push(uid);
    G.nextWeek(S); toMarket(S); G.goToMeetup(S);
    assert.equal(S.event.what, 'strays');
    S.cash = 9000;
    const lost = readyStops(S).filter((p) => p.lost), found = basket(lost);
    assert.ok(!found.some((f) => mine.includes(f.cap.uid)), `seed ${seed}`);
    for (const p of lost) for (const uid of Object.keys(offersOf(S, p).caps).map(Number)) G.buyFrom(S, p, uid);
    for (const { cap, name } of found) assert.equal(lost[whoseIs(cap, lost.map((p) => shownOn(lighter(S, p).own))).i].name, name);
  }
});

test('the cats have had three caps, and you can tell whose each one is', () => {
  for (const seed of seeds(20)) {
    const S = evening(seed, 'strays'), people = readyStops(S), lost = people.filter((p) => p.lost), found = basket(people);
    assert.equal(found.length, STRAYS.many, `seed ${seed}`);
    for (const { cap, name, by, slot } of found) {
      const at = whoseIs(cap, lost.map((p) => shownOn(p.own))), one = lost.find((p) => p.name === name);
      assert.deepEqual([lost[at.i].name, at.by], [name, by]);
      assert.ok(!one.own.board[slot] && one.own.gap === slot, 'there is a gap where it was');
      assert.ok(!people.some((p) => p.own.caps.some((c) => c.uid === cap.uid)), 'and nobody else has it');
      if (by === 'maker') assert.ok(shownOn(one.own).some((c) => SCULPTS[c.sculpt].maker === SCULPTS[cap.sculpt].maker)); else assert.ok(shownOn(one.own).some((c) => c.colour === cap.colour));
    }
    assert.deepEqual(found.map((f) => f.gives).sort(), ['cap', 'cash', 'word']);
    assert.deepEqual(stops(S).find((s) => s.kind === 'strays').found, found);
  }
});

test('everybody thanks you in their own way, and all right first time gets you a ticket', () => {
  for (const seed of seeds(12)) {
    const S = evening(seed, 'strays'), people = readyStops(S).filter((p) => p.lost), found = basket(people), { cash } = S, n = S.caps.length, tickets = S.door.mine.length, got = {};
    for (const f of found) got[f.gives] = G.giveBack(S, people, f.nth, f.name);
    assert.deepEqual([got.cash.yes, got.cap.yes, got.word.yes], [true, true, true]);
    assert.equal(S.cash, cash + STRAYS.cash(S.week));
    assert.equal(S.door.mine.length, tickets + 1);
    assert.equal(S.caps.length, n + 1, 'the cap is yours at once');
    assert.ok(G.capById(S, S.event.cap.uid) && G.shelf(S).some((c) => c.uid === S.event.cap.uid));
    for (const f of found) { assert.equal(G.giveBack(S, people, f.nth, f.name), null, 'only once'); const { own } = lighter(S, people.find((p) => p.name === f.name)); assert.equal(own.board[f.slot], f.cap.uid); assert.equal(own.gap, undefined); assert.ok(shownOn(own).some((c) => c.uid === f.cap.uid)); }
    const friend = found.find((f) => f.gives === 'word').name;
    assert.ok(!S.known.includes(friend));
    assert.equal(G.eventHaul(S).length, 2);
    const T = reload(S);
    G.nextWeek(S); G.nextWeek(T);
    assert.deepEqual(S, T, 'a save in the middle makes no difference');
    assert.ok(S.known.includes(friend) && !S.event);
  }
});

test('nobody minds when you get it wrong, but then there is no ticket', () => {
  const S = evening(3, 'strays'), people = readyStops(S).filter((p) => p.lost), found = basket(people), { cash } = S, tickets = S.door.mine.length;
  assert.deepEqual(G.giveBack(S, people, found[0].nth, found[1].name), { yes: false });
  assert.equal(G.giveBack(S, people, found[0].nth, found[1].name), null, 'they have said so already');
  assert.equal(S.cash, cash);
  for (const f of found) assert.ok(G.giveBack(S, people, f.nth, f.name).yes);
  assert.equal(S.door.mine.length, tickets);
  // Somebody who vouches for you already gives you money.
  const U = evening(4, 'strays'), all = readyStops(U).filter((p) => p.lost), word = basket(all).find((f) => f.gives === 'word');
  U.known.push(word.name);
  assert.equal(G.giveBack(U, all, word.nth, word.name).gives, 'cash');
});

/** Buy what there is, in the week before. */
function shop(S) {
  S.cash = 4000;
  for (const l of S.market.listings) G.buyListing(S, l.id);
  for (const l of S.market.posts ?? []) G.orderPost(S, l.id);
  for (const l of [...(S.market.gear?.shop ?? []).filter((_, i) => i % 3 === 0), ...(S.market.gear?.reddit ?? [])]) G.buyGear(S, l.id);
  for (const l of S.market.keysets ?? []) G.buyUsedSet(S, l.id);
  for (const l of (S.market.cases?.shop ?? []).slice(0, 1)) G.buyCase(S, l.id);
  return S;
}
test('at the counter you get the same as on Mail Day, a week early', () => {
  let caps = 0, gear = 0, sets = 0, lost = 0;
  for (const seed of seeds(24)) {
    const S = shop(market(seed, 'post')), later = structuredClone(S);
    G.goToMeetup(S); G.goToMeetup(later);
    const due = G.inPost(S), all = [...due.caps, ...due.sets, ...due.gear];
    assert.ok(all.length > 3 && G.canCollect(S));
    assert.ok(G.collectPost(S));
    assert.ok(!G.canCollect(S) && !G.collectPost(S), 'once');
    assert.equal(S.result.flex, G.scoreBoard(S).flex);
    const { fetched } = S.event;
    assert.equal(fetched.caps.length + fetched.sets.length + fetched.gear.length + fetched.back.length, all.length, 'all of it came, or was paid back');
    for (const uid of fetched.caps) assert.ok(G.capById(S, uid));
    for (const id of fetched.gear) assert.ok(S.layouts.includes(id) || S.owned.some((g) => g.id === id) || S.case === id, id);
    caps += fetched.caps.length; gear += fetched.gear.length; sets += fetched.sets.length; lost += fetched.back.length;
    // With all that on your table you may do better tonight, and that is worth money too.
    const won = (it) => (it.result.passed ? G.prizeOf(it) : 0), prizes = [won(S), won(later)], T = reload(S);
    for (const it of [S, T, later]) { G.nextWeek(it); G.closeDrops(it); while (G.openNext(it)); }
    assert.deepEqual(S, T);
    const about = (c) => [c.uid, !!c.raffle, c.raffle && c.week].join();
    assert.deepEqual(S.caps.map(about).sort(), later.caps.map(about).sort(), `seed ${seed}: the same caps, with the same history`);
    assert.deepEqual(S.owned.map((g) => g.id).sort(), later.owned.map((g) => g.id).sort());
    assert.deepEqual(S.keysets.map((k) => k.id).sort(), later.keysets.map((k) => k.id).sort());
    assert.equal(S.cash - prizes[0], later.cash - prizes[1]);
    assert.equal(S.case, later.case);
    assert.deepEqual([S.incoming.length, S.mm.parcels.length, S.gear.length], [later.incoming.length, later.mm.parcels.length, later.gear.length]);
  }
  assert.ok(caps > 40 && gear > 40 && sets > 10 && lost > 0, `${caps} caps, ${gear} for the desk, ${sets} sets, ${lost} never sent`);
});

test('the week that you can fetch your post, it says so wherever you buy something', () => {
  const S = market(3, 'post'), before = { ...S, week: S.week - 1 };
  assert.ok(early(S) && !early(before));
  assert.match(comes(S), /counter tonight/);
  assert.match(paid(S, 'It'), /is at the counter tonight/);
  assert.match(paid(S, 'It', true), /should be at the counter tonight|is at the counter tonight/);
  assert.match(swapped(S, 'Milk'), /in the post\. Milk is at the counter tonight/);
  assert.match(due(S, S.week + 1, 'Week 9'), /counter tonight/);
  assert.match(due(S, S.week + 2, 'Week 9'), /arrives in Week 9/);
  assert.match(comes(before), /next Mail Day/);
  G.goToMeetup(S);
  assert.ok(early(S));
  S.result.told = true;
  assert.ok(!early(S), 'the van has gone');
});

test('once they have seen your board the post comes on Mail Day, and nobody can say when a group buy will', () => {
  const S = shop(market(5, 'post'));
  S.incoming.push({ cap: { ...S.caps[0], uid: S.nextId++ }, week: S.week + 3, from: 'group' });
  G.goToMeetup(S);
  const n = S.incoming.length, T = structuredClone(S);
  T.result.told = true;
  assert.ok(!G.canCollect(T) && !G.collectPost(T) && T.incoming.length === n);
  assert.ok(G.collectPost(S));
  assert.equal(S.incoming.length, 1);
});

test('the parcels can be told apart, but the best one takes more than one look', () => {
  for (const seed of seeds(60)) {
    const S = evening(seed, 'post'), { sent, order, caps } = S.event, could = (nth) => sent.filter((_, i) => couldBe(S, nth, i)).length, best = caps.reduce((b, c, i) => (c.value > caps[b].value ? i : b), 0), at = order.indexOf(best);
    assert.deepEqual([...order].sort(), [0, 1, 2, 3, 4]);
    assert.equal(best, 4, 'one of them is worth finding');
    for (const what of LOOKS) { const T = structuredClone(S); assert.ok(handle(T, at, what)); assert.ok(sent.filter((_, i) => couldBe(T, at, i)).length > 1, `${what} gives it away`); }
    for (let nth = 0; nth < 5; nth++) { for (const what of LOOKS) { assert.ok(handle(S, nth, what)); assert.ok(!handle(S, nth, what)); } assert.equal(could(nth), 1); assert.ok(couldBe(S, nth, order[nth])); }
    const cap = G.keepParcel(S, at);
    assert.equal(cap.uid, caps[4].uid);
    assert.ok(G.capById(S, cap.uid) && G.keepParcel(S, 0) === null, 'one each');
    assert.ok(caps.every((c) => c.value < 190) && new Set(caps.map((c) => SCULPTS[c.sculpt].maker)).size === 5);
  }
});

test('what you get after you have shown your board comes home with you, once', () => {
  for (const what of ['strays', 'post', 'fair']) for (const seed of seeds(5, 20)) {
    const S = evening(seed, what), n = S.caps.length, result = structuredClone({ ...S.result, told: true });
    S.result.told = true;
    if (what === 'strays') { const people = readyStops(S).filter((p) => p.lost); for (const f of basket(people)) G.giveBack(S, people, f.nth, f.name); }
    if (what === 'post') G.keepParcel(S, 2);
    if (what === 'fair') { S.event.tokens = 60; G.grabCap(S, S.event.pit[1]); S.event.shelf.forEach((_, i) => assert.ok(G.buyPrize(S, i))); }
    assert.equal(S.caps.length, n);
    assert.deepEqual(S.result, result);
    const later = S.event.later.flatMap((g) => g.cap?.uid ?? []);
    assert.equal(later.length, what === 'fair' ? 3 : 1);
    assert.ok(G.eventHaul(S).length);
    const flex = G.homeFlex(S);
    G.nextWeek(S);
    assert.ok(Number.isInteger(flex));
    for (const uid of later) assert.equal(S.caps.filter((c) => c.uid === uid).length, 1);
  }
});

test('the claw holds what is under it, and gives a token back when there is nothing', () => {
  for (const seed of seeds(30)) {
    const S = evening(seed, 'fair'), { pit, caps } = S.event, T = structuredClone(S);
    assert.equal(S.event.tokens, FAIR.tokens);
    assert.equal(pit.length, caps.length);
    pit.forEach((x, i) => { assert.ok(x > 0.06 + FAIR.grip && x < 0.94 - FAIR.grip, 'the claw gets there'); if (i) assert.ok(x - pit[i - 1] > 2 * FAIR.grip, 'and there is never a doubt which one it is'); });
    assert.equal(G.grabCap(S, pit[2] + FAIR.grip * 0.9).uid, caps[2].uid);
    assert.equal(S.event.tokens, 1);
    assert.equal(G.grabCap(S, pit[0]), null, 'a go costs two');
    assert.equal(G.grabCap(T, (pit[0] + pit[1]) / 2 + 0), T.event.caught.length ? T.event.caps[T.event.caught[0]] : false);
    S.event.tokens = 40;
    assert.equal(G.grabCap(S, pit[2]), false, 'that one is gone');
    for (const [i, x] of pit.entries()) if (i !== 2) assert.equal(G.grabCap(S, x).uid, caps[i].uid);
    assert.equal(G.grabCap(S, 0.5), null, 'empty');
    assert.equal(S.event.tokens, 40 - 1 - 5 * 2);
  }
});

test('a good guess and a good finger win more tokens, and a bad one still wins one', () => {
  assert.deepEqual([[1, 1], [1, 1.05], [1, 0.86], [2, 1.5], [1, 3]].map(([kg, said]) => forGuess(kg, said)), [4, 4, 3, 2, 1]);
  for (const seed of seeds(20)) {
    const S = evening(seed, 'fair');
    for (let i = 0; i < FAIR.weights; i++) { const id = nowWeighing(S), { kg } = REALS[id]; assert.ok(kg >= FAIR.scale[0] && kg <= FAIR.scale[1]); assert.deepEqual(G.canAdjust(S) && Guess(S, i ? 4 : kg), { kg, tokens: i ? forGuess(kg, 4) : 4 }); }
    assert.ok(nowWeighing(S) === null && Guess(S, 1) === null);
    for (let i = 0; i < FAIR.rounds; i++) {
      const tray = nowFeeling(S), order = [...tray].sort((a, b) => pushOf(b) - pushOf(a));
      assert.ok(new Set(tray).size === 5 && pushOf(order[0]) - pushOf(order[1]) > 5, 'you can feel which it is');
      for (const id of tray) { let last = 0; for (let g = 0; g <= 100; g += 2) { const d = depthAt(id, g); assert.ok(d >= last && d <= 1); last = d; } assert.equal(last, 1); assert.ok(depthAt(id, pushOf(id) - 1) < 1); }
      assert.equal(Feel(S, 'no-such-switch'), null);
      assert.deepEqual(Feel(S, order[i]), { best: order[0], tokens: FAIR.feel[i] });
    }
    assert.ok(nowFeeling(S) === null && Feel(S, 'x') === null);
    const { cash } = S, { tokens } = S.event;
    assert.ok(tokens > 3);
    G.eventHaul(S);
    const T = reload(S); G.nextWeek(S); G.nextWeek(T);
    assert.deepEqual(S, T);
    const U = structuredClone(T);
    assert.ok(S.cash >= cash + tokens * FAIR.change, 'the last of them are changed for money');
    assert.ok(!U.event);
  }
});

test('what you take home is told whole, once for each place that it is from', () => {
  const S = evening(3, 'fair'), { shelf, caps, pit } = S.event;
  S.event.tokens = 40;
  assert.ok(G.buyPrize(S, 3) && G.buyPrize(S, 1) && G.buyPrize(S, 0) && G.grabCap(S, pit[4]));
  const said = G.eventHaul(S), left = S.event.tokens;
  assert.equal(said.length, 3);
  assert.ok(said[0].startsWith(`${shelf[3].cap.name}, `) && said[0].endsWith(` and ${shelf[0].cap.name} from the prize stall`), said[0]);
  assert.equal(said[1], `${caps[4].name} from the claw machine`);
  assert.equal(said[2], `$${left * FAIR.change} for your last tokens`);
});

test('you can\'t spend tokens on a mat or a keyset that you have by then', () => {
  let tried = 0;
  for (const seed of seeds(12)) for (const later of [false, true]) {
    const S = evening(seed, 'fair'), { event } = S;
    event.tokens = 99;
    for (const [i, p] of event.shelf.entries()) {
      if (p.cap) continue;
      const T = reload(S);
      if (later) T.event.later = [p.gear ? { gear: p.gear } : { set: p.set }]; else if (p.gear) T.owned.push({ ...p.gear }); else T.keysets.push({ uid: T.nextId++, ...p.set });
      assert.ok(G.canBuyPrize(S, i) && !G.canBuyPrize(T, i) && G.havePrize(T, i));
      assert.equal(G.buyPrize(T, i), false);
      assert.equal(T.event.tokens, 99);
      tried++;
    }
  }
  assert.ok(tried > 20, `${tried}`);
});

test('everybody with something to do at their table has other words for when it is done', () => {
  const all = Object.values(EVENTS).flatMap((e) => [...e.says, ...(e.done ?? [])]);
  assert.equal(new Set(all).size, all.length);
  for (const kind of ['strays', 'counter', 'parcels', 'claw', 'weigh', 'feel']) assert.ok(EVENTS[kind].done.length > 1, kind);
  for (const line of all) assert.ok(line.length <= 86 && !/\.\.\.|[“”‘’…—]/.test(line), line);
});

test('the prizes are things you don\'t have, and each can be bought once', () => {
  const kinds = new Set();
  for (const seed of seeds(20)) {
    const S = evening(seed, 'fair'), { shelf } = S.event;
    for (const p of shelf) { kinds.add(p.kind); if (p.gear) assert.ok(!S.owned.some((g) => g.id === p.gear.id) && priceNew(p.gear.id) > 0); if (p.set) assert.ok(!S.keysets.some((k) => k.id === p.set.id)); }
    assert.ok(!G.buyPrize(S, shelf.length - 1), 'three tokens are not enough');
    S.event.tokens = 99;
    const n = [S.caps.length, S.owned.length, S.keysets.length];
    shelf.forEach((_, i) => { assert.ok(G.buyPrize(S, i)); assert.ok(!G.buyPrize(S, i)); });
    assert.deepEqual([S.caps.length, S.owned.length, S.keysets.length], [n[0] + 2, n[1] + shelf.filter((p) => p.gear).length, n[2] + shelf.filter((p) => p.set).length]);
    assert.equal(S.result.flex, G.scoreBoard(S).flex);
  }
  assert.deepEqual([...kinds].sort(), ['cap', 'mat', 'set']);
});

test('none of it can be done anywhere else, and there is one of each a season, in every season', () => {
  let S = G.newSeason(11);
  G.openBag(S);
  for (let season = 1; season <= 3; season++) {
    const met = [];
    for (let week = 1; week <= 8; week++) {
      toMarket(S);
      assert.ok(!S.event && !G.canCollect(S) && G.keepParcel(S, 0) === null && G.grabCap(S, 0.5) === null && !G.buyPrize(S, 0) && G.giveBack(S, [], 0, 'x') === null, 'the market');
      G.goToMeetup(S);
      const what = VENUES[venueOf(S)].event;
      assert.equal(S.event?.what, what);
      if (what) met.push(what); else assert.ok(!G.eventHaul(S).length);
      if (what !== 'post') assert.ok(G.keepParcel(S, 0) === null && !G.collectPost(S));
      if (what !== 'fair') assert.ok(G.grabCap(S, 0.5) === null && !G.buyPrize(S, 0));
      for (const s of stops(S)) for (const [kind, id] of onTable(s, S)) assert.equal(typeof id, 'string', `${s.kind}: ${kind}`);
      assert.ok(G.purseOf(S) <= S.cash);
      G.nextWeek(S);
    }
    assert.deepEqual(met.sort(), ['fair', 'post', 'strays'], `season ${season}`);
    assert.equal(S.phase, 'over');
    G.nextSeason(S);
  }
});
