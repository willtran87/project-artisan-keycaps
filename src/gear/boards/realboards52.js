// Small ones, and ones that people had to build themselves: forty percent keyboards, bare circuit boards
// that went into somebody else's case, and one with every part on show.
// What the rows and the cases mean is explained in realboards.js and casework.js. No DOM in here.

import { CAPS, NUMBERS, SHIFT, TAB, TKL, bars, dots, four, spots } from './boardparts.js';

const U = 19.05, BLACK = '#141316', PRINT = { deep: 0, shade: 0 };
/** Thin joints between the sheets of a stacked case, along its walls. `at` are shares of the height. */
const joints = (hex, ...at) => ['back', 'front', 'left', 'right'].flatMap((on) => at.map((z) => ({ on, x0: 0.01, x1: 0.99, z0: z - 0.03, z1: z + 0.03, hex, finish: 'matte' })));
/** A line cut into the underside, from point to point, in shares of it. */
const cut = (hex, thick, ...points) => points.slice(1).map((p, i) => ({ x0: 0, y0: 0, x1: 1, y1: 1, corner: thick, points: [points[i], p], hex, finish: 'matte', raise: 0.1, cut: true }));
/** Small round things on the underside, `r` millimetres big, on a case this wide and deep. */
const pins = (W, H, r, like, ...at) => at.map(([x, y]) => ({ x0: x - r / W, y0: y - r / H, x1: x + r / W, y1: y + r / H, form: 'round', finish: 'satin', raise: 0.4, cut: true, ...like }));
/** Heads of screws on the top of a case, where they are in keys. */
const heads = (hex, high, w, ...at) => at.map(([x, y]) => ({ kind: 'knob', x: x - w / 2, y: y - w / 2, w, h: w, over: true, inset: 0, high, hex }));
/** A foot that folds out of a hollow. */
const flip = (x0, x1, y0, y1) => [
  { x0, y0, x1, y1, corner: 0.6, hex: BLACK, finish: 'matte', raise: -1.2, bevel: 0.4 },
  { x0: x0 + 0.008, y0: y0 + 0.014, x1: x1 - 0.008, y1: y1 - 0.05, corner: 0.8, finish: 'matte', raise: 0.4, bevel: 0.6 },
];

export const BOARDS = {
  'vault-35': {
    size: '40', name: 'Vault 35', by: 'Cain of MechVault', year: 2021, price: 95, priceAbout: 'for the case alone',
    kind: '35%', note: 'Four short keys where the space bar should be', rows: ['*Q W E R T Y U I O P Backspace', 'A:1.25 S D F G H J K L Enter:1.75', 'Z:1.75 X C V B N M , . Shift:1.25', '|1.5 !Alt Fn:1.25 _:1.75 _:1.75 Code:1.25 !Control |1.5'],
    made: 'Plastic, mostly see-through', kg: null, mount: null, plate: null, angle: null,
    colours: [['Powder Blue', '#86b4dc'], ['Red', '#c2473b'], ['Plum', '#8c5068']],
    works: { angle: 5, rim: [5, 5.4, 8.6], lid: 3, front: 18, corner: 7, edge: 1.2, sides: [[0, 1.2], [1.2, 0]], port: 0.5, feet: dots(9, ...four(0.07, 0.14)), screws: [] },
    weight: null, below: 'Smooth and plain, with a rubber foot near each corner.',
    story: 'Short, long, long, short. That way of cutting up a space bar is called Cain bars, after the maker of this keyboard, who was probably not the first to do it. Being the one who made it popular was enough.',
    says: 'The numbers are locked in the vault. The combination is written in numbers.',
  },
  'lynx-l50': {
    size: '40', name: 'Lynx L50', by: 'Lynx', year: 2019, price: 285,
    kind: '50%, winkeyless', note: 'A 40% that kept all of its punctuation', rows: ['Esc Q W E R T Y U I O P [ ] Backspace', "Tab:1.25 A S D F G H J K L : ' Enter:1.75", 'Shift:1.75 Z X C V B N M , . / Shift:1.25 Fn', '|1.25 !Code Alt:1.25 _:7 Alt:1.25 !Code |1.25'],
    made: 'Aluminium', kg: 1.8, kgAbout: 'about, with the brass bottom', mount: 'Top mount, by plate or by board', plate: 'aluminium or brass plate', angle: 7,
    colours: [['Crimson Red', '#9b2b38', '#cbb277'], ['Navy Blue', '#27324f', '#cbb277'], ['Desaturated Pink', '#b78f97', '#cbb277'], ['Black', '#1f1f22', '#b98d6c'], ['Silver', '#c5c7cb', '#cbb277'], ['Light Grey', '#a3a4ac', '#cbb277']],
    works: { rim: [7.5, 7.5, 7.5], lid: 5, front: 18.5, corner: 7, edge: 1.6, base: 'metal', seam: -16, sides: [[0, 7, 2, 2], [2.4, 1.4, 1.4, 1.4], [3, 0]], port: 0.5,
      weight: [{ x0: 0.018, y0: 0.04, x1: 0.982, y1: 0.96, corner: 3, finish: 'satin', raise: 0.2 }], feet: dots(10, ...four(0.1, 0.2)), screws: spots(...four(0.05, 0.11), [0.36, 0.11], [0.64, 0.11], [0.36, 0.89], [0.64, 0.89]) },
    weight: { name: 'Brass bottom', about: 'Forty dollars more than the aluminium one' }, below: 'The whole lower half is one piece of brass, which is most of what you are holding.',
    story: 'The designer liked the look of small keyboards but missed the last few symbols on the right, so drew one that had them. Between that idea and the sale were two years. It takes MX switches, or old SMK ones.',
    says: 'It is exactly half a keyboard. They did not charge me half.',
  },
  pain27: {
    size: '60', name: 'Pain27', by: 'uuupah', year: null, price: 35, priceAbout: 'for the second version, as a kit',
    kind: '27 keys', note: 'The alphabet and a space bar, and that is all', rows: ['*Q W E R T Y U I O P', '|0.25 A S D F G H J K L |0.75', '|0.75 Z X C V B N M |2.25', '|2.25 _:6.25 |1.5'],
    made: 'Acrylic sheets', kg: null, mount: 'Sheets held by screws and posts', plate: 'acrylic plate', angle: 0,
    colours: [['Frosted', '#d3dadd']],
    works: { rim: [5, 5.5, 5.5], lid: -1.5, front: 12, corner: 3.5, edge: 0.3, sides: [[0, 0], [0.4, 0]], port: 0.02, plates: joints('#93a0a6', 0.26, 0.5, 0.74),
      extras: [{ kind: 'badge', x: -0.1, y: 3.08, w: 1.7, h: 0.86, inset: 0, over: true, high: 0.6, hex: '#24568f', finish: 'matte' }, ...Array.from({ length: 24 }, (_, i) => ({ kind: 'badge', x: 0.1 + (i % 12) * 0.12, y: i < 12 ? 3.12 : 3.83, w: 0.06, h: 0.06, inset: 0, over: true, high: 0.8, hex: '#e4d9a8' })),
        ...heads('#1b1b1e', -0.8, 0.17, [-0.13, -0.14], [3.35, -0.14], [6.65, -0.14], [10.13, -0.14], [10.13, 1.1], [-0.13, 1.35], [-0.13, 2.9], [8.95, 2.35], [8.95, 4.14], [4.4, 4.14], [-0.13, 4.14])],
      weight: [{ x0: 0.03, y0: 0.07, x1: 0.97, y1: 0.93, corner: 2, hex: '#3d4b46', finish: 'matte', raise: -0.3, cut: true, marks: [0.14, 0.38, 0.62, 0.86].map((y, i) => ({ text: '.  ..  :  '.repeat([8, 7, 6, 3][i]), x: [0.5, 0.52, 0.57, 0.5][i], y, size: 0.5, ink: '#c3cfc8', ...PRINT })) }],
      feet: dots(8, ...four(0.085, 0.16)), screws: [[0.02, 0.045], [0.34, 0.045], [0.66, 0.045], [0.98, 0.045], [0.02, 0.5], [0.98, 0.5], [0.02, 0.955], [0.5, 0.955], [0.98, 0.955]].map(([x, y]) => ({ x, y, r: 1.5 })) },
    weight: null, below: 'One more sheet of plastic, a lot of small screws, and the circuit board behind it.',
    story: 'Its maker describes it as easy to use and completely unusable, in one breath. If you hold Z you get Shift. Most other things hide under the space bar. The plans are free, so nobody can stop you.',
    says: 'it has no full stop so I just go on talking until somebody else comes along and',
  },
  phoenix45: {
    size: '40', name: 'Phoenix45', by: 'Cain, dingusxmcgee, Taylor', year: 2020, price: 265, priceAbout: 'about, going by another of their kits',
    kind: '40%, winkeyless', note: 'The JD45, brought back', rows: ['Esc Q W E R T Y U I O P [ Backspace', "Control:1.25 A S D F G H J K L ' Enter:1.75", 'Shift:1.75 Z X C V B N M , . / Shift:1.25', '|1.25 !Code Alt:1.25 _:2.25 !_ _:2.75 Alt:1.25 !Code |1.25'],
    made: 'Aluminium', kg: 1.8, kgAbout: 'nearly, with the brass weight', mount: 'Top mount', plate: null, angle: null,
    colours: [['Blue', '#1f4f94', '#d2ccbc'], ['Purple', '#7c4460', '#d2ccbc']],
    works: { angle: 6, rim: [5, 7, 9], lid: 4, front: 18, corner: 3, edge: 2, sides: [[0, 0.8], [0.8, 0]], port: 0.08,
      weight: [{ x0: 0.035, y0: 0.07, x1: 0.965, y1: 0.93, corner: 2, finish: 'satin', raise: 0.3 }, { x0: 0.055, y0: 0.125, x1: 0.945, y1: 0.875, corner: 2, finish: 'brushed', raise: 1.2, marks: [{ text: 'Phoenix', x: 0.5, y: 0.52, size: 2, deep: 0.4, shade: -1.7 }] },
        ...[1, -1].flatMap((s) => { const x = (v) => 0.5 + s * v; return [...cut('#8f8a7c', 0.3, [x(0.25), 0.7], [x(0.262), 0.42], [x(0.3), 0.34], [x(0.4), 0.27]), ...cut('#8f8a7c', 0.3, [x(0.275), 0.46], [x(0.385), 0.4]), ...cut('#8f8a7c', 0.3, [x(0.272), 0.54], [x(0.37), 0.5]), ...cut('#8f8a7c', 0.3, [x(0.268), 0.62], [x(0.35), 0.6])]; })],
      feet: dots(8, ...four(0.085, 0.2)), screws: spots([0.5, 0.045], [0.5, 0.955], [0.018, 0.5], [0.982, 0.5]).map((s) => ({ ...s, r: 1.7 })) },
    weight: { name: 'Brass', about: 'Nearly the whole underside' }, below: 'A slab of brass almost as big as the case, with its name on it between two thin wings.',
    story: 'It began as a circuit board, because nobody made one for the old JD45 any more. People without a JD45 wanted it too. So then it needed a case, first a printed one, then plastic, and in the end this.',
    says: 'Nearly two kilos. If it does rise from the ashes, stand well back.',
  },
  adelie: {
    size: '65', name: 'The Ad\u00e9lie', by: 'Abec13', year: 2020, price: 550,
    kind: '50%, with arrows', note: 'Arrows set low, and three keys on their own', rows: ['Esc Q W E R T Y U I O P [ ] Backspace |0.5 PgUp', "Tab:1.25 A S D F G H J K L : ' Enter:1.75 |0.5 PgDn", 'Shift:1.75 Z X C V B N M , . / Shift:1.25 |0.25 v↑ |0.25 Fn', 'Control:1.25 Code Alt:1.25 _:2.75 _:2.25 Alt:1.25 Code Menu:1.25 |0.25 v← v↓ v→ |0.25'],
    made: 'Metal, with brass sides', kg: 2.12, kgAbout: 'built, with switches and caps', mount: 'Gasket mount', plate: 'sandblasted brass plate', angle: 6,
    colours: [['Black', '#242427', '#c9cacd'], ['Blue', '#213a68', '#c9cacd'], ['Red', '#97293a', '#cfab68'], ['White', '#e6e6e2', '#cfab68']],
    works: { rim: [10, 8, 14], lid: 4.5, front: 19, corner: 1.2, edge: 2.2, sides: [[0, 3, 1.5, 0], [3, 0]], port: 0.5,
      plates: ['left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0, z1: 1, finish: 'mirror' })),
      weight: [{ x0: 0.44, y0: 0.3, x1: 0.56, y1: 0.72, corner: 2.6, finish: 'mirror', raise: 0.4, points: [[0.06, 0.94], [0.06, 0.42], [0.2, 0.14], [0.5, 0.04], [0.8, 0.14], [0.94, 0.42], [0.94, 0.94], [0.76, 0.94], [0.74, 0.6], [0.5, 0.48], [0.26, 0.6], [0.24, 0.94]], marks: [{ art: 'ring', gap: 3.4, thick: 0.7, x: 0.5, y: 0.25, deep: 0.4, shade: -1.6 }] },
        { x0: 0.572, y0: 0.31, x1: 0.592, y1: 0.36, corner: 0.6, finish: 'mirror', raise: 0.4, points: [[0, 0], [1, 0], [0.5, 1]] }],
      feet: bars(24, 6, ...four(0.09, 0.13)), screws: spots(...four(0.022, 0.07), [0.36, 0.07], [0.64, 0.07], [0.36, 0.93], [0.64, 0.93]) },
    weight: { name: 'Brass', about: 'Both sides of it, and the penguin underneath' }, below: 'A brass penguin about as long as your thumb. The beak is a separate piece.',
    story: 'An Adelie is a small penguin, and the maker likes penguins. There was nothing more to it than that. The layout was borrowed a bit at a time from three other keyboards, and all three were named in the advert.',
    says: 'In cold weather I balance it on my feet. It seems to settle.',
  },
  whitefox: {
    size: '65', name: 'WhiteFox', by: 'Matt3o and Input Club', year: 2015, price: 170,
    kind: '65%', note: 'Its short Backspace is where the \\ usually goes', rows: ['Esc 1 2 3 4 5 6 7 8 9 0 - = \\ ` Print', 'Tab:1.5 Q W E R T Y U I O P [ ] Backspace:1.5 Del', `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Plate screwed to the case', plate: 'aluminium plate', angle: null,
    colours: [['Silver', '#cfd0d3']],
    works: { angle: 7, rim: [6.4, 6.4, 7], lid: -1.5, front: 12, corner: 4, edge: 0.6, sides: [[0, 0.6], [0.6, 0]], curve: [[0, 0], [1, 13.3]], port: 0.17,
      extras: heads('#8f9197', -1, 0.24, [-0.16, -0.17], [5.45, -0.17], [10.55, -0.17], [16.16, -0.17], [-0.16, 5.18], [5.45, 5.18], [10.55, 5.18], [16.16, 5.18]),
      feet: [...dots(17, [0.09, 0.14], [0.91, 0.14]).map((f) => ({ ...f, high: 9 })), ...dots(10, [0.09, 0.14], [0.91, 0.14]).map((f) => ({ ...f, high: 12.4 })), ...dots(9, [0.06, 0.93], [0.94, 0.93])], screws: [] },
    weight: null, below: 'A flat metal tray. It leans on two fat cones at the back, tipped with rubber.',
    story: 'It was going to be a stack of sheets with frosted plastic in the middle. Then a factory made the middle in aluminium by mistake. The mistake looked so good that the whole case was done that way.',
    says: 'There is a small fox where the Windows key was. It has been no trouble.',
  },
  phantom: {
    size: 'tkl', name: 'Phantom', by: 'bpiphany', year: 2012, price: 68, priceAbout: 'for the circuit board, plate and chip',
    kind: 'Tenkeyless', note: 'It has no case, so it borrows one from a Filco', ...TKL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Menu:1.25 Ctrl:1.25'),
    made: 'Circuit board in a spare case', kg: null, mount: 'Plate mount', plate: 'metal plate', angle: null,
    colours: [['Silver', '#c8cace']],
    works: { angle: 5, rim: [4.4, 8, 7.4], front: 17, corner: 2.5, edge: 0.9, sides: [[0, 1], [1, 0]], port: 0.58,
      extras: [16.65, 17.55].map((x) => ({ kind: 'knob', x: x - 0.09, y: 1.17, w: 0.18, h: 0.18, over: true, inset: 0, high: 1.5, hex: '#33343a' })),
      feet: dots(12, ...four(0.05, 0.11)), screws: [] },
    weight: null, below: 'Bare metal and four round feet. Even the hole for the cable was made for a different keyboard.',
    story: 'The circuit board is covered in writing. One line keeps all the rights, then says to ask, because permission is free. Another gives a blessing to anybody who makes double-shot keycaps.',
    says: 'The Phantom is the part that you cannot see. You will have to believe me.',
  },
  gh60: {
    size: '60', name: 'GH60', by: 'The geekhack forum', year: 2012, price: 28, priceAbout: 'for the circuit board alone',
    kind: '60%', note: 'A circuit board made to fit cases people had', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Menu:1.25 Ctrl:1.25'],
    made: 'Circuit board in a spare case', kg: null, mount: 'Tray mount', plate: 'steel plate, or none', angle: null,
    colours: [['Black', '#232326']],
    works: { angle: 4, rim: [3, 3, 3.4], lid: -1, front: 13.5, corner: 2.5, edge: 0.7, sides: [[0, 2.4], [5, 0]], port: 0.08, feet: bars(30, 8, ...four(0.13, 0.15)), screws: [] },
    weight: null, below: 'A plain plastic tray on four rubber strips. Nothing on it says GH60. That is on the inside.',
    story: 'A forum planned it in the open, one opinion at a time, starting in August 2012. The group buy began the next March. In the summer of 2017 volunteers were still packing up the last orders.',
    says: 'I ordered it in 2013. When it came I had to look up what it was.',
  },
  discipline: {
    size: '65', name: 'Discipline', by: 'CFTKB', year: 2019, price: 83, priceAbout: 'for the kit, in one shop',
    kind: '65%', note: 'All of its parts are on show along the back', rows: [`${NUMBERS} Del`, `${TAB} PgUp`, `${CAPS} PgDn`, `${SHIFT} Shift:1.75 ↑ End`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt Fn Control ← ↓ →'],
    made: 'Circuit board, in layers', kg: null, mount: 'Switches soldered to the board', plate: 'FR4 plate', angle: null,
    colours: [['Black', '#26262a', '#1b1b1e'], ['White', '#e8e8e6', '#d9d9d6']],
    works: { angle: 6, rim: [0.8, 27.5, 0.8], lid: -7, front: 7, corner: 2, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 1.8], [5.2, 1.8], [5.2, 0]], curve: [[0, 0], [1, 13]], port: 0.7,
      extras: [...[-1.32, -1.21, -1.1, -0.99].map((y) => ({ kind: 'badge', x: 0.45, y, w: 7.9, h: 0.055, over: true, inset: 0, high: -6.8, hex: '#c9a14a', finish: 'satin' })),
        ...Array.from({ length: 40 }, (_, i) => ({ kind: 'badge', x: 0.45 + i * 0.285, y: -0.78, w: 0.1, h: 0.42, over: true, inset: 0, high: -5.2, hex: i % 2 ? '#b0623a' : '#9c5634', finish: 'matte' })),
        ...[9.05, 9.65].map((x) => ({ kind: 'knob', x, y: -1.32, w: 0.4, h: 0.4, over: true, inset: 0.2, high: -3.4, hex: '#2b2b30' })), { kind: 'knob', x: 10.3, y: -1.25, w: 0.26, h: 0.26, over: true, inset: 0, high: -3.6, hex: '#d98a2a' },
        { kind: 'badge', x: 10.75, y: -1.38, w: 0.5, h: 0.42, over: true, inset: 0, high: -3.8, hex: '#b9bcc1' }, ...[11.5, 11.8].map((x) => ({ kind: 'knob', x, y: -1.25, w: 0.2, h: 0.2, over: true, inset: 0, high: -3, hex: '#c2272d' })),
        ...[0, 1, 2, 3].map((i) => ({ kind: 'badge', x: 12.05, y: -1.3 + i * 0.22, w: 0.34, h: 0.1, over: true, inset: 0, high: -5, hex: '#4f8fc0', finish: 'matte' })), { kind: 'badge', x: 12.65, y: -1.27, w: 2.75, h: 0.72, over: true, inset: 0, high: -2.6, hex: '#1f1f23', finish: 'matte' },
        ...heads('#cda54c', -3, 0.24, [0.18, -1.2], [0.18, -0.2], [8.55, -1.2], [8.55, -0.2], [15.8, -1.2], [15.8, -0.2])],
      weight: [{ x0: 0.03, y0: 0.2, x1: 0.97, y1: 0.77, form: 'pill', finish: 'matte', raise: -0.2, bevel: 0.4, marks: [{ text: 'D I S C I P L I N E', x: 0.5, y: 0.62, size: 1.5, ink: '#5d5d64', ...PRINT }] },
        ...pins(306.4, 123.6, 2, { hex: '#cda54c' }, ...four(0.014, 0.035), [0.5, 0.035], [0.014, 0.17], [0.986, 0.17], [0.14, 0.84], [0.86, 0.84], [0.5, 0.89])],
      feet: [{ x: 0.5, y: 0.27, w: 262, h: 20, r: 10, high: 9 }, ...dots(8, [0.06, 0.94], [0.94, 0.94])], screws: [] },
    weight: null, below: 'Another circuit board, with nothing on it but gold screws and its name. One long foot props it up.',
    story: 'Most keyboards have parts too small to see, put on by a machine. This has none. Every piece has legs that go through a hole, even the USB socket, so one patient person can solder the lot.',
    says: 'I soldered every bit of that myself. It is why the J key has moods.',
  },
  'magicforce-68': {
    size: '65', name: 'Magicforce 68', by: 'Qisan', year: null, price: 45, priceAbout: 'in an online group buy in 2018',
    kind: '65%, 68 keys', note: 'Arrows, four more keys and hardly any case', rows: [`${NUMBERS} |0.25 Ins PgUp`, `${TAB} |0.25 Del PgDn`, `${CAPS} |2.25`, `${SHIFT} Shift:2.75 |0.25 ↑ |1`, 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 Ctrl:1.25 |0.5 ← ↓ →'],
    made: 'Plastic, aluminium on top', kg: null, mount: null, plate: 'aluminium plate', angle: null,
    colours: [['Black', '#222225']],
    works: { angle: 3.6, rim: [4.4, 3.6, 4], lid: -1.5, front: 11, corner: 4, edge: 0.8, sides: [[0, 5, 9, 9], [6.5, 0]], port: 0.49, plates: ['back', 'front', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.82, z1: 1, hex: '#c9cacd', finish: 'mirror' })),
      extras: [{ kind: 'badge', x: 15.2, y: 2.2, w: 1.95, h: 0.6, over: true, inset: 0, high: -1.3, text: 'Magicforce', hex: '#222225', ink: '#d6d7da', finish: 'matte' }],
      weight: [...flip(0.09, 0.165, 0.1, 0.36), ...flip(0.835, 0.91, 0.1, 0.36), { x0: 0.22, y0: 0.1, x1: 0.345, y1: 0.41, corner: 1, hex: BLACK, finish: 'matte', raise: -1.2, bevel: 0.6 }, { x0: 0.335, y0: 0.22, x1: 0.515, y1: 0.265, corner: 0.6, hex: BLACK, finish: 'matte', raise: -1, bevel: 0.4 }, { x0: 0.498, y0: 0.05, x1: 0.515, y1: 0.265, corner: 0.6, hex: BLACK, finish: 'matte', raise: -1, bevel: 0.4 },
        { x0: 0.036, y0: 0.53, x1: 0.066, y1: 0.67, corner: 0.6, hex: BLACK, finish: 'matte', raise: -0.8, bevel: 0.4, marks: [{ art: 'bars', gap: 2.4, thick: 1, from: 0.35, to: 0.7, ink: '#dedede', ...PRINT }] },
        { x0: 0.41, y0: 0.42, x1: 0.59, y1: 0.7, corner: 0.6, hex: '#e4e4e4', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'MAGICFORCE', x: 0.42, y: 0.2, size: 0.5, ink: '#29272e', ...PRINT }, { art: 'lines', gap: 3.4, thick: 0.6, from: 0.4, to: 0.62, ink: '#8d8b92', ...PRINT }, { art: 'bars', gap: 2.2, thick: 1.1, from: 0.72, to: 0.92, ink: '#29272e', ...PRINT }] },
        ...pins(337.4, 102.9, 3.4, { hex: '#e4e4e4', finish: 'matte', raise: 0.1 }, [0.5, 0.79])],
      feet: [...bars(24, 7, [0.1, 0.86], [0.9, 0.86]), ...bars(6, 20, [0.055, 0.22], [0.945, 0.22])], screws: [] },
    weight: null, below: 'Fold-out feet, a hollow and a channel for the cable, and a label with a bar code.',
    story: 'It was the cheap one that you did not have to apologise for. The caps are thin, but they sit on a thick piece of aluminium, and only six screws keep you out.',
    says: 'It says Magicforce. So far, most of the force has come from me.',
  },
};
