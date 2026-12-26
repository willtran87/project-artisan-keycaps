// Five more real keyboards with the bend in the middle: three Alices, and two that kept the arrow keys.
// Written like those in realboards.js. No DOM in here.
import { bars, dots, four, spots } from './boardparts.js';

/** The joints between the sheets of a stacked case, as thin lines along its walls. `at` are shares of the height. */
const joints = (hex, ...at) => ['back', 'front', 'left', 'right'].flatMap((on) => at.map((z) => ({ on, x0: 0.01, x1: 0.99, z0: z - 0.03, z1: z + 0.03, hex, finish: 'matte' })));
/** An oval as the corners of a piece, in shares of the piece. */
const oval = (n = 28) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return [0.5 + Math.cos(a) / 2, 0.5 + Math.sin(a) / 2]; });
/** The outline of a paw: a wide pad and four toes along the top of it. Seen from the middle of the pad, how far out the furthest of them goes. */
const TOES = [[0.13, 0.36, 0.13, 0.18], [0.36, 0.17, 0.135, 0.17], [0.62, 0.17, 0.135, 0.17], [0.86, 0.34, 0.13, 0.18]], PAD = [0.5, 0.62, 0.44, 0.38];
const PAW = Array.from({ length: 72 }, (_, i) => {
  const a = (i * Math.PI) / 36, dx = Math.cos(a), dy = Math.sin(a), [ox, oy] = PAD;
  const out = ([x, y, w, h]) => { const px = (ox - x) / w, py = (oy - y) / h, ux = dx / w, uy = dy / h, A = ux * ux + uy * uy, B = px * ux + py * uy, D = B * B - A * (px * px + py * py - 1); return D < 0 ? 0 : (-B + Math.sqrt(D)) / A; };
  const r = Math.max(...[PAD, ...TOES].map(out));
  return [ox + dx * r, oy + dy * r];
});
/** A piece inside that paw, whose place is given in shares of the paw. */
const PLACE = { x0: 0.355, y0: 0.13, x1: 0.645, y1: 0.72 };
const onPaw = ([x, y, w, h], more) => { const { x0, y0, x1, y1 } = PLACE, W = x1 - x0, H = y1 - y0; return { x0: x0 + (x - w) * W, x1: x0 + (x + w) * W, y0: y0 + (y - h) * H, y1: y0 + (y + h) * H, points: oval(), corner: 0.2, ...more }; };

/** Dots of solder, which is what you see of a dark circuit board through frosted plastic. */
const solder = [0.13, 0.31, 0.49, 0.67, 0.85].flatMap((y, i) => [{ text: '.  :  '.repeat(19), x: i % 2 ? 0.51 : 0.495, y, size: 1, deep: 0, ink: '#d9d5c6', shade: 0 }, { text: ' .    '.repeat(19), x: i % 2 ? 0.505 : 0.49, y: y + 0.05, size: 0.5, deep: 0, ink: '#b5b1a3', shade: 0 }]);

export const BOARDS = {
  aburaya: {
    size: 'alice', name: 'Aburaya', by: 'Finder Works', year: null, price: 5500, priceAbout: 'asked for a used one in 2023',
    kind: 'Alice', note: 'The old layout, with three keys down the left', tilt: 0.09,
    rows: ['|0.5 !Home |0.25 Esc 1 2 3 4 5 6 |0.5 7 8 9 0 - = Backspace:2 |0.5', '|0.25 !End |0.25 Tab:1.5 Q W E R T |0.875 Y U I O P [ ] \\:1.5 |0.375', '!Del |0.25 Caps_Lock:1.75 A S D F G |1.375 H J K L : \' Enter:2.25 |0.125', '|1 Shift:2.25 Z X C V B |0.75 B N M , . / Shift:1.75 Fn', '|1 Control:1.5 |1.5 Alt:1.5 _:2 Code:1.25 |0.5 _:2.75 Alt:1.5 |2.5 Control:1.5 |0.25'],
    made: 'Aluminium or plastic', kg: 3.2, kgAbout: 'about, for a metal one', mount: 'Plate clamped between two halves', plate: 'aluminium plate',
    colours: [['Green', '#17604c'], ['Clear', '#bfc1cd']],
    works: { angle: 7, rim: [12.5, 8, 12], front: 20, corner: 8, edge: 2.6, sides: [[0, 1.5, 2.5, 4.5], [9, 0]],
      plates: [{ on: 'front', x0: 0.03, x1: 0.97, z0: 0.42, z1: 0.62, hex: '#cdd0ca', finish: 'satin' }],
      weight: [{ x0: 0.408, y0: 0.34, x1: 0.592, y1: 0.68, points: oval(), corner: 0.2, finish: 'matte', raise: 0 }, { x0: 0.422, y0: 0.34, x1: 0.578, y1: 0.58, points: oval(), corner: 0.2, finish: 'matte', raise: 0 }, { x0: 0.442, y0: 0.38, x1: 0.558, y1: 0.54, points: oval(), corner: 0.2, finish: 'matte', raise: 0, marks: [{ text: 'Aburaya', size: 0.5 }] }],
      feet: dots(8, ...four(0.03, 0.075)), screws: spots([0.085, 0.035], [0.27, 0.035], [0.73, 0.035], [0.915, 0.035], [0.08, 0.955], [0.38, 0.97], [0.62, 0.97], [0.92, 0.955]) },
    weight: null, below: 'No weight, only a thick case. In the middle is an oval tub with the name cut into it.',
    story: 'Aburaya is the bathhouse in Spirited Away. The bright line along the front is the edge of the plate, held between the halves. A seller in 2023 knew of three in metal, only one of them still plain green.',
    says: 'It weighs seven pounds. I did not carry it here, I accompanied it.',
  },
  alyssia: {
    size: 'alice', name: 'Alyssia', by: 'Patty and Sneakbox', year: 2023, price: 390, priceAbout: 'without its circuit board',
    kind: 'Alice', note: 'The old layout, in as little case as possible', tilt: 0.09,
    rows: ['|0.5 Esc |0.25 ` 1 2 3 4 5 6 |0.5 7 8 9 0 - = Backspace:2 |0.5', '|0.25 !PgUp |0.25 Tab:1.5 Q W E R T |0.875 Y U I O P [ ] \\:1.5 |0.375', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |1.375 H J K L : \' Enter:2.25 |0.125', '|1 Shift:2.25 Z X C V B |0.75 B N M , . / Shift:1.75 Fn', '|1 Control:1.5 |1.5 Alt:1.5 _:2 Code:1.25 |0.5 _:2.75 Alt:1.5 |2.5 Control:1.5 |0.25'],
    made: 'Aluminium', kg: 1.4, mount: 'O-rings on tabs, or top mount', plate: 'aluminium or polycarbonate plate', angle: 4,
    colours: [['Light Purple', '#a99bcb', '#a99bcb'], ['Black', '#232325', '#232325'], ['Silver', '#c8cacb', '#c8cacb'], ['Dark Red', '#7a1f2d', '#c08358'], ['Pink', '#d9bcc0', '#c4c4c0']],
    works: { rim: [4.6, 6, 6], front: 18.5, corner: 1.6, edge: 0.7, sides: [[0, 1, 0, 2.5], [0.8, 0]], seam: -8,
      plates: [[0.005, 0.48], [0.52, 0.995]].map(([x0, x1]) => ({ on: 'back', x0, x1, z0: 0, z1: 0.64, finish: 'satin' })),
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 0.115, corner: 0.2, finish: 'satin', raise: 0 }],
      feet: bars(42, 6, [0.105, 0.2], [0.895, 0.2], [0.105, 0.9], [0.895, 0.9]).map((f) => ({ ...f, r: 3 })), screws: spots([0.01, 0.03], [0.99, 0.03], [0.01, 0.965], [0.99, 0.965], [0.472, 0.975], [0.528, 0.975]).map((s) => ({ ...s, r: 1.5 })) },
    weight: { name: 'Copper', about: 'Two bent slabs, both on the inside', hidden: true }, below: 'One smooth sheet on four long feet. The strip along the back comes off, and could be copper or steel.',
    story: 'A year and a half of work, and five prototypes. The plate hangs on little rubber rings, or screws to the top, whichever you like. The copper inside is lovely, and you see it once, while you build it.',
    says: 'There is copper in there. Take my word for it, or fetch a screwdriver.',
  },
  'bear-65': {
    size: 'alice', name: 'Bear 65', by: 'Jacky', year: 2020, price: 380,
    kind: 'Alice, with arrows', note: 'An Alice with arrows, and Del out in the corner', tilt: 0.09,
    rows: ['|0.5 Esc |0.25 ` 1 2 3 4 5 6 |0.5 7 8 9 0 - = Backspace:2 |0.75 !Del', '|0.25 !PgUp |0.25 Tab:1.5 Q W E R T |1.125 Y U I O P [ ] \\:1.5 |1.625', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |1.625 H J K L : \' Enter:2.25 |1.375', '|1 Shift:2.25 Z X C V B |1.25 B N M , . / Shift:1.75 ↑ |1', '|1 Control:1.5 |1.5 Alt:1.5 _:2.25 Fn |0.5 _:2.75 Alt:1.5 |2.75 ← ↓ →'],
    made: 'Aluminium, plastic or brass', kg: 2, kgAbout: 'about, or 5 in solid brass', mount: 'Gasket', plate: 'aluminium, brass or plastic plate', angle: 7,
    colours: [['Pink', '#dc9281', '#c39a45'], ['Blue', '#6b8fc9', '#c39a45'], ['E-White', '#e6e3da', '#c39a45'], ['Black', '#232326', '#c39a45'], ['Silver', '#c4c6c9', '#c39a45'], ['Clear', '#d3d0da', '#c39a45'], ['Solid Brass', '#b58d45', '#c39a45']],
    works: { rim: [7, 9, 9], front: 19, corner: 7, edge: 1, sides: [[0, 0.7], [0.7, 0]], seam: -9,
      weight: [{ ...PLACE, points: PAW, corner: 0.4, finish: 'satin', raise: 0.4 },
        ...[[0.15, 0.36], [0.375, 0.185], [0.61, 0.185], [0.845, 0.345]].map(([x, y]) => onPaw([x, y, 0.066, 0.092], { finish: 'satin', raise: 0.7, cut: true })),
        onPaw([0.5, 0.67, 0.33, 0.235], { finish: 'satin', raise: 0.05, bevel: 0.5, cut: true, marks: [{ text: 'Bear', size: 1, deep: -0.4, shade: 1 }] })],
      feet: [[0.04, 0.5], [0.96, 0.5]].map(([x, y]) => ({ x, y, w: 7, h: 78, r: 3.5 })), screws: spots([0.02, 0.05], [0.34, 0.05], [0.66, 0.05], [0.98, 0.05], [0.02, 0.95], [0.29, 0.95], [0.71, 0.95], [0.98, 0.95]) },
    weight: { name: 'Sandblasted brass', about: 'A paw, with four toes' }, below: 'A brass paw as big as your own hand, with its name across the pad. Long feet at both ends.',
    story: 'You could have a bear drawn beside the arrow keys, or leave it off. Everybody got the paw. Ten were cut from solid brass and raffled at 680 dollars, and those weigh five kilos.',
    says: 'It sleeps in a drawer from November to March. You have to respect that.',
  },
  gothic70: {
    size: 'alice', name: 'Gothic70', by: 'WalletBurner', year: 2019, price: 115, priceAbout: 'about, for the whole kit',
    kind: 'Arisu', note: 'An Arisu with more keys squeezed in at both ends', tilt: 0.09,
    rows: ['|0.75 Esc 1 2 3 4 5 6 |0.375 7 8 9 0 - = Backspace:2 |0.25 !PgUp |0.625', '|0.5 Tab:1.5 Q W E R T |0.875 Y U I O P [ ] \\:1.5 |0.25 !PgDn |0.375', '|0.25 Caps_Lock:1.75 A S D F G |1.25 H J K L : \' Enter:2.25 |0.25 !Del |0.25', 'Shift:2.25 Z X C V B |0.75 Fn N M , . / Shift:1.75 |0.25 v↑', 'Control:1.25 Code:1.25 |0.5 Alt:1.5 _:2.25 Fn |0.75 _:2.75 Alt:1.5 |0.75 Control:1.25 |0.25 v← v↓ v→'],
    made: 'Acrylic sheets', kg: 1, kgAbout: 'about, it depends on the case', mount: 'Sheets held by eight screws', plate: 'acrylic or POM plate',
    colours: [['Black', '#1e1e21', '#a19d92'], ['Frosted', '#c6c2b6', '#a19d92'], ['Clear', '#c3cbcb', '#7d8080'], ['White', '#e9e9e6', '#a19d92'], ['Cherry Veneer', '#a4602b', '#a19d92']],
    works: { angle: 3.5, rim: [8, 11, 9], front: 15, corner: 2.5, edge: 0.3, sides: [[0, 0], [0.5, 0]], seam: 3.2, base: 'metal', plates: joints('#6f6a62', 0.24, 0.42, 0.6, 0.78), curve: [[0, 0], [1, 7]],
      weight: [{ x0: 0.03, y0: 0.07, x1: 0.97, y1: 0.93, corner: 3, hex: '#5d5a52', finish: 'matte', raise: -0.3, cut: true, marks: solder }],
      feet: [{ x: 0.12, y: 0.14, w: 17, h: 17, r: 8.5, high: 8 }, { x: 0.86, y: 0.14, w: 17, h: 17, r: 8.5, high: 8 }, ...dots(8, [0.06, 0.9], [0.94, 0.9])], screws: spots([0.018, 0.04], [0.34, 0.04], [0.67, 0.04], [0.982, 0.04], [0.018, 0.955], [0.36, 0.965], [0.69, 0.965], [0.982, 0.955]).map((s) => ({ ...s, r: 2 })) },
    weight: null, below: 'Frosted plastic, with the solder of the circuit board glowing through, and two metal cones for a slope.',
    story: 'No Alice had the keys its maker wanted, so the free Arisu files were opened up and a few added. The first round was to stay open for two weeks or a hundred orders. It shut in about two days.',
    says: 'Every speck of solder shows. I went back and tidied the ones by the window.',
  },
  rukia: {
    size: 'alice', name: 'Rukia', by: 'Jaxxstatic', year: 2019, price: 390,
    kind: 'Alice', note: 'The layout of the first Alice, whose plate fits it', tilt: 0.09,
    rows: ['|0.5 Esc |0.25 ` 1 2 3 4 5 6 |0.5 7 8 9 0 - = Backspace:2 |0.5', '|0.25 !PgUp |0.25 Tab:1.5 Q W E R T |0.875 Y U I O P [ ] \\:1.5 |0.375', '!PgDn |0.25 Caps_Lock:1.75 A S D F G |1.375 H J K L : \' Enter:2.25 |0.125', '|1 Shift:2.25 Z X C V B |0.75 Fn N M , . / Shift:1.75 Fn', '|1 Control:1.5 |1.5 Alt:1.5 _:2 Fn:1.25 |0.5 _:2.75 Alt:1.5 |2.5 Control:1.5 |0.25'],
    made: 'Polycarbonate', kg: null, mount: 'Top mount', plate: 'polycarbonate or carbon fibre plate', angle: 6.5,
    colours: [['Clear', '#c5c7d4', '#cda667'], ['Lilac', '#ab9cc6', '#cda667'], ['Champagne', '#d3bd9c', '#cda667'], ['Blue-Grey', '#66768a', '#cda667']],
    works: { rim: [8.5, 9, 9], front: 18.5, corner: 5.5, edge: 1.6, sides: [[0, 1], [1, 0]], seam: -10, base: '#c5c7d4',
      weight: [{ x0: 0.045, y0: 0.125, x1: 0.955, y1: 0.55, corner: 2, finish: 'satin', raise: 0.3 }],
      feet: dots(8, ...four(0.1, 0.055, 0.9, 0.055).slice(0, 2), [0.06, 0.88], [0.94, 0.88]), screws: spots([0.018, 0.04], [0.35, 0.035], [0.65, 0.035], [0.982, 0.04], [0.018, 0.95], [0.36, 0.965], [0.64, 0.965], [0.982, 0.95]) },
    weight: { name: 'Sandblasted brass', about: 'Mirror polished in the first round' }, below: 'A plain brass plate across the back half, on plastic so thin on colour that the keys show as shadows.',
    story: 'It was called Plastic Alice at first, and was to be made of the slippery stuff that lines truck beds. It came out in polycarbonate instead. The first round stopped at fifty, and the second had no limit.',
    says: 'Yes, plastic. On purpose. I have a short speech about it, if you have a minute.',
  },
};
