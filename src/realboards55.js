// Real keyboards, part 55: nine tenkeyless customs, two of them without the F-row. See realboards.js. No DOM in here.

import { NUMBERS, TAB, CAPS, SHIFT, TKL, dots, bars, four, spots, within, slab } from './boardparts.js';

const WKL = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5', WK7 = 'Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5';
const SMALL = 'Control:1.25 |0.625 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 |0.625 Control:1.25';
const NO_F = [`${NUMBERS} |0.25 Ins Home PgUp`, `${TAB} |0.25 Del End PgDn`, CAPS, `${SHIFT} Shift:2.75 |1.25 ↑`, `${WKL} |0.25 ← ↓ →`];
const BRASS = '#b9995c', STEEL = '#c9cbce';

/** An indicator light in the case, where its middle is in keys. */
const light = (x, y, hex = '#f2efe4', d = 0.13) => ({ kind: 'badge', x: x - d / 2, y: y - d / 2, w: d, h: d, inset: 0.1, hex, finish: 'matte', over: true });

/** One thin line of something drawn on the top of a case: where, and how big, in keys. */
const bit = (x, y, w, h, hex = '#6f7271') => ({ kind: 'badge', x, y, w, h, inset: 0, hex, finish: 'satin', over: true });

// The clock under the Time80: places are in shares of the dial, from its middle, and so are sizes.
const at = (u, v) => [0.5 + u * 0.153, 0.49 + v * 0.4], disc = (u, v, r, more) => { const [x0, y0] = at(u - r, v - r), [x1, y1] = at(u + r, v + r); return { x0, y0, x1, y1, form: 'round', ...more }; };
const cog = (u, v, r) => disc(u, v, r, { finish: 'satin', raise: 1.1, bevel: 0.4, marks: [{ art: 'rays', count: 20, gap: r * 54 - 2.4, thick: 1.1, shade: -2 }, { art: 'rays', count: 5, gap: r * 19, reach: 0.5, thick: r * 20, ink: '#5d4a26' }] });
const hand = (u, v, t = 0.035) => { const d = Math.hypot(u, v), p = (-v / d) * t, q = (u / d) * t, pts = [at(p, q), at(u, v), at(-p, -q), at(-u * 0.2, -v * 0.2)], xs = pts.map((a) => a[0]), ys = pts.map((a) => a[1]); return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...pts), corner: 0.5, hex: '#e9e4d6', finish: 'satin', raise: 1.8, bevel: 0.4 }; };

// The slice of orange under the Fox-orange: eight pieces of fruit with pith between them.
const slice = (n, r = 33, gap = 2.6) => Array.from({ length: n }, (_, i) => {
  const mid = ((i + 0.5) / n) * 2 * Math.PI, half = Math.PI / n, put = (far, turn) => [0.5 + (Math.cos(mid + turn) * far) / 372, 0.5 + (Math.sin(mid + turn) * far) / 146];
  const pts = [put(gap / Math.sin(half) / 1.6, 0), put(r, -half * 0.72), put(r + 1.8, -half * 0.36), put(r + 2.4, 0), put(r + 1.8, half * 0.36), put(r, half * 0.72)], xs = pts.map((a) => a[0]), ys = pts.map((a) => a[1]);
  return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...pts), corner: 1.5, finish: 'satin', raise: 0.9 };
});

export const BOARDS = {
  'e8-v1': {
    size: 'tkl', name: 'E8-V1', by: 'Exclusive', year: 2017, price: 330,
    kind: 'Tenkeyless', note: 'The plate on the back edge says what you asked for', ...TKL(SMALL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: null, plate: 'steel or aluminium plate', angle: 9,
    colours: [['Dark Grey', '#3d3f43', '#bf9d5e'], ['Red', '#8d2430', '#bf9d5e'], ['Silver', '#b9bbbe', '#bf9d5e'], ['Blue', '#2c4a7c', '#bf9d5e'], ['Green', '#3f6148', '#bf9d5e'], ['Purple', '#553a74', '#bf9d5e'], ['Rose Gold', '#c5928a', '#bf9d5e']],
    works: { rim: [5.8, 7.5, 7], front: 18, corner: 2, edge: 0.8, plate: '#8f2430', seam: -15, sides: [[0, 2, 3, 7], [-17, 2, 3, 7], [-15.5, 0], [-14, 0]],
      extras: [{ kind: 'badge', x: 13.95, y: -0.33, w: 2.35, h: 0.27, inset: 0.1, text: 'HELLO', hex: '#a3303a', ink: '#f0dcd6', over: true }, light(1.3, 0.5), light(1.5, 0.5), light(1.7, 0.5)],
      plates: ['left', 'right'].map((on) => ({ on, x0: 0.06, x1: 0.94, z0: 0, z1: 0.1, hex: '#a58ad0', finish: 'matte' })),
      weight: [{ x0: 0.18, y0: 0.24, x1: 0.84, y1: 0.66, corner: 1.5, finish: 'mirror', raise: 0.4, marks: [{ text: 'E8-V1', x: 0.5, y: 0.42, size: 1 }, { text: 'DESIGNED BY E-TEAM', x: 0.5, y: 0.72, size: 0.5 }] }],
      feet: dots(10, ...four(0.07, 0.1)), screws: spots(...four(0.03, 0.055)) },
    weight: { name: 'Polished brass', about: 'There was a lighter one in aluminium' }, below: 'A block of brass with the name on it, in a wedge that steps in from the sides.',
    story: 'You sent in a few words, and they came back cut into the plate on the back edge. The first 33 were numbered as well. Light shines out along both sides. The thread that sold it has been opened 1.8 million times.',
    says: 'They would engrave any words I liked. I thought about it for a week and put HELLO.',
  },
  'snurrebassen-eclipse': {
    size: 'tkl', name: 'Eclipse', by: 'snurrebassen', year: 2021, price: 475, priceAbout: '390 euro, by raffle', units: 150,
    kind: 'TKL without an F-row', note: 'Three lights over the arrows, and no Windows keys', rows: NO_F,
    made: 'Aluminium', kg: null, mount: 'Six silicone gaskets', plate: 'polycarbonate or POM plate', angle: 7,
    colours: [['Dark Grey', '#3f4347', '#c79f6a'], ['Green', '#35502f', '#c79f6a'], ['Lilac', '#c3a6cf', '#c79f6a'], ['E-White', '#e6e8ea', '#c79f6a']],
    works: { rim: [11, 12, 13], front: 17, corner: 3, edge: 0.8, sides: [[0, 1.2], [1.2, 0]],
      extras: [light(16.45, 2.5), light(16.75, 2.5), light(17.05, 2.5)],
      plates: [{ on: 'back', x0: 0.23, x1: 0.77, z0: 0, z1: 0.42, hex: '#26282b', finish: 'matte' }],
      weight: [{ ...within({ x0: 0.23, y0: 0.36, x1: 0.77, y1: 0.62 }, [0.23, 0.36], [0.77, 0.36], [0.77, 0.52], [0.755, 0.59], [0.73, 0.62], [0.27, 0.62], [0.245, 0.59], [0.23, 0.52]), corner: 0.8, finish: 'satin', raise: 0.4,
        marks: [{ text: ')', x: 0.36, y: 0.5, size: 1 }, { text: ')', x: 0.43, y: 0.5, size: 1 }, { text: 'O', x: 0.5, y: 0.5, size: 1 }, { text: '(', x: 0.57, y: 0.5, size: 1 }, { text: '(', x: 0.64, y: 0.5, size: 1 }] }],
      feet: bars(9, 15, ...four(0.045, 0.2)), screws: spots([0.045, 0.06], [0.32, 0.06], [0.66, 0.06], [0.955, 0.06], [0.045, 0.94], [0.32, 0.94], [0.66, 0.94], [0.955, 0.94]) },
    weight: { name: 'Sandblasted brass', about: 'The moon goes over the sun in five steps' }, below: 'A long brass bar, straight at the back and round at the front, with an eclipse on it from start to finish.',
    story: 'It was raffled in 2021 and arrived in 2024. On the way the maker of the circuit boards went silent, and the new boards had a mistake in them. Every step is written down in one long thread.',
    says: 'There is an eclipse underneath. Please do not look straight at it.',
  },
  'en-dash': {
    size: 'tkl', name: 'En Dash', by: 'Finder Works', year: 2019, price: 450, priceAbout: 'at a guess, it was a private run',
    kind: 'Tenkeyless, with F13', note: 'One more key at the end of the F-row', ...TKL(WKL, 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 F13 |0.25 Print Lock Pause', 0.25),
    made: 'Aluminium', kg: 2.8, mount: 'Top mount', plate: 'plate with the old Korean flex cuts', angle: 8,
    colours: [['Silver', '#b9babd', '#b08a4a'], ['Black', '#1f2024', '#b08a4a']],
    works: { rim: [5, 6, 7.5], front: 19, corner: 2, edge: 0.7, port: 0.74, sides: slab(15, 1, 2, 7),
      extras: [{ kind: 'badge', x: 16.25, y: 3.5, w: 1, h: 0.5, text: 'N--', hex: 'shell', over: true }],
      weight: [{ x0: 0.17, y0: 0.17, x1: 0.83, y1: 0.63, corner: 1.5, finish: 'satin', raise: 0.4, marks: [{ text: 'N', x: 0.36, y: 0.5, size: 3 }, { text: '-', x: 0.46, y: 0.5, size: 3 }, { text: '-', x: 0.51, y: 0.5, size: 3 }, { text: '-', x: 0.56, y: 0.5, size: 3 }] }],
      feet: dots(10, ...four(0.07, 0.11)), screws: spots([0.21, 0.03], [0.73, 0.03], [0.03, 0.95], [0.25, 0.97], [0.75, 0.97], [0.97, 0.97]) },
    weight: { name: 'Sandblasted brass', about: 'Left bare, so that it goes dark in time' }, below: 'A sheet of bare brass with a capital N and a dash. The dash is one N long, which is the rule.',
    story: 'Its maker draws typefaces, so the keyboards are named after punctuation. This one brings back the shape of an old Korean custom, the OTD 360C. People argued at length about whether that made it a copy.',
    says: 'It is longer than a hyphen. I have lost friends explaining that.',
  },
  'foxlab-time80': {
    size: 'tkl', name: 'Time80', by: 'Fox Lab', year: 2017, price: 458, priceAbout: 'with the postage',
    kind: 'Tenkeyless, winkeyless', note: 'It says TIME over the arrows', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium plate', angle: 5,
    colours: [['Black', '#1c1c1f', '#c9a555'], ['Grey', '#4a5058', '#b5757a']],
    works: { rim: [5.5, 7, 8], front: 21, corner: 2, edge: 0.8, sides: slab(16, 0, 0, 6),
      extras: [{ kind: 'badge', x: 16, y: 3.5, w: 1.5, h: 0.5, text: 'TIME', hex: '#c9a555', finish: 'satin', over: true }],
      plates: [{ on: 'back', x0: 0.16, x1: 0.84, z0: -1.05, z1: -0.7, finish: 'satin' }, { on: 'front', x0: 0.16, x1: 0.84, z0: -0.3, z1: 0.06, finish: 'satin' }],
      weight: [{ x0: 0.17, y0: 0, x1: 0.85, y1: 0.055, corner: 0.6, finish: 'satin', raise: 0.4 }, { x0: 0.17, y0: 0.945, x1: 0.85, y1: 1, corner: 0.6, finish: 'satin', raise: 0.4 },
        { x0: 0.083, y0: 0.395, x1: 0.906, y1: 0.595, form: 'pill', finish: 'satin', raise: 0.4, marks: [{ art: 'ring', x: 0.055, gap: 8, thick: 1.6 }, { art: 'ring', x: 0.945, gap: 8, thick: 1.6 }] },
        disc(0, 0, 1, { finish: 'satin', raise: 0.6, marks: [{ art: 'rays', count: 60, gap: 47, thick: 1.4 }, { art: 'ring', gap: 46, thick: 1 }] }), disc(0, 0, 0.84, { finish: 'satin', raise: -0.7, marks: [{ art: 'waves', gap: 6, long: 3, thick: 1.2, shade: -0.9 }] }),
        cog(0.03, -0.45, 0.32), cog(0.44, -0.09, 0.2), cog(0.51, 0.27, 0.19), cog(-0.3, 0.25, 0.24), cog(0, 0, 0.18), hand(-0.68, -0.24), hand(0.14, 0.59)],
      feet: dots(10, ...four(0.055, 0.14)), screws: spots(...four(0.03, 0.05), [0.34, 0.028], [0.66, 0.028], [0.34, 0.972], [0.66, 0.972]) },
    weight: { name: 'A clock in pieces', about: 'Eleven of them, and none of them turn' }, below: 'A whole clock with its cover off: wheels, two hands and a ring of teeth, laid across the middle.',
    story: 'It comes apart into 18 pieces, and eleven of those are the clock underneath. It does not run. Three years later a thinner one came out, with its clock behind a sheet of glass.',
    says: 'It is right twice a day. You do have to be under the desk.',
  },
  'fox-orange': {
    size: 'tkl', name: 'Fox-orange', by: 'Fox Lab', year: 2017, price: 290, priceAbout: 'with the brass weight', units: 40,
    kind: 'Tenkeyless', note: 'Lies flat, and wide at the back', ...TKL(SMALL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: null, plate: 'steel or aluminium plate', angle: 0,
    colours: [['White', '#e6e8ec', '#8c2127'], ['Silver', '#a9abae', '#c2a05a'], ['Red', '#8c2127', '#c2a05a'], ['Dark Grey', '#35363a', '#8c2127']],
    works: { rim: [6.5, 15, 11], front: 27, corner: 8, edge: 3, seam: 11, sides: [[0, 3], [3, 0]],
      extras: [{ kind: 'badge', x: 0.35, y: -0.6, w: 1.9, h: 0.36, inset: 0.1, text: 'ORANGE', finish: 'satin', hex: '#c2a05a', over: true }],
      weight: [{ x0: 0.5 - 40 / 372, y0: 0.5 - 40 / 146, x1: 0.5 + 40 / 372, y1: 0.5 + 40 / 146, form: 'round', hex: '#f0eee8', finish: 'matte', raise: 0.3 }, ...slice(8)],
      feet: dots(10, ...four(0.08, 0.17)), screws: spots(...[0.05, 0.35, 0.65, 0.95].flatMap((x) => [[x, 0.06], [x, 0.94]])) },
    weight: { name: 'Brass or aluminium', about: 'A slice of orange, pith and all' }, below: 'Half an orange, cut side out, right in the middle of the bottom.',
    story: 'There were forty, in six kinds of case. The founders plates say Orange where a number should be, because the workshop was tired of very small jobs. It lies quite flat, which few customs do.',
    says: 'I tried to write a poem about it. I got as far as the second line.',
  },
  'singa-jaguar': {
    size: 'tkl', name: 'Jaguar', by: 'Singa', year: null, price: 590,
    kind: 'Tenkeyless', note: 'The corners are cut off, not rounded', ...TKL(WK7, undefined, 0.25),
    made: 'Aluminium', kg: 2.5, mount: 'Top mount', plate: 'polycarbonate plate', angle: 6,
    colours: [['Black', '#1b1c1f', '#b98f4e'], ['Green', '#5c5f2b', '#b98f4e']],
    works: { rim: [6, 7, 8], front: 19.05, corner: 3, edge: 1.6, sides: [[0, 5, 1.5, 6], [-10, 1.5, 1.5, 1.5], [-9.5, 0], [-9, 0]],
      plates: [{ on: 'back', x0: 0.05, x1: 0.95, z0: 0, z1: 0.18, finish: 'satin' }],
      weight: [{ ...within({ x0: 0.06, y0: 0, x1: 0.94, y1: 0.58 }, [0.06, 0], [0.94, 0], [0.94, 0.12], [0.85, 0.12], [0.85, 0.58], [0.15, 0.58], [0.15, 0.12], [0.06, 0.12]), corner: 0.6, finish: 'satin', raise: 0.4 }],
      feet: dots(9, ...four(0.035, 0.2, 0.965, 0.92)), screws: spots([0.2, 0.95], [0.5, 0.95], [0.8, 0.95]).map((s) => ({ ...s, r: 1.6 })) },
    weight: { name: 'Brass', about: 'Wider at the back, where it shows' }, below: 'A broad piece of plain brass with shoulders. It comes out at the back as one thin line.',
    story: 'In this first version the jaguar is cut into the inside of the case, where you only meet it with a screwdriver in your hand. The second version put it above the arrows for everybody to see.',
    says: 'There is a jaguar in here. They hide well. That is the whole point of a jaguar.',
  },
  'katina-tkl': {
    size: 'tkl', name: 'Katina TKL', by: 'iNN Studio', year: 2026, price: 350,
    kind: 'Tenkeyless', note: 'A strip of bright metal under the Delete key', ...TKL(WK7, undefined, 0.25),
    made: 'Aluminium', kg: 2.2, mount: 'Top mount, gaskets or a rubber ring', plate: 'aluminium plate', angle: 8,
    colours: [['Spinal Purple', '#4a1f3d', '#c9cbce'], ['Iris Blue', '#2a3a66', '#c9cbce'], ['Earth Green', '#2c3f36', '#c9cbce'], ['Ice Mauve', '#c3b6d6', '#c9cbce'], ['Wind Blue', '#a9bccb', '#c9cbce'], ['Light Teal', '#bcd6cd', '#c9cbce'], ['Silver', '#d0d2d4', '#c9cbce']],
    works: { rim: [5.7, 8.7, 11], front: 16.64, corner: 2, edge: 0.8, sides: [[0, 0, 1.5, 6], [1.5, 0, 2, 7], [6, 0, 10, 8], [11, 0, 8, 5], [14, 0, 0, 0]],
      extras: [{ kind: 'badge', x: 15.28, y: 3.36, w: 2.94, h: 0.24, inset: 0.1, hex: STEEL, finish: 'mirror', over: true }],
      marks: [{ text: 'KATINA', x: 0.5, y: 0.7, size: 0.5 }],
      weight: [{ x0: 0.225, y0: 0.16, x1: 0.775, y1: 0.57, corner: 5, hex: '#232327', finish: 'satin', raise: 0.3 }, { x0: 0.245, y0: 0.205, x1: 0.755, y1: 0.525, corner: 3, finish: 'mirror', raise: -0.3 }],
      feet: bars(20, 4, [0.07, 0.07], [0.93, 0.07], [0.062, 0.92], [0.938, 0.92]), screws: spots([0.36, 0.03], [0.64, 0.03], [0.36, 0.95], [0.64, 0.95]).map((s) => ({ ...s, r: 1.6 })) },
    weight: { name: 'Stainless steel', about: 'Set back in a frame, like a small mirror' }, below: 'A window with a bright piece of steel in it, and the name in very small letters.',
    story: 'From the side it has a waist. The wedge draws in before it reaches the desk, so the back seems to hang in the air. Inside, the circuit boards find each other by a small magnetic plug.',
    says: 'It is meant to look as if it floats. I would not try it in the bath.',
  },
  'nrd-kaze': {
    size: 'tkl', name: 'Kaze', by: 'NRD Designs', year: 2023, price: 585, priceAbout: 'with the brass weight',
    kind: 'Tenkeyless, winkeyless', note: 'Three little steel arms where F13 would be', ...TKL(WKL, 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |1.5 Print Lock Pause', 0.25),
    made: 'Aluminium or polycarbonate', kg: 2.6, mount: 'A rubber X-ring, or top mount', plate: 'aluminium plate', angle: 6.5,
    colours: [['Gunmetal', '#46474a', '#c8a75a'], ['Red', '#76232f', '#c7c9cc'], ['Faded Denim', '#5f7f9c', '#c9805e'], ['Lilac', '#9a88c4', '#c7c9cc'], ['Smoke Polycarbonate', '#3b3c40', '#c9805e']],
    works: { rim: [6, 6.5, 8], front: 17, corner: 1.5, edge: 0.8, sides: [[0, 0.8, 0.8, 5], [7, 0.4, 0.4, 0.4], [8, 0]],
      extras: [[14.46, 0.24, 0.08, 0.26], [14.4, 0.5, 0.08, 0.1], [14.52, 0.5, 0.08, 0.1], [14.33, 0.56, 0.08, 0.1], [14.59, 0.56, 0.08, 0.1], [14.26, 0.62, 0.08, 0.1], [14.66, 0.62, 0.08, 0.1]].map((b) => bit(...b, STEEL)),
      weight: [{ x0: 0.13, y0: 0.105, x1: 0.875, y1: 0.54, corner: 1, finish: 'satin', raise: 0.4,
        marks: [...[0.035, 0.105, 0.175].flatMap((x, i) => [0.14, 0.38, 0.62, 0.86].map((y) => ({ text: 'Y', x: x + 0.01, y: y + (i % 2 ? 0.05 : -0.02), size: 1 }))), { text: 'KAZE 00', x: 0.93, y: 0.88, size: 0.5 }] }],
      feet: dots(8, ...four(0.06, 0.09)), screws: spots(...four(0.02, 0.04), [0.32, 0.035], [0.68, 0.035], [0.32, 0.965], [0.68, 0.965]).map((s) => ({ ...s, r: 1.8 })) },
    weight: { name: 'Brass, copper or steel', about: 'With a pattern of three-armed pieces' }, below: 'A broad piece of metal. At one end small three-armed shapes lock together, as paving stones do.',
    story: 'The steel piece at the end of the F-row has three arms, and so does the pattern on the weight. The plate can sit in a rubber ring with an X for a cross-section, or you can screw it down the old way.',
    says: 'Kaze means wind. It is 2.6 kilos, so I have never had to chase it.',
  },
  kikuichimonji: {
    size: 'tkl', name: 'Kikuichimonji', by: 'bisoromi and AEBoards', year: null, price: 450, priceAbout: 'for a used one, at a guess',
    kind: 'TKL without an F-row', note: 'Somebody small looks out over the Up key', rows: NO_F,
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium plate', angle: null,
    colours: [['Silver', '#b4b7b6']],
    works: { angle: 7.5, rim: [9, 11.5, 9.5], front: 17.5, corner: 3.5, edge: 0.8, port: 0.5, seam: -14.5, sides: [[0, 1, 11, 2], [-16, 1, 11, 2], [-14.5, 0], [-13.5, 0]],
      extras: [light(16.52, 2.75, '#2a2b2d', 0.13), light(16.98, 2.75, '#2a2b2d', 0.13), bit(16.5, 2.2, 0.5, 0.04), ...[[0.57, 2.55, 0.04, 0.4], [0.53, 2.42, 0.04, 0.14], [0.49, 2.34, 0.1, 0.04], [0.39, 2.26, 0.14, 0.04], [0.45, 2.54, 0.15, 0.04], [0.3, 2.5, 0.15, 0.04], [0.15, 2.54, 0.15, 0.04]].flatMap(([far, y, w, h]) => [bit(16.75 - far, y, w, h), bit(16.75 + far - w, y, w, h)])],
      marks: [{ text: 'KIKUICHIMONJI', x: 0.5, y: 0.79, size: 0.5 }, { text: 'BY BISOROMI', x: 0.5, y: 0.86, size: 0.5 }],
      feet: bars(30, 6, [0.1, 0.12], [0.9, 0.12], [0.1, 0.86], [0.9, 0.86]).map((f) => ({ ...f, r: 3 })), screws: spots([0.03, 0.95], [0.27, 0.95], [0.73, 0.95], [0.97, 0.95]) },
    weight: null, below: 'No weight, just clean metal, four long feet, and its name in small letters near the front.',
    story: 'It has the name of a famous family of old Japanese swords, and then a little face peeping out over the Up key. The two indicator lights are its eyes.',
    says: 'The lights are its eyes. When Caps Lock is on, it winks at me.',
  },
};
