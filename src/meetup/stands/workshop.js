// The casting bench at The Pour House, where you make a cap of your own: whose it is, the moulds on it,
// the resins and the ways to pour them. No DOM in here. season.js takes the money and pourstand.js has the screen.
//
// What you make is stored like any other colorway that was never released, as a seed. This one says
// which pots you used and how, so the same pour always looks the same.

import { isLeftOut, sizeNamed } from '../../caps/caps.js';
import { dice, hash } from '../../season/chance.js';
import { COLORWAYS } from '../../caps/colorways/colorways.js';
import { marketOf } from '../../season/market.js';
import { FIRST, POURED, POTS, SECOND, WAYS } from '../../caps/colorways/roll.js';
import { SCULPTS } from '../../caps/sculpts.js';

export { POTS, WAYS };

export const CASTING = {
  presence: 18,          // before the sculpt's own Clout: as much as one from a run of ten
  worth: 26,             // what others would pay for it, which is less than the resin cost
  letters: 28,           // how long its name can be
  moulds: 3,             // how many are out
  known: 8,              // and how many of a maker's most cast sculpts they are picked from
};

const TWISTS = 100;      // no two swirls come out the same
/** The seed of a pour: the first and second pot and the way, by their places in the lists. */
export const seedOf = ({ a, b, way }, twist = 0) => POURED + a + POTS.length * (b + POTS.length * (way + WAYS.length * twist));

/** What a maker files under one name but isn't one mould of their own: mixed bags, caps made with or for somebody else, metal ones and wrist rests. */
const MIXED = /\b(misc|miscellaneous|others?|various|collab\w*|commissions?|customs?|one-offs?|prototypes?|special editions?|metall?|blind ?bags?|sets?|wrist rests?)\b|\bx\b|\bw\/ /i;
const own = new Map();
/** The sculpts a maker could bring a mould of: their own, in the shape they really have, for a small key of any keyboard. The most cast come first, and plain blanks last. */
export function mouldsBy(maker) {
  if (!own.has(maker)) {
    const fits = (id) => COLORWAYS[id].some((cw) => { const { u, topre } = sizeNamed(id, cw.name); return u === 1 && !topre; }), plain = (id) => /blank/i.test(SCULPTS[id].name);
    own.set(maker, Object.keys(SCULPTS).filter((id) => { const s = SCULPTS[id]; return s.maker === maker && !s.standIn && !s.facts?.metal && !isLeftOut(id, {}) && !MIXED.test(`${s.name} ${s.archive}`) && fits(id); })
      .sort((a, b) => plain(a) - plain(b) || SCULPTS[b].count - SCULPTS[a].count));
  }
  return own.get(maker);
}

/** The sculpt of the season whose maker has the bench: one of the three that you can realistically win from, with moulds enough. */
const leadOf = (S) => dice(hash(`${S.seed}/caster`)).pick(S.makers.slice(3).filter((id) => mouldsBy(SCULPTS[id].maker).length >= CASTING.moulds));
/** Whose bench it is. A cap that is already in the mould came from them. */
export const casterOf = (S) => SCULPTS[S.poured?.sculpt ?? leadOf(S)].maker;

/** The moulds that are out tonight, all by the one maker: what they sell this season, and others that impress no more than that. */
export function mouldsOf(S) {
  const lead = leadOf(S), all = mouldsBy(SCULPTS[lead].maker).filter((id) => marketOf(id).flex <= marketOf(lead).flex), out = all.filter((id) => id === lead), d = dice(hash(`${S.seed}/moulds`));
  const rest = all.filter((id) => id !== lead).slice(0, CASTING.known);
  while (out.length < CASTING.moulds && rest.length) out.push(...rest.splice(d.int(0, rest.length - 1), 1));
  return out;
}

/** How this evening's resin will settle. You find out when it's out of the mould. */
export const twistOf = (S) => dice(hash(`${S.seed}/${S.week}/pour`)).int(1, TWISTS - 1);

/** The `n`th name that somebody at the bench comes up with. */
export function nameFor(S, n) {
  const d = dice(hash(`${S.seed}/${S.week}/name/${n}`));
  return `${d.pick(FIRST)} ${d.pick(SECOND)}`;
}

/** A name as it will be kept: on one line, not too long, and never empty. */
export const tidyName = (S, name) => String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, CASTING.letters).trim() || nameFor(S, 0);

/** Is this a pour that the bench can do? */
export const canMake = (S, { mould, a, b, way }) => mouldsOf(S).includes(mould) && !!POTS[a] && !!POTS[b] && !!WAYS[way];
