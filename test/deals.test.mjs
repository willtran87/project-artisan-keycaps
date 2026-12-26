// Buying, selling and swapping at a meetup, and the real keyboards, switches and mats you can own.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { DESK, STARTER_MAT, boardFlex, underYours, cameWith, deskFlex, goesIn, inside, isBoard, isMat, isSwitch, matFlex, priceNew, made, switchFlex } from '../src/gear/deskgear.js';
import { bagOf, dealtWith, evenUp, haveSet, isKeen, offersOf, theirs, worthTo } from '../src/meetup/tables.js';
import { readyStops } from '../src/meetup/meetup.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { MATS } from '../src/gear/mats/deskmats.js';
import { SWITCHES, inBoards } from '../src/gear/switches/switches.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { FIRST, layoutCalled } from '../src/gear/boards/boards.js';
import { facts } from '../src/season/setmarket.js';
import { MM } from '../src/season/mechmarket.js';
import { dice } from '../src/season/chance.js';
import { STARTER, openGear } from '../src/gear/deskgear.js';
import { haveThis } from '../src/meetup/tables.js';
import { dealing } from '../src/meetup/dealing.js';
import { loudAt } from '../src/meetup/hall/venues.js';

/** On to this week's market, and to the next week. */
function toMarket(S) {
  G.closeDrops(S);
  while (G.openNext(S));
  for (const d of G.invoices(S)) G.lapse(S, d.id);
  G.finishMail(S);
  assert.equal(S.phase, 'market');
}
const onward = (S) => { G.goToMeetup(S); G.nextWeek(S); };

/** A season that has just got to its market, with money, and `caps` caps of its own. */
function atMarket(seed, week, caps = 6) {
  const S = G.newSeason(seed);
  G.openBag(S);
  toMarket(S);
  while (S.week < week) { onward(S); toMarket(S); }
  for (const d of S.drops.filter((x) => x.cap).slice(0, Math.max(0, caps - S.caps.length))) S.caps.push({ ...d.cap, uid: S.nextId++ });
  S.cash = 5000;
  G.arrange(S);
  return S;
}
/** At the meetup, and they have seen your board. What changes before that is in tonight.test.mjs. */
const atMeetup = (...of) => { const S = atMarket(...of); G.goToMeetup(S); S.result.told = true; return S; };
/** The keys below a card as closeup.js would show them, with `seen` on the cash counter. */
const keysFor = (S, stop, at, seen) => dealing({ S, purse: () => seen, key: (label, act, of) => ({ label, act, ...of }), wide: () => true, h: () => null, clout: () => null, roll() {}, thock() {}, kept() {} }, { stop: { ...stop, kind: 'board' }, at, say() {}, changed() {} }).keys();
/** Everything that is for sale tonight. */
const forSale = (S) => readyStops(S).flatMap((who) => { const o = offersOf(S, who); return [...Object.keys(o.caps).map(Number), 'board', 'mat', 'switch', 'set'].map((what) => ({ who, what, it: theirs(S, who, what) })).filter(({ it }) => it); });

test('before the verdict you can only spend the money you can see', () => {
  const S = atMeetup(8, 1), prize = G.RULES.prize;
  S.result.told = false;
  const sale = forSale(S).filter(({ it }) => it.price > 1 && !haveThis(S, it));
  assert.ok(sale.length > 3);
  for (const { who, what, it } of sale.slice(0, 4)) {
    const at = typeof what === 'number' ? { tab: 'caps', cap: what } : { tab: what, cap: null }, seen = it.price - 1, buy = () => keysFor(S, who, at, seen).find((k) => k.id === 'deal-buy');
    S.cash = seen + prize;                                   // you passed, and the prize is in the save, but nobody has said so
    assert.ok(buy().disabled);
    assert.equal(buy().title, 'You have $' + seen, 'the key gives the same figure as the counter');
    buy().act();
    assert.equal(S.cash, seen + prize, 'nothing is bought by any other way to press it');
    assert.equal(keysFor(S, who, at, seen + prize).find((k) => k.id === 'deal-buy').disabled, false, 'once you have been told, it is yours to spend');
  }
  // The same goes for the cash on top of a swap. One that is even, or pays you, needs none.
  S.cash = 5000;
  const swaps = sale.flatMap(({ who, what }) => G.spareAt(S).map((mine) => ({ who, what, id: mine.uid ?? mine.id, extra: evenUp(S, who, what, mine) }))).filter((o) => o.extra !== null);
  const dear = swaps.find((o) => o.extra > 0), free = swaps.find((o) => o.extra <= 0 && o.who !== dear.who && o.id !== dear.id);
  assert.ok(dear && free);
  const agree = (o, seen) => keysFor(S, o.who, { deal: { how: 'swap', what: o.what, mine: o.id } }, seen)[0];
  assert.ok(agree(dear, dear.extra - 1).disabled && !agree(dear, dear.extra).disabled && !agree(free, 0).disabled);
  assert.equal(G.swapWith(S, dear.who, dear.what, dear.id, dear.extra - 1), false);
  assert.ok(G.swapWith(S, dear.who, dear.what, dear.id, dear.extra));
  assert.ok(G.swapWith(S, free.who, free.what, free.id, 0));
});

const plain = facts({ id: 'stock' });
/** What has to be true of any season, whatever anybody did in it. */
function check(S) {
  const uids = S.caps.map((c) => c.uid), on = S.board.filter(Boolean), gear = S.owned.map((g) => g.id);
  assert.equal(new Set(uids).size, uids.length, 'every cap has a number of its own');
  assert.equal(new Set(on).size, on.length, 'and is in one place');
  for (const uid of on) assert.ok(uids.includes(uid), 'nothing is on the board that you gave away');
  assert.equal(new Set(gear).size, gear.length, 'no keyboard or mat twice');
  for (const id of gear) assert.ok(isBoard(id) || isMat(id) || isSwitch(id));
  assert.ok(S.layouts.includes(S.layout) && S.board.length === layoutCalled(S.layout).places);
  for (const id of S.layouts) assert.ok(!isBoard(id) || gear.includes(id), 'you only have the keyboards you own');
  assert.ok(S.mat === null || gear.includes(S.mat));
  assert.ok(S.switch === null || (gear.includes(S.switch) && isSwitch(S.switch) && goesIn(S.layout, S.switch)), 'what is in your keyboard is yours, and fits');
  assert.equal(new Set(S.keysets.map((k) => k.uid)).size, S.keysets.length, 'every keyset has a number of its own');
  assert.ok(S.worn === null || S.keysets.some((k) => k.uid === S.worn), 'the one in use is yours');
  assert.ok(!S.mm.post?.uid || G.yours(S, S.mm.post.uid), 'nothing is posted that you gave away');
  assert.ok(Number.isInteger(S.cash) && S.cash >= 0, `cash is ${S.cash}`);
  assert.ok(Number.isInteger(G.scoreBoard(S).flex));
}

test('what you deal for at a meetup is yours when the evening ends, and not before', () => {
  let bought = 0, sold = 0, swapped = 0;
  for (const seed of [2, 11, 42]) for (const week of [2, 5]) {
    const S = atMeetup(seed, week), was = G.scoreBoard(S).flex, before = { caps: S.caps.length, cash: S.cash }, sale = forSale(S), cap = sale.find(({ it }) => it.cap && it.price), other = readyStops(S).find((w) => w !== cap?.who), mine = S.caps[0];
    if (!cap) continue;
    assert.ok(G.buyFrom(S, cap.who, cap.what));
    assert.equal(S.cash, before.cash - cap.it.price);
    assert.equal(G.buyFrom(S, cap.who, cap.what), false, 'there is only one of it');
    const { price } = worthTo(S, other, mine), cash = S.cash;
    assert.ok(G.sellTo(S, other, mine.uid));
    assert.equal(S.cash, cash + price);
    assert.equal(G.sellTo(S, other, S.caps[1].uid), false, 'each of them buys one thing');
    assert.equal(G.sellTo(S, cap.who, mine.uid), false, 'and you can sell it once');
    const pair = forSale(S).flatMap((x) => G.spareAt(S).map((m) => ({ ...x, m, extra: evenUp(S, x.who, x.what, m) }))).find(({ extra }) => extra !== null);
    if (pair) { assert.ok(G.swapWith(S, pair.who, pair.what, pair.m.uid ?? pair.m.id)); assert.ok(dealtWith(S, pair.who).swapped); swapped++; }
    assert.equal(G.scoreBoard(S).flex, was, 'tonight nothing moves');
    assert.equal(S.caps.length, before.caps);
    assert.ok(bagOf(S));
    const met = Object.keys(S.tables.with), gone = [...S.tables.gone];
    G.nextWeek(S);
    assert.equal(S.tables, null);
    assert.deepEqual([...S.known].sort(), met.sort());
    for (const id of gone) assert.ok(!S.caps.some((c) => c.uid === id));
    assert.ok(S.caps.some((c) => c.sculpt === cap.it.cap.sculpt && !c.raffle), 'and a cap you bought has no more Presence than any other');
    check(S);
    bought++; sold++;
  }
  assert.ok(bought >= 4 && sold >= 4 && swapped >= 2, `${bought}, ${sold}, ${swapped}`);
});

test('working out what a deal is worth changes nothing', () => {
  const S = atMeetup(7, 4), before = JSON.stringify(S), mine = G.spareAt(S)[0];
  G.homeFlex(S);
  for (const { who, what } of forSale(S).slice(0, 6)) { G.dealFlex(S, who, { what }); G.dealFlex(S, who, { what, mine: mine.uid }); G.dealFlex(S, who, { mine: mine.uid }); }
  assert.equal(JSON.stringify(S), before);
});

test('people stick to their price, and pay no more than they have on them', () => {
  for (const seed of [3, 8]) {
    const S = atMeetup(seed, 3), told = () => JSON.stringify(readyStops(S).map((w) => [offersOf(S, w), S.caps.map((c) => worthTo(S, w, c))])), first = told();
    assert.equal(told(), first);
    for (const who of readyStops(S)) {
      const { purse, likes } = offersOf(S, who);
      for (const cap of S.caps) {
        const { price, fair, keen } = worthTo(S, who, cap);
        assert.ok(price <= purse && price <= fair);
        assert.equal(keen, isKeen(likes, cap));
        assert.ok(keen ? fair >= cap.value : fair < cap.value, 'only somebody who is after it pays what it is worth');
      }
      assert.ok(worthTo(S, who, made(dice(1), 'hhkb')).price <= purse);
    }
  }
});

test('you need the money, and at the convention people deal as they do anywhere', () => {
  const S = atMeetup(5, 4), dear = forSale(S).find(({ it }) => it.price);
  S.cash = dear.it.price - 1;
  assert.equal(G.buyFrom(S, dear.who, dear.what), false);
  const last = atMeetup(5, G.RULES.weeks);
  assert.equal(G.canDeal(last), true);
  const { who, what, it } = forSale(last).find((x) => x.it.price && x.it.cap) ?? forSale(last)[0], cash = last.cash = 9000;
  assert.ok(G.buyFrom(last, who, what));
  assert.equal(last.cash, cash - it.price);
  G.nextWeek(last);
  assert.equal(last.phase, 'over');
  assert.ok(G.nextSeason(last), 'and it goes home with you');
});

test('keyboards, mats and switches are for sale everywhere, and add Clout when they come', () => {
  const seen = new Set();
  for (const seed of [1, 9, 23]) for (const week of [1, 3, 6]) {
    const S = atMarket(seed, week), { shop, reddit, discord } = S.market.gear;
    for (const [place, list] of Object.entries({ shop, reddit, discord })) for (const l of list) { assert.ok(l.price > 0 && (REALS[l.item] || MATS[l.item] || SWITCHES[l.item])); seen.add(`${place} ${isBoard(l.item) ? 'keyboard' : isMat(l.item) ? 'mat' : 'switches'}`); }
    for (const list of [shop, discord]) for (const is of [isBoard, isMat, isSwitch]) {
      const l = list.find((x) => is(x.item) && !x.sold), cash = S.cash;
      if (!l) continue;
      assert.ok(G.buyGear(S, l.id));
      assert.equal(S.cash, cash - l.price);
      assert.equal(G.buyGear(S, l.id), false);
      assert.ok(!S.owned.some((g) => g.id === l.item), 'it comes by post');
    }
    const ordered = S.gear.map((g) => g.id);
    onward(S);
    G.closeDrops(S);
    for (const id of ordered) assert.ok(S.owned.some((g) => g.id === id));
    check(S);
    const board = ordered.find(isBoard), mat = ordered.find(isMat), bag = ordered.find(isSwitch);
    assert.ok(S.switch && deskFlex(S).switches === loudAt(S) * switchFlex(S.switch), 'the first bag went straight in');
    assert.ok(G.useSwitch(S, bag) && inside(S) === bag && deskFlex(S).switches === loudAt(S) * switchFlex(bag));
    if (board) { assert.ok(G.useLayout(S, board)); assert.equal(deskFlex(S).board, boardFlex(board)); check(S); }
    assert.ok(G.useMat(S, mat));
    assert.equal(deskFlex(S).mat, matFlex(mat, plain));
    const { desk, zones, keyset, kept, flex } = G.scoreBoard(S);
    assert.equal(flex, zones.reduce((a, z) => a + z.flex, keyset.flex + kept.flex + desk.flex));
    // Sell the mat you use and another one takes its place, if you have it. Sell everything and you are back where you were.
    assert.ok(G.sellGear(S, mat));
    const rest = S.owned.filter((g) => isMat(g.id));
    assert.equal(underYours(S, S.mat), Math.max(...rest.map((g) => underYours(S, g.id))), 'the best of the rest');
    if (board) assert.ok(G.useLayout(S, STARTER.id));
    for (const { id, first } of [...S.owned].reverse()) assert.equal(G.sellGear(S, id), !(first && isBoard(id)), 'all but the one you started with, when that is your only keyboard');
    assert.deepEqual([S.mat, S.layouts], [null, [STARTER.id]]);
    assert.equal(S.switch, null);
    assert.equal(deskFlex(S).board + deskFlex(S).switches + deskFlex(S).mat, 0);
    check(S);
  }
  assert.deepEqual([...seen].sort(), ['discord keyboard', 'discord mat', 'discord switches', 'reddit keyboard', 'reddit mat', 'reddit switches', 'shop keyboard', 'shop mat', 'shop switches']);
});

test('dearer keyboards add more, a mat counts twice under its own keycaps, and everyone you deal with adds a little', () => {
  const boards = Object.keys(REALS).sort((a, b) => priceNew(a) - priceNew(b));
  boards.reduce((a, b) => { assert.ok(boardFlex(a) > 0 && boardFlex(b) >= boardFlex(a)); return b; });
  const pairs = Object.values(MATS).filter((m) => m.for).flatMap((m) => Object.values(KEYSETS).map((k) => ({ m, k: facts({ id: k.id, shine: 1 }) }))).filter(({ m, k }) => matFlex(m.id, k) > matFlex(m.id, plain));
  assert.ok(pairs.length > 0);
  for (const { m, k } of pairs) assert.equal(matFlex(m.id, k), 2 * matFlex(m.id, plain));
  const S = atMarket(4, 2), was = G.scoreBoard(S).flex;
  S.known.push('ortho_otto');
  S.mm.trades++;
  assert.equal(G.scoreBoard(S).flex, was + DESK.person + DESK.trade);
});

test('the switches in your keyboard count, whether you put them in or it came with them', () => {
  const S = atMarket(5, 2), was = G.scoreBoard(S).flex, own = (id, more) => ({ id, value: 50, ...more });
  assert.deepEqual([inside(S), deskFlex(S).board, deskFlex(S).switches], [STARTER.switch, 0, 0], 'everybody has had the one you start with');
  S.owned.push(own('gateron-milky-yellow'), own('zealios-v2-67'));
  assert.ok(G.useSwitch(S, 'gateron-milky-yellow'));
  assert.equal(G.scoreBoard(S).flex, was + switchFlex('gateron-milky-yellow'));
  assert.equal(G.tryGear(S, 'zealios-v2-67'), switchFlex('zealios-v2-67') - switchFlex('gateron-milky-yellow'));
  assert.ok(G.useSwitch(S, null));
  assert.equal(G.scoreBoard(S).flex, was, 'its own ones still add nothing');
  assert.ok(G.useSwitch(S, 'gateron-milky-yellow'));
  // A keyboard with better ones keeps them, until you say otherwise.
  const board = 'q1', add = () => { S.owned.push(own(board, { colour: REALS[board].colours[0].name, switch: 'holy-panda' })); S.layouts.push(board); }, tried = G.tryGear(S, board, 'holy-panda');
  add();
  assert.equal(G.tryGear(S, board), tried, 'a listing says what it adds with the switches in it');
  assert.ok(G.useLayout(S, board));
  assert.equal(inside(S), 'zealios-v2-67', 'your best ones are better still');
  assert.ok(G.useSwitch(S, null));
  assert.deepEqual([inside(S), deskFlex(S).switches], ['holy-panda', switchFlex('holy-panda')]);
  assert.ok(G.useSwitch(S, 'gateron-milky-yellow'));
  assert.equal(inside(S), 'gateron-milky-yellow', 'worse ones go in if you ask for them');
  check(S);
  // Some only work with their own.
  S.owned.push(own('hhkb', { colour: REALS.hhkb.colours[0].name, switch: 'topre-45' })); S.layouts.push('hhkb');
  assert.ok(G.useLayout(S, 'hhkb'));
  assert.deepEqual([S.switch, inside(S), cameWith(S)], [null, 'topre-45', 'topre-45']);
  assert.equal(G.useSwitch(S, 'zealios-v2-67'), false);
  assert.ok(G.tryGear(S, 'zealios-v2-67') <= 0);
  check(S);
  // And when you sell what you use, the next best goes in.
  assert.ok(G.useLayout(S, S.layouts[0]));
  assert.equal(S.switch, 'zealios-v2-67');
  assert.ok(G.sellGear(S, 'zealios-v2-67'));
  assert.equal(S.switch, 'gateron-milky-yellow');
  check(S);
});

test('a bag of switches costs what that many really cost, and dearer ones add more', () => {
  for (const id of inBoards()) { assert.ok(isSwitch(id)); assert.ok(switchFlex(id) >= 3 && switchFlex(id) <= (id === 'cherry-mx-nixie' ? 31 : 12), `${id} adds ${switchFlex(id)}`); if (SWITCHES[id].price) assert.equal(priceNew(id), Math.round(SWITCHES[id].price * DESK.bag)); }
  for (const id of Object.keys(SWITCHES)) if (!SWITCHES[id].mx) assert.ok(!isSwitch(id), 'nobody sells what your keycaps would not fit on');
  for (const b of Object.values(REALS)) if (!b.takes && b.name !== 'Hyper 7') assert.ok(b.layout.keys.length <= DESK.bag + 40, `${b.name} needs far more than a bag`);
});

test('sell the keyboard you use and your caps move to the best of the others', () => {
  const real = Object.keys(REALS).filter((id) => id !== STARTER.id), left = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const S = atMarket(seed, 3), ids = [0, 1, 2].map((n) => real[(seed * 4 + n * 7) % real.length]);
    for (const id of ids) { S.owned.push({ id, colour: REALS[id].colours[0].name, switch: 'gateron-lanes', value: 100 }); S.layouts.push(id); }
    assert.ok(G.useLayout(S, ids[0]));
    const others = S.layouts.filter((l) => l !== ids[0]), worth = others.map((l) => G.tryLayout(S, l)), best = others[worth.indexOf(Math.max(...worth))];
    assert.ok(G.sellGear(S, ids[0]));
    assert.equal(S.layout, best);
    assert.deepEqual(S.layouts, others);
    assert.equal(S.board.length, layoutCalled(best).places);
    left.add(best);
  }
  assert.ok(left.size > 3, 'not always the same one');
});

test('people sell a spare bag of the switches in their keyboard, and take yours', () => {
  let sold = 0, swapped = 0, tables = 0;
  for (const seed of [2, 11, 42, 61]) for (const week of [2, 5]) {
    const S = atMeetup(seed, week), people = readyStops(S);
    tables += people.length;
    for (const who of people) { const bag = offersOf(S, who).switch; if (bag) { sold++; assert.equal(bag.id, who.own.switch); assert.ok(isSwitch(bag.id)); } }
    const who = people.find((w) => offersOf(S, w).switch);
    if (!who) continue;
    assert.ok(G.buyFrom(S, who, 'switch'));
    assert.match(bagOf(S), /a bag of switches/);
    assert.equal(theirs(S, who, 'switch'), null);
    G.nextWeek(S);
    assert.ok(S.owned.some((g) => g.id === who.own.switch) && S.switch === who.own.switch);
    toMarket(S); G.goToMeetup(S);
    if (!G.canDeal(S)) continue;
    const mine = S.owned.find((g) => isSwitch(g.id)), them = readyStops(S), deal = them.flatMap((w) => Object.keys(offersOf(S, w).caps).map((uid) => ({ w, what: +uid, extra: evenUp(S, w, +uid, mine) }))).find((x) => x.extra !== null && x.extra <= S.cash);
    if (deal) { assert.ok(G.swapWith(S, deal.w, deal.what, mine.id)); swapped++; } else assert.ok(G.sellTo(S, them[0], mine.id));
    G.nextWeek(S);
    assert.equal(S.switch, null);
    check(S);
  }
  assert.ok(sold > tables * 0.15 && sold < tables * 0.45 && swapped > 0, `${sold} of ${tables}, ${swapped}`);
});

test('people sell the keyset on their keyboard, unless it came with it, and take yours', () => {
  let sold = 0, swapped = 0, tables = 0;
  for (const seed of [2, 11, 42, 61, 77]) for (const week of [2, 5]) {
    const S = atMeetup(seed, week), people = readyStops(S), was = G.scoreBoard(S).flex;
    tables += people.length;
    for (const who of people) { const { set } = offersOf(S, who); if (set) { sold++; assert.equal(set.id, who.own.keysets.find((k) => k.uid === who.own.worn).id); assert.ok(!KEYSETS[set.id].plain && set.price <= KEYSETS[set.id].resale * 1.5); } }
    const who = people.find((w) => offersOf(S, w).set);
    if (!who) continue;
    const { set } = offersOf(S, who), hopes = G.dealFlex(S, who, { what: 'set' });
    assert.ok(G.buyFrom(S, who, 'set'));
    assert.match(bagOf(S), /a keyset/);
    assert.ok(haveSet(S, set.id) && !S.keysets.length && G.scoreBoard(S).flex === was, 'it comes home with you, and is not there yet');
    assert.equal(theirs(S, who, 'set'), null);
    S.door.prizes = [];      // a cap from the raffle would add to it
    G.nextWeek(S);
    const own = S.keysets.find((k) => k.id === set.id);
    assert.deepEqual([S.keysets.length, S.worn, own.shine, own.sealed], [1, own.uid, set.shine, false]);
    G.arrange(S);
    assert.equal(G.scoreBoard(S).flex, hopes, 'and adds what it said');
    toMarket(S); G.goToMeetup(S);
    if (!G.canDeal(S)) continue;
    const them = readyStops(S), deal = them.flatMap((w) => Object.keys(offersOf(S, w).caps).map((uid) => ({ w, what: +uid, extra: evenUp(S, w, +uid, own) }))).find((x) => x.extra !== null && x.extra <= S.cash);
    if (deal) { assert.ok(G.swapWith(S, deal.w, deal.what, own.uid)); swapped++; } else assert.ok(G.sellTo(S, them[0], own.uid));
    G.nextWeek(S);
    assert.deepEqual([S.keysets, S.worn], [[], null]);
    check(S);
  }
  assert.ok(sold > tables * 0.12 && sold < tables * 0.4 && swapped > 0, `${sold} of ${tables}, ${swapped}`);
});

test('somebody new on r/mechmarket may never send it, and then you have your money back', () => {
  let came = 0, lost = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const S = atMarket(seed, 2, 2), l = S.market.gear.reddit.find((x) => x.trades < MM.newcomer);
    if (!l || !G.buyGear(S, l.id)) continue;
    onward(S);
    const cash = S.cash, { trades } = S.mm;
    G.closeDrops(S);
    if (S.owned.some((g) => g.id === l.item)) { came++; assert.equal(S.mm.trades, trades + 1); } else { lost++; assert.equal(S.cash, cash + l.price); assert.deepEqual(S.mail.lost, [{ id: l.item, refund: l.price }]); }
  }
  assert.ok(came > lost && lost > 0, `${came} came and ${lost} didn't`);
});

test('what you own and who you know change nothing that a season deals', () => {
  const poor = atMeetup(31, 3), rich = atMeetup(31, 3);
  for (const { who, what } of forSale(rich).slice(0, 5)) G.buyFrom(rich, who, what);
  for (const S of [poor, rich]) { G.nextWeek(S); }
  const dealt = (S) => S.drops.map((d) => [d.kind, d.price, d.cap?.sculpt, d.cap?.name]);
  assert.deepEqual(dealt(rich), dealt(poor));
});

test('a season from before all this goes on as it was', () => {
  for (const phase of ['market', 'meetup']) {
    const S = phase === 'market' ? atMarket(12, 3) : atMeetup(12, 3);
    S.layouts.push(FIRST); G.useLayout(S, FIRST); Object.assign(S, { layouts: [FIRST], owned: [], mat: null });      // that is what everybody had
    if (S.market) S.market.gear = openGear(S, { dark: S.news?.id === 'blackout' });
    const old = structuredClone(S);
    for (const k of ['owned', 'mat', 'switch', 'known', 'tables', 'basics']) delete old[k];
    delete old.market?.gear;
    G.upgrade(old);
    assert.deepEqual([old.owned, old.mat, old.switch, old.known, old.tables], [[STARTER_MAT], STARTER_MAT.id, null, [], null], 'only the basic mat is new, and that adds nothing');
    if (phase === 'market') assert.deepEqual(old.market.gear, S.market.gear);
    assert.equal(G.scoreBoard(old).flex, G.scoreBoard(S).flex);
    const once = JSON.stringify(old);
    assert.equal(JSON.stringify(G.upgrade(old)), once);
    check(old);
  }
});

test('a season from before switches were sold gets this week\'s, and nothing else changes', () => {
  const S = atMarket(12, 3), old = structuredClone(S);
  delete old.switch;
  for (const place of ['shop', 'reddit', 'discord']) old.market.gear[place] = old.market.gear[place].filter((l) => !isSwitch(l.item));
  assert.deepEqual(G.upgrade(old), S);
  const last = atMarket(12, G.RULES.weeks), late = structuredClone(last);
  delete late.switch;
  for (const place of ['shop', 'reddit', 'discord']) late.market.gear[place] = late.market.gear[place].filter((l) => !isSwitch(l.item));
  assert.deepEqual(G.upgrade(late), last, 'in the last week as well');
});

test('nobody can break a season by dealing with everybody', () => {
  for (const seed of [6, 19, 77]) {
    const d = dice(seed), S = atMarket(seed, 1);
    S.cash = 400;
    while (S.week < G.RULES.weeks && S.phase !== 'over') {
      for (const l of Object.values(S.market.gear).flat()) if (d.odds(0.3)) G.buyGear(S, l.id);
      for (const g of [...S.owned]) { if (d.odds(0.5)) G.useLayout(S, g.id) || G.useMat(S, g.id) || G.useSwitch(S, g.id); if (d.odds(0.2)) G.sellGear(S, g.id); }
      for (const l of [...S.market.keysets]) if (d.odds(0.3)) G.buyUsedSet(S, l.id);
      const some = () => { const all = G.spareAt(S), it = all.length ? d.pick(all) : null; return it && (it.uid ?? it.id); };
      if (d.odds(0.6)) G.postSale(S, some(), d.pick(['quick', 'fair', 'high']));
      if (d.odds(0.6) && G.offerCap(S, some()) && d.odds(0.7)) G.swapCap(S, d.pick(S.market.offers.list).id);
      if (d.odds(0.2) && S.keysets.length) G.sellSet(S, d.pick(S.keysets).uid);
      check(S);
      G.goToMeetup(S);
      const people = readyStops(S);
      for (let i = 0; i < 25; i++) {
        const who = d.pick(people), sale = forSale(S).filter((x) => x.who === who), it = sale.length ? d.pick(sale).what : 'board', spare = G.spareAt(S), mine = spare.length ? d.pick(spare) : null, id = mine && (mine.uid ?? mine.id);
        const way = d.int(0, 2);
        if (way === 0) G.buyFrom(S, who, it); else if (id && way === 1) G.sellTo(S, who, id); else if (id) G.swapWith(S, who, it, id);
        check(S);
      }
      G.nextWeek(S);
      check(S);
      G.closeDrops(S);
      while (G.openNext(S));
      for (const x of G.invoices(S)) if (!G.pay(S, x.id)) S.drops.splice(S.drops.indexOf(x), 1);
      G.finishMail(S);
      G.arrange(S);
      check(S);
    }
  }
});
