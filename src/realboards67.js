import { CAPS, NUMBERS, SHIFT, SPLIT, TAB, TAB_BACK, bars, dots, four, slab, spots, within } from './boardparts.js';

// Ten more of 60%: customs, one old plastic one and one that is mostly holes.
const LONG = 'Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5', WKL = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5', FN = `${SHIFT} Shift:1.75 Fn`, FULL = `${SHIFT} Shift:2.75`;
const small = (...at) => spots(...at).map((s) => ({ ...s, r: 1.6 })), { cos, sin, hypot, PI } = Math;
/** A piece of the underside with these corners, in shares of all of it. */
const patch = (points, more) => ({ x0: 0, y0: 0, x1: 1, y1: 1, points, corner: 0.3, ...more });

// The brass of the Fusion60 has three pairs of bent slots in it. In millimetres from the middle of a hexagon.
const HEX = { W: 306.75, H: 114.75, R: 43.5 }, corner = (k, r) => [r * cos((k * PI) / 3), r * sin((k * PI) / 3)], along = ([a, b], [c, d], t) => [a + (c - a) * t, b + (d - b) * t];
const slots = [0, 2, 4].flatMap((k) => [[0.84, 0.75, 0.62, 0.86], [0.6, 0.51, 0.5, 0.9]].map(([out, inn, before, after]) => {
  const side = (r) => [along(corner(k, r * HEX.R), corner(k - 1, r * HEX.R), before), corner(k, r * HEX.R), along(corner(k, r * HEX.R), corner(k + 1, r * HEX.R), after)];
  return patch([...side(out), ...side(inn).reverse()].map(([x, y]) => [0.5 + x / HEX.W, 0.5 + y / HEX.H]), { hex: '#2a1d10', finish: 'matte', raise: -0.9, bevel: 0.3, cut: true });
}));

// The Holy60 is a net. Its holes, seen from above, between these knots: across and down, in shares of the floor.
const NET = { W: 303.95, H: 109.05, x: 9, y: 8 };
const KNOTS = { a: [0, 0], b: [0.24, 0], c: [0.4, 0], d: [0.58, 0], e: [0.72, 0], f: [0.83, 0], g: [0.92, 0], h: [1, 0], i: [0, 0.22], j: [0.1, 0.3], k: [0.2, 0.42], l: [0.26, 0.27], m: [0.4, 0.33], n: [0.5, 0.62], o: [0.58, 0.24], p: [0.68, 0.3], q: [0.74, 0.17], r: [0.76, 0.46], s: [0.83, 0.24], t: [0.9, 0.34], u: [0.85, 0.58], v: [0.65, 0.76], w: [0.235, 0.63], x: [0.355, 0.69], y: [0, 0.6], z: [0.57, 0.8],
  A: [0, 1], B: [0.11, 1], C: [0.21, 1], D: [0.385, 1], E: [0.455, 1], F: [0.57, 1], G: [0.68, 1], H: [0.8, 1], I: [0.93, 1], J: [1, 1], K: [1, 0.3], L: [1, 0.76], M: [0.88, 0.82] };
const HOLES = ['ablkji', 'ijkwCBy', 'yBA', 'bcml', 'lmxwk', 'wxDC', 'mnEDx', 'cdonm', 'ovzn', 'nzFE', 'zvGF', 'deqpo', 'oprv', 'efsq', 'pqsr', 'rstu', 'vruMHG', 'fgts', 'ghKt', 'tKLMu', 'MLJH'];
/** The corners of a hole, moved in so that metal is left round it. */
function inside(points, by) {
  const n = points.length, turn = points.reduce((s, [x, y], i) => { const [p, q] = points[(i + 1) % n]; return s + x * q - p * y; }, 0) > 0 ? 1 : -1;
  const edges = points.map(([x, y], i) => { const [p, q] = points[(i + 1) % n], l = hypot(p - x, q - y), a = (-(q - y) / l) * turn, b = ((p - x) / l) * turn; return [a, b, a * x + b * y + by]; });
  return points.map((_, i) => { const [a, b, c] = edges[(i + n - 1) % n], [d, e, f] = edges[i], det = a * e - b * d; return [(c * e - b * f) / det, (a * f - c * d) / det]; });
}
const net = HOLES.map((word) => patch(inside([...word].map((c) => [NET.x + (1 - KNOTS[c][0]) * (NET.W - 2 * NET.x), NET.y + KNOTS[c][1] * (NET.H - 2 * NET.y)]), 3).map(([x, y]) => [x / NET.W, y / NET.H]), { corner: 1.2, hex: '#1b1a21', finish: 'matte', raise: -1.3, bevel: 0.5, cut: true }));
/** Openings in a wall: how wide each is, how wide the metal after it, and from how far up to how far. */
const openings = (on, from, ...list) => { let x = from; return list.map(([wide, gap, z0, z1]) => { const p = { on, x0: x, x1: x + wide, z0, z1, hex: '#1b1a21', finish: 'matte' }; x += wide + gap; return p; }); };
const long = [[0.05, 0.016, 0.1, 0.86], [0.03, 0.014, 0.1, 0.6], [0.07, 0.016, 0.1, 0.86], [0.045, 0.02, 0.3, 0.86], [0.06, 0.014, 0.1, 0.86], [0.026, 0.014, 0.1, 0.5], [0.066, 0.018, 0.1, 0.86], [0.04, 0.014, 0.34, 0.86], [0.075, 0.016, 0.1, 0.86], [0.03, 0.014, 0.1, 0.62], [0.055, 0.02, 0.1, 0.86], [0.036, 0.014, 0.4, 0.86], [0.066, 0.016, 0.1, 0.8]], short = [[0.13, 0.04, 0.12, 0.84], [0.08, 0.035, 0.1, 0.45], [0.12, 0.04, 0.3, 0.86], [0.1, 0.035, 0.1, 0.7], [0.14, 0.04, 0.14, 0.86], [0.1, 0, 0.12, 0.66]];

export const BOARDS = {
  fusion60: {
    size: '60', name: 'Fusion60', by: 'Vulcan and KBDfans', year: 2019, price: 230,
    kind: '60%', note: 'Also made winkeyless, or laid out like an HHKB', rows: [NUMBERS, TAB, CAPS, FN, LONG],
    made: 'Aluminium', kg: 2.5, mount: 'Top mount', plate: 'brass plate', angle: 8,
    colours: [['Grey', '#575b66', '#c79a4c'], ['Black', '#1f2023', '#c79a4c'], ['Silver', '#c3c5c8', '#c79a4c'], ['Navy', '#2c4168', '#c79a4c'], ['Burgundy', '#7a1f33', '#c79a4c'], ['Purple', '#352d68', '#c79a4c'], ['Green', '#52685a', '#c79a4c']],
    works: { rim: [10.5, 9, 10.5], lid: 2.4, front: 20, corner: 4, edge: 5, sides: [[0, 0.8], [0.8, 0]], seam: -12, port: 0.12,
      plates: [['left', (a, b) => [a, b]], ['right', (a, b) => [1 - b, 1 - a]]].flatMap(([on, way]) => [[0.06, 0.88, 0, 0.14], [0.09, 0.74, 0.14, 0.27], [0.12, 0.58, 0.27, 0.4], [0.17, 0.4, 0.4, 0.52]].map(([a, b, z0, z1]) => { const [x0, x1] = way(a, b); return { on, x0, x1, z0, z1, hex: '#15141a', finish: 'matte' }; })),
      weight: [{ x0: 0.358, y0: 0.122, x1: 0.642, y1: 0.878, form: 'hexagon', corner: 1, finish: 'satin', raise: 0.2 }, ...slots], feet: dots(7, ...four(0.055, 0.13)), screws: small([0.02, 0.045], [0.5, 0.035], [0.98, 0.045], [0.02, 0.945], [0.5, 0.96], [0.98, 0.945]) },
    weight: { name: 'Sandblasted brass', about: 'A hexagon with three pairs of bent slots' }, below: 'One brass hexagon in the middle of a plain sheet. The sides are cut away in long slants, and light comes out there.',
    story: 'It was meant to be fifty. Fifty went on the first day, and then it turned out that nobody had told the shop to stop. The lights that shine out at the sides had to be soldered on by hand, four wires a side.',
    says: 'The desk under it is lit better than the rest of my flat.',
  },
  'gskt-00': {
    size: '60', name: 'GSKT-00', by: 'Weaston', year: 2020, price: 275, priceAbout: 'case, half plate and circuit board',
    kind: '60%', note: 'Long space bar only. Three different tops', rows: [NUMBERS, TAB, CAPS, FN, LONG],
    made: 'Aluminium', kg: null, mount: 'One long gasket round the plate', plate: 'half or full, metal or plastic', angle: null,
    colours: [['Silver', '#c4c7cd'], ['Gray', '#566069'], ['Black', '#1f2022'], ['Red', '#8c2028']],
    works: { rim: [6.2, 8.6, 8], front: 19, corner: 1.6, edge: 0.6, sides: [[0, 0.5], [0.5, 0]], seam: 4, feet: dots(9, ...four(0.07, 0.15)), screws: small(...[0.032, 0.403, 0.6, 0.972].flatMap((x) => [[x, 0.035], [x, 0.945]])) },
    weight: null, below: 'A flat sheet, eight small black screws and four feet. No weight and no name on it.',
    story: 'The first ones were for a few friends, more than a year before. They stayed on the desks, so it was opened to everybody: two hundred at most, two each. Case, plate and circuit board were all priced apart.',
    says: 'GSKT is gasket without the vowels. It saves weight.',
  },
  holy60: {
    size: '60', name: 'Holy60', by: 'Wei for KBDfans', year: 2023, price: 119, priceAbout: 'for the case alone',
    kind: '60%', note: 'A case only. Most 60% circuit boards fit in it', rows: [NUMBERS, TAB, CAPS, FULL, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25'],
    made: 'Aluminium, mostly air', kg: 0.22, kgAbout: 'the case alone', mount: 'Tray mount', plate: null, angle: 7,
    colours: [['E-White', '#dfe3e6'], ['Black', '#232326'], ['Red', '#b3222c'], ['Silver', '#bfc1c5'], ['Gray', '#6b6d70'], ['Light Pink', '#e0b5bd']],
    works: { rim: [9.1, 6.9, 6.9], front: 18.6, corner: 1.4, edge: 3, sides: [[0, 2], [2.5, 0]], port: 0.08,
      plates: [...openings('front', 0.03, ...long), ...openings('back', 0.03, ...long.slice(0, -1)), ...openings('left', 0.05, ...short), ...openings('right', 0.05, ...short)],
      extras: [{ kind: 'badge', x: 12.9, y: -0.27, w: 1.9, h: 0.2, over: true, inset: 0, high: 1.5, hex: 'shell', finish: 'matte' }],
      weight: net, feet: dots(6, ...four(0.025, 0.06)), screws: [] },
    weight: null, below: 'There is hardly a bottom at all. Thin bars run about like cracks in ice, and you look straight at the circuit board.',
    story: 'Other metal cases boast about how much they weigh. This one is about 220 grams, because most of it was cut away again. The floor and all four walls are one open net, in holes of every size.',
    says: 'The crumbs fall right through. I call that self-cleaning.',
  },
  hyphen: {
    size: '60', name: 'Hyphen', by: 'Finder Works', year: null, price: 275, priceAbout: 'going by another of theirs',
    kind: '60%, winkeyless', note: 'Winkeyless is the only way it came', rows: [NUMBERS, TAB, CAPS, FN, WKL],
    made: 'Metal, in one plain colour', kg: null, mount: 'Pressed from one side only', plate: 'half plate', angle: null,
    colours: [['Green', '#11493f'], ['Brown', '#4b3638']],
    works: { rim: [7, 7, 11], front: 18.5, corner: 1.8, edge: 1.5, sides: [[0, 0.6], [0.6, 0]], feet: dots(9, ...four(0.06, 0.14)), screws: [] },
    weight: null, below: 'A plain bottom on four feet. Everything there is to know about this one happens under the keys.',
    story: 'Its maker also draws typefaces, and names keyboards after punctuation. The En Dash came first. This one has half a plate and a circuit board that bends, and heavy typists are warned that they may hit the bottom.',
    says: 'My other one is an En Dash. Only people who set type ever laugh.',
  },
  'kbc-poker': {
    size: '60', name: 'KBC Poker', by: 'KBC', year: 2011, price: 95, priceAbout: 'from 68 euros, in 2011',
    kind: '60%', note: 'No Esc. Fn and ` gives you one', rows: ['*` 1 2 3 4 5 6 7 8 9 0 - = Backspace:2', TAB, CAPS, FULL, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Fn:1.25 Code:1.25 Menu:1.25 Ctrl:1.25'],
    made: 'Plastic', kg: 0.4, mount: 'Switches set in the circuit board', plate: 'no plate at all', angle: null,
    colours: [['Black', '#232326']],
    works: { rim: [4.6, 2.4, 2.4], lid: -0.6, front: 14, corner: 2.4, edge: 0.6, sides: [[0, 3, 2, 2.5], [6, 0]], port: 0.12,
      weight: [{ x0: 0.395, y0: 0.27, x1: 0.612, y1: 0.61, corner: 1, hex: '#a8202c', finish: 'satin', raise: 0.2, bevel: 0.3, marks: [{ text: 'POKER X', y: 0.36, size: 1, ink: '#e6d9d6', deep: 0, shade: 0 }, { art: 'lines', gap: 4, thick: 0.6, from: 0.66, to: 0.9, ink: '#d79a9c', deep: 0, shade: 0 }] },
        { x0: 0.884, y0: 0.37, x1: 0.924, y1: 0.61, corner: 0.5, hex: '#0f0e12', finish: 'matte', raise: -0.9, bevel: 0.5, marks: [{ art: 'lines', gap: 4.6, thick: 1.5, from: 0.16, to: 0.86, ink: '#d8d8da', deep: 0, shade: 0 }] }],
      feet: bars(42, 10, ...four(0.125, 0.15, 0.876, 0.84)), screws: [] },
    weight: null, below: 'Four long rubber feet, a red metal name tag, and a small pit with four switches in it.',
    story: 'Two early ones went to people on a forum, who reviewed them before any shop had one. One came with its screws loose in the box. There is no top half: the keys stand in an open tray, and it all weighs 400 grams.',
    says: 'I set those four little switches in 2011. I am not going to touch them now.',
  },
  'keycult-1-60': {
    size: '60', name: 'Keycult No. 1/60', by: 'Keycult', year: null, price: 480,
    kind: '60%', note: 'A stripe of the inside shows at each end', rows: [NUMBERS, TAB, CAPS, FULL, LONG],
    made: 'Aluminium', kg: 1.25, kgAbout: 'with the aluminium weight', mount: 'Gaskets that keep it off the case', plate: 'plate cut to be springy', angle: 9,
    colours: [['Silver', '#c6c8cb', '#3d6fb4'], ['Black', '#242428', '#cfa766'], ['Navy', '#17283f', '#cd7d4a'], ['White', '#e4e4e0', '#33502f']],
    works: { rim: [4.6, 6.5, 7.5], front: 20.35, corner: 2.5, edge: 0.9, sides: slab(19.8, 0.5, 4, 15), seam: -12, plates: ['left', 'right'].map((on) => ({ on, x0: 0.07, x1: 0.93, z0: 0.42, z1: 0.5, finish: 'satin' })),
      weight: [{ ...within({ x0: 0.165, y0: 0.24, x1: 0.645, y1: 0.765 }, [0.25, 0.24], [0.645, 0.24], [0.645, 0.28], [0.3, 0.765], [0.19, 0.765], [0.17, 0.62], [0.172, 0.45], [0.2, 0.31]), corner: 0.8, finish: 'satin', raise: 0.2 }, { ...within({ x0: 0.4, y0: 0.24, x1: 0.865, y1: 0.765 }, [0.74, 0.24], [0.83, 0.24], [0.852, 0.33], [0.862, 0.46], [0.858, 0.6], [0.83, 0.765], [0.4, 0.765], [0.4, 0.73]), corner: 0.8, finish: 'satin', raise: 0.2 }],
      feet: dots(8, [0.22, 0.11], [0.78, 0.11], [0.075, 0.91], [0.925, 0.91]), screws: small([0.35, 0.955], [0.65, 0.955], [0.018, 0.045], [0.982, 0.045], [0.018, 0.955], [0.982, 0.955]) },
    weight: { name: 'The layer in the middle', about: 'Aluminium here. Brass was 75 dollars more' }, below: 'Two windows with a slanting bar between them. The coloured metal behind them goes on through the whole case.',
    story: 'It has the face of the first Keycult, and everything behind that was drawn again. The two windows and the stripes at the sides are all one piece of metal, a tray that lies hidden between the top and the bottom.',
    says: 'There is a whole blue tray in there. You get two windows and a stripe.',
  },
  'lunar-ii': {
    size: '60', name: 'Lunar II', by: 'ai03 and Switchplate', year: 2022, price: 419,
    kind: '60%, Apple style', note: 'Takes the caps of one Apple Extended Keyboard', rows: ['*` 1 2 3 4 5 6 7 8 9 0 - = Delete:2', TAB, CAPS, FULL, 'Ctrl:1.5 Alt:1.25 Code:1.5 _:6.5 Code:1.5 Alt:1.25 Ctrl:1.5'],
    made: 'Aluminium, in one piece', kg: 1.2, kgAbout: 'for the case, weight and plate', mount: 'Posts tipped with rubber rings', plate: 'aluminium plate', angle: null,
    takes: ['alps-skcm-cream-damped', 'alps-skcm-orange', 'alps-skcm-white', 'alps-skcm-blue', 'alps-skcm-black', 'matias-click'],
    colours: [['Silver', '#c9cbce', '#2b2b2e'], ['Grey', '#4c5661', '#c9cbce'], ['Keycap White', '#d3cfc3', '#46454a']],
    works: { rim: [9, 8, 10], front: 19, corner: 1.6, edge: 0.7, sides: [[0, 0.4], [0.4, 0]], port: 0.1, smooth: true, curve: [[0, 5], [0.2, 1.8], [0.42, 0], [0.8, 0], [0.82, 0.4], [1, 13]],
      weight: [{ x0: 0.155, y0: 0.115, x1: 0.845, y1: 0.58, corner: 1, finish: 'satin', raise: 0.1, bevel: 0.5, marks: [{ text: 'LUNAR II', y: 0.5, size: 1 }] }], feet: dots(8, ...four(0.05, 0.19, 0.95, 0.85)), screws: [] },
    weight: { name: 'Stainless steel', about: 'Dark on the light ones, light on the grey' }, below: 'A curved bottom with no seam and no screws in it, four feet, and a long steel plate that lies flush.',
    story: 'The case is one piece, so no line shows where it was put together. Inside is a small electric hammer that knocks along as you type, and can be turned off. It came late, because of the hammer.',
    says: 'Yes, that is a hammer. Yes, I can switch it off. No, I had not planned to.',
  },
  'lz-cls-sxh': {
    size: '60', name: 'LZ CLS s x h', by: 'LZ (LifeZone)', year: 2018, price: 385,
    kind: '60%', note: 'The h has solid corners, like an HHKB', rows: [NUMBERS, TAB, CAPS, FULL, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Menu:1.25 Control:1.25'],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium, steel or plastic plate', angle: 8,
    colours: [['Silver', '#cccdcf', '#bfa469'], ['Black', '#232326', '#bfa469'], ['Red', '#a3202b', '#bfa469'], ['Blue', '#1d49b8', '#bfa469'], ['Bare Metal', '#a9aaac', '#bfa469']],
    works: { rim: [5, 7.5, 8], front: 19.4, corner: 1.4, edge: 0.6, sides: slab(19, 0.8, 3, 9), seam: -13,
      weight: [{ x0: 0.055, y0: 0.095, x1: 0.945, y1: 0.7, corner: 2, finish: 'brushed', raise: 0.1, bevel: 0.5 }], marks: [{ text: 'CLS', y: 0.84, size: 0.5 }],
      feet: dots(5.5, ...four(0.07, 0.057, 0.93, 0.92)), screws: small([0.175, 0.39], [0.825, 0.39], [0.014, 0.035], [0.32, 0.03], [0.68, 0.03], [0.986, 0.035], [0.014, 0.965], [0.32, 0.965], [0.68, 0.965], [0.986, 0.965]) },
    weight: { name: 'Natural brass', about: 'A long plate of it, on two screws' }, below: 'A brushed brass plate over most of it. The base sits a little inside the edge, so it looks thinner than it is.',
    story: 'LZ first made the CLS as a tenkeyless. This is that one cut down. It came without a circuit board, so that people could choose their own. A clear layer between the halves lets the lights out all the way round.',
    says: 'It came with its own bag. It travels better than I do.',
  },
  midway60: {
    size: '60', name: 'Midway60', by: 'Bolsa Supply', year: null, price: 360,
    kind: '60%, winkeyless', note: 'Its circuit board takes eight other layouts', rows: [NUMBERS, TAB, CAPS, FULL, WKL],
    made: 'Metal, in two halves', kg: 1.5, mount: 'Rubber ring', plate: null, angle: 7,
    colours: [['Deep Navy', '#35323e']],
    works: { rim: [6.5, 8, 12], front: 19.5, corner: 1.6, edge: 2.4, sides: [[0, 0.6], [0.6, 0]], seam: -12.5, feet: dots(9, ...four(0.06, 0.14)), screws: [] },
    weight: null, below: 'Plain and flat, on four feet. The line round the side is where the two halves meet.',
    story: 'The colour is called Deep Navy. From above it looks black, and from the side almost purple. The two halves close on a rubber ring, with the plate held in between. It weighs a kilo and a half, a lot at this size.',
    says: 'Midway to what? I never found out. I just have not gone any further.',
  },
  'modern-m0110': {
    size: '60', name: 'Modern M0110', by: 'janglad and Heroyjenkins', year: 2018, price: 390, priceAbout: 'for the kit in Light Sand',
    kind: '60%, HHKB style', note: 'After the 1984 Apple, with new keys', rows: [SPLIT, TAB_BACK, CAPS, FN, '|1.5 Code Alt:1.5 _:7 Alt:1.5 Code |1.5'],
    made: 'Aluminium, from two blocks', kg: 3.5, kgAbout: 'before switches and caps', mount: 'Top mount', plate: 'brass or acrylic plate', angle: 7,
    colours: [['Silver', '#bab6b7'], ['Grey', '#5d5960'], ['Light Sand', '#cdc0a4'], ['Dynamic Black', '#2b2b2e']],
    works: { rim: [24.9, 24.2, 24], lid: 2.4, front: 24, corner: 6, edge: 7, sides: slab(23, 12, 13, 19), seam: -14.5, port: 0.12, plates: [{ on: 'back', x0: 0.849, x1: 0.865, z0: 0.12, z1: 0.8, hex: '#17161a', finish: 'matte' }],
      feet: dots(12, ...four(0.12, 0.2, 0.88, 0.82)), screws: [] },
    weight: null, below: 'No weight, because the whole thing is one. The part it stands on is set well in from the edge and deep at the back.',
    story: 'The first Macintosh keyboard again, in solid metal from Los Angeles. It was ordered in July 2018. A year later nobody had one yet, and the maker was cutting the screw threads again by hand, one keyboard at a time.',
    says: 'Three and a half kilos. In an earthquake I am getting under this.',
  },
};
