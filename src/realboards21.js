// Ten Keychrons with plastic in them. What the entries mean is explained in realboards.js. No DOM in here.
import { CAPS, NUMBERS, SHIFT, TAB, TILDE, TKL, dots, four, slab, spots } from './boardparts.js';

/** Something on both sides of the middle. */
const both = (list) => list.flatMap((p) => [p, { ...p, x0: 1 - p.x1, x1: 1 - p.x0 }]);
/** Fold-out feet with a smaller one inside each, shut: how wide and deep the underside is, where the hole starts and how big it is, all in millimetres. */
const legs = (W, H, x, y, w = 25, h = 30) => both([[0, 0, w, h, '#141416', -1.2, 2], [2.2, 2, w - 2.2, h * 0.72, undefined, 0.4, 1], [6, 2, w - 6, h * 0.5, undefined, 0.3, 1]].map(([a, b, c, d, hex, raise, corner]) => ({ x0: (x + a) / W, y0: (y + b) / H, x1: (x + c) / W, y1: (y + d) / H, corner, ...(hex && { hex }), raise, finish: 'matte' })));
/** Rubber pads, each on both sides: where they are in shares, and their size in millimetres. */
const pads = (...at) => at.flatMap(([x, y, w, h]) => [{ x, y, w, h, r: 2.6 }, { x: 1 - x, y, w, h, r: 2.6 }]);
/** The K ones have their socket and two switches on the left, so the wall at the back is plain. */
const onLeft = (hide, ...at) => [{ on: 'back', x0: 0.46, x1: 0.54, z0: 0, z1: 1, hex: hide, finish: 'matte' }, ...at.map(([x0, x1]) => ({ on: 'left', x0, x1, z0: 0.12, z1: 0.42, hex: '#0f0f11', finish: 'matte' }))];
/** Little lights in the case, a few in a row. */
const lights = (y, ...xs) => xs.map((x) => ({ kind: 'badge', x: x - 0.09, y, w: 0.18, h: 0.18, over: true, hex: '#c9ccd2', finish: 'matte' }));
const MAC = 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code:1.25 Alt:1.25 Fn:1.25 Ctrl:1.25';
/** Four screws along the back edge and four along the front. */
const eight = (x, y) => spots(...[x, 0.335, 0.665, 1 - x].flatMap((a) => [[a, y], [a, 1 - y]]));

export const BOARDS = {
  'keychron-k6': {
    size: '65', name: 'Keychron K6', by: 'Keychron', year: 2020, price: 75,
    kind: '65%', note: 'No gaps, and a key just for the lights',
    rows: [`${NUMBERS} Light`, `${TAB} Home`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Fn ← ↓ →'],
    made: 'Plastic', kg: 0.53, kgAbout: 'or 0.66 with the metal frame', mount: null, plate: null, angle: 4,
    colours: [['Black', '#2b2c2f'], ['Aluminium Frame', '#3a3b3f']],
    works: { rim: [4.1, 4.3, 4.4], front: 20, corner: 2, edge: 0.6, sides: slab(16.8, 5, 4, 1), plates: onLeft('#2b2c2f', [0.19, 0.3], [0.38, 0.47], [0.57, 0.68]),
      weight: legs(313, 104, 18, 2), feet: pads([0.034, 0.135, 7, 18], [0.075, 0.92, 21, 5.5]), screws: [] },
    weight: null, below: 'Plain plastic, a rubber pad in each corner, and two feet that fold out to two different heights.',
    story: 'Its feet fold out to two heights. Keychron tried that here first, then gave it to the bigger ones. The metal frame was extra, and only goes round the edge. It adds 134 grams, and the bottom stays plastic.',
    says: 'I reach for Backspace and I get the lights. My mistakes are very festive.',
  },
  'keychron-k8': {
    size: 'tkl', name: 'Keychron K8', by: 'Keychron', year: 2020, price: 80,
    kind: 'Tenkeyless', note: 'A microphone key, and a key for the lights',
    ...TKL(MAC, 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Mic Light', 0.1875),
    made: 'Plastic', kg: 0.74, kgAbout: 'or 0.89 with the metal frame', mount: 'Tray mount', plate: null, angle: 3.3,
    colours: [['Black', '#2b2c2f'], ['Aluminium Frame', '#3a3b3f']],
    works: { rim: [3.6, 2.6, 2.6], front: 24, corner: 2, edge: 0.6, sides: slab(18.6, 5, 4, 1), plates: onLeft('#2b2c2f', [0.16, 0.26], [0.33, 0.41], [0.5, 0.59]), extras: lights(3.55, 15.75, 16.75, 17.75),
      weight: legs(355, 123, 20, 2), feet: pads([0.032, 0.12, 7, 18], [0.05, 0.93, 16, 7]), screws: [] },
    weight: null, below: 'Fold-out feet with a smaller pair inside them, and two fat rounded pads at the front.',
    story: 'Between Print and the light bulb is a key with a microphone on it, for talking to the computer. The ones before it had thin strips for rubber feet. These are fatter and rounder, and it slides about less.',
    says: 'I pressed the microphone key once. My phone answered from the kitchen.',
  },
  'keychron-k3-pro': {
    size: '75', name: 'Keychron K3 Pro', by: 'Keychron', year: 2022, price: 95, takes: ['gateron-ks-33-low-profile-red', 'gateron-ks-33-low-profile-brown', 'gateron-ks-33-low-profile-blue'],
    kind: '75%, low profile', note: 'Half-height keys, and hardly any case',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Del Light', `${TILDE} PgUp`, `${TAB} PgDn`, `${CAPS} Home`, `${SHIFT} Shift:1.75 ↑ End`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl ← ↓ →'],
    made: 'Plastic in an aluminium frame', kg: 0.525, mount: 'Tray mount', plate: null, angle: null,
    colours: [['Black', '#2a2b2e'], ['Shell White', '#e6e3dc']],
    works: { rim: [1.4, 1.4, 1.4], lid: -0.6, front: 12.3, angle: 1.5, corner: 3, edge: 0.5, sides: [[0, 3], [2.5, 0.4], [3, 0]], seam: 3, base: '#232427', port: 0.12,
      weight: legs(308, 117, 22, 5, 24, 26), feet: pads([0.045, 0.14, 7, 18], [0.07, 0.92, 21, 5.5]).concat([{ x: 0.5, y: 0.92, w: 21, h: 5.5, r: 2.6 }]), screws: [] },
    weight: null, below: 'A thin plastic tray with rubber pads, and little feet that fold out to two heights.',
    story: 'The case is 306 millimetres wide, and the keys take up nearly all of it. It needs its own short switches, and on the cheaper ones they were soldered in, so you chose once and lived with it.',
    says: 'I lost it for a day once. It was under a magazine.',
  },
  'keychron-k4-v2': {
    size: 'tkl', name: 'Keychron K4 V2', by: 'Keychron', year: null, price: 80,
    kind: '96%', note: 'A number pad, no gaps, and a 0 one key wide',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Del Home End PgUp PgDn Light', `${TILDE} Num / * -`, `${TAB} 7 8 9 +`, `${CAPS} 4 5 6 _`, `${SHIFT} Shift:1.75 ↑ 1 2 3 Enter`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl ← ↓ → 0 . _'],
    made: 'Plastic', kg: 0.77, kgAbout: 'or 0.93 with the metal frame', mount: null, plate: null, angle: 4.2,
    colours: [['Black', '#2b2c2f'], ['Aluminium Frame', '#3a3b3f']],
    works: { rim: [4.5, 4.8, 4.9], front: 21.5, corner: 2, edge: 0.6, sides: slab(18.2, 5, 4, 1), plates: onLeft('#2b2c2f', [0.13, 0.25], [0.31, 0.4], [0.48, 0.58]),
      weight: legs(371, 124, 20, 3), feet: pads([0.03, 0.14, 7, 18], [0.06, 0.93, 21, 5.5]), screws: [] },
    weight: null, below: 'Plain plastic that slopes down to the front, four rubber pads, and two feet that fold out.',
    story: 'Keychron\'s own tenkeyless is 355 millimetres wide. This is 371, and has a number pad as well. They got there by taking out every gap, so the arrows run straight into the numbers with nothing in between.',
    says: 'I went for the right arrow and typed a nought. I now owe somebody ten times as much.',
  },
  'keychron-k10': {
    size: 'tkl', name: 'Keychron K10', by: 'Keychron', year: 2021, price: 80,
    kind: 'Full size', note: 'All 104 keys, where you expect them', gaps: { 1: 0.1875 },
    rows: ['Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Mic Light', `${TILDE} |0.25 Ins Home PgUp |0.25 Num / * -`, `${TAB} |0.25 Del End PgDn |0.25 7 8 9 +`, `${CAPS} |3.5 4 5 6 _`, `${SHIFT} Shift:2.75 |1.25 ↑ |1.25 1 2 3 Enter`, `${MAC} |0.25 ← ↓ → |0.25 0:2 . _`],
    made: 'Plastic', kg: 0.895, kgAbout: 'or 1.08 with the metal frame', mount: null, plate: null, angle: 3.3,
    colours: [['Black', '#2b2c2f'], ['Aluminium Frame', '#3a3b3f']],
    works: { rim: [3.2, 2.8, 2.8], front: 24, corner: 2, edge: 0.6, sides: slab(18.6, 5, 4, 1), plates: onLeft('#2b2c2f', [0.16, 0.26], [0.33, 0.41], [0.5, 0.59]), extras: lights(0.3, 19, 20, 21, 22),
      weight: legs(435, 124, 22, 3), feet: pads([0.027, 0.14, 7, 18], [0.045, 0.93, 18, 7]).concat([{ x: 0.5, y: 0.93, w: 18, h: 7, r: 2.6 }]), screws: [] },
    weight: null, below: 'A long sheet of black plastic, with rubber pads and two feet that fold out.',
    story: 'It has the same 4000 milliamp-hour battery as the little K6, and 36 more keys to spend it on. Nothing has been moved, shrunk or hidden under Fn. The space over the number pad is left for four small lights.',
    says: 'It is wireless, so I could move it anywhere. There is nowhere else it fits.',
  },
  'keychron-k7': {
    size: '65', name: 'Keychron K7', by: 'Keychron', year: 2021, price: 85, takes: ['gateron-ks-33-low-profile-red', 'gateron-ks-33-low-profile-brown', 'gateron-ks-33-low-profile-blue'],
    kind: '65%, low profile', note: '22 millimetres high, with its keycaps on',
    rows: [`${NUMBERS} Del`, `${TAB} Home`, `${CAPS} PgUp`, `${SHIFT} Shift:1.75 ↑ PgDn`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Fn ← ↓ →'],
    made: 'Plastic in an aluminium frame', kg: 0.35, mount: 'Tray mount', plate: null, angle: 2.9,
    colours: [['Black', '#2a2b2e']],
    works: { rim: [1.4, 1.4, 1.4], lid: -0.6, front: 12.3, angle: 1.5, corner: 3, edge: 0.5, sides: [[0, 3], [2.5, 0.4], [3, 0]], seam: 3, base: '#232427', port: 0.12,
      weight: legs(308, 98, 22, 5, 24, 26), feet: pads([0.045, 0.17, 7, 18], [0.07, 0.91, 21, 5.5]).concat([{ x: 0.5, y: 0.91, w: 21, h: 5.5, r: 2.6 }]), screws: [] },
    weight: null, below: 'Five rubber pads on thin black plastic, and small feet that fold out to two heights.',
    story: 'Keychron showed how thin it was by standing an American quarter next to it. The coin was taller. It weighs about as much as a can of drink, and there is still a battery in there.',
    says: 'At the airport they asked me which half of it was missing.',
  },
  'keychron-c3-pro': {
    size: 'tkl', name: 'Keychron C3 Pro', by: 'Keychron', year: 2023, price: 35,
    kind: 'Tenkeyless', note: 'Three little lights over the arrows',
    ...TKL(MAC, 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Lock Pause', 0.25),
    made: 'Plastic', kg: 0.91, mount: 'Gasket', plate: 'steel plate', angle: 4,
    colours: [['Black', '#29292c']],
    works: { rim: [8.4, 9.2, 9.6], front: 20.6, angle: 3.9, corner: 4, edge: 1.8, sides: [[0, 2, 1.5, 1.5], [2, 0]], extras: lights(3.66, 15.75, 16.75, 17.75),
      plates: [{ on: 'back', x0: 0.46, x1: 0.54, z0: 0, z1: 1, finish: 'matte' }, { on: 'back', x0: 0.488, x1: 0.512, z0: 0, z1: 0.24, hex: '#0d0d0f', finish: 'matte' }, { on: 'left', x0: 0.07, x1: 0.13, z0: 0, z1: 0.26, hex: '#0d0d0f', finish: 'matte' }, { on: 'right', x0: 0.87, x1: 0.93, z0: 0, z1: 0.26, hex: '#0d0d0f', finish: 'matte' }],
      weight: [{ x0: 0.004, y0: 0.075, x1: 0.996, y1: 0.125, corner: 0.5, hex: '#17171a', raise: -1.4, finish: 'matte' }, { x0: 0.488, y0: 0, x1: 0.512, y1: 0.12, corner: 0.5, hex: '#17171a', raise: -1.4, finish: 'matte' }, ...legs(364.5, 138, 34, 20, 30, 32)],
      feet: pads([0.06, 0.265, 11, 27], [0.06, 0.93, 27, 9]), screws: [] },
    weight: null, below: 'A groove for the cable, which can come out at the back or at either side, and big rubber pads.',
    story: 'Thirty-five dollars, for a gasket mount, a steel plate and keys you can reprogram. Something had to go, and it was the sockets. On the first ones the switches were soldered in, so you got what you picked.',
    says: 'It cost less than the cable on that one over there.',
  },
  'keychron-v1': {
    size: '75', name: 'Keychron V1', by: 'Keychron', year: 2022, price: 95,
    kind: '75%', note: 'A knob, and arrows a quarter key low',
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Del', `${TILDE} |0.25 PgUp`, `${TAB} |0.25 PgDn`, `${CAPS} |0.25 Home`, `${SHIFT} Shift:1.75 |0.25 v↑`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code Fn Ctrl |0.25 v← v↓ v→'], gaps: { 1: 0.25 },
    made: 'Plastic', kg: 0.97, mount: 'Tray mount', plate: 'steel plate', angle: 3.5,
    colours: [['Carbon Black', '#262628'], ['Frosted Black', '#434447'], ['Shell White', '#e8e4db']],
    works: { rim: [9.4, 14.1, 10.8], front: 17.9, angle: 3, corner: 2, edge: 0.7, sides: [[0, 2.5, 2, 2], [3, 0]], seam: -11, port: 0.13, extras: [{ kind: 'knob', x: 15.25, y: 0, w: 1, h: 1, hex: '#2c2c2f', high: 13 }],
      weight: legs(328.5, 148.7, 30, 14, 28, 30), feet: pads([0.055, 0.2, 9, 24], [0.075, 0.9, 24, 9]), screws: eight(0.054, 0.035) },
    weight: null, below: 'Plain plastic, eight screws along the edges, and two feet that fold out to two heights.',
    story: 'It is the metal Q1 again, in plastic: the same keys in the same places, for about fifty dollars less. The frosted ones are see-through, so you can count the screws from the front, and the lights leak out all round.',
    says: 'I told everybody it was a Q1. Then somebody picked it up.',
  },
  'keychron-v4': {
    size: '60', name: 'Keychron V4', by: 'Keychron', year: 2022, price: 80,
    kind: '60%', note: 'As plain as they come, so any keyset fits', rows: [NUMBERS, TAB, CAPS, `${SHIFT} Shift:2.75`, 'Ctrl:1.25 Alt:1.25 Code:1.25 _:6.25 Code:1.25 Fn:1.25 Fn:1.25 Ctrl:1.25'],
    made: 'Plastic', kg: 0.73, mount: 'Tray mount', plate: 'steel plate', angle: 3.5,
    colours: [['Carbon Black', '#262628'], ['Frosted Black', '#434447']],
    works: { rim: [9, 11.2, 10.6], front: 19.5, angle: 3, corner: 2, edge: 0.7, sides: [[0, 2.5, 2, 2], [3, 0]], seam: -11, port: 0.13,
      weight: legs(303.9, 117.1, 28, 12, 28, 30), feet: pads([0.055, 0.22, 9, 24], [0.075, 0.88, 24, 9]), screws: eight(0.05, 0.045) },
    weight: null, below: 'Eight small screws, four rubber pads, and two feet that fold out to two heights.',
    story: 'It comes with a screwdriver, an Allen key and some spare screws, because you are meant to take it apart. Inside are a steel plate and a silicone pad, which is how a small plastic keyboard gets to 730 grams.',
    says: 'I was told sixty per cent was plenty. I was told by somebody with arrow keys.',
  },
  'keychron-v6': {
    size: 'tkl', name: 'Keychron V6', by: 'Keychron', year: 2022, price: 90,
    kind: 'Full size', note: 'A knob, and four keys over the number pad', gaps: { 1: 0.25 },
    rows: ['Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |1.5 Print Mic Light |0.25 M1 M2 M3 M4', `${TILDE} |0.25 Ins Home PgUp |0.25 Num / * -`, `${TAB} |0.25 Del End PgDn |0.25 7 8 9 +`, `${CAPS} |3.5 4 5 6 _`, `${SHIFT} Shift:2.75 |1.25 ↑ |1.25 1 2 3 Enter`, `${MAC} |0.25 ← ↓ → |0.25 0:2 . _`],
    made: 'Plastic', kg: 1.35, mount: 'Tray mount', plate: 'steel plate', angle: 3.5,
    colours: [['Carbon Black', '#262628'], ['Frosted Black', '#434447']],
    works: { rim: [9.6, 11, 10.5], front: 19.4, angle: 3, corner: 2, edge: 0.7, sides: [[0, 2.5, 2, 2], [3, 0]], seam: -11, port: 0.1, extras: [{ kind: 'knob', x: 14, y: 0, w: 1, h: 1, hex: '#2c2c2f', high: 13 }],
      weight: legs(447.9, 140.6, 32, 14, 28, 30), feet: pads([0.04, 0.2, 9, 24], [0.055, 0.9, 24, 9]), screws: eight(0.043, 0.04) },
    weight: null, below: 'A great deal of flat black plastic, eight screws, and two feet that fold out.',
    story: 'To make room for the knob, the gaps between the F keys were squeezed until a space opened up over Backspace. The number pad got four more keys on top as well. It is 448 millimetres long, so measure the desk first.',
    says: 'There are 108 keys on it. None of them is a pound sign. I have looked.',
  },
};
