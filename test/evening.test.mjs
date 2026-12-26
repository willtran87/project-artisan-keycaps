// What else there is to do at a meetup: the card with things to find, and the swap that goes round.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { stops } from '../src/meetup/meetup.js';
import { eveningsOf, others } from '../src/meetup/evening.js';
import { cardOf, askedOf, earning, isOpen, signed, ticketsFor } from '../src/meetup/hunt.js';
import { ASKS, SWAP, goesRound, isOn, knowsAll } from '../src/meetup/threeway.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { FIRST_EIGHT, VENUES, tourOf } from '../src/meetup/hall/venues.js';
import { SWITCHES } from '../src/gear/switches/switches.js';
import { MATS } from '../src/gear/mats/deskmats.js';
import { facts, wornSet } from '../src/season/setmarket.js';

/** A season that has just got to the meetup of a week. */
function meetup(seed, week) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.week < week) { S.phase = 'meetup'; G.nextWeek(S); }
  S.phase = 'market';
  G.goToMeetup(S);
  return S;
}
/** The first meetup of a season that has `what`, from `from` on. */
function evening(seed, what, from = 1) {
  const plan = eveningsOf(seed, tourOf(seed)), week = plan.findIndex((w, i) => w === what && i + 1 >= from) + 1;
  const S = meetup(seed, week);
  return { S, people: others(stops(S)) };
}
const makerOf = (cap) => SCULPTS[cap.sculpt].maker;

test('every season has two or three cards and two swaps, and leaves the places with a rule alone', () => {
  const plans = new Set();
  let five = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const tour = tourOf(seed), plan = eveningsOf(seed, tour), many = (what) => plan.filter((w) => w === what).length;
    assert.equal(plan.length, 8);
    const own = tour.filter((id) => VENUES[id].weeks).length;
    assert.equal(many('swap'), 2, `${seed}`);
    assert.equal(many('card') + own, 6, `${seed}: something every evening`);
    five += own === 3;
    plan.forEach((what, i) => { if (VENUES[tour[i]].weeks) assert.equal(what, null, `${seed}/${i + 1}`); if (what === 'swap') assert.ok(VENUES[tour[i]].size > 1 && i < 7, `${seed}/${i + 1}`); });
    plans.add(plan.join());
  }
  assert.ok(plans.size > 12, `${plans.size} different plans`);
  assert.ok(five > 100 && five < 200, `${five} of 300 have five`);
  // A season from before those places goes on as it was.
  for (let seed = 1; seed <= 100; seed++) { const plan = eveningsOf(seed, tourOf(seed, FIRST_EIGHT)); assert.deepEqual([plan.filter((w) => w === 'card').length, plan.filter((w) => w === 'swap').length], [3, 3]); }
});

test('a card can be filled, by a different person for each thing', () => {
  for (const seed of [3, 11, 58, 204]) for (const from of [1, 3, 8]) {
    const { S, people } = evening(seed, 'card', from), card = cardOf(S, people), used = new Set();
    assert.ok(card.length >= Math.min(3, people.length), `${seed}/${S.week}: ${card.length} things for ${people.length} people`);
    assert.equal(new Set(card.map((t) => t.says)).size, card.length);
    for (const t of card) { assert.ok(t.who.length && t.who.length < people.length, t.says); assert.ok(t.says.length <= 48, t.says); assert.doesNotMatch(t.says, /undefined|null/); }
    // Somebody for each, by trying them all.
    const fill = (i) => i === card.length || card[i].who.some((name) => { if (used.has(name)) return false; used.add(name); if (fill(i + 1)) return true; used.delete(name); return false; });
    assert.ok(fill(0), `${seed}/${S.week}`);
  }
});

test('what a card asks for is what the tables show', () => {
  for (const seed of [7, 19, 33]) {
    const { S, people } = evening(seed, 'card', 8), has = { 'A one of one': (o) => o.caps.some((c) => c.edition === 1), 'A keyboard lighter than 1 kg': (o) => o.built.kg < 1, 'A brass weight': (o) => /brass/i.test(o.built.weight?.name ?? '') };
    for (const t of cardOf(S, people)) {
      const maker = t.says.match(/^A cap by (.+)$/)?.[1], is = has[t.says] ?? (maker && ((o) => o.caps.some((c) => makerOf(c) === maker)));
      if (is) assert.deepEqual([...t.who].sort(), people.filter((p) => is(p.own)).map((p) => p.name).sort(), t.says);
    }
  }
});

test('a card never asks for something that the game doesn\'t know about everybody there', () => {
  let asked = 0;
  for (const seed of [2, 9, 26, 41, 63, 77, 90, 104, 118, 133]) for (const from of [1, 3, 8]) {
    const { S, people } = evening(seed, 'card', from), known = { 'A keyset from before 2016': (o) => facts(wornSet(o)).plain || facts(wornSet(o)).year, 'Switches that need 70 g or more at the bottom': (o) => SWITCHES[o.switch].force.bottom, 'Switches that need 50 g or less at the bottom': (o) => SWITCHES[o.switch].force.bottom, 'A keyboard from before 2015': (o) => o.built.year, 'A keyboard of 2 kg or more': (o) => o.built.kg, 'A keyboard lighter than 1 kg': (o) => o.built.kg, 'A keyboard with a gasket mount': (o) => o.built.mount, 'A keyboard with a top mount': (o) => o.built.mount, 'A keyboard with a slope of 9° or more': (o) => o.built.angle, 'A keyboard that cost less than $100': (o) => o.built.price, 'A deskmat less than 90 cm wide': (o) => MATS[o.mat].size };
    for (const { says } of cardOf(S, people)) if (known[says]) { asked++; for (const p of people) assert.ok(known[says](p.own), `${says}, and ${p.name}`); }
  }
  assert.ok(asked > 5, `${asked} asked`);
});

test('everybody signs once, and three signatures and a full card are worth a ticket each', () => {
  const { S, people } = evening(11, 'card', 8), card = cardOf(S, people), before = S.door.tickets, used = new Set();
  const who = [], fill = (i) => i === card.length || card[i].who.some((name) => { if (used.has(name)) return false; used.add(name); who[i] = name; if (fill(i + 1)) return true; used.delete(name); return false; });
  // Somebody else for each thing, and not the one who is going to be asked for the wrong one.
  const wrong = people.find((p) => { used.clear(); used.add(p.name); return !card[0].who.includes(p.name) && fill(0); });
  assert.ok(wrong);
  assert.deepEqual(G.signCard(S, people, wrong, card[0].id), { yes: false, tickets: 0 });
  assert.equal(askedOf(S, wrong.name).yes, false);
  assert.equal(G.signCard(S, people, wrong, card[1].id), null, 'they have had their turn');
  let tickets = 0;
  card.forEach((t, i) => { const said = G.signCard(S, people, people.find((p) => p.name === who[i]), t.id); assert.equal(said.yes, true, t.says); tickets += said.tickets; });
  assert.equal(tickets, 2);
  assert.equal(signed(S).size, card.length);
  assert.equal(S.door.tickets, before + 2);
  assert.equal(S.door.mine.length, 3);
  assert.equal(new Set(S.door.mine).size, 3);
  assert.ok(S.door.mine.every((n) => n >= S.door.first && n < S.door.first + S.door.tickets));
  assert.ok(isOpen(S) && !earning(S));
  assert.deepEqual([0, 2, 3, 4, 5].map((n) => ticketsFor(n, 5)), [0, 0, 1, 1, 2]);
  assert.deepEqual([2, 3].map((n) => ticketsFor(n, 3)), [0, 1]);
});

test('a card is closed once the draw has started', () => {
  const { S, people } = evening(58, 'card'), [t] = cardOf(S, people);
  G.drawPrize(S);
  assert.equal(isOpen(S), false);
  assert.equal(G.signCard(S, people, people.find((p) => t.who.includes(p.name)), t.id), null);
});

/** Ask everybody everything. */
const talkToAll = (S, people) => { for (const p of people) while (G.askAbout(S, p)); };
const trio = (people) => people.filter((p) => p.swap).flatMap((a, _, all) => all.flatMap((b) => all.map((c) => [a, b, c]))).filter((t) => new Set(t).size === 3 && t.every((p) => t.some((o) => o !== p && o.name === p.swap.wants))).map((t) => t.map((p) => p.name).sort().join());

test('there is always one swap that goes round, and what people say is enough to find it', () => {
  for (const seed of [5, 23, 77, 140]) for (const from of [3, 5]) {
    const { S, people } = evening(seed, 'swap', from), wishers = people.filter((p) => p.swap), kinds = wishers.map((p) => `${p.swap.cap.colour}/${makerOf(p.swap.cap)}`);
    assert.ok(wishers.length >= 5, `${seed}/${S.week}: ${wishers.length}`);
    assert.equal(new Set(trio(people)).size, 1, `${seed}/${S.week}`);
    assert.equal(new Set(kinds).size, kinds.length, 'a colour and a maker say which cap it is');
    for (const p of wishers) { assert.notEqual(p.swap.wants, p.name); assert.ok(wishers.some((o) => o.name === p.swap.wants)); assert.ok(!p.own.caps.includes(p.swap.cap), 'it is in their pocket'); }
    // No two of them could have done it without you.
    for (const p of wishers) assert.notEqual(wishers.find((o) => o.name === p.swap.wants).swap.wants, p.name);
  }
});

test('three people swap once you know what each of them has, and you get one thing for it', () => {
  const { S, people } = evening(23, 'swap'), three = trio(people)[0].split(',');
  assert.equal(G.bringTogether(S, people, three), null, 'nobody has told you anything yet');
  talkToAll(S, people);
  assert.ok(people.filter((p) => p.swap).every((p) => knowsAll(S, p.name)) && Object.values(S.tonight.heard).every((n) => n <= ASKS.length));
  assert.equal(G.takeThanks(S, 'cash'), false, 'not before it is done');
  assert.deepEqual(G.bringTogether(S, people, three), { ok: true });
  assert.equal(isOn(S), false);
  const round = goesRound(S, people);
  assert.deepEqual(round.map((s) => s.to).sort(), three);
  assert.deepEqual(round.map((s) => s.from).sort(), three);
  for (const { from, to, cap } of round) { assert.equal(people.find((p) => p.name === to).swap.wants, from); assert.equal(people.find((p) => p.name === from).swap.cap, cap); }
  const { name } = S.tonight.cap;
  assert.equal(G.takeThanks(S, 'cap'), true);
  assert.equal(G.takeThanks(S, 'cash'), false, 'one of them, not both');
  G.nextWeek(S);
  assert.ok(S.caps.some((c) => c.name === name));
  assert.ok(!three.some((n) => S.known.includes(n)), 'the cap, and not their word as well');
  assert.equal(S.phase, 'drops');
  assert.equal(S.tonight, undefined);
});

test('the wrong three cost a try, and after the last one it is over', () => {
  const { S, people } = evening(77, 'swap'), wishers = people.filter((p) => p.swap).map((p) => p.name), right = trio(people)[0];
  talkToAll(S, people);
  const wrong = wishers.flatMap((a, i) => wishers.slice(i + 1).flatMap((b, j) => wishers.slice(i + j + 2).map((c) => [a, b, c]))).filter((t) => [...t].sort().join() !== right);
  for (let n = 0; n < SWAP.tries; n++) { const said = G.bringTogether(S, people, wrong[n]); assert.equal(said.ok, false); assert.ok(wrong[n].includes(said.without)); }
  assert.equal(isOn(S), false);
  assert.equal(G.bringTogether(S, people, right.split(',')), null);
  const { known } = S;
  assert.equal(G.thanksFor(S), null);
  assert.equal(G.takeThanks(S, 'cash'), false);
  G.nextWeek(S);
  assert.deepEqual(S.known, known);
});

test('money is yours at once, a good word counts from next week, and if you say nothing you get the money', () => {
  for (const took of ['cash', 'word', null]) {
    const { S, people } = evening(140, 'swap'), was = { cash: S.cash, known: S.known }, worth = SWAP.cash(S.week);
    talkToAll(S, people);
    G.bringTogether(S, people, trio(people)[0].split(','));
    if (took) assert.ok(G.takeThanks(S, took));
    assert.equal(S.cash, was.cash + (took === 'cash' ? worth : 0));
    assert.deepEqual(S.known, was.known);
    assert.equal(G.thanksFor(S), took === 'cash' ? null : took === 'word' ? 'three people\'s good word' : `$${worth} for your help`);
    const three = S.tonight.done;
    G.nextWeek(S);
    assert.equal(three.every((n) => S.known.includes(n)), took === 'word');
  }
  const { S, people } = evening(140, 'swap');
  S.known = people.map((p) => p.name);
  talkToAll(S, people);
  G.bringTogether(S, people, trio(people)[0].split(','));
  assert.equal(G.takeThanks(S, 'word'), false, 'they all vouch for you already');
});

test('none of it changes what is on the tables, and a reload changes none of it', () => {
  for (const what of ['card', 'swap']) {
    const { S, people } = evening(33, what, 3), before = JSON.stringify([people.map((p) => [p.name, p.flex, p.own, p.swap]), what === 'card' && cardOf(S, people)]);
    const again = JSON.parse(JSON.stringify(S)), here = others(stops(again));
    assert.equal(JSON.stringify([here.map((p) => [p.name, p.flex, p.own, p.swap]), what === 'card' && cardOf(again, here)]), before);
  }
});

test('a meetup saved before there was any of this goes on without it', () => {
  const { S, people } = evening(23, 'swap');
  delete S.tonight;
  const old = G.upgrade(JSON.parse(JSON.stringify(S)));
  assert.equal(isOn(old), false);
  assert.equal(G.askAbout(old, people.find((p) => p.swap)), false);
  assert.equal(G.nextWeek(old), true);
  assert.equal(old.tonight, undefined);
});

test('there are cards and swaps in the seasons after the first, too', () => {
  const S = G.newSeason(154);
  G.openBag(S);
  for (const season of [2, 5]) {
    while (S.season < season) { Object.assign(S, { phase: 'over', week: 8 }); G.nextSeason(S); assert.equal(S.tonight, undefined); }
    let many = 0;
    for (;;) {
      S.phase = 'market';
      G.goToMeetup(S);
      if (S.tonight) {
        const people = others(stops(S));
        assert.ok(S.tonight.what === 'card' ? cardOf(S, people).length >= 3 : people.some((p) => p.swap) && S.tonight.cap, `season ${season}, week ${S.week}`);
        many++;
      }
      if (S.week === 8) break;
      G.nextWeek(S);
    }
    assert.equal(many, 8 - S.tour.filter((id) => VENUES[id].weeks).length);
  }
});
