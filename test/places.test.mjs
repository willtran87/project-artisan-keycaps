// The places with a rule of their own: the casting bench at The Pour House, and Studio B, where switches count for more.
// What there is to do at the cat café, the sorting office and the funfair is in evenings.test.mjs.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { colorwayOf, colourFamily, sizeOfCap } from '../src/caps/caps.js';
import { deskFlex, inside, isSwitch, switchFlex } from '../src/gear/deskgear.js';
import { stops } from '../src/meetup/meetup.js';
import { LOUD, RESIN, SPECIAL, TIMES, VENUES, comingSpecial, loudAt, placeOf, tourOf, venueOf } from '../src/meetup/hall/venues.js';
import { CASTING, POTS, WAYS, canMake, casterOf, mouldsBy, mouldsOf, nameFor, seedOf } from '../src/meetup/stands/workshop.js';
import { SWITCHES } from '../src/gear/switches/switches.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { marketOf } from '../src/season/market.js';
import * as Book from '../src/collection/collection.js';

const seeds = (id, n) => { const all = []; for (let seed = 1; all.length < n; seed++) if (tourOf(seed).includes(id)) all.push(seed); return all; };
/** A season in the market of a week, with cash to spend. */
function market(seed, week) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.week < week) { S.phase = 'meetup'; G.nextWeek(S); }
  G.closeDrops(S);
  while (G.openNext(S));
  for (const d of G.invoices(S)) G.lapse(S, d.id);
  S.phase = 'mail';
  assert.ok(G.finishMail(S));
  S.cash = 500;
  return S;
}
const workshop = (seed) => { const S = market(seed, tourOf(seed).indexOf('workshop') + 1); assert.equal(venueOf(S), 'workshop'); G.goToMeetup(S); return S; };
const HOW = (S, more) => ({ mould: mouldsOf(S)[0], a: 8, b: 0, way: 2, name: 'Bath Water', ...more });

test('every season goes to the three with an evening of their own, and about half to one of the others, in a week when it can be told of beforehand', () => {
  const met = Object.fromEntries(SPECIAL.map((id) => [id, 0]));
  const every = SPECIAL.filter((id) => VENUES[id].event), rare = SPECIAL.filter((id) => VENUES[id].rare);
  assert.deepEqual([every.length, rare.sort()], [3, ['studio', 'workshop']]);
  let one = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const tour = tourOf(seed), here = tour.filter((id) => SPECIAL.includes(id));
    assert.equal(new Set(tour).size, 8);
    assert.ok(every.every((id) => here.includes(id)) && here.length <= 4, `seed ${seed} has ${here}`);
    one += here.length === 4;
    for (const id of here) { const week = tour.indexOf(id) + 1; met[id]++; assert.ok(week >= VENUES[id].weeks[0] && week <= VENUES[id].weeks[1] && week > 1, `${id} in week ${week}`); }
    for (let week = 1; week < 8; week++) assert.equal(comingSpecial({ tour, week }), here.includes(tour[week]) ? tour[week] : null);
  }
  assert.ok(one > 160 && one < 240, `${one} of 400 have an older one`);
  for (const id of rare) assert.ok(met[id] > 60 && met[id] < 140, `${id}: ${met[id]} of 400`);
  assert.equal(placeOf('studio'), 'in Studio B, where your switches count five times');
  assert.equal(placeOf('workshop'), `at The Pour House, where you can cast a cap of your own for $${RESIN}`);
  assert.equal(placeOf('coffee'), 'at Hot Swap Coffee');
});

test('what is said of a place is what its rule does', () => {
  assert.ok(VENUES.studio.where.endsWith(TIMES[LOUD]) && VENUES.studio.soon.every((s) => s.includes(TIMES[LOUD])));
  assert.ok(VENUES.workshop.where.includes(`$${RESIN}`) && VENUES.workshop.soon.every((s) => s.includes(`$${RESIN}`)));
  for (const id of SPECIAL) assert.ok(VENUES[id].soon.length === 2 && VENUES[id].soon[1].length <= 42, 'the short one fits a phone');
});

test('you cast one cap, pay for it once, and take it home when the evening is over', () => {
  for (const seed of seeds('workshop', 12)) {
    const S = workshop(seed), cash = S.cash, flex = G.scoreBoard(S).flex, how = HOW(S), n = S.caps.length;
    assert.ok(G.canPour(S) && stops(S).some((s) => s.kind === 'pour'));
    assert.ok(!G.pourCap(S, { ...how, mould: S.makers[0] }) && !G.pourCap(S, { ...how, a: 99 }) && S.cash === cash, 'only what is on the bench');
    assert.ok(G.pourCap(S, how));
    assert.equal(S.cash, cash - RESIN);
    assert.ok(!G.canPour(S) && !G.pourCap(S, how) && S.cash === cash - RESIN, 'and only once');
    assert.deepEqual([S.caps.length, G.scoreBoard(S).flex], [n + 1, flex], 'it is with your spares, and your board is as it was');
    const saved = JSON.parse(JSON.stringify(S)), { uid } = S.poured;
    G.upgrade(saved);
    G.nextWeek(S); G.nextWeek(saved);
    assert.deepEqual(S.caps, saved.caps, 'a save in the middle makes no difference');
    const mine = S.caps.find((c) => c.uid === uid);
    assert.ok(mine && mine.name === 'Bath Water' && mine.sculpt === how.mould && mine.colour === colourFamily(colorwayOf(mine)) && mine.colour === 'Blue');
    assert.ok(!S.poured && sizeOfCap(mine).u === 1 && S.board.includes(uid), 'it goes where there is room for it');
    assert.equal(new Set(S.caps.map((c) => c.uid)).size, S.caps.length);
    assert.ok(Number.isInteger(G.scoreBoard(S).flex));
  }
});

test('the bench belongs to one maker, and only their own sculpts are on it', () => {
  const casters = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const S = { seed, makers: G.newSeason(seed).makers }, maker = casterOf(S), out = mouldsOf(S), lead = S.makers.slice(3).find((id) => SCULPTS[id].maker === maker);
    casters.add(maker);
    assert.ok(lead, `${maker} is not one that you can win from`);
    assert.equal(new Set(out).size, CASTING.moulds, `${maker}: ${out}`);
    assert.deepEqual(mouldsOf(structuredClone(S)), out, 'the same ones each time you look');
    for (const id of out) {
      const cap = G.pourOf(S, { mould: id, a: 8, b: 0, way: 2 });
      assert.equal(SCULPTS[id].maker, maker);
      assert.ok(!SCULPTS[id].standIn && sizeOfCap(cap).u === 1 && !sizeOfCap(cap).topre && !G.onlyOdd(id), `${SCULPTS[id].name} does not go on every keyboard`);
      assert.ok(cap.presence <= G.pourOf(S, { mould: lead, a: 8, b: 0, way: 2 }).presence, 'none impresses more than what they sell this season');
      assert.ok(!/\b(collab|commission|misc\b)/i.test(SCULPTS[id].name), SCULPTS[id].name);
    }
  }
  assert.ok(casters.size > 20, `only ${casters.size} different makers`);
  // Two of the three are established makers, so it is enough if no more than one of those has too few moulds.
  const few = [...new Set(Object.values(SCULPTS).filter((s) => !s.facts).map((s) => s.maker))].filter((maker) => mouldsBy(maker).length < CASTING.moulds && Object.keys(SCULPTS).some((id) => SCULPTS[id].maker === maker && marketOf(id).tier === 'solid'));
  assert.ok(few.length <= 1, `${few}`);
});

test('the maker at the bench has no second table, and a cap in the mould is by them', () => {
  for (const seed of seeds('workshop', 25)) {
    const S = workshop(seed), at = stops(S), bench = at.find((s) => s.kind === 'pour');
    assert.equal(bench.name, casterOf(S));
    assert.ok(!at.some((s) => s.kind === 'maker' && s.name === bench.name), `${bench.name} is at two tables`);
    G.pourCap(S, HOW(S, { mould: mouldsOf(S)[2] }));
    assert.equal(stops(S).find((s) => s.kind === 'pour').name, bench.name);
  }
});

test('until you have shown your board, what you cast can go on it, and count', () => {
  let more = 0;
  for (const seed of seeds('workshop', 12)) {
    const S = workshop(seed), says = G.addsTonight(S, { ...G.pourOf(S, HOW(S)), uid: S.nextId });
    G.arrange(S); G.judgeAgain(S);
    const { flex } = S.result;
    G.pourCap(S, HOW(S));
    const { uid } = S.poured;
    assert.ok(G.shelf(S).some((c) => c.uid === uid), 'it lies with your spares');
    assert.equal(S.result.flex, G.scoreBoard(S).flex);
    G.arrange(S); G.judgeAgain(S);
    assert.equal(S.result.flex - flex, says, 'the card says what it adds');
    if (says > 0) { more++; assert.ok(S.board.includes(uid)); }
    const { value } = G.capById(S, uid);
    G.nextWeek(S);
    assert.equal(S.caps.filter((c) => c.uid === uid).length, 1, 'you have it once');
    assert.equal(G.capById(S, uid).value, value, 'and it was not scuffed on the way');
  }
  assert.ok(more > 6, `it added something for ${more} of 12`);
});

test('after you have shown your board it stays at the bench until you go home', () => {
  const S = workshop(seeds('workshop', 1)[0]), n = S.caps.length;
  S.result.told = true;
  const result = { ...S.result };
  assert.ok(G.pourCap(S, HOW(S)));
  assert.deepEqual([S.caps.length, S.result], [n, result]);
  const { uid } = S.poured;
  G.nextWeek(S);
  assert.ok(S.board.includes(uid));
});

test('a cap that you cast and swap away the same evening does not come home as well', () => {
  let swapped = 0;
  for (const seed of seeds('workshop', 25)) {
    const S = workshop(seed);
    S.cash = 900;
    G.pourCap(S, HOW(S));
    const { uid } = S.poured, who = stops(S).find((s) => s.kind === 'board' && s.id !== 'you' && G.sellTo(S, s, uid));
    if (!who) continue;
    swapped++;
    const flex = G.homeFlex(S);
    G.nextWeek(S);
    assert.ok(Number.isInteger(flex) && !S.caps.some((c) => c.uid === uid) && !S.board.includes(uid));
  }
  assert.ok(swapped > 10, `only ${swapped} could be sold`);
});

test('without the money, or anywhere else, there is no pouring', () => {
  const [seed] = seeds('workshop', 1), S = workshop(seed);
  S.cash = RESIN - 1;
  assert.ok(G.hasBench(S) && !G.canPour(S) && !G.pourCap(S, HOW(S)));
  const T = market(seed, 2);
  assert.ok(!G.hasBench(T) && !G.pourCap(T, HOW(T)), 'the market has no bench');
  const U = market(seed, 1); G.goToMeetup(U);
  assert.ok(!G.hasBench(U) && !G.canPour(U));
});

test('making caps to sell them loses money, and nobody swaps a maker\'s cap for one like for like', () => {
  for (const seed of seeds('workshop', 30)) {
    const S = workshop(seed), made = G.pourOf(S, HOW(S));
    assert.ok(made.value * 1.12 < RESIN, 'not even the keenest buyer pays what it cost');
    assert.ok(G.pourCap(S, HOW(S)));
    G.nextWeek(S);
    const { uid } = S.caps.find((c) => c.cast);
    assert.ok(G.salePrice(S, G.capById(S, uid)) < RESIN);
    G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); S.phase = 'mail'; G.finishMail(S);
    assert.notEqual(S.market.trade?.give, uid);
  }
});

test('every pour can be made out of its seed, and looks like what went into it', () => {
  const seen = new Set(), ids = ['Clack Factory', 'Hello Caps', 'Bro Caps'].map((maker) => Object.keys(SCULPTS).find((id) => SCULPTS[id].maker === maker));
  POTS.forEach((pot, a) => POTS.forEach((_, b) => WAYS.forEach((w, way) => {
    const seed = seedOf({ a, b, way }, 7);
    assert.ok(!seen.has(seed) && Number.isSafeInteger(seed)); seen.add(seed);
    for (const sculpt of ids) {
      const cw = colorwayOf({ sculpt, cw: { seed } }), { c } = cw.finish.body;
      assert.equal([].concat(c)[0], pot.c, `${w.name} ${pot.name}`);
      assert.equal(Array.isArray(c), !!w.two);
      if (w.two) assert.notEqual(c[0], c[1], 'two of the same pot still make two colours');
      for (const part of Object.values(cw.finish)) for (const hex of [].concat(part?.c ?? part)) assert.match(hex, /^#[0-9a-f]{6}$/i);
    }
  })));
  const cap = (a) => ({ sculpt: ids[0], cw: { seed: seedOf({ a, b: 0, way: 0 }) } }), families = POTS.map((_, a) => colourFamily(colorwayOf(cap(a))));
  for (const family of ['Neutral', 'Red', 'Gold', 'Green', 'Blue', 'Purple']) assert.equal(families.filter((f) => f === family).length, 2, `two pots are ${family}: ${families}`);
});

test('a name is kept short, whole and on one line', () => {
  const S = workshop(seeds('workshop', 1)[0]), named = (name) => G.pourOf(S, HOW(S, { name })).name;
  assert.equal(named('  My \n first   cap '), 'My first cap');
  assert.equal(named('x'.repeat(90)).length, CASTING.letters);
  assert.equal(named('   '), nameFor(S, 0));
  assert.equal(named(undefined), nameFor(S, 0));
  assert.notEqual(nameFor(S, 1), nameFor(S, 2));
});

test('a cap named after a real colorway is not that colorway in the checklist', () => {
  const S = workshop(seeds('workshop', 1)[0]), mould = mouldsOf(S)[0], real = COLORWAYS[mould][0].name.slice(0, CASTING.letters).trim();
  G.pourCap(S, HOW(S, { mould, name: real }));
  const cast = S.poured;
  S.caps = [cast];
  const mine = Book.yours(S).filter(([kind]) => kind === 'cap');
  assert.deepEqual(mine, [['cap', mould, undefined]]);
});

test('switches count five times in the studio, for everybody, and only there', () => {
  const id = Object.keys(SWITCHES).filter(isSwitch).sort((a, b) => switchFlex(a) - switchFlex(b))[40];
  for (const seed of seeds('studio', 12)) {
    const week = tourOf(seed).indexOf('studio') + 1;
    for (const w of [week - 1, week, week + 1]) {
      const S = market(seed, w), bare = G.scoreBoard(S).flex, times = w === week ? LOUD : 1;
      assert.equal(loudAt(S), times);
      S.owned.push({ id, value: 30 }); G.useSwitch(S, id);
      assert.equal(inside(S), id);
      assert.equal(deskFlex(S).switches, times * switchFlex(id));
      assert.equal(G.scoreBoard(S).flex, bare + times * switchFlex(id), `week ${w}`);
    }
    const S = market(seed, week); G.goToMeetup(S);
    const others = stops(S).filter((s) => s.own && s.id !== 'you'), goal = G.target(S), star = others.find((s) => s.star);
    for (const s of others) assert.ok(s.flex === G.scoreBoard(s.own).flex && s.flex <= star.flex && s.flex < goal * 2.4 && deskFlex(s.own).switches === LOUD * switchFlex(s.own.switch), `${s.flex} for ${goal}`);
    assert.ok(star.flex >= goal && others.some((s) => s.flex < goal), `${seed}: ${others.map((s) => s.flex)} for ${goal}`);
  }
});

test('what a bag of switches says it adds is for the meetup that it comes in time for', () => {
  const id = Object.keys(SWITCHES).filter(isSwitch)[10];
  for (const seed of seeds('studio', 8)) {
    const week = tourOf(seed).indexOf('studio') + 1;
    assert.equal(G.tryGear(market(seed, week - 1), id), LOUD * switchFlex(id), 'ordered the week before, it is there');
    assert.equal(G.tryGear(market(seed, week), id), switchFlex(id), 'ordered that week, it comes after');
    const S = market(seed, week); S.owned.push({ id, value: 30 });
    assert.equal(G.tryGear(S, id), LOUD * switchFlex(id), 'and one you have goes in today');
  }
});
