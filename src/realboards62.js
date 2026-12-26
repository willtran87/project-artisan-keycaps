// Real keyboards, pack 62: 75% and bigger. What the rows and the parts mean is explained in realboards.js. No DOM in here.
import { CAPS, SHIFT, TAB, TILDE, bars, dots, four, slab, spots, within } from './boardparts.js';

const { PI, cos, sin } = Math, BLACK = '#141316', PRINT = { deep: 0, shade: 0 }, whole = { x0: 0, y0: 0, x1: 1, y1: 1 };
/** Something small and flat on top of the case. */
const spot = (x, y, w, h, hex, like) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, hex, finish: 'matte', ...like });
const holes = (d, hex, ...at) => at.map(([x, y]) => spot(x - d / 2, y - d / 2, d, d, hex, { high: 1.5 }));
/** Lines of tiny holes in the case, in its own colour. */
const pricks = (x, y, w, text, like) => spot(x, y, w, 0.21, 'shell', { text, high: 1.46, ...like });
/** A piece of the underside by its corners, in shares of the underside. */
const shape = (points, like) => { const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]); return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...points), corner: 1, finish: 'matte', ...like }; };
const sides = (points, like) => [shape(points, like), shape(points.map(([x, y]) => [1 - x, y]), like)];
/** Straight cuts in a panel, from point to point, and round heads of screws. */
const cuts = (hex, thick, ...lines) => lines.flatMap((line) => line.slice(1).map((p, i) => ({ ...whole, corner: thick, points: [line[i], p], hex, finish: 'matte', raise: -0.5, cut: true })));
const pins = (W, H, r, like, ...at) => at.map(([x, y]) => ({ x0: x - r / W, y0: y - r / H, x1: x + r / W, y1: y + r / H, form: 'round', finish: 'satin', raise: 0.3, cut: true, ...like }));
const hexagon = (W, H, x, y, r) => Array.from({ length: 7 }, (_, i) => [x + (r * sin((i * PI) / 3)) / W, y + (r * cos((i * PI) / 3)) / H]);
/** A folding foot in its hollow. */
const flip = (x0, x1, y0, y1, hex = '#2a292d') => [
  { x0, y0, x1, y1, corner: 0.8, hex: BLACK, finish: 'matte', raise: -1.2, bevel: 0.4 },
  { x0: x0 + 0.005, y0: y0 + 0.012, x1: x1 - 0.005, y1: y1 - 0.05, corner: 0.8, hex, finish: 'matte', raise: 0.4, bevel: 0.5 },
  { x0: x0 + 0.01, y0: y1 - 0.11, x1: x1 - 0.01, y1: y1 - 0.055, corner: 0.6, hex: '#1c1b1f', finish: 'matte', raise: 0.8, bevel: 0.4 },
];
/** A slab over a wedge that is set in at the sides, with a hair of a flange so that pieces can be let into the wedge too. */
const over = (tall, side) => [[0, 0], [0.05, 0], [0.05, 0, 0, side], [-tall, 0, 0, side], [-tall, 0], [2 - tall, 0]];

/** A slice of orange: its peel, and eight wedges. */
const ORANGE = (W, H) => {
  const at = (r, a) => [0.5 + (r * cos(a)) / W, 0.5 + (r * sin(a)) / H], arc = (r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => at(r, from + ((to - from) * i) / n)), like = { ...whole, corner: 0.2, finish: 'matte', raise: 0, bevel: 0.3 };
  return [{ ...like, points: [...arc(38.5, 0, 2 * PI, 72), ...arc(33, 2 * PI, 0, 72)] }, ...Array.from({ length: 8 }, (_, i) => { const a = (i + 0.35) * (PI / 4), b = a + PI / 4; return { ...like, corner: 0.8, points: [at(5, (a + b) / 2), ...arc(30.8, a + 0.05, b - 0.05, 8)] }; })];
};

export const BOARDS = {
  'zeal-xeno': {
    size: '75', name: 'XENO', by: 'ZealPC', year: 2018, price: 460,
    kind: '75%', note: 'Its name is cut where only the builder sees it', gaps: { 1: 0.25 },
    rows: ['Esc |0.5 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |1 Pause', `${TILDE} Del`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ Fn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 2.4, kgAbout: 'before the circuit board', mount: 'Top mount', plate: 'polished brass plate, half or full', angle: 7,
    colours: [['Black', '#26272b', '#c98a6a'], ['Silver', '#c9cacd', '#c98a6a'], ['Purple', '#2c2560', '#c9cacd']],
    works: { rim: [7, 6, 8], front: 19, corner: 2.5, edge: 0.9, sides: slab(15, 0, 0, 6), port: 0.56,
      extras: holes(0.17, '#0c0c0e', [14.5, 0.36], [14.36, 0.62], [14.64, 0.62]),
      weight: [{ x0: 0.17, y0: 0.17, x1: 0.83, y1: 0.5, corner: 3, finish: 'mirror', raise: 0.4, marks: [{ art: 'ring', x: 0.505, y: 0.31, gap: 7, thick: 0.9 }, { art: 'ring', x: 0.536, y: 0.66, gap: 7, thick: 0.9 }, { art: 'ring', x: 0.466, y: 0.66, gap: 7, thick: 0.9 }, { art: 'ring', x: 0.466, y: 0.66, gap: 3.8, thick: 0.9 }] }],
      feet: [...bars(44, 9, [0.13, 0.09], [0.87, 0.09], [0.13, 0.9], [0.87, 0.9])], screws: spots([0.035, 0.05], [0.35, 0.05], [0.65, 0.05], [0.965, 0.05], [0.035, 0.95], [0.35, 0.95], [0.65, 0.95], [0.965, 0.95]) },
    weight: { name: 'Brass with a mirror coat', about: 'In silver, black or rose gold' }, below: 'A wide strip of mirror with three circles cut into it, eight screws, and four long flat feet.',
    story: 'It comes from the maker of the Zealios switches. The brass plate inside got the same mirror coat as the weight underneath. The name is cut into the inner face of that weight, so once it is built nobody reads it.',
    says: 'I turned it over to show a friend the weight, and found out I need a haircut.',
  },
  'chilkey-slice75-he': {
    size: '75', name: 'Chilkey Slice75 HE', by: 'Chilkey', year: 2025, price: 199, takes: ['ws-flux-he', 'ws-flux-clacky'],
    kind: '75%, magnetic', note: 'A metal badge where one more key could have gone', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Del Ins', `${TILDE} PgUp`, `${TAB} PgDn`, `${CAPS} |1`, `${SHIFT} Shift:1.75 ↑ |1`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Fn:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium, in three parts', kg: 1.85, mount: 'Eight silicone grommets', plate: 'aluminium plate, cork under it', angle: null,
    colours: [['Black', '#1f1f22', '#151517'], ['Gunmetal Grey', '#45444d', '#1a1a1c'], ['White', '#e6e6e4', '#8d8e93']],
    works: { angle: 6.5, rim: [7.4, 8.7, 7.4], front: 19, corner: 3, edge: 0.8, sides: over(14, 3), port: 0.12,
      extras: [spot(15.12, 3.36, 0.76, 1.5, '#2c2c31', { finish: 'satin' }), spot(15.24, 3.5, 0.52, 0.52, '#8c8d94', { finish: 'satin', high: 2 }), spot(15.24, 4.14, 0.52, 0.06, '#8c8d94', { high: 2 }), spot(15.24, 4.28, 0.52, 0.42, '#5a5b62', { high: 2 })],
      plates: [{ on: 'back', x0: 0.11, x1: 0.89, z0: 0, z1: 0.4, finish: 'satin' }, ...['left', 'right'].map((on) => ({ on, x0: on === 'left' ? 0.06 : 0.5, x1: on === 'left' ? 0.5 : 0.94, z0: 0.12, z1: 0.3, raise: -2.9, hex: '#0f0f11', finish: 'matte' }))],
      weight: [{ x0: 0.11, y0: 0, x1: 0.89, y1: 0.33, corner: 1, finish: 'satin', raise: 0.2 }, ...cuts('#0a0a0b', 0.5, [[0.11, 0.2], [0.21, 0.13], [0.3, 0.24], [0.42, 0.16], [0.5, 0.27], [0.62, 0.17], [0.71, 0.25], [0.8, 0.12], [0.89, 0.19]], [[0.21, 0.13], [0.24, 0]], [[0.3, 0.24], [0.28, 0.33]], [[0.42, 0.16], [0.38, 0.06], [0.43, 0]], [[0.38, 0.06], [0.24, 0.04]], [[0.5, 0.27], [0.51, 0.33]], [[0.62, 0.17], [0.57, 0.07], [0.43, 0.09]], [[0.57, 0.07], [0.6, 0]], [[0.71, 0.25], [0.74, 0.33]], [[0.8, 0.12], [0.75, 0]], [[0.62, 0.17], [0.7, 0.09], [0.78, 0.08]])],
      feet: bars(15, 6, ...four(0.1, 0.1)).map((f, i) => ({ ...f, x: [0.055, 0.945, 0.055, 0.945][i], r: 3 })), screws: [] },
    weight: null, below: 'A dark panel across the back, cut all over like cracked ice, and four rubber feet.',
    story: 'No bit of metal touches another when you press a key. There is a magnet in every switch, and the board reads how near it is, in steps of 0.005 mm. Under all that precision lies a sheet of cork.',
    says: 'It knows how far I pressed, to a hair. It has never asked whether I meant it.',
  },
  'duck-jetfire': {
    size: 'tkl', name: 'Jetfire', by: 'Duck', year: 2017, price: 436,
    kind: '1800, a bit wider', note: 'Between a full-size board and an 1800', gaps: { 1: 0.25 },
    rows: ['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 _ |0.25 Home End Ins Del', `${TILDE} |0.25 PgUp |0.25 Num / * -`, `${TAB} |0.25 PgDn |0.25 7 8 9 +`, `${CAPS} |1.5 4 5 6 _`, `${SHIFT} Shift:1.75 Fn |0.25 v↑ |0.25 1 2 3 Enter`, 'Ctrl:1.5 Code Alt:1.5 _:6.25 Alt:1.25 Menu:1.25 Ctrl:1.25 |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Aluminium and acrylic', kg: null, mount: null, plate: 'steel, aluminium or plastic plate', angle: 11,
    colours: [['Black', '#242427'], ['Silver', '#c3c5c9']],
    works: { rim: [5.5, 6, 8], front: 17, corner: 2, edge: 0.8, sides: over(15.5, 3), port: 0.5,
      extras: holes(0.12, '#dfe7ee', [1.5, 0.3], [1.5, 0.5], [1.5, 0.7]),
      plates: [...['left', 'right'].map((on) => ({ on, x0: 0.02, x1: 0.98, z0: 0.04, z1: 0.72, raise: -2.95, hex: '#efeae6', finish: 'matte' })), ...[[0.08, 0.2], [0.22, 0.34], [0.36, 0.48], [0.5, 0.62], [0.64, 0.7], [0.72, 0.84], [0.88, 0.92]].map(([x0, x1]) => ({ on: 'front', x0, x1, z0: 0, z1: 0.07, hex: '#efeae6', finish: 'matte' }))],
      feet: dots(12, ...four(0.07, 0.12)), screws: [] },
    weight: null, below: 'Each side of the wedge is a strip of white acrylic, and the lights behind it shine on the desk.',
    story: 'Duck sold it against a clock. You could order for as long as the countdown ran, a hundred sets at the most, and a second round was not planned. The white wedges at the sides are lamps.',
    says: 'The number pad is for my accounts. The mood lighting is for after my accounts.',
  },
  'exclusive-e7-v1': {
    size: '75', name: 'E7-V1', by: 'Exclusive', year: 2018, price: 350,
    kind: '75%', note: 'A patch of tiny lights where a name would go', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print |0.25 Lock', `${TILDE} |0.25 Ins`, `${TAB} |0.25 Del`, `${CAPS} |1.25`, `${SHIFT} Shift:1.75 |0.25 v↑ |1`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→'],
    made: 'Aluminium', kg: null, mount: null, plate: 'brass, aluminium or clear plastic', angle: 5,
    colours: [['White', '#ecebe7', '#c9a75e'], ['Grey', '#5a5d62', '#c9a75e'], ['Dark blue', '#2b3550', '#c9a75e'], ['Dark green', '#1f4a3c', '#c9a75e'], ['Dark purple', '#5b46a0', '#c9a75e'], ['Black', '#222225', '#c9a75e']],
    works: { rim: [4.8, 4.8, 5.4], front: 19, corner: 2.5, edge: 0.8, sides: over(15, 3), port: 0.5,
      extras: [0, 1, 2].map((i) => pricks(15.3, 3.4 + i * 0.3, 0.8, ': : : :')),
      plates: [{ on: 'back', x0: 0.14, x1: 0.86, z0: 0, z1: 0.24, finish: 'satin' }],
      weight: [{ x0: 0.14, y0: 0, x1: 0.86, y1: 0.3, corner: 2, finish: 'satin', raise: 0.2, marks: [['E', 0.36], ['7', 0.424], ['V', 0.576], ['1', 0.64]].map(([text, x]) => ({ text, x, y: 0.5, size: 0.5 })) },
        ...cuts('#8a6d33', 0.35, ...[[0.399, 7], [0.445, 7], [0.5, 11], [0.5, 8], [0.555, 7], [0.601, 7]].map(([x, r]) => hexagon(319.2, 134, x, 0.15, r)), [[0.24, 0.2], [0.29, 0.2], [0.32, 0.23], [0.42, 0.23], [0.44, 0.26]], [[0.76, 0.2], [0.71, 0.2], [0.68, 0.23], [0.58, 0.23], [0.56, 0.26]]), ...pins(319.2, 134, 1.6, { hex: '#1b1a1d', finish: 'matte', raise: -0.6 }, [0.36, 0.05], [0.64, 0.05])],
      feet: dots(11, ...four(0.06, 0.1)), screws: [] },
    weight: { name: 'Brass', about: 'Coated or sandblasted, and it shows from behind' }, below: 'A band of brass along the back, with hexagons and lines cut into it like a circuit.',
    story: 'It was going to have a name plate. The maker held a vote, and nearly two in three wanted little lights there instead. A handful were made entirely of brass, for people with strong tables.',
    says: 'The lights were put to a vote. Mine is the only keyboard here with a mandate.',
  },
  'iqunix-mq80': {
    size: '75', name: 'IQUNIX MQ80', by: 'IQUNIX', year: 2025, price: 160, takes: ['kailh-low-profile-gold-red'],
    kind: '75%, low profile', note: 'It says 80, and it has 84 keys',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Ins Del', `${TILDE} Home`, `${TAB} End`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Alt ← ↓ →'],
    made: 'Aluminium', kg: 1.18, mount: 'Gasket, on six arms', plate: 'FR4 plate', angle: null,
    colours: [['Shadow Black', '#27272a', '#1b1b1e'], ['Moonlight Silver', '#c9cace', '#a3a5ab']],
    works: { angle: 3.7, rim: [8.1, 4.85, 4.85], front: 10.8, corner: 3, edge: 0.8, sides: [[0, 1.5], [1.5, 0]], port: 0.12,
      extras: [spot(16.13, 2.1, 0.26, 1.72, '#d8303a', { finish: 'satin', high: 1.7 }), spot(-0.35, 2.25, 0.09, 1.5, '#e8ecf2', { high: 1.5 })],
      plates: [{ on: 'right', x0: 0.36, x1: 0.64, z0: 0.45, z1: 1, hex: '#d8303a', finish: 'satin' }],
      weight: [{ x0: 0.3, y0: 0, x1: 0.7, y1: 0.29, corner: 1, finish: 'matte', raise: 0.2, marks: [{ art: 'slant', gap: 9, thick: 3, from: 0.25, to: 0.75 }] },
        ...[[[0.073, 0.04], [0.13, 0.128], [0.021, 0.404], [0.015, 0.187]], [[0.129, 0.066], [0.266, 0.048], [0.191, 0.237]], [[0.277, 0.112], [0.285, 0.309], [0.203, 0.285]], [[0.138, 0.184], [0.211, 0.408], [0.082, 0.32]], [[0.16, 0.44], [0.05, 0.374], [0.01, 0.52], [0.02, 0.818], [0.049, 0.818]]].flatMap((p) => sides(p, { corner: 1.4, raise: -0.9, bevel: 0.7 })),
        { x0: 0.42, y0: 0.5, x1: 0.58, y1: 0.64, corner: 1, hex: '#38383c', finish: 'matte', raise: 0, bevel: 0.2, cut: true, marks: [{ art: 'lines', gap: 3.4, thick: 0.6, from: 0.2, to: 0.8, ink: '#8d8b92', ...PRINT }] }],
      marks: [{ text: 'MQ80', x: 0.5, y: 0.84, size: 1 }], feet: four(0.06, 0.09).flatMap(([x, y]) => [...bars(18, 6, [x, y]), ...bars(6, 14, [x, y])]), screws: [] },
    weight: null, below: 'Crossed rubber feet, and hollows between struts like the girders of a bridge.',
    story: 'The front edge is 10.8 mm thick, and the whole thing still weighs well over a kilo, because all of the case is cut from aluminium. It comes in a hard case, so you can carry it about and regret it.',
    says: 'It is the thinnest thing that has ever fallen on my foot.',
  },
  'leopold-fc980m': {
    size: 'tkl', name: 'Leopold FC980M', by: 'Leopold', year: null, price: 114,
    kind: '1800', note: 'The MX sister of the Topre one, the FC980C', gaps: { 1: 0.5 },
    rows: ['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.5 Del Ins PgUp PgDn', `${TILDE} |0.5 Num / * -`, `${TAB} |0.5 7 8 9 +`, `${CAPS} |0.5 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Ctrl Fn |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Plastic', kg: 1.1, mount: 'Plate mount', plate: null, angle: null,
    colours: [['Vapor', '#4a2a30'], ['Grey and blue', '#b8bbbf'], ['Pink', '#e58fb4']],
    works: { angle: 4, rim: [8, 9, 8], front: 19.5, corner: 2.5, edge: 0.8, sides: [[0, 1.4], [1.4, 0]], port: 0.5,
      extras: [spot(15.52, 1.13, 3.94, 0.24, '#1b1a1d'), ...[15.7, 17, 18.3].map((x) => spot(x, 1.2, 0.1, 0.1, '#5a86ff', { high: 2 }))],
      weight: [{ x0: 0.05, y0: 0.045, x1: 0.95, y1: 0.07, corner: 0.8, hex: BLACK, finish: 'matte', raise: -1, bevel: 0.5 }, { x0: 0.463, y0: 0.06, x1: 0.537, y1: 0.25, corner: 2, hex: BLACK, finish: 'matte', raise: -1.4, bevel: 0.5 },
        { x0: 0.37, y0: 0.1, x1: 0.4, y1: 0.165, corner: 0.5, hex: BLACK, finish: 'matte', raise: -0.7, bevel: 0.4, marks: [{ art: 'bars', gap: 2.4, thick: 1, from: 0.3, to: 0.75, ink: '#dedede', ...PRINT }] }, ...flip(0.05, 0.103, 0.1, 0.34), ...flip(0.897, 0.95, 0.1, 0.34),
        { x0: 0.38, y0: 0.32, x1: 0.62, y1: 0.6, corner: 0.6, hex: '#1c1c1f', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'FC980M', x: 0.3, y: 0.22, size: 0.5, ink: '#d9d9dc', ...PRINT }, { art: 'lines', gap: 4, thick: 0.6, from: 0.4, to: 0.85, ink: '#6f7077', ...PRINT }] }],
      feet: [...bars(12, 12, [0.135, 0.14], [0.865, 0.14]), ...bars(16, 10, [0.06, 0.9], [0.94, 0.9])], screws: [] },
    weight: null, below: 'Folding feet, a dark label, and some tiny switches that a pen can move.',
    story: 'It has no software at all. Tiny switches underneath change Caps Lock with Control, and Alt with the Windows key. They will still work on the day when the last keyboard app has stopped opening.',
    says: 'I changed a setting on it years ago, with a toothpick. That was the last update.',
  },
  'lofree-flow-2': {
    size: '75', name: 'Lofree Flow 2', by: 'Lofree', year: 2025, price: 159, priceAbout: 'for this size, the one with 84 keys', takes: ['lofree-kailh-pom-surfer', 'lofree-kailh-pom-pulse', 'lofree-kailh-pom-void'],
    kind: '75%, low profile', note: 'A ledge on the right, with a strip you stroke',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Ins Del |1.35', `${TILDE} Home |1.35`, `${TAB} End |1.35`, `${CAPS} PgUp |1.35`, `${SHIFT} Shift:1.75 ↑ PgDn |1.35`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl ← ↓ → |1.35'],
    made: 'Aluminium', kg: null, mount: 'Gasket', plate: 'plastic plate', angle: null,
    colours: [['Silver', '#c5c9cf'], ['Grey', '#8d8d99']],
    works: { angle: 0, rim: [5.7, 6, 6], front: 13.2, corner: 5, edge: 1, sides: [[0, 1], [1, 0]], port: 0.5,
      extras: [spot(16.45, 0.12, 0.72, 0.06, '#26262b', { high: 1.5 })],
      plates: [{ on: 'back', x0: 0.47, x1: 0.53, z0: 0.05, z1: 1, finish: 'matte' }, { on: 'right', x0: 0.18, x1: 0.74, z0: 0.3, z1: 0.72, hex: '#1a1a1d', finish: 'satin' }, { on: 'right', x0: 0.83, x1: 0.91, z0: 0.3, z1: 0.62, hex: '#101013', finish: 'matte' }],
      weight: [...flip(0.055, 0.175, 0.045, 0.2, '#b4b8be'), ...flip(0.825, 0.945, 0.045, 0.2, '#b4b8be'), { x0: 0.19, y0: 0.1, x1: 0.215, y1: 0.14, form: 'pill', hex: '#1a1a1d', finish: 'matte', raise: -0.6, bevel: 0.4 }],
      feet: bars(60, 5, [0.17, 0.94], [0.83, 0.94]).map((f) => ({ ...f, r: 2.5, high: 1.4 })), screws: spots([0.03, 0.04], [0.35, 0.04], [0.65, 0.04], [0.97, 0.04], [0.03, 0.96], [0.35, 0.96], [0.65, 0.96], [0.97, 0.96]).map((s) => ({ ...s, r: 1.4 })) },
    weight: null, below: 'One flat sheet of metal, two metal feet that fold out of it, and one very small switch.',
    story: 'Aluminium keyboards seldom have folding feet. Lofree cut the metal into more pieces than last time to give this one a pair. Reviewers liked them, and kept brushing the touch strip on the side by mistake.',
    says: 'I only wanted the arrow key. The strip felt left out, so now it joins in.',
  },
  'lz-rv': {
    size: 'tkl', name: 'LZ-RV', by: 'LZ (LifeZone)', year: 2016, price: 350,
    kind: 'Full size, reversed', note: 'A full-size board with the numbers on the left', gaps: { 1: 0.25 },
    rows: ['_ _ _ |1.25 Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Lock Pause', `Num / * - |0.25 ${TILDE} |0.25 Ins Home PgUp`, `7 8 9 + |0.25 ${TAB} |0.25 Del End PgDn`, `4 5 6 _ |0.25 ${CAPS} |3.25`, `1 2 3 Enter |0.25 ${SHIFT} Shift:2.75 |1.25 ↑ |1`, '0:2 . _ |0.25 Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25 |0.25 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium or steel plate', angle: null,
    colours: [['Ocean Blue', '#1286c0'], ['Black', '#242427'], ['Metal Grey', '#55565a'], ['Silver', '#c6c8cb']],
    works: { angle: 9, rim: [7.5, 7.5, 9], front: 17, corner: 2, edge: 0.8, sides: slab(15, 0, 0, 5), port: 0.5,
      plates: [{ on: 'back', x0: 0.52, x1: 0.62, z0: 0.3, z1: 0.75, finish: 'matte', text: 'LZRV', most: 1, ink: '#e4e6ea', raise: -0.1 }],
      feet: dots(13, ...four(0.05, 0.13)), screws: spots(...[0.02, 0.21, 0.4, 0.6, 0.79, 0.98].flatMap((x) => [[x, 0.05], [x, 0.95]])) },
    weight: null, below: 'One flat plate, a row of six screws along each long edge, and four round feet. No weight.',
    story: 'RV is for reverse. The number pad went to the left of the letters and the arrows stayed where they were, so your right hand is nearer the mouse. It also speaks PS/2, for somebody with a very old computer.',
    says: 'I am learning to count with my other hand. I am up to seven.',
  },
  'nuphy-node75': {
    size: '75', name: 'NuPhy Node75', by: 'NuPhy', year: 2025, price: 100,
    kind: '75%', note: 'The tall one. The thin one costs the same',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Ins Del', `${TILDE} Home`, `${TAB} End`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl ← ↓ →'],
    made: 'Plastic', kg: 0.83, mount: 'Gasket', plate: null, angle: null,
    colours: [['Lunar White', '#dedbd3'], ['Ink Gray', '#3a3b40'], ['Pink', '#dba6b5']],
    works: { angle: 3.6, rim: [6.15, 16, 6.5], front: 17, corner: 7, edge: 1.4, sides: [[0, 6, 9, 8], [-9, 5, 8, 7], [-8, 0]], port: 0.12,
      extras: [...[0, 1, 2].map((i) => pricks(1.15, -0.73 + i * 0.21, 14.75, ':'.repeat(186))), pricks(0.05, -0.73, 1.1, ':'.repeat(13)), pricks(0.05, -0.31, 1.1, ':'.repeat(13)), ...[0, 1].flatMap((j) => [0, 1, 2, 3, 4].map((i) => spot(0.2 + i * 0.16, -0.5 + j * 0.09, 0.07, 0.05, '#ffffff', { high: 1.6 })))],
      weight: [{ x0: 0.27, y0: 0.13, x1: 0.73, y1: 0.36, corner: 3, hex: '#e6e2d4', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'NODE75', x: 0.5, y: 0.36, size: 1, ink: '#7d6a5c', ...PRINT }, { art: 'lines', gap: 3.4, thick: 0.6, from: 0.66, to: 0.86, ink: '#a5988a', ...PRINT }] }, ...flip(0.075, 0.175, 0.1, 0.27, '#4a4a50'), ...flip(0.825, 0.925, 0.1, 0.27, '#4a4a50')],
      marks: [0.62, 0.68, 0.74, 0.8].map((y) => ({ text: '. '.repeat(37).trim(), x: 0.5, y, size: 0.5, shade: -1.1 })),
      feet: bars(34, 6, [0.17, 0.92], [0.83, 0.92]).map((f) => ({ ...f, r: 3 })), screws: [] },
    weight: null, below: 'A pale label, a field of small dimples, and two feet that fold out to two heights.',
    story: 'The feet are made to stand clear of the keys of a MacBook, so you can put one keyboard on top of another. You order it tall, with ordinary switches, or thin. The price is the same.',
    says: 'My laptop thinks it is a table now. It is taking it quite well.',
  },
  orange75: {
    size: '75', name: 'Orange75', by: 'Fox Lab', year: 2018, price: 270,
    kind: '75%', note: 'There is a slice of orange set into the bottom', gaps: { 1: 0.25 },
    rows: ['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |1', `${TILDE} Home`, `${TAB} End`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium plate', angle: null,
    colours: [['Light green', '#5fbfa6', '#e8a36a'], ['Light blue', '#8cc4e0', '#e8a36a'], ['Rose gold', '#d8a3ab', '#e8a36a'], ['Orange', '#e0601c', '#e8a36a'], ['MAO White', '#ecebe7', '#e8a36a'], ['Black', '#222225', '#e8a36a']],
    works: { angle: 6, rim: [8, 9, 8], front: 19, corner: 8, edge: 2.6, sides: [[0, 2], [2, 0]], seam: 9, port: 0.68,
      extras: holes(0.07, '#141316', [15.5, 0.24], [15.5, 0.42], [15.5, 0.6]),
      weight: [...ORANGE(320.8, 136.1), ...pins(320.8, 136.1, 2.2, { hex: '#d6a53c' }, ...four(0.035, 0.07), [0.38, 0.05], [0.62, 0.05], [0.38, 0.95], [0.62, 0.95])],
      feet: dots(11, ...four(0.12, 0.2)), screws: [] },
    weight: { name: 'A slice of orange', about: 'Aluminium, or brass for 48 dollars more' }, below: 'A smooth sheet, eight gold screws, and in the middle a round slice of orange, cut into its wedges.',
    story: 'The slice underneath is a separate piece of metal, let into the case and cut into eight wedges. There was a number pad to match. A few people paid 540 dollars and had the whole keyboard in brass.',
    says: 'It counts as one of my five a day.',
  },
  'tx-cp': {
    size: 'tkl', name: 'TX-CP', by: 'TX Keyboards', year: 2016, price: 320, priceAbout: 'for all four parts together',
    kind: '1800', note: 'A mirror of steel lies under nearly all of it',
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print |0.5 Ins Home PgUp Del', `${TILDE} |0.5 Num / * -`, `${TAB} |0.5 7 8 9 +`, `${CAPS} |0.5 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Aluminium', kg: 3.5, mount: null, plate: 'aluminium or steel plate', angle: null,
    colours: [['Silver', '#c6c7cb', '#d4d6d9'], ['Black', '#242427', '#d4d6d9'], ['Red', '#a8202a', '#d4d6d9'], ['Blue', '#2c4a9a', '#d4d6d9'], ['Purple', '#9a5fb0', '#d4d6d9'], ['Pink', '#d8417f', '#d4d6d9'], ['Gold', '#d2b48c', '#d4d6d9']],
    works: { angle: 7, rim: [7.4, 6.4, 10.4], front: 19, corner: 3, edge: 0.8, sides: [[0, 0, 0, 0.4], [-16, 0, 0, 0.4], [-15, -1.6], [-5, -1.6], [-5, 0]], port: 0.5,
      extras: holes(0.09, '#141316', [15.25, 0.55], [15.25, 0.85], [15.25, 1.15]),
      weight: [{ x0: 0.09, y0: 0.13, x1: 0.91, y1: 0.82, corner: 3, finish: 'mirror', raise: 0.4 }, ...pins(386.3, 135.9, 2, { hex: '#8f9298' }, ...[0.13, 0.5, 0.87].flatMap((x) => [[x, 0.22], [x, 0.72]]))],
      feet: dots(12, ...four(0.045, 0.16)), screws: spots(...[0.02, 0.17, 0.4, 0.62, 0.84, 0.98].flatMap((x) => [[x, 0.05], [x, 0.95]])) },
    weight: { name: 'Stainless steel', about: 'Three millimetres thick, and polished' }, below: 'A sheet of polished steel held by six screws, and a dozen more screws round the edge.',
    story: 'You bought it in parts: 60 dollars for the top, 170 for the bottom, 60 for the circuit board and 30 for the plate. Only five sets got a brass plate. Put together it weighs about as much as a cat.',
    says: 'I was told to lift something every day. So I dust under it.',
  },
};
