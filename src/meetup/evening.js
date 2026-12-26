// What else there is to do at a meetup, besides looking, dealing and the raffle. Some evenings
// somebody at the door hands out a card with things to find, which is in hunt.js. On others a few
// people are after a cap that somebody else there has, which is in threeway.js. The rest are quiet,
// and so is a place with a rule of its own: one thing an evening is enough.
//
// No DOM in here.

import { dice, hash } from '../season/chance.js';
import { VENUES } from './hall/venues.js';

/** 'card', 'swap' or null for each week of a season. The seed settles it, so every season has them in another order. */
export function eveningsOf(seed, tour) {
  const d = dice(hash(`${seed}/evenings`)), plan = tour.map(() => null);
  const put = (what, from, to, many) => {
    const free = tour.flatMap((id, i) => (i + 1 >= from && i + 1 <= to && !VENUES[id].weeks && !plan[i] ? [i] : []));
    for (; many && free.length; many--) plan[free.splice(d.int(0, free.length - 1), 1)[0]] = what;
  };
  put('card', 1, 2, 1);
  // Only a bigger place has enough people for a swap that goes round. With the places that have an evening of their own there is room for
  // one less. A season that began before there were any keeps what it had.
  put('swap', 3, 7, tour.some((id) => VENUES[id].event) ? 2 : 3);
  put('card', 3, 7, 1);
  put('card', 8, 8, 1);                                // nobody deals at the convention, but there is a lot to find
  return plan;
}
/** What there is this week. */
export const eveningOf = ({ seed, tour, week }) => eveningsOf(seed, tour)[Math.min(week, tour.length) - 1];
/** How many of the same there have been before it this season. */
export const beforeIt = ({ seed, tour, week }) => { const plan = eveningsOf(seed, tour), i = Math.min(week, tour.length) - 1; return plan.slice(0, i).filter((what) => what === plan[i]).length; };

/** Everybody else's keyboards, out of meetup.js's stops. */
export const others = (list) => list.filter((s) => s.kind === 'board' && s.id !== 'you');
