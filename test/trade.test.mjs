// Trading on r/mechmarket and the Discord, other keyboards, and cases.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as M from '../src/season/mechmarket.js';
import { sizeOfCap } from '../src/caps/caps.js';
import { FIRST, LAYOUTS, SIZES, layoutCalled } from '../src/gear/boards/boards.js';
import { CASES, CASE_IDS, CASE_RULES, STOCK, caseBack, openCases } from '../src/gear/cases.js';
import { rowsOf, seatsOf } from '../src/gear/caseart.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { DESK, isBoard, isMat, isSwitch, made } from '../src/gear/deskgear.js';
import { dice } from '../src/season/chance.js';
import { STARTER } from '../src/gear/deskgear.js';
import { layoutOf } from '../src/gear/boards/boards.js';

const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const copy = (v) => JSON.parse(JSON.stringify(v));

/** A season in the market phase, with money to spend. */
function atMarket(seed, week = 1) {
  const S = G.newSeason(seed);
  for (;;) {
    G.closeDrops(S); G.finishMail(S);
    if (S.week === week) break;
    G.goToMeetup(S); G.nextWeek(S);
  }
  S.cash = 2000;
  return S;
}
/** On to the next Mail Day without entering anything. */
function toMail(S) {
  G.goToMeetup(S); G.nextWeek(S);
  S.news = null;
  G.closeDrops(S);
}

/** The same season on its next Mail Day, which leaves this one as it was. */
const nextMailOf = (S) => { const T = copy(S); toMail(T); return T; };

/** One of everything that isn't a cap, in use: what it is, its id, and whether you still have it and use it. */
const THINGS = {
  keyset: { is: (it) => !!it.set, id: (S) => S.keysets[0].uid, used: (S) => S.worn },
  keyboard: { is: (it) => isBoard(it.gear?.id), id: () => 'bakeneko60', used: (S) => S.layout },
  mat: { is: (it) => isMat(it.gear?.id), id: () => 'ot-botanical-light', used: (S) => S.mat },
  switches: { is: (it) => isSwitch(it.gear?.id), id: () => 'gateron-silent-ink-v2', used: (S) => S.switch },
};
function furnish(S) {
  S.keysets.push({ uid: S.nextId++, id: 'olivia', value: Math.round(KEYSETS.olivia.resale * 0.8), shine: 0.9, sealed: false });
  S.worn = S.keysets[0].uid;
  for (const id of ['bakeneko60', 'ot-botanical-light', 'gateron-silent-ink-v2']) S.owned.push(made(dice(3), id));
  S.layouts.push('bakeneko60');
  assert.ok(G.useLayout(S, 'bakeneko60') && G.useMat(S, 'ot-botanical-light') && G.useSwitch(S, 'gateron-silent-ink-v2'));
  G.arrange(S);
  return S;
}

/** Press one random button, old or new. */
function press(S, r) {
  const any = (list) => list[Math.floor(r() * list.length)];
  const cap = any(S.caps)?.uid, market = S.market ?? {}, thing = r() < 0.5 ? cap : any([any(S.keysets ?? [])?.uid, any(S.owned ?? [])?.id, cap]);
  return any([
    () => G.toggleEntry(S, any(S.drops)?.id), () => G.toggleEntry(S, any(S.drops)?.id), () => G.camp(S, any(S.drops)?.id, any([1, 2, 3])), () => G.buy(S, any(S.drops)?.id),
    () => G.closeDrops(S), () => G.openNext(S), () => G.openNext(S), () => G.pay(S, any(S.mail?.draws ?? [])?.id), () => G.lapse(S, any(S.mail?.draws ?? [])?.id), () => G.dump(S, cap), () => G.borrow(S),
    () => G.takeFound(S, any(S.mail?.deals ?? [])?.id), () => G.finishMail(S), () => G.sell(S, cap), () => G.buyListing(S, any(market.listings ?? [])?.id), () => G.acceptTrade(S),
    () => G.orderPost(S, any(market.posts ?? [])?.id), () => G.postSale(S, thing, any(['quick', 'fair', 'high', 'free'])), () => G.postSearch(S, any(S.makers)), () => G.buyChat(S, any(market.chat ?? [])?.id),
    () => G.haggle(S, any(market.chat ?? [])?.id), () => G.offerCap(S, thing), () => G.swapCap(S, any(market.offers?.list ?? [])?.id),
    () => G.buyUsedSet(S, any(market.keysets ?? [])?.id), () => G.buyGear(S, any(Object.values(market.gear ?? {}).flat())?.id), () => G.sellSet(S, any(S.keysets ?? [])?.uid), () => G.sellGear(S, any(S.owned ?? [])?.id),
    () => G.buyLayout(S, any(SIZES)), () => G.useLayout(S, any(SIZES)), () => G.buyCase(S, any(CASE_IDS)), () => G.buyCase(S, `case-${any(['reddit', 'discord'])}${S.week}`), () => G.takeOff(S, cap), () => G.place(S, cap, Math.floor(r() * 20)), () => G.arrange(S),
    () => (r() < 0.3 ? G.goToMeetup(S) : false), () => G.nextWeek(S),
  ])();
}

function check(S) {
  assert.ok(S.cash >= 0 && Number.isInteger(S.cash), `cash ${S.cash}`);
  assert.ok(S.hours >= 0 && S.hours <= G.RULES.hours, `hours ${S.hours}`);
  assert.ok(S.rep >= 0 && S.rep <= G.RULES.maxRep, `rep ${S.rep}`);
  const ids = S.caps.map((c) => c.uid), placed = S.board.filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, 'a cap is owned twice');
  assert.equal(new Set(placed).size, placed.length, 'a cap sits in two slots');
  assert.ok(placed.every((u) => ids.includes(u)), 'the board holds a cap you do not own');
  assert.equal(S.board.length, layoutCalled(S.layout).places);
  assert.ok(S.layouts.includes(S.layout));
  if (S.mm.post?.kind === 'sell') assert.ok(G.yours(S, S.mm.post.uid), 'a post for something that is gone');
  assert.ok(S.worn === null || S.keysets.some((k) => k.uid === S.worn), 'keycaps you do not own are on the keyboard');
  assert.equal(new Set(S.owned.map((g) => g.id)).size, S.owned.length, 'a keyboard, a mat or switches twice');
}

test('random play with every new button keeps the season valid, and a reloaded save plays on the same', () => {
  let sold = 0, moved = 0, swapped = 0;
  for (let seed = 1; seed <= 90; seed++) {
    const S = G.newSeason(seed), r = rng(seed);
    let twin = seed <= 10 && copy(S);
    const t = twin && rng(seed);
    S.cash += seed % 3 ? 0 : 900;
    if (twin) twin.cash = S.cash;
    for (let i = 0; i < 900 && S.phase !== 'over'; i++) {
      press(S, r);
      check(S);
      if (twin) { press(twin, t); twin = copy(twin); }
    }
    if (twin) assert.deepEqual(copy(S), twin);
    sold += S.mm.trades;
    moved += S.layout !== STARTER.id;
    swapped += !!S.case;
  }
  assert.ok(sold > 50 && moved > 10 && swapped > 10, `barely used: ${sold} trades, ${moved} keyboards, ${swapped} cases`);
});

test('a season saved before any of this carries on, wherever it was', () => {
  for (const phase of ['drops', 'mail', 'market', 'meetup']) {
    const S = G.newSeason(12);
    if (phase !== 'drops') G.closeDrops(S);
    if (['market', 'meetup'].includes(phase)) G.finishMail(S);
    if (phase === 'meetup') G.goToMeetup(S);
    const old = copy(S), before = G.scoreBoard(S).flex;
    old.board = Array.from({ length: LAYOUTS[FIRST].places }, (_, i) => S.board[i] ?? null);   // everybody had Deskworks' own 75% then
    old.owned = [];
    for (const k of ['layout', 'layouts', 'case', 'mm']) delete old[k];
    if (old.mail) for (const k of ['deals', 'box']) delete old.mail[k];
    if (old.market) for (const k of ['posts', 'chat', 'offers', 'cases']) delete old.market[k];
    G.upgrade(old);
    assert.equal(old.phase, phase);
    assert.ok(Math.abs(G.scoreBoard(old).flex - before) < 12, 'the same caps on a keyboard with other keys');
    assert.deepEqual([old.layout, old.board.length, old.case], [FIRST, LAYOUTS[FIRST].places, null]);
    if (phase === 'market') assert.ok(old.market.posts.length && old.market.chat.length && old.market.cases.shop.length);
    const r = rng(3);
    for (let i = 0; i < 300 && old.phase !== 'over'; i++) { press(old, r); check(old); }
  }
});

test('a save from when you had lives, whatever they were called, goes on without them', () => {
  for (const name of ['lives', 'clout']) {
    const S = G.newSeason(12), old = { ...copy(S), [name]: 1 };
    assert.deepEqual(G.upgrade(old), S);
  }
});

test('trading never changes the raffles a season deals', () => {
  const plain = atMarket(21), busy = atMarket(21);
  G.orderPost(busy, busy.market.posts[0].id);
  G.haggle(busy, busy.market.chat[1].id);
  G.postSearch(busy, busy.makers[0]);
  assert.equal(busy.rng, plain.rng);
  for (const S of [plain, busy]) { G.goToMeetup(S); G.nextWeek(S); }
  assert.deepEqual(busy.drops.map((d) => [d.kind, d.cap?.sculpt, d.cap?.name]), plain.drops.map((d) => [d.kind, d.cap?.sculpt, d.cap?.name]));
});

test('nor do offers in the chat and answered posts, all season long', () => {
  const play = (seed, trade) => {
    const S = G.newSeason(seed), dealt = [];
    for (let week = 1; week <= G.RULES.weeks; week++) {
      dealt.push(S.drops.map((d) => [d.kind, d.cap?.sculpt, d.cap?.name]));
      G.closeDrops(S);
      for (const letter of [...S.mail.keysets ?? [], ...S.mail.deals]) letter.open = true;
      assert.ok(G.finishMail(S));
      S.hours = G.RULES.hours;
      if (trade) { assert.ok(S.news?.id === 'blackout' || G.offerCap(S, S.caps[0].uid)); G.postSearch(S, S.makers[week % S.makers.length]); }
      G.goToMeetup(S);
      G.nextWeek(S);
    }
    return dealt;
  };
  for (let seed = 1; seed <= 12; seed++) assert.deepEqual(play(seed, true), play(seed, false), `seed ${seed}`);
});

test('what you buy on r/mechmarket comes next Mail Day, or your money does', () => {
  let shipped = 0, ghosted = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const S = atMarket(seed), l = S.market.posts[0], owned = S.caps.length;
    if (l.price > S.cash) continue;
    assert.ok(G.orderPost(S, l.id) && !G.orderPost(S, l.id));
    assert.deepEqual([S.cash, S.caps.length], [2000 - l.price, owned]);
    toMail(S);
    const [letter] = S.mail.deals, paid = S.cash - G.RULES.payday - (S.result?.passed ? G.RULES.prize : 0);
    if (letter.kind === 'shipped') { shipped++; assert.ok(G.capById(S, l.cap.uid)); assert.equal(S.mm.trades, 1); } else {
      ghosted++;
      assert.ok(M.isNew(l), 'somebody with a history did not ship');
      assert.equal(letter.refund, l.price);
      assert.ok(!G.capById(S, l.cap.uid) && paid >= 2000);
    }
  }
  assert.ok(shipped > 120 && ghosted > 0, `${shipped} shipped, ${ghosted} did not`);
});

test('a cap you post stays on your board until somebody pays for it', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const S = atMarket(seed), cap = S.caps[0], hours = S.hours, flex = G.scoreBoard(S).flex;
    assert.ok(G.postSale(S, cap.uid, 'fair'));
    assert.ok(!G.postSale(S, cap.uid, 'quick') && !G.postSearch(S, S.makers[0]), 'two posts in a week');
    assert.deepEqual([S.hours, G.scoreBoard(S).flex], [hours - M.MM.post, flex]);
    const { take } = S.mm.post;
    toMail(S);
    const [letter] = S.mail.deals;
    seen.add(letter.kind);
    assert.equal(!G.capById(S, cap.uid), letter.kind === 'sold');
    if (letter.kind === 'sold') assert.equal(letter.take, take);
    assert.equal(S.mm.post, null);
  }
  assert.deepEqual([...seen].sort(), ['sold', 'unsold']);
});

test('selling a posted cap some other way takes the post down', () => {
  const S = atMarket(4), cap = S.caps[0];
  G.postSale(S, cap.uid, 'high');
  G.sell(S, cap.uid);
  assert.equal(S.mm.post, null);
  toMail(S);
  assert.deepEqual(S.mail.deals, []);
});

test('a keyset, a keyboard, a mat and switches sell by post like a cap does, and stay in use until then', () => {
  for (const [name, { id, used }] of Object.entries(THINGS)) {
    const seen = new Set();
    for (let seed = 1; seed <= 24; seed++) {
      const S = furnish(atMarket(seed)), it = id(S), flex = G.scoreBoard(S).flex, { caps } = S;
      assert.equal(used(S), it);
      assert.ok(G.postSale(S, it, 'fair'), name);
      assert.deepEqual([used(S), G.scoreBoard(S).flex], [it, flex], `${name}: nothing changes tonight`);
      const { take, price } = S.mm.post, now = S.cash;
      assert.ok(price > G.yours(S, it).value && take < price);
      toMail(S);
      const [letter] = S.mail.deals;
      seen.add(letter.kind);
      assert.ok(letter.cap === null && (letter.set?.uid ?? letter.gear.id) === it, 'the letter says what it was');
      assert.equal(!G.yours(S, it), letter.kind === 'sold');
      if (letter.kind === 'sold') { assert.ok(letter.take === take && !letter.flipped && S.cash >= now + take); assert.notEqual(used(S), it); } else assert.equal(used(S), it);
      assert.deepEqual([S.mm.post, S.caps.length >= caps.length], [null, true]);
      check(S);
    }
    assert.deepEqual([...seen].sort(), ['sold', 'unsold'], name);
  }
});

test('whatever else becomes of it, its post comes down', () => {
  const S = () => furnish(atMarket(4)), ways = [[THINGS.keyset, (T, it) => G.sellSet(T, it)], [THINGS.keyboard, (T, it) => G.sellGear(T, it)], [THINGS.mat, (T, it) => G.sellGear(T, it)], [THINGS.switches, (T, it) => G.offerCap(T, it) && (T.cash = 9999) && G.swapCap(T, T.market.offers.list[0].id)]];
  for (const [{ id }, sell] of ways) {
    const T = S(), it = id(T);
    assert.ok(G.postSale(T, it, 'high') && sell(T, it));
    assert.equal(T.mm.post, null);
    toMail(T);
    assert.deepEqual(T.mail.deals, []);
  }
});

test('asking for more sells less often, and a history of trades helps', () => {
  const S = atMarket(2), cap = { ...S.caps[0], hype: '' }, odds = (ask) => M.askOdds(S, cap, ask);
  assert.ok(odds('quick') > odds('fair') && odds('fair') > odds('high'));
  assert.ok(M.askTake(cap, 'quick') < M.askTake(cap, 'high'));
  const before = odds('fair');
  S.mm.trades = 3;
  assert.ok(odds('fair') > before);
  S.mm.trades = 500;
  assert.ok(odds('quick') <= 0.95);
});

test('a post that is priced to sell pays more than Swapmeet, whatever your Rep', () => {
  for (let value = 20; value <= 1000; value++) for (let rep = 0; rep <= G.RULES.maxRep; rep++) {
    const cap = { value }, now = G.salePrice({ rep }, cap), post = M.askTake(cap, 'quick');
    // On cheap caps whole dollars can hide the difference.
    assert.ok((value > 50 ? post > now : post >= now) && post < M.askTake(cap, 'fair'), `$${value} cap at Rep ${rep}: ${now} now, ${post} posted`);
  }
});

test('asking for a sculpt finds that sculpt, and the offer is only good that day', () => {
  let found = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const S = atMarket(seed), want = S.caps[0].sculpt;
    assert.ok(G.postSearch(S, want));
    toMail(S);
    const [letter] = S.mail.deals;
    if (letter.kind !== 'found') { assert.equal(letter.kind, 'nothing'); continue; }
    found++;
    assert.equal(letter.cap.sculpt, want);
    if (found % 2) {
      assert.ok(G.takeFound(S, letter.id) && !G.takeFound(S, letter.id));
      assert.ok(!G.capById(S, letter.cap.uid), 'it was there at once');
      G.finishMail(S); toMail(S);
      assert.ok(G.capById(S, letter.cap.uid));
    } else {
      G.finishMail(S);
      assert.ok(!G.takeFound(S, letter.id));
    }
  }
  assert.ok(found > 15, `only ${found} of 40 found anything`);
});

test('haggling happens once, and either lowers the price or loses the cap', () => {
  let yes = 0, no = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const S = atMarket(seed), l = S.market.chat[0], { price } = l;
    S.cash = 9999;
    assert.ok(G.haggle(S, l.id));
    if (l.gone) { no++; assert.ok(!G.buyChat(S, l.id)); } else { yes++; assert.ok(l.price < price && !G.haggle(S, l.id) && G.buyChat(S, l.id)); }
  }
  assert.ok(yes > 10 && no > 10, `${yes} agreed, ${no} did not`);
});

test('a swap in the chat goes by post both ways, and cash evens it out', () => {
  const S = atMarket(9), cap = S.caps[0], slot = S.board.indexOf(cap.uid), hours = S.hours;
  assert.ok(G.offerCap(S, cap.uid));
  assert.equal(S.hours, hours - M.MM.offer);
  assert.ok(!G.offerCap(S, S.caps[1].uid), 'slow mode: one offer a week');
  assert.ok(S.market.offers.list.every((o) => o.cap.edition === cap.edition), 'like for like');
  const { list } = S.market.offers, pick = list[0], cash = S.cash;
  assert.equal(list.length, 3);
  for (const o of list) assert.equal(Math.sign(o.extra) === -1, o.extra < 0 && o.cap.value < cap.value);
  assert.ok(G.swapCap(S, pick.id) && !G.swapCap(S, list[1].id), 'one cap, two swaps');
  assert.deepEqual([S.board[slot], S.cash], [null, cash - pick.extra]);
  assert.ok(!G.capById(S, cap.uid) && !G.capById(S, pick.cap.uid), 'yours leaves today, and theirs is not there yet');
  assert.deepEqual(S.incoming.map((p) => [p.cap.uid, p.week, p.from]), [[pick.cap.uid, S.week + 1, 'swap']]);
  const next = nextMailOf(S), full = copy(S);
  assert.deepEqual([next.board[slot], next.mail.from[pick.cap.uid], next.incoming.length], [pick.cap.uid, 'swap', 0], 'it goes where the old one was');
  full.board[slot] = full.board.find((uid) => uid); full.board[full.board.findIndex((uid, i) => uid && i !== slot)] = null;
  assert.ok(nextMailOf(full).board.includes(pick.cap.uid), 'that place is taken, so it goes to another');
});

test('for a keyset, a keyboard, a mat or switches you hear of others that are worth about as much', () => {
  for (const [name, { id, is, used }] of Object.entries(THINGS)) {
    const other = new Set();
    for (let seed = 1; seed <= 24; seed++) {
      const S = furnish(atMarket(seed)), it = id(S), mine = G.yours(S, it), before = JSON.stringify([S.seen, S.rng]);
      assert.ok(G.offerCap(S, it), name);
      const { list } = S.market.offers, worth = (o) => (o.cap ?? o.set ?? o.gear).value;
      assert.equal(JSON.stringify([S.seen, S.rng]), before, 'the season goes on as it would have');
      assert.equal(list.length, 3);
      assert.ok(is(list[0]) && is(list[1]), `${name}: two of the same kind`);
      assert.equal(new Set(list.map((o) => o.set?.id ?? o.gear?.id ?? o.cap.uid)).size, 3, 'three different ones');
      for (const o of list) { assert.ok([o.cap, o.set, o.gear].filter(Boolean).length === 1); assert.ok(o.extra >= 0 || worth(o) < mine.value, `${name}: ${worth(o)} for ${mine.value} and $${o.extra}`); }
      other.add(list[2].cap ? 'cap' : is(list[2]) ? 'same' : 'another');
      // Take one: yours goes today, with everything that was on it finding another place, and theirs comes next Mail Day.
      const o = list[seed % 3], cash = (S.cash = 5000), left = G.without(S, it), hopes = G.trySwap(S, it, o);
      assert.ok(Number.isInteger(hopes));
      assert.ok(G.swapCap(S, o.id) && !G.swapCap(S, list[(seed + 1) % 3].id));
      assert.ok(S.cash === cash - o.extra && !G.yours(S, it) && used(S) !== it);
      G.arrange(S);
      assert.equal(G.scoreBoard(S).flex, left + DESK.trade, `${name}, seed ${seed}: it said ${left} would be left, and a trade that went well adds a little`);
      check(S);
      toMail(S);
      assert.ok(o.cap ? G.capById(S, o.cap.uid) : o.set ? S.keysets.some((k) => k.id === o.set.id && k.shine === o.set.shine) : S.owned.some((g) => g.id === o.gear.id), `${name}, seed ${seed}: it did not come`);
      if (o.gear && isBoard(o.gear.id)) assert.ok(S.layouts.includes(o.gear.id));
      check(S);
    }
    // For a mat it is a cap about once in 30 times, because most caps are worth far more.
    for (let seed = 25; seed <= 300 && other.size < 2; seed++) {
      const S = furnish(atMarket(seed));
      G.offerCap(S, id(S));
      const third = S.market.offers.list[2];
      other.add(third.cap ? 'cap' : is(third) ? 'same' : 'another');
    }
    assert.ok(other.size > 1, `${name}: the third is always the same kind of thing`);
  }
});

test('you can\'t swap for something that you have bought since they answered', () => {
  let bought = 0, had = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const S = furnish(atMarket(seed, 3));
    for (const { id } of Object.values(THINGS)) {
      const T = copy(S), give = id(T);
      T.cash = 9000;
      if (!G.offerCap(T, give)) continue;
      for (const it of T.market.offers.list.filter((l) => l.gear)) {
        const same = Object.values(T.market.gear).flat().find((l) => l.item === it.gear.id && !l.sold);
        assert.ok(!G.haveOffered(T, it.id));
        if (!same) continue;
        assert.ok(G.buyGear(T, same.id));
        const was = copy(T);
        assert.ok(G.haveOffered(T, it.id) && !G.swapCap(T, it.id));
        assert.deepEqual(copy(T), was, 'nothing has changed hands');
        bought++;
      }
      // The others still swap, and nothing gets lost in the post.
      const free = T.market.offers.list.find((l) => !G.haveOffered(T, l.id));
      if (free && G.swapCap(T, free.id)) { assert.equal(new Set(T.gear.map((g) => g.id)).size, T.gear.length); had++; }
    }
  }
  assert.ok(bought > 5 && had > 20, `${bought} bought elsewhere, ${had} swapped`);
});

test('a season with something posted or offered before this carries on', () => {
  const S = atMarket(9), cap = S.caps[0];
  assert.ok(G.postSale(S, S.caps[1].uid, 'fair') && G.offerCap(S, cap.uid));
  // It was all caps then, kept the same way.
  assert.ok(S.market.offers.give === cap.uid && S.market.offers.list.every((o) => o.cap && !('set' in o) && !('gear' in o)));
  const old = G.upgrade(copy(S));
  assert.ok(G.swapCap(old, old.market.offers.list[0].id));
  toMail(old);
  assert.ok(['sold', 'unsold'].includes(old.mail.deals[0].kind) && old.mail.deals[0].cap);
});

test('a trade offer goes by post too, and leaves tonight\'s board without the cap you gave', () => {
  let done = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const S = atMarket(seed, 3), t = S.market.trade;
    if (!t) continue;
    const { give, cap } = t, left = G.without(S, give), rep = S.rep;
    assert.ok(G.acceptTrade(S) && !G.acceptTrade(S), 'once');
    assert.ok(S.rep >= rep && !G.capById(S, give) && !G.capById(S, cap.uid));
    G.arrange(S);
    assert.equal(G.scoreBoard(S).flex, left, `seed ${seed}: it said ${left} would be left`);
    assert.ok(G.capById(nextMailOf(S), cap.uid), `seed ${seed}: it did not come`);
    done++;
  }
  assert.ok(done > 5, `${done} trades`);
});

test('when Reddit goes dark, only the Discord is open', () => {
  for (let seed = 1; seed < 400; seed++) {
    const S = G.newSeason(seed);
    while (S.phase !== 'over' && S.week < G.RULES.weeks && S.news?.id !== 'blackout') { G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); }
    if (S.news?.id !== 'blackout') continue;
    G.closeDrops(S); G.finishMail(S);
    assert.deepEqual([S.market.listings.length, S.market.posts.length, S.market.chat.length], [0, 0, 3]);
    assert.ok(!G.canPost(S) && !G.postSearch(S, S.makers[0]));
    return;
  }
  assert.fail('no blackout in 400 seasons');
});

test('there is as much on offer in the last week as in any other, and it is all there for the convention', () => {
  const S = atMarket(7, G.RULES.weeks), { listings, keysets, posts, chat } = S.market;
  for (const [what, list] of Object.entries({ listings, keysets, posts, chat })) assert.ok(list.length || S.news?.id === 'blackout', `no ${what}`);
  S.cash = 9000;
  const [l] = listings;
  assert.ok(G.buyListing(S, l.id) && G.buyLayout(S, '65') && G.buyCase(S, 'evil') && G.canPost(S));
  const got = () => G.capById(S, l.cap.uid) && S.layouts.includes('65') && S.case === 'evil';
  assert.ok(got(), 'the same day');
  G.goToMeetup(S);
  assert.ok(got() && G.canAdjust(S), 'and at the meetup');
  G.nextWeek(S);
  assert.equal(S.phase, 'over');
  G.nextSeason(S);
  G.closeDrops(S);
  assert.ok(got() && S.caps.filter((c) => c.uid === l.cap.uid).length === 1, 'and it only comes once');
});

test('every layout has a place for each slot, both on the keyboard and beside the page', () => {
  assert.deepEqual([...SIZES].sort(), Object.keys(LAYOUTS).sort());
  for (const id of SIZES) {
    const l = LAYOUTS[id], all = Array.from({ length: l.places }, (_, i) => i), sorted = (a) => a.sort((x, y) => x - y);
    assert.deepEqual(sorted(l.keys.filter((k) => k.slot !== undefined).map((k) => k.slot)), all, id);
    assert.deepEqual(sorted(l.close.flat().filter((x) => typeof x === 'number')), all.slice(0, l.small), id);
    assert.ok(l.close.every((row) => row.length === l.close[0].length), id);
    assert.equal(l.zones.find((z) => z.id === 'esc').slots.length, 1);
    for (const a of l.keys) for (const b of l.keys) if (a !== b && a.y === b.y) assert.ok(a.x + a.w <= b.x + 1e-9 || b.x + b.w <= a.x + 1e-9, `keys overlap on ${id}`);
  }
});

test('changing keyboards keeps every cap, and going back costs nothing', () => {
  const S = atMarket(15);
  for (let i = 0; i < 14; i++) { const l = S.market.listings[0]; S.caps.push({ ...l.cap, uid: 900 + i, week: 1 }); }
  G.arrange(S);
  const sizes = SIZES.filter((x) => x !== FIRST), before = S.cash;
  for (const id of sizes) assert.ok(G.buyLayout(S, id) && !G.buyLayout(S, id) && !G.useLayout(S, id), 'it is not here yet');
  assert.equal(S.cash, before - sizes.reduce((a, id) => a + LAYOUTS[id].price, 0));
  assert.deepEqual([S.layout, S.layouts], [STARTER.id, [STARTER.id]]);
  toMail(S);
  assert.deepEqual([S.mail.gear, S.gear, S.layout], [sizes, [], STARTER.id]);
  const owned = S.caps.length;
  for (const id of sizes) {
    assert.ok(G.useLayout(S, id) && !G.useLayout(S, id));
    assert.deepEqual([S.layout, S.caps.length], [id, owned]);
    const { small } = LAYOUTS[id], free = S.board.slice(0, small).includes(null), spare = G.shelf(S).some((c) => sizeOfCap(c).u === 1);
    assert.ok(!free || !spare, 'an empty place with caps to spare');
    check(S);
  }
  const { cash } = S;
  assert.ok(G.useLayout(S, STARTER.id) && !G.useLayout(S, STARTER.id) && !G.useLayout(S, FIRST) && !G.useLayout(S, 'split'));
  assert.equal(S.cash, cash);
});

test('caps stay in their zone when both keyboards have it', () => {
  const S = atMarket(15), cap = S.caps[0];
  S.layout = FIRST; S.layouts = [FIRST];
  S.board = Array(LAYOUTS[FIRST].places).fill(null);
  S.board[5] = cap.uid;                                                                   // the left arrow
  S.layouts.push('65');
  G.useLayout(S, '65');
  const zone = LAYOUTS[65].zones.find((z) => z.id === 'arrows');
  assert.equal(S.board.indexOf(cap.uid), zone.slots[1]);
});

test('arranging never lowers a score, on any keyboard, with or without a case', () => {
  const r = rng(8);
  for (let n = 0; n < 60; n++) {
    const S = atMarket(100 + n);
    for (let i = 0; i < n % 24; i++) { const { cap } = S.market.chat[i % 3]; S.caps.push({ ...cap, uid: 900 + i, week: 1, sculpt: S.makers[Math.floor(r() * 3)], presence: 5 + Math.floor(r() * 60) }); }
    S.layouts = [...SIZES];
    G.useLayout(S, SIZES[n % SIZES.length]);
    S.case = [null, ...Object.keys(CASES)][n % (Object.keys(CASES).length + 1)];
    const before = G.scoreBoard(S).flex;
    G.arrange(S);
    assert.ok(G.scoreBoard(S).flex >= before);
    check(S);
  }
});

test('a case shows off your best spare caps and keeps them from getting scuffed', () => {
  const S = atMarket(3);
  S.caps = Array.from({ length: 20 }, (_, i) => ({ ...S.caps[0], uid: 900 + i, presence: 10 + i, value: 100, raffle: false }));
  S.board = Array.from({ length: layoutOf(S).places }, (_, i) => (i < 12 ? S.caps[i].uid : null));
  const bare = G.scoreBoard(S).flex;
  // At its best, the board has the twelve strongest of them, and the other eight are on keys outside the zones. The case takes four of those.
  const more = (17 + 16 + 15 + 14) * (CASES.whiskey.share - G.RULES.elsewhere);
  assert.ok(more > 1 && Math.abs(G.tryCase(S, 'whiskey') - more) <= 1);
  assert.ok(G.buyCase(S, 'evil') && !G.buyCase(S, 'evil') && !G.buyCase(S, 'bliss'), 'you wait for one case at a time');
  assert.deepEqual([S.case, G.scoreBoard(S).flex], [null, bare], 'it is not here yet');
  Object.assign(S, { case: 'whiskey', gear: [] });
  assert.equal(G.scoreBoard(S).flex, bare + G.scoreBoard(S).kept.flex);
  assert.deepEqual([G.inCase(S).length, G.loose(S).length], [4, 4]);
  G.goToMeetup(S); G.nextWeek(S);
  assert.deepEqual(S.caps.slice(12).map((c) => c.value), [96, 96, 96, 96, 100, 100, 100, 100]);
  assert.ok(S.caps.slice(0, 12).every((c) => c.value === 100));
});

test('Deskworks takes your old case back when the new one comes', () => {
  const S = atMarket(3);
  assert.ok(G.buyCase(S, 'evil'));
  toMail(S);
  assert.deepEqual([S.case, S.mail.box], ['evil', { id: 'evil', back: 0 }]);
  G.finishMail(S);
  S.cash = 2000;
  assert.ok(!G.buyCase(S, 'evil') && G.buyCase(S, 'bliss'));
  assert.deepEqual([S.cash, S.case], [2000 - CASES.bliss.price, 'evil'], 'you keep the old one until the new one comes');
  const back = Math.round(CASES.evil.price * CASE_RULES.back);
  assert.equal(caseBack(S), back);
  toMail(S);
  assert.deepEqual([S.case, S.mail.box], ['bliss', { id: 'bliss', back }]);
});

test('a season that had one of the made-up cases keeps it', () => {
  const S = atMarket(3), left = G.scoreBoard(S).flex;
  S.case = 'walnut';
  G.upgrade(S);
  assert.ok(S.case === 'walnut' && G.scoreBoard(S).flex >= left && !CASE_IDS.includes('walnut') && !G.buyCase(S, 'walnut'));
});

test('Deskworks always has the cases that are still made, and the rest turn up used', () => {
  const seen = new Set(), rare = new Set(CASE_IDS.filter((id) => !CASES[id].stock));
  for (let seed = 1; seed <= 60; seed++) for (let week = 1; week < 8; week++) {
    const S = { seed, week, case: CASE_IDS[seed % CASE_IDS.length], gear: [] }, { shop, reddit, discord } = openCases(S, {});
    assert.deepEqual(shop.map((l) => [l.item, l.price]), STOCK.map((id) => [id, CASES[id].price]));
    for (const l of [...reddit, ...discord]) { assert.ok(CASES[l.item] && !CASES[l.item].old && l.item !== S.case && l.price >= 5 && Number.isInteger(l.price)); seen.add(l.item); }
    assert.ok(!reddit[0] || reddit[0].item !== discord[0]?.item);
    const quiet = openCases(S, { dark: true });
    assert.deepEqual([quiet.reddit, quiet.discord], [[], discord], 'a blackout only closes the subreddit');
  }
  for (const id of rare) assert.ok(seen.has(id), id);
  assert.ok(STOCK.length && rare.size);
});

test('no case at Deskworks is beaten by a cheaper one that holds as many and shows them as well', () => {
  for (const id of STOCK) for (const other of STOCK) {
    const [a, b] = [CASES[id], CASES[other]];
    assert.ok(id === other || b.price > a.price || b.places < a.places || b.share < a.share, `nobody would buy the ${a.name} beside the ${b.name}`);
  }
});

test('every case has as many squares as places, and says who made it and how it sold', () => {
  const names = new Set();
  for (const [id, c] of Object.entries(CASES)) {
    const seats = seatsOf(c), squares = rowsOf(c) * c.look.cols;
    assert.equal(seats.length, c.places, id);
    assert.ok(seats.every((i) => i < squares && !c.look.gap?.includes(i)) && squares - c.places - (c.look.gap?.length ?? 0) < c.look.cols, id);
    assert.ok(c.share > 0 && c.share < 1 && (c.old || (c.used > 0 && c.used < 1.5)), id);
    assert.ok(/\.$/.test(c.about) && (c.old || (c.demand && !/\.$/.test(c.demand))), `${id}: the page puts its price after how it sold`);
    names.add(c.name);
  }
  assert.equal(names.size, Object.keys(CASES).length);
  assert.ok(['hayt1', 'hayt2', 'hayt25'].every((id) => CASES[id] && !CASES[id].stock), 'nobody makes these any more');
});

test('a used case comes by post, unless a new seller never ships', () => {
  let came = 0, lost = 0;
  for (let seed = 1; seed < 400 && !(came && lost); seed++) {
    const S = atMarket(seed), [l] = S.market.cases.reddit;
    if (!l || l.trades >= M.MM.newcomer) continue;
    const { trades } = S.mm;
    assert.ok(G.buyCase(S, l.id) && !G.buyCase(S, l.id));
    assert.equal(S.cash, 2000 - l.price);
    toMail(S);
    if (S.mail.box.refund) { lost++; assert.deepEqual([S.mail.box.refund, S.case, S.mm.trades], [l.price, null, trades]); } else { came++; assert.deepEqual([S.case, S.mm.trades], [l.item, trades + 1]); }
    assert.equal(G.caseComing(S), undefined);
  }
  assert.ok(came && lost);
});

test('you can haggle for a case in the Discord, once', () => {
  let yes = 0, no = 0;
  for (let seed = 1; seed < 80; seed++) {
    const S = atMarket(seed), [l] = S.market.cases.discord;
    if (!l) continue;
    const { price } = l;
    assert.ok(G.haggle(S, l.id) && !G.haggle(S, l.id));
    if (l.gone) { no++; assert.ok(!G.buyCase(S, l.id)); } else { yes++; assert.ok(l.price < price && G.buyCase(S, l.id)); }
  }
  assert.ok(yes && no);
});

test('taking a cap off your board puts it with your spares', () => {
  const S = atMarket(3), uid = S.board.find(Boolean), slot = S.board.indexOf(uid);
  assert.ok(G.takeOff(S, uid));
  assert.deepEqual([S.board[slot], G.shelf(S).some((c) => c.uid === uid)], [null, true]);
  assert.ok(!G.takeOff(S, uid) && !G.takeOff(S, 123456));
});
