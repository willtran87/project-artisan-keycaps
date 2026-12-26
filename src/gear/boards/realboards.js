// Real keyboards, as people bring them to the meetups: which keys they have and where, what their
// cases are like from every side, and what there is to know about each. No DOM in here.
//
// The facts were looked up one keyboard at a time. research_notes/Keyboards, switches and deskmats/
// says where each of them came from, and what could not be confirmed. Engravings are our own
// drawings after the real ones, and what they show is made simpler.

import { LAYOUTS, addReal, build } from './boards.js';
import { mix } from '../../render/color.js';
import { CAPS, NUMBERS, SHIFT, SPLIT, TAB, TAB_BACK, TILDE, TKL, bars, dots, four, slab, spots, within } from './boardparts.js';
import { MORE } from './moreboards.js';
import { SWITCHES } from '../switches/switches.js';

// --- layouts, written down ------------------------------------------------------------------

// A row is its keys with spaces between them. 'Shift:2.25' is that many keys wide, '|0.5' is a gap, '_' has
// nothing on it, 'v' is for one that sits a quarter of a key low, and '!' marks a thumb key, or one down
// the left of an Alice, that can hold an artisan. '*' is for the key at the top left where there is no Esc. An artisan is one key wide, so there is a little room beside it.
const ZONE = { W: 'wasd', A: 'wasd', S: 'wasd', D: 'wasd', '↑': 'arrows', '←': 'arrows', '↓': 'arrows', '→': 'arrows', F1: 'frow', F2: 'frow', F3: 'frow', F4: 'frow', Esc: 'esc', Ins: 'nav', Home: 'nav', PgUp: 'nav', Del: 'nav', End: 'nav', PgDn: 'nav', M1: 'macros', M2: 'macros', M3: 'macros' };
const NAMES = { wasd: 'WASD', arrows: 'Arrows', frow: 'F-row', nav: 'Nav keys', macros: 'Macros', thumbs: 'Thumb keys', esc: 'Esc' };
/** Which places a keyboard of each size has for artisans, and how many of them there have to be. */
const HOLDS = { 40: ['thumbs', 'esc'], 60: ['wasd', 'esc'], 65: ['wasd', 'arrows', 'esc'], 75: ['wasd', 'arrows', 'frow', 'esc'], alice: ['wasd', 'arrows', 'macros', 'esc'], tkl: ['wasd', 'arrows', 'frow', 'nav', 'esc'] };
const kindOf = (name, w) => (/^(Esc|Enter)$/.test(name) ? 'accent' : name === '' ? (w >= 2 ? 'alpha' : 'mod') : (name.length === 1 && !/[←↑↓→]/.test(name)) || /^F([1-4]|9|1[0-3])$/.test(name) ? 'alpha' : 'mod');

function keysOf(row, holds, size, plain) {
  return row.trim().split(/\s+/).flatMap((word) => {
    if (/^\|[\d.]+$/.test(word)) return [Number(word.slice(1))];
    const [, thumb, low, name, wide] = /^([!*]?)(v?)(.+?)(?::([\d.]+))?$/.exec(word), w = Number(wide ?? 1), legend = name === '_' ? '' : name.replaceAll('_', ' '), zone = thumb === '*' ? 'esc' : thumb ? (size === 'alice' ? 'macros' : 'thumbs') : ZONE[legend];
    const key = (wide) => [legend, wide, kindOf(legend, w), wide === 1 && holds.includes(zone) && !plain.includes(legend) ? zone : undefined, low ? 0.25 : 0];
    return thumb && w > 1 ? [(w - 1) / 2, key(1), (w - 1) / 2] : [key(w)];
  });
}

// --- cases ------------------------------------------------------------------------------------------

/**
 * size    which of the game's sizes it plays as      rows, gaps, tilt   its keys, as in boards.js
 * plain   keys that hold no artisan here, though they do on others of its size
 * kind    what its layout is called, and `note` what is unusual about it
 * colours [name, colour] or [name, colour, colour of the weight]. A weight without a colour takes that one
 * works   its case, as in casework.js
 * weight  what the weight is, in words, or null        below   what you see when you turn it over
 * takes   the switches it can have, for one that doesn't take ordinary ones. With Topre ones, its layout and its keys have `topre`, and `stems` says how ordinary caps go on, if not by swapping the slider
 */
const PLANS = {
  bakeneko60: {
    size: '60', name: 'Bakeneko60', by: 'kkatano and CannonKeys', year: 2021, price: 130,
    kind: '60%', note: 'Plain, so every spare keyset fits', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'],
    made: 'Cast aluminium', kg: 1.1, mount: 'Rubber ring', plate: 'FR4 plate', angle: 6,
    colours: [['Flash Black', '#2b2b2e'], ['Dark Green', '#12403a'], ['Lavender', '#b69fdb'], ['Red', '#a8242f'], ['Mint', '#a6cf97'], ['Pearl White', '#dcdcda']],
    works: { rim: [4.6, 6, 9], front: 18.5, corner: 3, edge: 0.8, sides: slab(18, 5, 12, 12), marks: [{ art: 'cat', size: 1.5, y: 0.5, deep: 0.5 }], feet: dots(9, ...four(0.105, 0.17, 0.895, 0.88)), screws: [] },
    weight: null, below: 'No screws and no weight. There is a cat drawn in the metal, on the wedge that holds it up.',
    story: 'The plate is held in by one big rubber ring and nothing else. The design was free to download first, as a tribute to the Unikorn 60. CannonKeys made it cheap by casting it, and a lot of people stopped looking there.',
    says: 'There are no screws holding it together. I checked twice.',
  },
  unikorn60: {
    size: '60', name: 'Unikorn 60', by: 'TGR and SINGA', year: 2018, price: 278,
    kind: '60%', note: 'Split Backspace and split right Shift', rows: [SPLIT, TAB_BACK, CAPS, `${SHIFT} Shift:1.75 Fn`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 Code:1.25 Control:1.25'],
    made: 'Aluminium', kg: 1.62, mount: 'Rubber ring', plate: 'aluminium or brass plate', angle: 6,
    colours: [['Purple', '#46284f']],
    works: { rim: [4.6, 6, 9], front: 18.5, corner: 2.5, edge: 0.8, sides: slab(18, 5, 10, 9),
      weight: [{ x0: 0.055, y0: 0.13, x1: 0.935, y1: 0.94, form: 'scooped', lean: 9, hex: '#a99d87', finish: 'satin', raise: 0.6, marks: [{ art: 'unicorn', size: 1.5 }, { text: 'TGR', x: 0.09, y: 0.82, size: 0.5 }, { text: 'SINGA', x: 0.89, y: 0.82, size: 0.5 }] }],
      feet: dots(9, ...four(0.055, 0.13, 0.945, 0.925)), screws: spots([0.09, 0.27], [0.91, 0.27], [0.09, 0.8], [0.91, 0.8]) },
    weight: { name: 'Sandblasted brass', about: 'A unicorn, and its two makers\' names' }, below: 'One brass sheet over nearly all of it, held by four screws.',
    story: 'Two Malaysian makers, one rubber ring and a brass unicorn. The Bakeneko was drawn as a tribute to it, so half the keyboards in a room like this are its relatives.',
    says: 'Turn it over. Everybody turns it over.',
  },
  m60a: {
    size: '60', name: 'M60-A', by: 'RAMA WORKS and Wilba', year: 2018, price: 360,
    kind: '60%, HHKB style', note: 'Control where Caps Lock was, and solid corners', rows: ['Esc 1 2 3 4 5 6 7 8 9 0 - = \\ Del', TAB_BACK, 'Control:1.75 A S D F G H J K L : \' Enter:2.25', `${SHIFT} Shift:1.75 Fn`, '|1.5 _ Alt:1.5 _:7 Code:1.5 _ |1.5'],
    made: 'Aluminium, from one block', kg: 1.6, mount: 'The plate is part of the case', plate: null, angle: 8,
    colours: [['Lake', '#1c2740', '#c8aa62'], ['Sage', '#22362c', '#c8aa62'], ['Dusk', '#7a3f45', '#d99a84'], ['Mist', '#b9bbbd', '#d8dce4'], ['Moon', '#55575b', '#5c5a60'], ['Kuro', '#1c1c1e', '#5c5a60']],
    works: { rim: [4.6, 5, 7], front: 19.85, corner: 3, edge: 0.7, sides: [[0, 0.8], [1, 0]],
      plates: [{ on: 'back', x0: 0, x1: 1, z0: 0, z1: 0.75, finish: 'mirror' }], weight: [{ x0: 0.01, y0: 0, x1: 0.99, y1: 0.022, corner: 0.2, finish: 'mirror', raise: 0.2 }],
      marks: [{ art: 'lines', gap: 3, thick: 0.9, deep: 0.3, from: 0.16, to: 0.58 }], feet: [{ x: 0.5, y: 0.062, w: 252, h: 5.5, r: 1 }, { x: 0.5, y: 0.901, w: 252, h: 5.5, r: 1 }], screws: spots(...four(0.04, 0.055, 0.96, 0.92)) },
    weight: { name: 'Mirror brass', about: 'It is the whole back wall' }, below: 'Shallow grooves between two rubber bars. The good part is the edge at the back.',
    story: 'Milled from one block of aluminium, with a mirror for a back wall. A second brass weight could be hidden inside, which took it from 1.6 to 2.3 kilos. You saw this one in other people\'s desk photos for years.',
    says: 'The best side faces the wall. I know.',
  },
  'keycult-2-65': {
    size: '65', name: 'Keycult No. 2/65', by: 'Keycult', year: null, price: 610,
    kind: '65%', note: 'Long space bar and a stepped Caps Lock', rows: [`${NUMBERS} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Control:1.5 Code Alt:1.5 _:7 Control:1.5 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 1.67, mount: 'Gasket sandwich', plate: 'aluminium, brass or polycarbonate plate', angle: 8,
    colours: [['Ocean Gray', '#3a4b54']],
    works: { rim: [5, 6, 9], front: 19.8, corner: 2.5, edge: 1.2, sides: [[0, 0.6], [1, 0]], plates: [{ on: 'back', x0: 0.03, x1: 0.97, z0: 0, z1: 0.55, hex: '#aaa7a9', finish: 'satin' }],
      weight: [{ x0: 0.02, y0: 0, x1: 0.98, y1: 0.97, corner: 1, hex: '#aaa7a9', finish: 'satin', raise: 0.4, marks: [{ art: 'key', size: 1 }] }], feet: bars(20, 4, ...four(0.043, 0.155, 0.957, 0.945)), screws: [] },
    weight: { name: 'The whole bottom', about: 'Aluminium here. The brass one takes it to 2.58 kg' }, below: 'One clean sheet of metal with a small key on it. The screws are hidden.',
    story: 'The first kit Keycult machined in its own workshop. You could not just buy one. You entered a raffle and hoped.',
    says: 'I lost four raffles. Then I won one. I still check for the email.',
  },
  sat75: {
    size: '75', name: 'Satisfaction75', by: 'Andrew Kannan of CannonKeys', year: 2019, price: 400, units: 200,
    kind: '75%', note: 'A screen, a knob, and arrows set a little low', gaps: { 1: 0.25 },
    rows: ['Esc |0.5 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12', TILDE, `${TAB} |0.5 Del`, `${CAPS} |0.5 PgUp`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 PgDn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→ |0.25'],
    made: 'Aluminium', kg: 1.7, kgAbout: 'before switches and caps', mount: 'Top mount on rubber rings', plate: 'brass or FR4 plate', angle: 6,
    colours: [['Deep Ocean Blue', '#3e4c6e'], ['Cloud White', '#e9e7e2'], ['Stormy Grey', '#4a4c50'], ['Pirate Black', '#1d1d1f']],
    works: { rim: [6.3, 5.4, 7], front: 17, corner: 2.5, edge: 0.6, sides: [[0, 1, 0, 0], [1, 0]], seam: -13, curve: [[0, 0], [0.7, 0], [0.86, 4], [1, 12]], smooth: true,
      extras: [{ kind: 'screen', x: 14.5, y: 0.2, w: 1.75, h: 0.55, text: '12:45' }, { kind: 'knob', x: 15.45, y: 1.2, w: 1, h: 1, hex: '#c9c6c0', high: 13 }],
      weight: [{ x0: 0.07, y0: 0, x1: 0.93, y1: 0.27, corner: 0.5, raise: 0.3 }, { x0: 0.13, y0: 0.01, x1: 0.87, y1: 0.25, corner: 0.5, hex: '#c9b273', finish: 'satin', marks: [{ art: 'chest', x: 0.09, size: 1 }, { art: 'trail', x: 0.31, size: 1 }, { art: 'sabre', x: 0.52, size: 1 }, { art: 'trail', x: 0.72, size: 1 }, { art: 'cross', x: 0.91, size: 1 }] }],
      plates: [{ on: 'back', x0: 0.13, x1: 0.87, z0: 0, z1: 0.3, hex: '#c9b273', finish: 'satin' }],
      feet: dots(8, [0.035, 0.05], [0.965, 0.05], [0.03, 0.94], [0.97, 0.94]), screws: spots([0.015, 0.45], [0.985, 0.45], [0.35, 0.975], [0.65, 0.975]) },
    weight: { name: 'Sandblasted brass', about: 'A treasure map, and it tarnishes' }, below: 'Somebody spent a long evening drawing a treasure map where only the desk will read it. The bar shows at the back as well.',
    story: 'It put a clock, a screen and a knob on a keyboard when hardly anyone did, and was named after a pirate captain\'s ship. The first 200 sold out in about a week.',
    says: 'Yes, it tells the time. No, I still check my phone.',
  },
  '7v': {
    size: '75', name: '7V', by: 'Gok', year: 2020, price: 450,
    kind: '75%', note: 'A badge where a key was too far to reach', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print', `${TILDE} |0.25 Del`, `${TAB} |0.25 PgUp`, `${CAPS} |0.25 PgDn`, `${SHIFT} Shift:1.75 |0.25 v↑`, 'Ctrl:1.5 Code Alt:1.5 _:6 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→'],
    made: 'Aluminium and stainless steel', kg: 2.6, mount: 'Springs cut into the circuit board', plate: 'polycarbonate or aluminium plate', angle: 7,
    colours: [['Dark Blue', '#1f2a3c', '#c4bdb6'], ['Black', '#1b1b1d', '#c4bdb6'], ['Grey', '#55575b', '#c4bdb6'], ['E-White', '#ecebe7', '#c4bdb6']],
    works: { rim: [5, 5, 7], front: 18, corner: 2, edge: 0.5, sides: [[0, 0.8, 0, 0], [0.8, 0]], extras: [{ kind: 'badge', x: 15.2, y: 0.12, w: 0.95, h: 0.8, text: '7V', hex: '#c4bdb6' }],
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 0.41, corner: 0.1, finish: 'mirror', raise: 0.3, marks: [{ text: '7V', size: 3 }] }],
      plates: [{ on: 'back', x0: 0, x1: 1, z0: 0, z1: 0.36, finish: 'mirror' }, { on: 'left', x0: 0, x1: 0.42, z0: 0, z1: 0.28, finish: 'mirror' }, { on: 'right', x0: 0.58, x1: 1, z0: 0, z1: 0.28, finish: 'mirror' }],
      feet: dots(8.5, ...four(0.035, 0.07, 0.965, 0.91)), screws: spots([0.018, 0.025], [0.346, 0.025], [0.654, 0.025], [0.982, 0.025], [0.018, 0.965], [0.508, 0.965], [0.982, 0.965]) },
    weight: { name: 'Polished steel', about: 'The whole back 40%, round to the sides' }, below: 'Half steel, half aluminium, with a straight line between them.',
    story: 'One person drew it for the way they type, then turned down every request to change it. It types on springs cut into the circuit board, with the plate floating above.',
    says: 'There is no key there because you would never reach it. That is the whole explanation.',
  },
  sonnet: {
    size: '75', name: 'Mode Sonnet', by: 'Mode Designs', year: 2022, price: 299,
    kind: '75%, exploded', note: 'F-row half a key clear, under a bar you can swap', gaps: { 0: 0.5, 1: 0.5 },
    rows: ['Esc |0.5 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.5 Del', `${TILDE} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 1.8, kgAbout: 'more with a brass weight', mount: 'Stacked or top mount', plate: 'seven plates to choose from', angle: 5.5,
    colours: [['Black', '#212123', '#c6c7c9'], ['Navy', '#2b3550', '#c6c7c9'], ['Green', '#4c6652', '#212123'], ['Lavender', '#a79cc0', '#edece8'], ['Silver', '#c6c7c9', '#212123'], ['White', '#edece8', '#a79cc0']],
    works: { rim: [5.1, 3, 7], front: 19, corner: 2, edge: 0.5, base: 'metal', sides: [[0, 0.8, 0.8, 0.8], [0.8, 0]], seam: [[0, 0], [0.11, 0], [0.35, 4], [0.65, 10], [1, 16]], curve: [[0, 0], [0.895, 0], [1, 14]],
      extras: [{ kind: 'badge', x: 0.02, y: 0.08, w: 15.96, h: 0.3, hex: '#c9a75e', finish: 'satin' }], feet: dots(10, ...four(0.08, 0.155, 0.92, 0.9)), screws: spots(...four(0.11, 0.2, 0.89, 0.86)) },
    weight: { name: 'Hidden inside', about: 'Steel, brass or copper', hidden: true }, below: 'Nothing on show. The weight is a wide plate that lies flat inside, where nobody sees it.',
    story: 'You choose the top, the bottom, the bar, the plate and the weight, and Mode builds it around that. Tops and bottoms from every year since still fit each other.',
    says: 'I changed the bar again. You did not notice. That is fine.',
  },
  q1: {
    size: '75', name: 'Keychron Q1', by: 'Keychron', year: 2021, price: 149,
    kind: '75%', note: 'Arrows a quarter key low. The first ones had no knob',
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Del |0.25 Ins', `${TILDE} |0.25 PgUp`, `${TAB} |0.25 PgDn`, `${CAPS} |0.25 Home`, `${SHIFT} Shift:1.75 |0.25 v↑`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl |0.25 v← v↓ v→'],
    made: 'Aluminium', kg: null, mount: 'Gasket', plate: 'steel plate', angle: 5.2,
    colours: [['Navy Blue', '#2f3a66'], ['Carbon Black', '#2a2a2c'], ['Space Grey', '#6d6f73']],
    works: { rim: [9, 11, 15], front: 21.6, corner: 3, edge: 0.8, sides: [[0, 2.8, 0, 2.8], [2.8, 0]], seam: -12, curve: [[0, 0], [0.87, 0], [1, 18]], feet: dots(10, ...four(0.05, 0.16, 0.95, 0.875)), screws: spots([0.05, 0.03], [0.35, 0.03], [0.65, 0.03], [0.95, 0.03], [0.05, 0.955], [0.35, 0.955], [0.65, 0.955], [0.95, 0.955]) },
    weight: null, below: 'One flat sheet of aluminium, four round feet and eight screws. The back slopes away.',
    story: 'Before this, a heavy metal keyboard with a gasket mount meant a group buy and a long wait. Keychron put one in a warehouse and sold it to anyone. Plenty of people here started with it.',
    says: 'It was meant to be the sensible one. It was, for about a month.',
  },
  'tgr-alice': {
    size: 'alice', name: 'TGR Alice', by: 'Yuk Tsi', year: 2018, price: 463, units: 40,
    kind: 'Alice', note: 'Two space bars, a B on each side, and no arrows', tilt: 0.09,
    rows: ['Esc |0.25 ` 1 2 3 4 5 6 |2 7 8 9 0 - = Backspace:2', '!PgUp |0.25 Tab:1.5 Q W E R T |2 Y U I O P [ ] \\:1.5', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |2 H J K L : \' Enter:2.25', '|1.25 Shift:2.25 Z X C V B |1 B N M , . / Shift:1.75 Fn', '|1.25 Control:1.5 |1.5 Alt:1.5 _:2 Code:1.25 |0.5 _:2.75 Alt:1.5 |3 Control:1.5'],
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'brass plate', angle: 8,
    colours: [['Grey', '#5b5d66'], ['Black', '#222224'], ['Silver', '#bdbec0'], ['Pink', '#d98e98'], ['Red', '#b7262e']],
    works: { rim: [9, 9, 10], front: 18, corner: 9, edge: 1.4, sides: [[0, 0.6], [0.6, 0]], seam: -14, base: '#322e36',
      weight: [{ x0: 0.1, y0: 0.105, x1: 0.893, y1: 0.523, corner: 3, hex: '#c79f62', finish: 'satin', marks: [{ text: 'TGR', size: 1 }] }],
      feet: dots(8, ...four(0.035, 0.085, 0.965, 0.9)), screws: spots([0.03, 0.03], [0.34, 0.025], [0.655, 0.025], [0.97, 0.03], [0.34, 0.97], [0.66, 0.97], [0.13, 0.313], [0.865, 0.313]) },
    weight: { name: 'Sandblasted brass', about: 'One wide plate with the maker\'s mark' }, below: 'Brass across the back half, held by a sunk screw at each end.',
    story: 'It took nine prototypes, and forty people got one. The layout came from an older board, the EM7, but this is the one everybody copied, and they named the copies after it.',
    says: 'Please do not lift it by the corner. Please do not lift it.',
  },
  spring: {
    size: 'alice', name: 'Owlab Spring', by: 'Owlab', year: 2022, price: 355,
    kind: 'Arisu', note: 'An Alice that kept its arrow keys', tilt: 0.09,
    rows: ['Esc |0.25 ` 1 2 3 4 5 6 |1.25 7 8 9 0 - = Backspace:2 |0.75', '!PgUp |0.25 Tab:1.5 Q W E R T |1.25 Y U I O P [ ] \\:1.5 |0.75', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |1.25 H J K L : \' Enter:2.25 |0.75', '|1.25 Shift:2.25 Z X C V B |0.25 B N M , . / ↑ Shift:1.75 |0.75', '|1.25 Ctrl:1.25 Code:1.25 |1 Alt:1.25 _:2.25 |0.75 _:2.75 Fn:1.25 |1 ← ↓ → |1.25'],
    made: 'Aluminium', kg: 2.5, mount: 'Eight copper springs', plate: 'four plates to choose from', angle: 7,
    colours: [['Black', '#26262a'], ['Blue', '#34507e'], ['Purple', '#6a5490'], ['Red', '#9c2b35'], ['Silver', '#c3c4c6']],
    works: { rim: [7, 8, 9], front: 19, corner: 5, edge: 1, sides: slab(16, 3.5, 4, 3.5), weight: [{ x0: 0.012, y0: 0.065, x1: 0.988, y1: 0.52, corner: 0.5, hex: '#2fa3b8', finish: 'chroma' }], feet: bars(32, 3.2, [0.07, 0.09], [0.93, 0.09]).concat(bars(330, 3.6, [0.5, 0.9])), screws: [] },
    weight: { name: 'Rainbow steel mirror', about: 'Teal at the ends, violet in the middle' }, below: 'No screws on show. The mirror changes colour as you turn it.',
    story: 'Most Alice boards take your arrow keys away and expect thanks. This one kept them. It types on eight little copper springs.',
    says: 'Turn it over. Everyone wants to turn it over.',
  },
  'jane-v2': {
    size: 'tkl', name: 'TGR Jane v2', by: 'Yuk Tsi', year: 2018, price: 550, units: 40,
    kind: 'Tenkeyless', note: 'Half a key of air under the F-row', ...TKL('Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'brass or polycarbonate plate', angle: 6.9,
    colours: [['Dark Grey', '#434549'], ['Cyan', '#3fa9b4'], ['Pink', '#d88a97'], ['Blue', '#2f4c86'], ['Red', '#b3262e']],
    works: { rim: [5.5, 6, 8], front: 17, corner: 2, edge: 0.7, base: '#33333a', sides: slab(15, 1, 2, 7), curve: [[0, 0], [0.86, 0], [1, 10]], extras: [{ kind: 'badge', x: 15.6, y: 3.7, w: 2.3, h: 0.6, text: 'TGR', hex: 'shell' }],
      weight: [{ x0: 0.04, y0: 0.165, x1: 0.96, y1: 0.92, corner: 0.3, hex: '#b9b0b6', finish: 'satin', raise: 0.3 }, { x0: 0.343, y0: 0.463, x1: 0.657, y1: 0.7, corner: 1.5, hex: '#c2a064', finish: 'satin', raise: -0.6 }, { x0: 0.04, y0: 0.01, x1: 0.96, y1: 0.145, corner: 0.3, hex: '#a49ca2', finish: 'mirror' }],
      feet: dots(8, ...four(0.055, 0.215, 0.945, 0.945).slice(0, 2), [0.055, 0.955], [0.945, 0.955]), screws: spots([0.08, 0.3], [0.5, 0.3], [0.92, 0.3], [0.09, 0.87], [0.5, 0.87], [0.91, 0.87]) },
    weight: { name: 'Three, in two metals', about: 'A steel plate, a mirror bar, and brass in a window' }, below: 'More finished than most keyboards are on the front. The bar runs along the slant at the back.',
    story: 'Forty kits, sold first come first served through a form that opened at noon. The later run swapped the steel plate for carbon fibre, and people still argue about which is better.',
    says: 'I like it better upside down, which is not practical.',
  },
  'u80-a': {
    size: 'tkl', name: 'U80-A', by: 'RAMA WORKS', year: 2019, price: 400,
    kind: 'Tenkeyless', note: 'A long space bar, and wide even borders', ...TKL('Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5'),
    made: 'Aluminium', kg: 3.18, mount: 'A silicone frame round the plate', plate: 'polished brass plate', angle: 8,
    colours: [['Kuro', '#17181b', '#5a5450'], ['Moon', '#4a5358', '#5a5450'], ['Lake', '#1d2f57', '#c8a45c'], ['Port', '#33202c', '#c8a45c'], ['Milk', '#e6e9e8', '#b87a5c']],
    works: { rim: [19, 19, 20], front: 20, corner: 5, edge: 1.4, sides: [[0, 0.8], [0.8, 0]], weight: [{ x0: 0, y0: 0.117, x1: 1, y1: 0.314, corner: 0.1, finish: 'mirror', raise: 0.2 }],
      plates: [{ on: 'left', x0: 0.117, x1: 0.314, z0: 0, z1: 0.42, finish: 'mirror' }, { on: 'right', x0: 0.686, x1: 0.883, z0: 0, z1: 0.42, finish: 'mirror' }], feet: bars(368, 7, [0.5, 0.058], [0.5, 0.93]), screws: spots(...four(0.027, 0.419, 0.973, 0.621)) },
    weight: { name: 'Mirror brass', about: 'One bar from side to side, polished by hand' }, below: 'Two long black feet, four black screws and one stripe of mirror. Nothing else, on purpose.',
    story: 'Seven pounds of metal with a brass plate polished like jewellery, most of which you cover with keycaps. It sold out quickly, twice, and then traded for more than it cost.',
    says: 'Please hold it by the edges. The brass remembers everyone.',
  },
  'mode-eighty': {
    size: 'tkl', name: 'Mode Eighty', by: 'Mode Designs', year: 2020, price: 650, units: 450,
    kind: 'Tenkeyless', note: 'Half a key of air under the F-row', ...TKL('Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'),
    made: 'Aluminium', kg: 1.8, mount: 'Board, foam and plate pressed together', plate: 'five plates to choose from', angle: 5.5,
    colours: [['Black', '#232325'], ['Space Grey', '#5a5c60'], ['Silver', '#c4c5c7']],
    works: { rim: [3.7, 13, 14], front: 19, corner: 2.5, edge: 0.6, sides: [[0, 0.6], [0.6, 0]], curve: [[0, 0], [0.9, 0], [1, 14]],
      weight: [{ x0: 0.018, y0: 0.105, x1: 0.982, y1: 0.965, corner: 1.5, hex: '#232b3a', finish: 'mirror', raise: -0.3, marks: [{ text: 'MODE', y: 0.8, size: 0.5, shade: 2 }] }], feet: bars(334, 5, [0.5, 0.162], [0.5, 0.915]), screws: spots([0.065, 0.263], [0.935, 0.263]) },
    weight: null, below: 'One black mirror in a thin frame. There is no separate weight: the whole bottom is the weight.',
    story: 'It was Mode\'s first keyboard, and you could have it two weeks after you bought it. Everything inside is pressed into one quiet stack, and the sound got copied a lot.',
    says: 'Mine is number 351. It is not for sale. I just like saying it.',
  },
  'neo80-cu': {
    size: 'tkl', name: 'Neo80 Cu', by: 'Neo', year: 2025, price: 155,
    kind: 'Tenkeyless', note: 'Half a key of air under the F-row', ...TKL('Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'),
    made: 'Aluminium on solid brass', kg: 4.5, mount: 'Gasket or top mount', plate: 'four plates to choose from', angle: 8,
    colours: [['Dusty Rose', '#8c5273'], ['Slate Blue', '#3c4f68'], ['Jade', '#8c9c8e'], ['Black', '#232326'], ['Silver', '#b9bbbe'], ['Blanc', '#efefed']],
    works: { rim: [3.9, 5, 5.2], front: 18, corner: 3, edge: 0.7, base: '#c2a784', sides: [[0, 0.8, 3, 1.2], [6, 0]], seam: [[0, 0], [0.2, 0.6], [0.5, 4], [0.8, 8.5], [1, 11]], smooth: true, curve: [[0, 0], [0.93, 0], [1, 6]],
      extras: [{ kind: 'knob', x: 17.4, y: 4.66, w: 0.7, h: 0.7, high: 1.9 }], marks: [{ text: 'NEO', y: 0.965, size: 0.5 }],
      weight: [{ x0: 0.06, y0: 0.09, x1: 0.945, y1: 0.75, corner: 9, hex: '#a9aaae', finish: 'mirror' }, { x0: 0.435, y0: 0.24, x1: 0.565, y1: 0.6, form: 'round', hex: '#c2a784', finish: 'satin', marks: [{ art: 'ring', gap: 14, thick: 1.2 }, { art: 'ring', gap: 6, thick: 1.2 }] }], feet: dots(9.5, ...four(0.07, 0.18, 0.93, 0.18).slice(0, 2), [0.03, 0.94], [0.97, 0.94]), screws: [] },
    weight: { name: 'Solid brass, or copper', about: 'The whole bottom, with a mirror laid into it' }, below: 'A round emblem in the middle, and no screws on show.',
    story: 'Four and a half kilos, because the bottom half is a solid block of metal. A few years earlier that would have cost what a used car does. This one cost about as much as a sensible one, and couriers noticed.',
    says: 'It has not moved since I put it down. I am not sure it can.',
  },
  polaris: {
    size: '60', name: 'Polaris', by: 'ai03', year: 2019, price: 265,
    kind: '60%, winkeyless', note: 'Solid blocks where the Windows keys were', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5'],
    made: 'Aluminium', kg: 1.3, mount: '18 gaskets', plate: 'brass or polycarbonate plate', angle: 6.5,
    colours: [['Burgundy Red', '#a03a45'], ['Black', '#1f1f21'], ['Space Gray', '#5e5e60'], ['Purple', '#35274f'], ['Rose Gold', '#b5837a']],
    works: { rim: [5, 7, 8], front: 17.4, corner: 2.5, edge: 0.5, sides: [[0, 0.5], [0.5, 0]], seam: -16.6, curve: [[0, 0], [0.9, 0], [1, 9]],
      weight: [{ x0: 0.12, y0: 0.01, x1: 0.88, y1: 0.63, corner: 0.5, hex: '#cdb062', finish: 'satin', marks: [{ art: 'dots', size: 1, y: 0.55 }] }], feet: dots(9, ...four(0.045, 0.16, 0.955, 0.86)), screws: spots([0.15, 0.17], [0.85, 0.17], [0.15, 0.57], [0.85, 0.57], [0.02, 0.96], [0.35, 0.96], [0.65, 0.96], [0.98, 0.96]) },
    weight: { name: 'Sandblasted brass', about: 'It folds over the slant at the back' }, below: 'Gold over the back two thirds, and the case colour in front.',
    story: 'It was drawn eight times before anyone could buy one. The point was a proper gasket board, soft all the way round, for well under what that usually cost.',
    says: 'Mine is the winkeyless one. I have not missed the key. I have missed the key once.',
  },
  kb40: {
    size: '40', name: 'KB-40', by: 'Niu Niu', year: 2026, price: 180,
    kind: '40%', note: '37 keys, with solid corners', rows: ['Esc Q W E R T Y U I O P Backspace', 'Tab:1.25 A S D F G H J K L Enter:1.75', 'Shift:1.75 Z X C V B N M , . Shift:1.25', '|1.5 !Alt _:7 !Control |1.5'],
    made: 'Aluminium', kg: 1, mount: 'Rubber ring', plate: 'FR4 or aluminium plate', angle: 8,
    colours: [['Original', '#d3d5da', '#a8255c'], ['Light Pink', '#c58fa9', '#8c3a5e'], ['Pale Gold', '#8d7768', '#5c4a40'], ['Sage Green', '#47694f', '#c9b98a'], ['Night Black', '#1e1e21', '#a8255c']],
    works: { rim: [5.5, 12.3, 5], front: 17.6, corner: 4, edge: 1, sides: [[0, 2.5], [1, 0.8], [3, 0]],
      weight: [{ x0: 0.09, y0: 0, x1: 0.89, y1: 0.33, corner: 2, raise: 0.5 , finish: 'matte' }, { x0: 0.13, y0: 0.1, x1: 0.85, y1: 0.18, form: 'pill', raise: 1.6, bevel: 2.5, finish: 'matte' }, { x0: 0.77, y0: 0.24, x1: 0.83, y1: 0.31, corner: 1.5, raise: -0.4, finish: 'matte' }],
      marks: [{ art: 'lines', gap: 2.9, thick: 0.8, from: 0.42, to: 0.7, deep: 0.4 }], feet: bars(13, 6.5, ...four(0.05, 0.065, 0.95, 0.9)), screws: [] },
    weight: { name: 'A battery door', about: 'It is a solid piece of metal' }, below: 'It looks like the back of an old handheld: a coloured battery door, then thin grooves right across.',
    story: 'Its other name is Key Boy, and you see why when you turn it over. It has 37 keys and none of them is a number.',
    says: 'No, it does not play games. Yes, people blow on it.',
  },
  planck: {
    size: '40', name: 'Planck', by: 'Jack Humbert of OLKB', year: 2014, price: 110,
    kind: '40%, in a grid', note: 'Every key lines up with the one above', rows: ['Tab Q W E R T Y U I O P Backspace', "Esc A S D F G H J K L : '", 'Shift Z X C V B N M , . / Enter', 'Fn Control Alt Code !Lower _:2 !Raise ← ↓ ↑ →'],
    made: 'Aluminium, from one piece', kg: 0.54, mount: 'Plate screwed to the case', plate: 'steel plate', angle: 0,
    colours: [['Green', '#6b8c45'], ['Black', '#222224'], ['Space Gray', '#55565a']],
    works: { rim: [2.7, 2.4, 2.4], lid: -1.5, front: 13, corner: 2, edge: 0.8, sides: [[0, 0.8], [0.8, 0]], port: 0.17, marks: [{ text: 'massdrop x olkb', y: 0.3, size: 0.5, ink: '#e6e6e2', deep: 0 }, { art: 'label', y: 0.67, ink: '#c9c9c4', deep: 0, shade: 0 }],
      feet: dots(7, ...four(0.03, 0.09, 0.97, 0.91)), screws: spots([0.27, 0.27], [0.095, 0.51], [0.27, 0.77], [0.757, 0.27], [0.915, 0.5], [0.757, 0.76]) },
    weight: null, below: 'Flat metal, six small screws and a pale sticker. The switches show under the keys from the side.',
    story: 'The one that made the grid popular. The same person started QMK, the software that most keyboards in this room run on. Forty-seven keys, no slant and no tilt.',
    says: 'You get used to it. It takes two weeks. I am on week nine.',
  },
  'tofu65-2': {
    size: '65', name: 'Tofu65 2.0', by: 'KBDfans', year: 2023, price: 133,
    kind: '65%', note: 'Three small keys, then the arrows', rows: [`${NUMBERS} Del`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Code Control ← ↓ →'],
    made: 'Aluminium', kg: 1.7, mount: 'Top mount or silicone', plate: 'four plates to choose from', angle: 7,
    colours: [['Gray', '#777573'], ['Black', '#1f2022'], ['White', '#e7e6e4']],
    works: { rim: [4.45, 10, 10.4], front: 18.5, corner: 1.5, edge: 0.4, sides: [[0, 1.6, 2.6, 0.2], [-1.5, 0]], weight: [{ x0: 0.043, y0: 0.13, x1: 0.957, y1: 0.71, corner: 1, hex: '#dccb8e', finish: 'satin', raise: 0.2 }], feet: bars(286, 4.5, [0.5, 0.064], [0.5, 0.945]), screws: [] },
    weight: { name: 'Sandblasted brass', about: 'A big plain sheet, flush with the case' }, below: 'Brass between two long rubber strips. The screws are under the strips.',
    story: 'Tofu is what most people built first. This is the same plain block grown up, with brass you can see. There is not one curve on it, and that is why people like it.',
    says: 'It is a box. It is a very good box.',
  },
  think65: {
    size: '65', name: 'Think6.5°', by: 'oldcat and Gray Studio', year: 2019, price: 300,
    kind: '65%', note: 'A brass badge where two keys would be', rows: [`${NUMBERS} Del`, `${TAB} PgUp`, CAPS, `${SHIFT} Shift:1.75 ↑`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Polycarbonate or aluminium', kg: null, mount: 'The plate is part of the case', plate: null, angle: 6.5,
    colours: [['Clear Polycarbonate', '#c9cecb'], ['Midnight Blue', '#2a3a55'], ['Wavez Green', '#1f4b4c'], ['Space Gray', '#5a5b5e'], ['Rose Gold', '#e3b3a2'], ['Tiffany Blue', '#7cc7c0']],
    works: { rim: [6.6, 6, 6.7], front: 19.5, corner: 5, edge: 1, sides: [[0, 1.2, 1.2, 0.6], [-1, 0]], seam: [[0, 13], [1, 16]], extras: [{ kind: 'badge', x: 15, y: 2, w: 1, h: 2, hex: '#e5c766', text: '6.5' }],
      weight: [{ x0: 0.38, y0: 0.05, x1: 0.62, y1: 0.73, corner: 0.5, points: [[0, 0.09], [0.5, 0], [1, 0.09], ...Array.from({ length: 13 }, (_, i) => [0.5 + 0.5 * Math.cos((i / 12) * Math.PI), 0.5 + 0.5 * Math.sin((i / 12) * Math.PI)])], hex: '#e5c766', finish: 'satin', marks: [{ art: 'bulb', size: 1.5, ink: '#241f2b', deep: 0.8 }] }], feet: bars(290, 4, [0.5, 0.9]).concat(dots(9, [0.05, 0.12], [0.95, 0.12])), screws: spots(...four(0.018, 0.05, 0.982, 0.95)) },
    weight: { name: 'A brass shield', about: 'With a light bulb cut right through it' }, below: 'On the clear ones the light from the desk shows through the bulb.',
    story: 'Named after a philosopher and its own typing angle. The badge and the shield came with every one, when other people charged extra for both.',
    says: 'I think, therefore I bought two.',
  },
  zoom75: {
    size: '75', name: 'Zoom75', by: 'Meletrix', year: 2023, price: 209,
    kind: '75%', note: 'The corner takes a screen, a knob or two keys', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12', `${TILDE} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 2.15, kgAbout: 'before switches and caps', mount: 'Gasket', plate: 'polycarbonate plate', angle: 5,
    colours: [['Lilac', '#8478b4', '#8b4fd0'], ['Navy', '#3c4a60', '#3d5c9c'], ['Wild Green', '#146a5e', '#1f9c86'], ['Cyber Yellow', '#ddb02a', '#d8ac3a'], ['Scarlet Red', '#b2242a', '#c8363c'], ['White', '#ededea', '#c9c9d2'], ['Black', '#1e1e20', '#4a4a56']],
    works: { rim: [9.4, 12, 14], front: 22, corner: 2.5, edge: 0.9, sides: [[0, 4, 5, 0.4], [-13, 0]], extras: [{ kind: 'screen', x: 13.95, y: 0.04, w: 2, h: 0.96, text: '12:45' }],
      weight: [{ x0: 0.012, y0: 0.02, x1: 0.988, y1: 0.98, corner: 1.5, finish: 'mirror', raise: 0.2 }, { x0: 0.12, y0: 0.285, x1: 0.87, y1: 0.69, corner: 0.5, hex: '#c9c8cc', finish: 'mirror', raise: 0.4, marks: [{ art: 'ring', gap: 19, thick: 1.4 }, { text: '75', size: 1.5 }] }],
      feet: bars(19, 7.5, ...four(0.055, 0.07, 0.945, 0.93)), screws: [] },
    weight: { name: 'Mirror steel', about: 'It sits in a second, coloured mirror' }, below: 'A mirror inside a mirror, and no screws. Another 358 grams of steel hides in the case.',
    story: 'You pick the case, the back, the weight, the knob and the corner, and the price stays near two hundred dollars. There are thousands of possible ones. Somehow two people at every meetup still bring the same one.',
    says: 'The screen shows my cat. That is the main thing it does.',
  },
  'gmmk-pro': {
    size: '75', name: 'GMMK Pro', by: 'Glorious', year: 2021, price: 169,
    kind: '75%', note: 'Every group in a cut-out of its own, and a knob', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print', `${TILDE} |0.5 Del`, `${TAB} |0.5 PgUp`, `${CAPS} |0.5 PgDn`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 End`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl |0.25 v← v↓ v→ |0.25'],
    made: 'Aluminium', kg: 1.51, kgAbout: 'before switches and caps', mount: 'Gasket', plate: 'aluminium plate', angle: 6,
    colours: [['Black Slate', '#2b2b2e'], ['White Ice', '#d6d6da']],
    works: { rim: [8.85, 5.5, 6], front: 17.5, corner: 3, edge: 0.8, sides: slab(16.5, 3, 7, 6), extras: [{ kind: 'knob', x: 15.45, y: 0.04, w: 1, h: 1, hex: '#4a4a50', high: 14 }],
      plates: ['left', 'right'].map((on) => ({ on, x0: 0.16, x1: 0.84, z0: 0.46, z1: 0.56, hex: '#8fd8ff', finish: 'matte' })), marks: [{ text: 'GLORIOUS', y: 0.52, size: 2, deep: 0.7 }, { art: 'label', y: 0.76, size: 0.5, ink: '#17161a', deep: 0, shade: 0 }],
      feet: dots(8.5, ...four(0.05, 0.12, 0.95, 0.9)), screws: spots([0.02, 0.975], [0.34, 0.975], [0.66, 0.975], [0.98, 0.975]) },
    weight: null, below: 'The maker\'s name is cut into it, right across and very large.',
    story: 'A gaming company made a proper aluminium kit and put it in ordinary shops. The stabilisers rattled, and a lot of people learned to fix stabilisers because of it.',
    says: 'I have replaced everything except the case. And the knob. The knob stays.',
  },
  equinox: {
    size: '40', name: 'Equinox', by: 'ai03 and ION', year: 2019, price: 270,
    kind: '40%, winkeyless', note: 'Three rows of letters at their normal widths', rows: ['*Tab:1.5 Q W E R T Y U I O P Backspace:1.5', 'Caps_Lock:1.75 A S D F G H J K L Enter:2.25', 'Shift:2.25 Z X C V B N M , . Shift:1.75', 'Control:1.25 |1 !Code:1.25 _:6 !Alt:1.25 |1 Control:1.25'],
    made: 'Aluminium', kg: 0.74, mount: 'Gaskets on the circuit board', plate: 'no plate at all', angle: 6,
    colours: [['Blue Grey', '#2f5870'], ['Dark Grey', '#5d6163'], ['Black', '#1f1f21'], ['Rose Gold', '#c79a8c']],
    works: { rim: [5, 7, 8], front: 17.25, corner: 2.5, edge: 0.5, sides: [[0, 0.5], [0.5, 0]], seam: -16.4, curve: [[0, 0], [0.9, 0], [1, 8]], marks: [{ text: 'EQUINOX', size: 1.5, deep: 0.7 }], feet: dots(8, ...four(0.055, 0.18, 0.945, 0.82)), screws: spots([0.035, 0.955], [0.3, 0.955], [0.7, 0.955], [0.965, 0.955], [0.035, 0.045], [0.3, 0.045], [0.7, 0.045], [0.965, 0.045]) },
    weight: { name: 'Hidden inside', about: 'Brass, engraved, and you have to take it on trust', hidden: true }, below: 'Its name cut deep into the metal, and a slant along the back.',
    story: 'It has no plate, so the circuit board does the bouncing. There is a brass weight, engraved and everything, but it is inside where nobody can see it.',
    says: 'There is a lovely weight in this. No, I am not opening it.',
  },
  minivan: {
    size: '40', name: 'MiniVan', by: 'evangs of TheVan Keyboards', year: 2016, price: 164, units: 100,
    kind: '40%', note: '44 keys and two space bars', rows: ['*Tab Q W E R T Y U I O P Backspace:1.75', 'Fn:1.25 A S D F G H J K L : Fn:1.5', 'Shift:1.75 Z X C V B N M , . / !Shift', 'Control:1.25 Fn:1.5 Code:1.25 Enter:2.25 _:2 !Alt:1.25 Shift:1.5 Fn:1.75'],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium plate, cut by a jet of water', angle: null,
    colours: [['Teal', '#4fa9a6'], ['Orange', '#c4741a'], ['Black', '#222224'], ['Silver', '#c3c5c8']],
    works: { rim: [3.5, 5.9, 5.9], lid: 3.2, front: 19, corner: 5, edge: 1.6, sides: [[0, 0.8], [0.8, 0]], feet: dots(9, ...four(0.06, 0.13, 0.94, 0.87)), screws: [] },
    weight: null, below: 'Stick-on rubber feet. The van is inside, on the circuit board, and you only see it if you build one.',
    story: 'It started because another small keyboard put its keys in annoying places. The first run was capped at a hundred.',
    says: 'I know where all the letters are. The apostrophe is a journey.',
  },
  'tofu60-redux': {
    size: '60', name: 'Tofu60 Redux', by: 'KBDfans', year: 2023, price: 59, priceAbout: 'for the case alone',
    kind: '60%', note: 'It takes almost any 60% circuit board', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'],
    made: 'Aluminium', kg: 1.3, mount: 'Tray mount', plate: 'aluminium or polycarbonate plate', angle: 7,
    colours: [['Black', '#1f2022'], ['White', '#e9e8e6'], ['Silver', '#c4c6c9'], ['Dark Blue', '#26324f']],
    works: { rim: [4.5, 7, 7], front: 18.6, corner: 1.5, edge: 0.4, sides: [[0, 0.3], [0.3, 0]], feet: bars(277, 4.1, [0.5, 0.12], [0.5, 0.943]), screws: [] },
    weight: { name: 'Hidden inside', about: 'A brass bar, for 25 dollars more', hidden: true }, below: 'Two long rubber strips and no screws. They all go in from the top.',
    story: 'The new version of the case a lot of first keyboards live in. If you pay for the brass bar, all you notice is that the box is heavier than it looks.',
    says: 'It is my first one. It is also my third one.',
  },
  'mode65-2024': {
    size: '65', name: 'Mode SixtyFive', by: 'Mode Designs', year: 2024, price: 250,
    kind: '65%', note: 'Half a key of space before the arrows', rows: [`${NUMBERS} Del`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium or polycarbonate', kg: 1.4, mount: 'Lattice blocks or top mount', plate: 'eight plates to choose from', angle: 5.5,
    colours: [['Black', '#1e1f21', '#c08058'], ['Crema', '#e6dcc6', '#3c4a41'], ['Green', '#3c4a41', '#e6dcc6'], ['Silver', '#c6c7c9', '#1e1f21'], ['Frosted Polycarbonate', '#c9c6d2', '#c08058']],
    works: { rim: [4.1, 10, 8.7], front: 19.5, corner: 2, edge: 0.5, base: 'metal', sides: [[0, 0.8, 0.8, 0.8], [0.8, 0]], seam: [[0, 1], [0.6, 7], [1, 15]], curve: [[0, 0], [0.88, 0], [1, 13]], plates: [{ on: 'back', x0: 0, x1: 1, z0: 0.7, z1: 1, hex: '#5a3a27', finish: 'satin' }],
      weight: [{ x0: 0.415, y0: 0.29, x1: 0.565, y1: 0.71, form: 'round', hex: '#c9a85c', finish: 'satin' }, { x0: 0.422, y0: 0.31, x1: 0.558, y1: 0.69, form: 'round', hex: '#d3b46c', finish: 'satin', raise: 1, marks: [{ text: 'MODE', size: 0.5 }] }], feet: bars(31, 4, ...four(0.07, 0.06, 0.93, 0.945)), screws: [] },
    weight: { name: 'A brass circle', about: '100 grams, or 102 in copper' }, below: 'One clean sheet with a metal circle in the middle. The bottom is often another colour from the top.',
    story: 'You pick every part on a web page and watch the price climb. The strip along the back can be walnut, maple, copper or a rainbow, and it comes off with your fingers. The screws are hiding under it.',
    says: 'I have four back strips. It only takes one at a time.',
  },
  'kbd67-lite': {
    size: '65', name: 'KBD67 Lite', by: 'KBDfans', year: 2020, price: 109,
    kind: '65%', note: 'Half a key of space before the arrows', rows: [`${NUMBERS} Del`, `${TAB} Home`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Plastic', kg: 0.61, mount: 'A silicone gasket', plate: 'polycarbonate plate', angle: 6,
    colours: [['Black', '#232527'], ['White', '#dadce6'], ['Transparent', '#4a4847'], ['Flamingo Pink', '#d9505f'], ['Vivid Violet', '#4b2e86'], ['Mint Chip', '#86d8c4'], ['Powder Blue', '#8fcbe0']],
    works: { rim: [5.1, 7, 7.7], front: 18, corner: 4, edge: 1.5, sides: [[0, 1.2], [1.2, 0]], seam: [[0, 7.5], [1, 13]], port: 0.12, curve: [[0, 0], [0.12, 0], [0.5, 3.5], [0.88, 0], [1, 0]], smooth: true, feet: dots(9, ...four(0.05, 0.13, 0.95, 0.88)), screws: spots([0.02, 0.05], [0.34, 0.05], [0.66, 0.05], [0.98, 0.05], [0.02, 0.95], [0.34, 0.95], [0.66, 0.95], [0.98, 0.95]) },
    weight: null, below: 'Plain plastic with a shallow hollow down the middle, and four little screws along each edge.',
    story: 'The plastic one that made people with metal ones nervous. It came with its own carrying case, weighs about as much as a bottle of water, and came back for at least four rounds.',
    says: 'I bought it to travel with. It is on my desk every day.',
  },
  sagittarius: {
    size: 'alice', name: 'Sagittarius', by: 'Gondolindrim and Tom', year: 2020, price: 485,
    kind: 'Alice, as a fan', note: 'Hardly two columns point the same way', tilt: 0.09,
    rows: ['|0.75 !F1 |0.25 Esc 1 2 3 4 5 6 |1 7 8 9 0 - = Backspace:2 |0.75', '|0.5 !F2 |0.25 Tab:1.5 Q W E R T |1.5 Y U I O P [ ] \\:1.5 |0.5', '|0.25 !F3 |0.375 Caps_Lock:1.75 A S D F G |1.625 H J K L : \' Enter:2.25 |0.5', '!F4 |0.25 Shift:2.25 Z X C V B |2 N M , . / Control:1.25 ↑ Fn', '|1.25 Control:1.5 Code:1.25 |0.75 Alt _:2.25 |2.75 _:2.75 |2.25 ← ↓ →'],
    made: 'Aluminium, in two colours', kg: 2.7, mount: 'Gasket', plate: 'brass or FR4 plate', angle: 5.7,
    colours: [['Black with Red', '#212224', '#b8323f'], ['Navy with Silver', '#1e3357', '#b9bbbe'], ['Grey with Lilac', '#3a3b40', '#a796c6'], ['E-White with Gold', '#efeeea', '#c5a868']],
    works: { rim: [14, 13, 15], front: 18, corner: 17, edge: 2, base: 'metal', sides: [[0, 3, 3, 3], [-15, 2], [-14.4, 0]], seam: -14.6,
      weight: [{ x0: 0.1, y0: 0.22, x1: 0.9, y1: 0.76, corner: 1.5, points: [[0, 0], [0.2, 0.02], [0.35, 0.15], [0.5, 0.22], [0.65, 0.15], [0.8, 0.02], [1, 0], [1, 0.7], [0.8, 0.74], [0.65, 0.9], [0.5, 1], [0.35, 0.9], [0.2, 0.74], [0, 0.7]], hex: '#bfae85', finish: 'satin', marks: [{ art: 'archer', size: 1, x: 0.47, y: 0.5 }] }],
      feet: dots(9, ...four(0.07, 0.14, 0.93, 0.86)), screws: spots([0.33, 0.05], [0.665, 0.05], [0.32, 0.92], [0.67, 0.92]) },
    weight: { name: 'Sandblasted brass', about: 'A ribbon with an archer on it' }, below: 'His arrow is one thin line that crosses the whole middle of the brass and ends in a star.',
    story: 'The layout was worked out with a friend who studied medicine, and it shows. CannonKeys wrapped it in a case with no straight edges and gave it stars that light up.',
    says: 'There was maths involved. I did not do the maths. I just sit here and benefit.',
  },
  q8: {
    size: 'alice', name: 'Keychron Q8', by: 'Keychron', year: 2022, price: 185,
    kind: 'Alice', note: 'With arrows, two more keys and a knob on the right', tilt: 0.09,
    rows: ['|0.5 Esc 1 2 3 4 5 6 |1 7 8 9 0 - = Backspace:2', '|0.25 Tab:1.5 Q W E R T |1 Y U I O P [ ] \\:1.5 |0.25 !Del', '|0.25 Caps_Lock:1.75 A S D F G |1 H J K L : \' Enter:2.25 |0.25 !Home', 'Shift:2.25 Z X C V B |0.5 B N M , . / Shift:1.75 |0.25 v↑', 'Control:1.25 Code:1.25 |0.75 Alt:1.25 _:2.25 Fn |0.25 Fn _:2.75 Alt |2 v← v↓ v→'],
    made: 'Aluminium', kg: 1.82, mount: 'Gasket', plate: 'steel plate', angle: 5,
    colours: [['Navy Blue', '#4a4e96'], ['Carbon Black', '#2d2d2f'], ['Silver Grey', '#a3a8ad'], ['Shell White', '#e9e6df']],
    works: { rim: [10, 11, 13], front: 19.8, corner: 6, edge: 1, sides: [[0, 4, 5, 4], [4, 0.6], [4.6, 0]], seam: -13, extras: [{ kind: 'knob', x: 16.6, y: 0, w: 1, h: 0.96, high: 13 }], feet: dots(10, ...four(0.06, 0.155, 0.94, 0.85)), screws: spots([0.06, 0.05], [0.345, 0.05], [0.655, 0.05], [0.94, 0.05], [0.06, 0.95], [0.34, 0.95], [0.66, 0.95], [0.94, 0.95]) },
    weight: null, below: 'A flat sheet of aluminium, four round feet and eight screws in a wide bevel.',
    story: 'For years an Alice was something you waited for, and paid for, and then worried about. This one came in a box with a palm rest on offer. It is the reason half the room has tried one.',
    says: 'My wrists like it. My spelling took two weeks to agree.',
  },
  evo80: {
    size: 'tkl', name: 'Evo80', by: 'Evoworks', year: 2024, price: 169,
    kind: 'Tenkeyless', note: 'One key more than usual, after F12', ...TKL('Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25', 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 M1 |0.25 Print Lock Pause', 0.25),
    made: 'Aluminium', kg: 1.87, mount: 'Leaf springs', plate: 'FR4 or polypropylene plate', angle: null,
    colours: [['Ink', '#2c2d2f', '#9fe3d6'], ['Sand Gold', '#9c8878', '#d9cdb8'], ['Purple', '#5f4a77', '#c4c0cc'], ['Scarlet', '#a3232b', '#c9c3bd'], ['Baby Pink', '#ebcdd3', '#c4c6ca'], ['Iceberg', '#a9d0df', '#c4c6ca']],
    works: { rim: [4.65, 8, 9.4], front: 18, corner: 4, edge: 1.8, sides: slab(15.5, 0.6, 6, 6), extras: [{ kind: 'screen', x: 15.27, y: 3.52, w: 2.96, h: 0.46, hex: '#15131a' }],
      weight: [{ x0: 0.04, y0: 0.045, x1: 0.97, y1: 0.61, corner: 7, hex: '#3b3c40', finish: 'satin', raise: -0.3 }, { ...within({ x0: 0.05, y0: 0.115, x1: 0.73, y1: 0.57 }, [0.05, 0.115], [0.38, 0.115], [0.53, 0.2], [0.73, 0.54], [0.72, 0.57], [0.11, 0.565], [0.06, 0.48]), corner: 1, finish: 'satin' }, { ...within({ x0: 0.55, y0: 0.11, x1: 0.945, y1: 0.565 }, [0.555, 0.11], [0.94, 0.11], [0.945, 0.45], [0.92, 0.55], [0.85, 0.565], [0.77, 0.48], [0.555, 0.15]), corner: 1, finish: 'satin' }, { x0: 0.45, y0: 0.74, x1: 0.55, y1: 0.84, corner: 2, finish: 'satin', marks: [{ text: 'EVO', size: 0.5 }] }],
      feet: dots(10, ...four(0.08, 0.17, 0.92, 0.17).slice(0, 2), [0.05, 0.9], [0.95, 0.9]), screws: [] },
    weight: { name: 'Two pieces of metal', about: 'Parted by a slanted channel' }, below: 'No screws, because there are none to undo. The halves click together.',
    story: 'It arrives built, with switches and keycaps on, and it still comes apart with your bare hands. The slanted cut in the weight is a nod to far dearer keyboards.',
    says: 'You pull here and it opens. Watch. Nobody wants to watch. Watch.',
  },
  'f1-8x-v2': {
    size: 'tkl', name: 'F1-8X V2', by: 'Geon', year: 2024, price: 370,
    kind: 'Tenkeyless, winkeyless', note: 'Plain metal where the Windows keys would be', ...TKL('Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5'),
    made: 'Aluminium', kg: 3.3, mount: 'Rubber ring', plate: 'five plates, or none', angle: 9,
    colours: [['Silver and Grey', '#d3d4d8', '#72757e'], ['Black', '#1d1d1f', '#1d1d1f'], ['Burgundy', '#3e1014', '#3e1014'], ['Navy', '#1a2444', '#1a2444'], ['Green and Brown', '#24382f', '#4a3a2c'], ['Raw', '#a7a8aa', '#a7a8aa']],
    works: { rim: [4.2, 7, 7.5], front: 16.5, corner: 1.5, edge: 0.4, base: 'metal', sides: slab(15.6, 1, 0.2, 3), seam: -15.4,
      weight: [{ x0: 0.825, y0: 0.82, x1: 0.94, y1: 0.95, corner: 1, hex: '#c07a5c', finish: 'satin', raise: 0.2, marks: [{ art: 'lines', gap: 3, thick: 1, from: 0.14, to: 0.86 }] }], feet: bars(10, 8, [0.035, 0.08], [0.5, 0.08], [0.965, 0.08], [0.035, 0.93], [0.5, 0.93], [0.965, 0.93]), screws: [] },
    weight: { name: 'Six blocks of copper', about: 'All inside. A copper label is all that shows', hidden: true }, below: 'One bare sheet of metal, six rubber feet, and a label like the one on an old amplifier.',
    story: 'Geon hides six blocks of copper inside and tells you about it on a label the size of a stamp. It leans at nine degrees, which is steep, and people who like it steep are loud about it.',
    says: 'All the good parts are on the inside. You will have to believe me.',
  },
  'vortex-core': {
    size: '40', name: 'Vortex Core', by: 'Vortex', year: 2017, price: 121,
    kind: '40%', note: '47 keys. The numbers are on another layer', rows: ['Esc Q W E R T Y U I O P Del Backspace', 'Caps_Lock:1.25 A S D F G H J K L : Enter:1.75', 'Shift:1.75 Z X C V B N M , . Shift:1.25 Fn', 'Control:1.25 Code Alt !Fn _:1.75 _:2.75 !Fn Alt Code Control:1.25'],
    made: 'Aluminium', kg: 0.4, mount: 'Five screws under the keycaps', plate: null, angle: null,
    colours: [['Grey', '#4b4c50']],
    works: { angle: 0, rim: [0.3, 0.3, 0.3], lid: -2, front: 13.7, corner: 1.5, edge: 0.5, sides: [[0, 0.8], [0.8, 0]], port: 0.06,
      weight: [{ x0: 0.375, y0: 0.3, x1: 0.625, y1: 0.71, corner: 1, hex: '#b9bbbe', finish: 'satin', raise: -0.3, marks: [{ text: 'CORE', y: 0.32, size: 1, ink: '#85888d' }, { text: 'ENJOY YOUR FEELING', y: 0.72, size: 0.5, ink: '#85888d' }] }], feet: dots(8, ...four(0.022, 0.07, 0.978, 0.93)), screws: [] },
    weight: null, below: 'Flat grey metal, four rubber dots and a small metal tag. It tells you to enjoy your feeling.',
    story: 'It came ready built, when most keyboards this small were a bag of parts. At first you could not change the main layer. Later Vortex sent out new firmware, and you could.',
    says: 'I am enjoying my feeling. It says to, on the bottom.',
  },
  plaid: {
    size: '40', name: 'Plaid', by: 'hsgw', year: 2019, price: 59, priceAbout: 'as a kit you solder yourself',
    kind: '40%, in a grid', note: '48 keys, with its parts on show along the back', rows: ['Tab Q W E R T Y U I O P Backspace', "Esc A S D F G H J K L : '", 'Shift Z X C V B N M , . / Enter', 'Control Code Alt Fn !Lower _ _ !Raise ← ↓ ↑ →'],
    made: 'Two circuit boards, no case', kg: null, mount: 'Switches soldered to the board', plate: 'no plate at all', angle: null,
    colours: [['White', '#e8e8e5', '#1d1d20'], ['Black', '#232326', '#e8e8e5']],
    works: { angle: 0, rim: [0.3, 21.9, 0.5], lid: -7.2, front: 6.4, corner: 1.5, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 1.8], [4.6, 1.8], [4.6, 0]], port: 0.9,
      extras: [{ kind: 'badge', x: 0.45, y: -1.12, w: 6.3, h: 0.34, over: true, inset: 0, high: -7, text: '/'.repeat(38), hex: '#ececea', ink: '#1d1d20', finish: 'matte' }, ...Array.from({ length: 24 }, (_, i) => ({ kind: 'badge', x: 0.5 + i * 0.26, y: -0.68, w: 0.13, h: 0.5, over: true, inset: 0, high: -5.2, hex: i % 3 ? '#b46a3c' : '#2a2326', finish: 'matte' })),
        { kind: 'badge', x: 8.1, y: -0.66, w: 2.15, h: 0.44, over: true, inset: 0, high: -2.6, hex: '#1f1f23', finish: 'matte' }, { kind: 'badge', x: 8.35, y: -1.06, w: 0.55, h: 0.2, over: true, inset: 0, high: -4.5, hex: '#c3c6ca' }, { kind: 'badge', x: 10.35, y: -1.15, w: 0.42, h: 0.46, over: true, inset: 0, high: -3.4, hex: '#b9bcc1' },
        ...[6.85, 7.5].map((x) => ({ kind: 'knob', x, y: -1.08, w: 0.36, h: 0.36, over: true, inset: 0.3, high: -3.6, hex: '#5a5a60' })), ...[['#c2272d', 10.95], ['#2f9e4f', 11.28]].map(([hex, x]) => ({ kind: 'knob', x, y: -0.86, w: 0.22, h: 0.22, over: true, inset: 0, high: -3, hex }))],
      // Eleven letters of Japanese, as strokes: how far along the board each letter starts, and then its lines
      weight: [[565, [5, 15, 72, 15], [72, 15, 62, 60], [62, 60, 28, 96], [92, 6]], [599, [20, 10, 80, 10], [8, 38, 88, 38], [88, 38, 70, 72], [70, 72, 28, 98]], [633, [16, 48, 26, 68], [44, 42, 52, 62], [84, 46, 72, 76], [72, 76, 36, 98]], [667, [28, 4, 28, 98], [28, 38, 74, 60], [62, 8, 70, 22], [84, 2, 92, 16]],
        [697, [78, 0, 34, 100]], [711, [78, 0, 34, 100]], [747, [14, 12, 78, 12], [78, 12, 52, 58], [52, 58, 6, 96], [56, 58, 92, 96]], [781, [30, 10, 28, 58], [28, 58, 6, 96], [58, 8, 58, 92], [58, 92, 96, 56]], [816, [8, 50, 92, 50]], [850, [6, 28, 94, 28], [50, 4, 50, 96], [24, 48, 8, 80], [76, 48, 92, 80]], [884, [8, 50, 92, 50]], [919, [30, 10, 28, 58], [28, 58, 6, 96], [58, 8, 58, 92], [58, 92, 96, 56]]]
        .flatMap(([at, ...lines]) => lines.map(([x, y, x1 = x, y1 = y]) => ({ x0: 0, y0: 0, x1: 1, y1: 1, corner: 1.15, points: [[x, y], [x1, y1]].map(([u, v]) => [(at - 517 + u * 0.31) / 481, 0.604 + v * 0.00154]), finish: 'matte', raise: 0, cut: true }))),
      feet: dots(8, ...four(0.055, 0.1, 0.945, 0.93)), screws: [[0.017, 0.045], [0.017, 0.185], [0.083, 0.613], [0.25, 0.42], [0.25, 0.807]].flatMap(([x, y]) => [{ x, y, r: 1.5 }, { x: 1 - x, y, r: 1.5 }]) },
    weight: null, below: 'Japanese letters nearly as big as the keys. They say plaid, two slashes, and through hole.',
    story: 'Every part has legs that go through a hole, so you can build one with a plain soldering iron. Nothing is hidden. The plans are free, and there is a strip of tartan behind the top row.',
    says: 'I soldered every one of those diodes. Three of them twice.',
  },
  hhkb: {
    size: '60', name: 'HHKB Professional', by: 'PFU and Eiiti Wada', year: 2003, price: 239, priceAbout: 'for the one sold today',
    kind: '60%, the HHKB itself', note: 'Control beside the A, and two empty corners', rows: [SPLIT, 'Tab:1.5 Q W E R T Y U I O P [ ] Del:1.5', "Control:1.75 A S D F G H J K L : ' Enter:2.25", `${SHIFT} Shift:1.75 Fn`, '|1.5 Alt Code:1.5 _:6 Code:1.5 Alt |2.5'],
    made: 'Plastic', kg: 0.53, mount: 'Switches set into the case', plate: 'the case is the plate', angle: null, takes: ['topre-45'],
    colours: [['White', '#dcdad3'], ['Charcoal', '#303238']],
    works: { angle: 7.7, rim: [4.1, 9.5, 5.2], lid: 1.6, front: 16.5, corner: 3, edge: 1, sides: [[0, 1.4], [1.4, 0.7], [-6, 0]], seam: -6, port: 0.2,
      weight: [...[[0.042, 0.122], [0.878, 0.958]].flatMap(([x0, x1]) => [{ x0, y0: 0.035, x1, y1: 0.38, corner: 0.6, finish: 'matte', raise: -1.2, bevel: 0.4 }, { x0: x0 + 0.011, y0: 0.055, x1: x1 - 0.011, y1: 0.28, corner: 0.8, finish: 'matte', raise: 0.2, bevel: 0.7 }, { x0: x0 + 0.024, y0: 0.08, x1: x1 - 0.024, y1: 0.2, corner: 0.6, finish: 'matte', raise: 0.7, bevel: 0.6 }]),
        { x0: 0.302, y0: 0.135, x1: 0.387, y1: 0.285, corner: 0.8, finish: 'matte', raise: 0, bevel: 0.4 }, { x0: 0.328, y0: 0.3, x1: 0.362, y1: 0.36, corner: 1, finish: 'matte', raise: -0.5, bevel: 0.5, cut: true },
        { x0: 0.262, y0: 0.43, x1: 0.742, y1: 0.735, corner: 0.6, hex: '#a9abae', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'HHKB PROFESSIONAL', x: 0.24, y: 0.22, size: 0.5, ink: '#2c2d31', deep: 0, shade: 0 }, { text: 'PFU LIMITED', x: 0.17, y: 0.8, size: 0.5, ink: '#2c2d31', deep: 0, shade: 0 }, { art: 'label', x: 0.86, y: 0.5, size: 1, ink: '#8b8d92', deep: 0, shade: 0 }, { art: 'label', x: 0.62, y: 0.5, size: 1, ink: '#94969a', deep: 0, shade: 0 }] }],
      feet: [...bars(9, 21, [0.02, 0.175], [0.98, 0.175]), ...bars(21, 9, [0.05, 0.945], [0.95, 0.945])].map((f) => ({ ...f, high: 1 })), screws: [] },
    weight: null, below: 'A grey label, a small door with tiny switches behind it, and feet that fold out to two heights.',
    story: 'A professor in Tokyo was tired of new computers moving his keys, so he made a layout out of cardboard. When a cowboy\'s horse dies, he said, the cowboy keeps the saddle. The computer is the horse.',
    says: 'I changed the sliders so the artisans fit. Do not tell the professor.',
  },
  'wooting-60he': {
    size: '60', name: 'Wooting 60HE', by: 'Wooting', year: 2022, price: 175,
    kind: '60%', note: 'There is a hook at the side for a carrying strap', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Control:1.25 Fn:1.25'],
    made: 'Plastic', kg: 0.61, mount: 'Tray mount', plate: 'steel plate', angle: 5, takes: ['wooting-lekker', 'gateron-magnetic-jade'],
    colours: [['Black', '#25262a']],
    works: { rim: [8.1, 6.4, 14.4], front: 14.6, corner: 2.5, edge: 0.8, sides: [[0, 14, 18, 4], [3.2, 12.6, 13, 3], [3.2, 0, 13, 3], [9.4, 0, 2, 2.6], [-3.4, 0, 2, 2.6], [-3.4, 0]], port: 0.1,
      weight: [...[[0.105, 0.195], [0.895, 0.195]].map(([x, y]) => ({ x0: x - 0.037, y0: y - 0.029, x1: x + 0.037, y1: y + 0.029, form: 'pill' })), ...[[0.04, 0.75], [0.96, 0.75]].map(([x, y]) => ({ x0: x - 0.0112, y0: y - 0.095, x1: x + 0.0112, y1: y + 0.095, form: 'pill' }))].map((p) => ({ ...p, hex: '#f0c419', finish: 'matte', raise: 1.6, bevel: 1.2 }))
        .concat([{ x0: 0.383, y0: 0.31, x1: 0.617, y1: 0.63, corner: 0.6, hex: '#1a1b1f', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'WOOTING 60HE', x: 0.42, y: 0.2, size: 0.5, ink: '#e9e9e6', deep: 0, shade: 0 }, { art: 'label', x: 0.87, y: 0.24, size: 0.5, ink: '#cfcfcc', deep: 0, shade: 0 }, { art: 'lines', gap: 5, thick: 0.5, from: 0.42, to: 0.78, ink: '#85868b', deep: 0, shade: 0 }, { art: 'waves', gap: 4, thick: 0.6, long: 1.1, from: 0.82, to: 0.95, ink: '#e9e9e6', deep: 0, shade: 0 }] }]),
      feet: [], screws: [] },
    weight: null, below: 'Four bright yellow feet, and a label that the people who made it have signed.',
    story: 'Every switch has a magnet in it, so the keyboard knows how far down a key is and not just that it is down. Wooting paid for the first ones by selling them early on its own website.',
    says: 'The feet are yellow. Nobody can see them when I play. I know, though.',
  },
  'ducky-one2-mini': {
    size: '60', name: 'Ducky One 2 Mini', by: 'Ducky', year: 2018, price: 110, priceAbout: 'for the HyperX one in 2020',
    kind: '60%', note: 'A standard layout with hardly any border', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'],
    made: 'Plastic', kg: 0.6, mount: null, plate: null, angle: null,
    colours: [['Black', '#29292c'], ['White', '#e6e6e4']],
    works: { angle: 4.5, rim: [7.9, 6.2, 6.5], front: 16, corner: 2, edge: 0.6, base: '#ecebe7', sides: [[0, 1.6], [1.6, 0.4], [-9, 0]], seam: [[0, 4], [1, 8]], port: 0.12, plates: [{ on: 'back', x0: 0.04, x1: 0.28, z0: 0.05, z1: 0.95, finish: 'matte', text: 'DUCKY ONE 2 MINI', ink: '#85868c', most: 1 }],
      weight: [{ x0: 0.02, y0: 0.03, x1: 0.98, y1: 0.42, corner: 1, hex: '#ecebe7', finish: 'satin', raise: 1.6, bevel: 1.6, cut: true }, ...[[0.04, 0.14], [0.86, 0.96]].flatMap(([x0, x1]) => [{ x0, y0: 0.1, x1, y1: 0.37, corner: 0.6, hex: '#1e1e21', finish: 'matte', raise: -0.6, bevel: 0.4 }, { x0: x0 + 0.018, y0: 0.13, x1: x1 - 0.018, y1: 0.31, corner: 0.8, hex: '#2c2c30', finish: 'matte', raise: 0.7, bevel: 0.8 }]),
        { x0: 0.423, y0: 0.52, x1: 0.624, y1: 0.8, corner: 2, hex: '#b4b7bb', raise: 0.1, bevel: 0.3, cut: true, marks: [{ text: 'DUCKY', x: 0.24, y: 0.22, size: 0.5 }, { art: 'lines', gap: 3, thick: 0.6, from: 0.42, to: 0.92, deep: 0.1, shade: -0.7 }] }, { x0: 0.884, y0: 0.45, x1: 0.905, y1: 0.57, corner: 0.4, hex: '#1e1e21', finish: 'matte', raise: -0.8, marks: [{ art: 'lines', gap: 2.6, thick: 1, ink: '#dedede', deep: 0, shade: 0 }] }],
      feet: bars(37, 5, [0.21, 0.075], [0.79, 0.075], [0.09, 0.87], [0.91, 0.87]), screws: [] },
    weight: null, below: 'Glossy white plastic whatever colour the top is, and a metal plate where others stick a label.',
    story: 'It has no software. You set the lights by holding keys down in the right order, and the order is in a booklet. In 2020 HyperX had 3,700 made with a number on each. They were gone in a few hours.',
    says: 'It is stuck on the rainbow. There is a way to stop it. It is in the booklet.',
  },
  class60: {
    size: '60', name: 'Class60', by: 'MM Studio', year: 2023, price: 299,
    kind: '60%', note: 'A wide forehead with a little badge on it', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'],
    made: 'Aluminium', kg: null, mount: 'Leaf springs or top mount', plate: 'four plates, or none at all', angle: 7,
    colours: [['Silver and Red', '#b9bbbf', '#a3222c'], ['Retro White', '#e4dfd0', '#e4dfd0'], ['Navy and Black', '#34405f', '#232326'], ['Black', '#252528', '#232326']],
    works: { rim: [14.5, 28, 13], front: 19.5, corner: 4, edge: 1.2, base: 'metal', sides: [[0, 0]], seam: [[0, 0], [0.5, 0], [0.52, 3], [1, 3.6]], extras: [{ kind: 'badge', x: 0.2, y: -0.98, w: 1.75, h: 0.48, over: true, text: 'CLASS60', hex: '#c3c6cb', ink: '#26262a', finish: 'satin' }],
      weight: [{ x0: 0.055, y0: 0.13, x1: 0.945, y1: 0.54, corner: 6, hex: '#2b2b2e', finish: 'satin', raise: 0.6, marks: [{ art: 'lines', gap: 4, thick: 1.2, deep: 0.5, from: 0.05, to: 0.95 }] }], feet: bars(38, 7, ...four(0.08, 0.06, 0.92, 0.94)).map((f) => ({ ...f, r: 3 })), screws: [] },
    weight: { name: 'Black steel', about: 'Grooves run the whole length of it' }, below: 'A long black weight with grooves from end to end, and four rubber bars.',
    story: 'The idea came from an old paper about Symbolics computers. There is a solenoid inside, which is a metal pin that thumps every time you press a key. You can turn it off. People do not.',
    says: 'Stand back, I am turning the solenoid on. No, it is meant to do that.',
  },
  fc660c: {
    size: '65', name: 'Leopold FC660C', by: 'Leopold', year: 2013, price: 239,
    kind: '65%', note: '66 keys, with the arrows tucked into the corner', rows: [`${NUMBERS} |0.5 Ins`, `${TAB} |0.5 Del`, `${CAPS} |1.5`, `${SHIFT} Shift:2.25 ↑ |1`, 'Control:1.25 Code:1.25 Alt:1.25 _:6 Alt:1.25 Control:1.25 Fn:1.25 ← ↓ →'],
    made: 'Plastic', kg: 0.71, mount: null, plate: 'steel plate', angle: null, takes: ['topre-45'],
    colours: [['White', '#d8d1c0'], ['Black', '#262629']],
    works: { angle: 5, rim: [6.8, 8.3, 7.4], front: 18, corner: 2.5, edge: 0.8, sides: [[0, 1.4], [1.4, 0]], port: 0.74, plates: [{ on: 'front', x0: 0.72, x1: 0.97, z0: 0.2, z1: 0.78, finish: 'matte', text: 'C=Q/V=E(A/T)', ink: '#8b867b', most: 1 }],
      weight: [...[[0.063, 0.127], [0.873, 0.937]].flatMap(([x0, x1]) => [{ x0, y0: 0.08, x1, y1: 0.345, corner: 0.5, finish: 'matte', raise: -1.2, bevel: 0.4 }, { x0: x0 + 0.005, y0: 0.09, x1: x1 - 0.005, y1: 0.285, corner: 0.6, finish: 'matte', raise: 0.2, bevel: 0.6 }, { x0: x0 + 0.008, y0: 0.2, x1: x1 - 0.008, y1: 0.28, corner: 0.6, hex: '#2a282c', finish: 'matte', raise: 0.8, bevel: 0.6 }]),
        { x0: 0.411, y0: 0.092, x1: 0.448, y1: 0.18, corner: 0.4, hex: '#201f23', finish: 'matte', raise: -0.6, bevel: 0.4, marks: [{ art: 'bars', gap: 2.4, thick: 1, from: 0.35, to: 0.75, ink: '#dedede', deep: 0, shade: 0 }] },
        { x0: 0.404, y0: 0.373, x1: 0.594, y1: 0.636, corner: 1, hex: '#e6e6e8', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'LEOPOLD', x: 0.3, y: 0.52, size: 0.5, ink: '#1d1d20', deep: 0, shade: 0 }, { art: 'label', x: 0.86, y: 0.52, size: 0.5, ink: '#3a3a3e', deep: 0, shade: 0 }, { art: 'lines', gap: 3, thick: 0.5, from: 0.76, to: 0.95, ink: '#8b8c92', deep: 0, shade: 0 }] }],
      marks: [{ art: 'ring', x: 0.088, y: 0.5, gap: 4.4, thick: 0.6, ink: '#4a5fae', deep: 0, shade: 0 }, { text: 'OK', x: 0.088, y: 0.5, size: 0.5, ink: '#4a5fae', deep: 0, shade: 0 }], feet: bars(11, 11, ...four(0.04, 0.13, 0.96, 0.877)), screws: [] },
    weight: null, below: 'Feet that fold out, four tiny switches, and a blue stamp from somebody who checked it. It says OK.',
    story: 'There is a sum printed on the front edge. It is how you work out capacitance, which is how these switches know that you have pressed them. No other keyboard in the room gives you homework.',
    says: 'C equals Q over V. I looked it up. I still only type on it.',
  },
  'drop-alt': {
    size: '65', name: 'Drop ALT', by: 'Drop', year: 2018, price: 180,
    kind: '65%', note: 'The caps stand clear of the frame all round', rows: [`${NUMBERS} Del`, `${TAB} Home`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 0.71, mount: null, plate: null, angle: null,
    colours: [['Black', '#2c2d31']],
    works: { angle: 0, rim: [8.6, 8.4, 8.4], lid: -1.9, front: 12.4, corner: 6, edge: 0.8, base: '#969baa', sides: [[0, 0.6], [0.6, 0]], seam: 6, port: 0.05,
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 1, corner: 6, finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'DROP ALT', y: 0.45, size: 1.5, ink: '#e9e9ea', deep: 0, shade: 0 }, { text: 'MANUFACTURED IN CHINA', y: 0.62, size: 0.5, ink: '#a9aab0', deep: 0, shade: 0 }] },
        ...[0.17, 0.415, 0.595, 0.835].flatMap((y) => [0.041, 0.959].map((x) => ({ x0: x - 0.0132, y0: y - 0.038, x1: x + 0.0132, y1: y + 0.038, form: 'round', hex: '#b4b7bc', finish: 'satin', raise: -0.6, bevel: 0.6 })))],
      feet: bars(35, 8, ...four(0.077, 0.075, 0.923, 0.925)).map((f) => ({ ...f, r: 4, high: 1 })), screws: spots([0.086, 0.242], [0.498, 0.143], [0.914, 0.242], [0.085, 0.758], [0.305, 0.833], [0.747, 0.833], [0.896, 0.786]).map((s) => ({ ...s, r: 2 })) },
    weight: null, below: 'Eight round magnets, four down each side. The loose feet that tilt it snap on to them.',
    story: 'A band of light runs right round its middle. It came ready built, you could pull the switches out without a soldering iron, and you could change what every key did. That is normal now.',
    says: 'I lost one of the feet for a week. It was on the fridge.',
  },
  'ikki68-aurora': {
    size: '65', name: 'Ikki68 Aurora', by: 'Wuque Studio', year: 2021, price: 129,
    kind: '65%, in two parts', note: 'The four extra keys sit in a square of their own', rows: [`${NUMBERS} |0.25 Ins PgUp`, `${TAB} |0.25 Del PgDn`, `${CAPS} |2.25`, `${SHIFT} Shift:1.75 |1.25 ↑ |1`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Clear plastic', kg: 1.12, mount: 'Gaskets you can add or take out', plate: 'aluminium plate', angle: 6.5,
    colours: [['Mint', '#1f9a82'], ['Charcoal', '#46464a'], ['Mizu', '#e9ebee', '#a5c8df']],
    works: { rim: [7.2, 10, 12.3], front: 19, corner: 3, edge: 1.2, base: 'metal', sides: [[0, 1.2], [1.2, 0]], seam: [[0, 8.5], [1, 19]],
      extras: [{ kind: 'badge', x: 15.25, y: 2.16, w: 2, h: 0.62, hex: '#26272b', finish: 'satin' }, { kind: 'badge', x: 16.3, y: 3.05, w: 0.9, h: 0.9, hex: '#cfe6ee', finish: 'matte' }],
      marks: [...[0.13, 0.3, 0.47, 0.64, 0.81].flatMap((y) => [{ text: '.  ..  :  '.repeat(16), x: 0.51, y, size: 0.5, deep: 0, shade: 0.8 }, { text: '.        '.repeat(16), x: 0.5, y: y + 0.045, size: 1, deep: 0, shade: 0.6 }]), { text: 'W', y: 0.52, size: 4, ink: '#dfe2e6', finish: 'mirror', deep: -0.2, shade: 0 }],
      feet: dots(10, ...four(0.035, 0.085, 0.965, 0.915)), screws: spots(...[0.065, 0.355, 0.645, 0.935].flatMap((x) => [[x, 0.035], [x, 0.965]]), [0.015, 0.5], [0.985, 0.5]).map((s) => ({ ...s, r: 1.8 })) },
    weight: null, below: 'The circuit board shows through the plastic as rows of pale dots, behind a big silver W.',
    story: 'It stands on little gaskets, and you choose how many, so each one is as soft as its owner likes. Four lights shine up through a small chip beside the arrows. A blank one comes in the box.',
    says: 'I took out two gaskets. Then I put one back. That was most of a month.',
  },
  iron165: {
    size: '65', name: 'Iron165', by: 'Smith + Rune', year: 2019, price: 475,
    kind: '65%', note: 'A metal badge where the top corner key would be', rows: [`${NUMBERS} |1`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ Del`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Gaskets all the way round', plate: 'brass plate', angle: 7,
    colours: [['Plum and Black', '#543447', '#26262a']],
    works: { rim: [7.5, 7.5, 8.5], front: 16.8, corner: 1.5, edge: 0.6, base: 'metal', sides: [[0, 0.5], [0.5, 0]], extras: [{ kind: 'badge', x: 15.02, y: -0.06, w: 1, h: 1, hex: '#2a2a2e', finish: 'satin' }], plates: [{ on: 'back', x0: 0.03, x1: 0.97, z0: 0, z1: 0.36, finish: 'satin' }],
      weight: [{ x0: 0.082, y0: 0.235, x1: 0.915, y1: 0.745, corner: 0.6, hex: '#c9aa68', finish: 'satin', raise: 0.1, bevel: 0.5, marks: [{ text: 'SMITH + RUNE', size: 1 }] }], feet: dots(8, ...four(0.035, 0.16, 0.965, 0.86)), screws: spots(...[0.043, 0.348, 0.652, 0.957].flatMap((x) => [[x, 0.055], [x, 0.95]])).map((s) => ({ ...s, r: 1.6 })) },
    weight: { name: 'Satin brass', about: 'A wide sheet, set into a black frame' }, below: 'Brass in a black frame with eight small screws. The black comes round and shows at the back.',
    story: 'The makers\' mark is two Norse runes drawn as one, to bring your desk some luck. The plate has odd cuts in it, worked out on a computer so that every key gives by the same amount.',
    says: 'It is called Iron. It is aluminium and brass. I have asked about this.',
  },
  'realforce-87u': {
    size: 'tkl', name: 'Realforce 87U', by: 'Topre', year: 2009, price: 200, takes: ['topre-45'],
    kind: 'Tenkeyless', note: 'Each key sits on a rubber dome and a small spring', ...TKL('Control:1.5 Code Alt:1.5 _:6 Alt:1.5 Code Menu Control:1.5'),
    made: 'Plastic, in Japan', kg: 1.2, mount: null, plate: 'metal plate', angle: 4.6,
    colours: [['Ivory', '#dcdad2', '#a9a79f'], ['Black', '#2b2b2d', '#161618']],
    works: { rim: [9.1, 31, 13.6], front: 14.5, corner: 6, edge: 2.5, sides: [[0, 6, 4, 7], [-10, 6, 4, 7], [-10, 1], [-8, 0]], curve: [[0, 0], [0.1, 0], [0.16, 4], [0.5, 4], [0.56, 0], [1, 0]],
      extras: [{ kind: 'badge', x: 0.1, y: -1.15, w: 3.2, h: 0.7, over: true, text: 'REALFORCE', hex: '#a3a29e', finish: 'matte' }],
      weight: [{ x0: 0.06, y0: 0.03, x1: 0.94, y1: 0.05, corner: 0.5, raise: -1, finish: 'matte', cut: true }, { x0: 0.46, y0: 0.045, x1: 0.545, y1: 0.186, corner: 1, hex: '#1b1a1d', raise: -1.2, finish: 'matte' }, { x0: 0.387, y0: 0.073, x1: 0.431, y1: 0.144, corner: 0.5, hex: '#c9c7bf', raise: -0.4, finish: 'matte', marks: [{ art: 'bars', gap: 3.6, thick: 1.8, from: 0.25, to: 0.75, ink: '#3a3840' }] },
        ...[[0.057, 0.123], [0.877, 0.942]].flatMap(([a, b]) => [{ x0: a, y0: 0.075, x1: b, y1: 0.306, corner: 1.5, hex: '#2a292d', raise: -1.2, finish: 'matte' }, { x0: a + 0.006, y0: 0.083, x1: b - 0.006, y1: 0.25, corner: 1.5, hex: '#77767a', raise: 0.5, finish: 'matte', marks: [{ art: 'lines', gap: 4, thick: 1.2, from: 0.55, to: 0.95 }] }]),
        ...[0.077, 0.364, 0.641, 0.926].map((x) => ({ x0: x - 0.012, y0: 0.95, x1: x + 0.012, y1: 0.968, corner: 0.5, hex: '#1b1a1d', raise: -0.8, finish: 'matte', cut: true })),
        { x0: 0.431, y0: 0.506, x1: 0.573, y1: 0.73, corner: 0.8, hex: '#efeee9', raise: 0.1, finish: 'matte', cut: true, marks: [{ text: '87U', y: 0.2, size: 0.5, ink: '#29272e', deep: 0, shade: 0 }, { art: 'lines', gap: 4, thick: 1, from: 0.42, to: 0.68, ink: '#8d8b92', deep: 0, shade: 0 }, { art: 'bars', gap: 2.4, thick: 1.2, from: 0.76, to: 0.92, ink: '#29272e', deep: 0, shade: 0 }] }],
      feet: bars(11, 24, [0.123, 0.88], [0.879, 0.88]), screws: [] },
    weight: null, below: 'A white sticker, two grey flip-out feet, a few tiny switches and a channel to tuck the cable into.',
    story: 'Realforce went on sale to the public in 2001, and the case hardly changed for fifteen years. The stems are round, so no ordinary artisan fits until you open it up and swap the sliders. People do.',
    says: 'I took out 87 small plastic parts so that one keycap would fit. Look at it, though.',
  },
  'wooting-80he': {
    size: 'tkl', name: 'Wooting 80HE', by: 'Wooting', year: 2024, price: 200, takes: ['wooting-lekker', 'gateron-magnetic-jade'],
    kind: 'Tenkeyless, 84 keys', note: 'Squeezed up, with a bar of light by the arrows', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 M1 |0.25 Print Pause', `${TILDE} |0.25 Ins PgUp`, `${TAB} |0.25 Del PgDn`, CAPS, `${SHIFT} Shift:2.75 |0.25 ↑`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Ctrl:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Recycled plastic, or zinc', kg: 0.79, kgAbout: 'or 2.16 in zinc', mount: 'A silicone sheet with gasket tabs', plate: 'polycarbonate plate', angle: 2.8,
    colours: [['Ghost', '#4a4a4c'], ['Frost', '#d9dcdf'], ['Black', '#1f1f21']],
    works: { rim: [8.7, 14.5, 8.5], front: 19.4, corner: 4, edge: 1, sides: [[0, 1.4], [1.4, 0]], seam: -10, extras: [{ kind: 'badge', x: 15.35, y: 3.55, w: 1.8, h: 0.28, hex: '#e8eef2', finish: 'matte' }],
      weight: [...[[0.089, 0.17], [0.905, 0.17]].map(([x, y]) => ({ x0: x - 0.065, y0: y - 0.07, x1: x + 0.065, y1: y + 0.07, corner: 3, hex: '#b3b3b6', raise: 1.2, finish: 'matte' })), ...[[0.08, 0.935], [0.495, 0.891], [0.918, 0.935]].map(([x, y]) => ({ x0: x - 0.043, y0: y - 0.044, x1: x + 0.043, y1: y + 0.044, corner: 3, hex: '#b3b3b6', raise: 1.2, finish: 'matte' })),
        { x0: 0.393, y0: 0.344, x1: 0.598, y1: 0.663, corner: 1.5, hex: '#161518', raise: 0.1, finish: 'matte', cut: true, marks: [{ text: '80HE', y: 0.26, size: 1, ink: '#e6e6e8', deep: 0, shade: 0 }, { art: 'lines', gap: 4.2, thick: 1, from: 0.5, to: 0.86, ink: '#7d7c84', deep: 0, shade: 0 }] }],
      feet: [], screws: spots([0.031, 0.065], [0.262, 0.065], [0.495, 0.065], [0.73, 0.065], [0.965, 0.065]) },
    weight: null, below: 'Five pale rubber pads and a label. On the clear ones you can read the names of the people who made it.',
    story: 'Magnets read how far down each key is, so you decide where a press begins. More than 23,000 people paid for one before it was made. That took 32 days. Then they waited.',
    says: 'Mine are set to a tenth of a millimetre. I have typed whole words by resting.',
  },
  rainy75: {
    size: '75', name: 'Rainy 75', by: 'Wobkey', year: 2024, price: 139,
    kind: '75%', note: 'A small cloud beside the arrows, raining', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Del Home', `${TILDE} End`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Fn:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 2, mount: 'Gasket', plate: 'FR4 or polypropylene plate', angle: 7,
    colours: [['Milk White', '#e9e6dd'], ['Black', '#232326'], ['Silver', '#c4c6ca'], ['Purple', '#8d7fb8'], ['Pink', '#e3b4c0'], ['Yellow', '#e6c65a'], ['Red', '#ab2a30']],
    works: { rim: [6.4, 10, 10.6], front: 20, corner: 3, edge: 0.8, sides: slab(18, 1.5, 5.5, 1.5), extras: [{ kind: 'badge', x: 15.2, y: 4.68, w: 0.62, h: 0.24, hex: '#a3a5a8', inset: 0.1, over: true, finish: 'satin' }, { kind: 'badge', x: 15.34, y: 4.5, w: 0.32, h: 0.24, hex: '#a3a5a8', inset: 0.1, over: true, finish: 'satin' }],
      weight: [{ x0: 0.055, y0: 0.157, x1: 0.945, y1: 0.578, corner: 1, hex: '#8f9093', finish: 'satin' }, ...[[0.205, 0.53, 0.018], [0.225, 0.5, 0.022], [0.246, 0.53, 0.018]].map(([x, y, r]) => ({ x0: x - r, y0: y - r * 2.27, x1: x + r, y1: y + r * 2.27, form: 'round', hex: '#6f7074', finish: 'satin', raise: 0.5 })),
        ...[[0.232, 0.59, 0.02], [0.255, 0.555, 0.026], [0.283, 0.59, 0.021]].map(([x, y, r]) => ({ x0: x - r, y0: y - r * 2.27, x1: x + r, y1: y + r * 2.27, form: 'round', hex: '#a9abaf', finish: 'satin', raise: 1 })), { x0: 0.222, y0: 0.59, x1: 0.296, y1: 0.638, corner: 2, hex: '#a9abaf', finish: 'satin', raise: 1, cut: true }],
      marks: [{ text: '/////', x: 0.258, y: 0.71, size: 0.5, deep: 0.7 }], feet: bars(30, 2.5, [0.075, 0.1], [0.925, 0.1], [0.075, 0.905], [0.925, 0.905]), screws: [] },
    weight: { name: 'Textured steel', about: 'With two clouds sitting on its edge' }, below: 'A wide strip of steel, two clouds that overlap it, and a little rain cut into the metal below.',
    story: 'It is named after the sound it is meant to make. It came all metal and ready to type on for 139 dollars, or 99 with less inside. The slope is fixed, so you had better like seven degrees.',
    says: 'Listen. That is rain. No, the other rain is outside.',
  },
  'otd-360c': {
    size: 'tkl', name: 'OTD 360C', by: 'OTD', year: 2014, price: 450,
    kind: 'Tenkeyless, winkeyless', note: 'A bright red plate shows between the keys', ...TKL('Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5'),
    made: 'Aluminium', kg: null, mount: null, plate: 'red aluminium plate', angle: 6.2,
    colours: [['Apple Silver', '#bfc1c3'], ['Grey', '#5c5f64']],
    works: { rim: [4.5, 7, 8], front: 18.7, port: 0.78, corner: 3.5, edge: 0.8, sides: slab(18.4, 0.4, 2, 3.5), seam: -9, plate: '#a3262f', extras: [{ kind: 'badge', x: 15.4, y: 3.62, w: 2.7, h: 0.76, text: '360', hex: 'shell', over: true }],
      weight: [{ x0: 0.138, y0: 0.1, x1: 0.86, y1: 0.51, corner: 2, hex: '#a5834a', finish: 'satin', raise: 0.2, marks: [{ text: '360C', x: 0.57, y: 0.42, size: 1.5 }, { text: 'POWERED BY OTD', x: 0.57, y: 0.72, size: 0.5 }] }],
      feet: dots(10, [0.05, 0.07], [0.95, 0.07], [0.04, 0.93], [0.96, 0.93]), screws: spots([0.169, 0.3], [0.83, 0.3], [0.24, 0.045], [0.415, 0.045], [0.647, 0.045], [0.36, 0.96], [0.65, 0.96]) },
    weight: { name: 'Bare brass', about: 'It has gone darker since, as brass does' }, below: 'A long plate of old brass, held by two screws, that tells you what this is and who is behind it.',
    story: 'OTD is a Korean keyboard community, and 360C is short for 360 Corsa. The controller is theirs too, and it cannot be reprogrammed. Every key does what it says on it and nothing else.',
    says: 'What is the brass for? This. You, turning it over. That is what it is for.',
  },
  'keycult-1-tkl': {
    size: 'tkl', name: 'Keycult No. 1 TKL', by: 'Keycult', year: 2019, price: 515,
    kind: 'Tenkeyless', note: 'A thin line of metal let into each side', ...TKL('Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5'),
    made: 'Aluminium', kg: 2.1, mount: 'Gasket', plate: 'aluminium or brass plate', angle: 8,
    colours: [['Black', '#1d1d20', '#c9cacc'], ['Silver', '#cbccce', '#c9cacc'], ['Burgundy', '#5a1a22', '#c9cacc'], ['Navy', '#1f3a63', '#c9a75e']],
    works: { rim: [3.65, 7, 8], front: 20.16, corner: 3, edge: 1, sides: slab(19.6, 0.5, 4, 16), plates: ['left', 'right'].map((on) => ({ on, x0: 0.05, x1: 0.95, z0: 0.56, z1: 0.64, finish: 'brushed' })),
      weight: [{ ...within({ x0: 0.165, y0: 0.3, x1: 0.615, y1: 0.765 }, [0.24, 0.3], [0.615, 0.3], [0.335, 0.765], [0.19, 0.765], [0.17, 0.62], [0.175, 0.45], [0.2, 0.35]), corner: 0.8, finish: 'satin', raise: 0.3 }, { ...within({ x0: 0.415, y0: 0.3, x1: 0.835, y1: 0.765 }, [0.675, 0.3], [0.77, 0.3], [0.81, 0.37], [0.83, 0.5], [0.83, 0.64], [0.81, 0.765], [0.415, 0.765]), corner: 0.8, finish: 'satin', raise: 0.3 }],
      feet: dots(8, [0.23, 0.14], [0.77, 0.14], [0.085, 0.91], [0.915, 0.91]), screws: spots([0.28, 0.95], [0.5, 0.95], [0.72, 0.95]) },
    weight: { name: 'Steel or brass', about: 'Two windows of it, and the lines at the sides' }, below: 'Two windows of bare metal with a slanting bar between them. You have seen that bar copied since.',
    story: 'The first run, in 2017, was small and private and not trying to be noticed. It was noticed. Nearly two years later it was drawn again from nothing, and no part of this one fits the old one.',
    says: 'Please do not say what it cost. The person I came with is right behind you.',
  },
  'type-k': {
    size: 'alice', name: 'Type-K', by: 'Gok', year: 2023, price: 650, priceAbout: 'as one shop listed it',
    kind: 'Alice, tented', note: 'Both halves lean outwards, like a low roof', tilt: 0.09,
    rows: ['|0.5 Esc |0.25 ` 1 2 3 4 5 6 |1.25 7 8 9 0 - = \\ Del', '|0.375 !Ins |0.25 Tab:1.5 Q W E R T |1.375 Y U I O P [ ] Backspace:1.5', '|0.1875 !Home |0.25 Caps_Lock:1.75 A S D F G |1.75 H J K L : \' Enter:2.25', '!End |0.25 Shift:2.25 Z X C V B |1.125 B N M , . / Shift:2.25', '|1.25 Control:1.5 |1.5 Alt:1.5 _:3 |0.625 _:3 Alt:1.5 |2.25 Control:1.5'],
    made: 'Aluminium and polycarbonate', kg: null, mount: 'Silicone grommets', plate: 'aluminium or polycarbonate plate', angle: 4.5,
    colours: [['Black', '#1f1f21'], ['Silver', '#c6c7ca'], ['Beige', '#cfc8ba']],
    works: { rim: [4.6, 7.8, 8], front: 19, corner: 2.5, edge: 0.8, base: '#2b2430', seam: 5, sides: [[0, 0.6], [5, 0.6], [5, 0], [6, 0]],
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 0.46, corner: 0.2, hex: '#a3a3a4', finish: 'satin', raise: 0.3 }], marks: [{ text: 'TYPE K', x: 0.2, y: 0.8, size: 1, ink: '#8b8494', deep: 0.2, shade: 0 }],
      plates: [{ on: 'back', x0: 0, x1: 1, z0: 0, z1: 0.2, hex: '#a3a3a4', finish: 'satin' }, { on: 'left', x0: 0, x1: 0.42, z0: 0, z1: 0.2, hex: '#a3a3a4', finish: 'satin' }, { on: 'right', x0: 0.58, x1: 1, z0: 0, z1: 0.2, hex: '#a3a3a4', finish: 'satin' }],
      feet: bars(42, 5, ...four(0.1, 0.06, 0.9, 0.94)), screws: spots([0.02, 0.05], [0.345, 0.05], [0.655, 0.05], [0.98, 0.05], [0.02, 0.95], [0.345, 0.95], [0.655, 0.95], [0.98, 0.95]) },
    weight: { name: 'Stainless steel', about: 'The back half, sandblasted or polished' }, below: 'Steel at the back, dark smoky plastic at the front, and four long rubber feet.',
    story: 'Gok wanted an Alice, and then wanted most of it different. Seven prototypes later it had a peak in the middle, a smaller right Shift, and lights after the talking car in Knight Rider.',
    says: 'I asked it to drive me home. It is still thinking about it.',
  },
  'akko-alice-plus': {
    size: 'alice', name: 'Akko Alice Plus', by: 'Akko', year: 2022, price: 130,
    kind: 'Alice', note: 'Arrows, and three more keys down the right', tilt: 0.09,
    rows: ['|0.5 Esc 1 2 3 4 5 6 |0.25 7 8 9 0 - = Backspace:2 |1 !Del', '|0.25 Tab:1.5 Q W E R T |0.75 Y U I O P [ ] \\:1.5 |0.75 !PgUp', '|0.125 Caps_Lock:1.75 A S D F G |1 H J K L : \' Enter:2.25 |0.625 !PgDn', 'Shift:2.25 Z X C V B |0.375 B N M , . / Shift:1.75 |0.375 v↑', 'Control:1.5 |1.25 Alt:1.5 _:2.25 Code |0.25 _:2.75 Alt:1.5 Fn |1.75 v← v↓ v→'],
    made: 'Painted acrylic', kg: 0.84, mount: 'Silicone gaskets', plate: 'polycarbonate plate', angle: 4,
    colours: [['White', '#e6e8ec'], ['Black', '#29292d']],
    works: { rim: [11.6, 8.3, 9], front: 22, port: 0.85, corner: 6, edge: 2.4, sides: [[0, 1.6], [1.6, 0]], seam: -7, curve: [[0, 0], [1, 7.5]],
      weight: [{ x0: 0.091, y0: 0.19, x1: 0.905, y1: 0.66, corner: 2, hex: '#d8705c', finish: 'matte', raise: -0.3 }, { x0: 0.095, y0: 0.4, x1: 0.901, y1: 0.655, corner: 1, hex: '#e6a564', finish: 'matte', raise: -0.3, cut: true },
        ...[[0.2, 0.46, 0.33], [0.3, 0.36, 0.42], [0.52, 0.42, 0.66], [0.68, 0.33, 0.82], [0.78, 0.44, 0.897]].map(([a, y, b]) => ({ ...within({ x0: a, y0: y, x1: b, y1: 0.65 }, [a, 0.65], [(a + b) / 2, y], [b, 0.65]), corner: 0.3, hex: '#4f9f83', finish: 'matte', raise: -0.3, cut: true })),
        ...[[0.3, 0.52, 0.48], [0.6, 0.55, 0.76]].map(([a, y, b]) => ({ ...within({ x0: a, y0: y, x1: b, y1: 0.65 }, [a, 0.65], [(a + b) / 2, y], [b, 0.65]), corner: 0.3, hex: '#d9b04e', finish: 'matte', raise: -0.3, cut: true })),
        ...[[0.1, 0.205, 0.2, 0.25], [0.1, 0.25, 0.16, 0.3], [0.79, 0.205, 0.896, 0.25], [0.84, 0.25, 0.896, 0.3], [0.34, 0.205, 0.42, 0.235], [0.55, 0.205, 0.64, 0.235]].map(([x0, y0, x1, y1]) => ({ x0, y0, x1, y1, form: 'pill', hex: '#f1e6d2', finish: 'matte', raise: -0.3, cut: true })),
        ...[[0.1, 0.56, 0.18, 0.61], [0.13, 0.5, 0.2, 0.545], [0.8, 0.56, 0.893, 0.61], [0.79, 0.5, 0.86, 0.545]].map(([x0, y0, x1, y1]) => ({ x0, y0, x1, y1, form: 'pill', hex: '#5d6b2f', finish: 'matte', raise: -0.3, cut: true }))],
      marks: [{ text: 'ALICE PLUS', x: 0.83, y: 0.79, size: 0.5, ink: '#1d1b22', deep: 0, shade: 0 }],
      feet: [{ x: 0.055, y: 0.12, w: 18, h: 18, r: 9, high: 9 }, { x: 0.945, y: 0.12, w: 18, h: 18, r: 9, high: 9 }, ...dots(8, [0.055, 0.88], [0.5, 0.92], [0.945, 0.88])], screws: spots([0.02, 0.04], [0.288, 0.04], [0.56, 0.04], [0.8, 0.04], [0.98, 0.04], [0.02, 0.46], [0.98, 0.46], [0.02, 0.95], [0.23, 0.95], [0.766, 0.95], [0.98, 0.95]) },
    weight: null, below: 'A painted scene behind a window, hills and clouds and pine trees, and two big rubber balls to stand on.',
    story: 'An Alice that came built for 130 dollars, with spare keycaps, a spare plate and a coiled cable in the box. There were flip-out feet in there too. You stuck them on with tape, wherever you thought best.',
    says: 'It came with feet, but no idea where to put them. Same as me.',
  },
  maja: {
    size: 'alice', name: 'Maja', by: 'Vulcan and KBDfans', year: 2020, price: 359, priceAbout: 'what one buyer paid',
    kind: 'Alice, with arrows', note: 'It sits at eight degrees, on a base set well in', tilt: 0.09,
    rows: ['|0.5 Esc 1 2 3 4 5 6 |0.75 7 8 9 0 - = Backspace:2 |0.75 !Home', '|0.25 Tab:1.5 Q W E R T |1 Y U I O P [ ] \\:1.5 |0.75 !PgDn', '|0.125 Caps_Lock:1.75 A S D F G |1.375 H J K L : \' Enter:2.25 |0.5 !Del', 'Shift:2.25 Z X C V B |0.75 Fn N M , . / Shift:1.75 |0.25 v↑', 'Control:1.5 |1.25 Code:1.5 _:2.25 Alt:1.25 |0.25 _:2.75 Alt:1.5 |2.75 v← v↓ v→'],
    made: 'Aluminium or polycarbonate', kg: null, mount: 'Top mount', plate: 'brass plate', angle: 8,
    colours: [['Blue', '#465d70', '#c3a04f'], ['Green', '#62774f', '#c3a04f'], ['Rose Gold', '#d6a493', '#c3a04f']],
    works: { rim: [11, 9, 9], front: 18.79, corner: 4, edge: 1, sides: [[0, 0.8, 21, 5], [-17, 0.8, 3, 5], [-17, 0], [-15, 0]],
      weight: [{ x0: 0.097, y0: 0.22, x1: 0.903, y1: 0.64, corner: 2, finish: 'satin', raise: 0.2 }, { x0: 0.437, y0: 0.265, x1: 0.563, y1: 0.595, points: Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 2 ? 0.33 : 0.5; return [0.5 + r * Math.sin(a), 0.5 - r * Math.cos(a)]; }), corner: 0.2, finish: 'satin', raise: 0.7, marks: [{ art: 'ring', gap: 13, thick: 1.2 }, { art: 'rays', count: 8, gap: 6, thick: 1.2, reach: 0.4 }, { art: 'ring', gap: 5.5, thick: 1.2 }] }],
      feet: dots(9, [0.045, 0.24], [0.955, 0.24], [0.045, 0.92], [0.955, 0.92]), screws: [] },
    weight: { name: 'Sandblasted brass', about: 'With the sun of Majapahit cut into it' }, below: 'A long bar of brass with an eight-pointed sun in the middle of it, and nothing else to look at.',
    story: 'Named after Majapahit, an empire that once ran a great deal of southeast Asia. The sun on the brass was its emblem. Plenty of keyboards borrow a grand old name. This one brought the paperwork.',
    says: 'People ask me who Maja is. There is a short answer and a very long one.',
  },
  'keychron-k2-v2': {
    size: '75', name: 'Keychron K2 V2', by: 'Keychron', year: 2020, price: 79,
    plain: ['F4'],      // you start with it, so it has the places of the game's own 75%: four in this row make a set a good deal harder
    kind: '75%', note: 'No gaps anywhere, and it works without a cable',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Del Light', `${TILDE} PgUp`, `${TAB} PgDn`, `${CAPS} Home`, `${SHIFT} Shift:1.75 ↑ End`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl ← ↓ →'],
    made: 'Plastic', kg: 0.66, mount: null, plate: null, angle: 5.4,
    colours: [['Black', '#2b2c2f']],
    works: { rim: [4.1, 4.4, 4.3], front: 20, corner: 2, edge: 0.6, sides: slab(18.5, 3, 9, 4), plates: [{ on: 'back', x0: 0.46, x1: 0.54, z0: 0, z1: 1, hex: '#2b2c2f', finish: 'matte' }, ...[[0.2, 0.28], [0.35, 0.4], [0.46, 0.51]].map(([x0, x1]) => ({ on: 'left', x0, x1, z0: 0.42, z1: 0.6, hex: '#0f0f11', finish: 'matte' }))],
      weight: [...[[0.06, 0.145, 0.045], [0.855, 0.94, 0.955]].flatMap(([a, b]) => [{ x0: a, y0: 0.1, x1: b, y1: 0.34, corner: 2, hex: '#17171a', raise: -1.2, finish: 'matte' }, { x0: a + 0.008, y0: 0.115, x1: b - 0.008, y1: 0.265, corner: 1, hex: '#3b3c40', raise: 0.5, finish: 'matte' }, { x0: a + 0.022, y0: 0.115, x1: b - 0.022, y1: 0.215, corner: 1, hex: '#2b2c2f', raise: 0.3, finish: 'matte' }]),
        { x0: 0.415, y0: 0.38, x1: 0.585, y1: 0.56, corner: 1.5, hex: '#121214', raise: 0.1, finish: 'matte', cut: true, marks: [{ text: 'K2', x: 0.14, y: 0.3, size: 0.5, ink: '#e4e4e6', deep: 0, shade: 0 }, { art: 'lines', gap: 3.4, thick: 0.9, from: 0.55, to: 0.9, ink: '#77777d', deep: 0, shade: 0 }] }, { x0: 0.505, y0: 0.46, x1: 0.575, y1: 0.535, corner: 0.3, hex: '#ececee', raise: 0.1, finish: 'matte', cut: true, marks: [{ art: 'bars', gap: 2.4, thick: 1.2, ink: '#121214', deep: 0, shade: 0 }] }],
      feet: [{ x: 0.037, y: 0.19, w: 5.5, h: 19, r: 2.7 }, { x: 0.963, y: 0.19, w: 5.5, h: 19, r: 2.7 }, { x: 0.09, y: 0.91, w: 21, h: 5.5, r: 2.7 }, { x: 0.91, y: 0.91, w: 21, h: 5.5, r: 2.7 }], screws: [] },
    weight: null, below: 'Flip-out feet with two heights, four rubber pads, and a black sticker with a bar code.',
    story: 'It talks to three machines at once and has a little switch for Mac or Windows. The first version lay flat on the desk. For the second they gave it a slope, and then a choice of two more.',
    says: 'This is my work one. It has sat through every meeting I have.',
  },
  'kbd75-v2': {
    size: '75', name: 'KBD75 V2', by: 'KBDfans', year: null, price: 170, priceAbout: 'about, for one ready built',
    kind: '75%', note: 'Sixteen keys across, in one solid block',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Lock Del', `${TILDE} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 ← ↓ →'],
    made: 'Aluminium', kg: 1.22, kgAbout: 'for the case alone', mount: 'Tray mount', plate: 'aluminium, brass or plastic plate', angle: 6,
    colours: [['Grey', '#73747c', '#73747c'], ['Black', '#232326', '#232326'], ['Silver and Grey', '#c9cacd', '#73747c'], ['Red', '#b0252c', '#b0252c'], ['Purple', '#a34cc0', '#a34cc0']],
    works: { rim: [6, 7, 7], front: 19, port: 0.07, corner: 2.5, edge: 0.6, base: 'metal', seam: -16.6, sides: [[0, 0.6], [0.6, 0]],
      weight: [{ x0: 0.04, y0: -0.1, x1: 0.96, y1: 0.285, corner: 7, finish: 'matte', raise: 0.2 }, ...Array.from({ length: 36 }, (_, i) => { const at = [[0, 0.8], [11, 0.44], [17.5, 0.65], [25, 0.44], [35, 0.78]], n = at.findIndex(([q]) => q >= i), [a, p] = at[Math.max(0, n - 1)], [b, q] = at[n], x = 0.045 + i * 0.026; return { x0: x - 0.0038, y0: 0.33, x1: x + 0.0038, y1: p + ((q - p) * (i - a)) / (b - a || 1), form: 'pill', hex: '#1d1c21', finish: 'matte', raise: -1, cut: true }; })],
      feet: dots(10, ...four(0.03, 0.08, 0.97, 0.92)), screws: spots([0.11, 0.14], [0.89, 0.14], [0.055, 0.965], [0.5, 0.965], [0.945, 0.965]) },
    weight: null, below: 'Slots of every length, whose ends draw a line of hills, under a wide bar with two screws in it.',
    story: 'You could have the kit, or for two dollars more you could have it soldered for you. A clear strip runs round the middle so that light spills onto the desk. It was the sensible way in to all this.',
    says: 'Those lines underneath? That is a graph of my savings.',
  },
};

/**
 * The part of a real keyboard that is drawn beside the page once it is yours: every place on it, among some of
 * its other keys. It is `close` in boards.js, worked out from the names on the keys. Where there is no such key, a blank one goes.
 */
function closeOf(size, { keys, zones }) {
  const held = (legend) => keys.find((k) => k.slot !== undefined && k.legend === legend)?.slot, nth = (zone, i) => zones.find((z) => z.id === zone)?.slots[i], E = nth('esc', 0), [W, A, S, D] = ['W', 'A', 'S', 'D'].map(held), up = held('↑'), low = ['←', '↓', '→'].map(held);
  const left = (s) => s.map((name) => (typeof name !== 'string' ? name : keys.find((k) => k.legend === name && k.slot === undefined) ?? { legend: '', w: 1, kind: 'mod', right: false }));
  const right = (s) => s.map((name) => (typeof name !== 'string' || name === '.' ? name : keys.findLast((k) => k.legend === name && k.slot === undefined) ?? { legend: '', w: 1, kind: 'mod', right: true }));
  const rows = (...pairs) => pairs.map(([a, b]) => [...left(a), null, ...right(b)]), top = [E, 'F1', 'F2', 'F3', 'F4'].map((f, i) => (i ? held(f) ?? f : f));
  if (size === '40') return rows([[E, 'Q', 'W'], ['O', 'P', 'Backspace']], [['Tab', 'A', 'S'], ['K', 'L', 'Enter']], [['Shift', 'Z', 'X'], [nth('thumbs', 0), nth('thumbs', 1), '']]);
  if (size === '60') return rows([[E, '1', '2'], ['0', '-', '=']], [['Q', W, 'E'], ['P', '[', ']']], [[A, S, D], ['L', ':', '\'']]);
  if (size === '65') return rows([[E, '1', '2'], ['-', '=', 'Backspace']], [['Q', W, 'E'], ['Shift', up, 'End']], [[A, S, D], low]);
  if (size === '75') return rows([top, ['F10', 'F11', 'F12']], [['Q', W, 'E', 'R', 'T'], ['P', '[', ']']], [[A, S, D, 'F', 'G'], ['Shift', up, '.']], [['Z', 'X', 'C', 'V', 'B'], low]);
  if (size === 'tkl') { const nav = [0, 1, 2, 3, 4, 5].map((i) => nth('nav', i) ?? '.'), [a, b] = nav[5] === '.' ? [[nav[0], nav[1], '.'], [nav[2], nav[3], '.']] : [nav.slice(0, 3), nav.slice(3)]; return rows([top, a], [['Q', W, 'E', 'R', 'T'], b], [[A, S, D, 'F', 'G'], ['.', up, '.']], [['Z', 'X', 'C', 'V', 'B'], low]); }
  // An Alice has its macros down the left. The fourth one, which only a few have, goes beside Esc.
  const m = [0, 1, 2, 3].map((i) => nth('macros', i));
  return rows([[E, m[3] ?? '1', '2', '3', '4'], ['8', '9', '0']], [[m[0], 'Tab', 'Q', W, 'E'], ['U', 'I', 'O']], [[m[1], 'Caps Lock', A, S, D], up === undefined ? ['J', 'K', 'L'] : ['K', up, 'L']], [[m[2] ?? '', 'Shift', 'Z', 'X', 'C'], up === undefined ? ['N', 'M', ','] : low]);
}

/** Work one of them out from its plan. */
export function realOf(id, { size, rows, gaps, tilt, colours, plain = [], ...rest }) {
  const { boost } = LAYOUTS[size], all = rows.map((row) => keysOf(row, HOLDS[size], size, plain)), holds = HOLDS[size].filter((z) => all.flat().some((k) => k[3] === z)), layout = build(id, { name: rest.name, boost, rows: all, gaps, tilt, zones: Object.fromEntries(holds.map((z) => [z, z === 'esc' ? all.flat().find((k) => k[3] === z)[0] : NAMES[z]])) });
  layout.close = closeOf(size, layout);
  if (rest.takes?.every((s) => SWITCHES[s].fits === 'Topre')) for (const it of [layout, ...layout.keys]) it.topre = true;
  addReal(id, layout);
  return { id, size, ...rest, layout, colours: colours.map(([name, hex, metal]) => ({ name, hex, metal })) };
}

/** Every one of them, by its id. */
export const REALS = Object.fromEntries(Object.entries({ ...PLANS, ...MORE }).map(([id, plan]) => [id, realOf(id, plan)]));

/** Its case in one of its colours. */
export function worksOf(b, { hex, metal } = b.colours[0]) {
  const own = (p) => ({ ...p, hex: p.hex ?? metal ?? hex });
  return { angle: b.angle ?? 6, ...b.works, shell: hex, extras: (b.works.extras ?? []).map((e) => (e.hex === 'shell' ? { ...e, hex, ink: mix(hex, '#17131c', 0.45) } : e)), base: b.works.base === 'metal' ? metal : b.works.base, weight: (b.works.weight ?? []).map(own), plates: (b.works.plates ?? []).map(own) };
}

/**
 * The real keyboard that somebody has in front of them, or null if it is one of the game's own: what is known of it, which
 * switches are in it, and its case in its colour. Other people carry theirs about with them. Yours is in `owned`, by its id.
 */
export function rigOf(own) {
  if (own.built) return own;
  const built = REALS[own.layout], mine = built && own.owned?.find((g) => g.id === built.id);
  if (!built) return null;
  const colour = built.colours.find((c) => c.name === mine?.colour) ?? built.colours[0];
  return { built, colour: colour.name, shell: colour.hex, works: worksOf(built, colour), switch: mine?.switch };
}

/** The case of the keyboards that Deskworks sells, which is a plain one with a label under it. */
export const stockWorks = (layout) => ({ marks: [{ text: 'DESKWORKS', y: 0.46, size: 0.5 }, { text: layout.name, y: 0.58, size: 0.5 }] });
