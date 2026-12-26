// Real keyboards from Meletrix, Wuque Studio, Luminkey and Qwertykeys, written the same way as the ones in realboards.js.

import { CAPS, NUMBERS, SHIFT, TAB, TILDE, TKL, bars, dots, four, slab, spots } from './boardparts.js';

// --- shapes that several of the undersides need -------------------------------------------------

/** A piece with any outline, whose corners are shares of the whole underside. */
const shape = (points, more) => ({ x0: 0, y0: 0, x1: 1, y1: 1, points, corner: 0, cut: true, bevel: 0.2, ...more });
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** One outline with another cut out of it, for small things: every dot is measured against every side of a piece, so big ones want few sides. */
const ringed = (outer, inner) => [...outer, outer[0], inner[0], ...inner.slice(1), inner[0]];
/** Half a circle at one end of a long round-ended panel, on an underside this big in millimetres. */
const cap = (x, y0, y1, side, W, H) => Array.from({ length: 10 }, (_, i) => { const a = (i / 9 - 0.5) * Math.PI * side, r = ((y1 - y0) * H) / 2; return [x + (side * r * Math.cos(a)) / W, (y0 + y1) / 2 + (r * Math.sin(a)) / H]; });
/** One side of a frame round such a panel. */
const surround = (side, x, y0, y1, W, H) => { const r = ((y1 - y0) * H) / 2 / W, far = side > 0 ? 1 : 0; return [[0.5, 0], [far, 0], [far, 1], [0.5, 1], [0.5, y1], ...cap(side > 0 ? 1 - x - r : x + r, y0, y1, side, W, H).sort((p, q) => q[1] - p[1]), [0.5, y0]]; };
/** A telescope on its stand, in the middle of something, `k` times as big as life. */
const scope = (cx, cy, k, W, H, more) => [[[-9, 3.4], [-8, 6], [9, -1.4], [7.2, -6]], [[-0.8, 2], [0.6, 2], [-3.8, 11], [-5.2, 11]], [[0.2, 2], [1.6, 2], [6, 11], [4.6, 11]]].map((p) => shape(p.map(([x, y]) => [cx + (x * k) / W, cy + (y * k) / H]), { raise: -0.3, ...more }));

/**
 * The lines of a hill on a map, as bands of metal with the case showing between them, and the other way about in the
 * middle. They are flush with each other, and in short lengths, because long ones take seconds to paint.
 */
function contours(W, H, [px0, py0, px1, py1], [cx0, cy0, cx1, cy1]) {
  const long = 0.045, step = 0.088, gap = 0.5 / H, out = [], line = (i, x) => i * step - 0.5 + 0.34 * Math.sin((x - 0.08) * 5.4) + 0.13 * Math.cos(x * 11);
  const band = (low, high, x0, x1, y0, y1) => {
    const n = Math.ceil((x1 - x0) / long), fit = (y) => Math.max(y0, Math.min(y1, y));
    for (let k = 0; k < n; k++) {
      const [a, b, c] = [0, 0.5, 1].map((q) => x0 + ((x1 - x0) * (k + q)) / n), top = [a, b, c].map((x) => [x, fit(low(x))]), foot = [a, b, c].map((x) => [x, fit(high(x))]);
      if (Math.max(...top.map((p, i) => foot[i][1] - p[1])) * H > 0.6) { top[2][0] += 0.0005; foot[2][0] += 0.0005; out.push(shape([...top, ...foot.reverse()], { finish: 'satin', raise: -0.5, bevel: 0.01 })); }
    }
  };
  for (let i = 0; i < 24; i++) {
    const low = (x) => line(i, x) + gap, high = (x) => line(i + 1, x) - gap;
    band(low, high, px0, px1, py0, cy0); band(low, high, px0, px1, cy1, py1); band(low, high, px0, cx0, cy0, cy1); band(low, high, cx1, px1, cy0, cy1);
    band((x) => line(i, x) - gap, low, cx0, cx1, cy0 + 0.004, cy1 - 0.004);
  }
  return out;
}
/** A flower of eight hearts, and a smaller one inside it, so that what is left is its outline. */
const flower = (cx, cy, r, W, H) => Array.from({ length: 96 }, (_, i) => { const a = (i / 96) * 2 * Math.PI, q = Math.abs(Math.sin(4 * a)), d = r * (0.3 + 0.7 * Math.min(1, q * 1.7) - (q > 0.93 ? (q - 0.93) * 2.6 : 0)); return [cx + (d * Math.sin(a)) / W, cy - (d * Math.cos(a)) / H]; });

const F13 = 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 F13 |0.25 Print Lock Pause';
/** The two halves of the Alice Duo, seen from below. */
const HALVES = [[0.022, 0.478], [0.534, 0.978]];

export const BOARDS = {
  'zoom65-v3': {
    size: '65', name: 'Zoom65 V3', by: 'Meletrix', year: 2024, price: 179,
    kind: '65%', note: 'The corner takes a knob, a screen or a badge',
    rows: [NUMBERS, `${TAB} Del`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Seven ways, and you choose', plate: 'polycarbonate, POM or FR4 plate', angle: 6.5,
    colours: [['Aquamarine', '#7ccbc0', '#ecebe6'], ['Klein Blue', '#27309a', '#d0a45a'], ['Lavender', '#9c87c8', '#d0a45a'], ['Milk Tea', '#d9c7b0', '#d0a45a'], ['Viva Magenta', '#c4325f', '#d0a45a'], ['Cafe Brown', '#463430', '#d0a45a'], ['Black', '#1f1f21', '#3c3c42']],
    works: { rim: [7, 8.5, 9], front: 20, corner: 2.5, edge: 0.8, sides: [[0, 4, 4, 3], [7, 0]],
      extras: [{ kind: 'knob', x: 15.02, y: 0.02, w: 0.96, h: 0.96, high: 10, hex: '#d9d8d4' }],
      weight: [{ x0: 0.018, y0: 0.035, x1: 0.982, y1: 0.965, corner: 1, hex: '#b7bac0', finish: 'mirror', raise: 0.2 }, shape(box(0.4985, 0.04, 0.5015, 0.96), { hex: '#4a4b52', finish: 'matte', raise: -0.3 }),
        ...[[0.022, 0.045, 1, 1], [0.978, 0.045, -1, 1], [0.022, 0.955, 1, -1], [0.978, 0.955, -1, -1]].map(([x, y, i, j]) => shape([[x, y], [x + 0.045 * i, y], [x, y + 0.127 * j]], { hex: '#26232b', finish: 'matte', raise: 1.6 })),
        { x0: 0.43, y0: 0.3, x1: 0.57, y1: 0.7, form: 'round', finish: 'satin', raise: 1, marks: [{ art: 'ring', gap: 17.5, thick: 1 }] }, ...scope(0.5, 0.48, 1.1, 318.8, 112.8, { hex: '#54535a', finish: 'matte' })],
      feet: dots(6, ...four(0.035, 0.09)), screws: [] },
    weight: { name: 'A round badge', about: 'Held on by magnets. It came in nine finishes' }, below: 'A mirror with black rubber corners, a line down the middle, and a telescope on a disc that comes off in your hand.',
    story: 'It snaps shut on little ball catches, which is a kindness, because there are seven ways to mount the plate and you will want to try them. One floats it on magnets. Another sits it on springs.',
    says: 'This is mount number five. I said I would stop at three.',
  },
  'zoom-tkl': {
    size: 'tkl', name: 'Zoom TKL', by: 'Meletrix', year: 2022, price: 179,
    kind: 'Tenkeyless', note: 'With an F13, so the top row has no big gaps', ...TKL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25', F13),
    made: 'Aluminium', kg: 1.75, kgAbout: 'with the steel back', mount: 'Gasket', plate: 'polycarbonate or aluminium plate', angle: 5,
    colours: [['Milk Tea', '#e4dac9', '#cda74c'], ['Scarlet Red', '#b21f33', '#cda74c'], ['Cool Grey', '#8d8b97', '#c3c6cc'], ['Sky Blue', '#8fbdd8', '#c3c6cc'], ['Blush Pink', '#e6b6c1', '#c3c6cc'], ['Black', '#222226', '#2f4168']],
    works: { rim: [4.8, 6.8, 8], front: 18.86, corner: 3, edge: 0.7, sides: [[0, 3.5, 3, 1.6], [6, 0]], curve: [[0, 0], [0.86, 0], [1, 6]],
      weight: [{ x0: 0.05, y0: 0.185, x1: 0.95, y1: 0.9, corner: 1, finish: 'mirror', raise: -0.5 }, { x0: 0.07, y0: 0.085, x1: 0.485, y1: 0.13, corner: 0.6, finish: 'mirror', raise: -0.3 }, { x0: 0.515, y0: 0.085, x1: 0.93, y1: 0.13, corner: 0.6, finish: 'mirror', raise: -0.3 }],
      feet: bars(20, 5, ...four(0.085, 0.155, 0.915, 0.95)), screws: spots([0.04, 0.045], [0.35, 0.045], [0.65, 0.045], [0.96, 0.045], [0.03, 0.965], [0.97, 0.965]) },
    weight: { name: 'A mirror for a back', about: 'Steel here. You could also have glass or carbon fibre' }, below: 'A mirror sunk into a frame, and two more slips of it along the slope at the back.',
    story: 'You chose what went in the back: steel, carbon fibre, or tinted glass. A keyboard lives its whole life face up on a desk, and somebody still offered to glaze the bottom. The steel is about 170 grams heavier.',
    says: 'If I drop it, that is seven years of bad luck and a new back plate.',
  },
  zoom98: {
    size: 'tkl', name: 'Zoom98', by: 'Meletrix', year: 2023, price: 205,
    kind: '98%', note: 'Nearly a full size one, in a key less of desk', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 F13 |2.5 Home Print Lock Pause', `${TILDE} |0.25 Ins PgUp |0.25 Num / * -`, `${TAB} |0.25 Del PgDn |0.25 7 8 9 +`, `${CAPS} |2.5 4 5 6 _`, `${SHIFT} Shift:2.75 |0.25 ↑ |1.25 1 2 3 Enter`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 Ctrl:1.25 |0.5 ← ↓ → |0.25 0:2 . _'],
    made: 'Aluminium', kg: 2.9, kgAbout: 'with the aluminium weight', mount: 'Gasket', plate: 'polycarbonate plate', angle: 7.7,
    colours: [['Sky Blue', '#a9c1e0', '#ecebe8'], ['Milk Tea', '#e4d5c4', '#b5714f'], ['White', '#ededeb', '#e2e1de'], ['Black', '#212123', '#34343a'], ['Strawberry Icecream', '#efc9cd', '#ecebe8'], ['Lavender', '#a493cc', '#ecebe8'], ['Space Grey', '#5e6066', '#34343a']],
    works: { rim: [9.4, 11, 13], front: 22, corner: 3, edge: 1, sides: [[0, 3, 4, 0.6], [6, 0]], curve: [[0, 0], [0.07, 0], [0.5, 6.5], [0.93, 0], [1, 0]], smooth: true,
      extras: [{ kind: 'screen', x: 15.27, y: 0.02, w: 1.96, h: 0.96, text: '12:45' }, { kind: 'badge', x: 16.42, y: 3.95, w: 0.72, h: 0.72, hex: '#c9a45c', finish: 'satin' }],
      weight: [{ x0: 0.1, y0: 0.365, x1: 0.9, y1: 0.625, corner: 1.5, finish: 'satin', raise: 0.6, marks: [{ art: 'ring', gap: 13.5, thick: 1 }, { art: 'lines', gap: 200, thick: 1 }] }, { x0: 0.46, y0: 0.4, x1: 0.54, y1: 0.59, form: 'round', finish: 'satin', raise: 0.6 }, ...scope(0.5, 0.485, 0.85, 428.4, 143, { hex: '#6d6a70', finish: 'matte' }),
        ...[[0.006, 0.024], [0.976, 0.994]].map(([x0, x1]) => ({ x0, y0: 0.12, x1, y1: 0.9, form: 'pill', hex: '#7fd8e6', finish: 'chroma', raise: 0.3 }))],
      feet: bars(392, 3.6, [0.5, 0.06], [0.5, 0.945]), screws: [] },
    weight: { name: 'A bar you can swap', about: 'Aluminium here. Steel adds 400 grams or more' }, below: 'The belly is hollow. A long bar sits in the middle of it, with a strip at each end for light to come out of.',
    story: 'Number pad, arrows, F-row and a screen, all pushed up close. The underside is arched, and light comes out from under both ends, so on a dark desk it looks about to take off.',
    says: 'I do invoices. The number pad is not a joke to me.',
  },
  boog75: {
    size: '75', name: 'Boog75', by: 'Meletrix', year: 2023, price: 229, takes: ['gateron-fox-he', 'gateron-magnetic-jade-mini-e'],
    kind: '75%, magnetic', note: 'Only takes one family of magnetic switches', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print Del', `${TILDE} Home`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 1.94, kgAbout: 'ready built, by one reviewer', mount: 'Gasket', plate: 'aluminium plate', angle: 5,
    colours: [['Induction Coil', '#eeebe6', '#c3946c'], ['Shockwave', '#1e1e21', '#3cc9a7']],
    works: { rim: [9.4, 12, 14.7], front: 22.14, corner: 3, edge: 0.9, sides: [[0, 1.4], [2, 0]],
      weight: contours(323.6, 145.8, [0.014, 0.028, 0.986, 0.972], [0.13, 0.3, 0.87, 0.7]),
      plates: ['left', 'right'].flatMap((on) => [[0.06, 0.5, 0.22, 0.27], [0.1, 0.66, 0.36, 0.41], [0.2, 0.84, 0.5, 0.55], [0.34, 0.94, 0.64, 0.69], [0.56, 0.95, 0.78, 0.83]].map(([a, b, z0, z1]) => ({ on, x0: on === 'left' ? 1 - b : a, x1: on === 'left' ? 1 - a : b, z0, z1, finish: 'matte' })))
        .concat([[0.03, 0.2, 0.3, 0.35], [0.07, 0.3, 0.46, 0.51], [0.16, 0.4, 0.62, 0.67], [0.6, 0.84, 0.62, 0.67], [0.7, 0.93, 0.46, 0.51], [0.8, 0.97, 0.3, 0.35]].map(([x0, x1, z0, z1]) => ({ on: 'back', x0, x1, z0, z1, finish: 'matte' }))),
      feet: bars(16, 7, ...four(0.05, 0.075)).map((f) => ({ ...f, r: 3.5 })), screws: [] },
    weight: { name: 'A plate in the plate', about: 'Aluminium, held in the middle of the back' }, below: 'Lines like a hill on a map, cut into the plate and straight on across the bar in the middle, in the other colour.',
    story: 'Under the lines it is a Zoom75 with magnets where the contacts were. The makers say it weighs about three kilos. One reviewer put it on several scales, to be fair to it, and got under two every time.',
    says: 'It is called Boog. I have asked. Nobody will tell me.',
  },
  zoom64: {
    size: '65', name: 'Zoom64', by: 'Meletrix', year: 2026, price: 129, takes: ['ws-flux-he', 'ws-flux-clacky'], priceAbout: 'for the case and plate alone',
    kind: '60%, 64 keys', note: 'A 60% with arrows, and a wheel over Backspace',
    rows: [NUMBERS, TAB, CAPS, 'Shift:2 Z X C V B N M , . / Shift ↑ Del', 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Silicone gel', plate: 'aluminium plate', angle: 6.5,
    colours: [['Arctic Blue', '#8fcbe0', '#e4e6ea'], ['Titanium Grey', '#85878c', '#9b9da2'], ['Mystic Ink', '#26262b', '#3b3b42'], ['Moonstone White', '#eeeeec', '#dcdcda'], ['Sakura Pink', '#eebccb', '#ecebea'], ['Neon Violet', '#7c5cc4', '#dedbe8'], ['Velvet Gold', '#c9a878', '#d9c7a8']],
    works: { rim: [5.7, 14, 12.8], front: 17.8, corner: 2.5, edge: 0.7, sides: [[0, 7, 8, 4], [12, 0]],
      extras: [{ kind: 'badge', x: 13.45, y: -0.55, w: 1.35, h: 0.4, over: true, hex: '#7b7e85', finish: 'matte', high: 1.55, inset: 0 }, ...Array.from({ length: 11 }, (_, i) => ({ kind: 'badge', x: 13.52 + i * 0.11, y: -0.52, w: 0.085, h: 0.34, over: true, hex: '#c9cbd0', finish: 'satin', high: 3.6 - Math.abs(i - 5) * 0.28, inset: 0 }))],
      marks: [{ art: 'lines', gap: 4, thick: 0.9, from: 0.14, to: 0.35, deep: 0.3 }, { art: 'lines', gap: 4, thick: 0.9, from: 0.63, to: 0.84, deep: 0.3 }, { art: 'ring', gap: 15, thick: 1.2, y: 0.49 }, { art: 'ring', gap: 12.6, thick: 0.8, y: 0.49 }],
      weight: [...[1, -1].map((side) => shape(surround(side, 0.06, 0.13, 0.85, 297.1, 122.1), { finish: 'satin', raise: 0.7, bevel: 0.6 })),
        ...[1, -1].map((side) => { const mid = (y0, y1, x) => cap(side > 0 ? 1 - x : x, y0, y1, side, 297.1, 122.1); return shape([...mid(0.165, 0.815, 0.2), ...mid(0.205, 0.775, 0.2).reverse()], { hex: '#f6f6f8', finish: 'satin', raise: 0.5 }); }),
        ...scope(0.5, 0.475, 0.8, 297.1, 122.1, { hex: '#4e5560', finish: 'matte' })],
      feet: bars(17, 6, ...four(0.06, 0.085, 0.94, 0.915)).map((f) => ({ ...f, r: 3 })), screws: [] },
    weight: null, below: 'A long ribbed panel with round ends, set in a frame, and a light round each end of it.',
    story: 'It is a case for the insides of a gaming keyboard you already have. Yours goes in, and comes out with a metal body, a wheel to turn, and lights underneath where only the desk can enjoy them.',
    says: 'Same keyboard, new coat. It thinks it has been promoted.',
  },
  'freya-ultra': {
    size: '65', name: 'Freya Ultra', by: 'Wuque Studio', year: 2024, price: 389, priceAbout: 'from the maker, at its cheapest',
    kind: '68%, and a slider', note: 'A slider on the left, a touch screen on the right',
    rows: [`|1.375 ${NUMBERS}`, `|1.375 ${TAB}`, `|1.375 ${CAPS}`, `|1.375 ${SHIFT} Shift:2.75 |0.25 ↑`, '|1.375 Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Springs, with gaskets beside them', plate: 'aluminium round a polycarbonate middle', angle: 6,
    colours: [['E-White', '#e8e7e5', '#d6b765'], ['E-Cream', '#d6cebe', '#d6b765'], ['Tiffany Blue', '#6fc4bf', '#b9bbc0'], ['Pine', '#24382f', '#d6b765'], ['Ice Blue', '#9db8ce', '#b9bbc0'], ['Gunmetal Grey', '#4c4f56', '#b9bbc0'], ['Burgundy', '#581c25', '#bb8068']],
    works: { rim: [5, 14, 10], front: 19, corner: 3.5, edge: 1, base: 'metal', sides: [[0, 1.6, 2, 1], [3, 0]], seam: [[0, 3], [0.3, 4], [0.7, 11], [1, 17]],
      extras: [{ kind: 'badge', x: 0, y: 0, w: 1.22, h: 5, hex: 'shell', inset: 0.2 }, { kind: 'badge', x: 0.57, y: 0.75, w: 0.08, h: 3.5, over: true, hex: '#17161a', finish: 'matte', high: 1.95, inset: 0 }, { kind: 'knob', x: 0.21, y: 2.3, w: 0.8, h: 0.8, over: true, high: 6.5, hex: '#cfa648', inset: 0.6 },
        { kind: 'badge', x: 16.64, y: 0, w: 1.96, h: 2, hex: 'shell', inset: 0.2 }, { kind: 'knob', x: 16.63, y: 0.01, w: 1.98, h: 1.98, over: true, high: 8, hex: '#cfa648', inset: 0.6 }, { kind: 'knob', x: 16.86, y: 0.24, w: 1.52, h: 1.52, over: true, high: 8.4, hex: '#1f4f92', finish: 'matte', ink: '#e8f4ff', text: '42', inset: 0.2 }, { kind: 'badge', x: 16.64, y: 2.2, w: 1.96, h: 0.72, hex: 'shell' }],
      weight: [{ x0: 0.012, y0: 0.02, x1: 0.988, y1: 0.975, corner: 2.5, finish: 'satin', raise: 0.3 }, { x0: 0.4, y0: 0.255, x1: 0.6, y1: 0.745, form: 'round', hex: '#cfa648', finish: 'satin', raise: 0.7, marks: [{ art: 'ring', gap: 27.6, thick: 0.8 }] },
        ...[-52, -40, -28, -16, -4, 8].map((d, i) => { const a = ((d - 90) * Math.PI) / 180, [u, v] = [Math.cos(a), Math.sin(a)], p = (r, w) => [0.497 + (r * u - w * v) / 364.6, 0.53 + (r * v + w * u) / 119.3]; return shape([p(8, -1), p(26 - i * 0.7, -2), p(27 - i * 0.7, 0), p(26 - i * 0.7, 2), p(8, 1)], { hex: '#a67f2c', finish: 'satin', raise: 1.1 }); }),
        shape([[-10, 1], [-9, -5], [-4, -9], [3, -10], [9, -7], [11, -2], [13, 4], [10.4, 5], [11, 8], [9.4, 10], [9, 13], [4, 14], [3, 21], [-7, 23], [-6, 10]].map(([x, y]) => [0.5 + x / 364.6, 0.52 + y / 119.3]), { hex: '#e2c06a', finish: 'satin', raise: 1.2, bevel: 1 }), shape([[-10, 1], [11, -2], [11.6, 0.4], [-9.6, 3.6]].map(([x, y]) => [0.5 + x / 364.6, 0.52 + y / 119.3]), { hex: '#a67f2c', finish: 'satin', raise: 1.4 })],
      feet: bars(15, 6.5, ...four(0.05, 0.075, 0.95, 0.93)).map((f) => ({ ...f, r: 3 })), screws: [] },
    weight: { name: 'The whole bottom', about: 'In gold or silver, satin or mirror' }, below: 'One great sheet of metal with a gold medal in it: a face in a winged helmet. No screws on show.',
    story: 'Named after a goddess who went to live with the enemy to stop a war. The slider comes out and a column of keys goes in. The touch screen is also the knob, and will count down to anything you tell it to.',
    says: 'The slider does the volume. The knob also does the volume. I am very well covered.',
  },
  promise87: {
    size: 'tkl', name: 'Promise87', by: 'Wuque Studio', year: 2022, price: 510,
    kind: 'Tenkeyless, winkeyless', note: 'Thin gold lines where the Windows keys were', ...TKL('Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5', F13),
    made: 'Aluminium', kg: 3.2, kgAbout: 'steel back, before switches', mount: 'Slip-on gaskets', plate: 'polycarbonate plate, cut to flex', angle: 5,
    colours: [['Violet', '#55349e', '#a04fd0'], ['E-White', '#ecebe7', '#d8ba4e'], ['Lavender', '#a58ccb', '#c4c5c9'], ['Pink', '#e3a9b6', '#c4c5c9'], ['Burgundy', '#66202f', '#d8ba4e'], ['Pine', '#28463c', '#d8ba4e'], ['Navy', '#222d49', '#c4c5c9']],
    works: { rim: [5.5, 6, 8], front: 18.69, corner: 3, edge: 0.9, sides: [[0, 3, 2, 2], [5, 0]],
      extras: [{ kind: 'badge', x: 15.6, y: 3.97, w: 2.3, h: 0.06, over: true, hex: '#c9a45c', finish: 'satin', inset: 0 }, { kind: 'knob', x: 16.62, y: 3.87, w: 0.26, h: 0.26, over: true, high: 2.2, hex: '#e6e4e0', inset: 0 }, ...[1.97, 12.97].map((x) => ({ kind: 'badge', x, y: 5.6, w: 0.06, h: 0.8, over: true, hex: '#c9a45c', finish: 'satin', inset: 0 }))],
      weight: [{ x0: 0.055, y0: 0.035, x1: 0.945, y1: 0.93, corner: 1, finish: 'mirror', raise: 0.5 }, shape([[0.055, 0.925], [0.94, 0.035], [0.945, 0.04], [0.06, 0.93]], { hex: '#3a3440', finish: 'matte', raise: 0 }),
        shape(flower(0.5, 0.48, 24, 358.7, 137.8), { hex: '#3a3440', finish: 'matte', raise: 0 }), shape(flower(0.5, 0.48, 21.4, 358.7, 137.8), { finish: 'mirror', raise: 0.5 })],
      feet: bars(14, 6, ...four(0.09, 0.085, 0.91, 0.88)).map((f) => ({ ...f, r: 3 })), screws: [] },
    weight: { name: 'Steel mirror', about: 'A flower of hearts, and one line corner to corner' }, below: 'One big mirror, cut corner to corner by a single line, with a flower made of hearts where the line crosses the middle.',
    story: 'The gaskets pull on like socks, and the maker offers the pattern to anybody who wants to design a keyboard round them. A later one was made in coloured titanium, and cost 1299 dollars.',
    says: 'They offered to engrave something on the back. I am still thinking of what.',
  },
  luminkey65: {
    size: '65', name: 'Luminkey65', by: 'Luminkey', year: null, price: 139,
    kind: '65%', note: 'A lit copper badge over the Backspace', rows: [`${NUMBERS} Del`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ Fn`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Gasket', plate: 'polycarbonate plate', angle: 8,
    colours: [['Silver', '#cfd0d4', '#d98b48'], ['Creamy White', '#e6dfd0', '#d98b48'], ['Red', '#a3222c', '#d98b48'], ['Black', '#242426', '#d98b48'], ['Purple', '#4b2140', '#d98b48']],
    works: { rim: [3.2, 5.6, 6.3], front: 17.3, corner: 2, edge: 0.7, sides: slab(15.6, 2, 3, 5),
      extras: [{ kind: 'badge', x: 12.85, y: -0.27, w: 2.2, h: 0.25, over: true, hex: '#d98b48', finish: 'satin', high: 1.6, inset: 0 }, { kind: 'badge', x: 14.2, y: -0.2, w: 0.45, h: 0.11, over: true, hex: '#6ff0ee', finish: 'matte', high: 1.75, inset: 0 }],
      weight: [{ x0: 0.055, y0: 0.17, x1: 0.945, y1: 0.5, corner: 1.5, finish: 'satin', raise: 0.4 }, ...[[0.066, 0.47, 1, -1], [0.934, 0.2, -1, 1]].map(([x, y, i, j]) => shape(ringed([[x, y], [x + 0.028 * i, y], [x, y + 0.08 * j]], [[x + 0.004 * i, y + 0.011 * j], [x + 0.019 * i, y + 0.011 * j], [x + 0.004 * i, y + 0.054 * j]]), { hex: '#a8642c', finish: 'matte', raise: 0.1 }))],
      feet: bars(18, 4, [0.085, 0.09], [0.915, 0.09], [0.085, 0.86], [0.915, 0.86]).map((f) => ({ ...f, r: 2 })), screws: spots(...[0.045, 0.35, 0.65, 0.955].flatMap((x) => [[x, 0.035], [x, 0.955]])).map((s) => ({ ...s, r: 1.5 })) },
    weight: { name: 'Copper', about: 'A bar right across the back, and a badge on top' }, below: 'A bar of orange copper, with a small triangle in two of its corners. The feet look like dashes.',
    story: 'You could have it as a kit, or built, with caps and switches already in it, for people who want the copper without the weekend. The case has almost no border, so it is hardly wider than its keys.',
    says: 'That is not a warning light. It is just pleased to see you.',
  },
  luminkey80: {
    size: 'tkl', name: 'Luminkey80', by: 'CreateKeebs, as Luminkey', year: 2023, price: 215,
    kind: 'Tenkeyless', note: 'Two copper triangles above the arrows', ...TKL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25', F13, 0.25),
    made: 'Aluminium', kg: 3.4, kgAbout: 'built, with switches and caps', mount: 'Gasket', plate: 'polycarbonate plate', angle: 7,
    colours: [['Black', '#2b2b30', '#d9743a'], ['Silver', '#cbccd0', '#d9743a'], ['Retro White', '#e6dfce', '#d9743a'], ['Deep Forest', '#1f3a30', '#d9743a'], ['Deep Red', '#8a1f2a', '#d9743a']],
    works: { rim: [5.65, 7.5, 9.4], front: 19, corner: 2.5, edge: 0.8, sides: slab(16.5, 2, 3, 5),
      extras: [0, 1].flatMap((n) => Array.from({ length: 6 }, (_, i) => { const w = 0.05 + (n ? 5 - i : i) * 0.05, x = 17.55 + n * 0.32; return { kind: 'badge', x: x - w / 2, y: 3.6 + i * 0.05, w, h: 0.052, over: true, hex: '#d9743a', finish: 'satin', high: 1.6, inset: 0 }; })),
      weight: [{ x0: 0.045, y0: 0.15, x1: 0.955, y1: 0.45, corner: 1, finish: 'satin', raise: 0.4 }],
      feet: bars(20, 4, [0.08, 0.075], [0.92, 0.075], [0.08, 0.89], [0.92, 0.89]).map((f) => ({ ...f, r: 2 })), screws: spots(...[0.04, 0.27, 0.73, 0.96].flatMap((x) => [[x, 0.035], [x, 0.965]])).map((s) => ({ ...s, r: 1.6 })) },
    weight: { name: 'Copper', about: 'One plain bar, nearly as wide as the case' }, below: 'A bright bar of copper across the dark, and nothing written on it anywhere.',
    story: 'It comes with a small aluminium artisan in the box, so even the plainest one has something to show. With all that copper in its back, a built one weighs about 3.4 kilos.',
    says: 'The triangles are not buttons. Go on, everybody has to check.',
  },
  'qk-alice-duo': {
    size: 'alice', name: 'QK Alice Duo', by: 'Qwertykeys', year: 2025, price: 245,
    kind: 'Alice, in two halves', note: 'Two pieces. This one has them pushed together', tilt: 0.09,
    rows: ['Esc |0.5 ` 1 2 3 4 5 6 |2.5 7 8 9 0 - = Backspace:2', '!PgUp |0.25 Tab:1.5 Q W E R T |2.75 Y U I O P [ ] \\:1.5', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |2.75 H J K L : \' Enter:2.25', '!Del |0.25 Shift:2.25 Z X C V B |1.75 B N M , . / ↑ Shift:1.75', '|1.25 Ctrl:1.25 Code:1.25 |1.25 Alt:1.25 _:2.25 |1.75 _:2.75 Fn |1.25 ← ↓ → |0.75'],
    made: 'Aluminium', kg: 1.62, kgAbout: 'both halves, says one shop', mount: 'Silicone gaskets', plate: 'aluminium, FR4 or polycarbonate plate', angle: 7,
    colours: [['Silver', '#cccdd1', '#93857f'], ['Lilac', '#cdbfe2', '#e0dfe2'], ['Ice Blue', '#8fb3cb', '#dcdee2'], ['Red', '#b3202a', '#c08a45'], ['Mint', '#a9dcc4', '#dfc08a'], ['Pink', '#ecc3cb', '#eccdd3'], ['Black', '#1d1d20', '#2c2c31']],
    works: { rim: [13, 9, 9], front: 19, port: 0.25, corner: 9, edge: 1.4, sides: [[0, 1.2], [1.2, 0]],
      extras: [{ kind: 'badge', x: 9.175, y: -0.4725, w: 0.4, h: 6.507, over: true, hex: '#121014', finish: 'matte', high: 1.6, inset: 0 }, { kind: 'knob', x: 8.4, y: 2.2, w: 0.5, h: 0.5, over: true, high: 3.4, hex: '#c4c2be', inset: 0.3 }, { kind: 'knob', x: 9.85, y: 2.2, w: 0.5, h: 0.5, over: true, high: 3.4, hex: '#c4c2be', inset: 0.3 }, { kind: 'badge', x: 0.05, y: 4.12, w: 0.9, h: 0.5, hex: '#a89f96', finish: 'satin' }],
      plates: ['front', 'back'].map((on) => ({ on, x0: on === 'front' ? 0.484 : 0.4964, x1: on === 'front' ? 0.5036 : 0.516, z0: 0, z1: 1, hex: '#121014', finish: 'matte', raise: 0.1 })),
      weight: [{ x0: 0.4964, y0: -0.1, x1: 0.516, y1: 1.1, corner: 0, hex: '#121014', finish: 'matte', raise: -1, cut: true },
        ...HALVES.flatMap(([a, b]) => { const at = (u) => a + (b - a) * u; return [
          { x0: a, y0: 0.07, x1: b, y1: 0.93, corner: 8, finish: 'satin', raise: 0.8 },
          shape([[0.17, 0.2], [0.83, 0.2], [0.8, 0.3], [0.8, 0.62], [0.72, 0.7], [0.28, 0.7], [0.2, 0.62], [0.2, 0.3]].map(([u, v]) => [at(u), v]), { hex: '#17161a', finish: 'matte', raise: -0.6, cut: false }),
          shape([[0.23, 0.27], [0.77, 0.27], [0.77, 0.6], [0.71, 0.66], [0.29, 0.66], [0.23, 0.6]].map(([u, v]) => [at(u), v]), { hex: '#bfc1c6', finish: 'mirror', raise: 0.5, cut: false, bevel: 1 }),
          { x0: at(0.35), y0: 0.11, x1: at(0.65), y1: 0.34, corner: 3, finish: 'satin', raise: 1 }, { x0: at(0.38), y0: 0.145, x1: at(0.62), y1: 0.305, corner: 2, hex: '#1a191d', finish: 'mirror', raise: 0.6 },
          ...[[0.05, 0.14], [0.86, 0.95]].map(([u, v]) => ({ x0: at(u), y0: 0.36, x1: at(v), y1: 0.68, corner: 2.5, hex: '#dcdde0', finish: 'satin', raise: -0.6 }))]; })],
      feet: HALVES.flatMap(([a, b]) => [...dots(10, [a + 0.03, 0.17], [b - 0.03, 0.17]), ...bars(20, 6, [a + 0.055, 0.86], [b - 0.055, 0.86]).map((f) => ({ ...f, r: 3, high: 1.2 }))]), screws: [] },
    weight: { name: 'Stainless steel', about: 'A plate in each half, inside a stand on a hinge' }, below: 'Each half has a steel plate, a dark window, and a frame that swings down to tip it outwards by five degrees.',
    story: 'Each half has its own battery. They talk to a little pod with a knob on it and a window to its insides, which charges them and tells you how they are. It took the makers longer than any of their others.',
    says: 'I can type with my arms by my sides, like somebody waiting outside an office.',
  },
};
