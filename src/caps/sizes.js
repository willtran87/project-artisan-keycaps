// How wide each cap is, and which keys it goes on. No DOM, no pictures and no season rules in here.
//
// Key sizes are counted in units, written u: 1u is a letter key, and a pitch of 19.05 mm. The width
// of a cap comes from what its maker called it in the archive, as in "Sakura -2.25u (enter) / SA", or
// from its sculpt, for one that was only ever made in one size. For a few whose names say nothing it was
// measured in their photos (SEEN). Anything else is 1u.
//
// Two things decide whether a cap goes on a key:
//
//   1. It has to be exactly as wide as the key. A 1.75u cap on a 2.25u key leaves a hole beside it.
//   2. It should be from the same row. Most profiles lean and stand differently in every row, so a cap
//      made for Enter fits on left Shift, but it leans the wrong way there. It counts for less.
//
// A 1u cap goes on any 1u key: nearly everybody puts those wherever they look best.
//
// And one thing more, for the few caps that were only made with a Topre stem, which have `topre` in their size
// (caps.js puts it there, from stems.js): those only go on the keys of a Topre keyboard. The other way round there
// is no such rule. The slider under a Topre key can be swapped for one with a cross on it, a key at a time, and
// people do that for their artisans.
//
// Where that comes from is in research_notes/Keyboards, switches and deskmats/Key sizes.md.

import { FACTS } from '../../data/found.js';

/** The widths of keys that keyboards and makers use. */
export const WIDTHS = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.75, 3, 6, 6.25, 6.5, 7];

/** Half the width of a cap at its foot, in the units of sdf.js, where a 1u cap is 1. The gap between two keys stays the same, so a 2u cap is a little more than twice as wide. */
export const halfOf = (u) => 1 + (u - 1) * 1.0533;
/** How far a picture has to reach from the middle to have room for a cap this wide from every side. */
export const viewOf = (half) => (half === 1 ? 1.58 : Math.hypot(half, 1) + 1.58 - Math.SQRT2);

/** How much of its Presence a cap loses on a key of another row than the one it was made for. */
export const OFF_ROW = 0.25;

/**
 * Sculpts that were only made in one size other than 1u, by archive id, and the row if there is only one it can be for.
 * SCULPTS says the same of the ones that have been modelled.
 */
export const CAST = {
  // Space bars. A split one comes with the short keys between its halves, and stands here for the longer half.
  kfcb95ecd: { u: 6.25, row: 'space' }, kf22dff90: { u: 6.25, row: 'space' }, k7dc36099: { u: 6.25, row: 'space' }, kdb7daf13: { u: 6.25, row: 'space' }, k4f872987: { u: 2.75, row: 'space' }, k6843d859: { u: 2.75, row: 'space' }, k6d586f44: { u: 6, row: 'space' },
  kbb450ec7: { u: 6.25, row: 'space' }, k4cdce4fe: { u: 6.25, row: 'space' }, k9448246c: { u: 6.25, row: 'space' },
  // One key each.
  k5e765772: { u: 2, row: 4 }, k8302508d: { u: 2, row: 4 }, k872e6008: { u: 2.25, row: 2 }, k453b516f: { u: 2.25, row: 2 }, k3b095ec7: { u: 2.25, row: 2 }, ka154b65: { u: 1.75, row: 2 }, k50ac3013: { u: 1.75, row: 2 },
  // Sold for any key of that width.
  k1b59d35b: { u: 2, row: 4 }, k895d1ab2: { u: 2 }, k1cdc721e: { u: 2.25, row: 2 }, kf1eb7078: { u: 2.25 }, k91271c93: { u: 2.25 }, kb33499f2: { u: 2.25 }, kb9d77b9c: { u: 2.25 }, k54aa99: { u: 2.25 }, k1f1a5471: { u: 2.25 },
  k59e5b9fe: { u: 2.25 }, k3af05dfd: { u: 2.25 }, k24924dbb: { u: 2.25 }, kde7f5099: { u: 2.25 },
  k8bc21fe3: { u: 1.25 }, k3543647f: { u: 2 }, kac800060: { u: 2 }, k2c878415: { u: 2 }, kd168bb3c: { u: 2.25 }, k217bf964: { u: 2.25 }, k124ed6da: { u: 2.25 }, k8f99c936: { u: 2.25 }, kbad41469: { u: 2.25 },
};

for (const id in FACTS) if (FACTS[id].u) CAST[id] = { u: FACTS[id].u, ...(FACTS[id].row !== undefined && { row: FACTS[id].row }) };

/** Single colorways that their photos show on a wide key, though their names don't say so. */
const all = (names, size) => Object.fromEntries(names.map((name) => [name, size])), HOSTS = ['Holy', 'Sinful', 'Ethereal', 'Fallen'];
export const SEEN = {
  k2ce49793: { 'American Glory': { u: 2.25 } },
  k124afed6: { ...all(HOSTS.map((h) => `${h} Cherubim`), { u: 2.25 }), ...all(HOSTS.map((h) => `${h} Sword of Spirit`), { u: 6.25, row: 'space' }) },
  k3bcc0c17: all(['Commander McCthulhu', 'Voltage McCthulhu', 'Neonium McCthulhu', 'Commander McMjolnirr', 'Voltage McMjolnir', 'Neonium McMjolnir'], { u: 2.25 }),
  k705b426e: { 'Unnamed 1': { u: 2 } }, kc50abbb: { Kraken: { u: 2.25 } }, k68e39519: { 'Unnamed 70': { u: 2 } }, k237d7096: { 'Ghetto Blaster/Jukebox': { u: 2 } },
  kb94c1f72: { ...all(['Aluminum', 'Antique Silver', 'Brass', 'Bronze'], { u: 2.25 }), 'First Flame (Proto)': { u: 6, row: 'space' } },
};

/** Rows are counted from the bottom, where a space bar is not like the keys beside it. */
export const ROWS = { space: 'the space bar', 0: 'the bottom row', 1: 'the Shift row', 2: 'the home row', 3: 'the Tab row', 4: 'the number row', 5: 'the F-row' };

const WORDS = [[/space ?bar|\bspace (sa|droplet|cherry)\b/i, 'space'], [/back ?space/i, 4], [/\btab\b/i, 3], [/caps ?lock/i, 2], [/\benter\b/i, 2], [/\bshift\b/i, 1], [/\b(ctrl|alt)\b/i, 0]];
/** Profiles that are the same in every row. */
const LEVEL = /droplet|naked|cubic/i;
/** Makers who sell one design in many sizes. In anybody else's names, a "Blue Shift" is a colour. */
const SIZED = new Set(['Jelly Key']);
/** A key that is always the same size, for names that say which key it is but not how wide. */
const USUAL = { space: 6.25, 4: 2, 3: 1.5, 2: 2.25, 1: 2.25, 0: 1.25 };

/** What a name says about the size of the cap: { u, row }, where `row` is only there if it is for one row. */
export function readSize(name, sized = false) {
  // "Alpine 4 U" is no size and neither is "Fubsy <3 U", so only widths that exist count. A space bar that is offered in a few sizes is the first of them.
  const text = name.replace(/(\d),(\d\d?) ?u\b/gi, '$1.$2u'), said = [...text.matchAll(/(?<![\w<]|\d\.)(\d(?:\.\d+)?) ?u\b/gi)].map((m) => Number(m[1]));
  if (sized && !said.length) said.push(...[...text.matchAll(/(?<=[-/] )(\d\.\d+)(?= [-/])/g)].map((m) => Number(m[1])));
  const u = said.find((w) => WIDTHS.includes(w)), rows = [...new Set(WORDS.filter(([word]) => word.test(text)).map(([, row]) => row))], one = rows.length === 1 && (u || sized);
  const wide = u ?? (one ? USUAL[rows[0]] : 1);
  return { u: wide, ...(wide !== 1 && one && !LEVEL.test(text) && { row: rows[0] }) };
}

const sizes = new Map(), ONE = { u: 1 };
/** The size of a cap, by its sculpt, the name of its colorway and its maker. An invented colorway has a name that says nothing about it. */
export function sizeOf(id, name = '', maker = '', rolled = false) {
  if (CAST[id]) return CAST[id];
  if (rolled) return ONE;
  if (SEEN[id]?.[name]) return SEEN[id][name];
  let known = sizes.get(id);
  if (!known) sizes.set(id, known = new Map());
  let size = known.get(name);
  if (!size) { const sized = SIZED.has(maker); known.set(name, size = sized || /\d ?u\b/i.test(name) ? readSize(name, sized) : ONE); }
  return size;
}

// Words that say which key a cap is for, or its profile, and nothing about the design.
const PLAIN = /\b(gem(?= profile)|sa|oem|cherry|droplet|naked|cubic|profiles?|r ?\d|row ?\d|space ?bars?|space|left|right|shift|e ?nter|tab|back ?space|caps ?lock|ctrl|alt|keycaps?)\b/gi;
/** The design that a cap shares with the ones for other keys, so that "Sakura -1u" and "Sakura -6.25u (spacebar)" are both "Sakura". */
export const designOf = (name) => name.replace(/\([^)]*\)/g, (s) => (/[^\W\d_]{2}/.test(s.replace(PLAIN, '')) ? s : ' ')).replace(/\d*[.,]?\d+ ?u\b/gi, ' / ').split(/ [-–] ?|[/,]| -(?=\d)/)
  .map((s) => s.trim().replace(/\s*[-–.]$/, '')).filter((s) => /[^\W\d_]/.test(s.replace(PLAIN, ''))).join(', ') || name;

/** The profile a name says the cap has, if it does. */
export const profileOf = (name) => name.match(/\b(sa|oem|cherry|droplet|naked|cubic|gem(?= profile))\b/i)?.[0].toLowerCase() ?? '';

/** What a maker asks for a cap this wide, against a 1u one: Jelly Key sold a 1u at $55, a 2.25u at $73 and a 6.25u at $99. Bigger caps are noticed that much more, too. */
const COST = [[1, 1], [1.25, 1.055], [1.5, 1.13], [1.75, 1.18], [2, 1.24], [2.25, 1.33], [6.25, 1.8], [7, 1.87]];
export function bulkOf(u) {
  const i = Math.max(1, COST.findIndex(([w]) => w >= u)), [a, p] = COST[i - 1], [b, q] = COST[i];
  return p + ((q - p) * (u - a)) / (b - a);
}

// --- keys ------------------------------------------------------------------------------------------

/** Does a cap with this stem go on this keyboard, or on this key? Both say `topre` if they are. */
export const stemFits = (size, on) => !size.topre || !!on.topre;
/** Does a cap of this size go on this key, which is one from boards.js? */
export const goesOn = (size, key) => size.u === key.w && stemFits(size, key);
/** Is it from the row it was made for? A cap that isn't for any row in particular is at home everywhere. */
export const atHome = (size, key) => size.row === undefined || size.row === key.row;
/** The places on a keyboard that a cap goes on, the ones it was made for first. */
export const placesFor = (size, layout) => layout.seats.flatMap((key, slot) => (goesOn(size, key) ? [slot] : [])).sort((a, b) => atHome(size, layout.seats[b]) - atHome(size, layout.seats[a]) || a - b);
