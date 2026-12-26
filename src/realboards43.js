import { CAPS, SHIFT, TAB, TILDE, bars, spots } from './boardparts.js';

// Old ones from Cherry, Focus and NMB, and a dinosaur.
// What is printed on a label, a paper label, a fold-out foot in its well, a small piece or a hole in the underside, and a flat piece or a line on top.
const print = (m) => ({ ink: '#2f2e33', deep: 0, shade: 0, ...m }), paper = (x0, y0, x1, y1, marks, hex = '#efece2') => ({ x0, y0, x1, y1, corner: 0.8, hex, finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: marks.map(print) });
const foot = (x0, x1, y0, y1, long) => [{ x0, y0, x1, y1, corner: 0.6, finish: 'matte', raise: -1.2, bevel: 0.4 }, { x0: x0 + 0.004, y0: y0 + 0.02, x1: x1 - 0.004, y1: y0 + long, corner: 0.6, finish: 'matte', raise: 0.5, bevel: 0.6 }];
const bit = (x, y, w, h, hex, raise = 0.6, more) => ({ x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2, corner: 0.6, hex, finish: 'matte', raise, bevel: 0.4, ...more });
const small = (r, ...at) => spots(...at).map((s) => ({ ...s, r }));
const HOLE = '#232227', LED = '#4d5a44', flat = { over: true, finish: 'matte' }, line = (x, y, w, h, hex, high, more) => ({ ...flat, kind: 'badge', x, y, w, h, hex, inset: 0, high, ...more });
const lamps = (x, y, step, high, hex = LED) => [0, 1, 2].map((i) => line(x + i * step, y, 0.26, 0.15, hex, high));
// A block that stands on the desk beside the case and is no part of the keys, as the head of the dinosaur does.
const lump = (x, y, w, h, hex, high) => ({ kind: 'badge', x, y, w, h, hex, finish: 'matte', high, inset: 0 });

// The full-size ones that copied IBM, with their number pads.
const FUNCTIONS = 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.5 Print Lock Pause', PAD = [' |0.5 Num / * -', ' |0.5 7 8 9 +', ' |4 4 5 6 _', ' |1.5 1 2 3 Enter', ' |0.5 0:2 . _'];
const full = (rows) => [FUNCTIONS, ...rows.map((row, i) => row + PAD[i])], OLD = 'Ctrl:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Ctrl:1.5';
// An Enter so big that it needs part of the row above. The upper part is drawn as a blank key.
const BIG_TAB = 'Tab:1.5 Q W E R T Y U I O P [ ] _:1.5', SMALL_BACK = '` 1 2 3 4 5 6 7 8 9 0 - = \\ Backspace';
const NMB = full([`${SMALL_BACK} |0.5 Ins Home PgUp`, `${BIG_TAB} |0.5 Del End PgDn`, CAPS, `${SHIFT} Shift:2.75 |1.5 ↑`, `${OLD} |0.5 ← ↓ →`]);
// The flat NMB case is the same for both of them. Only its badge and what is stuck underneath differ.
const nmb = (badge, stickers) => ({
  rim: [23, 40, 25], lid: 3, front: 15, corner: 5, edge: 2.5, sides: [[0, 6], [7, 1.5], [7, 0]], seam: 7,
  extras: [line(-0.3, -0.34, 23.6, 0.09, '#aaa595', 3.2), line(-0.3, 6.92, 23.6, 0.09, '#aaa595', 3.2), line(-0.34, -0.3, 0.09, 7.3, '#aaa595', 3.2), line(23.25, -0.3, 0.09, 7.3, '#aaa595', 3.2), ...badge],
  weight: [...foot(0.07, 0.115, 0.05, 0.25, 0.16), ...foot(0.885, 0.93, 0.05, 0.25, 0.16), ...[[0.32, 0.13], [0.68, 0.13], [0.345, 0.28], [0.655, 0.28]].map(([x, y]) => bit(x, y, 0.012, 0.02, HOLE, -0.9)),
    { x0: 0.295, y0: 0.35, x1: 0.705, y1: 0.71, corner: 0.6, finish: 'matte', raise: -0.4, bevel: 0.4 }, ...stickers],
  feet: bars(17, 7, [0.19, 0.125], [0.81, 0.125], [0.08, 0.935], [0.92, 0.935]), screws: small(1.9, [0.06, 0.025], [0.35, 0.025], [0.65, 0.025], [0.94, 0.025], [0.025, 0.925], [0.5, 0.94], [0.975, 0.925]),
});
// Its colours: the skin, the belly in the light, the red round the keys, and the cable.
const GREEN = '#17693d', LIGHT_GREEN = '#1f7d4a', RED = '#cf3a32';

export const BOARDS = {
  'cherry-g80-1800': {
    size: 'tkl', name: 'Cherry G80-1800', by: 'Cherry', year: 1989, price: 110, priceAbout: 'new, at full price',
    kind: '1800', note: 'The page keys sit on top of the number pad',
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |1.75 Ins Home PgUp Print', '|15.5 Del End PgDn Lock', `${TILDE} |0.5 Num / * Pause`, `${TAB} |0.5 7 8 9 -`, `${CAPS} |0.5 4 5 6 +`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 1 2 3 Enter`, 'Ctrl:1.5 Alt:1.5 _:7 Alt:1.5 Ctrl:1.5 |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Plastic', kg: 0.92, mount: 'Clipped into its plate', plate: 'metal plate', angle: 5,
    colours: [['Light Grey', '#d3d0c6'], ['Black', '#2a2a2d']],
    works: { rim: [16.8, 22, 20], lid: 2.4, front: 14, corner: 5, edge: 2.4, sides: [[0, 6, 3, 5], [7, 1.2], [7, 0]], seam: 7, port: 0.8,
      extras: [line(14.05, 0.05, 1.15, 0.9, '#bdbbb2', 2.7), ...lamps(14.13, 0.62, 0.36, 2.9)],
      weight: [...foot(0.045, 0.09, 0.05, 0.27, 0.17), ...foot(0.91, 0.955, 0.05, 0.27, 0.17), ...[[0.32, 0.03], [0.68, 0.03], [0.28, 0.1], [0.72, 0.1], [0.42, 0.25], [0.6, 0.29]].map(([x, y]) => bit(x, y, 0.024, 0.026, HOLE, -0.9)), ...[[0.27, 0.27], [0.885, 0.33], [0.24, 0.36]].map(([x, y]) => bit(x, y, 0.012, 0.027, HOLE, -0.9, { form: 'round' })),
        paper(0.35, 0.36, 0.65, 0.68, [{ text: 'CHERRY', x: 0.8, y: 0.15, size: 0.5 }, { text: 'MX 1800', x: 0.18, y: 0.15, size: 0.5 }, { art: 'field', from: 0.26, to: 0.3 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.4, to: 0.92, ink: '#85838a' }])],
      feet: bars(16, 5, [0.14, 0.055], [0.86, 0.055], [0.13, 0.93], [0.87, 0.93]), screws: [] },
    weight: null, below: 'Black pads, a big printed label and two fold-out feet. The halves clip together, so there is not one screw.',
    story: 'The arrows are pushed in where there was room, and the page keys moved upstairs. 1800 was only its number in a list. Now it is what people call any keyboard laid out like this.',
    says: 'There are not eighteen hundred keys on it. I let my cousin go on believing so.',
  },
  'cherry-ergoplus': {
    size: 'tkl', name: 'Cherry ErgoPlus', by: 'Cherry', year: 1994, price: 185, priceAbout: 'new, or about 300 marks in 1994',
    kind: 'Split, no number pad', note: 'G80-5000. It opens at the front. Shown closed', gaps: { 1: 1 },
    rows: ['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |1 Print Lock Pause', `F13 |0.5 ${TILDE} |0.5 Ins PgUp`, `F14 |0.5 ${TAB} |0.5 Del PgDn`, `F15 |0.5 ${CAPS} |0.5 Home End`, `F16 |0.5 ${SHIFT} Shift:1.75 |1.5 ↑`, 'F17 |0.5 Ctrl:1.5 |0.5 Alt:1.5 _:3.5 _:3.5 Alt:1.5 |0.5 Ctrl:1.5 |0.5 ← ↓ →'],
    made: 'Plastic, in Germany', kg: 1.2, mount: 'Switches straight on the board', plate: 'no plate at all', angle: 4.5,
    colours: [['Light Grey', '#d6d4cb']],
    works: { rim: [9.5, 19, 92], lid: 2.4, front: 13, corner: 14, edge: 3.5, sides: [[0, 9, 2, 4], [6, 2, 0.6, 1], [6, 0]], seam: 6, port: 0.62,
      extras: [line(8.46, -0.98, 0.09, 0.96, '#6b6962', 2.5), line(8.46, 1.02, 0.09, 0.96, '#6b6962', 2.5), line(8.46, 7.02, 0.09, 1.9, '#6b6962', 2.5), line(-0.45, 7.68, 19.9, 0.09, '#8b8980', 2.5), ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => line(8.5 - 0.1 - i * 0.13, 8.9 + i * 0.36, 0.2 + i * 0.26, 0.37, '#1d1b20', 2.5)),
        ...[0, 1, 2].map((i) => line(16.05 + i, 1.32, 0.9, 0.36, '#e6e4dc', 2.6)), ...lamps(16.12, 1.42, 1, 2.8)],
      weight: [{ x0: 0.02, y0: 0.655, x1: 0.98, y1: 0.67, corner: 0.3, hex: '#8b8980', finish: 'matte', raise: -1, bevel: 0.4 }, bit(0.5, 0.325, 0.012, 0.64, HOLE, -1.2), { x0: 0, y0: 0, x1: 1, y1: 1, points: [[0.494, 0.67], [0.506, 0.67], [0.512, 0.76], [0.565, 0.99], [0.435, 0.99], [0.488, 0.76]], corner: 0.3, hex: '#1d1b20', finish: 'matte', raise: -1.4, bevel: 0.4 },
        { x0: 0, y0: 0, x1: 1, y1: 1, points: [[0.25, 0.36], [0.35, 0.18], [0.58, 0.28], [0.58, 0.47], [0.46, 0.52], [0.33, 0.44]], corner: 0.5, hex: '#e9e7df', finish: 'matte', raise: -0.5, bevel: 0.4, marks: [{ art: 'rays', x: 0.62, y: 0.1, count: 70, gap: 14, thick: 0.8, deep: 0.3 }] },
        ...foot(0.425, 0.48, 0.02, 0.2, 0.11), ...foot(0.555, 0.61, 0.02, 0.2, 0.11), ...foot(0.07, 0.105, 0.05, 0.14, 0.07), ...foot(0.895, 0.93, 0.05, 0.14, 0.07), ...foot(0.36, 0.425, 0.71, 0.87, 0.1), ...foot(0.605, 0.67, 0.71, 0.87, 0.1),
        paper(0.07, 0.19, 0.185, 0.59, [{ text: 'CHERRY', x: 0.2, y: 0.24, size: 0.5, turn: true }, { art: 'bars', gap: 4, thick: 0.7, ink: '#85838a', from: 0.52, to: 0.94 }]), paper(0.15, 0.71, 0.315, 0.87, [{ text: 'WARNING', y: 0.2, size: 0.5 }, { art: 'lines', gap: 3.6, thick: 0.7, from: 0.42, to: 0.92, ink: '#85838a' }])],
      feet: [...bars(12, 5, [0.055, 0.63], [0.945, 0.63], [0.12, 0.93], [0.88, 0.93]), ...bars(5, 12, [0.03, 0.1], [0.97, 0.1])], screws: [] },
    weight: null, below: 'Six fold-out feet, two labels, and a slotted fan of plastic that holds the halves at every fifth degree.',
    story: 'The first Cherry keyboard with brown switches. A spring joins the halves at the back, and the two space bars stretch to cover the gap. Hardly anyone bought it. In Korea it is known as the Squid.',
    says: 'They call it the Squid. It has six feet. I think somebody stopped counting early.',
  },
  'cherry-touchboard': {
    size: 'tkl', name: 'Cherry TouchBoard', by: 'Cherry', year: null, price: 175, priceAbout: 'new, at full price',
    kind: 'Full, with a trackpad', note: 'G80-11900. Two rows of F keys, close together',
    rows: ['Esc |1 F1 F2 F3 F4 F5 F6 |0.5 Ins Home PgUp Print |0.25 Pause |2.25 vNum v/ v* v-', '|2 F7 F8 F9 F10 F11 F12 |0.5 Del End PgDn Lock |3.5 v7 v8 v9 v+', '|16 v4 v5 v6 v_', `${TILDE} |1 v1 v2 v3 vEnter`, `${TAB} |1 v0:2 v. v_`, CAPS, `${SHIFT} Shift:2 |0.25 v↑`, 'Ctrl Code Alt _:6 Alt Code Menu Ctrl |0.5 v← v↓ v→'],
    made: 'Plastic', kg: 1.1, mount: null, plate: null, angle: 4.5,
    colours: [['Light Grey', '#d0cfc9'], ['Black', '#28282b']],
    works: { rim: [17, 14, 22], lid: 2.4, front: 14, corner: 6, edge: 2.6, sides: [[0, 8, 5, 8], [7, 1.2], [7, 0]], seam: 7, port: 0.72,
      extras: [line(0, 1.35, 2.1, 0.55, 'shell', 2.5, { text: 'CHERRY' }), ...lamps(14.1, 0.55, 0.42, 2.7), line(16.42, 5.42, 3.6, 2.04, '#a9a8a2', 2.6), line(16.56, 5.56, 3.32, 1.76, '#2c2d30', 2.8), line(17.2, 7.62, 1.02, 0.36, '#b7b6b0', 3), line(18.26, 7.62, 1.02, 0.36, '#b7b6b0', 3)],
      weight: [...foot(0.09, 0.13, 0.02, 0.24, 0.15), ...foot(0.87, 0.91, 0.02, 0.24, 0.15), ...[[0.29, 0.25], [0.29, 0.34], [0.2, 0.6], [0.76, 0.26], [0.95, 0.36]].map(([x, y]) => bit(x, y, 0.018, 0.039, HOLE, -1, { form: 'round' })),
        paper(0.37, 0.31, 0.645, 0.6, [{ text: 'CHERRY', x: 0.8, y: 0.17, size: 0.5 }, { text: 'MX 11900', x: 0.2, y: 0.17, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.38, to: 0.72, ink: '#85838a' }, { art: 'bars', gap: 2.4, thick: 1.1, from: 0.8, to: 0.94 }])],
      feet: bars(19, 5, [0.16, 0.9], [0.84, 0.9]), screws: small(2, [0.045, 0.93], [0.37, 0.93], [0.63, 0.93], [0.955, 0.93]) },
    weight: null, below: 'Two fold-out feet, two thin pads and one white label. Four screws along the front hold it shut.',
    story: 'Two rows of function keys, a number pad, and a trackpad in the corner that was left over. The keys beside the space bar are all one wide. One version was made for Heathrow airport.',
    says: 'I told my mouse it was only for a week. It is still in the drawer.',
  },
  'cherry-g80-2100': {
    size: 'tkl', name: 'Cherry G80-2100', by: 'Cherry', year: 1990, price: 338, priceAbout: 'in a price list from 2010',
    kind: 'Terminal style', note: 'Esc is on the number pad. F1 is by your elbow', gaps: { 2: 1.75 },
    rows: ['|4 F11 F12 _ _ _ _ _ _ _ _ _ _', '|4 _ _ _ _ _ _ _ _ _ _ _ _', `F1 F2 |0.5 ${SMALL_BACK} |0.5 Print Lock Pause |0.5 Esc Num / *`, `F3 F4 |0.5 ${BIG_TAB} |0.5 Ins Home PgUp |0.5 7 8 9 -`, `F5 F6 |0.5 ${CAPS} |0.5 Del End PgDn |0.5 4 5 6 +`, `F7 F8 |0.5 ${SHIFT} Shift:2.75 |0.5 _ ↑ _ |0.5 1 2 3 Enter`, `F9 F10 |0.5 ${OLD} |0.5 ← ↓ → |0.5 0:2 . _`],
    made: 'Plastic', kg: null, mount: 'Mostly straight on the board', plate: 'plate under the top keys only', angle: 7,
    colours: [['Light Grey', '#d8d5ca']],
    works: { rim: [16.1, 28.5, 19.8], lid: 2.6, front: 18, corner: 6, edge: 2.4, sides: [[0, 9, 6, 9], [9, 4, 3, 4], [9, 0]], seam: 9, port: 0.12,
      extras: [line(2.3, -1.42, 15.5, 1.36, 'shell', 6), line(2.3, 2.06, 15.5, 0.34, 'shell', 6), line(2.3, -0.06, 1.64, 2.12, 'shell', 6), line(16.06, -0.06, 1.74, 2.12, 'shell', 6), line(-0.78, 2.36, 3.05, 0.08, '#aeab9f', 2.8), line(17.85, 2.36, 8.4, 0.08, '#aeab9f', 2.8)],
      weight: [...foot(0.133, 0.17, 0.06, 0.32, 0.17), ...foot(0.83, 0.867, 0.06, 0.32, 0.17), ...[[0.16, 0.42], [0.388, 0.42], [0.612, 0.42], [0.84, 0.42]].map(([x, y]) => bit(x, y, 0.028, 0.025, HOLE, -1)), ...[[0.05, 0.38], [0.95, 0.38]].map(([x, y]) => bit(x, y, 0.011, 0.075, HOLE, -1)), ...[[0.29, 0.025], [0.5, 0.02], [0.71, 0.025]].map(([x, y]) => bit(x, y, 0.03, 0.022, HOLE, -0.8)),
        paper(0.14, 0.455, 0.18, 0.54, [{ art: 'lines', gap: 4, thick: 0.8, from: 0.1, to: 0.9 }]), bit(0.194, 0.49, 0.016, 0.05, HOLE, -0.8), bit(0.1905, 0.49, 0.005, 0.032, '#b8323a', 0.2), bit(0.1975, 0.49, 0.005, 0.032, '#b8323a', 0.2),
        paper(0.395, 0.45, 0.605, 0.71, [{ text: 'CHERRY', x: 0.82, y: 0.15, size: 0.5 }, { text: 'G80-2100', x: 0.2, y: 0.15, size: 0.5 }, { art: 'field', from: 0.27, to: 0.31 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.42, to: 0.92, ink: '#85838a' }])],
      feet: bars(17, 5, [0.08, 0.085], [0.915, 0.085], [0.19, 0.9], [0.81, 0.9]), screws: [] },
    weight: null, below: 'A label, two fold-out feet, and a pair of tiny red switches that let you teach it things.',
    story: 'Ten layers of macros live inside, kept alive by a battery. The clear caps along the top lift off, so you can write your own labels. Print Screen has an extra heavy switch, so that nobody prints by accident.',
    says: 'It is half a metre wide. I had to choose between this and a second monitor.',
  },
  'cherry-g84-4100': {
    size: '75', name: 'Cherry G84-4100', by: 'Cherry', year: null, price: 84, priceAbout: 'new, in a shop',
    kind: 'Compact, 83 keys', note: 'The 1 is wide, and ` sits beside the space bar',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 Num Print Lock Pause', '1:1.5 2 3 4 5 6 7 8 9 0 - = Backspace:1.5 Home', 'Tab Q W E R T Y U I O P [ ] \\ PgUp', 'Caps_Lock:1.25 A S D F G H J K L : \' Enter:1.75 PgDn', 'Shift:1.75 Z X C V B N M , . / Shift:1.25 ↑ End', 'Ctrl Fn Alt ` _:5 Alt Ins Del ← ↓ →'],
    made: 'Plastic', kg: 0.42, mount: null, plate: null, angle: 4,
    colours: [['Light Grey', '#d2cbb7'], ['Black', '#232326']],
    works: { rim: [7, 12, 9], lid: 2, front: 10.5, corner: 5, edge: 1.6, sides: [[0, 2.5, 2, 2.5], [5, 0.8], [5, 0]], seam: 5, port: 0.9,
      extras: [line(11.55, -0.47, 2.05, 0.33, '#b9b8b3', 2.3), ...lamps(11.66, -0.38, 0.66, 2.5)],
      weight: [...foot(0.1, 0.165, 0.03, 0.2, 0.1), ...foot(0.835, 0.9, 0.03, 0.2, 0.1), ...[[0.06, 0.035], [0.32, 0.035], [0.68, 0.035], [0.94, 0.035]].map(([x, y]) => bit(x, y, 0.022, 0.05, HOLE, -1)),
        paper(0.305, 0.36, 0.695, 0.75, [{ text: 'CHERRY', x: 0.8, y: 0.14, size: 0.5 }, { text: 'ML 4100', x: 0.18, y: 0.14, size: 0.5 }, { art: 'field', from: 0.25, to: 0.28 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.4, to: 0.92, ink: '#85838a' }])],
      feet: bars(18, 4.5, [0.215, 0.05], [0.785, 0.05], [0.115, 0.945], [0.885, 0.945]), screws: small(2, [0.045, 0.955], [0.32, 0.955], [0.68, 0.955], [0.955, 0.955]) },
    weight: null, below: 'Two fold-out feet, four black pads, four screws and a label that takes up a third of the width.',
    takes: ['cherry-ml'],
    story: 'It is 23 millimetres thick and weighs less than a tin of soup. The switches are Cherry\'s own low ones, which hardly anybody else used. Shops still sell it, for counters with no room to spare.',
    says: 'For F11 you hold Fn and press F1. I have found that I never needed F11 that badly.',
  },
  'focus-fk-2001': {
    size: 'tkl', name: 'Focus FK-2001', by: 'Focus Electronic', year: 1988, price: 75, priceAbout: 'for a used one', takes: ['alps-skcm-blue', 'alps-skcm-white'],
    kind: 'Full size', note: 'A big Enter, and hinges for a smoked plastic lid', gaps: { 1: 0.75 },
    rows: full([`${TILDE} |0.5 Ins Home PgUp`, `${BIG_TAB} |0.5 Del End PgDn`, CAPS, `${SHIFT} Shift:2.75 |1.5 ↑`, 'Ctrl:1.5 _ Alt:1.5 _:7 Alt:1.5 \\ Ctrl:1.5 |0.5 ← ↓ →']),
    made: 'Plastic', kg: 1.59, mount: null, plate: 'metal plate', angle: 6,
    colours: [['Beige', '#cfcab9'], ['Black', '#2a2a2c']],
    works: { rim: [15, 34, 14.5], lid: 2.4, front: 16, corner: 3, edge: 2, sides: [[0, 5, 1, 4], [6, 1], [6, 0]], seam: 6, port: 0.75,
      extras: [...[0, 1, 2, 3, 4].map((i) => line(2.2, -1.58 + i * 0.24, 21.4, 0.08, '#a29d8d', 2.6)), line(0, -1.56, 2, 1, 'shell', 2.8, { text: '2001' }), line(19, 0.04, 4, 0.92, '#5d5a50', 2.6), ...[0, 1, 2].map((i) => line(19.06 + i * 1.32, 0.1, 1.24, 0.8, '#d6d1c0', 2.8)), ...lamps(19.2, 0.62, 1.32, 3),
        ...[2, 3, 4, 5, 6.5, 7.5, 8.5, 9.5, 11, 12, 13, 14].flatMap((x) => [line(x + 0.05, 1.12, 0.9, 0.5, '#77736a', 2.6), line(x + 0.1, 1.17, 0.8, 0.4, '#c3beae', 2.8)]), ...[-0.95, 23.15].map((x) => lump(x, -2.32, 0.8, 0.8, '#54433a', 5))],
      weight: [{ x0: 0.01, y0: 0.385, x1: 0.99, y1: 0.395, corner: 0.2, finish: 'matte', raise: -0.9, bevel: 0.4 }, ...foot(0.045, 0.16, 0.035, 0.2, 0.12), ...foot(0.84, 0.955, 0.035, 0.2, 0.12), paper(0.735, 0.18, 0.8, 0.37, [{ art: 'lines', gap: 3.4, thick: 0.8, from: 0.08, to: 0.94 }], '#dfdbcf'),
        paper(0.44, 0.42, 0.565, 0.67, [{ text: 'FK-2001', y: 0.16, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.8, from: 0.36, to: 0.94, ink: '#77757a' }], '#ece6c6')],
      feet: bars(44, 7, [0.09, 0.9], [0.91, 0.9]), screws: [] },
    weight: null, below: 'Two wide fold-out feet and a cream label. The tiny switches that matter are on top, under the 2001 badge.',
    story: 'Over the years it came with at least five kinds of switch, and the outside looked much the same. The first ones have blue Alps, which people still go hunting for. You pull off a cap, and then you know.',
    says: 'Escape is red and Shift is green. I was promised beige.',
  },
  'focus-fk-9000': {
    size: 'tkl', name: 'Focus FK-9000', by: 'Focus Electronic', year: 1992, price: 80, priceAbout: 'new in 1989, for the model before it', takes: ['alps-skcm-white'],
    kind: 'Full, plus calculator', note: 'Extra F keys on the left, and eight arrows', gaps: { 1: 0.5 },
    rows: ['PF11 PF12 |0.5 *Esc:1.25 |0.75 F1 F2 F3 |0.3125 F4 F5 F6 |0.375 F7 F8 F9 |0.3125 F10 F11 F12 |0.5 Print Lock Pause |0.5 %:1.25 Root:1.25 AC:1.25 Calc:1.25', `PF1 PF2 |0.5 ${TILDE} |0.5 Ins Home PgUp |0.5 CE Num / * -`, `PF3 PF4 |0.5 ${BIG_TAB} |0.5 Del End PgDn |0.5 MC 7 8 9 +`, `PF5 PF6 |0.5 ${CAPS} |0.5 _ ↑ _ |0.5 MR 4 5 6 _`, `PF7 PF8 |0.5 ${SHIFT} Shift:1.75 \\ |0.5 ← Turbo → |0.5 M- 1 2 3 Enter`, 'PF9 PF10 |0.5 Ctrl:1.5 _ Alt:1.5 _:7 Alt:1.5 Prog Ctrl:1.5 |0.5 _ ↓ _ |0.5 M+ 0:2 . _'],
    made: 'Plastic, in Taiwan', kg: null, mount: null, plate: null, angle: 6,
    colours: [['Beige', '#d9d4c0']],
    works: { rim: [12.7, 38, 17.5], lid: 2.4, front: 15, corner: 3, edge: 1.8, sides: [[0, 5, 1, 4], [6, 1], [6, 0]], seam: 6, port: 0.72,
      extras: [line(0.7, -1.42, 2.6, 0.7, 'shell', 2.6, { text: 'KEY PRO', ink: '#5a4c86' }), line(4.2, -1.72, 13.5, 1.36, '#c4bfa9', 2.7), ...[0, 1, 2, 3].map((i) => line(4.4 + i * 3.3, -1.54, 3.12, 1, '#e2decd', 2.9)), line(21.7, -1.66, 3.9, 1.22, '#cbc6b1', 2.7), { ...flat, kind: 'screen', x: 22.15, y: -1.44, w: 3, h: 0.78, hex: '#55686a', ink: '#161c1e', text: '0.', inset: 0, high: 2.9 }],
      weight: [{ x0: 0.005, y0: 0.35, x1: 0.995, y1: 0.4, corner: 0.2, finish: 'matte', raise: -0.9, bevel: 1.2 }, { x0: 0.03, y0: 0.15, x1: 0.97, y1: 0.156, corner: 0.2, finish: 'matte', raise: -0.7, bevel: 0.3 }, ...foot(0.03, 0.13, 0.03, 0.24, 0.13), ...foot(0.87, 0.97, 0.03, 0.24, 0.13),
        ...[0.285, 0.775].map((x) => bit(x, 0.13, 0.06, 0.165, undefined, -0.3, { form: 'round', marks: [{ art: 'ring', gap: 9, thick: 1, deep: 0.5 }, { text: 'OPEN', y: 0.28, size: 0.5, deep: 0.4 }] })), paper(0.445, 0.42, 0.555, 0.64, [{ text: 'FK-9000', y: 0.15, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.8, from: 0.34, to: 0.94, ink: '#77757a' }], '#ebe6cd'),
        ...[[0.07, 0.945, 0.1, 0.07], [0.93, 0.945, 0.1, 0.07], [0.014, 0.09, 0.02, 0.13], [0.986, 0.09, 0.02, 0.13]].map(([x, y, w, h]) => bit(x, y, w, h, '#e0d3a4', 0.9))],
      feet: [], screws: [] },
    weight: null, below: 'Two wide feet, two round lids and four pale pads. The label is the only place where it says FK-9000.',
    story: 'There is a real calculator in the number pad. One key clicks down, stays down, and turns typing into sums. The old calculators do give up in the end, so one owner made a new one that drops straight in.',
    says: 'I paid for it, and then I made it work out what that came to per key.',
  },
  'nmb-rt-8255c': {
    size: 'tkl', name: 'NMB RT-8255C+', by: 'NMB and Hi-Tek', year: 1995, price: 37, priceAbout: 'new in 1992, for the model before it', takes: ['hi-tek-725'],
    kind: 'Full size', note: 'A tiny Backspace on top of an enormous Enter', gaps: { 1: 0.75 }, rows: NMB,
    made: 'Plastic', kg: null, mount: 'Switches in a steel plate', plate: 'steel plate', angle: 5.5,
    colours: [['Off-white', '#dcd9cc']],
    works: nmb([line(18.95, 0, 4.1, 1, '#b5b2a6', 3.3), line(19, 0.05, 4, 0.9, '#edebe2', 3.5, { text: '' }), line(19.15, 0.12, 1.5, 0.5, '#edebe2', 3.7, { text: 'NMB', ink: '#34448c' }), ...lamps(19.5, 0.68, 1.2, 3.8)], [paper(0.42, 0.37, 0.58, 0.65, [{ text: 'RT8255C+', x: 0.36, y: 0.14, size: 0.5 }, { text: 'NMB', x: 0.86, y: 0.14, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.32, to: 0.9, ink: '#85838a' }]), paper(0.62, 0.37, 0.83, 0.67, [{ text: 'WARNING', y: 0.14, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.8, from: 0.32, to: 0.94, ink: '#7a3a12' }], '#ef8a35')]),
    weight: null, below: 'Four black pads, two fold-out feet, seven screws, and an orange label that warns you about typing.',
    story: 'Take a cap off and the switch looks back at you. Two eyes, two horns and a square mouth, so everybody calls them space invaders. The one under the space bar is blue, and stiffer than the rest.',
    says: 'The orange label says typing can hurt you. I typed that out and sent it to my boss.',
  },
  'nmb-rt-101': {
    size: 'tkl', name: 'NMB RT-101', by: 'NMB and Hi-Tek', year: null, price: 60, priceAbout: 'new, in 1989', takes: ['hi-tek-725'],
    kind: 'Full size', note: 'Computer shops put their own names on the badge', gaps: { 1: 0.75 }, rows: NMB,
    made: 'Plastic', kg: null, mount: null, plate: 'metal plate', angle: 5.5,
    colours: [['Beige', '#d8d0b9']],
    works: nmb([line(19, 0.02, 4, 0.96, '#6f706d', 3.4), line(19.15, 0.1, 1.7, 0.52, '#6f706d', 3.6, { text: 'NMB', ink: '#1c1c1f' }), ...[0, 1, 2].map((i) => line(21.7, 0.16 + i * 0.15, 1.1, 0.08, '#1c1c1f', 3.6)), ...lamps(19.5, 0.72, 1.2, 3.7, '#3b6a4a')], [paper(0.41, 0.36, 0.595, 0.65, [{ text: 'RT101', x: 0.25, y: 0.14, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.3, to: 0.72, ink: '#85838a' }, { art: 'bars', gap: 9, thick: 5, from: 0.8, to: 0.92 }]), bit(0.33, 0.4, 0.012, 0.028, '#5f9a4a', 0.1, { form: 'round' }), bit(0.35, 0.39, 0.01, 0.024, '#4aa08c', 0.1, { form: 'round' })]),
    weight: null, below: 'A label in a shallow well. If the long number on it has MEMB in it, there is only rubber inside.',
    story: 'NMB called it the Right Touch, and 101 is how many keys it has. From about 1988 you could have it with rubber domes instead of switches, under the same number. From outside you cannot tell which one you got.',
    says: 'I pulled off a cap in the shop, to check. The shop was somebody\'s garage.',
  },
  'filco-dino-kaiju': {
    size: 'tkl', name: 'Filco Dino Kaiju', by: 'Strong Man for Filco', year: 1994, price: 159, priceAbout: 'what another Filco cost', takes: ['alps-tw-t1'],
    kind: '96%, in a dinosaur', note: 'No gaps between the blocks, and it has a tail', gaps: { 1: 0.875 },
    rows: ['|2 Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Lock Pause', `${SMALL_BACK} Ins Num / * -`, `${BIG_TAB} Del 7 8 9 +`, `${CAPS} PgUp 4 5 6 _`, `${SHIFT} Shift:1.75 ↑ PgDn 1 2 3 Enter`, 'Ctrl:1.5 Code Alt:1.5 _:7 Code Menu ← ↓ → 0:2 . _'],
    made: 'Plastic, in Taiwan', kg: null, mount: null, plate: null, angle: 4.5,
    colours: [['Green', GREEN]],
    works: { rim: [54, 22, 62], lid: 3, front: 20, corner: 72, edge: 5, sides: [[0, 0], [4, 0]], port: 0.8,
      extras: [// the red round the keys, with its ragged edge
        line(-0.55, -0.6, 21.1, 0.58, RED, 3.3), line(-0.55, 6.9, 21.1, 0.6, RED, 3.3), line(-0.55, -0.05, 0.53, 7, RED, 3.3), line(20.02, -0.05, 0.53, 7, RED, 3.3), line(0, 0.02, 1.96, 0.96, RED, 3.3), line(18.04, 0.02, 1.96, 0.96, RED, 3.3), line(0, 1.02, 20, 0.83, RED, 3.3),
        ...[0.2, 1.8, 3.4, 5].flatMap((y) => [line(-0.95, y, 0.42, 1.1, RED, 3.3), line(-1.3, y + 0.3, 0.37, 0.5, RED, 3.3), line(20.53, y, 0.42, 1.1, RED, 3.3), line(20.93, y + 0.3, 0.37, 0.5, RED, 3.3)]), ...lamps(15.35, 1.35, 1, 3.5, '#5a1a18'),
        // the head, looking over the edge
        lump(3.9, -2.1, 1.7, 1.5, GREEN, 9), lump(4.4, -3, 2.3, 2.3, LIGHT_GREEN, 12), lump(6.2, -1.9, 1.8, 1.35, LIGHT_GREEN, 11), ...[5.15, 6].flatMap((x) => [line(x, -2.55, 0.62, 0.85, '#eef0ea', 12.6), line(x + 0.26, -2.35, 0.3, 0.5, '#17181c', 13.2)]), line(7.45, -1.65, 0.2, 0.2, '#0c3d23', 11.6), line(6.35, -0.72, 1.5, 0.12, '#0c3d23', 11.4), ...[0, 1, 2].map((i) => line(6.5 + i * 0.4, -0.6, 0.2, 0.18, '#eef0ea', 11.4)),
        // the tail, all the way round
        lump(11.6, -1.75, 0.9, 0.6, LIGHT_GREEN, 8), lump(12.2, -2.2, 1.5, 0.6, LIGHT_GREEN, 8), lump(13.4, -2.5, 3.6, 0.6, LIGHT_GREEN, 8), lump(16.6, -2.25, 1.9, 0.75, LIGHT_GREEN, 8), lump(18.1, -1.75, 1.6, 0.9, LIGHT_GREEN, 8),
        // the feet, and the line of the belly
        ...[-2.3, 18.8].flatMap((x) => [lump(x, 7.9, 3.5, 2.3, GREEN, 5), lump(x - 0.2, 9.7, 3.9, 0.95, LIGHT_GREEN, 7), ...[0, 1, 2].map((i) => line(x + 0.3 + i * 1.15, 10.35, 0.7, 0.3, '#2f9a60', 7.4))]), line(1.7, 7.95, 16.6, 0.1, '#0f4f2d', 3.2), line(2.2, 9.6, 15.6, 0.1, '#0f4f2d', 3.2)],
      weight: [{ x0: 0.012, y0: 0.025, x1: 0.988, y1: 0.975, corner: 68, hex: '#0f5230', finish: 'matte', raise: -2, bevel: 0.6 }, { x0: 0.155, y0: 0.09, x1: 0.845, y1: 0.28, corner: 1, hex: GREEN, finish: 'matte', raise: 0.8, bevel: 0.8 }, { x0: 0.103, y0: 0.26, x1: 0.895, y1: 0.73, corner: 1, hex: GREEN, finish: 'matte', raise: 0.8, bevel: 0.8 },
        ...[0.195, 0.505, 0.81].map((x) => bit(x, 0.225, 0.013, 0.03, HOLE, -1, { form: 'round' })), paper(0.435, 0.33, 0.57, 0.47, [{ text: 'SMK-8851', y: 0.26, size: 0.5 }, { art: 'lines', gap: 3.4, thick: 0.7, from: 0.5, to: 0.94, ink: '#6b6970' }], '#d3d5d6'), ...[0.488, 0.518].map((x) => bit(x, 0.52, 0.023, 0.052, '#c9cccd', 0.1, { form: 'round' })),
        // the cable, coiled up where the stomach would be
        bit(0.38, 0.81, 0.34, 0.085, RED, 1.2, { form: 'pill', bevel: 3, marks: [{ art: 'bars', gap: 5, thick: 1.4, deep: 0.7 }] }), bit(0.74, 0.825, 0.4, 0.026, RED, 0.9, { form: 'pill', bevel: 1.6 }), bit(0.943, 0.56, 0.0125, 0.54, RED, 0.9, { form: 'pill', bevel: 1.6 }), bit(0.055, 0.56, 0.0125, 0.5, RED, 0.9, { form: 'pill', bevel: 1.6 }), bit(0.135, 0.81, 0.17, 0.026, RED, 0.9, { form: 'pill', bevel: 1.6 })],
      feet: bars(27, 7, [0.195, 0.13], [0.805, 0.13], [0.15, 0.68], [0.85, 0.68]), screws: small(2, [0.105, 0.76], [0.5, 0.755], [0.895, 0.76]) },
    weight: null, below: 'A green box in a hollow shell. The red cable lies curled up in there, about where the stomach would be.',
    story: 'Strong Man put a proper mechanical keyboard inside a dinosaur, for children. Filco sold it in Japan as Dino Kaiju. One owner has since put cream Alps in theirs, so the toy now types very nicely.',
    says: 'There was a matching mouse. I keep the two of them well apart.',
  },
};
