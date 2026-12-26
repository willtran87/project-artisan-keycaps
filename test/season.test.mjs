// Random play must never break the rules, whatever order buttons are pressed in.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { layoutOf } from '../src/gear/boards/boards.js';
import { STARTER } from '../src/gear/deskgear.js';
import { sizeOfCap } from '../src/caps/caps.js';
import { goesOn, placesFor } from '../src/caps/sizes.js';
import { SCULPTS } from '../src/caps/sculpts.js';

const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

/** Press one random button. Most presses are invalid, which is the point. */
function press(S, r) {
  const any = (list) => list[Math.floor(r() * list.length)];
  const drop = any(S.drops)?.id, cap = any(S.caps)?.uid, draw = any(S.mail?.draws ?? [])?.id;
  return any([
    () => G.toggleEntry(S, drop), () => G.toggleEntry(S, drop), () => G.camp(S, drop, any([1, 2, 3, 9])), () => G.buy(S, drop),
    () => G.closeDrops(S), () => G.openNext(S), () => G.pay(S, draw), () => G.lapse(S, draw), () => G.dump(S, cap), () => G.borrow(S),
    () => G.finishMail(S), () => G.sell(S, cap), () => G.buyListing(S, any(S.market?.listings ?? [])?.id), () => G.acceptTrade(S),
    () => G.place(S, cap, Math.floor(r() * 12)), () => G.arrange(S), () => G.goToMeetup(S), () => G.nextWeek(S),
    () => G.drawPrize(S), () => G.nextSeason(S),
  ])();
}

function check(S) {
  assert.ok(S.cash >= 0, `cash ${S.cash}`);
  assert.ok(S.hours >= 0 && S.hours <= G.RULES.hours, `hours ${S.hours}`);
  assert.ok(S.rep >= 0 && S.rep <= G.RULES.maxRep, `rep ${S.rep}`);
  assert.ok(S.week >= 1 && S.week <= G.RULES.weeks, `week ${S.week}`);
  const ids = S.caps.map((c) => c.uid), placed = S.board.filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, 'a cap is owned twice');
  assert.equal(new Set(placed).size, placed.length, 'a cap sits in two slots');
  assert.ok(placed.every((u) => ids.includes(u)), 'the board holds a cap you do not own');
  const { places, seats } = layoutOf(S);
  assert.equal(S.board.length, places);
  S.board.forEach((uid, i) => { const cap = uid && G.capById(S, uid); if (cap) assert.ok(goesOn(sizeOfCap(cap), seats[i]), `${cap.name} is on a key of ${seats[i].w}u`); });
}

test('random play keeps the game valid, one season after another, and it never ends', () => {
  let later = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const S = G.newSeason(seed), r = rng(seed);
    for (let i = 0; i < 1200; i++) { press(S, r); check(S); }
    later += S.season > 1;
  }
  assert.ok(later > 90, `only ${later} of 120 games came to a second season`);
});

test('a season reloaded from its save plays out identically', () => {
  for (let seed = 1; seed <= 20; seed++) {
    let a = G.newSeason(seed), b = G.newSeason(seed);
    const ra = rng(seed), rb = rng(seed);
    for (let i = 0; i < 300; i++) { press(a, ra); press(b, rb); b = JSON.parse(JSON.stringify(b)); }
    assert.deepEqual(JSON.parse(JSON.stringify(a)), b);
  }
});

test('exposure covers every outcome and matches the actual draws', () => {
  const S = G.newSeason(5);
  S.drops.filter((d) => d.kind === 'raffle').forEach((d) => G.toggleEntry(S, d.id));
  const e = G.exposure(S);
  assert.ok(Math.abs(e.nothing + e.covered + e.short - 1) < 1e-9);
  let short = 0;
  const n = 4000;
  for (let i = 0; i < n; i++) {
    const T = structuredClone(S);
    T.rng = i * 7919;
    G.closeDrops(T);
    while (G.openNext(T));
    short += T.mail.short;
  }
  assert.ok(Math.abs(short / n - e.short) < 0.03, `shown ${e.short}, drawn ${short / n}`);
});

test('results open in any order, and the order changes nothing', () => {
  const S = G.newSeason(5);
  S.drops.filter((d) => d.kind === 'raffle').forEach((d) => G.toggleEntry(S, d.id));
  G.closeDrops(S);
  const T = structuredClone(S), ids = S.mail.draws.map((d) => d.id), open = (X) => X.mail.draws.filter((d) => d.open).map((d) => d.id);
  assert.ok(ids.length > 2);
  assert.ok(G.openNext(S, ids[2]));
  assert.deepEqual(open(S), [ids[2]]);
  assert.ok(G.openNext(S, ids[2]));       // already open, so it is the next one instead
  assert.deepEqual(open(S), [ids[0], ids[2]]);
  while (G.openNext(S));
  while (G.openNext(T));
  assert.deepEqual(S, T);
});

test('walking away from an invoice costs the maker and Rep, and the season goes on', () => {
  for (let seed = 1; seed < 200; seed++) {
    const S = G.newSeason(seed);
    S.drops.filter((d) => d.kind === 'raffle').forEach((d) => G.toggleEntry(S, d.id));
    G.closeDrops(S);
    while (G.openNext(S));
    const inv = G.invoices(S)[0];
    if (!inv) continue;
    assert.ok(G.lapse(S, inv.id));
    assert.deepEqual([S.banned, S.rep, S.phase], [[inv.cap.sculpt], G.RULES.rep - 2, 'mail']);
    for (const d of G.invoices(S)) G.lapse(S, d.id);
    assert.ok(G.finishMail(S) && G.goToMeetup(S) && G.nextWeek(S));
    assert.deepEqual([S.week, S.phase], [2, 'drops']);
    return;
  }
  assert.fail('no invoice in 200 seasons');
});

test('everything you pay for in a season has come, or been refunded, in time for the convention', () => {
  let late = 0, customs = 0;
  for (let seed = 1; seed <= 100; seed++) {
    const S = G.newSeason(seed);
    while (S.phase !== 'over') {
      S.cash = 6000;
      customs += S.week === 5 && S.news?.id === 'customs';
      for (const d of S.drops) { G.buy(S, d.id); G.camp(S, d.id, 3); }
      for (const o of S.shop) G.joinRun(S, o.id) || G.buySet(S, o.id);
      G.closeDrops(S);
      for (const n of S.mail.keysets) late += n.kind === 'late';
      G.finishMail(S);
      for (const p of S.market.posts) G.orderPost(S, p.id);
      for (const l of S.market.listings) G.buyListing(S, l.id);
      for (const l of S.market.chat) G.buyChat(S, l.id);
      for (const l of S.market.keysets) G.buyUsedSet(S, l.id);
      for (const id of ['40', 'evil', 'bliss']) G.buyLayout(S, id) || G.buyCase(S, id);
      G.postSearch(S, S.makers[0]);
      G.goToMeetup(S);
      G.nextWeek(S);
    }
    assert.deepEqual([S.incoming, S.orders, S.gear, S.mm.parcels], [[], [], [], []], `seed ${seed}: still in the post at the convention`);
    G.nextSeason(S);
    while (S.phase !== 'over') { G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); }
    assert.deepEqual([S.incoming, S.orders, S.gear, S.mm.parcels, S.mm.post], [[], [], [], [], null], `seed ${seed}`);
    assert.deepEqual([S.layouts, ['evil', 'bliss'].includes(S.case)], [[STARTER.id, '40'], true], `seed ${seed}`);
  }
  assert.ok(late > 30 && customs > 1, `${late} late, ${customs} with customs in week 5`);
});

test('nothing you buy is yours on the spot: it comes with the next mail', () => {
  const all = (S) => [S.caps.map((c) => c.uid), S.keysets.map((k) => k.id), S.layouts, S.case];
  const drop = (kind) => (S) => { const d = S.drops.find((x) => x.kind === kind); return d && (kind === 'flash' ? G.camp(S, d.id, 3) && d.done === 'won' : G.buy(S, d.id)) && [S.incoming.at(-1).cap.uid]; };
  const from = (list, buy) => (S) => { const l = S.market[list][0]; return l && buy(S, l.id) && [l.cap?.uid ?? l.set]; };
  const ways = {
    // Bought in Drops, it comes later the same week. After that, it takes until next week.
    flash: ['drops', drop('flash')], box: ['drops', drop('box')],
    stock: ['drops', (S) => { const o = S.shop.find((x) => x.kind === 'stock'); return o && G.buySet(S, o.id) && [o.set]; }],
    found: ['mail', (S) => { const n = S.mail.deals.find((x) => x.kind === 'found'); return n && G.takeFound(S, n.id) && [n.cap.uid]; }],
    swapmeet: ['market', from('listings', G.buyListing)], discord: ['market', from('chat', G.buyChat)], used: ['market', from('keysets', G.buyUsedSet)],
    keyboard: ['market', (S) => G.buyLayout(S, '65') && ['65']], case: ['market', (S) => G.buyCase(S, 'evil') && ['evil']],
  };
  for (const [way, [phase, buy]] of Object.entries(ways)) {
    let bought = 0;
    for (let seed = 1; seed <= 25; seed++) {
      let S = G.newSeason(seed);
      const on = () => { S.cash = 3000; if (S.phase === 'drops') G.closeDrops(S); else if (S.phase === 'mail') { G.finishMail(S); G.postSearch(S, S.caps[0].sculpt); } else if (S.phase === 'market') G.goToMeetup(S); else G.nextWeek(S); };
      while (S.week < 2 || S.phase !== phase) on();
      S.cash = 3000; S.hours = 8;
      const { week } = S, before = JSON.stringify(all(S)), things = buy(S);
      if (!things) continue;
      bought++;
      assert.ok(S.cash < 3000, `${way}: it was free`);
      assert.equal(JSON.stringify(all(S)), before, `${way}, seed ${seed}: it was there at once`);
      S = JSON.parse(JSON.stringify(S));                 // the post still knows about it after closing the game
      do on(); while (S.phase !== 'mail');
      assert.equal(S.week, week + (phase === 'drops' ? 0 : 1), way);
      for (const x of things) assert.ok(all(S).flat().includes(x), `${way}, seed ${seed}: it did not come`);
    }
    assert.ok(bought > 5, `${way}: bought ${bought}`);
  }
});

/** Enter every raffle, open every result and pay for every win. */
function winAll(S) {
  S.cash = 9000; S.hours = 99;
  for (const d of S.drops) G.toggleEntry(S, d.id);
  G.closeDrops(S);
  while (G.openNext(S));
  return G.invoices(S).map((d) => { assert.ok(G.pay(S, d.id)); return d.cap.uid; });
}

test('a raffle win comes with next week\'s mail, and in the last week straight away', () => {
  let waited = 0, handed = 0;
  for (let seed = 1; seed <= 40; seed++) {
    let S = G.newSeason(seed), coming = [];
    while (S.phase !== 'over') {
      const won = winAll(S), own = (uid) => S.caps.some((c) => c.uid === uid), last = S.week === G.RULES.weeks;
      for (const uid of coming) assert.ok(own(uid) && S.mail.parcels.some((c) => c.uid === uid && c.raffle), `seed ${seed}, week ${S.week}: a win from last week did not come`);
      for (const uid of won) assert.equal(own(uid), last, `seed ${seed}, week ${S.week}: a win ${last ? 'missed the convention' : 'came at once'}`);
      for (const uid of won) assert.equal(S.incoming.filter((p) => p.cap.uid === uid).length, last ? 0 : 1);
      if (last) handed += won.length; else waited += won.length;
      coming = won;
      G.finishMail(S); G.goToMeetup(S);
      G.nextWeek(S);
      S = JSON.parse(JSON.stringify(S));                 // a win in the post survives closing the game
    }
    assert.deepEqual(S.incoming, []);
  }
  assert.ok(waited > 300 && handed > 40, `${waited} waited for, ${handed} handed over`);
});

test('a cap you won has more Presence than the same cap bought, and sells for no more', () => {
  let seen = 0;
  for (let seed = 1; seed <= 50; seed++) {
    const S = G.newSeason(seed), asked = new Map(S.drops.filter((d) => d.kind === 'raffle').map((d) => [d.cap.uid, d.cap])), won = winAll(S);
    G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); G.closeDrops(S);
    for (const uid of won) {
      const cap = S.caps.find((c) => c.uid === uid), plain = asked.get(uid);
      if (!plain) continue;
      assert.equal(G.presenceOf(cap), Math.round(plain.presence * (1 + G.RULES.won)));
      assert.equal(G.presenceOf(cap), G.presenceOf(G.asWon(plain)), 'the raffle page promised something else');
      assert.deepEqual([G.salePrice(S, cap), G.presenceOf(plain)], [G.salePrice(S, plain), plain.presence]);
      seen++;
    }
    // Caps you got any other way are worth what they are.
    for (const cap of S.caps.filter((c) => !won.includes(c.uid))) assert.equal(G.presenceOf(cap), cap.presence);
    const zone = (caps) => G.scoreZone(caps, 4).flex, one = S.caps.find((c) => won.includes(c.uid));
    if (one) assert.ok(zone([one]) > zone([{ ...one, raffle: false }]));
  }
  assert.ok(seen > 40, `only ${seen} wins`);
});

test('the weeks you have to keep a raffle win count from the week you won it', () => {
  for (let seed = 1; seed < 50; seed++) {
    const S = G.newSeason(seed), [uid] = winAll(S);
    if (!uid) continue;
    const flips = [];
    for (let week = 2; week <= 5; week++) {
      G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); G.closeDrops(S);
      const cap = S.caps.find((c) => c.uid === uid);
      assert.deepEqual([cap.raffle, cap.week], [true, 1]);
      flips.push(G.isFlip(S, cap));
    }
    assert.deepEqual(flips, [true, true, false, false]);
    return;
  }
  assert.fail('nothing won in 50 seasons');
});

test('what was due after the convention comes in time for it, and nothing else comes sooner', () => {
  const S = G.newSeason(1), [cap] = S.caps, more = (uid) => ({ ...cap, uid });
  S.incoming = [{ cap: more(901), week: 10 }, { cap: more(902), week: 6 }];
  delete S.gear;                                         // keyboards and cases did not come by post either
  assert.deepEqual(G.upgrade(S).incoming.map((p) => p.week), [8, 6]);
  assert.deepEqual(S.gear, []);
  const came = {}, on = () => { G.closeDrops(S); for (const uid of [901, 902, 903]) if (!came[uid] && G.capById(S, uid)) came[uid] = [S.season, S.week]; G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); };
  while (S.phase !== 'over') on();
  assert.deepEqual(came, { 901: [1, 8], 902: [1, 6] });
  // A season saved after the convention can still have something in the post. That comes as many weeks later as it said.
  assert.equal(G.weekName(10), 'week 2 of next season');
  S.incoming = [{ cap: more(903), week: 10 }];
  G.nextSeason(S);
  on(); on();
  assert.deepEqual(came[903], [2, 2]);
});

test('there is a loan in every week, and one before the convention is repaid from the first payday after it', () => {
  for (const week of [1, G.RULES.weeks - 1, G.RULES.weeks]) {
    const S = G.newSeason(2);
    S.week = week;
    G.closeDrops(S);
    const { cash } = S;
    assert.deepEqual([G.canBorrow(S), G.borrow(S), S.cash - cash, S.debt], [true, true, G.RULES.loan, G.RULES.loanDue]);
    assert.ok(!G.borrow(S), 'only once a week');
    G.finishMail(S); G.goToMeetup(S); G.nextWeek(S);
    if (S.phase === 'over') { assert.equal(S.debt, G.RULES.loanDue); S.door.prizes = []; const before = S.cash; G.nextSeason(S); assert.equal(S.cash, before + G.RULES.payday - G.RULES.loanDue); }
    assert.deepEqual([S.debt, S.repaid], [0, G.RULES.loanDue]);
  }
});

test('week 1 can be passed with the caps you start with, once they are arranged', () => {
  // Nothing you buy or win in week 1 is on your board that night, except what you order at the drops.
  for (let seed = 1; seed <= 150; seed++) {
    const S = G.newSeason(seed * 7919), dealt = G.scoreBoard(S).flex;
    G.arrange(S);
    assert.ok(G.scoreBoard(S).flex >= G.target(S), `season ${seed}: ${G.scoreBoard(S).flex} of ${G.target(S)}`);
    assert.ok(dealt < G.target(S), `season ${seed}: passes without arranging anything`);
  }
});

test('the convention ends a season and nothing else does, whether your board has enough Clout or not', () => {
  const end = (week, presence) => {
    const S = G.newSeason(4);
    Object.assign(S, { week, phase: 'market', market: { listings: [], trade: null } });
    S.caps[0].presence = presence;                       // enough on one cap for any meetup, or next to nothing
    S.caps[1].presence = 1;
    G.arrange(S); G.goToMeetup(S);
    const { passed } = S.result, cash = S.cash;
    G.nextWeek(S);
    return [passed, S.phase, S.finished, cash];
  };
  const last = G.RULES.weeks, [enough, short] = [end(last, 5000), end(last, 1)];
  assert.deepEqual([enough.slice(0, 3), short.slice(0, 3)], [[true, 'over', true], [false, 'over', false]]);
  assert.equal(enough[3] - short[3], G.RULES.prize * 4, 'the door prize of the convention is a bigger one');
  assert.deepEqual(end(last - 1, 1).slice(0, 2), [false, 'drops']);
});

test('a swap offer is for something worth about as much', () => {
  let offers = 0, near = 0, gained = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const S = G.newSeason(seed);
    while (S.phase !== 'over') {
      const open = S.drops.filter((d) => d.kind === 'raffle').slice(0, 3);
      for (const d of open) G.toggleEntry(S, d.id);
      G.closeDrops(S);
      while (G.openNext(S));
      for (const d of G.invoices(S)) { S.cash = Math.max(S.cash, d.price); G.pay(S, d.id); }
      G.finishMail(S);
      const { trade } = S.market;
      if (trade) {
        const mine = G.capById(S, trade.give), gain = trade.cap.value / mine.value;
        assert.equal(trade.cap.edition, mine.edition);
        assert.ok(!S.caps.some((c) => c.uid === trade.cap.uid));
        offers++;
        if (gain > 0.6 && gain < 1.6) near++;
        gained += Math.log(gain);
      }
      G.goToMeetup(S); G.nextWeek(S);
    }
  }
  assert.ok(offers > 300, `only ${offers} offers`);
  assert.ok(near / offers > 0.6, `only ${near} of ${offers} were about as good`);
  assert.ok(Math.exp(gained / offers) < 1.25, `a typical swap is worth ${Math.exp(gained / offers)} times what you give`);
});

test('what a cap says it adds is what it adds', () => {
  let told = 0, exact = 0, swaps = 0, posted = 0;
  const layout = (S) => layoutOf(S), counts = (S, i) => i < layout(S).small + layout(S).wide;      // a cap goes on a key outside the zones only if you put it there
  for (let seed = 1; seed <= 30; seed++) {
    const S = G.newSeason(seed);
    /** Get it for real, and tidy up. */
    const after = (cap) => { const T = structuredClone(S), free = placesFor(sizeOfCap(cap), layout(S)).find((i) => !T.board[i] && counts(S, i)); T.caps.push(cap); if (free !== undefined) T.board[free] = cap.uid; G.arrange(T); return G.scoreBoard(T).flex; };
    while (S.phase !== 'over') {
      winAll(S); G.finishMail(S);
      G.arrange(S);
      const coming = S.incoming.filter((p) => p.week <= S.week + 1).length, before = JSON.stringify(S);
      for (const { cap } of S.market.listings) {
        const adds = G.tryCap(S, cap);
        if (!coming) assert.equal(adds, after(cap) - G.scoreBoard(S).flex, `seed ${seed}, week ${S.week}: that is not what it adds`);
        assert.ok(adds >= 0, `seed ${seed}, week ${S.week}: a cap more takes ${adds}`);
        const boxed = { ...S, incoming: [...S.incoming, { cap: { ...cap, uid: 9998 }, week: S.week + 1, from: 'box' }] };
        assert.equal(G.tryCap(boxed, cap), adds, 'the figure gives away what is in a blind box');
        told++; posted += coming > 0; exact += !coming;
      }
      const { trade } = S.market;
      if (trade) {
        const same = { ...G.capById(S, trade.give), uid: 9999 };
        assert.ok(G.tryCap(S, same, trade.give) >= 0, 'a swap for the same cap costs something');
        G.tryCap(S, trade.cap, trade.give);
        swaps++;
      }
      assert.equal(JSON.stringify(S), before, 'asking changed the season');
      G.goToMeetup(S); G.nextWeek(S);
    }
  }
  assert.ok(told > 300 && exact > 50 && swaps > 50 && posted > 100, `${told} caps, ${exact} checked, ${swaps} swaps, ${posted} with more in the post`);
});

test('what a cap says it adds counts what you ordered on r/mechmarket', () => {
  let told = 0, moved = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const S = G.newSeason(seed * 7919);
    winAll(S); G.finishMail(S); G.arrange(S);
    const [a, b] = S.market.posts ?? [];
    if (!a || !b) continue;
    const ordered = structuredClone(S), bought = structuredClone(S);
    ordered.cash = 1e4;
    assert.ok(G.orderPost(ordered, a.id));
    bought.incoming.push({ cap: a.cap, week: S.week + 1, from: 'swapmeet' });      // the same cap, on its way from somewhere else
    assert.equal(G.tryCap(ordered, b.cap), G.tryCap(bought, b.cap), `seed ${seed}: it matters where the other cap was bought`);
    assert.ok(G.onTheWay(ordered).some((p) => p.cap.uid === a.cap.uid));
    told++; moved += G.tryCap(ordered, b.cap) !== G.tryCap(S, b.cap);
  }
  assert.ok(told > 40 && moved > 20, `${told} orders, ${moved} change what the next cap adds`);
});

test('sets score as the concept doc describes', () => {
  const cap = (sculpt, colour, edition = 25) => ({ sculpt, colour, edition });
  const four = (...c) => { const z = G.scoreZone(c, 4); return [z.set, z.mult]; };
  assert.deepEqual(four(cap('a', 'Red'), cap('a', 'Blue')), ['Pair', 1.5]);
  assert.deepEqual(four(cap('a', 'Red'), cap('a', 'Blue'), cap('a', 'Gold')), ['Trio', 2]);
  assert.deepEqual(four(cap('a', 'Red'), cap('b', 'Red'), cap('c', 'Red')), ['', 1]);
  assert.deepEqual(four(cap('a', 'Red'), cap('b', 'Red'), cap('c', 'Red'), cap('d', 'Red')), ['Colour match', 2]);
  assert.deepEqual(four(cap('a', 'Red'), cap('a', 'Blue'), cap('a', 'Gold'), cap('a', 'Red')), ['Rainbow', 3]);
  assert.deepEqual(four(cap('a', 'Red'), cap('a', 'Red'), cap('a', 'Red'), cap('a', 'Red')), ['Full set', 5]);
});

test('the loan can always be repaid from payday', () => assert.ok(G.RULES.loanDue <= G.RULES.payday));

test('flipping a raffle win costs Rep, and a second flip gets you banned', () => {
  const S = G.newSeason(3), sculpt = S.makers[0], own = S.caps[0];
  const win = (uid, week) => ({ ...own, uid, sculpt, week, raffle: true, value: 100 });
  S.week = 5; S.phase = 'market'; S.market = { listings: [], trade: null };
  S.caps.push(win(901, 5), win(902, 4), win(903, 1));
  const rep = S.rep, old = S.caps.find((c) => c.uid === 903), first = S.caps.find((c) => c.uid === 901), second = S.caps.find((c) => c.uid === 902);
  assert.ok(!G.isFlip(S, old) && G.isFlip(S, first) && !G.flipBans(S, first));
  G.sell(S, 903);
  assert.equal(S.rep, rep);
  G.sell(S, 901);
  assert.equal(S.rep, rep - 1);
  assert.ok(G.flipBans(S, second) && !G.isBanned(S, { cap: own, ...{ cap: { sculpt } } }));
  G.sell(S, 902);
  assert.ok(G.isBanned(S, { cap: { sculpt } }));
});

test('every kind of news can happen, and none happens twice in a season', () => {
  const kinds = new Set();
  for (let seed = 1; seed <= 150; seed++) {
    const S = G.newSeason(seed);
    assert.equal(S.news, null);
    const seen = [];
    while (S.phase !== 'over' && S.week < G.RULES.weeks) {
      G.closeDrops(S); G.finishMail(S);
      if (S.news?.id === 'blackout') assert.ok(!S.market.listings.length && !S.market.trade);
      G.goToMeetup(S); G.nextWeek(S);
      if (S.news) { seen.push(S.news.id); kinds.add(S.news.id); assert.ok(S.news.title && S.news.text && S.news.real); }
    }
    assert.equal(new Set(seen).size, seen.length);
  }
  assert.equal(kinds.size, 10);
});

test('every maker has a raffle before anybody has a second, and no sculpt is there twice', () => {
  let several = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const S = G.newSeason(seed * 31), ranges = S.makers.map((id) => G.rangeOf(S, id)), all = new Set(ranges.flat());
    ranges.forEach((ids, i) => {
      assert.ok(ids[0] === S.makers[i] && ids.length <= G.RULES.designs && new Set(ids).size === ids.length);
      for (const id of ids) assert.ok(SCULPTS[id].maker === SCULPTS[ids[0]].maker && !G.onlyOdd(id), `${id} is not something they'd bring`);
      several += ids.length > 1;
    });
    for (let week = 1; week <= 4; week++) {
      const raffles = S.drops.filter((d) => d.kind === 'raffle'), theirs = S.drops.filter((d) => ['raffle', 'flash'].includes(d.kind)).map((d) => d.cap.sculpt), makers = raffles.map((d) => G.makerOf(d.cap));
      assert.ok(theirs.every((id) => all.has(id)), `seed ${seed}, week ${week}: somebody else's`);
      assert.equal(new Set(makers.slice(0, G.RULES.makers)).size, Math.min(G.RULES.makers, raffles.length), `seed ${seed}, week ${week}: ${makers}`);
      // A maker who only has the one brings it again, if it is their turn again.
      const again = theirs.filter((id, i) => theirs.indexOf(id) !== i);
      assert.ok(again.every((id) => ranges.find((ids) => ids.includes(id)).length < 3), `seed ${seed}, week ${week}: ${again} twice`);
      S.phase = 'meetup'; G.nextWeek(S);
    }
  }
  assert.ok(several > 200, `only ${several} of 240 makers bring more than one`);
});

test('who will not sell to you any more has nothing else for you either', () => {
  const S = G.newSeason(3), [lead, other] = G.rangeOf(S, S.makers[3]);
  assert.ok(other);
  S.banned.push(other);
  assert.ok(G.isBanned(S, { cap: { sculpt: lead } }) && G.isBanned(S, { cap: { sculpt: other } }));
});

test('Auto-arrange does at least as well with a new cap as putting it on a free key', () => {
  let tried = 0, others = 0;
  for (let seed = 31; seed <= 42; seed++) {
    const S = G.newSeason(seed);
    while (S.phase !== 'over') {
      winAll(S); G.finishMail(S); G.arrange(S);
      const { small, wide } = layoutOf(S);
      for (const { cap } of S.market.listings) {
        const at = placesFor(sizeOfCap(cap), layoutOf(S)).find((i) => !S.board[i]);
        if (at === undefined) continue;
        const T = structuredClone(S), U = structuredClone(S);
        for (const X of [T, U]) X.caps.push(cap);
        U.board[at] = cap.uid;
        G.arrange(T);
        assert.ok(G.scoreBoard(T).flex >= G.scoreBoard(U).flex, `seed ${seed}, week ${S.week}: ${cap.name} is better on key ${at}`);
        tried++; others += at >= small + wide;
      }
      G.goToMeetup(S); G.nextWeek(S);
    }
  }
  assert.ok(tried > 100 && others > 30, `${tried} caps, ${others} on a key outside the zones`);
});

// --- one season after another -----------------------------------------------------------------------

/** On to the end of a season, or to the next one, without doing much. */
const toTheEnd = (S) => { while (S.phase !== 'over') { G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); } return S; };

test('after the convention the next season begins, and you keep everything that you have', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const S = toTheEnd(G.newSeason(seed)), had = structuredClone(S);
    Object.assign(S, { banned: [S.makers[0]], known: ['tactile_tina'], met: { tactile_tina: { season: 1, week: 3, at: S.tour[2], times: 1 } } });
    assert.equal(G.nextWeek(S), false, 'there is no week 9');
    assert.ok(G.nextSeason(S) && !G.nextSeason(S));
    assert.deepEqual([S.season, S.week, S.phase, S.hours, S.banned, S.stats.passed, S.known, S.rep], [2, 1, 'drops', G.RULES.hours, [], 0, ['tactile_tina'], had.rep]);
    for (const c of had.caps) assert.ok(G.capById(S, c.uid), `seed ${seed}: ${c.name} is gone`);
    assert.ok(had.board.every((uid, slot) => !uid || S.board[slot] === uid), `seed ${seed}: the keyboard is not as you left it`);
    assert.deepEqual([S.layouts, S.case, S.keysets.length >= had.keysets.length], [had.layouts, had.case, true]);
    assert.ok(S.seed !== seed && S.tour.length === G.RULES.weeks && !S.makers.some((m) => had.makers.includes(m)), `seed ${seed}: the same makers again`);
    assert.ok(S.caps.every((c) => c.week <= S.week));
    check(S);
  }
});

test('the next season is settled by the seed, takes you to other places, and is as long as the first', () => {
  const S = toTheEnd(G.newSeason(11)), again = structuredClone(S), been = new Set(S.tour);
  G.nextSeason(S); G.nextSeason(again);
  assert.deepEqual(S, again);
  const fresh = S.tour.filter((id) => !been.has(id));
  assert.ok(fresh.length >= 4, `only ${fresh.length} new places`);
  let weeks = 0;
  for (let i = 0; i < 6; i++) { while (S.phase !== 'over') { weeks++; G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); } assert.equal(S.season, 2 + i); G.nextSeason(S); check(S); }
  assert.equal(weeks, 6 * G.RULES.weeks);
  assert.ok(JSON.stringify(S).length < 60000, `a save of ${JSON.stringify(S).length} characters after seven seasons`);
});

test('every season hopes for more Clout than the one before, and gets there step by step', () => {
  assert.deepEqual(G.targetsOf(1), G.RULES.targets);
  for (let season = 2; season <= 40; season++) {
    const now = G.targetsOf(season), before = G.targetsOf(season - 1);
    assert.equal(now.length, G.RULES.weeks);
    now.forEach((t, i) => { assert.ok(!i || t > now[i - 1], `season ${season}, week ${i + 1}`); assert.ok(t > before[i], `season ${season}, week ${i + 1} is no harder than a season ago`); });
    assert.ok(now[0] < before.at(-1), `season ${season} doesn't begin where the last one ended`);
    assert.ok(now.at(-1) / before.at(-1) < 1.45, `season ${season} is a jump`);
  }
  const S = toTheEnd(G.newSeason(3));
  assert.equal(G.nextTarget(S), G.targetsOf(2)[0]);
  G.nextSeason(S);
  assert.equal(G.target(S), G.targetsOf(2)[0]);
});

test('the story closes after the first convention, once', () => {
  const S = toTheEnd(G.newSeason(8));
  assert.equal(S.ending, true);
  G.closeStory(S);
  assert.deepEqual([S.ending, S.ended], [false, true]);
  G.upgrade(S);
  assert.equal(S.ending, false, 'and opening the save again does not bring it back');
  G.nextSeason(S);
  assert.equal(toTheEnd(S).ending, false);
  // Skipped by closing the game, it is still there the next time, but not a season later.
  const T = JSON.parse(JSON.stringify(toTheEnd(G.newSeason(8))));
  assert.equal(G.upgrade(T).ending, true);
});

test('a game that had come to its end, by running out of lives or with the convention, goes on', () => {
  const old = (S, lives) => { for (const k of ['season', 'met', 'been', 'ending', 'ended']) delete S[k]; return Object.assign(S, { lives }); };
  // The last life went on an invoice, in the middle of Mail Day.
  const mail = G.newSeason(21);
  mail.drops.filter((d) => d.kind === 'raffle').forEach((d) => G.toggleEntry(mail, d.id));
  G.closeDrops(mail);
  Object.assign(old(mail, 0), { phase: 'over', finished: false });
  G.upgrade(mail);
  assert.deepEqual([mail.phase, mail.season, mail.week, 'lives' in mail, 'finished' in mail], ['mail', 1, 1, false, false]);
  while (G.openNext(mail)); for (const d of G.invoices(mail)) G.lapse(mail, d.id);
  toTheEnd(mail); check(mail);
  // It went at a meetup.
  const meetup = G.newSeason(22);
  G.closeDrops(meetup); G.finishMail(meetup); G.goToMeetup(meetup);
  Object.assign(old(meetup, 0), { phase: 'over', finished: false });
  meetup.door.taken = true;
  G.upgrade(meetup);
  assert.deepEqual([meetup.phase, meetup.week], ['drops', 2]);
  toTheEnd(meetup); check(meetup);
  // The convention was the end of it, passed or not: the last night is still to come, and then another season.
  const done = old(toTheEnd(G.newSeason(23)), 2), cash = done.cash, caps = done.caps.length;
  G.upgrade(done);
  assert.deepEqual([done.phase, done.season, done.ending, done.door.taken], ['over', 1, true, true]);
  const once = JSON.stringify(done);
  assert.equal(JSON.stringify(G.upgrade(done)), once);
  G.closeStory(done);
  assert.ok(G.nextSeason(done));
  assert.deepEqual([done.season, done.week, done.caps.length >= caps, done.cash >= cash], [2, 1, true, true]);
  toTheEnd(done); check(done);
});

test('a board without enough Clout takes nothing away from you', () => {
  for (const week of [1, 8]) {
    const S = G.newSeason(31);
    G.openBag(S);
    Object.assign(S, { week, phase: 'market', caps: [], board: S.board.map(() => null) });
    const had = [S.cash, S.rep, S.hours, S.keyboards?.length, S.sets?.length];
    G.goToMeetup(S);
    assert.equal(S.result.passed, false);
    assert.deepEqual([S.cash, S.rep, S.hours, S.keyboards?.length, S.sets?.length], had);
    G.nextWeek(S);
    assert.equal(S.phase, week === 8 ? 'over' : 'drops');
    if (week === 8) { G.nextSeason(S); assert.deepEqual([S.season, S.phase], [2, 'drops']); }
  }
});
