// The evening at the cat café. The cats have had a cap off three keyboards, and all three lie in a
// basket. People put like with like. If one of the three has another cap by the same maker, it's
// theirs, and otherwise it goes by the colour. You have a look at the keyboards with a gap, and
// give each cap back.
//
// meetup.js deals the three. What you have given back is in the season, as `S.event`, and season.js
// calls the rules at the right moments. Nobody minds if you get it wrong. No DOM in here.

import { SCULPTS } from '../../caps/sculpts.js';

export const STRAYS = {
  many: 3,                       // caps in the basket
  cash: (week) => 15 + 5 * week, // what somebody gives you who thanks you with money
  most: 85,                      // the most that the cap is worth that somebody else gives you
};
/** Three people, and each of them has their own way to say thank you. */
export const THANKS = ['cash', 'cap', 'word'];

const makerOf = (cap) => SCULPTS[cap.sculpt].maker;
const sameMaker = (cap, on) => on.some((o) => makerOf(o) === makerOf(cap)), sameColour = (cap, on) => on.some((o) => o.colour === cap.colour);
/** Whose is it? `all` has the caps that are still on each keyboard. Gives { i, by }, with what it goes by, 'maker' or 'colour', or null if nobody can say. */
export function whoseIs(cap, all) {
  for (const [by, same] of [['maker', sameMaker], ['colour', sameColour]]) { const like = all.flatMap((on, i) => (same(cap, on) ? [i] : [])); if (like.length) return like.length === 1 ? { i: like[0], by } : null; }
  return null;
}

const shuffled = (d, list) => list.map((it) => [d.next(), it]).sort((a, b) => a[0] - b[0]).map(([, it]) => it);

/** Who says thank you how, and the order that the caps lie in. */
function dealt(d, found) {
  const gives = shuffled(d, THANKS), nth = shuffled(d, found.map((_, i) => i));
  return Object.fromEntries(found.map(({ name, ...it }, i) => [name, { ...it, gives: gives[i], nth: nth[i] }]));
}

/**
 * Whose caps are in the basket: { name: { cap, slot, by, gives, nth } }. `people` are { name, on, places } with the caps on their keyboard, and
 * `places(cap)` says which free key it could have been on, or -1. It is one of their own `caps` if one of those will do, so that they have
 * it another time, and otherwise it comes from `pool`, which nobody else has. There is
 * one way to do it. None of them is worth more than `most`. Null if these people can't be told apart.
 */
export function knockedOff(d, people, pool, week, most = 60 + 25 * week) {
  const fair = (list) => shuffled(d, list.filter((c) => c.value >= 12 && c.value <= most)), able = shuffled(d, people.filter((p) => p.on.length)), theirs = new Map(able.map((p) => [p, fair(p.caps ?? [])])), caps = fair(pool);
  for (let a = 0; a < able.length; a++) for (let b = a + 1; b < able.length; b++) for (let c = b + 1; c < able.length; c++) {
    const three = [able[a], able[b], able[c]], found = [];
    for (const p of three) {
      const cap = [...theirs.get(p), ...caps].find((it) => !found.some((f) => f.cap === it) && whoseIs(it, three.map((o) => o.on))?.i === three.indexOf(p) && p.places(it) >= 0);
      if (!cap) break;
      found.push({ name: p.name, cap, slot: p.places(cap), by: whoseIs(cap, three.map((o) => o.on)).by });
    }
    if (found.length === STRAYS.many) return dealt(d, found);
  }
  return null;
}

/** The caps in the basket, in the order that they lie there, out of the keyboards at the meetup: [{ cap, name, by, gives }]. */
export const basket = (people) => people.filter((p) => p.lost).map((p) => ({ name: p.name, ...p.lost })).sort((a, b) => a.nth - b.nth);
/** Who has theirs back. */
export const isBack = (S, name) => !!S.event?.back?.includes(name);
/** Who has said that a cap isn't theirs. */
export const notTheirs = (S, nth) => S.event?.no?.[nth] ?? [];
/** Is everything where it belongs, and had nobody to say no? */
export const flawless = (S) => S.event.back.length === STRAYS.many && !Object.keys(S.event.no).length;

/** Hold a cap out to somebody. True if it's theirs, and null if you can't ask. */
export function offer(S, people, nth, name) {
  const one = basket(people).find((o) => o.nth === nth);
  if (S.phase !== 'meetup' || S.event?.what !== 'strays' || !one || isBack(S, one.name) || isBack(S, name) || notTheirs(S, nth).includes(name) || !people.some((p) => p.name === name)) return null;
  if (one.name !== name) { S.event.no[nth] = [...notTheirs(S, nth), name]; return false; }
  S.event.back.push(name);
  return true;
}
