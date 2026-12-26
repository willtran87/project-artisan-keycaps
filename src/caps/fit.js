// Which keys of a keyboard a cap goes on, in words for the player. sizes.js has the rules.

import { seatOf } from '../gear/boards/boards.js';
import { sizeOfCap } from './caps.js';
import { OFF_ROW, atHome, placesFor, stemFits } from './sizes.js';

const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
/** Some of a list of names, joined the way you would say them. */
const say = (names, last) => {
  const all = [...new Set(names)], some = all.length > 3 ? [...all.slice(0, 2), `${all.length - 2} more`] : all;
  return some.length < 2 ? some.join('') : `${some.slice(0, -1).join(', ')} ${last} ${some.at(-1)}`;
};

/** How many caps a keyboard has room for in its zones, as in "12 places, 11 big keys". */
export const roomOn = ({ small, wide }) => `${count(small, 'place')}${wide ? `, ${count(wide, 'big key')}` : ''}`;

/** How many of them are taken, as in "5 of 12 places, 1 of 11 big keys filled". Big keys and the keys outside the zones are only counted if there is something on one. */
export function filledOn(board, { small, wide }) {
  const on = (from, to) => board.slice(from, to).filter(Boolean).length, big = on(small, small + wide), others = on(small + wide);
  return `${on(0, small)} of ${count(small, 'place')}${big ? `, ${big} of ${count(wide, 'big key')}` : ''}${others ? `, ${count(others, 'other key')}` : ''} filled`;
}

/**
 * What to say about the size and the stem of a cap on this keyboard: { u, topre, on, good, text, short, none }, where `on` are the
 * places it goes on and `good` says whether one of them is in the row it was made for. `none` is there if it goes nowhere, and says
 * why in a few words. Nothing for an ordinary 1u cap, which goes on any key but the big ones.
 */
export function fitOf(cap, layout) {
  const size = sizeOfCap(cap), { u, topre } = size, on = placesFor(size, layout);
  if (!stemFits(size, layout)) return { u, topre, on, good: false, text: `${u === 1 ? '' : `${u}u wide, with a `}Topre stem. It only goes on a Topre keyboard, and yours isn't one.`, short: `${u === 1 ? '' : `${u}u, `}Topre stem. Not for your keyboard`, none: 'Needs a Topre keyboard' };
  if (u === 1) return topre ? { u, topre, on, good: true, text: 'Topre stem, and so has your keyboard', short: 'Topre stem. It fits yours' } : null;
  const home = on.filter((slot) => atHome(size, layout.seats[slot])), names = (list) => list.map((slot) => seatOf(layout, slot).name);
  if (!on.length) return { u, on, good: false, text: `${u}u wide. No key on your keyboard is.`, short: `${u}u. You have no key for it.`, none: `No ${u}u key on your keyboard` };
  if (home.length) return { u, on, good: true, text: `${u}u wide, for your ${say(names(home), 'or')}`, short: `${u}u, for ${new Set(names(home)).size > 2 ? `${home.length} of your keys` : say(names(home), 'or')}` };
  return { u, on, good: false, text: `${u}u wide, but made for another row. On your ${say(names(on), 'or')} it shows ${Math.round(OFF_ROW * 100)}% less.`, short: `${u}u. ${Math.round(OFF_ROW * 100)}% less on ${say(names(on), 'or')}` };
}

const KEYS = { space: 'Space', 4: 'Backspace', 3: 'Tab', 1: 'Shift', 0: 'Ctrl' };
/** What to call one of the sizes a design is sold in. The key is only named if there is another of the same width. */
export const sizeName = ({ u, row }, all) => `${u}u${all.filter((s) => s.u === u).length > 1 && row !== undefined ? ` ${KEYS[row] ?? (u === 1.75 ? 'Caps' : 'Enter')}` : ''}`;
