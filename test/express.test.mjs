// In the week of the convention everything that comes by post is there before the doors open, and the game says why.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as M from '../src/season/mechmarket.js';
import { HINT, SHOW, WHY, arrived, comes, dueIn, hear, isSure, paid } from '../src/season/express.js';
import { cheapPrice } from '../src/season/setmarket.js';
import { isBoard } from '../src/gear/deskgear.js';

const { weeks } = G.RULES;

/** A season at the start of a week, with money to spend. */
function atDrops(seed, week) {
  const S = G.newSeason(seed);
  while (S.week < week) { G.closeDrops(S); G.finishMail(S); G.goToMeetup(S); G.nextWeek(S); }
  S.cash = 9000;
  return S;
}
function atMarket(seed, week) { const S = atDrops(seed, week); G.closeDrops(S); assert.ok(G.finishMail(S)); return S; }
/** What you are still waiting for. */
const waiting = (S) => S.incoming.length + S.gear.length + S.orders.length + S.mm.parcels.length;

test('whatever you order in any week, nothing is still in the post when the convention begins', () => {
  assert.equal(SHOW, weeks);
  for (let seed = 1; seed <= 8; seed++) {
    const S = G.newSeason(seed), caps = [], sets = [];
    let ordered = 0;
    while (S.phase !== 'over') {
      S.cash = 9000;
      for (const d of S.drops) if (['group', 'box'].includes(d.kind) && G.buy(S, d.id)) { ordered++; if (d.cap) caps.push(d.cap.uid); }
      for (const o of S.shop) if (G.joinRun(S, o.id, 'steady') || G.buySet(S, o.id)) ordered++;
      G.closeDrops(S);
      for (const n of S.mail.keysets) if (n.kind === 'running') sets.push(n.set);
      if (S.week === weeks) assert.equal(waiting(S), 0, `seed ${seed}: still in the post after the last Mail Day`);
      G.finishMail(S);
      for (const l of S.market.listings) if (G.buyListing(S, l.id)) { caps.push(l.cap.uid); ordered++; }
      for (const l of S.market.chat) if (G.buyChat(S, l.id)) { caps.push(l.cap.uid); ordered++; }
      for (const l of S.market.keysets) if (G.buyUsedSet(S, l.id)) { sets.push(l.set); ordered++; }
      if (S.week === weeks) assert.equal(waiting(S), 0, `seed ${seed}: still in the post at the convention`);
      else for (const list of [S.incoming, S.gear, S.mm.parcels]) for (const p of list) assert.ok(p.week > S.week && p.week <= weeks, `due in week ${p.week}`);
      G.goToMeetup(S);
      G.nextWeek(S);
    }
    assert.ok(ordered > 30, `${ordered} things ordered`);
    for (const uid of caps) assert.ok(G.capById(S, uid), `seed ${seed}: cap ${uid} never came`);
    for (const id of sets) assert.ok(S.keysets.some((k) => k.id === id), `seed ${seed}: ${id} never came`);
  }
});

test('at that week\'s market everything you buy is yours at once, wherever you get it', () => {
  for (const seed of [3, 7, 12]) {
    const S = atMarket(seed, weeks), { listings, posts, chat, keysets, gear, cases } = S.market;
    assert.ok(listings.length && posts.length && chat.length && keysets.length);
    for (const l of listings) assert.ok(G.buyListing(S, l.id) && G.capById(S, l.cap.uid));
    for (const l of posts) assert.ok(G.orderPost(S, l.id) && G.capById(S, l.cap.uid), 'a post');
    for (const l of chat) assert.ok(G.buyChat(S, l.id) && G.capById(S, l.cap.uid));
    for (const l of keysets) assert.ok(G.buyUsedSet(S, l.id) && S.keysets.some((k) => k.id === l.set));
    for (const l of Object.values(gear).flat()) if (G.buyGear(S, l.id)) assert.ok(S.owned.some((g) => g.id === l.item) && (!isBoard(l.item) || S.layouts.includes(l.item)), l.item);
    assert.ok(G.buyLayout(S, '65') && G.useLayout(S, '65'), 'and you can use it tonight');
    const box = cases.shop.find((l) => l.item !== S.case);
    assert.ok(G.buyCase(S, box.item) && S.case === box.item);
    assert.equal(waiting(S), 0);
  }
});

test('a cap you swap for that week goes where yours was, in time for tonight', () => {
  let swaps = 0;
  for (let seed = 1; seed <= 20 && swaps < 4; seed++) {
    const S = atMarket(seed, weeks), t = S.market.trade, seat = t ? S.board.indexOf(t.give) : -1;
    if (seat < 0 || !G.acceptTrade(S)) continue;
    assert.ok(!G.capById(S, t.give) && G.capById(S, t.cap.uid));
    assert.ok(S.board.includes(t.cap.uid), 'it is on the board');
    swaps++;
  }
  assert.ok(swaps > 0);
});

test('nobody lets you down before the convention, and until then it is as it was', () => {
  let lost = 0, shut = 0, came = 0;
  for (let seed = 1; seed <= 30; seed++) {
    for (const week of [3, weeks - 1]) {
      const S = atMarket(seed, week), post = S.market.posts[0];
      if (!post) continue;
      post.trades = 0;
      assert.ok(M.isNew(post) && G.orderPost(S, post.id));
      assert.equal(isSure(S), week === weeks - 1);
      G.goToMeetup(S); G.nextWeek(S); S.news = null; G.closeDrops(S);
      const there = !!G.capById(S, post.cap.uid);
      if (week === 3) lost += !there; else { assert.ok(there, `seed ${seed}: never shipped`); came++; }
    }
    const S = atDrops(seed, weeks), o = S.shop.find((x) => x.kind === 'run');
    if (!o || S.shut || !G.joinRun(S, o.id, 'cheap')) continue;
    assert.equal(o.due, weeks);
    const { cash } = S;
    G.closeDrops(S);
    const kinds = S.mail.keysets.filter((n) => n.set === o.set).map((n) => n.kind);
    if (S.keysets.some((k) => k.id === o.set)) assert.deepEqual(kinds, ['arrived']);
    else { assert.deepEqual(kinds, ['cancelled']); assert.equal(S.cash, cash + cheapPrice(o)); }
    shut += !!S.shut;
  }
  assert.ok(lost > 0, 'in week 3 some still never ship');
  assert.ok(came > 15 && shut === 0);
});

test('a season saved with things due after the convention gets them before it', () => {
  const [cap] = G.newSeason(1).caps, late = (S) => {
    S.incoming.push({ cap: { ...cap, uid: 901 }, week: 9, from: 'swapmeet' });
    S.gear.push({ id: '65', week: 9 });
    S.orders.push({ id: 902, set: 'olivia', shop: 'steady', price: 100, odds: 1, due: 10, slips: 0, made: true });
    S.mm.parcels.push({ cap: { ...cap, uid: 903 }, price: 20, trades: 0, week: 9 });
    return S;
  };
  const got = (S) => !!G.capById(S, 901) && !!G.capById(S, 903) && S.layouts.includes('65') && S.keysets.some((k) => k.id === 'olivia');
  const before = late(atDrops(4, 5));
  G.upgrade(before);
  assert.ok(!got(before) && [before.incoming, before.gear, before.mm.parcels].every((all) => all.every((p) => p.week <= weeks)) && before.orders[0].due === weeks);
  const during = late(atMarket(4, weeks));
  G.upgrade(during);
  assert.ok(got(during) && waiting(during) === 0);
  assert.deepEqual(G.upgrade(structuredClone(during)), during, 'and only once');
  const evening = atMarket(4, weeks);
  G.goToMeetup(evening);
  late(evening);
  G.upgrade(evening);
  assert.ok(got(evening) && waiting(evening) === 0, 'as long as you haven\'t shown your board');
});

test('the game says why, and only when it is so', () => {
  const [last, other] = [{ week: weeks }, { week: 3 }];
  assert.match(WHY.why, /convention|big show/);
  assert.match(`${WHY.why} ${HINT.join(' ')}`, /express/);
  assert.match(paid(last, 'It'), /yours already/);
  assert.match(paid(other, 'It'), /comes next Mail Day/);
  assert.match(paid(other, 'It', true), /should come/);
  assert.match(paid({ week: weeks - 1 }, 'It', true), /comes next Mail Day/);
  assert.notEqual(comes(last), comes(other));
  assert.equal(arrived(other, 'It came'), 'It came.');
  assert.match(arrived(last, 'It came'), /in time for the convention/);
  assert.equal(dueIn(5, 'week 5'), 'week 5');
  assert.match(dueIn(weeks, 'week 8'), /week 8, in time/);
  assert.match(hear(last), /next season/);
});
