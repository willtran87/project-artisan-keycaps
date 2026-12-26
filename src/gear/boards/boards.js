// Keyboards by layout: which keys each one has, and which of them people look at first.
//
// An artisan goes on any key that is as wide as it is. Some keys belong to a zone, where caps
// can make a set. The trade there is always the same: a big keyboard has zones for more caps,
// and a small one makes every zone count for more. No DOM and no season rules in here.
//
// Every key wider than 1u can hold an artisan too, if there is one of exactly its width: those are
// the zone called `big`, and each layout has the ones its keys give it. sizes.js knows about caps.
// All the 1u keys that are left are the zone called `rest`. There are no sets there.

import { WIDTHS } from '../../caps/sizes.js';

export const letters = (s, kind = 'alpha') => [...s].map((c) => [c, 1, kind]);
export const mod = (width = 1, legend = '') => [legend, width, 'mod'];
export const at = (zone, legend, kind = 'alpha') => [legend, 1, kind, zone];           // a key that belongs to a zone
export const ESC = at('esc', 'Esc', 'accent'), mods = (names, width = 1) => names.map((name) => mod(width, name));

// Rows most of the keyboards share. Each is 15 keys wide once its last key is on it.
export const WASD = [[...letters('Q'), at('wasd', 'W'), ...letters('ERTYUIOP[]')], [at('wasd', 'A'), at('wasd', 'S'), at('wasd', 'D'), ...letters('FGHJKL:\'')]];
export const NUMBERS = [...letters('1234567890-='), mod(2, 'Backspace')], TAB = [mod(1.5, 'Tab'), ...WASD[0], ['\\', 1.5, 'alpha']], CAPS = [mod(1.75, 'Caps Lock'), ...WASD[1], ['Enter', 2.25, 'accent']];
export const SHIFT = [mod(2.25, 'Shift'), ...letters('ZXCVBNM,./')], THUMB = [...mods(['Control', 'Code', 'Alt'], 1.25), ['', 6.25, 'alpha']];
export const UP = at('arrows', '↑', 'mod'), ACROSS = ['←', '↓', '→'].map((c) => at('arrows', c, 'mod'));

/**
 * rows   each key as [legend, width, kind, zone]. A bare number is a gap that wide
 * zones  what the places are called, in the order their slots are numbered
 * boost  what the Clout of every zone is multiplied by
 * price  what one costs, shipping included. The 75% has none: it used to be what you start with, and isn't sold
 * close  your board as it is drawn beside the page: slot numbers, stock keys, a gap (null) or nothing at all ('.').
 *        Of two keys with the same name, it is the one on that side of the gap
 */
const PLANS = {
  75: {
    name: '75%', price: 0, boost: 1, about: 'A bit of everything, packed tight.',
    zones: { wasd: 'WASD', arrows: 'Arrows', frow: 'F-row', esc: 'Esc' },
    rows: [
      [ESC, at('frow', 'F1'), at('frow', 'F2'), at('frow', 'F3'), ['F4', 1], ...['F5', 'F6', 'F7', 'F8'].map((f) => mod(1, f)), ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1], ...mods(['Print', 'Ins', 'Del'])],
      [...letters('`'), ...NUMBERS, mod(1, 'Home')], [...TAB, mod(1, 'PgUp')], [...CAPS, mod(1, 'PgDn')], [...SHIFT, mod(1.75, 'Shift'), UP, mod(1, 'End')], [...THUMB, ...mods(['Alt', 'Fn', 'Ctrl']), ...ACROSS],
    ],
    close: [[11, '1', '2', null, 8, 9, 10], ['Q', 0, 'E', null, 'Shift', 4, 'End'], [1, 2, 3, null, 5, 6, 7]],
  },
  40: {
    name: '40%', price: 80, boost: 1.55, about: 'Four places. Everything else is on a layer you have to remember.',
    zones: { thumbs: 'Thumb keys', esc: 'Esc' },
    rows: [
      [ESC, ...letters('QWERTYUIOP'), mod(1, 'Backspace')], [mod(1, 'Tab'), ...letters('ASDFGHJKL:'), ['Enter', 1, 'accent']], [mod(1, 'Shift'), ...letters('ZXCVBNM,./'), mod(1, 'Shift')],
      [...mods(['Ctrl', 'Code', 'Alt', 'Fn']), ['', 2, 'alpha'], at('thumbs', '', 'mod'), at('thumbs', '', 'mod'), at('thumbs', '', 'mod'), ...mods(['Alt', 'Code', 'Ctrl'])],
    ],
    close: [[3, 'Q', 'W', null, 'O', 'P', 'Backspace'], ['Tab', 'A', 'S', null, 'L', ':', 'Enter'], ['Shift', 'Z', 'X', null, 0, 1, 2]],
  },
  60: {
    name: '60%', price: 90, boost: 1.5, about: 'No arrows and no F-row, so every cap gets looked at.',
    zones: { wasd: 'WASD', esc: 'Esc' },
    rows: [[ESC, ...NUMBERS], TAB, CAPS, [...SHIFT, mod(2.75, 'Shift')], [...THUMB, ...mods(['Alt', 'Code', 'Fn', 'Control'], 1.25)]],
    close: [[4, '1', '2', null, '0', '-', '='], ['Q', 0, 'E', null, 'P', '[', ']'], [1, 2, 3, null, 'L', ':', '\'']],
  },
  65: {
    name: '65%', price: 120, boost: 1.25, about: 'A 60% that kept its arrows.',
    zones: { wasd: 'WASD', arrows: 'Arrows', esc: 'Esc' },
    rows: [[ESC, ...NUMBERS, mod(1, 'Del')], [...TAB, mod(1, 'PgUp')], [...CAPS, mod(1, 'PgDn')], [...SHIFT, mod(1.75, 'Shift'), UP, mod(1, 'End')], [...THUMB, ...mods(['Alt', 'Fn', 'Ctrl']), ...ACROSS]],
    close: [[8, '1', '2', null, '=', 'Backspace', 'Del'], ['Q', 0, 'E', null, 'Shift', 4, 'End'], [1, 2, 3, null, 5, 6, 7]],
  },
  alice: {
    name: 'Alice', price: 160, boost: 1.25, about: 'Split and tilted to follow your arms, with extra keys down the left.',
    zones: { wasd: 'WASD', macros: 'Macros', esc: 'Esc' },
    tilt: 0.09,
    rows: [
      [ESC, 0.25, ...letters('`123456'), 1.25, ...letters('7890-='), mod(2, 'Backspace')],
      [at('macros', 'M1', 'mod'), 0.25, mod(1.5, 'Tab'), ...letters('Q'), at('wasd', 'W'), ...letters('ERT'), 1.25, ...letters('YUIOP[]'), ['\\', 1.5, 'alpha']],
      [at('macros', 'M2', 'mod'), 0.25, mod(1.75, 'Caps Lock'), at('wasd', 'A'), at('wasd', 'S'), at('wasd', 'D'), ...letters('FG'), 1.25, ...letters('HJKL:\''), ['Enter', 2.25, 'accent']],
      [at('macros', 'M3', 'mod'), 0.25, mod(2.25, 'Shift'), ...letters('ZXCVB'), 0.25, ...letters('BNM,./'), mod(2.75, 'Shift')],
      [1.25, mod(1.5, 'Control'), 1, mod(1.25, 'Alt'), ['', 2.25, 'alpha'], 1.75, ['', 2.75, 'alpha'], mod(1.25, 'Alt'), 3, mod(1.5, 'Control')],
    ],
    close: [[7, '`', '1', '2', '3', null, '8', '9', '0'], [4, 'Tab', 'Q', 0, 'E', null, 'U', 'I', 'O'], [5, 'Caps Lock', 1, 2, 3, null, 'J', 'K', 'L'], [6, 'Shift', 'Z', 'X', 'C', null, 'N', 'M', ',']],
  },
  tkl: {
    name: 'TKL', price: 150, boost: 1.1, about: 'Full size without the number pad. Room for nearly everything you own.',
    zones: { wasd: 'WASD', arrows: 'Arrows', frow: 'F-row', nav: 'Nav keys', esc: 'Esc' },
    rows: [
      [ESC, 1, ...['F1', 'F2', 'F3', 'F4'].map((f) => at('frow', f)), 0.5, ...['F5', 'F6', 'F7', 'F8'].map((f) => mod(1, f)), 0.5, ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1], 0.25, ...mods(['Print', 'Lock', 'Pause'])],
      [...letters('`'), ...NUMBERS, 0.25, ...['Ins', 'Home', 'PgUp'].map((n) => at('nav', n, 'mod'))],
      [...TAB, 0.25, ...['Del', 'End', 'PgDn'].map((n) => at('nav', n, 'mod'))],
      CAPS, [...SHIFT, mod(2.75, 'Shift'), 1.25, UP], [...THUMB, ...mods(['Alt', 'Code', 'Fn', 'Control'], 1.25), 0.25, ...ACROSS],
    ],
    close: [[18, 8, 9, 10, 11, null, 12, 13, 14], ['Q', 0, 'E', 'R', 'T', null, 15, 16, 17], [1, 2, 3, 'F', 'G', null, '.', 4, '.'], ['Z', 'X', 'C', 'V', 'B', null, 5, 6, 7]],
  },
};

export const FIRST = '75';                             // what is drawn wherever it is no keyboard in particular, and what seasons used to start with

/** Work out where every key is, and which slot of the board it holds. `gaps` says how much room there is above some of the rows. */
/**
 * Answers with its `keys`, its `zones`, how many `places` there are for artisans, and the key each of them is on (`seats`). The first `small`
 * of those are the 1u keys in the zones, then come the `wide` ones, and the rest of the 1u keys are last.
 */
export function build(id, { rows, zones, close = [], tilt = 0, gaps = {}, ...rest }) {
  let down = 0;
  const keys = [], w = Math.max(...rows.map((row) => row.reduce((a, k) => a + (typeof k === 'number' ? k : k[1]), 0)));
  rows.forEach((row, n) => {
    down += gaps[n] ?? 0;
    const up = rows.length - 1 - n;                                 // rows are counted from the bottom, because that is where every keyboard has the same ones
    let x = 0, y = n + down, right = false;                          // whether this key comes after the letters
    for (const k of row) {
      if (typeof k === 'number') { x += k; continue; }
      const [legend, wide, kind, zone, low = 0] = k;     // `low` is for arrows that sit a little below their row
      // Both halves of a tilted keyboard dip towards the middle. Its keys stay upright and step down instead.
      const inward = x < 1 ? 0 : x + wide / 2 < w / 2 ? x - 1.25 : w - x - wide;
      keys.push({ legend, w: wide, kind: kind ?? 'alpha', zone: zone ?? (wide > 1 && WIDTHS.includes(wide) ? 'big' : undefined), row: up === 0 && legend === '' && wide > 1 ? 'space' : up, right, x, y: y + low + Math.round(Math.max(0, inward) * tilt * 16) / 16 });
      x += wide;
      right ||= (kind ?? 'alpha') === 'alpha';
    }
  });
  const beside = close.map((row) => row.map((i, n) => (typeof i !== 'string' || i === '.' ? i : keys[n < row.indexOf(null) ? 'find' : 'findLast']((k) => k.legend === i))));
  let slot = 0;
  const number = (zone, name) => ({ id: zone, name, slots: keys.filter((k) => k.zone === zone).map((k) => (k.slot = slot++)) });
  const groups = Object.entries(zones).map(([zone, name]) => number(zone, name)), small = slot, big = number('big', 'Big keys'), zoneOf = [];
  // Saved seasons know a place by its number, so the big keys come after the ones that used to be all there was, and the other keys after
  // those. The ones in the corners and along the edges are first, because that is where people put a cap before they put one on a letter.
  const others = keys.filter((k) => k.slot === undefined && k.w === 1).sort((a, b) => (a.kind === 'alpha') - (b.kind === 'alpha')), other = { id: 'rest', name: 'Other keys', slots: others.map((k) => { k.zone = 'rest'; return (k.slot = slot++); }) };
  // Esc is still the zone that everybody looks at last.
  groups.splice(groups.findIndex((z) => z.id === 'esc'), 0, ...[big, other].filter((z) => z.slots.length));
  groups.forEach((z, i) => z.slots.forEach((s) => { zoneOf[s] = i; }));
  const seats = Array(slot);
  for (const k of keys) if (k.slot !== undefined) seats[k.slot] = k;
  return { id, ...rest, close: beside, w, h: Math.max(...keys.map((k) => k.y)) + 1, keys, zones: groups, places: slot, small, wide: big.slots.length, seats, zoneOf };
}

export const LAYOUTS = Object.fromEntries(Object.entries(PLANS).map(([id, plan]) => [id, build(id, plan)]));

/** Every layout, smallest first. */
export const SIZES = ['40', '60', '65', '75', 'alice', 'tkl'];

/** Real keyboards, by their id. realboards.js puts them here, because it needs `build` to make them. */
const REAL = {};
export const addReal = (id, layout) => { REAL[id] = layout; };

/** Any layout by its id, whether it is one of the game's own or that of a real keyboard. */
export const layoutCalled = (id) => LAYOUTS[id] ?? REAL[id];

/** The keyboard in use. Seasons saved before there was a choice all have the first one. Other people's come with theirs. */
export const layoutOf = (S) => S.built?.layout ?? layoutCalled(S.layout) ?? LAYOUTS[FIRST];

// What it says on the keys that hold artisans, seen up close, and how to say it out loud.
const MARKS = { wasd: ['W', 'A', 'S', 'D'], arrows: ['↑', '←', '↓', '→'], frow: ['F1', 'F2', 'F3', 'F4'], nav: ['INS', 'HM', 'PU', 'DEL', 'END', 'PD'], macros: ['M1', 'M2', 'M3'], thumbs: ['', '', ''], esc: ['ESC'] };
const SPOKEN = { arrows: ['Up', 'Left', 'Down', 'Right'], nav: ['Insert', 'Home', 'Page up', 'Delete', 'End', 'Page down'], macros: ['First macro', 'Second macro', 'Third macro'], thumbs: ['First thumb key', 'Second thumb key', 'Third thumb key'], esc: ['Esc'] };

const KNOWN = { Ins: ['INS', 'Insert'], Home: ['HM', 'Home'], PgUp: ['PU', 'Page up'], Del: ['DEL', 'Delete'], End: ['END', 'End'], PgDn: ['PD', 'Page down'], Tab: ['TAB', 'Tab'], ...Object.fromEntries(['F1', 'F2', 'F3', 'F4'].map((f) => [f, [f, f]])) };

const BIG = { '\\': 'Backslash', '': 'Blank key' };
/** The same for the other keys, whose legends are mostly what you call them. */
const PLAIN = { ...BIG, '`': 'Backtick', '-': 'Minus', '=': 'Equals', '[': 'Left bracket', ']': 'Right bracket', ':': 'Semicolon', ';': 'Semicolon', '\'': 'Quote', ',': 'Comma', '.': 'Full stop', '/': 'Slash', '*': 'Asterisk', '+': 'Plus', Ins: 'Insert', Del: 'Delete', PgUp: 'Page up', PgDn: 'Page down', Print: 'Print screen', Lock: 'Scroll lock', '↑': 'Up arrow', '←': 'Left arrow', '↓': 'Down arrow', '→': 'Right arrow' };

/** A slot's zone, its legend up close and its name. */
export function seatOf(layout, slot) {
  const zone = layout.zones[layout.zoneOf[slot]], i = zone.slots.indexOf(slot), { legend, right, row } = layout.seats[slot];
  if (zone.id === 'big') {
    const word = row === 'space' ? 'Space bar' : BIG[legend] ?? legend, twins = layout.seats.filter((k) => k.zone === 'big' && k.legend === legend && k.row === row);
    // Two halves of a space bar are both among the letters, so what counts is which of them comes first.
    const side = twins.length < 2 ? '' : twins.length > 2 || row === 'space' ? ['Left ', 'Right '][twins.indexOf(layout.seats[slot])] ?? '' : right ? 'Right ' : 'Left ';
    return { zone: 'big', mark: row === 'space' ? '' : legend, name: side + (side && row === 'space' ? 'space bar' : word) };
  }
  if (zone.id === 'rest') {
    const word = PLAIN[legend] ?? legend, twins = layout.seats.filter((k) => k.zone === 'rest' && k.legend === legend);
    return { zone: 'rest', mark: legend, name: !twins.some((k) => k.right !== right) ? word : /^[\d.*/+-]$/.test(legend) ? (right ? `${word} on the number pad` : word) : `${right ? 'Right' : 'Left'} ${word}` };
  }
  const mark = MARKS[zone.id][i];
  // Real keyboards have their page keys in other places, and some of the ones down the left of an Alice are called something else.
  if (/^(nav|macros|esc)$/.test(zone.id) && KNOWN[legend]) return { zone: zone.id, mark: KNOWN[legend][0], name: KNOWN[legend][1] };
  return { zone: zone.id, mark, name: SPOKEN[zone.id]?.[i] ?? mark };
}
