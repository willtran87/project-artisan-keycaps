// Ten more 60% keyboards and near ones: with fins, with holes, with a red stick, and one with its number pad on the left.
// What the rows and the cases mean is explained in realboards.js and casework.js. No DOM in here.

import { CAPS, NUMBERS, SHIFT, SPLIT, TAB, TAB_BACK, dots, four, slab, spots, within } from './boardparts.js';

const BRASS = '#c4a45e', INK = '#101013';
const WKL = [NUMBERS, TAB, CAPS, `${SHIFT} Shift:1.75 Fn`, 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5'];
const HHKB = [SPLIT, TAB_BACK, 'Control:1.75 A S D F G H J K L : \' Enter:2.25', `${SHIFT} Shift:1.75 Fn`, '|1.5 Code Alt:1.5 _:7 Alt:1.5 Code |1.5'];

/** Something flat that lies on the case: where it is, in keys. */
const sheet = (x, y, w, h, hex, like) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, hex, finish: 'matte', ...like });
/** Something round that lies on the case: its middle, in keys, and how wide it is. */
const disc = (x, y, d, hex, like) => ({ kind: 'knob', x: x - d / 2, y: y - d / 2, w: d, h: d, over: true, inset: 0, hex, finish: 'matte', ...like });
/** Where something is that was measured in millimetres from a point, on an underside of this size. */
const from = (x, y, wide, deep) => (...at) => at.map(([i, j]) => [x + i / wide, y + j / deep]);
/** The box round some points. */
const round = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x0: Math.min(...xs) - 1e-3, y0: Math.min(...ys) - 1e-3, x1: Math.max(...xs) + 1e-3, y1: Math.max(...ys) + 1e-3 }; };
/** A line cut into the underside, from point to point. */
const cut = (thick, hex, pts) => ({ ...within(round(pts), ...pts, ...pts.slice(1, -1).reverse()), corner: thick / 2, hex, finish: 'matte', raise: -0.4, bevel: 0.2, cut: true });
/** Points on a circle, all the way round. */
const circle = (x, y, r, n = 14) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos((i * 2 * Math.PI) / n), y + r * Math.sin((i * 2 * Math.PI) / n)]);
const small = (r, list) => list.map((s) => ({ ...s, r }));

// The Supernova's weight has a wave for a front edge, and the lines on it bend with it: `k` is how far from the back, from 0 to 1.
const wave = (k, x0 = 0.115, x1 = 0.885, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, 0.062 + k * (0.47 + 0.13 * Math.cos(t * 2 * Math.PI))]; });
const nova = [...wave(0), ...wave(1).reverse()];
const mouse = from(0.5, 0.48, 307, 117), peak = from(0.655, 0.35, 336, 119);
const crater = (list) => list.map(([x, y, d]) => disc(x, y, d, '#5a513c', { high: 1.45 }));
const pits = (on, z, list) => list.map(([x, w, up]) => ({ on, x0: x, x1: x + w, z0: up ?? z, z1: (up ?? z) + 0.2, finish: 'matte' }));

export const BOARDS = {
  'square-x': {
    size: '60', name: 'SQUARE.X', by: 'FOX and iNETT Studio', year: 2020, price: 350,
    kind: '60%, winkeyless', note: 'The plate shows as a dark line round the keys', rows: WKL,
    made: 'Aluminium or polycarbonate', kg: null, mount: 'Sandwich mount', plate: 'aluminium or brass plate', angle: 7,
    colours: [['E-White', '#dfdfdb'], ['Black', '#232326'], ['Green', '#22402f'], ['Blue', '#3458a6'], ['Red', '#b0252e'], ['Polycarbonate', '#cbd3d9']],
    works: { rim: [7.5, 10.5, 8.5], front: 19, corner: 2, edge: 1, plate: '#1a1a1d', seam: -8.5, sides: [[0, 1.2, 8.5, 6], [-15.5, 1.2, 7, 5], [-15.5, 0], [-13.5, 0]],
      extras: [sheet(-0.14, -0.14, 15.28, 0.14, '#1a1a1d', { high: 1.5 }), sheet(-0.14, 5, 15.28, 0.14, '#1a1a1d', { high: 1.5 }), sheet(-0.14, 0, 0.14, 5, '#1a1a1d', { high: 1.5 }), sheet(15, 0, 0.14, 5, '#1a1a1d', { high: 1.5 }),
        { kind: 'badge', x: 1.5, y: 4, w: 1, h: 1, inset: 0.2, high: 1, hex: '#1a1a1d', finish: 'matte' }, { kind: 'badge', x: 12.5, y: 4, w: 1, h: 1, inset: 0.2, high: 1, hex: '#1a1a1d', finish: 'matte' }],
      weight: [{ x0: 0.168, y0: 0.29, x1: 0.285, y1: 0.585, corner: 0.8, hex: '#1a1a1d', finish: 'matte', raise: -1.4 }, { x0: 0.196, y0: 0.345, x1: 0.257, y1: 0.53, corner: 2.5, hex: '#8b8d92', finish: 'satin', raise: 0.2, cut: true },
        { x0: 0.336, y0: 0.29, x1: 0.832, y1: 0.585, corner: 0.8, hex: '#1a1a1d', finish: 'matte', raise: -1.4 }, { x0: 0.351, y0: 0.33, x1: 0.817, y1: 0.545, corner: 0.6, hex: '#8b8d92', finish: 'satin', raise: 0.2, cut: true, marks: [{ text: 'SQUARE.X', size: 1.5, y: 0.47 }] }],
      feet: dots(10, [0.065, 0.235], [0.935, 0.235], [0.065, 0.92], [0.935, 0.92]), screws: small(1.6, spots([0.034, 0.965], [0.41, 0.965], [0.59, 0.965], [0.966, 0.965])) },
    weight: { name: 'Aluminium or brass', about: 'It carries its name, and sits in two windows' }, below: 'Two windows, a small one and a long one, with the weight looking out of both. The name is in the long one.',
    story: 'It was meant to hang on strips of gasket. The samples did not type as hoped, so the plate is clamped between the two halves instead. The plate was always meant to show, as a line all the way round.',
    says: 'They wrote to ask for my phone number. It was only about the parcel.',
  },
  'sensy-supernova': {
    size: '60', name: 'Supernova', by: 'Sensy', year: 2026, price: 341,
    kind: '60%, HHKB style', note: 'Also made with a full bottom row, or winkeyless', rows: HHKB,
    made: 'Aluminium', kg: 1.6, kgAbout: 'before it is built', mount: 'Top mount on five small blocks', plate: 'aluminium, or one of four plastics', angle: 9,
    colours: [['Reliquiae', '#2487b9', '#8fcdca'], ['Aer', '#c9ccd0', '#cf5222'], ['Aevum', '#e2a8b5', '#e4e3e0'], ['Ether', '#bf2a78', '#232428'], ['Ignis', '#212225', '#a2262b'], ['Cometa', '#3aa39c', '#74777c']],
    works: { rim: [5.3, 9, 14.7], front: 17.5, corner: 1.6, edge: 0.8, base: 'metal', sides: [[0, 1.5, 7, 13], [-15.5, 1, 5.5, 6], [-14.5, 0], [-13, 0]], seam: [[0, 2.4], [0.12, 2.6], [0.4, 6], [1, 26]],
      weight: [{ ...within({ x0: 0.115, y0: 0.062, x1: 0.885, y1: 0.662 }, ...nova), corner: 0.6, hex: '#2c2f36', finish: 'satin', raise: 0.8 }, ...[0.16, 0.32, 0.48, 0.64, 0.8].map((k) => cut(0.6, '#8d929b', wave(k, 0.125, 0.875))),
        cut(1.8, '#7f88b8', [[0.482, 0.585], [0.518, 0.665]]), cut(1.8, '#7f88b8', [[0.518, 0.585], [0.482, 0.665]])],
      plates: [{ on: 'back', x0: 0.36, x1: 0.64, z0: 0.62, z1: 0.86, hex: '#8f959b', finish: 'satin', text: 'SUPERNOVA', most: 1 }],
      feet: [...[[0.065, 0.17], [0.935, 0.17]].map(([x, y]) => ({ x, y, w: 5, h: 13, r: 2.5 })), ...[[0.08, 0.91], [0.92, 0.91]].map(([x, y]) => ({ x, y, w: 19, h: 5, r: 2.5 }))], screws: [] },
    weight: { name: 'Coloured steel', about: 'Or brass with a patina. The edge is a wave' }, below: 'A dark weight with a wave for an edge, and lines that follow the wave. There is a small badge in the dip.',
    story: 'Its maker says out loud what did not work. Polished steel took too long, so it went, and one colour had to be painted instead. Under the keys is a tray of amber plastic, cut like a brick wall.',
    says: 'Nine colours, two weights, twelve badges. My tea went cold while I chose.',
  },
  'tex-yoda-ii': {
    size: '60', name: 'TEX Yoda II', by: 'TEX', year: 2017, price: 250, priceAbout: 'as a kit, or 291 built',
    kind: '60%, with a red stick', note: 'Three mouse buttons below the space bar', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25'],
    made: 'Aluminium', kg: null, mount: null, plate: 'metal plate', angle: null,
    colours: [['Gunmetal', '#5b5755']],
    works: { angle: 5, rim: [2.2, 2.4, 21.5], lid: 0.4, front: 12.5, corner: 4, edge: 0.6, plate: '#121215', sides: [[0, 1], [1, 0]], curve: [[0, 0], [1, 10.4]], port: 0.5,
      extras: [disc(6.75, 2.98, 0.42, '#d2222c', { high: 10.5 }), sheet(4.9, 5, 3.65, 1.08, '#121215', { high: 0.6 }), ...[[4.98, 1.12], [6.14, 0.98], [7.16, 1.32]].map(([x, w]) => sheet(x, 5.12, w, 0.86, '#26262a', { inset: 0.4, high: 5 }))],
      feet: [...dots(8, [0.1, 0.93], [0.9, 0.93]), ...[[0.13, 0.12], [0.87, 0.12]].map(([x, y]) => ({ x, y, w: 26, h: 9, r: 1.5, high: 11.6 }))], screws: small(2, spots(...four(0.045, 0.075))) },
    weight: null, below: 'A flat tray with a screw in each corner. Two legs at the back hold it up, and they are screwed on too.',
    story: 'The caps round the red stick have a corner cut away to make room for it. The first Yoda was voted the best small keyboard of 2014, but nobody could change what its keys did. On this one you can.',
    says: 'My mouse has retired. It lives in a drawer with the old batteries.',
  },
  'wilba-thermal': {
    size: '60', name: 'Thermal', by: 'wilba.tech and RAMA WORKS', year: 2019, price: 360,
    kind: '60%, HHKB style', note: 'Fifteen slots down each side, like a heatsink', rows: HHKB.with(4, '|1.5 Alt Code:1.5 _:7 Code:1.5 Alt |1.5'),
    made: 'Aluminium', kg: null, mount: 'A plate with leaf springs', plate: 'aluminium plate', angle: 8,
    colours: [['Black', '#26272a', '#a81f2c'], ['Halt Red', '#b3202f', '#7a1520'], ['Silver', '#c6c8cc', '#8d9096'], ['Grey', '#6a6c70', '#45474b'], ['Milk', '#e6e4e0', '#aeaca8'], ['Soya', '#d3c3a4', '#988b70'], ['Rose', '#d6a68f', '#9b7362']],
    works: { rim: [24.5, 7, 9.5], front: 19, corner: 1.2, edge: 1.1, plate: '#9da0a5', sides: [[0, 3, 4, 21], [-17.4, 2, 3, 5], [-17.4, 0], [-15.8, 0]],
      extras: [-1.31, 15.43].flatMap((x) => Array.from({ length: 15 }, (_, i) => sheet(x, 0.17 + i * 0.32, 0.88, 0.16, INK, { high: 1.5 }))),
      plates: ['left', 'right'].flatMap((on) => Array.from({ length: 15 }, (_, i) => { const y = (7 + 19.05 * (0.17 + i * 0.32)) / 111.75, wide = (0.16 * 19.05) / 111.75; return on === 'left' ? { on, x0: y, x1: y + wide, z0: 0, z1: 1, hex: INK, finish: 'matte' } : { on, x0: 1 - y - wide, x1: 1 - y, z0: 0, z1: 1, hex: INK, finish: 'matte' }; })).concat(['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.47, z1: 0.57, finish: 'matte', raise: 0.05 }))),
      feet: dots(9, ...four(0.125, 0.14, 0.875, 0.88)), screws: [] },
    weight: null, below: 'The case slopes in to a smaller foot, so the fins hang in the air. There is nothing else to read down here.',
    story: 'Its designer likes concrete buildings, old computers and big black heatsinks, and drew a keyboard that is all three. The fins cool nothing at all. The plate bends on springs that are cut into its own edge.',
    says: 'Does it get hot? No. That is how you know the fins are working.',
  },
  volcano660: {
    size: '65', name: 'Volcano660', by: 'ilouix_07', year: 2019, price: 375, units: 90,
    kind: '65%, two keys apart', note: 'Page Up and Page Down have a window of their own', rows: [`${NUMBERS} |0.5 PgUp`, `${TAB} |0.5 PgDn`, `${CAPS} |1.5`, `${SHIFT} Shift:2.25 ↑ |1`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code Ctrl:1.25 ← ↓ →'],
    made: 'Aluminium', kg: 2.1, kgAbout: 'for the case', mount: 'Gasket mount, 16 rubber dampers', plate: 'brass plate', angle: 5,
    colours: [['Volcano Grey', '#4c545a'], ['Electronic White', '#e6e6e4'], ['Quantum Blue', '#2c4a63'], ['Carbon Black', '#242528'], ['Wine Red', '#6d1f2a'], ['Forest Green', '#24402f'], ['Rose Gold', '#d0a08c']],
    works: { rim: [12, 13, 13], front: 20.5, corner: 2.2, edge: 0.9, port: 0.88, sides: [[0, 0.5], [0.5, 0]],
      extras: [0.55, 0.85, 1.15].map((y) => sheet(15.21, y, 0.08, 0.08, '#e9ecef', { high: 1.5 })),
      weight: [{ x0: 0.008, y0: 0.022, x1: 0.992, y1: 0.978, corner: 1.4, finish: 'matte', raise: -0.2, bevel: 0.4 }, { x0: 0.2, y0: 0.13, x1: 0.785, y1: 0.54, corner: 1, hex: BRASS, finish: 'satin', raise: 0.2 },
        ...[[[-36, 13], [-27, 4], [-21, 1], [-15, -6], [-10, -5], [0, -17], [9, -10], [12, -2], [17, -4], [25, 4], [38, 15]], [[0, -17], [-4, -8], [-1, -3], [-6, 4]], [[9, -10], [6, -3], [9, 3]], [[-15, -6], [-17, 2], [-13, 6]], [[17, -4], [15, 4], [20, 9]], [[-26, 9], [-21, 6]]].map((pts) => cut(0.9, '#5b4a24', peak(...pts))),
        { x0: 0.222, y0: 0.425, x1: 0.246, y1: 0.494, corner: 0.6, hex: '#5b4a24', finish: 'matte', raise: -0.3, bevel: 0.2, cut: true, marks: [{ art: 'grid', gap: 3, thick: 0.6, ink: BRASS, shade: 0, deep: 0 }] }],
      feet: dots(9, ...four(0.065, 0.13, 0.935, 0.88)), screws: small(1.7, spots(...[0.026, 0.35, 0.65, 0.974].flatMap((x) => [[x, 0.05], [x, 0.95]]))) },
    weight: { name: 'Sandblasted brass', about: 'A mountain drawn in lines, and a small seal' }, below: 'Brass set in the back half, with a mountain cut in it and a stamp in the corner. Eight screws round the edge.',
    story: 'A first design, half a year in the making. There were 75 in aluminium, ten you could see through and five in solid brass. The circuit board has a white volcano printed on it, where only the keys can see it.',
    says: 'There is a speaker inside it. The people I sit next to do not know that yet.',
  },
  'bioi-g60': {
    size: '60', name: 'G60', by: 'ALF and BIOI', year: 2019, price: 298,
    kind: '60%, winkeyless', note: 'A wide lip behind the keys, like an old Cherry', rows: WKL,
    made: 'Aluminium', kg: null, mount: 'Top mount or tray mount', plate: 'aluminium plate, or four others', angle: null,
    colours: [['Pearl White', '#e2e5e1', '#d9dcd9'], ['Warm Grey', '#77756a', '#6d6b61'], ['Green and White', '#486a4d', '#dfe1de'], ['Red and Black', '#7d1a26', '#26272a'], ['Blue and Black', '#24479a', '#26272a'], ['Purple and Black', '#452f8c', '#26272a'], ['Black', '#20242b', '#20242b']],
    works: { angle: 7.5, rim: [15.4, 31, 18.5], front: 13, corner: 7, edge: 1.5, base: 'metal', sides: [[0, 2, 3, 12], [3.4, 2, 3, 12], [3.5, 1], [4.5, 0]], seam: [[0, 5.4], [1, 15]],
      extras: [sheet(-0.74, 5.14, 16.48, 0.76, 'shell', { high: 1.5, finish: 'satin' })], feet: dots(10, ...four(0.085, 0.13, 0.915, 0.88)), screws: [] },
    weight: { name: 'Brass, if you want it', about: 'It goes where the battery would', hidden: true }, below: 'A plain foot, a little smaller than the case it holds up. Whatever brass there is stays inside.',
    story: 'The Cherry G80-3000 is a big plastic keyboard for offices. This is its wedge, cut down to 60% and done in aluminium. It works by cable or Bluetooth, and takes the new kind of USB plug or the old one.',
    says: 'The old Cherry went through a hot wash, and this is what came out.',
  },
  'noxary-x60': {
    size: '60', name: 'Noxary X60', by: 'Noxary', year: 2016, price: 350, units: 100,
    kind: '60%, HHKB style', note: 'Two other tops, winkeyless and full 60%', rows: HHKB,
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium or stainless steel plate', angle: 8,
    colours: [['Dark Gray', '#5a5752'], ['Black', '#232326'], ['Silver', '#c3c5c8'], ['Gold', '#c3a468'], ['Red', '#9c2530']],
    works: { rim: [5.5, 6, 11.5], front: 18.5, corner: 1.8, edge: 0.7, sides: [[0, 0.7], [0.7, 0]], seam: [[0, 4], [1, 6]],
      weight: [{ x0: 0.14, y0: 0.18, x1: 0.86, y1: 0.52, corner: 0.8, hex: '#cdb274', finish: 'satin', raise: 0.2, marks: [{ text: 'X60', x: 0.28, size: 2.5 }, { text: 'NOXARY', x: 0.68, y: 0.36, size: 1.5 }, { text: 'LIMITED TO 100 CASES', x: 0.68, y: 0.72, size: 0.5 }] }],
      feet: dots(8.5, ...four(0.07, 0.13, 0.93, 0.87)), screws: small(1.9, spots(...[0.03, 0.35, 0.65, 0.97].flatMap((x) => [[x, 0.05], [x, 0.95]]))) },
    weight: { name: 'Engraved brass', about: 'It says how many cases there are' }, below: 'A wide brass sheet with its name in tall letters, and in small ones the reason you do not see many.',
    story: 'There were sixty plain ones, thirty with a number, and ten with a carbon plate and a steel weight. Five years later a new X60 came out for a birthday, and it wore the lettering from this one.',
    says: 'A hundred cases. I have met two of the others. We nodded.',
  },
  'quantrik-qxp': {
    size: '60', name: 'QXP', by: 'Quantrik', year: 2018, price: 250, units: 75,
    kind: '60%, winkeyless', note: 'Also with a standard or an HHKB top', rows: WKL,
    made: 'Aluminium', kg: 1.6, kgAbout: 'when it is built', mount: null, plate: 'milled aluminium or brass plate', angle: 5,
    colours: [['Silver', '#c4c7cb'], ['Pink', '#dfc3bf'], ['Gray', '#74797c'], ['Red', '#8d222c'], ['Black', '#1f2022']],
    works: { rim: [6.2, 7, 7.5], front: 17.5, corner: 3.5, edge: 1.8, sides: [[0, 0.8], [0.8, 0], [-8.4, 0], [-8.2, 0.9], [-7, 0.9], [-6.8, 0]], curve: [[0, 0], [0.5, 3], [1, 0]], smooth: true,
      weight: [{ x0: 0.137, y0: 0.15, x1: 0.863, y1: 0.6, corner: 0.8, hex: BRASS, finish: 'satin', raise: 0.2, marks: [{ text: 'QXP', x: 0.915, y: 0.78, size: 1.5 }, { text: '42', x: 0.035, y: 0.12, size: 0.5 }] }],
      feet: dots(8, ...four(0.06, 0.09, 0.94, 0.91)), screws: small(1.7, spots(...[0.025, 0.35, 0.65, 0.975].flatMap((x) => [[x, 0.045], [x, 0.955]]))) },
    weight: { name: 'Brass, right through', about: 'You can see the other side of it from inside' }, below: 'A long plate of brass, its name in one corner and its number in the opposite one. The whole bottom is arched.',
    story: 'The letters stand for Quantrik\'s Extra Premium. In the first photos the top was on upside down, and the post began by saying sorry for it. All 75 places went, and every weight has a number cut in it.',
    says: 'Mine is number 42. Please do not say it. Everybody says it.',
  },
  swiss: {
    size: '60', name: 'Swiss', by: 'Bregoli', year: 2023, price: 409,
    kind: '60%, HHKB style', note: 'The holes are on every side but the bottom', rows: [SPLIT.replace('`', 'Del'), ...HHKB.slice(1)],
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'POM or brass plate', angle: 6,
    colours: [['Cheese', '#d6a83c', '#6b5120'], ['Moon', '#8f9296', '#3f4246']],
    works: { rim: [10.8, 10, 11.3], front: 20, corner: 1.2, edge: 0.7, sides: [[0, 0.5], [0.5, 0]],
      extras: crater([[-0.27, -0.24, 0.42], [0.4, -0.3, 0.16], [0.95, -0.2, 0.26], [1.7, -0.33, 0.2], [2.5, -0.2, 0.18], [3.2, -0.3, 0.3], [4.3, -0.22, 0.2], [5, -0.34, 0.16], [5.8, -0.24, 0.3], [6.9, -0.3, 0.18], [7.7, -0.2, 0.22], [8.6, -0.32, 0.26], [9.5, -0.2, 0.16], [10.3, -0.28, 0.32], [11.4, -0.2, 0.2], [12.2, -0.33, 0.18], [13, -0.22, 0.3], [14, -0.3, 0.2], [14.7, -0.2, 0.16], [15.27, -0.2, 0.34],
        [-0.3, 0.6, 0.2], [-0.2, 1.3, 0.28], [-0.34, 2, 0.16], [-0.24, 2.7, 0.32], [-0.33, 3.4, 0.18], [15.3, 0.7, 0.26], [15.2, 1.5, 0.16], [15.32, 2.2, 0.3], [15.22, 3, 0.2], [15.34, 3.6, 0.24],
        [0.05, 4.35, 0.34], [0.6, 4.3, 0.22], [1.15, 4.4, 0.3], [0.5, 4.8, 0.42], [-0.2, 5.15, 0.4], [1.2, 4.95, 0.18], [0.75, 5.32, 0.2], [13.8, 4.35, 0.2], [14.3, 4.3, 0.28], [13.85, 4.85, 0.24], [14.75, 4.95, 0.72], [15.3, 4.3, 0.24], [14.05, 5.32, 0.2], [15.35, 5.4, 0.18],
        [1.9, 5.3, 0.26], [2.8, 5.4, 0.18], [3.6, 5.25, 0.2], [4.6, 5.36, 0.3], [5.7, 5.28, 0.16], [6.5, 5.4, 0.22], [7.6, 5.3, 0.3], [8.7, 5.4, 0.18], [9.6, 5.27, 0.24], [10.7, 5.38, 0.2], [11.6, 5.3, 0.3], [12.7, 5.4, 0.2]]),
      plates: [...pits('front', 0.4, [[0.05, 0.018], [0.11, 0.01, 0.15], [0.17, 0.014, 0.6], [0.25, 0.02], [0.33, 0.01, 0.2], [0.4, 0.016, 0.62], [0.49, 0.012, 0.3], [0.56, 0.02, 0.5], [0.64, 0.01, 0.15], [0.7, 0.016], [0.78, 0.012, 0.66], [0.85, 0.022, 0.2], [0.93, 0.014, 0.55]]),
        ...pits('back', 0.4, [[0.04, 0.02, 0.6], [0.1, 0.014, 0.2], [0.17, 0.024], [0.26, 0.012, 0.7], [0.32, 0.018, 0.15], [0.41, 0.014, 0.55], [0.58, 0.02, 0.65], [0.65, 0.012, 0.25], [0.71, 0.022], [0.8, 0.014, 0.7], [0.86, 0.018, 0.15], [0.94, 0.016, 0.5]]),
        ...['left', 'right'].flatMap((on) => pits(on, 0.4, [[0.07, 0.04, 0.6], [0.2, 0.03, 0.2], [0.33, 0.05], [0.48, 0.03, 0.65], [0.6, 0.045, 0.15], [0.74, 0.03, 0.55], [0.87, 0.04, 0.3]]))],
      weight: [cut(0.5, undefined, [[0.02, 0.045], [0.98, 0.045], [0.98, 0.955], [0.02, 0.955], [0.02, 0.045]])],
      feet: dots(8, ...four(0.05, 0.13, 0.95, 0.87)), screws: small(1.8, spots(...four(0.033, 0.08))) },
    weight: null, below: 'No holes down here. There is a mouse, drawn in one thin line, which has clearly come about the smell.',
    story: 'It began when somebody said to make a keyboard out of cheese. So somebody in Switzerland did, in aluminium. The grey one is called Moon, and two buyers in three took the cheese.',
    says: 'I do not allow a mouse on this desk. There is one underneath, and that is plenty.',
  },
  'the-monarch': {
    size: '60', name: 'The Monarch', by: 'koalapear and skullydazed', year: 2015, price: 250, takes: ['alps-skcm-cream-damped', 'alps-skcm-orange', 'alps-skcm-white', 'alps-skcm-blue', 'alps-skcm-black', 'matias-click'],
    kind: '60% and a number pad', note: 'The number pad is on the left, by itself', rows: ['Num = / _ Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2', `7 8 9 - ${TAB}`, `4 5 6 + ${CAPS}`, `1 2 3 Enter ${SHIFT} Shift:2.75`, '0:2 . _ Control:1.5 Alt:1.25 Code:1.5 _:6.5 Code:1.5 Alt:1.25 Control:1.5'],
    made: 'Painted aluminium', kg: null, mount: 'The top of the case is the plate', plate: null, angle: null,
    colours: [['Blue Titanium', '#5f6d79'], ['Gunmetal Gray', '#3b3c40'], ['SOCOM Blue', '#3a5078'], ['Forest Green', '#2f4134'], ['Safety Orange', '#dd5528'], ['Sig Pink', '#d84678'], ['Wild Purple', '#7c4a79']],
    works: { angle: 4, rim: [9.5, 11, 13.5], lid: 0.3, front: 14.1, corner: 3, edge: 0.3, base: '#c3ccd1', seam: -2, sides: [[0, 0]], curve: [[0, 0], [1, 8.4]], port: 0.93,
      plates: ['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0, z1: 0.17, finish: 'matte' })),
      extras: [...[-0.27, 4.61, 9.5, 14.39, 19.27].flatMap((x) => [[x, -0.33], [x, 5.44]]), [-0.27, 2.5], [19.27, 2.5]].map(([x, y]) => disc(x, y, 0.24, '#c9ccd1', { high: 1.6, finish: 'satin' })),
      weight: [{ x0: 0.003, y0: 0.008, x1: 0.997, y1: 0.992, corner: 2.5, finish: 'matte', raise: 0, bevel: 0.3 }],
      feet: [...dots(17, [0.036, 0.11], [0.964, 0.11]).map((f) => ({ ...f, high: 9.6 })), ...dots(8, [0.024, 0.93], [0.976, 0.93])], screws: small(1.2, spots([0.27, 0.03], [0.5, 0.03], [0.73, 0.03], [0.27, 0.97], [0.5, 0.97], [0.73, 0.97], [0.014, 0.5], [0.986, 0.5])) },
    weight: null, below: 'A flat sheet of metal on four rubber balls. The two at the back are big ones, and that is what makes it slope.',
    story: 'Nearly every custom is made for Cherry switches. This one takes only Alps, and was cut to wear the keycaps of an old Apple keyboard. Two sheets of metal, clear plastic between them, and 84 paints to pick from.',
    says: 'The numbers are on the left. I add up more slowly now, but I look very clever.',
  },
};

// The mouse under the Swiss: a back, two ears, an eye and a tail.
BOARDS.swiss.works.weight.push(...[[[-25, 8], [-21, 1], [-13, -5], [-3, -8], [7, -7], [15, -1], [18, 7], [16, 13], [-19, 13], [-24, 11], [-25, 8]], circle(-15, -10, 5), circle(-6, -12, 4), [[16, 13], [23, 16], [21, 19], [10, 20], [-6, 18.5]]].map((pts) => cut(0.9, undefined, mouse(...pts))), cut(2, undefined, mouse([-17, 4], [-16.9, 4])));
