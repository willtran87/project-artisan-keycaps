// More 60% keyboards. What the entries mean is explained in realboards.js. No DOM in here.

import { CAPS, NUMBERS, SHIFT, SPLIT, TAB, TAB_BACK, bars, dots, four, slab, spots, within } from './boardparts.js';

const SMALL = 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25', LONG = 'Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5';
const NO_CORNERS = '|1.5 Code Alt:1.5 _:7 Alt:1.5 Code |1.5', NO_CODE = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5';
const PRINT = { deep: 0, shade: 0 };                    // for what is printed on and not cut in
const thin = (list, r) => list.map((s) => ({ ...s, r }));

/** The heads of bolts on top of a case, where they are in keys. */
const heads = (hex, high, w, ...at) => at.map(([x, y]) => ({ kind: 'knob', x: x - w / 2, y: y - w / 2, w, h: w, over: true, inset: 0, high, hex }));

/** A petal cut in a thin line, on an underside `W` by `H` millimetres: from where, how long, how wide, and which way in degrees from straight up. */
const petal = (W, H, x, y, long, wide, way) => {
  const a = (way * Math.PI) / 180, at = [[0, 0], [0.18, 0.62], [0.45, 1], [0.75, 0.62], [1, 0], [0.75, -0.62], [0.45, -1], [0.18, -0.62]].map(([up, out]) => [up * long, (out * wide) / 2]).map(([up, out]) => [x + (Math.sin(a) * up + Math.cos(a) * out) / W, y + (-Math.cos(a) * up + Math.sin(a) * out) / H]);
  const xs = at.map((p) => p[0]), ys = at.map((p) => p[1]);
  return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...at), corner: 0.2, finish: 'matte', raise: 0, bevel: 0.3, cut: true };
};

const BLACK = '#26262a';
/** A lamp tower, printed on the middle of an underside 302 by 112 millimetres: corners in millimetres from there, x to the right and y down. */
const TOWER = [[[-13, 24], [-11.6, 24], [-3.4, -12], [-4.8, -12]], [[13, 24], [11.6, 24], [3.4, -12], [4.8, -12]], [[-11, 14], [-10.6, 13], [6.4, 1.5], [6.8, 2.6]], [[11, 14], [10.6, 13], [-6.4, 1.5], [-6.8, 2.6]], [[-7, 2.6], [-7, 1.4], [7, 1.4], [7, 2.6]], [[-10, -12], [-8, -17], [8, -17], [10, -12]],
  ...[[-10, -23], [-3.5, -25], [3.5, -25], [10, -23]].map(([x, y]) => [[x - 1.6, y - 1.6], [x + 1.6, y - 1.6], [x + 1.6, y + 1.6], [x - 1.6, y + 1.6]])].map((at) => {
  const p = at.map(([x, y]) => [0.5 + x / 302, 0.495 + y / 112]), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...p), corner: 0.1, hex: BLACK, finish: 'matte', raise: 0, bevel: 0.1, cut: true };
});

export const BOARDS = {
  moontower: {
    size: '60', name: 'Moontower', by: 'ATXKB', year: 2020, price: 750, priceAbout: 'used, as one shop reckoned it',
    kind: '60%', note: 'Split Backspace, a Fn key and a long space bar', rows: [SPLIT, TAB_BACK, CAPS, `${SHIFT} Shift:1.75 Fn`, LONG],
    made: 'Polycarbonate', kg: null, mount: 'Rubber ring', plate: 'aluminium plate', angle: null,
    colours: [['Frosted clear', '#b4b3b4', '#c6c8ca']],
    works: { angle: 6.5, rim: [8, 7.5, 9.5], front: 21.5, corner: 2.5, edge: 1, sides: [[0, 0.8], [0.8, 0]], plate: '#54565a',
      weight: [{ x0: 0.03, y0: 0.04, x1: 0.97, y1: 0.95, form: 'scooped', lean: 9, finish: 'mirror', raise: 0.2, marks: [{ art: 'ring', gap: 28, thick: 0.8, ink: BLACK, ...PRINT }, { text: 'ATXKB', x: 0.085, y: 0.87, size: 0.5, ink: BLACK, ...PRINT }] }, ...TOWER],
      feet: dots(8, ...four(0.03, 0.065)), screws: [] },
    weight: { name: 'Mirror steel', about: 'A tower in front of the moon, printed on' }, below: 'A mirror over nearly all of it, cut round the feet, with a tower and a moon printed in the middle.',
    story: 'Austin in Texas once lit its streets from tall towers, like artificial moons, and some of them still stand. This is named after them. Buyers were picked by raffle, and two more versions followed.',
    says: 'The bottom is a mirror. I check my hair, then I turn it over and type.',
  },
  navi60: {
    size: '60', name: 'Navi60', by: 'psychetype and DeskDaily', year: 2023, price: 210,
    kind: '60%', note: 'An ordinary 60, so artisans go where you expect', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, SMALL],
    made: 'Aluminium', kg: 0.91, kgAbout: 'for the case and its brass', mount: 'Top mount, or on a rubber ring', plate: 'FR4, aluminium or POM plate', angle: 7,
    colours: [['Red', '#b01f3c'], ['Green', '#1f5f46'], ['Silver', '#c4c5c7'], ['Black', '#29292c'], ['E-Beige', '#d9d3c6']],
    works: { rim: [5.5, 7.5, 6.5], front: 18.5, corner: 2.5, edge: 1, sides: slab(17.4, 3, 9, 5.5), seam: -8.5, plate: '#2b2b2e',
      weight: [{ ...within({ x0: 0.16, y0: 0.32, x1: 0.84, y1: 0.7 }, [0.16, 0.38], [0.25, 0.345], [0.38, 0.325], [0.5, 0.32], [0.62, 0.325], [0.75, 0.345], [0.84, 0.38], [0.84, 0.64], [0.75, 0.675], [0.62, 0.695], [0.5, 0.7], [0.38, 0.695], [0.25, 0.675], [0.16, 0.64]), corner: 1.2, hex: '#cdbf95', finish: 'satin', raise: 0.3,
        marks: [{ art: 'ring', gap: 3, thick: 1.6 }, { art: 'ring', gap: 7, thick: 1 }, { art: 'ring', gap: 11, thick: 1.2 }, { text: '.', y: 0.02, size: 1 }] }],
      feet: dots(8, ...four(0.055, 0.13, 0.945, 0.89)), screws: thin(spots([0.12, 0.945], [0.37, 0.945], [0.63, 0.945], [0.88, 0.945], [0.215, 0.51], [0.785, 0.51]), 1.5) },
    weight: { name: 'Sandblasted brass', about: 'With the sign of the computer in the series' }, below: 'A brass plate shaped like a long lens, with an eye in the middle that looks back at you.',
    story: 'Modelled on the computer of a girl called Lain, in an animated series from 1998. The owners of the series let fans make and sell their own things from it, so somebody made a keyboard.',
    says: 'I bought it for the brass. Then I watched the series. Now I have questions.',
  },
  'otd-356-mini': {
    size: '60', name: 'OTD 356 Mini', by: 'Eungsam and OTD', year: 2010, price: 337, priceAbout: 'about, in a Korean price list of 2012', units: 100,
    kind: '60%', note: 'An ordinary 60, with hardly any case round it', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, SMALL],
    made: 'Aluminium', kg: null, mount: 'Rubber ring', plate: 'aluminium plate', angle: null,
    colours: [['Red', '#b0182a'], ['Black', '#242427'], ['Military Green', '#565c42']],
    works: { angle: 7, rim: [6.5, 6.5, 7], front: 19, corner: 4, edge: 0.8, sides: [[0, 0.6], [0.6, 0]], seam: -14, plate: '#a51c2a',
      weight: [{ x0: 0.108, y0: 0.08, x1: 0.892, y1: 0.525, corner: 2, hex: '#c39d52', finish: 'satin', raise: 0.2, marks: [{ text: '356-MINI', size: 1 }] }],
      feet: dots(7, [0.026, 0.06], [0.974, 0.06], [0.024, 0.945], [0.976, 0.945]), screws: thin(spots([0.068, 0.04], [0.263, 0.04], [0.55, 0.04], [0.742, 0.04], [0.932, 0.04], [0.06, 0.955], [0.335, 0.955], [0.745, 0.955], [0.94, 0.955], [0.225, 0.26], [0.775, 0.26]), 1.8) },
    weight: { name: 'Brass', about: 'Let into the outside, with its name on it' }, below: 'A slab of brass let into the back half, with its name cut in it, and a row of small deep screws.',
    story: 'Made as an answer to the Happy Hacking, with Cherry switches. A rubber ring holds the plate between the two halves, perhaps for the first time in any keyboard. Loosen the screws and it types softer.',
    says: 'That is a mini USB socket, and it is not USB. I have upset two laptops with it.',
  },
  'clever-phi-60': {
    size: '60', name: 'Phi 60', by: 'Clever', year: 2026, price: 465, priceAbout: 'with its circuit board and plate', units: 63,
    kind: '60%', note: 'The right Shift makes room for a Fn key', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:1.75 Fn`, LONG],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium plate, or steel', angle: 9,
    colours: [['Promethean Ratio', '#e9e1d8', '#b0131d'], ['Delian Ratio', '#575350', '#c9c6ba'], ['Thalassian Ratio', '#d2cec2', '#8199a8']],
    works: { rim: [5.5, 6, 13], front: 19, corner: 3, edge: 1.8, base: 'metal', sides: [[0, 1.5, 3, 3], [3, 0]], seam: [[0, 11], [1, 27]], plate: '#8d867c',
      plates: [...['back', 'left', 'right'].flatMap((on) => [0.06, 0.15, 0.24, 0.33, 0.42, 0.51].map((z) => ({ on, x0: 0, x1: 1, z0: z, z1: z + 0.035, hex: '#2b2629', finish: 'matte' }))),
        { on: 'back', x0: 0.472, x1: 0.528, z0: 0.24, z1: 0.52, hex: '#b9694c', finish: 'satin', raise: 0.2 }, { on: 'back', x0: 0.483, x1: 0.517, z0: 0.32, z1: 0.44, hex: '#17131a', finish: 'matte', raise: 0.4 }],
      weight: [{ x0: 0.112, y0: 0.04, x1: 0.888, y1: 0.42, corner: 4, finish: 'matte', raise: -0.8, bevel: 1.4 }, { x0: 0.13, y0: 0.08, x1: 0.87, y1: 0.38, corner: 2.5, hex: '#c07a5e', finish: 'satin', raise: 0.2,
        marks: [{ art: 'rings', gap: 4, thick: 0.8, reach: 0.17 }, { art: 'rings', x: 0.36, gap: 17, thick: 0.9 }, { art: 'rings', x: 0.64, gap: 17, thick: 0.9 }] }],
      feet: [...bars(16, 4.5, [0.055, 0.93], [0.945, 0.93]), ...bars(12, 4, [0.055, 0.05], [0.945, 0.05]), ...bars(4, 10, [0.028, 0.09], [0.972, 0.09])].map((f) => ({ ...f, high: 0.8 })), screws: thin(spots(...four(0.148, 0.12, 0.852, 0.34)), 1.6) },
    weight: { name: 'Copper', about: 'Curves that turn out from the letter phi' }, below: 'A copper plate cut with curves that turn out from the middle, and thin feet that hide the screws.',
    story: 'Its proportions come from the golden ratio, the number that people look for in shells and sunflowers. About 63 were made, in three colours named after a sea goddess, an island and a thief of fire.',
    says: 'It is 1.618 times nicer than my last one. I worked it out.',
  },
  'cable-car-prophet': {
    size: '60', name: 'Prophet', by: 'Cable Car Designs', year: 2020, price: 325,
    kind: '60%, HHKB style', note: 'Solid corners. Two other tops had more keys there', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:1.75 Fn`, NO_CORNERS],
    made: 'Aluminium', kg: 1.1, mount: 'Four pins in the corners', plate: 'three plastic plates to choose from', angle: 6,
    colours: [['Black', '#262629'], ['Dark Blue', '#24324f'], ['E-White', '#e4e0d6']],
    works: { rim: [4.6, 5, 7], front: 19, corner: 2.5, edge: 1.8, port: 0.09, sides: [[0, 0.5], [0.5, 0]], plate: '#d9d6cd',
      weight: [{ x0: 0.012, y0: 0.03, x1: 0.988, y1: 0.97, corner: 2, finish: 'matte', raise: 0.1, bevel: 0.4, marks: [{ text: 'PROPHET', size: 1, ink: '#121114', ...PRINT }] }],
      feet: dots(8, ...four(0.035, 0.09)), screws: thin(spots([0.075, 0.035], [0.5, 0.035], [0.925, 0.035], [0.075, 0.965], [0.5, 0.965], [0.925, 0.965]), 1.7) },
    weight: null, below: 'One clean panel, six small screws, and its name across the middle like the title of a book.',
    story: 'Nothing presses down on the plate. It rests on a ledge, held in place by a pin at each corner, so that the middle is free to move. That was new enough in 2020 to need a name: pin mount.',
    says: 'I asked it what to buy next. It said keycaps. It is usually right.',
  },
  'revo-rj': {
    size: '60', name: 'Revo RJ', by: 'Revo', year: 2017, price: 350,
    kind: '60%, HHKB style', note: 'No keys in the two front corners, only metal', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, NO_CORNERS],
    made: 'Aluminium', kg: null, mount: 'Screwed to posts in the case', plate: 'an aluminium and a plastic plate', angle: 8,
    colours: [['Silver', '#c3c4c7'], ['Black', '#262629'], ['Pink', '#dd8b9a'], ['Grey', '#5a5c61'], ['Blue-Grey', '#5f6e80']],
    works: { rim: [6.4, 7.2, 7.6], lid: 2.2, front: 22, corner: 5, edge: 0.6, port: 0.085, sides: [[0, 0.5], [0.5, 0]], seam: -19, plate: '#c9cacc',
      plates: [{ on: 'front', x0: 0.03, x1: 0.97, z0: 0.06, z1: 0.16, hex: '#bfe0ea', finish: 'satin' }],
      feet: bars(22, 8, ...four(0.075, 0.12)), screws: thin(spots(...four(0.018, 0.045)), 1.6) },
    weight: null, below: 'A bare flat sheet and four strips of rubber. So smooth that you leave a fingerprint by looking.',
    story: 'It came with two plates, one of metal and one of plastic, so you could build it twice and argue with yourself. A strip of clear acrylic under the front edge lets the light out onto the desk.',
    says: 'The same factory colours MacBooks. My laptop has started calling it cousin.',
  },
  'bisoromi-rs60': {
    size: '60', name: 'RS60', by: 'bisoromi and mekibo', year: null, price: 450,
    kind: '60%, winkeyless', note: 'Two blocks of metal beside the long space bar', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, NO_CODE],
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium or polycarbonate plate', angle: null,
    colours: [['Silver', '#bfc3c5'], ['Red', '#b8222a']],
    works: { angle: 7, rim: [7, 8.5, 8], front: 19, corner: 2, edge: 1.2, sides: [[0, 1.2, 0, 1.2], [1.2, 0]], seam: -13.5, curve: [[0, 0], [0.84, 0], [1, 15]], plate: '#c5c7c9',
      weight: [{ x0: 0.125, y0: 0.17, x1: 0.875, y1: 0.93, corner: 1, finish: 'matte', raise: 0, bevel: 0.2, cut: true, marks: [{ art: 'lines', gap: 5, thick: 2.2, deep: 0.8, shade: -1.8 }] },
        ...[(x) => x, (x) => 1 - x].flatMap((f) => [[[0.0, 0.2], [0.045, 0.24], [0.062, 0.36], [0.05, 0.5], [0.075, 0.62], [0.03, 0.52], [0.02, 0.36]], [[0.035, 0.5], [0.05, 0.62], [0.085, 0.74], [0.08, 0.93], [0.055, 0.8], [0.03, 0.66]]].map((at) => { const p = at.map(([x, y]) => [f(x), y]), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]); return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...p), corner: 0.6, finish: 'matte', raise: -1.6, bevel: 2, cut: true, marks: [{ art: 'field', deep: 0, shade: -1.3 }] }; }))],
      feet: dots(9, ...four(0.1, 0.21, 0.9, 0.9)), screws: thin(spots(...[0.025, 0.34, 0.66, 0.975].flatMap((x) => [[x, 0.04], [x, 0.965]])), 1.8) },
    weight: null, below: 'Bars from end to end, like a grill pan, and a curl like a flame scooped out of each side.',
    story: 'Its designer loves to grill meat, and wondered what a keyboard would be like with a grill on it. It would be like this. The grill is on the bottom, so you have to flip it to see if it is done.',
    says: 'Rare is a haiku. Well done is about four thousand words.',
  },
  'dnworks-sbl': {
    size: '60', name: 'SBL', by: 'dnworks', year: null, price: 469,
    kind: '60%', note: 'A stepped Caps Lock, and a Fn key by the Shift', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:1.75 Fn`, LONG],
    made: 'Aluminium', kg: null, mount: 'Rubber ring', plate: null, angle: 6,
    colours: [['Blue', '#1f5c86'], ['Purple', '#a48bb6'], ['Carnation', '#c48d94'], ['Navy', '#2b3644']],
    works: { rim: [5.6, 6, 9.5], front: 18, corner: 1.8, edge: 1.4, sides: [[0, 0.5], [0.5, 0]], plates: [{ on: 'back', x0: 0.035, x1: 0.15, z0: 0.12, z1: 0.62, finish: 'matte', text: 'SBL', ink: '#1b1a20' }],
      weight: [{ x0: 0.012, y0: 0.03, x1: 0.988, y1: 0.97, corner: 1, finish: 'matte', raise: 0, bevel: 0.4 },
        ...[[24, 15, 82], [24, 15, -82], [28, 15, 56], [28, 15, -56], [30, 15, 29], [30, 15, -29], [31, 16, 0]].map(([long, wide, way]) => petal(297, 111, 0.5, 0.64, long, wide, way))],
      feet: dots(8, ...four(0.04, 0.1)), screws: thin(spots(...four(0.016, 0.045), [0.45, 0.045], [0.55, 0.045], [0.45, 0.955], [0.55, 0.955]), 1.5) },
    weight: null, below: 'One wide sheet with a lotus drawn on it in a thin line, and nothing else to look at.',
    story: 'The notes in its software compare it to the OTD 356 Mini, a Korean keyboard from 2010: the same rubber ring round the plate. The front is 18 millimetres high, cut away to 13 where your hands come in.',
    says: 'Somebody drew a flower on the bottom, and I put it face down on a desk every day.',
  },
  'onefivenine-sirius': {
    size: '60', name: 'Sirius', by: 'onefivenine', year: 2019, price: 225,
    kind: '60%', note: 'There were three tops. This one has every key', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, SMALL],
    made: 'POM plastic', kg: null, mount: 'Top mount', plate: 'POM plate, like the case', angle: 7,
    colours: [['White', '#e6e6e4']],
    works: { rim: [9, 9, 9.5], front: 19, corner: 4, edge: 1.8, port: 0.085, sides: [[0, 1], [1, 0]], seam: -11, plate: '#dededb',
      feet: dots(10, ...four(0.075, 0.16)), screws: thin(spots(...four(0.02, 0.05), [0.5, 0.045], [0.5, 0.955]), 1.7) },
    weight: { name: 'Hidden inside', about: 'Coated brass, for 50 dollars more', hidden: true }, below: 'Plain white plastic, six screws and four feet. Its name is on the inside, for whoever built it.',
    story: 'POM is the slippery plastic that a lot of good switches have inside. Here the case and the plate are made of it too. One of the first questions when it went on sale was whether it would smell.',
    says: 'They make zips and gears out of this stuff. It is quieter than either.',
  },
  skb60: {
    size: '60', name: 'SKB60', by: 'PlastikSchnittstelle', year: 2018, price: 136, priceAbout: 'about, from 115 euros',
    kind: '60%', note: 'Five slopes to choose from, set with a screwdriver', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, SMALL],
    made: 'Bent aluminium sheet', kg: 0.85, kgAbout: 'built, with switches and caps', mount: 'Top mount', plate: 'steel plate', angle: 6,
    colours: [['Black', '#232428']],
    works: { rim: [13.6, 13.8, 14], lid: 3.6, front: 18, corner: 1.6, edge: 2.4, port: 0.1, sides: [[0, 0], [0.5, 0]], plate: '#1c1c1f',
      extras: heads('#3a3b40', 4.4, 0.3, [0.9, -0.38], [7.5, -0.38], [14.1, -0.38], [0.9, 5.38], [7.5, 5.38], [14.1, 5.38], [-0.38, 2.5], [15.38, 2.5]),
      plates: ['left', 'right'].flatMap((on) => [[0.09, 0.14, 0.3], [0.92, 0.3, 0.58]].map(([back, z0, z1]) => { const at = on === 'left' ? back : 1 - back; return { on, x0: at - 0.02, x1: at + 0.02, z0, z1, hex: '#6d6f77', finish: 'satin', raise: 0.3 }; })),
      weight: [{ x0: 0.01, y0: 0.022, x1: 0.99, y1: 0.978, corner: 0.4, finish: 'matte', raise: -0.4, bevel: 0.4 }],
      feet: bars(20, 16, ...four(0.07, 0.16)), screws: thin(spots([0.03, 0.045], [0.03, 0.955], [0.97, 0.045], [0.97, 0.955]), 1.5) },
    weight: null, below: 'A folded sheet of metal with square rubber pads. No name and no logo anywhere, on purpose.',
    story: 'Most metal cases are carved out of a block. This one was cut from a sheet by laser and folded, which kept the price down. The slope is up to you: 6, 8, 10, 12 or 14 degrees, by screws in the sides.',
    says: 'It is folded, like a letter. A very stiff letter. Nobody has written back.',
  },
};
