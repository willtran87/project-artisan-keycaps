import { CAPS, SHIFT, TAB, TILDE, bars, dots, four, spots } from './boardparts.js';

// Old ones by IBM: beam springs, Model Fs and the odder Model Ms.
const print = (m) => ({ ink: '#2f2e33', deep: 0, shade: 0, ...m }), paper = (x0, y0, x1, y1, marks, hex = '#efece2') => ({ x0, y0, x1, y1, corner: 0.8, hex, finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: marks.map(print) });
const pit = (x0, y0, x1, y1, hex, corner = 0.8) => ({ x0, y0, x1, y1, corner, hex, finish: 'matte', raise: -1.2, bevel: 0.4 }), lump = (x0, y0, x1, y1, hex, corner = 0.8) => ({ x0, y0, x1, y1, corner, hex, finish: 'matte', raise: 0.6, bevel: 0.6 });
const foot = (x0, x1, y0, y1, long) => [pit(x0, y0, x1, y1), lump(x0 + 0.004, y0 + 0.02, x1 - 0.004, y0 + long)];
const flat = { kind: 'badge', over: true, finish: 'matte', inset: 0 };
const line = (x, y, w, h, hex = '#a9a496') => ({ ...flat, x, y, w, h, hex, high: 3.15 });
/** A shallow tray above the keys for a card: a dark edge, and a floor that leaves more of it showing at the top and on the left. */
const tray = (x, y, w, h) => [{ ...flat, x, y, w, h, hex: '#a39e90', high: 3.1 }, { ...flat, x: x + 0.09, y: y + 0.12, w: w - 0.13, h: h - 0.17, hex: 'shell', high: 3.2 }];
/** The raised part round the F keys of a terminal keyboard, as four strips round a hole. */
const bank = (x0, y0, x1, y1, a0, b0, a1, b1, hex) => [[x0, y0, x1 - x0, b0 - y0], [x0, b1, x1 - x0, y1 - b1], [x0, b0, a0 - x0, b1 - b0], [a1, b0, x1 - a1, b1 - b0]].map(([x, y, w, h]) => ({ ...flat, x, y, w, h, hex, high: 4.8 }));

const BEAM = { takes: ['ibm-beam-spring'], mount: 'Switches held in a flat metal plate', plate: 'flat metal plate' };
const F = { takes: ['ibm-model-f'], mount: 'Two curved steel plates and foam', plate: 'steel plate, bent to a curve' }, M = { takes: ['ibm-buckling-spring'], mount: 'Screwed in on its steel plate', plate: 'curved steel plate' };

// The 122 keys of the big terminal keyboards, and the 104 that are left without the number pad.
const PF = [13, 1].map((n) => `|3.5 ${Array.from({ length: 12 }, (_, i) => `PF${n + i}`).join(' ')}`);
const TERMINAL = ['*Attn Clear |0.5 ` 1 2 3 4 5 6 7 8 9 0 - = Backspace:2 |0.5 PA1 PA2 PA3', 'CrSel Jump |0.5 Tab:1.5 Q W E R T Y U I O P [ \\ Return:1.5 |0.5 Back Ins Del', 'ExSel EOF |0.5 Lock:1.75 A S D F G H J K L ; \' } _:1.25 |1.5 ↑', 'Print Play |0.5 Shift:1.25 < Z X C V B N M , . / Shift:2.75 |0.5 ← Rule →', 'Setup Recrd |0.5 Reset:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Enter:1.5 |1.5 ↓'];
const PAD = [' |0.5 _ _ , Space', ' |0.5 7 8 9 Tab', ' |1.5 4 5 6 -', ' |0.5 1 2 3 Enter', ' |1.5 0:2 . _'];
const BATTLESHIP = { rows: [...PF, ...TERMINAL.map((row, i) => row + PAD[i])], gaps: { 2: 1 } };
const HULL = { rim: [35.7, 52, 28], lid: 3, front: 18, angle: 6.5, corner: 7, edge: 3, sides: [[0, 3], [8, 1], [9, 0]] };
const DECK = [...bank(-0.5, -1.6, 21.3, 2.68, 3.42, -0.08, 15.58, 2.08, '#cdcabf'), { ...flat, x: 18.7, y: -0.1, w: 1.15, h: 1.15, text: 'IBM', hex: '#b9bbbd', finish: 'satin', high: 5.1 }];

// The big one with 101 keys.
const full = [['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.5 Print Lock Pause', ''], [`${TILDE} |0.5 Ins Home PgUp`, ' |0.5 Num / * -'], [`${TAB} |0.5 Del End PgDn`, ' |0.5 7 8 9 +'], [CAPS, ' |4 4 5 6 _'], [`${SHIFT} Shift:2.75 |1.5 ↑`, ' |1.5 1 2 3 Enter'], ['Ctrl:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Ctrl:1.5 |0.5 ← ↓ →', ' |0.5 0:2 . _']].map((r) => r.join(''));
const lights = (hex, dot) => [0, 1, 2].flatMap((i) => [{ ...flat, x: 19 + i * 1.33, y: 0.02, w: 1.34, h: 0.96, hex, inset: 0.2 }, { ...flat, x: 19.5 + i * 1.33, y: 0.7, w: 0.3, h: 0.14, hex: dot, high: 3.7 }]);

// Where the two halves of the M15 are parted, seen from above and from below, and a place in either half from its outer side to its inner one.
const GAP = [0.484, 0.507], UNDER = [1 - GAP[1], 1 - GAP[0]];
const left = (u) => 1 - (1 - UNDER[1]) * u, right = (u) => UNDER[0] * u, both = (f) => [left, right].flatMap((at) => f((a, b) => [at(a), at(b)].sort((p, q) => p - q)));

export const BOARDS = {
  'ibm-5251': {
    size: 'tkl', name: 'IBM 5251 Beam Spring', by: 'IBM', year: 1977, price: 1085, priceAbout: 'for a restored one, in 2020', ...BEAM,
    kind: 'Full size, 83 keys', note: 'A key three units wide sits over the number pad',
    rows: ['*Attn Cmd |0.5 ` 1 2 3 4 5 6 7 8 9 0 - = Back:1.75 Field_Back:3 Dup', 'Del_Ins Home |0.5 Tab:1.5 Q W E R T Y U I O P [ \\ Field_Exit:1.25 7 8 9 Field-', 'Print Help |0.5 Lock:1.75 A S D F G H J K L ; \' } _ 4 5 6 Field+', 'Roll_Up Roll_Dn |0.5 Shift:1.25 < Z X C V B N M , . / Shift:1.5 Line 1 2 3 _', '← → |0.5 Reset:2.5 _:8.75 Enter:2.5 0:3 . _'],
    made: 'Plastic top, metal bottom', kg: null, angle: 11,
    colours: [['Off-white', '#d8d3c4']],
    works: { rim: [60, 79, 30], lid: 3, front: 30, corner: 9, edge: 5, sides: [[0, 9, 2, 2], [4, 3.5, 1, 1], [11, 0.4, 0, 0], [15, 0]], seam: 5, base: '#c9c4b5', extras: tray(2.5, -2.9, 14.8, 2.15), feet: dots(15, ...four(0.07, 0.13)), screws: [] },
    weight: null, below: 'A painted metal pan on four feet. The good metal, stamped with crosses, is shut away inside.',
    story: 'It typed for the IBM 5251 terminal. A magnet inside knocks along with every key, and stops when the computer is not taking anything in. Much of this layout went on to the first IBM PC.',
    says: 'It only goes quiet when nobody is listening. I was raised the same way.',
  },
  'ibm-model-f-xt': {
    size: 'tkl', name: 'IBM Model F XT', by: 'IBM', year: 1981, price: 193, priceAbout: 'for a used one', ...F,
    kind: 'Full size, 83 keys', note: 'Ten F keys on the left, and no lights anywhere',
    rows: ['F1 F2 |0.5 Esc 1 2 3 4 5 6 7 8 9 0 - = Back:1.75 Num_Lock:2 Scroll_Lock:2', 'F3 F4 |0.5 Tab:1.5 Q W E R T Y U I O P [ ] |0.25 Enter 7 ↑ 9 -', 'F5 F6 |0.5 Ctrl:1.75 A S D F G H J K L ; \' ` _ ← 5 → +', 'F7 F8 |0.5 Shift:1.25 \\ Z X C V B N M , . / Shift:1.5 * 1 ↓ 3 _', 'F9 F10 |0.5 Alt:2 _:9.75 Caps_Lock:2 0:2 .:2 _'],
    made: 'Plastic on a steel back', kg: 2.9, angle: 6,
    colours: [['Pearl White', '#dcd6c6']],
    works: { rim: [28, 72, 30], lid: 3, front: 20, corner: 5, edge: 3, sides: [[0, 2.5], [9, 1.5], [10, 0]], seam: 4, port: 0.82,
      extras: [{ kind: 'badge', finish: 'matte', x: 16, y: 1, w: 0.25, h: 1, hex: '#17141c', inset: 0, high: -1.5 }, line(-0.4, -0.55, 22, 0.13, '#b9b4a5'), { ...flat, x: -0.25, y: -2.55, w: 1.35, h: 1.35, text: 'IBM', hex: '#c0c2c4', finish: 'satin' }, ...[-2.36, 22.64].map((x) => ({ ...flat, x, y: -3.4, w: 0.97, h: 0.75, hex: '#a89c7c', high: 1 }))],
      weight: [pit(0.015, 0.31, 0.985, 0.345), ...[[0.04, 0.066], [0.934, 0.96]].map(([a, b]) => pit(a, 0.03, b, 0.27, '#8b8472')), ...[0.115, 0.885].map((x) => ({ x0: x - 0.03, y0: 0.12, x1: x + 0.03, y1: 0.26, form: 'round', finish: 'matte', raise: -0.7, bevel: 3 })), ...[0.1, 0.3, 0.5, 0.7, 0.9].map((x) => pit(x - 0.016, 0.915, x + 0.016, 0.94, '#1f1e22', 0.4)), paper(0.42, 0.73, 0.58, 0.87, [{ text: 'MODEL F', x: 0.3, y: 0.24, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.8, from: 0.42, to: 0.95, ink: '#77757a' }], '#d9cfb4')],
      feet: dots(17, [0.18, 0.15], [0.82, 0.15], [0.055, 0.83], [0.945, 0.83]), screws: spots([0.115, 0.19], [0.885, 0.19]) },
    weight: null, below: 'A steel sheet with five slots along the front, four round pads, and feet that swing out at the back.',
    story: 'It came with the first IBM PC, in 1981. Under each key a small paddle tips on a circuit board, and the board can feel it. Enter is tall, thin and one key further away than your finger expects.',
    says: 'There is no light for Caps Lock. You find out WHEN EVERYONE ELSE DOES.',
  },
  'ibm-3278': {
    size: 'tkl', name: 'IBM 3278 Beam Spring', by: 'IBM', year: 1977, price: 1100, priceAbout: 'for a used one, in 2018', ...BEAM,
    kind: 'Terminal, 87 keys', note: 'Twelve PF keys where a number pad would be',
    rows: ['*Attn Clear |0.5 ` 1 2 3 4 5 6 7 8 9 0 - = Back:1.75 |0.5 Dup Mark |0.5 PF1 PF2 PF3', '_ ErInp |0.5 Tab:1.5 Q W E R T Y U I O P [ ] Back_Tab:1.25 |0.5 Ins Del |0.5 PF4 PF5 PF6', 'Blink EOF |0.5 Lock:1.75 A S D F G H J K L ; \' } Line |0.5 ↑ ↓ |0.5 PF7 PF8 PF9', 'Ident Test |0.5 Shift:1.25 < Z X C V B N M , . / Shift:1.5 _ |0.5 ← → |0.5 PF10 PF11 PF12', '|2.5 Reset:2.5 _:9 Alt Enter:2.25'],
    made: 'Cast metal, painted', kg: null, angle: 10,
    colours: [['Off-white', '#d6d2c5']],
    works: { rim: [22, 62, 70], lid: 3, front: 26, corner: 4, edge: 3, sides: [[0, 4], [6, 1], [9, 0]], seam: 4, base: '#8d9094', port: 0.12,
      extras: [{ ...flat, x: 0.05, y: -3.15, w: 23.15, h: 2.45, hex: 'shell', high: 8 }, line(-1.1, -0.62, 25.45, 0.09), ...[2.3, 17.37].map((x) => line(x, 5.02, 0.07, 3.55, '#8a8577')), { ...flat, x: 9.55, y: 5.03, w: 0.75, h: 0.27, hex: '#1c1b1f', high: 3.6 }, ...[2.15, 17.4, 19.9].map((x) => ({ ...flat, x, y: -0.35, w: 0.2, h: 4.45, hex: 'shell', high: 7 }))],
      plates: [0.135, 0.725].map((x) => ({ on: 'front', x0: x, x1: x + 0.003, z0: 0.1, z1: 1, hex: '#8a8577', finish: 'matte' })),
      weight: [lump(0.02, 0.5, 0.98, 0.83, '#9b9ea1'), lump(0.19, 0.02, 0.65, 0.43, '#1f1e22', 1.5), { x0: 0.385, y0: 0.06, x1: 0.455, y1: 0.21, form: 'round', hex: '#e4e2da', finish: 'matte', raise: 0.8 }, paper(0.54, 0.69, 0.625, 0.745, [{ art: 'lines', gap: 3, thick: 0.8, ink: '#77757a' }]), pit(0.17, 0.89, 0.79, 0.945, '#55585d', 0.4), { x0: 0.18, y0: 0.905, x1: 0.78, y1: 0.93, form: 'pill', hex: '#a9adb3', finish: 'brushed', raise: 0.4 }],
      feet: dots(16, [0.13, 0.14], [0.87, 0.14], [0.12, 0.64], [0.88, 0.64]), screws: spots([0.02, 0.05], [0.98, 0.05], [0.02, 0.95], [0.98, 0.95]) },
    weight: null, below: 'Bare cast metal, four black feet and a wide black flap. It looks like part of a lorry.',
    story: 'From the screens of IBM mainframes. The slab in front of the space bar is a door, and the book on what to do when things break lived behind it. Some have a third colour of letters, for a language called APL.',
    says: 'There is a door in the wrist rest, for the manual. I keep biscuits in it.',
  },
  'ibm-displaywriter': {
    size: 'tkl', name: 'IBM Displaywriter', by: 'IBM', year: 1980, price: 1000, priceAbout: 'for a used one, in 2022', ...BEAM,
    kind: 'Full size, 84 keys', note: 'A tray above the keys, for a card of reminders',
    rows: ['*_ _ |16.75 Del Move Line_Adj Spell', '_ _ |0.5 + 1 2 3 4 5 6 7 8 9 0 - = Back:1.75 Index |0.5 End_Fmt Get Page_End _', '_ _ |0.5 Tab:1.5 Q W E R T Y U I O P [ ] Return:1.25', 'Reqst Print |0.5 Lock:1.75 A S D F G H J K L ; \' 3 _ |1.5 ↑ ↓ Find _', 'End Msg |0.5 Shift:1.25 # Z X C V B N M , . / Shift:2.5 |1.5 ← → Go_To _', '|5.5 Code:2 _:5.5 Enter:1.5'],
    made: 'A deep case in two parts', kg: null, angle: 12,
    colours: [['Off-white', '#ddd7c6']],
    works: { rim: [42, 58, 36], lid: 3, front: 30, corner: 9, edge: 5, sides: [[0, 9, 2, 2], [4, 3.5, 1, 1], [11, 0.4, 0, 0], [15, 0]], seam: 4, port: 0.52, extras: tray(2.6, -2.3, 14.9, 3.05),
      weight: [pit(0.004, 0.23, 0.06, 0.65, '#3b3933', 1.5), pit(0.93, 0.27, 0.985, 0.75, '#3b3933', 1.5), lump(0.15, 0.55, 0.205, 0.97), lump(0.75, 0.55, 0.805, 0.97), ...[[0.106, 0.46], [0.86, 0.52]].map(([x, y]) => ({ x0: x - 0.01, y0: y - 0.025, x1: x + 0.01, y1: y + 0.025, form: 'round', hex: '#232227', finish: 'matte', raise: -1, bevel: 0.3 })),
        paper(0.33, 0.11, 0.59, 0.29, [{ art: 'lines', gap: 3, thick: 0.8, from: 0.08, to: 0.92, ink: '#6b5d1e' }], '#e6c93c'), paper(0.632, 0.27, 0.675, 0.48, [{ art: 'lines', gap: 2.4, thick: 1, from: 0.15, to: 0.6 }]), paper(0.71, 0.08, 0.78, 0.42, [{ art: 'bars', gap: 3.4, thick: 0.7, ink: '#6f6d72' }], '#b9b8b2')],
      feet: bars(14, 14, [0.05, 0.1], [0.95, 0.1], [0.05, 0.82], [0.95, 0.82]), screws: spots([0.177, 0.66], [0.778, 0.69], [0.03, 0.1], [0.97, 0.1], [0.03, 0.82], [0.97, 0.82]) },
    weight: null, below: 'Four square feet, a dark opening at each end, and a yellow label with a great deal to say.',
    story: 'It belonged to a word processor, back when that was a machine and not a program. The fronts of the keys say Word Und and Begin Und, for underlining. Inside is a small loudspeaker, most likely to add more click.',
    says: 'It has a key marked Spell. I was hoping for magic. It checks your spelling.',
  },
  'ibm-model-f-122': {
    size: 'tkl', name: 'IBM Model F 122-key', by: 'IBM', year: 1984, price: 295, priceAbout: 'new, in 1984', ...F,
    kind: 'Terminal, 122 keys', note: 'Two rows of F keys, and ten more on the left', ...BATTLESHIP,
    made: 'Plastic on a black metal pan', kg: 4.3, kgAbout: 'says IBM', angle: 6.5,
    colours: [['Pearl White', '#dddbd2']],
    works: { ...HULL, seam: 3, base: '#1f1f22', port: 0.42, extras: DECK,
      weight: [{ x0: 0.005, y0: 0.01, x1: 0.995, y1: 0.075, corner: 1, hex: '#d5d2c7', finish: 'matte', raise: 0.2 }, ...foot(0.022, 0.062, 0.05, 0.38, 0.3).map((p, i) => ({ ...p, hex: i ? '#bdbaae' : '#141317' })), ...foot(0.938, 0.978, 0.05, 0.38, 0.3).map((p, i) => ({ ...p, hex: i ? '#bdbaae' : '#141317' })), { x0: 0.4, y0: 0.16, x1: 0.51, y1: 0.3, form: 'pill', hex: '#29292d', finish: 'matte', raise: 0.8 }, { x0: 0.53, y0: 0.18, x1: 0.62, y1: 0.28, form: 'pill', hex: '#29292d', finish: 'matte', raise: 0.8 },
        paper(0.4, 0.44, 0.6, 0.68, [{ text: 'IBM', x: 0.84, y: 0.3, size: 1 }, { text: 'MODEL F', x: 0.3, y: 0.22, size: 0.5 }, { art: 'bars', gap: 2.4, thick: 1.2, from: 0.56, to: 0.92 }])],
      feet: bars(12, 12, [0.035, 0.93], [0.965, 0.93]), screws: spots([0.17, 0.042], [0.51, 0.042], [0.86, 0.042]) },
    weight: null, below: 'Black stamped metal, a white label, and big feet that fold out to two heights.',
    story: 'People call it the battleship. Every cap is in two pieces, so the top lifts off and you can move the letters about. IBM said it weighs 4.3 kilos. The whole screen that went with it was only 17.',
    says: 'A hundred and twenty-two keys, and I still cannot find the one I want.',
  },
  'ibm-model-f-104': {
    size: 'tkl', name: 'IBM Model F Unsaver', by: 'IBM', year: 1983, price: 1200, priceAbout: 'bid for a used one, in 2022', ...F,
    kind: 'Terminal, 104 keys', note: 'The battleship without its number pad', rows: [...PF, ...TERMINAL], gaps: { 2: 1 },
    made: 'Plastic on a steel pan', kg: null, angle: 6.5,
    colours: [['Pearl White', '#d9d6ca']],
    works: { ...HULL, seam: 3, port: 0.42, extras: [...bank(-0.5, -1.6, 21.5, 2.68, 3.42, -0.08, 15.58, 2.08, '#cdcabf'), DECK[4]],
      weight: [{ x0: 0.012, y0: 0.05, x1: 0.988, y1: 0.985, corner: 2, hex: '#6f6330', finish: 'satin', raise: -0.4 }, { x0: 0.24, y0: 0.055, x1: 0.74, y1: 0.15, corner: 1, hex: '#a08c3c', finish: 'satin', raise: 0.6 }, { x0: 0.395, y0: 0.07, x1: 0.47, y1: 0.13, corner: 0.5, hex: '#19181c', finish: 'matte', raise: -0.6, marks: [{ art: 'bars', gap: 3, thick: 1.4, from: 0.3, to: 0.7, ink: '#b9b6ae' }] },
        ...[[0.03, 0.085], [0.915, 0.97]].flatMap(([a, b]) => [pit(a, 0.03, b, 0.33, '#a9a598'), lump(a + 0.012, 0.09, b - 0.012, 0.31, '#cbc8bb')]), paper(0.36, 0.2, 0.5, 0.33, [{ art: 'grid', gap: 5, thick: 0.7, ink: '#55535a' }]), paper(0.36, 0.42, 0.6, 0.68, [{ text: 'IBM', x: 0.86, y: 0.28, size: 1 }, { text: 'MODEL F', x: 0.3, y: 0.22, size: 0.5 }, { art: 'bars', gap: 2.4, thick: 1.2, from: 0.56, to: 0.92 }])],
      feet: bars(11, 14, [0.03, 0.9], [0.97, 0.9]), screws: spots([0.215, 0.025], [0.77, 0.025]).map((s) => ({ ...s, r: 1.8 })) },
    weight: null, below: 'Steel with a gold and green sheen, like oil on a puddle, a white label and two feet folded into the corners.',
    story: 'IBM had a smaller Model M called the Space Saving Keyboard. A collector looked at this one, which gives up its number pad and is still enormous, and called it the space unsaver. It came out before the battleship.',
    says: 'They took the number pad off to save room. I am still looking for the room.',
  },
  'ibm-model-m-industrial': {
    size: 'tkl', name: 'Model M Industrial', by: 'IBM', year: 1986, price: 420, priceAbout: 'for an old one, never used', ...M,
    kind: 'Full size', note: '101 keys, and a black badge on the right', rows: full, gaps: { 1: 1 },
    made: 'Plastic, round a steel plate', kg: null, angle: 7,
    colours: [['Industrial Grey', '#75766b']],
    works: { rim: [27, 51, 25.5], lid: 3, front: 17, corner: 5, edge: 2.5, sides: [[0, 3], [9, 2], [9, 0]], seam: 9,
      extras: [{ ...flat, x: 21.85, y: -1.45, w: 1.05, h: 0.85, text: 'IBM', hex: '#1b1b1d', ink: '#d5d4cc' }, ...lights('#b4b4a8', '#39423a')],
      weight: [...foot(0.035, 0.085, 0.03, 0.42, 0.13), ...foot(0.915, 0.965, 0.03, 0.42, 0.13), { x0: 0.1485, y0: 0.1145, x1: 0.2215, y1: 0.2855, form: 'round', finish: 'matte', raise: -0.2, bevel: 0.4, marks: [{ art: 'bars', gap: 3.4, thick: 1.7, ink: '#232227', deep: 0.6 }] }, paper(0.375, 0.31, 0.61, 0.56, [{ text: 'IBM', x: 0.85, y: 0.27, size: 1 }, { text: 'MODEL M', x: 0.28, y: 0.24, size: 0.5 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.5, to: 0.92, ink: '#85838a' }])],
      feet: dots(10, [0.05, 0.92], [0.95, 0.92]), screws: spots([0.055, 0.035], [0.36, 0.035], [0.67, 0.035], [0.945, 0.035]).map((s) => ({ ...s, r: 2.8 })) },
    weight: null, below: 'Grey all over, with a white label, a grille for a speaker and two feet that fold out.',
    story: 'The Model M for factories, made to go with the computers IBM built to stand in them. The case is a dark grey with a touch of green. Under the lid it is the same keyboard, and exactly as loud.',
    says: 'It is the only thing I own that looks better dirty.',
  },
  'ibm-model-m122': {
    size: 'tkl', name: 'IBM Model M122', by: 'IBM', year: 1985, price: 295, priceAbout: 'new, in 1988', ...M,
    kind: 'Terminal, 122 keys', note: 'The same 122 keys as the Model F battleship', ...BATTLESHIP,
    made: 'Plastic, round a steel plate', kg: null, angle: 6.5,
    colours: [['Pearl White', '#d9d5c8']],
    works: { ...HULL, seam: 5, base: '#c9c5b8', port: 0.55, extras: DECK,
      weight: [...foot(0.02, 0.06, 0.05, 0.4, 0.32).map((p, i) => (i ? { ...p, hex: '#a29e92' } : { ...p, hex: '#6f6c63' })), ...foot(0.94, 0.98, 0.05, 0.4, 0.32).map((p, i) => (i ? { ...p, hex: '#a29e92' } : { ...p, hex: '#6f6c63' })), pit(0.895, 0.2, 0.928, 0.38, '#4a4842'), lump(0.905, 0.24, 0.918, 0.34, '#b9b6ab', 0.3), paper(0.88, 0.42, 0.935, 0.7, [{ art: 'grid', gap: 4.5, thick: 0.7, ink: '#6b696f' }]),
        paper(0.4, 0.52, 0.6, 0.77, [{ text: 'IBM', x: 0.86, y: 0.28, size: 1 }, { text: 'MODEL M', x: 0.3, y: 0.22, size: 0.5 }, { art: 'bars', gap: 2.4, thick: 1.2, from: 0.56, to: 0.92 }])],
      feet: bars(11, 11, [0.037, 0.94], [0.963, 0.94]), screws: spots([0.17, 0.045], [0.51, 0.045], [0.86, 0.045], [0.022, 0.6], [0.978, 0.6]).map((s) => ({ ...s, r: 2.8 })) },
    weight: null, below: 'Beige plastic, a label with a bar code, and a small grid that shows how to set the tiny switches.',
    story: 'From above nobody can tell it from the Model F one. Turn them over: that is black metal, this is beige plastic. It feels different too. There are thin plastic sheets under the springs, and no circuit board.',
    says: 'PF24 does something. I have not been brave enough to ask what.',
  },
  'ibm-model-m13': {
    size: 'tkl', name: 'IBM Model M13', by: 'IBM and Lexmark', year: 1994, price: 179, priceAbout: 'new, in 1994', ...M,
    kind: 'Full size', note: 'A red stick among the keys works as a mouse', rows: full, gaps: { 1: 1 },
    made: 'Plastic, round a steel plate', kg: 2.3, kgAbout: 'says IBM', angle: 7,
    colours: [['Raven Black', '#29292c'], ['Pearl White', '#d9d7cd']],
    works: { rim: [31.7, 50, 27], lid: 3, front: 16, corner: 4, edge: 2, sides: [[0, 3], [9, 2], [9, 0]], seam: 9, port: 0.3,
      extras: [{ ...flat, x: 1.2, y: -1.95, w: 1, h: 0.95, hex: '#8d9aa6', high: 3.3 }, { ...flat, x: 0.95, y: -1.77, w: 1.5, h: 0.6, text: 'IBM', hex: '#8d9aa6', ink: '#232c3a' }, ...lights('shell', '#5f6a60'), { ...flat, kind: 'knob', x: 6.56, y: 4.79, w: 0.42, h: 0.42, hex: '#c2242c', high: 11.5 }, ...[5.1, 6.85].map((x) => ({ ...flat, x, y: 7.24, w: 1.72, h: 0.72, hex: 'shell', high: 4.2, inset: 0.4 }))],
      weight: [...foot(0.035, 0.085, 0.03, 0.42, 0.13), ...foot(0.915, 0.965, 0.03, 0.42, 0.13), paper(0.385, 0.34, 0.615, 0.56, [{ text: 'M13', x: 0.5, y: 0.45, size: 1 }, { art: 'lines', gap: 4, thick: 0.7, from: 0.68, to: 0.95, ink: '#85838a' }])],
      feet: dots(10, [0.075, 0.905], [0.925, 0.905]), screws: [] },
    weight: null, below: 'A label and two feet that fold out. The cord splits in two, one plug for the keys and one for the stick.',
    story: 'A Model M with a little red stick between G, H and B. Push it and the pointer moves, so your hands never leave the keys. The two mouse buttons are under the space bar. It was still being made in Mexico in 1998.',
    says: 'I have not needed my mouse since 1994. It may have moved out.',
  },
  'ibm-model-m15': {
    size: 'tkl', name: 'IBM Model M15', by: 'Lexmark for IBM', year: 1994, price: 189, priceAbout: 'new, in 1994', takes: ['ibm-buckling-spring'],
    kind: 'Split, 89 keys', note: 'Two halves on a ball joint, drawn side by side', gaps: { 2: 0.25 },
    rows: ['|13 Print Lock Pause |1 Ins Home PgUp', '|1 Esc |0.25 F1 F2 F3 F4 F5 F6 F7 |1.75 F8 F9 F10 F11 F12 |1 Del End PgDn', '|2.25 ` 1 2 3 4 5 6 |1.75 7 8 9 0 - = Backspace:2', '|2.25 Tab:1.5 Q W E R T |1.75 Y U I O P [ ] \\:1.5', '|2.25 Caps_Lock:1.75 A S D F G |1.75 H J K L : \' Enter:2.25', '|1 ↑ |0.25 Shift:2 Z X C V B |2 N M , . / Shift:2 |0.25 ↑', '← ↓ → |0.75 Ctrl Alt _:4 |1.25 _:3.5 Alt Ctrl |1 ← ↓ →'],
    made: 'Plastic', kg: 1.59, kgAbout: 'says IBM', mount: null, plate: null, angle: 5,
    colours: [['Pearl White', '#dad7cc']],
    works: { rim: [13, 11, 36], lid: 2.4, front: 12, corner: 11, edge: 2.5, sides: [[0, 3], [5, 0]], seam: 5, port: 0.4,
      extras: [{ ...flat, x: 9.9, y: -0.6, w: 0.5, h: 9.78, hex: '#0e0d11', high: 2.5 }, { ...flat, kind: 'knob', x: 8.95, y: -1.3, w: 2.45, h: 2.45, hex: 'shell', high: 9 }, { ...flat, x: 1.7, y: -0.05, w: 1.6, h: 0.65, text: 'IBM', hex: 'shell', ink: '#5d76b4', high: 2.5 }, { ...flat, x: 4.8, y: 0.1, w: 2.4, h: 0.8, hex: '#c6c3b7' }, ...[0, 1, 2].map((i) => ({ ...flat, x: 5.05 + i * 0.8, y: 0.55, w: 0.3, h: 0.14, hex: '#39423a', high: 3.2 }))],
      plates: [{ on: 'front', x0: GAP[0], x1: GAP[1], z0: 0, z1: 1, hex: '#0e0d11', finish: 'matte' }, { on: 'back', x0: UNDER[0], x1: UNDER[1], z0: 0, z1: 1, hex: '#0e0d11', finish: 'matte' }],
      weight: [{ x0: UNDER[0], y0: -0.05, x1: UNDER[1], y1: 1.05, corner: 0, hex: '#0e0d11', finish: 'matte', raise: -1, cut: true },
        ...both((at) => [[0.06, 0.16, 0.05, 0.42], [0.84, 0.94, 0.05, 0.42], [0.63, 0.9, 0.9, 0.98]].flatMap(([a, b, y0, y1]) => { const [x0, x1] = at(a, b), in_ = (x1 - x0) * 0.2; return [pit(x0, y0, x1, y1, '#a9a69b'), lump(x0 + in_, y0 + 0.02, x1 - in_, y1 - 0.02, '#e2dfd5')]; })),
        paper(...((x) => [x[0], 0.09, x[1], 0.87])([left(0.79), left(0.2)]), [{ text: 'ERASE-EAZE', x: 0.32, y: 0.08, size: 0.5 }, { art: 'lines', gap: 5, thick: 0.8, from: 0.16, to: 0.64, ink: '#77757a' }, { art: 'lines', gap: 5, thick: 0.8, from: 0.74, to: 0.94, ink: '#77757a' }], '#e9e7df')],
      feet: dots(15, [left(0.06), 0.93], [left(0.95), 0.93], [right(0.06), 0.93], [right(0.95), 0.93]), screws: [] },
    weight: null, below: 'Feet that you set with a screw, and a whole page of instructions stuck on beside them.',
    story: 'A Model M cut in half. The halves turn on a ball at the back, lean like a tent or come right apart, and each has its own arrow keys. One side of the space bar can be a backspace. It was sold for about a year.',
    says: 'Two sets of arrow keys. I still manage to get lost.',
  },
};
