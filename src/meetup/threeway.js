// A swap that goes round. On some evenings a few people each have one cap to swap, in a pocket and
// not on the table, and are after one particular cap that somebody else there has. No two of them
// can help each other. Three of them can, and you find out which by talking to people.
//
// meetup.js deals who has what. What you've heard and what came of it is in the season, as
// `S.tonight`, and season.js calls the rules at the right moments. No DOM in here.

import { SCULPTS } from '../caps/sculpts.js';

export const SWAP = {
  tries: 2,                      // how often you can get three people together before they give up
  cash: (week) => 15 + 5 * week, // what they give you between them, if you'd rather have money
  most: (week) => 30 + 4 * week, // the most that the cap is worth that you can have in place of it
};
/** How many people are looking, by how many keyboards there are. */
const looking = (people) => Math.min(people, people < 8 ? 5 : 6);

const makerOf = (cap) => SCULPTS[cap.sculpt].maker, kindOf = (cap) => `${cap.colour}/${makerOf(cap)}`;

/**
 * Who is looking for what: { name: { cap, wants, first } }, where `wants` is the name of whoever has it and `first` is what they say
 * of it first, 'colour' or 'maker'. The caps come from `pool`, which nobody else has. Three of them go round. Each of the others wants
 * something from one of those before them, so whoever you start with, it leads to the three.
 */
export function wishes(d, names, pool, week) {
  const n = looking(names.length), from = [...names], all = Array.from({ length: n }, () => from.splice(d.int(0, from.length - 1), 1)[0]);
  const fair = pool.filter((c) => c.value >= 12 && c.value <= 40 + 25 * week), caps = [];
  // A colour and a maker say which one it is, and neither of them does alone if it can be helped. The three that go round are worth about the same.
  while (caps.length < n) {
    const able = fair.filter((c) => !caps.some((o) => kindOf(o) === kindOf(c))), near = able.filter((c) => !caps.length || Math.abs(Math.log(c.value / caps[0].value)) < 0.35), alike = (list) => list.filter((c) => caps.some((o) => (o.colour === c.colour) !== (makerOf(o) === makerOf(c))));
    const list = [alike(near), near, alike(able), able].find((l) => l.length);
    if (!list) return null;
    caps.push(d.pick(list));
  }
  if (n < 3) return null;
  return Object.fromEntries(all.map((name, i) => [name, { cap: caps[i], wants: all[i < 3 ? (i + 1) % 3 : d.int(0, i - 1)], first: d.odds(0.5) ? 'colour' : 'maker' }]));
}

/** What you ask somebody, in this order. After that they can only tell you who else is looking. */
export const ASKS = ['after', 'more', 'gives'];
/** How many of those you have asked them. */
export const heardOf = (S, name) => S.tonight?.heard?.[name] ?? 0;
/** Do you know what they want and what they have for it? */
export const knowsAll = (S, name) => heardOf(S, name) >= ASKS.length;
/** Can it still be arranged? */
export const isOn = (S) => S.phase === 'meetup' && S.tonight?.what === 'swap' && !S.tonight.done && S.tonight.tries > 0;

/** Note that you've asked somebody the next thing. */
export function hear(S, who) {
  if (S.phase !== 'meetup' || S.tonight?.what !== 'swap' || heardOf(S, who.name) >= (who.swap ? ASKS.length : 1)) return false;
  S.tonight.heard[who.name] = heardOf(S, who.name) + 1;
  return true;
}
/** Somebody has pointed you to somebody else. */
export const pointTo = (S, name) => { const { told } = S.tonight; if (!told.includes(name)) told.push(name); };

/**
 * Get three people together. If each of them wants what another one of them has, they swap. Otherwise it says who went without,
 * and that was one of your tries. Null if you can't.
 */
export function introduce(S, people, names) {
  const three = names.map((name) => people.find((p) => p.name === name && p.swap));
  if (!isOn(S) || new Set(names).size !== 3 || three.some((p) => !p || !knowsAll(S, p.name))) return null;
  const without = three.find((p) => !names.includes(p.swap.wants));
  if (without) { S.tonight.tries--; return { ok: false, without: without.name }; }
  S.tonight.done = names;
  return { ok: true };
}
/** Who gives what to whom, in the order it goes round, once it has: [{ from, to, cap }]. */
export const goesRound = (S, people) => { const who = (name) => people.find((p) => p.name === name); let to = who(S.tonight.done[0]); return S.tonight.done.map(() => { const from = who(to.swap.wants), step = { from: from.name, to: to.name, cap: from.swap.cap }; to = from; return step; }); };
