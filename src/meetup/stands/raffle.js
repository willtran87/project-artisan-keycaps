// The raffle at every meetup. Everybody gets one free ticket at the door, and then the
// numbers are called. On some evenings you can earn another one or two: see hunt.js. No DOM in here. season.js deals the prizes.
//
// Every ticket is as likely as any other, and which ones win is settled by the season's
// seed, so reloading changes nothing.

import { dice, hash, rng } from '../../season/chance.js';

/**
 * What there is to win in each size of venue, the smallest prize first: that is the
 * order they are drawn in. There are always at least three. `others` is how many other
 * people have come, with a ticket each.
 *   cash   how many dollars
 *   cap    how big a run it is from
 *   most   the most that cap, or a keycap set, may be worth, so that one lucky number doesn't make a season
 */
const POOLS = {
  1: { others: [14, 19], prizes: [{ cash: 20 }, { cap: 25, most: 110 }, { cap: 10, most: 160 }] },
  2: { others: [24, 31], prizes: [{ cash: 25 }, { cap: 25, most: 110 }, { set: true, most: 170 }, { cap: 10, most: 160 }] },
  3: { others: [34, 42], prizes: [{ cash: 35 }, { cap: 25, most: 110 }, { set: true, most: 170 }, { cap: 10, most: 180 }, { cap: 3, most: 260 }] },
  4: { others: [52, 63], prizes: [{ cash: 50 }, { cap: 25, most: 110 }, { set: true, most: 260 }, { cap: 10, most: 180 }, { cap: 3, most: 260 }, { cap: 1, most: 420 }] },
};

/** Set out this week's prizes. `make` has a function for each kind that can't be made up in here. */
export function open(S, size, make) {
  const d = dice(hash(`${S.seed}/${S.week}/door`)), pool = POOLS[size], others = d.int(...pool.others);
  const prizes = pool.prizes.map(({ cash, cap = 10, set, most }) => {
    if (cash) return { kind: 'cash', cash };
    const found = set && make.set(most);
    return found ? { kind: 'set', ...found } : { kind: 'cap', cap: make.cap(cap, most) };
  });
  const first = d.int(101, 840);
  return { week: S.week, first, tickets: others + 1, mine: [first + d.int(0, others)], drawn: 0, prizes };
}

/**
 * Tickets used to be for sale. A raffle saved back then goes on with the tickets it had if
 * its draw has started. Otherwise what you paid comes back, and this returns null: set it out again.
 */
export function convert(S) {
  const { price, others, free, bought, ...door } = S.door;
  if (!door.drawn) { S.cash += bought * price[0]; return null; }
  return { ...door, tickets: others + 1 + bought, mine: [door.first + free, ...Array.from({ length: bought }, (_, i) => door.first + others + 1 + i)] };
}

/** Another ticket for you, with the next number. Before the draw, or it would be too late for the first prizes. */
export function oneMore(door) { door.mine.push(door.first + door.tickets); door.tickets++; }

/** How likely you are to win something. */
export function chance({ tickets, mine, prizes }) {
  let none = 1;
  for (let i = 0; i < prizes.length; i++) none *= Math.max(0, tickets - mine.length - i) / (tickets - i);
  return 1 - none;
}

/** Call the next number. A ticket that has won is out of the drum. The prize it was for, or null if they have all gone. */
export function draw(S) {
  const door = S.door, prize = door?.prizes[door.drawn];
  if (!prize || S.phase !== 'meetup') return null;
  const out = door.prizes.slice(0, door.drawn).map((p) => p.number);
  let least = Infinity;
  for (let n = door.first; n < door.first + door.tickets; n++) {
    const luck = rng(hash(`${S.seed}/${S.week}/draw/${door.drawn}/${n}`))();
    if (luck < least && !out.includes(n)) { least = luck; prize.number = n; }
  }
  prize.mine = door.mine.includes(prize.number);
  door.drawn++;
  if (prize.mine && prize.cash) S.cash += prize.cash;
  return prize;
}

/** What you have won so far. */
export const wins = (door) => door?.prizes.filter((p) => p.mine) ?? [];
/** The same in a few words: "$20, a cap and a keycap set". `still` can leave out what you don't have any more. */
export function haul(door, still = () => true) {
  const won = wins(door).filter(still), caps = won.filter((p) => p.cap).length, cash = won.reduce((a, p) => a + (p.cash ?? 0), 0);
  const words = [cash && `$${cash}`, caps && (caps === 1 ? 'a cap' : `${caps} caps`), won.some((p) => p.kind === 'set') && 'a keycap set'].filter(Boolean), last = words.pop();
  return words.length ? `${words.join(', ')} and ${last}` : last ?? '';
}
