// Ten more real keyboards: forty percent ones, some a little under or over, and one that comes in two halves.
// What the rows and the cases mean is explained in realboards.js and casework.js. No DOM in here.

import { bars, dots, four, spots } from './boardparts.js';

const U = 19.05;
/** A hole or a socket under every switch, as you see them on a bare circuit board: [how far down, how far along, widths...] a row, in keys. */
const under = (w, h, [side, back, front], like, ...rows) => {
  const W = w * U + 2 * side, H = h * U + back + front, r = (like.d ?? 4) / 2;
  return rows.flatMap(([y, x, ...wide]) => wide.map((k) => { const at = x + k / 2; x += k; const u = 1 - (at * U + side - (like.dx ?? 0)) / W, v = ((y + 0.5) * U + back + (like.dy ?? 0)) / H; return { x0: u - r / W, y0: v - r / H, x1: u + r / W, y1: v + r / H, form: 'round', finish: 'matte', raise: -0.6, cut: true, ...like }; }));
};
const ones = (n) => Array(n).fill(1);
/** Thin lines cut or printed on the underside, from one point to another, in millimetres from its top left. */
const line = (W, H, hex, [a, b], [c, d]) => ({ x0: 0, y0: 0, x1: 1, y1: 1, corner: 0.3, points: [[a / W, b / H], [c / W, d / H]], hex, finish: 'matte', raise: 0, cut: true });
/** A honeycomb over all of it: three sides of every cell, and its neighbours draw the others. */
const honeycomb = (W, H, wide, hex) => {
  const s = wide / Math.sqrt(3), out = [], inside = ([x, y]) => x > 1 && x < W - 1 && y > 1 && y < H - 1;
  for (let j = 0; j * 1.5 * s < H + 2 * s; j++) for (let i = -1; i * wide < W + wide; i++) {
    const x = i * wide + (j % 2 ? wide / 2 : 0), y = j * 1.5 * s, p = [[x, y - s], [x + wide / 2, y - s / 2], [x + wide / 2, y + s / 2], [x, y + s]];
    for (let q = 0; q < 3; q++) {
      const ends = [p[q], p[q + 1]].map(([a, b]) => [Math.max(1, Math.min(W - 1, a)), b]);
      const [[a, b], [c, d]] = ends, clip = (yy) => [a + ((c - a) * (yy - b)) / (d - b || 1), yy], fit = ends.map((e) => (e[1] < 1 ? clip(1) : e[1] > H - 1 ? clip(H - 1) : e));
      if (ends.some(inside) && Math.hypot(fit[0][0] - fit[1][0], fit[0][1] - fit[1][1]) > 1) out.push(line(W, H, hex, ...fit));
    }
  }
  return out;
};

// The two halves of a Corne: where the gap between them is, in shares of the whole.
const CORNE = { w: 14.9, h: 4.75, rim: [6, 6, 6] }, WIDE = CORNE.w * U + 12, GAP = [(7.3 * U + 6) / WIDE, (7.6 * U + 6) / WIDE];
const QAZ = [[0, 0, ...ones(9), 1.25], [1, 0, 1.25, ...ones(9)], [2, 0, 1.75, ...ones(7), 1.5], [3, 0, 1, 1, 1, 2.25, 2, 1, 1, 1]];
const COLUMNS = [0.25, 0.25, 0, 0, 0, 0.25];

export const BOARDS = {
  jj40: {
    size: '40', name: 'JJ40', by: 'KPrepublic', year: null, price: 62, priceAbout: 'for the circuit board and the case',
    kind: '40%, in a grid', note: '48 keys, and every one is the same size', rows: ['Tab Q W E R T Y U I O P Backspace', "Esc A S D F G H J K L : '", 'Shift Z X C V B N M , . / Enter', 'Fn Control Alt Code !Lower _ _ !Raise ← ↓ ↑ →'],
    made: 'Aluminium', kg: null, mount: 'Tray mount, on five posts', plate: null, angle: null,
    colours: [['Silver', '#c6c8cc'], ['Black', '#232326'], ['Grey', '#6a6c72']],
    works: { angle: 0, rim: [3.7, 4.4, 4.4], lid: -1.5, front: 13, corner: 3, edge: 0.7, sides: [[0, 0.7], [0.7, 0]], port: 0.17,
      feet: [...dots(13, [0.075, 0.18], [0.925, 0.18]).map((f) => ({ ...f, high: 12 })), ...dots(8, [0.05, 0.9], [0.95, 0.9])], screws: [] },
    weight: null, below: 'A flat metal tray. It leans on two little metal cones at the back, with rubber on the ends.',
    story: 'You bought it in pieces: the circuit board, then the case, then the feet. The steel cases were sold as fitting a Planck as well, so the two of them can share a wardrobe.',
    says: 'The feet are little cones. I told my niece it was ice cream. She checked.',
  },
  'candybar-premium': {
    size: '40', name: 'Candybar Premium', by: 'The Key Company', year: 2019, price: 209, priceAbout: 'for the bare kit in its third round',
    kind: '40% and a number pad', note: 'All the numbers are in a block at one end', rows: ['Esc Q W E R T Y U I O P Del Backspace 7 8 9 *', 'Tab:1.25 A S D F G H J K L : Enter:1.75 4 5 6 -', 'Shift:1.75 Z X C V B N M , . Shift:1.25 ↑ 1 2 3 +', 'Control:1.25 Code:1.25 Alt:1.25 _:1.75 !_ _:2.25 Menu:1.25 !Fn ← ↓ → 0 . Enter'],
    made: 'Aluminium', kg: 1.64, kgAbout: 'built, with switches and caps', mount: 'Tray mount', plate: 'aluminium plate', angle: null,
    colours: [['Cotton Candy', '#3fc9b6'], ['Black', '#242427'], ['Zero', '#e9e9e6'], ['Caramel', '#cdba96'], ['Laffy Taffy', '#46386f']],
    works: { angle: 6, rim: [8, 9, 11], lid: 3, front: 21, corner: 6, edge: 2, sides: [[0, 1.2], [1.2, 0]], port: 0.12, feet: bars(46, 8, ...four(0.12, 0.13)), screws: [] },
    weight: null, below: 'Plain metal from end to end, and four long rubber pads cut specially to fit it.',
    story: 'It has a number pad and no number row. The circuit board came in two kinds, with the pad on the left or on the right, and the same case took either. The colours are named after sweets.',
    says: 'Please do not bite it. I would not mention it if it had not come up.',
  },
  daisy: {
    size: '40', name: 'Daisy', by: 'KPrepublic', year: null, price: 93, priceAbout: 'for the circuit board and the case',
    kind: '40%, corners left out', note: 'Two space bars, and nothing in the bottom corners', rows: ['Esc Q W E R T Y U I O P \\', 'Tab:1.25 A S D F G H J K L Enter:1.75', 'Shift:1.75 Z X C V B N M , . /:1.25', '|1.25 !Code Alt:1.25 _:2.25 Backspace:2.75 Lower:1.25 !Raise |1.25'],
    made: 'Aluminium', kg: 0.69, kgAbout: 'for the case alone', mount: 'Gasket mount', plate: null, angle: 6,
    colours: [['Grey', '#66686e'], ['Black', '#222225'], ['Silver', '#c9cbcf'], ['White', '#ececea']],
    works: { rim: [8.2, 9.4, 9.4], lid: 3, front: 20, corner: 4, edge: 1, sides: [[0, 1], [1, 0]], port: 0.5, weight: four(0.105, 0.19).map(([x, y]) => ({ x0: x - 0.024, y0: y - 0.06, x1: x + 0.024, y1: y + 0.06, corner: 3, finish: 'matte', raise: -0.8 })), feet: dots(9, ...four(0.105, 0.19)), screws: spots(...four(0.028, 0.07), [0.5, 0.07], [0.5, 0.93]) },
    weight: null, below: 'A flat metal plate, six screws and four rubber feet. There is no daisy on it. People do look.',
    story: 'It has two space bars. In the layout that its free software starts with, the right one is Backspace, so one thumb can take back whatever the other has just said.',
    says: 'They love me, they love me not. It has forty keys, so I know how it ends.',
  },
  qaz: {
    size: '40', name: 'QAZ', by: 'tominabox1, whydobearsxplod', year: 2020, price: 40, priceAbout: 'for the circuit board alone',
    kind: '35%', note: 'No Tab, no Esc and no Shift', rows: ['Q W E R T Y U I O P:1.25', 'A:1.25 S D F G H J K L Enter', 'Z:1.75 X C V B N M , .:1.5', '*Control !Alt Code Backspace:2.25 _:2 Alt !Code Control'],
    made: 'Two circuit boards, no case', kg: null, mount: 'Switches hold it together', plate: 'FR4 plate', angle: null,
    colours: [['Black', '#242428']],
    works: { angle: 0, rim: [0.6, 0.6, 0.6], lid: -1.5, front: 7, corner: 1.5, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 2.2], [5.2, 2.2], [5.2, 0]], port: 0.12,
      weight: [...[{ hex: '#0b0b0d' }, { d: 2.6, dx: -3.8, dy: -2.5, hex: '#b7b4ab' }, { d: 2.6, dx: 2.5, dy: -5, hex: '#b7b4ab' }].flatMap((like) => under(10.25, 4, [0.6, 0.6, 0.6], like, ...QAZ)), { x0: 0.445, y0: 0.44, x1: 0.482, y1: 0.535, corner: 0.4, hex: '#0f0f11', finish: 'satin', raise: 0.6, cut: true }],
      feet: dots(7, ...four(0.03, 0.06)), screws: [] },
    weight: null, below: 'The bare back of the circuit board: one little chip, and a hole and two sockets for each key.',
    story: 'Its name is its left-hand edge: Q, A, Z. The keys that are usually to the left of those are gone. A, Z and P were made wider instead, to keep the sides straight.',
    says: 'It has no Shift key. I am still allowed to shout. I just have to plan it.',
  },
  'ut47-2': {
    size: '40', name: 'UT47.2', by: 'ai03, for KeyHive', year: 2019, price: 38, priceAbout: 'for the whole kit, without switches',
    kind: '40%', note: 'All the keys of a Planck, but stepped', rows: ['Esc Q W E R T Y U I O P Backspace:1.5', "Tab:1.25 A S D F G H J K L : ':1.25", 'Shift:1.5 Z X C V B N M , . / Enter', 'Control !Alt Code Menu Lower:1.25 _:2 Raise:1.25 !← ↓ ↑ →'],
    made: 'Circuit board, in layers', kg: null, mount: 'Plate on metal posts', plate: 'FR4 plate', angle: null,
    colours: [['Purple', '#54378a'], ['Matte Black', '#242427']],
    works: { angle: 0, rim: [2.4, 2.4, 2.4], lid: -1.5, front: 13.5, corner: 3, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 2], [11.6, 2], [11.6, 0]], port: 0.12, weight: honeycomb(12.5 * U + 4.8, 4 * U + 4.8, 21, '#b9b7c4'), feet: dots(9, ...four(0.07, 0.17)), screws: spots(...four(0.018, 0.045), [0.5, 0.045], [0.5, 0.955]).map((s) => ({ ...s, r: 1.7 })) },
    weight: null, below: 'A flat sheet of circuit board with a honeycomb drawn on it, and small screws. The sides are open.',
    story: 'It has everything a Planck has, but the rows step sideways the way ordinary ones do. The switches pull straight out again. In 2019 the whole kit cost 38 dollars.',
    says: 'It does have 47 keys. I counted them on a train. A man asked if I was all right.',
  },
  minimi40: {
    size: '40', name: 'Minimi40', by: 'keebibi', year: 2025, price: 110,
    kind: '40%', note: 'It has a lid, like a lunch box', rows: ['Esc Q W E R T Y U I O P Backspace', 'Tab:1.25 A S D F G H J K L Enter:1.75', 'Shift:1.75 Z X C V B N M , Shift Fn:1.25', 'Control:1.25 !Code Alt:1.25 _:2.25 _:2.75 Alt:1.25 !Menu Control:1.25'],
    made: 'Plastic', kg: null, mount: 'Two leaf springs and a tray', plate: 'polycarbonate plate', angle: 0,
    colours: [['Sage', '#6f9079'], ['Black', '#29292c'], ['White', '#e9e8e3'], ['Lavender', '#b3a6cf'], ['Pink', '#e3b1ba']],
    works: { rim: [9, 9, 9], lid: 3, front: 25, corner: 7, edge: 2, sides: [[0, 2], [2, 0]], seam: -11, port: 0.12,
      weight: [{ x0: 0.31, y0: 0.24, x1: 0.69, y1: 0.76, corner: 3, finish: 'matte', raise: 0.2 }], feet: dots(9, ...four(0.06, 0.14)), screws: [] },
    weight: null, below: 'A cover in the middle for the battery, and four small rubber feet. It sits quite flat.',
    story: 'The lid goes on for travelling and is held by a strap. On a desk it turns into a wrist rest. The comma has a key of its own. The full stop does not, and lives on another layer.',
    says: 'I took the wrong box to work once. I typed on a sandwich until eleven.',
  },
  'epomaker-th40': {
    size: '40', name: 'TH40', by: 'Epomaker', year: 2024, price: 56,
    kind: '40%', note: '44 keys, with Fn between two space bars', rows: ['*Tab:1.5 Q W E R T Y U I O P Backspace:1.5', 'Caps_Lock:1.75 A S D F G H J K L Enter:2.25', 'Shift:1.25 / Z X C V B N M , . Shift:1.75', 'Control:1.25 Code Alt:1.25 _:2.25 !Fn _:2.75 Alt:1.25 !Menu Control:1.25'],
    made: 'Plastic', kg: 0.45, mount: 'Gasket mount', plate: 'polycarbonate plate', angle: null,
    colours: [['Black Gold', '#27272a'], ['Purple', '#b7b5c9']],
    works: { angle: 4, rim: [5.2, 10, 10.8], lid: 2.5, front: 17, corner: 4, edge: 1.4, sides: [[0, 1.4], [1.4, 0]], port: 0.2,
      extras: [0, 1, 2].map((i) => ({ kind: 'badge', x: 12.05 + i * 0.3, y: -0.3, w: 0.09, h: 0.09, over: true, inset: 0, high: 2.6, hex: '#8c8c94', finish: 'matte' })),
      weight: [...[0.045, 0.855].flatMap((x) => [{ x0: x, y0: 0.05, x1: x + 0.1, y1: 0.32, corner: 1.5, hex: '#17171a', finish: 'matte', raise: -1.4 }, { x0: x + 0.016, y0: 0.075, x1: x + 0.084, y1: 0.24, corner: 1, hex: '#34343a', finish: 'matte', raise: 0.4 }]),
        { x0: 0.42, y0: 0.37, x1: 0.58, y1: 0.61, corner: 0.5, hex: '#aeb0b4', finish: 'satin', raise: 0.1, cut: true, marks: [...[[0, 0.3], [0.7, 1]].map(([from, to]) => ({ art: 'waves', gap: 1.8, thick: 0.7, long: 4, from, to, ink: '#2a2a2e', deep: 0, shade: 0 })), { text: 'TH40', size: 1, ink: '#1c1c20', deep: 0, shade: 0 }] }],
      feet: [...bars(4, 26, [0.022, 0.19], [0.978, 0.19]), ...bars(34, 4, [0.105, 0.945], [0.895, 0.945])], screws: [] },
    weight: null, below: 'Two feet that flip out, strips of rubber at the corners, and a small striped metal badge.',
    story: 'To save room they moved the question mark. It is on the left, between Shift and Z. Either thumb can reach Fn, and there is a strap that screws on to the side for carrying it about.',
    says: 'It has a wrist strap, like a camera. Nobody has said cheese to me yet.',
  },
  km40: {
    size: '40', name: 'KM40 V2', by: 'MMD', year: 2026, price: 80, priceAbout: 'ready built',
    kind: '40%', note: '44 keys in a solid block of metal', rows: ['*Esc:1.5 Q W E R T Y U I O P Backspace:1.5', 'Caps_Lock:1.75 A S D F G H J K L Enter:2.25', 'Shift:1.25 / Z X C V B N M , . Shift:1.75', 'Control:1.25 !Code Alt:1.25 _:2.5 !Fn _:2.5 Alt:1.25 Menu Control:1.25'],
    made: 'Aluminium', kg: 0.62, mount: 'Rubber ring', plate: null, angle: 5,
    colours: [['Green', '#3c6844', '#dcdde0'], ['Black', '#232325', '#dcdde0'], ['Silver', '#c5c7cb', '#dcdde0'], ['China Red', '#a81f28', '#dcdde0'], ['White', '#e9e9e7', '#dcdde0'], ['Pink', '#e2b4b4', '#dcdde0']],
    works: { angle: 5.4, rim: [3.7, 4.4, 4.4], lid: 2, front: 20, corner: 3, edge: 0.8, sides: [[0, 4.5], [4, 4], [4.4, 0.6], [5, 0]], port: 0.12, plates: [[0.2, 0.225], [0.26, 0.285]].map(([x0, x1]) => ({ on: 'back', x0, x1, z0: 0.4, z1: 0.56, hex: '#101012', finish: 'matte' })),
      weight: [{ x0: 0.445, y0: 0.44, x1: 0.555, y1: 0.56, corner: 0.6, finish: 'satin', raise: 0.2, marks: [{ text: 'KM40', size: 0.5, ink: '#4a4b50', deep: 0, shade: 0 }] }], feet: bars(28, 4, ...four(0.12, 0.12)), screws: [] },
    weight: null, below: 'A smaller step of metal under the case, four thin feet and a little silver badge.',
    story: 'The file that came with it, for changing what the keys do, had both space bars down as the same key. Somebody who owned one put it right and gave the new file away.',
    says: 'Both my thumbs work now. I owe a stranger on the internet a drink.',
  },
  corne: {
    size: '40', name: 'Corne', by: 'foostan', year: 2018, price: 360, priceAbout: 'for the Corne Max kit of 2024',
    kind: '40%, in two halves', note: 'Two halves of 21 keys, here side by side', gaps: { 3: 0.5 },
    rows: ['vTab vQ W E R vT |2.9 vY U I O vP vBackspace', "vControl vA S D F vG |2.9 vH J K L v: v'", 'vShift vZ X C V vB |2.9 vN M , . v/ vEsc', '|4 !vCode vLower _ |0.9 Enter vRaise !vAlt'],
    made: 'Aluminium', kg: null, mount: 'Circuit board on metal posts', plate: null, angle: 0,
    colours: [['Black', '#212124'], ['Dark Grey', '#54565b'], ['E-White', '#e4e1d8']],
    works: { rim: CORNE.rim, lid: 3, front: 17, corner: 6, edge: 1.6, sides: [[0, 0.6], [0.6, 0]], port: 0.4,
      extras: [...[6.06, 7.96].map((x) => ({ kind: 'badge', x, y: 0.02, w: 0.88, h: 3.3, inset: 0.2, high: 3.2, hex: '#17181c', finish: 'satin' })), ...[6.27, 8.17].map((x) => ({ kind: 'screen', x, y: 0.75, w: 0.46, h: 1.25, over: true, inset: 0, high: 3.4, hex: '#7f9fd0' })), { kind: 'badge', x: 7.3, y: -6 / U, w: 0.3, h: CORNE.h + 12 / U, over: true, inset: 0, high: 3.1, hex: '#0a0a0c', finish: 'matte' }],
      plates: ['front', 'back'].map((on) => ({ on, x0: GAP[0], x1: GAP[1], z0: 0, z1: 1, hex: '#0a0a0c', finish: 'matte' })),
      weight: [...[[0.018, GAP[0] - 0.014], [GAP[1] + 0.014, 0.982]].map(([x0, x1]) => ({ x0, y0: 0.05, x1, y1: 0.95, corner: 4, hex: '#30363c', finish: 'satin', raise: 0.1 })),
        ...under(CORNE.w, CORNE.h, CORNE.rim, { hex: '#aeb4b8', d: 5 }, ...[0, 1, 2].flatMap((r) => [0, 8.9].flatMap((x) => COLUMNS.map((_, i) => [r + COLUMNS[x ? 5 - i : i], x + i, 1]))), [3.75, 4, 1, 1], [3.5, 6, 1], [3.5, 7.9, 1], [3.75, 8.9, 1, 1]),
        { x0: GAP[0], y0: -0.05, x1: GAP[1], y1: 1.05, corner: 0.2, hex: '#0a0a0c', finish: 'matte', raise: 0, cut: true }],
      feet: dots(8, ...four(0.035, 0.09), [GAP[0] - 0.03, 0.09], [GAP[1] + 0.03, 0.09], [GAP[0] - 0.03, 0.91], [GAP[1] + 0.03, 0.91]), screws: [] },
    weight: null, below: 'Two clear plates, one for each half. You can see the circuit boards through them.',
    story: 'It comes in two halves with a cable between them, one for each hand. The columns step up and down to suit your fingers. The plans are free, so there are a great many kinds of Corne.',
    says: 'They are only this close for company. At home they each have an end of the desk.',
  },
  preonic: {
    size: '60', name: 'Preonic', by: 'Jack Humbert of OLKB', year: 2015, price: 140, priceAbout: 'for the third version, as a kit',
    kind: '50%, in a grid', note: 'A Planck with a row of numbers', rows: ['` 1 2 3 4 5 6 7 8 9 0 Backspace', 'Tab Q W E R T Y U I O P Del', "Esc A S D F G H J K L : '", 'Shift Z X C V B N M , . / Enter', 'Fn Control Alt Code Lower _:2 Raise ← ↓ ↑ →'],
    made: 'Aluminium', kg: null, mount: null, plate: 'steel plate', angle: null,
    colours: [['Black', '#222225'], ['Purple', '#75678f'], ['Orange', '#d0682a']],
    works: { angle: 0, rim: [3.2, 3.2, 3.2], lid: -1.5, front: 13, corner: 2, edge: 0.8, sides: [[0, 0.8], [0.8, 0]], port: 0.17, feet: dots(8, ...four(0.05, 0.1)), screws: [] },
    weight: null, below: 'Flat metal and four rubber feet, the kind that you stick on yourself.',
    story: 'It was drawn in 2015, the year after the Planck, for people who wanted their numbers back. The shop that sold it for years has closed. Another one has taken it on.',
    says: 'It is a Planck with numbers. I needed them. I have to write down what I spend.',
  },
};
