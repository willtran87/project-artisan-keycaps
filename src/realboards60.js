import { CAPS, NUMBERS, SHIFT, TAB, TAB_BACK, TILDE, bars, dots, four, spots, within } from './boardparts.js';

// Number pads on both sides, two from Duck, and a few with something to look at round the back.
// What is printed on a piece, a flat piece of any outline, the same piece on the other side, and a road of a given width.
const print = (text, x, y, size = 0.5, ink = '#d9d9dc') => ({ text, x, y, size, ink, deep: 0, shade: 0 });
const shape = (box, at, like) => ({ ...within(box, ...at), corner: 1, finish: 'matte', ...like });
const flipped = (p) => ({ ...p, x0: 1 - p.x1, x1: 1 - p.x0, points: p.points?.map(([x, y]) => [1 - x, y]) }), both = (list) => [...list, ...list.map(flipped)];
const road = (wide, hex, ...at) => at.slice(1).map((to, i) => ({ x0: 0, y0: 0, x1: 1, y1: 1, points: [at[i], to], corner: wide / 2, hex, raise: 0.1, bevel: 0, finish: 'matte', cut: true }));
const bit = (x0, y0, x1, y1, hex, raise = 0.4, more) => ({ x0, y0, x1, y1, corner: 1, hex, finish: 'matte', raise, bevel: 0.4, ...more });
// A small screw in the top of the case, and something thin and flat on it.
const bolt = (x, y) => ({ kind: 'knob', x: x - 0.13, y: y - 0.13, w: 0.26, h: 0.26, over: true, inset: 0, high: 2.4, hex: '#b9bcc2' });
const flat = (x, y, w, h, hex, high = 1.7) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, high, hex, finish: 'matte' });
// A piece let into a wall, and one that lies on top of another.
const wall = (on, x0, x1, z0, z1, hex, more) => ({ on, x0, x1, z0, z1, hex, finish: 'matte', ...more }), onto = (on, x0, x1, z0, z1, hex, more) => wall(on, x0, x1, z0, z1, hex, { raise: 0.5, ...more });

// Boston under the Boston. Streets that run a few different ways, and the river and the harbour left black.
const INK = '#d6d6d8', NIGHT = '#17171a';
const streets = (at, ...marks) => { const xs = at.map((p) => p[0]), ys = at.map((p) => p[1]); return shape({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, at, { hex: NIGHT, raise: 0.1, bevel: 0, cut: true, marks: marks.map((m) => ({ ink: INK, deep: 0, shade: 0, thick: 0.6, ...m })) }); };
const RIVER = [[0.03, 0.55], [0.13, 0.5], [0.22, 0.52], [0.29, 0.4], [0.33, 0.24], [0.38, 0.22], [0.4, 0.4], [0.44, 0.56], [0.52, 0.55], [0.6, 0.42], [0.66, 0.24]];
const BOSTON = [
  bit(0.012, 0.03, 0.988, 0.97, NIGHT, 0.3, { corner: 5 }),
  streets([[0.09, 0.07], [0.3, 0.07], [0.32, 0.24], [0.27, 0.42], [0.2, 0.5], [0.06, 0.5], [0.05, 0.24]], { art: 'waves', gap: 5, long: 7 }, { art: 'bars', gap: 6.2 }),
  streets([[0.31, 0.06], [0.56, 0.06], [0.5, 0.3], [0.41, 0.38], [0.37, 0.18], [0.33, 0.2]], { art: 'grid', gap: 4.4 }),
  streets([[0.57, 0.06], [0.72, 0.06], [0.66, 0.24], [0.59, 0.4], [0.52, 0.53], [0.45, 0.53], [0.42, 0.4], [0.51, 0.31]], { art: 'slant', gap: 4 }, { art: 'waves', gap: 5.4, long: 5 }),
  streets([[0.04, 0.6], [0.22, 0.56], [0.3, 0.44], [0.34, 0.3], [0.38, 0.42], [0.36, 0.66], [0.26, 0.93], [0.06, 0.93]], { art: 'slant', gap: 5 }, { art: 'lines', gap: 5.6 }),
  streets([[0.38, 0.52], [0.43, 0.6], [0.54, 0.6], [0.55, 0.93], [0.28, 0.93], [0.37, 0.66]], { art: 'waves', gap: 4.4, long: 11 }, { art: 'bars', gap: 5 }),
  streets([[0.56, 0.56], [0.66, 0.36], [0.72, 0.42], [0.74, 0.62], [0.82, 0.7], [0.84, 0.93], [0.56, 0.93]], { art: 'grid', gap: 4.6 }),
  streets([[0.76, 0.07], [0.9, 0.07], [0.88, 0.2], [0.78, 0.24]], { art: 'slant', gap: 4.4 }, { art: 'bars', gap: 5 }),
  ...road(6.6, INK, ...RIVER), ...road(5.4, NIGHT, ...RIVER),
  ...road(1.5, INK, [0.03, 0.63], [0.16, 0.6], [0.34, 0.58], [0.5, 0.62], [0.62, 0.52], [0.7, 0.46]), ...road(1.3, INK, [0.62, 0.52], [0.63, 0.7], [0.58, 0.93]), ...road(1.3, INK, [0.7, 0.46], [0.66, 0.2], [0.6, 0.07]),
  ...road(2.2, INK, [0.8, 0.52], [0.9, 0.3]), ...road(2.2, INK, [0.83, 0.3], [0.91, 0.54]), ...road(1.6, INK, [0.79, 0.4], [0.93, 0.44]),
  ...both([bit(0.012, 0.03, 0.085, 0.2, NIGHT, 0.4, { corner: 4 }), bit(0.012, 0.8, 0.085, 0.97, NIGHT, 0.4, { corner: 4 })]),
];

// Smooth panels between the grooves of the Azoth, for one half of it.
const FAN = both([
  shape({ x0: 0.02, y0: 0.24, x1: 0.31, y1: 0.95 }, [[0.03, 0.27], [0.055, 0.25], [0.1, 0.32], [0.13, 0.32], [0.31, 0.95], [0.02, 0.95]], { raise: 0.5, corner: 2.5 }),
  shape({ x0: 0.04, y0: 0.42, x1: 0.2, y1: 0.86 }, [[0.05, 0.42], [0.08, 0.42], [0.2, 0.86], [0.04, 0.86]], { raise: 0.1, corner: 2, marks: [{ art: 'slant', gap: 2.6, thick: 1, deep: 0.1, shade: -0.5 }] }),
  shape({ x0: 0.15, y0: 0.07, x1: 0.33, y1: 0.7 }, [[0.16, 0.07], [0.3, 0.07], [0.33, 0.24], [0.25, 0.7], [0.225, 0.7], [0.15, 0.2]], { raise: 0.5, corner: 2.5 }),
  shape({ x0: 0.2, y0: 0.2, x1: 0.295, y1: 0.56 }, [[0.2, 0.22], [0.285, 0.2], [0.295, 0.3], [0.24, 0.56]], { raise: 0.1, corner: 1.6, marks: [{ art: 'slant', gap: 2.6, thick: 1, deep: 0.1, shade: -0.5 }] }),
  shape({ x0: 0.31, y0: 0.77, x1: 0.47, y1: 0.95 }, [[0.31, 0.77], [0.43, 0.77], [0.47, 0.86], [0.45, 0.95], [0.355, 0.95]], { raise: 0.5, corner: 2.5 }),
]);
const DASHES = [[0.1, 0.44, 0.06, 0.12], [0.56, 0.9, 0.06, 0.12], [0.1, 0.44, 0.88, 0.94], [0.56, 0.9, 0.88, 0.94]].map(([a, b, from, to]) => ({ x0: 0.375 + a * 0.25, y0: 0.29 + from * 0.42, x1: 0.375 + b * 0.25, y1: 0.29 + to * 0.42, corner: 0.2, hex: '#0b0b0d', finish: 'mirror', raise: 0.7, bevel: 0, cut: true, marks: [{ art: 'bars', gap: 1.9, thick: 1, ink: '#e8e8ea', deep: 0, shade: 0 }] }));

// The see-through pieces that hold up the back of the Evolv, and what they look like from behind.
const TENDRIL = both([
  shape({ x0: 0.01, y0: 0.05, x1: 0.35, y1: 0.68 }, [[0.01, 0.05], [0.35, 0.05], [0.335, 0.2], [0.3, 0.34], [0.24, 0.48], [0.17, 0.59], [0.1, 0.65], [0.01, 0.68]], { hex: '#5a5a60', finish: 'satin', raise: 1, corner: 1.2 }),
  shape({ x0: 0.018, y0: 0.075, x1: 0.335, y1: 0.65 }, [[0.018, 0.075], [0.335, 0.075], [0.32, 0.2], [0.287, 0.33], [0.23, 0.46], [0.165, 0.56], [0.1, 0.62], [0.018, 0.65]], { hex: '#26262a', raise: 1.8, corner: 1.2 }),
]);
const STRUTS = [...[0.03, 0.09, 0.15, 0.21, 0.27].flatMap((x) => [x, 0.986 - x]).map((x) => onto('back', x, x + 0.014, 0, 0.5, '#77777e', { finish: 'satin' })), ...[0.05, 0.14, 0.23].flatMap((x) => [onto('left', x, x + 0.03, 0, 0.46, '#77777e', { finish: 'satin' }), onto('right', 0.97 - x, 1 - x, 0, 0.46, '#77777e', { finish: 'satin' })])];

const DUCK = { feet: dots(11, ...four(0.055, 0.1)), screws: [] };
const F = '|0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12';

export const BOARDS = {
  'boston': {
    size: 'tkl', name: 'Boston', by: 'Pylon, sold by RNDKBD', year: 2022, price: 164,
    kind: '120%', note: 'Eighteen spare keys, a knob, and all the others', gaps: { 2: 0.5 },
    rows: ['|1.5 P1 P2 P3 P4 |0.25 P5 P6 P7 P8 |0.25 P9 P10 P11 P12 |0.25 P13 P14 P15 |0.25 Ins Home PgUp', 'Esc |0.5 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print Lock Pause |0.25 Del End PgDn', `${TILDE} |0.25 P16 |0.25 Num / * -`, `${TAB} |0.25 P17 |0.25 7 8 9 +`, `${CAPS} |0.25 P18 |0.25 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |1.25 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Menu Ctrl |0.25 v← v↓ v→ |0.25 0:2 . _'],
    made: '3D-printed plastic', kg: null, mount: 'Top mount', plate: 'FR4 plate', angle: 6.5,
    colours: [['Purple', '#5b2d91']],
    works: { rim: [7.5, 8, 8], front: 20, corner: 1.6, edge: 0.8, sides: [[0, 0.4], [1, 0]], port: 0.9,
      extras: [{ kind: 'knob', x: 0.1, y: 0.05, w: 0.8, h: 0.8, high: 18, hex: '#22a9c4' }, ...[1.2, 3.9, 7.8, 11.7, 15.6, 19.9].map((x) => bolt(x, -0.2)), ...[0.9, 4.2, 7.7, 11.4, 19.4].map((x) => bolt(x, 7.72))],
      weight: BOSTON, feet: dots(10, ...four(0.032, 0.1)), screws: spots(...four(0.066, 0.1), [0.35, 0.07], [0.65, 0.07], [0.35, 0.93], [0.65, 0.93]) },
    weight: null, below: 'A street map of Boston, white on black. The river and the harbour are the parts with no streets.',
    story: 'The name is a joke about the Austin, another big keyboard. Seven rows is what old ThinkPads had. Its files were opened to everyone in 2022, so with a printer and some patience you can make one.',
    says: 'There is a street map of Boston on the bottom. It is no help at all. I live in Leeds.',
  },
  'duck-octagon-v2': {
    size: '75', name: 'Duck Octagon V2', by: 'Duck', year: 2016, price: 349, units: 100,
    kind: '75%', note: 'No gaps between the keys, and no Windows key',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Lock Pause', `${TILDE} PgUp`, `${TAB} PgDn`, `${CAPS} Del`, `${SHIFT} Shift:1.75 ↑ Fn`, 'Ctrl:1.5 Alt:1.5 _:7 Alt:1.5 Ctrl:1.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: null, plate: 'steel or aluminium plate', angle: 11,
    colours: [['Silver', '#b4b6ba'], ['Black', '#232326'], ['Blue-grey', '#5b6878'], ['Red', '#a32a30']],
    works: { rim: [8, 8, 8], front: 17, corner: 2.4, edge: 0.9, sides: [[0, 0.5], [1, 0]], seam: -13, port: 0.5, curve: [[0, 0], [0.2, 0], [0.3, 4], [0.72, 15], [0.84, 0], [1, 0]],
      extras: [12.4, 12.7, 13, 13.6, 13.9, 14.2, 14.5].map((x) => flat(x, -0.24, 0.07, 0.07, '#2b2b2f')), weight: [], ...DUCK },
    weight: null, below: 'A wedge with a hollow across the middle. There were two clear plastic bottoms to pick from as well.',
    story: 'You chose the bottom, and with it the slope: two in clear plastic, or this steeper one in aluminium. A hundred were made, and the thread about them has been read over 600,000 times.',
    says: 'Eleven degrees. I dropped a pea on the top row and it beat me to the space bar.',
  },
  'icebreaker': {
    size: '65', name: 'Icebreaker', by: 'Serene Industries', year: 2024, price: 2100,
    kind: '65%', note: 'The palm rest is part of the block',
    rows: ['Esc 1 2 3 4 5 6 7 8 9 0 - = \\ Del Epic', `${TAB_BACK} Yght`, `${CAPS} Nst`, `${SHIFT} Shift:1.75 ↑ Sup`, 'Ctrl:1.5 Sys Alt:1.5 _:7 Alt Ctrl ← ↓ →'],
    made: 'One block of aluminium', kg: null, mount: null, plate: null, angle: 10.4,
    colours: [['Clear', '#a5a4a9'], ['Black', '#232326']], takes: ['gateron-magnetic-jade'],
    works: { rim: [72.6, 8, 137], lid: 5, front: 1.5, corner: 0.6, edge: 0.3, sides: [[0, 0.2], [0.5, 0]], port: 0.44,
      extras: [{ kind: 'knob', x: -2.95, y: 0.2, w: 2.05, h: 2.05, over: true, inset: 0, high: 5.7, hex: 'shell' }],
      plates: [wall('back', 0.02, 0.2, 0.58, 0.86, undefined, { text: 'ICEBREAKER', ink: '#39393d' }), wall('back', 0.022, 0.047, 0.16, 0.4, '#1d1d20'), onto('back', 0.033, 0.036, 0.17, 0.39, '#c4c4c8')],
      weight: [[0.05, 0.12], [0.05, 0.84]].map(([x, y]) => bit(x, y, 1 - x, y + 0.045, '#2a2a2e', 0.6, { form: 'pill' })), feet: [], screws: [] },
    weight: null, below: 'Flat metal with two long strips of silicone let into it. They quieten the keys and stop it sliding.',
    story: 'The case is milled from a solid block. The keycaps are metal too, with 800 tiny holes between them for the light. Threads in the back take a tripod or, the maker suggests, an axe handle.',
    says: 'It is a doorstop with a space bar. A wonderful doorstop. I tried it on a door.',
  },
  'aeboards-aegis': {
    size: 'tkl', name: 'Aegis', by: 'AEBoards', year: 2018, price: 269,
    kind: 'Compact 1800', note: 'Number pad on the left, and it counts backwards', gaps: { 1: 0.5 },
    rows: ['End Home PgDn PgUp |0.5 Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12', '- * / Num |0.5 ` 1 2 3 4 5 6 7 8 9 0 - = \\ Del', '+ 9 8 7 |0.5 Tab:1.5 Q W E R T Y U I O P [ ] Backspace:1.5', `_ 6 5 4 |0.5 ${CAPS}`, 'Enter 3 2 1 |0.25 v↑ |0.25 Shift:1.25 Z X C V B N M , . / Shift:1.75 Fn', '_ . 0 |0.25 v← v↓ v→ |0.25 Fn:1.25 Alt:1.25 _:6.25 Alt:1.5 Code:1.25 Ctrl:1.5'],
    made: 'Aluminium', kg: 3.3, kgAbout: 'built', mount: 'Sandwich mount', plate: 'brass plate', angle: 6.5,
    colours: [['Gray', '#5a575b', '#c9a05a']],
    works: { rim: [12.5, 13, 13], front: 19, corner: 1.8, edge: 1.2, sides: [[0, 2, 14, 2], [-17.5, 2, 3, 2], [-17.5, 0], [-15.5, 0]], port: 0.5,
      plates: [wall('back', 0, 1, 0.6, 0.66, '#c9a05a', { finish: 'satin' }), wall('left', 0, 0.16, 0.6, 0.66, '#c9a05a', { finish: 'satin' }), wall('right', 0.84, 1, 0.6, 0.66, '#c9a05a', { finish: 'satin' })],
      marks: [{ text: 'AEGIS', x: 0.57, y: 0.5, size: 2.4, deep: 0.6 }], weight: [bit(0, 0.098, 1, 0.104, '#2e2c2f', -0.6, { corner: 0, bevel: 0 })],
      feet: dots(10, ...four(0.07, 0.17, 0.93, 0.91)), screws: spots(...[0.054, 0.35, 0.65, 0.946].map((x) => [x, 0.96])) },
    weight: null, below: 'Its name in big letters, four round feet and a row of small screws. The brass plate shows as a line round the back.',
    story: 'With the number pad on the left, your mouse can sit close on the right. You could have the numbers the usual way round or mirrored. In the maker\'s own photo they are mirrored.',
    says: 'Nine, eight, seven. I typed my own birthday wrong for a month.',
  },
  'ajazz-ak820-pro': {
    size: '75', name: 'Ajazz AK820 Pro', by: 'Ajazz', year: null, price: 69,
    kind: '75%', note: 'A knob, and a screen about as big as a key', gaps: { 1: 0.25 },
    rows: [`Esc ${F} |0.25 Del |1.5`, `${TILDE} |0.5 Home`, `${TAB} |0.5 PgUp`, `${CAPS} |0.5 PgDn`, `${SHIFT} Shift:1.75 |0.25 v↑ |1.25`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl |0.25 v← v↓ v→ |0.25'],
    made: 'Plastic', kg: 0.8, mount: 'Gasket mount', plate: 'polycarbonate plate', angle: 3.5,
    colours: [['Grey', '#1f1f21'], ['White Purple', '#e6e3ec']],
    works: { rim: [6.3, 7, 6.5], front: 19.5, corner: 1.6, edge: 0.6, sides: [[0, 4, 5, 3.5], [-15.2, 3, 3, 2.5], [-15.2, 0], [-13.5, 0]], port: 0.62,
      extras: [{ kind: 'knob', x: 15.5, y: 0, w: 1, h: 1, high: 11, hex: 'shell' }, { kind: 'screen', x: 15.52, y: 4.3, w: 0.95, h: 0.95, text: '10:51', ink: '#8fd0ff' }, ...[1.75, 2.35, 2.95].map((y) => flat(15.21, y, 0.08, 0.08, '#8a8a90'))],
      weight: [...both([bit(0.055, 0.08, 0.137, 0.34, '#101012', -1.2), bit(0.063, 0.1, 0.129, 0.3, '#2c2c30', 0.5), bit(0.08, 0.17, 0.112, 0.27, '#101012', 0.3)]), bit(0.18, 0.1, 0.225, 0.28, '#101012', -1.2), bit(0.19, 0.12, 0.215, 0.25, '#c3c4c9', -0.4, { finish: 'satin' }),
        ...[0.4, 0.52].flatMap((y) => [bit(0.06, y, 0.12, y + 0.09, '#101012', -0.8, { form: 'pill' }), bit(0.078, y + 0.02, 0.102, y + 0.07, '#3a3a3f', 0.1)]),
        bit(0.405, 0.36, 0.59, 0.58, '#ecebee', 0.1, { corner: 0.8, bevel: 0.1, marks: [print('AK820 PRO', 0.3, 0.2, 0.36, '#2b2b2f'), { art: 'bars', gap: 1.6, thick: 0.8, from: 0.42, to: 0.82, ink: '#2b2b2f', deep: 0, shade: 0 }] }), bit(0.463, 0.655, 0.507, 0.765, '#dcdce0', 0.1, { form: 'round', bevel: 0.1 })],
      feet: bars(34, 13, [0.08, 0.875], [0.92, 0.875]), screws: [] },
    weight: null, below: 'Two flip feet, a slot where the wireless plug sleeps, two small switches and a label.',
    story: 'The knob turns the volume up, and also steps through the settings on the little screen: brightness, sound, language, and nineteen ways to light the keys.',
    says: 'The screen is the size of my thumbnail. I know because I keep covering it with one.',
  },
  'asus-rog-azoth-extreme': {
    size: '75', name: 'ROG Azoth Extreme', by: 'ASUS', year: 2024, price: 500,
    kind: '75%', note: 'A touch screen, and a dial let into the side', gaps: { 1: 0.25 },
    rows: ['Esc |0.5 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |2.5', `${TILDE} |0.5 Ins`, `${TAB} |0.5 Del`, `${CAPS} |0.5 PgUp`, `${SHIFT} Shift:1.75 |0.5 v↑ PgDn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl |0.5 v← v↓ v→'],
    made: 'Aluminium', kg: 1.46, mount: 'Gasket mount, soft or hard', plate: 'carbon-fibre plate', angle: 5,
    colours: [['Gunmetal', '#4f4c48'], ['Edition 20', '#1f1e1f', '#b8935a']],
    works: { rim: [8.8, 11, 8], front: 17, corner: 4, edge: 1, sides: [[0, 3.5, 3.5, 3], [3.5, 2, 2, 1.5], [3.5, 0.6], [5, 0]], port: 0.13,
      extras: [{ kind: 'screen', x: 14.2, y: -0.02, w: 1.95, h: 1.04, text: 'ROG', ink: '#e8e8ea' }, { kind: 'knob', x: 16.42, y: 0.1, w: 0.42, h: 0.8, over: true, inset: 0, high: 3.4, hex: '#1c1b1d' }],
      plates: [wall('back', 0, 1, 0, 0.92, '#625f5a', { finish: 'brushed' }), onto('back', 0.36, 0.64, 0.2, 0.72, '#3b3936', { finish: 'satin', text: 'REPUBLIC OF GAMERS', ink: '#a5a19a', most: 1 }), onto('back', 0.09, 0.15, 0.26, 0.66, '#1c1b1d'), onto('back', 0.85, 0.91, 0.26, 0.66, '#1c1b1d'), wall('left', 0, 0.2, 0, 0.92, '#625f5a', { finish: 'brushed' }), wall('right', 0.8, 1, 0, 0.92, '#625f5a', { finish: 'brushed' }), onto('right', 0.88, 0.97, 0.12, 0.86, '#1c1b1d')],
      marks: [{ art: 'slant', gap: 2.6, thick: 1, deep: 0.1, shade: -0.4 }],
      weight: [...FAN, ...both([bit(0.055, 0.1, 0.128, 0.27, '#1f1f22', 0.2, { form: 'round' })]),
        bit(0.375, 0.29, 0.625, 0.71, '#0b0b0d', 0.7, { corner: 2.5, finish: 'mirror', bevel: 0.8, marks: [print('ROG AZOTH', 0.5, 0.7, 0.42, '#e8e8ea'), print('EXTREME', 0.5, 0.8, 0.42, '#e8e8ea')] }), ...DASHES],
      feet: [...bars(5, 11, [0.03, 0.1], [0.97, 0.1]), ...bars(9, 5, [0.04, 0.955], [0.96, 0.955])], screws: spots([0.012, 0.36], [0.988, 0.36], [0.35, 0.985], [0.65, 0.985]) },
    weight: null, below: 'A black mirror that lifts off, smooth panels between fine grooves, and two round places for magnetic feet.',
    story: 'Under the black mirror there is a small switch that makes the typing softer or harder. The screen is in colour and answers to a finger. The plate that holds the switches is carbon fibre.',
    says: 'It has a soft setting and a hard one. So do I, before and after lunch.',
  },
  'drift-austin': {
    size: 'tkl', name: 'Austin', by: 'Drift Mechanics', year: 2020, price: 525, units: 150,
    kind: '1800', note: 'Arrows tucked in, and a full number pad', gaps: { 1: 0.25 },
    rows: [`Esc ${F} |0.25 Print |0.25 Lock |0.25 Pause Home End Del`, `${TILDE} |0.25 Ins |0.25 Num / * -`, `${TAB} |0.25 PgUp |0.25 7 8 9 +`, `${CAPS} |0.25 PgDn |0.25 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |1.25 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→ |0.25 0:2 . _'],
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'brass plate', angle: 6.5,
    colours: [['Charcoal Gray', '#4d4e52', '#c4a05c'], ['E-White', '#dcdad4', '#c4a05c'], ['Cabernet Red', '#5a1f2a', '#c4a05c']],
    works: { rim: [11, 9.5, 8.5], front: 20, corner: 2.2, edge: 0.9, sides: [[0, 1], [1, 0]], curve: [[0, 0], [0.86, 0], [1, 16]], port: 0.5,
      extras: [{ ...flat(15.35, 4.35, 0.5, 0.5, 'shell', 2), form: 'round' }],
      weight: [{ x0: 0.26, y0: 0.005, x1: 0.74, y1: 0.52, corner: 1.5, finish: 'satin', raise: 0.4, bevel: 0.6, marks: [{ text: 'AUSTIN', y: 0.6, size: 2, deep: 0.6 }] }],
      feet: bars(13, 9, ...four(0.055, 0.21, 0.945, 0.9)), screws: spots([0.13, 0.07], [0.87, 0.07], [0.13, 0.955], [0.5, 0.955], [0.87, 0.955]) },
    weight: { name: 'Sandblasted raw brass', about: 'One sheet, folded up over the back edge' }, below: 'Brass across the middle of the back half, with the name cut into it, and rubber feet in the corners.',
    story: 'It was drawn for people who will not give up a wide zero. The first forty were sold in 2019. This is from the second run, a year later, with a steeper slope than the first.',
    says: 'The zero is two keys wide. I have never had so much room for nothing.',
  },
  'cable-car-cypher': {
    size: '65', name: 'Cypher', by: 'Cable Car Designs', year: 2019, price: 335,
    kind: '1800, no F-row', note: 'A number pad on a keyboard with five rows',
    rows: [`${NUMBERS} |0.5 Num / * -`, `${TAB} |0.5 7 8 9 +`, `${CAPS} |0.5 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 1 2 3 Enter`, 'Ctrl:1.25 Code Alt:1.25 _:6 Alt:1.25 Code Ctrl:1.25 |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Aluminium', kg: 1.25, kgAbout: 'built', mount: 'Top mount', plate: 'aluminium plate', angle: 6,
    colours: [['Pastel Purple', '#a596d6'], ['Black', '#222225'], ['E-White', '#dfdedb'], ['Burgundy', '#5c1c2a'], ['Forest Green', '#26402c']],
    works: { rim: [6, 5, 11], front: 16.25, corner: 1.4, edge: 0.7, sides: [[0, 0.3], [1, 0]], curve: [[0, 0], [0.9, 0], [1, 9]], seam: -6, port: 0.1,
      extras: [0.1, 0.24, 0.38].map((y) => flat(15.21, y, 0.07, 0.07, '#2a2a2e')),
      weight: [], marks: [{ text: 'CYPHER', x: 0.15, y: 0.84, size: 0.9, deep: 0.3, shade: -0.7 }],
      feet: bars(26, 7, ...four(0.055, 0.24, 0.945, 0.86)), screws: spots([0.012, 0.965], [0.26, 0.965], [0.5, 0.965], [0.74, 0.965], [0.988, 0.965], [0.02, 0.05], [0.35, 0.05], [0.65, 0.05], [0.98, 0.05]) },
    weight: null, below: 'Plain metal, four rubber pads and the name by the front edge. The back slopes in underneath.',
    story: 'It is an 1800 with the top row taken off, drawn to be carried to an office and home again. The first twenty were sold from stock, and the rest in a group buy that same summer.',
    says: 'Cypher is an old word for zero. I looked it up. The zero is there, by the arrows.',
  },
  'duck-lightsaver-v3': {
    size: 'tkl', name: 'Duck Lightsaver V3', by: 'Duck', year: 2017, price: 375, units: 100,
    kind: '96%', note: 'A number pad with no gap in front of it',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Num Ins Home PgUp /', `${TILDE} Del End PgDn *`, `${TAB} 7 8 9 -`, `${CAPS} 4 5 6 +`, `${SHIFT} Shift:1.75 ↑ 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 ← ↓ → 0 . _'],
    made: 'Aluminium', kg: null, mount: null, plate: 'steel, aluminium or plastic plate', angle: 11,
    colours: [['Black', '#222327'], ['Silver', '#b2b4b8']],
    works: { rim: [8, 8, 8], front: 17, corner: 1.4, edge: 0.7, sides: [[0, 0.4], [1, 0]], seam: 15, port: 0.5,
      plates: [wall('back', 0.06, 0.42, 0.33, 0.39, '#dfeaf2'), wall('back', 0.58, 0.94, 0.33, 0.39, '#dfeaf2'), wall('left', 0.08, 0.5, 0.33, 0.39, '#dfeaf2'), wall('right', 0.5, 0.92, 0.33, 0.39, '#dfeaf2')], weight: [], ...DUCK },
    weight: null, below: 'Four rubber feet. The slits for the light are round the back and down the sides.',
    story: 'A hundred were made, one to a customer. The two halves of the case do not quite close: there are thin slits between them, and strips of light behind those shine out over the desk.',
    says: 'Lightsaver. With a V. People still make the noise when they pick it up.',
  },
  'evoworks-evo75': {
    size: '75', name: 'Evo75', by: 'Evoworks', year: 2025, price: 169,
    kind: '75%', note: 'Two strips of tiny lights beside the F-keys', gaps: { 1: 0.25 },
    rows: ['Esc |0.75 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.75 Del', `${TILDE} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ |1`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 2, mount: 'Butterfly leaf springs', plate: 'FR4 or polypropylene plate', angle: 8,
    colours: [['Basalt Grey', '#6d6a69'], ['Eclipse Grey', '#414a54'], ['Sandgold', '#c3ad94'], ['Ice Blue', '#a9c3d6'], ['Light Sage', '#a9b8a1'], ['Baby Pink', '#e7c3c8'], ['Nova White', '#e9e8e6']],
    works: { rim: [9.3, 11.6, 11.6], front: 19.3, corner: 6, edge: 2, sides: [[0, 13, 15, 18], [-19, 10, 12, 14], [-17, 9, 11, 13], [-17, 0.6], [-14, 0]], port: 0.16,
      extras: [...[1.2, 14.45].map((x) => ({ kind: 'screen', x, y: 0.08, w: 0.35, h: 0.84, ink: '#c79cf0' })), { kind: 'knob', x: 15.12, y: 4.37, w: 0.76, h: 0.76, high: 5, hex: '#2a2a2e' }],
      weight: [{ x0: 0.13, y0: 0.29, x1: 0.87, y1: 0.73, corner: 18, hex: '#aeb1b7', finish: 'mirror', raise: -0.8, bevel: 1.6 }, { x0: 0.15, y0: 0.345, x1: 0.85, y1: 0.675, corner: 13, hex: '#b9bcc2', finish: 'mirror', raise: -0.4, bevel: 0.5, marks: [{ text: 'EVO75', x: 0.17, y: 0.5, size: 1.4, deep: 0.3, shade: -0.7 }] }],
      feet: dots(9, ...four(0.1, 0.2, 0.9, 0.81)), screws: [] },
    weight: { name: 'Mirror steel', about: 'One long piece, set into the base' }, below: 'A smaller base under the case, with a long steel mirror in it and a round foot at each corner.',
    story: 'It comes built, and opens again without a tool. The part you type on hangs from thin leaf springs that are cut like butterflies. Two batteries of 4,000 mAh run it without a cable.',
    says: 'This button only changes the lights. I have pressed it more than Enter.',
  },
  'archetype-evolv': {
    size: '75', name: 'Evolv', by: 'Archetype', year: 2024, price: 372,
    kind: '75%', note: 'The knob is a small joystick too', gaps: { 1: 0.25 },
    rows: [`Esc ${F} |0.25 F13 |1.25`, `${TILDE} |0.25 Del`, `${TAB} |0.25 PgUp`, `${CAPS} |0.25 PgDn`, `${SHIFT} Shift:1.5 |0.25 v↑ |0.25 End`, 'Ctrl:1.5 Code Alt:1.5 _:6.25 Alt:1.25 Ctrl:1.25 |0.25 v← v↓ v→ |0.25'],
    made: 'Aluminium', kg: 1, kgAbout: 'before switches and keycaps', mount: 'Gaskets all the way round', plate: 'carbon-fibre plate', angle: 8,
    colours: [['Artifact', '#1f1f22', '#c2252b']],
    works: { rim: [13.7, 8, 11], front: 14, corner: 2.4, edge: 1, sides: [[0, 0.4], [1, 0]], seam: -10, base: 'metal', port: 0.5,
      extras: [{ kind: 'knob', x: 15.25, y: 0, w: 0.96, h: 0.96, high: 13, hex: '#1f1f22' }],
      plates: [wall('back', 0, 0.33, 0, 0.52, '#2a2a2e'), wall('back', 0.67, 1, 0, 0.52, '#2a2a2e'), wall('left', 0, 0.32, 0, 0.48, '#2a2a2e'), wall('right', 0.68, 1, 0, 0.48, '#2a2a2e'), ...STRUTS],
      weight: TENDRIL, feet: bars(12, 3.4, [0.05, 0.93], [0.95, 0.93]), screws: spots([0.012, 0.965], [0.25, 0.965], [0.75, 0.965], [0.988, 0.965]) },
    weight: null, below: 'Red in the middle. The dark pieces in the corners are the rubber tops of the struts it stands on.',
    story: 'The back stands on see-through struts that branch out like roots. It was first shown four years before it went on sale, and the heaviest version, with a copper bottom, is over six pounds.',
    says: 'It has roots. I have not had to water it so far.',
  },
};
