// Keycap sets: the catalogue is sound, and buying one is fair, safe and never free money.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as G from '../src/season/season.js';
import * as K from '../src/season/setmarket.js';
import { KEYSETS, PROFILES, MATERIALS, LEGENDS, rowsOf, RUNNING, EXTRAS, SECONDHAND, SHELF } from '../src/gear/keysets/keysets.js';
import { contrast } from '../src/season/kits.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';
import { liftOf } from '../src/gear/keysets/setwords.js';
import { legendDots } from '../src/gear/keysets/setlegend.js';
import { coloursOf, deskKeys } from '../src/gear/keysets/setart.js';
import { unpack } from '../src/room/room-paint.js';
import { MORE as MORE1 } from '../src/gear/keysets/moresets.js';
import { MORE2 } from '../src/gear/keysets/moresets2.js';

const MORE = { ...MORE1, ...MORE2 };      // the ones that were added in batches

const all = Object.values(KEYSETS);
const any = (r, list) => list[Math.floor(r() * list.length)];
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

/** A season put straight into a phase, with money to spend. */
function at(phase, seed = 1) {
  const S = G.newSeason(seed);
  S.cash = 2000;
  if (phase !== 'drops') G.closeDrops(S);
  if (phase === 'market') G.finishMail(S);
  return S;
}

test('every set is complete, and its legends can be read', () => {
  assert.ok(all.length >= 40);
  for (const k of all) {
    assert.ok(k.name && k.maker && PROFILES[k.profile] && MATERIALS[k.material] && LEGENDS[k.legends], k.id);
    assert.ok(k.resale > 0 && (k.plain || k.buy > 0), k.id);
    for (const part of ['alpha', 'mod', 'accent']) {
      assert.ok(k[part].every((c) => /^#[0-9a-f]{6}$/.test(c)), `${k.id} ${part}`);
      if (k.legends !== 'blank') assert.ok(contrast(...k[part]) >= 2, `${k.id} ${part}: ${contrast(...k[part]).toFixed(1)}`);
    }
    for (const [key, pair] of Object.entries(k.keys ?? {})) {
      assert.ok(pair.every((c) => /^#[0-9a-f]{6}$/.test(c)) && (k.legends === 'blank' || contrast(...pair) >= 2), `${k.id} ${key}`);
    }
  }
  assert.ok(RUNNING.length > 15 && EXTRAS.length > 3 && SHELF.length > 2 && SECONDHAND.length > 40);
});

test('a key is the same colour on every keyboard, and on the desk in the room', () => {
  const file = readFileSync(new URL('../assets/room.bin', import.meta.url));
  const { mats } = unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  assert.ok(mats.filter((m) => m.includes(':')).length > 8);
  for (const k of all) {
    const desk = deskKeys(k, mats), seen = new Set(['mod:plate']);
    for (const [id, { keys }] of Object.entries(LAYOUTS)) for (const { kind, legend, w, right } of keys) {
      const name = legend || 'Space', m = [`${kind}:Right ${name}`, `${kind}:${name}`].slice(right ? 0 : 1).find((x) => mats.includes(x));
      if (!m) continue;
      assert.equal(coloursOf(k, kind, legend, w, right)[0], desk[m], `${k.id} ${m} on the ${id}`);
      seen.add(m);
    }
    assert.deepEqual(Object.keys(desk).filter((m) => !seen.has(m)), [], 'keys on the desk that no keyboard has');
  }
});

test('a colour given to one key is for a key that exists', () => {
  const legends = new Set(Object.values(LAYOUTS).flatMap((l) => l.keys.map((key) => key.legend === ':' ? ';' : key.legend)));
  for (const k of all) for (const key of Object.keys(k.keys ?? {})) assert.ok(key === 'Space' || legends.has(key.replace('Right ', '')), `${k.id} ${key}`);
  for (const k of all) assert.ok(!k.rest || k[k.rest], k.id);
});

test('no key beside the page is blank, and what it says fits on it', () => {
  for (const [id, { close, keys }] of Object.entries(LAYOUTS)) for (const row of close) for (const key of row) {
    if (key === null || key === '.' || typeof key === 'number') continue;
    assert.ok(key?.legend && keys.includes(key), `${id} has a key that isn't on the keyboard`);
    for (const k of all) {
      const print = k.print ?? k.profile, dots = legendDots(key.legend, { wide: 32, per: 32, x: 6, mid: 13, print, real: key.w });
      assert.ok(dots.length && dots.every(([x, y]) => x >= 4 && x < 28 && y >= 2 && y < 24), `${id} ${key.legend} ${print}`);
    }
  }
});

test('the set that comes with the keyboard adds nothing, and is always there', () => {
  const S = G.newSeason(1);
  assert.equal(G.scoreBoard(S).keyset.flex, 0);
  const { zones, flex } = G.scoreBoard(S);
  assert.equal(flex, zones.reduce((a, z) => a + z.flex, 0));
  assert.ok(G.wearSet(S, null) && !G.wearSet(S, 12345));
});

test('a set adds its own Clout, more for caps that go with it, and more for the zone it suits', () => {
  const S = G.newSeason(1);
  const cap = (uid, name, colour) => ({ uid, sculpt: S.caps[0].sculpt, name, colour, edition: 25, presence: 20, value: 10 });
  S.caps = [cap(901, 'Camping', 'Blue'), cap(902, 'Lagoon', 'Green'), cap(903, 'Lagoon Two', 'Purple')];
  S.board = [901, 902, 903, ...Array(5).fill(null), null, null, null, null];
  S.keysets = [{ uid: 990, id: 'camping', shine: 1, value: 200, sealed: true }];
  S.worn = 990;
  const { keyset } = G.scoreBoard(S);
  assert.deepEqual([keyset.base, keyset.match, keyset.lift], [K.baseFlex(KEYSETS.camping), 20 + 7, 0]);
  S.board = [null, null, null, null, null, null, null, null, 903, null, null, null];     // Cherry suits the F-row
  assert.equal(G.scoreBoard(S).keyset.lift, 4);
});

test('the best layout counts what the set adds', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const S = at('market', seed), r = rng(seed);
    for (let i = 0; i < 9; i++) { const l = any(r, S.market.listings); if (l && !l.sold) G.buyListing(S, l.id); if (S.market.listings.every((x) => x.sold)) { G.goToMeetup(S); G.nextWeek(S); G.closeDrops(S); G.finishMail(S); S.cash = 2000; if (S.phase !== 'market') break; } }
    S.keysets = [{ uid: 990, id: any(r, SECONDHAND), shine: 1, value: 100, sealed: true }];
    S.worn = 990;
    const before = G.scoreBoard(S).flex;
    G.arrange(S);
    assert.ok(G.scoreBoard(S).flex >= before);
  }
});

test('ABS goes shiny with use and PBT does not', () => {
  const S = at('market');
  const own = (uid, id) => ({ uid, id, shine: 1, value: 100, sealed: true });
  S.keysets = [own(1001, 'mizu'), own(1002, 'ferrous')];
  S.worn = 1001;
  for (let i = 0; i < 12; i++) K.useSet(S);
  assert.equal(S.keysets[0].shine, K.SET_RULES.dullest);
  S.worn = 1002;
  for (let i = 0; i < 12; i++) K.useSet(S);
  assert.deepEqual([S.keysets[1].shine, S.keysets[1].value], [1, 85]);
  assert.ok(S.keysets[0].value < S.keysets[1].value);
});

test('a group buy is refunded in full when too few people join', () => {
  let cancelled = 0, made = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const S = at('drops', seed), o = S.shop.find((x) => x.kind === 'run'), cash = S.cash;
    assert.ok(G.joinRun(S, o.id) && !G.joinRun(S, o.id) && S.cash === cash - o.price);
    G.closeDrops(S);
    const [note] = S.mail.keysets;
    if (note.kind === 'cancelled') { cancelled++; assert.deepEqual([S.cash, S.orders.length], [cash, 0]); } else { made++; assert.equal(S.orders.length, 1); }
  }
  assert.ok(cancelled > 20 && made > 300, `${cancelled} cancelled, ${made} made`);
});

test('a set you ordered arrives, or you are told why not', () => {
  const ends = { arrived: 0, cancelled: 0, shut: 0 };
  for (let seed = 1; seed <= 300; seed++) {
    const S = at('drops', seed), o = S.shop.find((x) => x.kind === 'run');
    G.joinRun(S, o.id, 'cheap');
    let end;
    while (!end && S.phase !== 'over') {
      G.closeDrops(S);
      end = S.mail.keysets.find((n) => ends[n.kind] !== undefined);
      if (end) break;
      G.finishMail(S); G.goToMeetup(S); G.nextWeek(S);
    }
    assert.ok(end, `seed ${seed}: the order vanished`);
    ends[end.kind]++;
    assert.equal(S.keysets.some((k) => k.id === o.set), end.kind === 'arrived');
    if (end.kind === 'arrived') assert.equal(K.facts(K.wornSet(S)).id, S.keysets[0].id, 'the first set goes straight on');   // it may be one from a raffle
    if (end.kind === 'shut') {
      G.finishMail(S); G.goToMeetup(S); G.nextWeek(S);
      const next = S.shop?.find((x) => x.kind === 'run');
      if (next) { S.cash = 2000; assert.ok(!G.joinRun(S, next.id, 'cheap'), 'a closed shop takes no orders'); }
    }
  }
  assert.ok(ends.arrived > 190 && ends.shut > 10 && ends.cancelled > 10, JSON.stringify(ends));
});

test('no shop sells you a set that you own, or have on the way', () => {
  const ways = { run: ['drops', (S, id) => G.joinRun(S, id)], cheap: ['drops', (S, id) => G.joinRun(S, id, 'cheap')], stock: ['drops', (S, id) => G.buySet(S, id)], used: ['market', (S, id) => G.buyUsedSet(S, id)] };
  for (const [way, [phase, buy]] of Object.entries(ways)) {
    let tried = 0;
    for (let seed = 1; seed <= 12; seed++) {
      const S = at(phase, seed), l = (phase === 'market' ? S.market.keysets : S.shop.filter((o) => (o.kind === 'stock') === (way === 'stock')))[0];
      if (!l) continue;
      tried++;
      S.cash = 5000;
      // One of yours, one that somebody has sent you, and a group buy that has not been made yet.
      const refuses = (what) => { const { cash } = S, orders = S.orders.length; assert.ok(!buy(S, l.id), `${way}: ${what}`); assert.deepEqual([S.cash, S.orders.length, S.keysets.length <= 1], [cash, orders, true]); };
      S.keysets = [{ uid: S.nextId++, id: l.set, value: 90, shine: 1, sealed: false }];
      refuses('you own it');
      S.keysets = [];
      for (const made of [true, false]) { S.orders = [{ id: S.nextId++, set: l.set, due: 9, made, slips: 0 }]; refuses('it is on the way'); }
      S.orders = [];
      assert.ok(buy(S, l.id), `${way}: once it is gone you can buy it again`);
      assert.ok(!buy(S, l.id) && S.orders.length === 1);
    }
    assert.ok(tried > 5, `${way}: ${tried}`);
  }
});

test('buying sets to sell them on does not make money', () => {
  const buyers = {
    stock: (S) => S.shop.filter((o) => o.kind === 'stock').map((o) => (G.buySet(S, o.id), o.price)),
    used: (S) => S.market.keysets.map((l) => (G.buyUsedSet(S, l.id), l.price)),
  };
  for (const [way, buyAll] of Object.entries(buyers)) {
    let spent = 0, back = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const S = at(way === 'stock' ? 'drops' : 'market', seed);
      S.rep = 10;
      for (const p of buyAll(S)) spent += p;
      assert.equal(S.keysets.length, 0, 'a set was there at once');
      const bought = S.orders.map((o) => o.set);
      if (S.phase === 'market') { S.keysets = []; G.goToMeetup(S); S.door.prizes = []; G.nextWeek(S); }      // without the raffle, so that only what was bought is sold
      G.closeDrops(S); G.finishMail(S);
      assert.deepEqual([S.keysets.map((k) => k.id).sort(), S.orders], [bought.sort(), []]);
      const cash = S.cash;
      for (const own of [...S.keysets]) G.sellSet(S, own.uid);
      back += S.cash - cash;
      assert.deepEqual([S.keysets.length, S.worn], [0, null]);
    }
    assert.ok(back < spent, `${way}: spent ${spent}, got back ${back}`);
  }
  for (const shop of ['steady', 'cheap']) {
    // Joining every group buy and selling whatever turns up may break even, but must not be a living.
    let spent = 0, back = 0;
    for (let seed = 1; seed <= 90; seed++) {
      const S = at('drops', seed);
      S.rep = 10;
      while (S.phase !== 'over') {
        S.cash = 2000;
        for (const o of S.shop) if (o.kind === 'run' && G.joinRun(S, o.id, shop)) spent += S.orders.at(-1).price;
        G.closeDrops(S);
        back += S.mail.keysets.reduce((a, n) => a + (n.refund ?? 0), 0);
        G.finishMail(S);
        const cash = S.cash;
        for (const own of [...S.keysets]) G.sellSet(S, own.uid);
        back += S.cash - cash;
        G.goToMeetup(S); G.nextWeek(S);
      }
      spent -= S.orders.reduce((a, o) => a + o.price, 0);     // still on its way when the season ended
    }
    assert.ok(back / spent < 1.12, `${shop}: got back ${(100 * back / spent).toFixed(0)}% of what was spent`);
  }
});

test('a season saved before keycap sets carries on with them', () => {
  for (const phase of ['drops', 'mail', 'market']) {
    const S = at(phase, 7);
    for (const f of ['keysets', 'worn', 'orders', 'shop']) delete S[f];
    if (S.mail) delete S.mail.keysets;
    if (S.market) delete S.market.keysets;
    assert.equal(G.scoreBoard(S).keyset.flex, 0);
    const T = G.upgrade(structuredClone(S));
    assert.ok(Array.isArray(T.keysets) && T.shop.length === (phase === 'drops' ? T.shop.length : 0));
    for (const old of [S, T]) {
      G.closeDrops(old); G.finishMail(old);
      assert.ok(G.goToMeetup(old) && G.nextWeek(old) && old.shop.length > 0, phase);
    }
  }
});

test('a season saved at a meetup before keycap sets opens in any week', () => {
  let sets = 0;
  for (let seed = 1; seed <= 4; seed++) for (let week = 1; week <= G.RULES.weeks; week++) {
    const S = at('market', seed);
    Object.assign(S, { week });
    G.goToMeetup(S);
    for (const f of ['keysets', 'worn', 'orders', 'shop', 'door']) delete S[f];
    const T = G.upgrade(structuredClone(S));
    assert.deepEqual([T.phase, T.week, T.cash, T.caps, T.keysets], ['meetup', week, S.cash, S.caps, []]);
    sets += T.door.prizes.filter((p) => p.kind === 'set').length;
    assert.ok(G.nextWeek(T) || T.phase === 'over', `seed ${seed}, week ${week}`);
  }
  assert.ok(sets > 0, 'bigger meetups have a set to win, which is what used to stop these from opening');
});

test('random play with sets keeps the season valid', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const S = G.newSeason(seed), r = rng(seed);
    for (let i = 0; i < 700 && S.phase !== 'over'; i++) {
      any(r, [
        () => G.joinRun(S, any(r, S.shop)?.id, any(r, ['steady', 'cheap', 'nowhere'])), () => G.buySet(S, any(r, S.shop)?.id),
        () => G.buyUsedSet(S, any(r, S.market?.keysets ?? [])?.id), () => G.sellSet(S, any(r, S.keysets)?.uid), () => G.wearSet(S, any(r, [null, S.keysets[0]?.uid, -5])),
        () => G.closeDrops(S), () => G.openNext(S), () => { for (const d of S.mail?.draws ?? []) G.pay(S, d.id); }, () => G.finishMail(S), () => G.goToMeetup(S), () => G.nextWeek(S),
        () => G.arrange(S), () => G.toggleEntry(S, any(r, S.drops)?.id),
      ])();
      assert.ok(S.cash >= 0 && Number.isInteger(S.cash), `cash ${S.cash}`);
      assert.ok(S.worn === null || S.keysets.some((k) => k.uid === S.worn), 'wearing a set you do not own');
      assert.equal(new Set(S.keysets.map((k) => k.id)).size, S.keysets.length, 'the same set twice');
    }
  }
});

test('the final Clout is what the last meetup scored', () => {
  const S = G.newSeason(7);
  S.keysets = [{ uid: 1, id: 'laser', value: 85, shine: 1, sealed: true, week: 1 }];
  S.worn = 1; S.phase = 'meetup'; S.week = G.RULES.weeks;
  const scored = G.scoreBoard(S).flex;
  assert.ok(G.nextWeek(S));
  assert.equal(S.phase, 'over');
  assert.equal(G.scoreBoard(S).flex, scored);
});

test('buying sets never changes the raffles, drops or listings a season deals', () => {
  const deal = (seed, shopping) => {
    const S = G.newSeason(seed), seen = [];
    while (S.phase !== 'over') {
      S.cash = 9999;
      seen.push(S.drops.map((d) => `${d.cap?.name ?? d.kind} ${d.price}`).join());
      if (shopping) for (const o of [...S.shop]) if (o.kind === 'run') G.joinRun(S, o.id, o.id % 2 ? 'cheap' : 'steady'); else G.buySet(S, o.id);
      for (const d of S.drops.filter((x) => x.kind === 'raffle').slice(0, 4)) G.toggleEntry(S, d.id);
      G.closeDrops(S);
      seen.push(S.mail.draws.map((d) => d.won).join());
      while (G.unopened(S)) G.openNext(S);
      for (const d of G.invoices(S)) G.pay(S, d.id);
      G.finishMail(S);
      seen.push(S.market.listings.map((l) => `${l.cap.name} ${l.price}`).join());
      if (shopping && S.market.keysets[0]) G.buyUsedSet(S, S.market.keysets[0].id);
      G.goToMeetup(S); G.nextWeek(S);
    }
    return { seen, sets: S.keysets.length };
  };
  for (let seed = 1; seed <= 20; seed++) {
    const without = deal(seed, false), having = deal(seed, true);
    assert.ok(having.sets > 3, `seed ${seed} bought sets`);
    assert.deepEqual(having.seen, without.seen, `seed ${seed}`);
  }
});

test('SA sets have the rows of the real ones, and only a tall Esc is shown off', () => {
  const uniform = (k) => new Set(PROFILES[k.profile].rows.map(String)).size === 1;
  assert.deepEqual(all.filter((k) => !MORE[k.id] && k.name.startsWith('SA ') && uniform(k)).map((k) => k.name).sort(), ['SA 1976', 'SA Mizu']);
  for (const [id, { rows, lifts }] of Object.entries(PROFILES)) if (lifts === 'esc') assert.ok(rows[0][0] > Math.max(...rows.slice(2).map(([high]) => high)), id);
});

test('the F-row and number row are the same shape, except in KAT, MT3, old DCS and GMK Carbon R2', () => {
  const differ = Object.entries(PROFILES).filter(([, { rows }]) => String(rows[0]) !== String(rows[1])).map(([id]) => id);
  assert.deepEqual(differ.sort(), ['cherry0', 'dcs5', 'kat', 'mt3']);
  assert.deepEqual(all.filter((k) => k.profile === 'cherry0').map((k) => k.name), ['GMK Carbon R2']);
  assert.deepEqual(PROFILES.cherry0.rows.slice(1, 5), PROFILES.cherry.rows.slice(1, 5), 'only its F-row and bottom row differ from Cherry');
});

test('the height shown for each profile is the tallest point of its rows', () => {
  for (const [id, { height, rows, top }] of Object.entries(PROFILES)) {
    const tallest = Math.max(...rows.map(([high, tilt]) => high + (top / 2) * Math.tan((Math.abs(tilt) * Math.PI) / 180)));
    assert.ok(Math.abs(height - tallest) < 0.2, `${id} says ${height} mm, but its tallest row is ${tallest.toFixed(2)}`);
  }
});

test('the bottom row is the one each set was sold with', () => {
  for (const k of all) assert.ok(rowsOf(k).length === 6 && rowsOf(k).every(([high, tilt]) => high > 5 && Math.abs(tilt) < 20), k.name);
  const [, , , , z, bottom] = PROFILES.cherry0.rows;
  assert.ok(bottom[0] > z[0] && bottom[1] > z[1], 'R5 is taller and steeper than R4');
  // matrixzj.github.io lists these as 1-1-2-3-4-4, and the other sculpted SA sets as 1-1-2-3-4-3.
  const known = all.filter((k) => !MORE[k.id]), tilted = known.filter((k) => k.profile === 'sa' && String(rowsOf(k)[5]) === String(rowsOf(k)[4])).map((k) => k.name);
  assert.deepEqual(tilted.sort(), ['SA Carbon R2', 'SA Espresso', 'SA Grand Budapest', 'SA Jukebox R2']);
  for (const k of known) if (k.profile === 'sa' && !tilted.includes(k.name)) assert.deepEqual(rowsOf(k)[5], rowsOf(k)[3], k.name);
});

test('a set says so when your keyboard lacks the keys its shape shows off', () => {
  const of = (profile) => Object.values(KEYSETS).find((k) => k.profile === profile), cherry = of('cherry');
  assert.equal(liftOf(cherry, LAYOUTS[75]), 'Its shape shows off the F-row');
  assert.equal(liftOf(cherry, LAYOUTS[60]), 'Suits the F-row, which your 60% lacks');
  assert.equal(liftOf(cherry, LAYOUTS[60], true), 'Suits an F-row you don\'t have');
  assert.equal(liftOf(of('sa'), LAYOUTS[40]), 'Its shape shows off Esc');
  // It must agree with the score: no keys, no extra Clout.
  for (const k of Object.values(KEYSETS)) for (const l of Object.values(LAYOUTS)) {
    const lift = l.zones.reduce((a, z) => a + K.zoneExtra(k, z.id, [], 100, () => 0).lift, 0);
    assert.equal(lift > 0, !/off nothing/.test(liftOf(k, l)) && !/lacks/.test(liftOf(k, l)), `${k.name} on a ${l.name}`);
  }
});
