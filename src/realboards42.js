// Old ones from Japan, Germany and the workstations, and one from Moscow with a screen in every key.
// Written like those in realboards.js. No DOM in here.
import { CAPS, SHIFT, TAB, TILDE, bars, dots, four, spots } from './boardparts.js';

// What is printed on a label, a label, and a fold-out foot in its well.
const print = (m) => ({ ink: '#2f2e33', deep: 0, shade: 0, ...m }), paper = (x0, y0, x1, y1, marks, hex = '#efece2') => ({ x0, y0, x1, y1, corner: 0.8, hex, finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: marks.map(print) });
const foot = (x0, x1, y0, y1, long) => [{ x0, y0, x1, y1, corner: 0.6, finish: 'matte', raise: -1.2, bevel: 0.4 }, { x0: x0 + 0.004, y0: y0 + 0.02, x1: x1 - 0.004, y1: y0 + long, corner: 0.6, finish: 'matte', raise: 0.5, bevel: 0.6 }];
/** Grooves for a cable, and other lines cut into an underside. */
const groove = (hex, ...at) => at.map(([x0, y0, x1, y1]) => ({ x0, y0, x1, y1, corner: 0.5, hex, finish: 'matte', raise: -1.1, bevel: 0.4 }));
const flat = { kind: 'badge', over: true, finish: 'matte', inset: 0 };
/** Little lights, or other small things in a line. */
const lamps = (x, y, step, count, hex, w = 0.3, h = 0.13, high = 3.4) => Array.from({ length: count }, (_, i) => ({ ...flat, x: x + i * step, y, w, h, hex, high }));

// IBM's big layout, which half the world had copied by 1989.
const FUNCTIONS = 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.5 Print Lock Pause';
const full = (bottom) => [FUNCTIONS, `${TILDE} |0.5 Ins Home PgUp |0.5 Num / * -`, `${TAB} |0.5 Del End PgDn |0.5 7 8 9 +`, `${CAPS} |4 4 5 6 _`, `${SHIFT} Shift:2.75 |1.5 ↑ |1.5 1 2 3 Enter`, `${bottom} |0.5 ← ↓ → |0.5 0:2 . _`];

/** Rows for keys that are not in rows: [from the left, from the top, 'Key:width'], in keys. Those that are as far down as each other make one row. */
function placed(wide, keys) {
  const downs = [...new Set(keys.map((k) => k[1]))].sort((a, b) => a - b), gaps = {};
  const rows = downs.map((y, n) => {
    gaps[n] = y - (n ? downs[n - 1] : -1) - 1;
    let x = 0;
    const words = keys.filter((k) => k[1] === y).sort((a, b) => a[0] - b[0]).flatMap(([at, , key]) => { const gap = at - x; x = at + Number(/:([\d.]+)$/.exec(key)?.[1] ?? 1); return gap > 0.001 ? [`|${+gap.toFixed(4)}`, key] : [key]; });
    return [...words, ...(wide - x > 0.001 ? [`|${+(wide - x).toFixed(4)}`] : [])].join(' ');
  });
  return { rows, gaps };
}

// NEC's M-system: six columns a hand, each as high as its finger is long. The real halves lean outwards.
const COLUMN = [0.25, 0.25, 0, 0, 0.5, 1];
const MORITA = placed(18, [
  ...[['*Indent', '!Page', '!Enter', '!Shift'], ['Tab', '&', 'E', '#'], ['Word', 'Q', 'U', '"'], ['Short', 'F', 'I', 'X'], ['Select', 'J', 'A', 'C'], ['←', 'L', 'O', 'V']].flatMap((keys, i) => keys.map((key, j) => [i, COLUMN[i] + j, key])),
  ...[['Double', '.', ',', 'Shift'], ['Half', 'P', 'H', 'B'], ['Ins', 'W', 'N', '-'], ['Del', 'Y', 'T', 'D'], ['Fix', 'R', 'S', 'Z'], ['→', 'M', 'K', 'G']].flatMap((keys, i) => keys.map((key, j) => [17 - i, COLUMN[i] + j, key])),
  [8, 1, '↓'], [9, 1, '↑'], [8, 2, 'Down'], [9, 2, 'Up'], [7.5, 3, 'Line'], [8.5, 3, 'Mid'], [9.5, 3, 'End'], [7, 4, 'Table'], [8, 4, 'Tabs'], [9, 4, 'Store'], [10, 4, 'Move'], [8, 5, 'Stop'], [9, 5, 'Print'],
  [3.5, 5, 'Num'], [4.5, 5.75, 'Shift:1.75'], [5.75, 6.75, 'Back'], [7.5, 6.75, '_:3'], [11.25, 6.75, 'Kana'], [11.75, 5.75, 'Shift:1.75'], [13.5, 5, 'Kanji'],
]);

// Marquardt's two halves, seven and a half degrees each way. The keys stay upright here and step down instead.
const DOWN = [0, 1.25, 2.25, 3.25, 4.25, 5.3125];
const lean = (x0, side) => (row, n) => { let x = x0; return row.split(' ').flatMap((word) => { if (word[0] === '|') { x += Number(word.slice(1)); return []; } const w = Number(/:([\d.]+)$/.exec(word)?.[1] ?? 1), at = x, mid = x + w / 2; x += w; return [[at, DOWN[n] + Math.round((side < 0 ? mid : 19 - mid) * 0.13 * 16) / 16, word]]; }); };
const ERGO = placed(19, [
  ...['|0.25 F1 F2 F3 F4 |0.5 F5 F6 F7 F8', 'Esc ^ 1 2 3 4 5 6', 'Tab:1.5 < Q W E R T', '|1 Caps_Lock:1.75 A S D F G', 'Ctrl Shift:2.25 Y X C V B', '|1.75 Fn Alt:1.5 _:4'].flatMap(lean(0, -1)),
  ...['F9 F10 F11 F12 |0.5 Print Lock Pause Num', '|0.5 7 8 9 0 - = Backspace:2', 'Z U I O P [ ] Enter:1.49', '|0.25 H J K L : \' # _:1.24', '|0.75 N M , . / Shift:1.75 Ctrl', '|0.75 _:4 Alt:1.5'].flatMap(lean(10.5, 1)),
  [9.25, 3.5, 'Ins'], [9.25, 4.5, 'Del'], [9.25, 6.125, '↑'], [8.25, 7.125, '←'], [9.25, 7.125, '↓'], [10.25, 7.125, '→'],
]);

/** Specks, in the same places every time: numbers from 0 to 1 that look like chance. */
const chance = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const specks = (count, x0, y0, w, h, from = 0) => Array.from({ length: count }, (_, i) => { const n = i + from, big = 0.05 + chance(n * 3 + 2) * 0.05; return { ...flat, x: x0 + chance(n * 3) * w, y: y0 + chance(n * 3 + 1) * h, w: big, h: big, hex: n % 3 ? '#5c626c' : '#d3d7dc', high: 2.5 }; });

export const BOARDS = {
  'nec-apc-h412': {
    size: 'tkl', name: 'NEC APC-H412', by: 'NEC', year: 1989, price: 80, priceAbout: 'for a used one, in 2022',
    kind: 'Full size', note: 'No gap between Control and Alt', gaps: { 1: 1 }, rows: full('Ctrl:1.5 Alt:1.5 _:9 Alt:1.5 Ctrl:1.5'),
    made: 'Plastic', kg: 1.73, mount: 'Switches held in a plate', plate: 'metal plate', angle: 6.4,
    colours: [['Off-White', '#d6d6c7']],
    works: { rim: [21.5, 56, 24.5], lid: 2.6, front: 17, corner: 5, edge: 2, sides: [[0, 3], [8, 1], [8, 0]], seam: 8, port: 0.5,
      extras: [{ ...flat, x: -0.45, y: -0.44, w: 23.9, h: 0.1, hex: '#bcbcae', high: 3 }, { ...flat, x: 19, y: 0.02, w: 4, h: 0.96, hex: '#e2e2d6', high: 3 }, ...[0, 1, 2].map((i) => ({ ...flat, x: 19.18 + i * 1.22, y: 0.22, w: 1.2, h: 0.58, hex: '#5d7470', high: 3.2, inset: 0.15 })), ...lamps(19.3, 0.32, 1.22, 3, '#2f4238')],
      weight: [...groove(undefined, [0.16, 0.09, 0.84, 0.225]), ...foot(0.083, 0.153, 0.07, 0.34, 0.2), ...foot(0.847, 0.917, 0.07, 0.34, 0.2), { x0: 0.47, y0: 0.04, x1: 0.53, y1: 0.15, corner: 0.8, hex: '#2f4a38', finish: 'matte', raise: -1.4, bevel: 0.4 },
        paper(0.435, 0.44, 0.57, 0.56, [{ text: 'APC-H4120', x: 0.36, y: 0.2, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.42, to: 0.7, ink: '#77777c' }, { text: 'NEC', x: 0.2, y: 0.84, size: 0.5 }], '#dfe9ee')],
      feet: bars(19, 14, [0.125, 0.82], [0.875, 0.82]), screws: spots([0.043, 0.06], [0.5, 0.055], [0.957, 0.06], [0.043, 0.935], [0.5, 0.935], [0.957, 0.935]) },
    weight: { name: 'Two metal bars', about: 'One screwed to each end of the plate', hidden: true }, below: 'A gutter to lead the cable out, two fold-out feet and a pale blue label. The weights are inside.',
    takes: ['nec-blue-oval'],
    story: 'NEC made the switches as well, with blue stems shaped like little running tracks. There is a bar of metal on each end of the plate inside, and all it does is weigh something.',
    says: 'The letters are printed so faintly that I had to learn to type properly.',
  },
  'nec-pc-8801-ki': {
    size: 'alice', name: 'NEC PC-8801-KI', by: 'NEC', year: 1983, price: 80, priceAbout: 'what other old NEC ones go for',
    kind: 'M-system, 68 keys', note: 'The halves lean outwards, but are drawn straight', ...MORITA,
    made: 'Plastic', kg: null, mount: null, plate: null, angle: 5,
    colours: [['Ivory', '#d9d0bc']],
    works: { rim: [17, 23, 28.5], lid: 1.8, front: 15, corner: 4, edge: 1.6, sides: [[0, 3], [5, 0.6], [6, 0]], seam: 6, port: 0.85,
      extras: [{ ...flat, x: 14.1, y: -0.95, w: 3.2, h: 0.55, text: 'PC-8801-KI', hex: 'shell', high: 1.9 }],
      weight: [paper(0.4, 0.34, 0.6, 0.52, [{ text: 'PC-8801-KI', x: 0.5, y: 0.26, size: 0.5, ink: '#dcd3c0' }, { art: 'field', from: 0.48, to: 0.72, ink: '#dcd3c0' }, { text: 'NEC', x: 0.5, y: 0.87, size: 0.5, ink: '#dcd3c0' }], '#2c2622')],
      feet: dots(20, ...four(0.09, 0.15)), screws: [] },
    weight: null, below: 'A dark label with a serial number, and big round feet.',
    takes: ['futaba-clicky'],
    story: 'All the vowels are under the left hand and the other letters under the right, so your hands take turns. NEC said Japanese went in twice as fast this way. The ordinary layout won all the same.',
    says: 'My left hand has all the vowels. The right one can only say grr.',
  },
  'sharp-x68000': {
    size: 'tkl', name: 'Sharp X68000', by: 'Sharp and Alps', year: 1987, price: 229, priceAbout: 'for a used one', plain: ['F1', 'F2', 'F3', 'F4'],
    kind: 'Full size, Japanese', note: 'Arrows in a diamond, and a key marked Help', gaps: { 1: 0.3125, 4: -0.5, 5: -0.5 },
    rows: ['Break |0.25 Copy |0.4375 F1:1.1875 F2:1.1875 F3:1.1875 F4:1.1875 F5:1.1875 |0.4375 F6:1.1875 F7:1.1875 F8:1.1875 F9:1.1875 F10:1.1875 |0.625 Kana Roma Code |0.375 Caps_Lock Sign Store Help',
      'Esc 1 2 3 4 5 6 7 8 9 0 - ^ \\ BS |0.625 Home Ins Del |0.375 Clear / * -', 'Tab:1.5 Q W E R T Y U I O P @ [ Enter:1.49 |0.635 PgUp PgDn Undo |0.375 7 8 9 +', 'Ctrl:1.75 A S D F G H J K L ; : ] _:1.24 |1.635 ↑ |1.375 4 5 6 =', '|15.625 ← |1 →',
      'Shift:2.25 Z X C V B N M , . / _ Shift:1.75 |1.625 ↓ |1.375 1 2 3 Enter', '|1.5 Kana XF1:1.25 XF2:1.25 _:3.5 XF3:1.5 XF4:1.25 XF5:1.25 Wide |2.125 Opt1:1.5 Opt2:1.5 |0.375 0 , . _'],
    made: 'Plastic', kg: null, mount: null, plate: null, angle: 7,
    colours: [['Grey', '#a3a7a1'], ['Black', '#252527']],
    works: { rim: [9, 20, 48], lid: 2.2, front: 13, corner: 6, edge: 2.5, sides: [[0, 5, 2, 4], [6, 1, 0.6, 1], [7, 0]], seam: 7, port: 0.3,
      extras: [{ ...flat, x: 0.1, y: -0.85, w: 1.9, h: 0.5, text: 'SHARP', hex: 'shell', high: 2.3 }, { ...flat, x: 2.6, y: -0.55, w: 12.3, h: 0.42, hex: 'shell', high: 2.5 }, { ...flat, x: 1.5, y: 6.5, w: 12.2, h: 0.55, hex: 'shell', high: 2.5 }, { ...flat, x: 20.6, y: 6.5, w: 2.2, h: 0.55, text: 'X68000', hex: 'shell', high: 2.3 }],
      plates: [{ on: 'left', x0: 0.03, x1: 0.115, z0: 0.22, z1: 0.82, finish: 'matte', raise: 0.6 }, { on: 'right', x0: 0.885, x1: 0.97, z0: 0.22, z1: 0.82, finish: 'matte', raise: 0.6 }],
      weight: [...foot(0.145, 0.205, 0.03, 0.17, 0.09), ...foot(0.795, 0.855, 0.03, 0.17, 0.09), { x0: 0.64, y0: 0, x1: 0.745, y1: 0.06, corner: 0.6, hex: '#33343a', finish: 'matte', raise: -1.6, bevel: 0.4 }, ...[0.265, 0.725].map((x) => ({ x0: x - 0.016, y0: 0.965, x1: x + 0.016, y1: 0.99, corner: 0.4, hex: '#33343a', finish: 'matte', raise: -1, bevel: 0.3 })),
        paper(0.41, 0.32, 0.585, 0.58, [{ text: 'SHARP', x: 0.26, y: 0.17, size: 0.5 }, { art: 'field', from: 0.4, to: 0.62, ink: '#b7a493' }, { text: 'MADE IN JAPAN', x: 0.5, y: 0.82, size: 0.5 }], '#b9bcb8')],
      feet: dots(10, [0.085, 0.77], [0.915, 0.77], [0.5, 0.71]), screws: spots([0.125, 0.055], [0.5, 0.055], [0.875, 0.055], [0.04, 0.83], [0.5, 0.83], [0.96, 0.83]).map((s) => ({ ...s, r: 3.2 })) },
    weight: null, below: 'A boxed label full of warnings, two fold-out feet, and a corner for the curly cable to come out of.',
    takes: ['alps-skcl-green'],
    story: 'It came with a home computer that people bought to play arcade games. The mouse plugs into the keyboard, on whichever side suits your hand. The same case hides switches from three different makers.',
    says: 'There is a key marked Help. I have pressed it for years. Nobody comes.',
  },
  'sony-bke-2011': {
    size: 'tkl', name: 'Sony BKE-2011', by: 'Sony and Topre', year: null, price: 400, priceAbout: 'asked for a used one, for parts', takes: ['topre-45'],
    kind: 'Its own kind, 97 keys', note: 'Keys for cutting tape, and a wheel to wind it',
    rows: ['|2.5 *Init Disk |1.75 F5:2 F6:2 F7:2 F8:2 |2 In Out Dur Speed |1.75 Stop Eject Rew FF |0.5', '|16.25 Clear ↑ No Last |2.25 Shtl Jog DMC |1', 'Rec:1.5 1 2 3 4 5 6 7 8 9 0 - = \\ Ret |0.75 ← ↓ → Sum', 'Tab:2 Q W E R T Y U I O P [ ] Enter:1.49 |0.76 7 8 9 +',
      'Ctrl:1.25 FS A S D F G H J K L : \' # _:1.24 |0.76 4 5 6 -', '|0.5 Shift:2.25 Z X C V B N M , . / Thru Shift:1.75 |0.75 1 2 3 Undo', '|5.5 _:6 |4.75 0 00 Enter:2'],
    made: 'Plastic on a metal base', kg: 2.92, kgAbout: 'without its cable', mount: null, plate: null, angle: 5.5,
    colours: [['Dark Grey', '#4b4a47', '#454947']],
    works: { rim: [11.5, 13, 32], lid: 2, front: 20, corner: 3, edge: 2, base: 'metal', sides: [[0, 5, 1, 4], [13, 4, 1, 4], [13, 0]], seam: 13, port: 0.36,
      extras: [{ ...flat, x: 0, y: -0.35, w: 1.9, h: 0.55, text: 'SONY', hex: '#4b4a47', ink: '#d9d8d2', high: 2.1 }, { ...flat, x: -0.35, y: 1.42, w: 16.1, h: 0.09, hex: '#31302e', high: 2.1 }, { ...flat, x: 20.95, y: -0.55, w: 6, h: 8.6, hex: '#232325', high: 2.4 },
        { ...flat, kind: 'knob', x: 22.25, y: 2.8, w: 3.85, h: 3.85, hex: '#1b1b1d', high: 5 }, { ...flat, kind: 'knob', x: 22.92, y: 3.47, w: 2.5, h: 2.5, hex: '#2e2e31', high: 15 }, ...lamps(23.25, 2.3, 0.62, 3, '#2f6b45', 0.22, 0.14, 2.7).map((l, i) => (i === 1 ? { ...l, hex: '#8c2a26' } : l))],
      weight: [{ x0: 0.235, y0: 0.01, x1: 0.487, y1: 0.4, corner: 0.6, hex: '#3b3f3d', finish: 'matte', raise: -1.8, bevel: 0.5 }, { x0: 0.323, y0: 0.24, x1: 0.401, y1: 0.39, corner: 0.6, hex: '#b9b7ad', finish: 'brushed', raise: 1.2, bevel: 0.8 }, { x0: 0.348, y0: 0.12, x1: 0.376, y1: 0.25, corner: 0.8, hex: '#8f867f', finish: 'matte', raise: 1, bevel: 0.8 }],
      feet: dots(19, [0.085, 0.12], [0.915, 0.12], [0.54, 0.44], [0.085, 0.8], [0.915, 0.8]), screws: spots([0.225, 0.43], [0.5, 0.43], [0.52, 0.11], [0.225, 0.8], [0.59, 0.8], [0.955, 0.13], [0.955, 0.8]).map((s) => ({ ...s, r: 1.3 })) },
    weight: null, below: 'A steel tray with five black feet, and a pocket where the cable screws in like a printer cable.',
    story: 'It drove the tape machines in a television edit suite. Every coloured key is a job, and the big wheel winds the tape. Open it up and the circuit board says Topre.',
    says: 'The space bar says All Stop. It makes you think before every word.',
  },
  'nixdorf-softkeys': {
    size: 'tkl', name: 'Nixdorf Softkeys', by: 'Nixdorf', year: 1980, price: 2850, priceAbout: 'asked for a whole one, in 2022', plain: ['F1', 'F2', 'F3', 'F4'],
    kind: 'Full size, German', note: 'Nine wide keys, with a paper strip to name them', gaps: { 1: 0.375 },
    rows: ['*Del / |0.75 F1:1.5 F2:1.5 F3:1.5 |0.5 F4:1.5 F5:1.5 F6:1.5 |0.5 F7:1.5 F8:1.5 F9:1.5 |0.5 Err Line Print ^ R1 R2 R3 R4', '_ _ |0.5 ^ 1 2 3 4 5 6 7 8 9 0 - = Backspace:1.75 |0.5 Page Move Yes |0.5 C % / |0.5 *', '_ _ |0.5 Tab:1.5 Q W E R T Z U I O P [ ] Enter:1.24 |0.51 Copy Wipe No |0.5 7 8 9 |0.5 -',
      '_ _ |0.5 Caps_Lock:1.75 A S D F G H J K L : \' # _ |1.5 ↑ |1.5 4 5 6 |0.5 +', '_ _ |0.5 Shift:1.25 < Y X C V B N M , . - Shift:1.5 ! |0.5 ← Home → |0.5 1 2 3 |0.5 Enter', '_ _ |0.5 Ctrl:1.75 Alt:1.75 _:8 Alt:1.75 _:1.5 |1.5 ↓ |1.5 0:2 , |0.5 _'],
    made: 'Plastic', kg: 1.84, mount: 'Switches straight on the board', plate: 'no plate at all', angle: 7.6,
    colours: [['Grey White', '#d8d5c4']],
    works: { rim: [13, 69, 32], lid: 2.4, front: 20, corner: 6, edge: 2.5, sides: [[0, 5], [10, 0.8], [10, 0]], seam: 10, port: 0.92,
      extras: [{ ...flat, x: 0.5, y: -3.2, w: 5.9, h: 0.95, hex: '#cbc8b6', high: 2.6 }, { ...flat, kind: 'knob', x: 0.85, y: -3.1, w: 0.75, h: 0.75, hex: '#d8d5c4', high: 4 }, ...lamps(1.95, -2.9, 0.87, 5, '#d8d5c4', 0.45, 0.4, 2.8), { ...flat, x: 0.52, y: -3, w: 0.13, h: 0.13, hex: '#2c2c2c', high: 2.8 },
        { ...flat, x: 23, y: -3.2, w: 2.3, h: 0.85, text: 'NIXDORF', hex: '#b23a34', ink: '#efece4', high: 2.8 }, { ...flat, x: 0.1, y: -1.75, w: 25.4, h: 1.35, hex: '#e6ebee', high: 2.6 }, ...[2, 6.9, 11.9, 16.9].map((x, i) => ({ ...flat, x, y: -1.62, w: i ? 0.45 : 0.75, h: 1.08, hex: '#9ba6ac', high: 2.8 })), ...[2.75, 7.35, 12.35].flatMap((x, i) => [0, 1, 2, 3].map((j) => ({ ...flat, x, y: -1.4 + j * 0.22, w: i ? 4.5 : 4.1, h: 0.03, hex: '#9ba6ac', high: 2.75 })))],
      weight: [0.075, 0.925].flatMap((x) => [{ x0: x - 0.02, y0: 0.025, x1: x + 0.02, y1: 0.2, corner: 1, finish: 'matte', raise: -1, bevel: 0.4 }, { x0: x - 0.013, y0: 0.04, x1: x + 0.013, y1: 0.18, form: 'pill', finish: 'matte', raise: 0.8, bevel: 1 }]),
      feet: bars(24, 6, [0.09, 0.93], [0.91, 0.93]), screws: [] },
    weight: null, below: 'Plain plastic, with two little arms that swing down at the back to lift it.',
    story: 'The black switches with milky tops have only been found in Nixdorf keyboards, so collectors call them Nixies. There are over a hundred in here. In 2022 somebody asked 2,750 euros for a whole one.',
    says: 'It is worth more in pieces. I try not to say so in front of it.',
  },
  'marquardt-mini-ergo': {
    size: 'alice', name: 'Marquardt Mini-Ergo', by: 'Marquardt', year: 1993, price: 180, priceAbout: 'new, in 1993',
    kind: 'Ergo, 84 keys', note: 'One piece, with the halves turned 15 degrees apart', ...ERGO,
    made: 'Plastic', kg: 1.66, mount: 'Switches held in a plate', plate: 'metal plate', angle: 5,
    colours: [['Light Grey', '#d3cfc6']],
    works: { rim: [17, 26, 46], lid: 2, front: 15, corner: 26, edge: 2.2, sides: [[0, 4], [6, 0.8], [6, 0]], seam: 6, port: 0.45,
      extras: [{ ...flat, x: 0.2, y: 3.55, w: 0.32, h: 0.17, hex: '#22252a', high: 2.4 }, { ...flat, x: 15.9, y: -0.35, w: 0.32, h: 0.17, hex: '#22252a', high: 2.4 }, { ...flat, x: 17.9, y: -0.35, w: 0.32, h: 0.17, hex: '#22252a', high: 2.4 }],
      weight: [{ x0: 0.09, y0: 0.012, x1: 0.91, y1: 0.075, corner: 0.8, finish: 'matte', raise: -0.8, bevel: 0.4 }, paper(0.38, 0.5, 0.63, 0.67, [{ art: 'lines', gap: 3.6, thick: 0.7, from: 0.32, to: 0.92, ink: '#85838a' }, { text: 'ERGONOMIE', x: 0.72, y: 0.16, size: 0.5 }], '#e4e6e4'), { x0: 0.105, y0: 0.72, x1: 0.133, y1: 0.76, form: 'round', hex: '#eeece6', finish: 'matte', raise: 0.1, bevel: 0.2 }],
      feet: dots(17, [0.13, 0.12], [0.87, 0.12], [0.06, 0.745], [0.94, 0.745]), screws: spots([0.11, 0.045], [0.41, 0.045], [0.89, 0.045], [0.045, 0.64], [0.955, 0.64], [0.5, 0.92]) },
    weight: null, below: 'A long gutter at the back, four grey pads, and a label with a hand giving it a thumbs up.',
    takes: ['marquardt-6184'],
    story: 'The first split keyboard on the mass market, and it got its maker into the news. It lasted about two years, at 300 marks. The halves do not come apart. They only disagree by fifteen degrees.',
    says: 'Both halves are pointing at me. It is a bit like being told off.',
  },
  'fujitsu-libertouch': {
    size: 'tkl', name: 'Fujitsu Libertouch', by: 'Fujitsu', year: 2007, price: 148, priceAbout: 'about, new in Japan',
    kind: 'Full size, Japanese', note: 'FKB8540. The space bar is only 47 mm wide', gaps: { 1: 0.5 },
    rows: [FUNCTIONS, 'Kanji 1 2 3 4 5 6 7 8 9 0 - ^ \\ BS |0.5 Ins Home PgUp |0.5 Num / * -', 'Tab:1.5 Q W E R T Y U I O P @ [ Enter:1.49 |0.51 Del End PgDn |0.5 7 8 9 +', 'Caps_Lock:1.75 A S D F G H J K L ; : ] _:1.24 |4.01 4 5 6 _', 'Shift:2.25 Z X C V B N M , . / _ Shift:1.75 |1.5 ↑ |1.5 1 2 3 Enter', 'Ctrl:1.5 Code Alt:1.5 Muhen:1.5 _:2.5 Henkan:1.5 Kana:1.5 Alt:1.5 Menu Ctrl:1.5 |0.5 ← ↓ → |0.5 0:2 . _'],
    made: 'Plastic', kg: 1.59, mount: 'Springs and sleeves on a membrane', plate: null, angle: 5.4,
    colours: [['Black', '#2c2d2f'], ['White', '#d9dcde']],
    works: { rim: [9, 30, 16], lid: 2, front: 15, corner: 3, edge: 1.8, sides: [[0, 5, 0.6, 1.2], [7, 0.4, 0.6, 0.6], [7, 0]], seam: [[0, 6], [1, 17]], curve: [[0, 0], [0.08, 0.6], [0.3, 4.4], [0.56, 5.4], [0.645, 0], [1, 0]], port: 0.87,
      extras: [{ ...flat, x: 15.2, y: -1.05, w: 3, h: 0.5, text: 'LIBERTOUCH', hex: 'shell', ink: '#d9d7d0', high: 2.1 }, { ...flat, x: 9.1, y: -1, w: 4.1, h: 0.55, hex: '#6c7075', high: 2.1 }, ...lamps(9.9, -0.8, 1.1, 3, '#a9d3a4', 0.16, 0.12, 2.3), { ...flat, x: 18.95, y: -1.25, w: 4.1, h: 2.2, hex: '#65686c', high: 2.05 }, { ...flat, x: 19.01, y: -1.19, w: 3.98, h: 2.08, hex: 'shell', high: 2.15 }],
      plates: [{ on: 'back', x0: 0.33, x1: 0.362, z0: 0.18, z1: 0.42, hex: '#c9cbcc', finish: 'satin' }],
      weight: [...foot(0.062, 0.115, 0.05, 0.31, 0.2), ...foot(0.885, 0.938, 0.05, 0.31, 0.2), ...groove('#17181a', [0.138, 0, 0.15, 0.305], [0.138, 0.285, 0.865, 0.305], [0.853, 0, 0.865, 0.305], [0.798, 0.12, 0.81, 0.305]), paper(0.41, 0.48, 0.585, 0.73, [{ text: 'FKB8540', x: 0.24, y: 0.14, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.28, to: 0.62, ink: '#85838a' }]), ...[0.265, 0.5, 0.735].map((x) => ({ x0: x - 0.014, y0: 0.945, x1: x + 0.014, y1: 0.98, corner: 0.4, hex: '#141416', finish: 'matte', raise: -1, bevel: 0.3 }))],
      feet: bars(22, 6, [0.085, 0.925], [0.915, 0.925]), screws: spots([0.024, 0.055], [0.976, 0.055]) },
    weight: null, below: 'A deep step across the back with a groove for the cable, two fold-out feet and a white label.',
    takes: ['fujitsu-libertouch-switch'],
    story: 'Every key has a small spring in a rubber sleeve. Thirty spare sleeves came in the box, softer and stiffer, so you could set each key by hand. Fujitsu kept it on sale for fourteen years.',
    says: 'My little fingers get the soft ones. They have had a hard life.',
  },
  'symbolics-364000': {
    size: 'tkl', name: 'Symbolics 364000', by: 'Symbolics', year: null, price: 1028, priceAbout: 'for a used one, in 2025', takes: ['micro-switch-sd'],
    kind: 'Its own kind, 88 keys', note: 'Control, Meta, Super and Hyper, on both sides',
    rows: ['Function:2 Escape:2 Refresh:2 Square:2 Circle:2 Triangle:2 Clear_Input:2 Suspend:2 Resume:2 Abort:2', 'Network:2 *: 1 2 3 4 5 6 7 8 9 0 - = ` \\ | Help:2', 'Local:2 Tab:1.5 Q W E R T Y U I O P ( ) Back Page:1.5 Complete:2', 'Select:2 Rub_Out:1.75 A S D F G H J K L ; \' Return:2 Line:1.25 End_:2',
      'Caps_Lock Symbol:1.25 Shift:2 Z X C V B N M , . / Shift:2 Symbol:1.25 Repeat:1.25 Mode_Lock:1.25', 'Hyper Super Meta Ctrl:2 _:8.5 Ctrl:2 Meta Super Hyper Scroll:1.5'],
    made: 'Plastic', kg: null, mount: null, plate: null, angle: 7.5,
    colours: [['Cream', '#dedacb']],
    works: { rim: [36, 43, 68], lid: 3, front: 15, corner: 15, edge: 3.5, sides: [[0, 26, 24, 14], [5, 24, 22, 12], [5, 3, 2, 2], [6, 0.6], [7, 0]], port: 0.12,
      extras: [{ ...flat, x: 15.6, y: -1.35, w: 3.9, h: 0.62, text: 'SYMBOLICS', hex: 'shell', high: 3.1 }],
      weight: [paper(0.43, 0.42, 0.565, 0.52, [{ text: 'SYMBOLICS', x: 0.5, y: 0.24, size: 0.5 }, { text: '364000', x: 0.3, y: 0.74, size: 0.5 }, { art: 'bars', gap: 2.4, thick: 0.9, from: 0.58, to: 0.9, ink: '#c9c6bc' }], '#f0efe9')],
      feet: dots(12, ...four(0.085, 0.14, 0.915, 0.83)), screws: spots([0.17, 0.045], [0.8, 0.045], [0.018, 0.4], [0.982, 0.4], [0.16, 0.9], [0.8, 0.9]).map((s) => ({ ...s, r: 1.9 })) },
    weight: null, below: 'A shallow tray a little smaller than the top, with four black feet and a small label.',
    story: 'Made for computers that ran Lisp, which is a language of brackets, so the brackets need no Shift. Rub Out sits beside the A, where your little finger can reach it. The Space Cadet is its parent.',
    says: 'Brackets, without Shift. There is one I opened in 1986 and never closed.',
  },
  'sgi-granite': {
    size: 'tkl', name: 'SGI Granite', by: 'Silicon Graphics and Alps', year: null, price: 190, priceAbout: 'asked for a used one', takes: ['alps-skcm-cream-damped', 'alps-skcm-black'],
    kind: 'Full size', note: '101 keys, and gaps where the Windows keys went', gaps: { 1: 1 }, rows: full('Ctrl:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Ctrl:1.5'),
    made: 'Speckled plastic', kg: null, mount: 'Switches held in a plate', plate: 'metal plate', angle: 6.5,
    colours: [['Granite', '#a6abb2']],
    works: { rim: [18, 52, 25], lid: 2.4, front: 16, corner: 4, edge: 2, sides: [[0, 4], [8, 1], [8, 0]], seam: 8, port: 0.3,
      extras: [{ ...flat, x: 0.9, y: -1.95, w: 5.1, h: 0.6, text: 'SILICON GRAPHICS', hex: 'shell', high: 2.5 }, { ...flat, x: -0.3, y: -0.28, w: 23.6, h: 0.07, hex: '#8f949c', high: 2.5 }, { ...flat, x: 18.95, y: 0, w: 4.1, h: 1, hex: '#b7bbc0', high: 2.6 }, ...lamps(19.3, 0.72, 1.32, 3, '#39584a', 0.26, 0.1, 2.8), ...specks(64, -0.7, -2.5, 24.4, 2.2), ...specks(12, -0.7, 1.1, 24.4, 0.8, 64), ...specks(36, -0.7, 7.1, 24.4, 1.05, 80)],
      weight: [...foot(0.075, 0.16, 0.055, 0.28, 0.14), ...foot(0.84, 0.925, 0.055, 0.28, 0.14), ...groove('#7f858d', [0.2, 0, 0.212, 0.255], [0.2, 0.23, 0.795, 0.255], [0.783, 0, 0.795, 0.255], [0.488, 0.02, 0.504, 0.255]), paper(0.43, 0.44, 0.57, 0.74, [{ text: 'U.S. AT-101', x: 0.5, y: 0.2, size: 0.5 }, { text: '9500900', x: 0.5, y: 0.36, size: 0.5 }, { art: 'bars', gap: 2.4, thick: 1.1, from: 0.5, to: 0.64 }, { text: 'IRELAND', x: 0.5, y: 0.84, size: 0.5 }], '#c3c6c8')],
      marks: [0.33, 0.45, 0.57, 0.69, 0.81, 0.92].flatMap((y, i) => [{ text: '.      .    .         .  '.repeat(9), x: 0.5 + (i % 3) * 0.013, y, size: 0.5, deep: 0, shade: -1.4 }, { text: '.           .     .      '.repeat(9), x: 0.48 + (i % 2) * 0.03, y: y + 0.05, size: 0.5, deep: 0, shade: 1.3 }]),
      feet: bars(12, 11, [0.125, 0.925], [0.875, 0.925]), screws: spots([0.02, 0.05], [0.598, 0.04], [0.98, 0.05], [0.02, 0.955], [0.5, 0.955], [0.98, 0.955]) },
    weight: null, below: 'Stone all over, even here, with a loop of grooves for the cable and a grey label.',
    story: 'Made to sit in front of a bright blue Indy workstation. The one that came after has the same speckles and rubber domes inside, and sellers mix them up. Look for the letters that lean.',
    says: 'It is not real granite. I know that because I carried it up from the car.',
  },
  'optimus-maximus': {
    size: 'tkl', name: 'Optimus Maximus', by: 'Art. Lebedev Studio', year: 2007, price: 1564, priceAbout: 'new, with every screen working', plain: ['Esc'],
    kind: 'Its own kind, 113 keys', note: 'A tiny screen under each key, but not drawn here', gaps: { 1: 0.3125 },
    rows: ['Esc:2 |0.5 F1 F2 |0.5 F3 F4 |0.5 F5 F6 |0.5 F7 F8 |0.5 F9 F10 |0.5 F11 F12 |0.5 Print Lock Pause', '*P1 P2 |0.5 ` 1 2 3 4 5 6 7 8 9 0 - = Backspace:1.5 |0.5 Ins Home PgUp |0.5 Num / * -', 'P3 P4 |0.5 Tab:1.5 Q W E R T Y U I O P [ ] \\ |0.5 Del End PgDn |0.5 7 8 9 +',
      'P5 P6 |0.75 Caps_Lock:1.5 A S D F G H J K L : \' Enter:2 |3.75 4 5 6 _', 'P7 P8 |0.75 Shift:2 Z X C V B N M , . / Shift:2 |1.75 ↑ |1.5 1 2 3 Enter', 'P9 P10 |0.5 Ctrl:1.5 Code:1.25 Alt:1.25 _:6.5 Code:1.25 Alt:1.25 Ctrl:1.5 |0.5 ← ↓ → |0.5 0:2 . _'],
    made: 'Plastic', kg: null, mount: null, plate: null, angle: 6.5,
    colours: [['White', '#e8e9eb'], ['Black', '#262628']],
    works: { rim: [15, 13, 24], lid: 1.6, front: 16, corner: 2, edge: 1.4, sides: [[0, 4, 3, 0], [3, 1, 0.6, 0], [6, 0]], port: 0.06, curve: [[0, 0], [0.06, 0.4], [0.16, 3.4], [0.78, 11], [0.86, 8], [0.92, 1.2], [0.95, 0], [1, 1.2]],
      extras: [{ ...flat, x: 21.5, y: 0.3, w: 3.3, h: 0.36, text: 'OPTIMUS MAXIMUS', hex: 'shell', high: 1.7 }],
      plates: [...['left', 'right'].map((on) => ({ on, x0: 0.03, x1: 0.97, z0: 0.12, z1: 0.9, hex: '#1e1e20', finish: 'matte' })), ...[[0.04, 0.066], [0.087, 0.113]].map(([x0, x1]) => ({ on: 'back', x0, x1, z0: 0.42, z1: 0.62, hex: '#26262a', finish: 'matte' })), { on: 'back', x0: 0.137, x1: 0.184, z0: 0.48, z1: 0.6, hex: '#26262a', finish: 'matte' }, { on: 'back', x0: 0.893, x1: 0.914, z0: 0.38, z1: 0.66, hex: '#26262a', finish: 'matte' }],
      feet: [...bars(60, 5, [0.16, 0.055], [0.84, 0.055]), ...bars(30, 5, [0.1, 0.965], [0.9, 0.965])], screws: [] },
    weight: null, below: 'Hollow in the middle. It stands on a round lip along the back and its own front edge.',
    takes: ['cherry-ml'],
    story: 'The whole web passed round a drawing of it in 2005, and then waited for years. All 113 screens cost 1,564 dollars. For 462 you could have it with one that worked, in the space bar.',
    says: 'Every key can show anything I like. They show the letters. I was in a hurry.',
  },
};
