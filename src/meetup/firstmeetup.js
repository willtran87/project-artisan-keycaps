// Your first meetup, on the Saturday before week 1: where it is, what everybody else has
// brought, the one cap that they all go and look at, and the number on your ticket.
// opening.js tells the story of it. None of it is in the season, and there is no DOM in here.

import { dice, hash } from '../season/chance.js';
import { colorwayOf, makerName, sculptName } from '../caps/caps.js';
import { LAYOUTS, seatOf } from '../gear/boards/boards.js';
import { KEYSETS } from '../gear/keysets/keysets.js';
import { MATS } from '../gear/mats/deskmats.js';
import { STARTER } from '../gear/deskgear.js';
import { REALS, worksOf } from '../gear/boards/realboards.js';
import { bodyOf } from './hall/hall-boards.js';
import { painted } from './meetup.js';
import { planOf } from './hall/hall-map.js';
import { venueOf } from './hall/venues.js';

/** A sculpt as it is shown when nobody is selling it: in the first of its colorways. */
export const sample = (sculpt, i = 0) => ({ sculpt, cw: { real: 0 }, name: sculptName(sculpt), uid: `want${i}` });

/** Where Esc is on a keyboard. */
export const escOf = (layout) => layout.keys.find((k) => k.slot !== undefined && seatOf(layout, k.slot).zone === 'esc');

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), apart = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
/** How far the nearest of a set's own keys is from a cap in colour. */
export const standsOut = (set, cap) => { const body = bodyOf(colorwayOf(cap)); return Math.min(...[set.alpha, set.mod].map(([face]) => apart(face, body))); };

/** A keyboard you can lean in over: Esc is in its corner, without a screen or a row of lights above it. It isn't the one you brought, either. */
const cornered = (b) => b.size === '75' && b.id !== STARTER.id && b.works.rim[1] <= 12 && escOf(b.layout)?.x < 1;

/** Somebody's keyboard with one artisan on it, where Esc should be. The set is one of the ten it stands out from most, because it is what everyone is looking at. */
function busiest(cap, d) {
  const sets = Object.values(KEYSETS).filter((k) => !k.plain && !k.generic).sort((a, b) => standsOut(b, cap) - standsOut(a, cap) || (a.id < b.id ? -1 : 1));
  const built = d.pick(Object.values(REALS).filter(cornered)), finish = d.pick(built.colours), set = d.pick(sets.slice(0, 10));
  const board = Array(built.layout.places).fill(null);
  board[escOf(built.layout).slot] = cap.uid;
  return { layout: '75', built, shell: finish.hex, works: worksOf(built, finish), mat: d.pick(Object.values(MATS)).id, caps: [cap], board, keysets: [{ uid: 1, id: set.id, value: set.resale, shine: 1 }], worn: 1 };
}

/** What lies on one of the other tables, as hall-boards.js paints it. */
function another(d, colours) {
  const layout = LAYOUTS[d.pick(['75', '65', '60', 'alice', 'tkl'])], finish = d.pick(d.pick(Object.values(REALS)).colours);
  return { layout, set: d.pick(Object.values(KEYSETS).filter((k) => !k.plain)), shell: finish.hex, mat: d.pick(Object.values(MATS)).colours[0], caps: Array.from({ length: layout.places }, (_, i) => (i < layout.small && d.odds(0.3) ? d.pick(colours) : null)) };
}

let made = { seed: null };
/**
 * The evening, the same one every time for the same season.
 * venue   which of VENUES it is. You go back there in week 1
 * cap     the one everybody goes to look at. It is the season's most wanted sculpt, and the first on your list
 * star    the keyboard it is on, as season.js would have it      ticket   your number, as text
 * tables  what is on the plan's `boards`. Yours is empty, because you have only just come in
 */
export function firstMeetup({ seed, makers, tour }) {
  if (made.seed === seed && made.of === makers[0]) return made;
  const d = dice(hash(`${seed}/first`)), venue = venueOf({ tour, week: 1 }), cap = sample(makers[0]), star = busiest(cap, d), colours = makers.map((m) => bodyOf(colorwayOf(sample(m))));
  const tables = planOf(venue).boards.map(({ id }) => (id === 'you' ? null : id === 'star' ? painted(star, star.shell) : another(d, colours)));
  return (made = { seed, of: makers[0], venue, cap, maker: makerName(cap.sculpt), star, tables, ticket: String(d.int(102, 987)) });
}
