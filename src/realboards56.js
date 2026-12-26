// Tenkeyless customs, part 3: Kira, LZ, Mars, Matrix and Mech27. What the entries mean is explained in realboards.js. No DOM in here.

import { TKL, bars, dots, four, slab, spots, within } from './boardparts.js';

const WKL = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5', WK = 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25';
const small = (list, r = 1.7) => list.map((s) => ({ ...s, r })), rows4 = (xs, ...ys) => small(spots(...ys.flatMap((y) => xs.map((x) => [x, y]))));

/** A shape on the underside, from its corners in shares of the whole underside. */
const shape = (points, more) => { const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]); return { ...within({ x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ...points), corner: 0.1, ...more }; };
/** The same in millimetres from a point, on an underside this wide and deep. */
const at = (W, H, x, y, points, more) => shape(points.map(([a, b]) => [x + a / W, y + b / H]), more);
const box = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];

/** KIRA in plain block letters, 40 mm high, each stroke a bar of brass. */
const KIRA = [box(0, 0, 9, 40), [[9, 19], [25, 0], [37, 0], [19, 21], [38, 40], [26, 40], [9, 23]], box(45, 0, 54, 40),
  [[61, 0], [97, 0], [97, 24], [88, 24], [99, 40], [88, 40], [77, 24], [70, 24], [70, 40], [61, 40]], [[105, 0], [141, 0], [141, 40], [132, 40], [132, 28], [114, 28], [114, 40], [105, 40]]].map((p) => at(357, 135, 0.3, 0.3, p, { hex: '#c9ad5e', finish: 'satin', raise: 0.4 }));
const HOLES = [box(70, 8, 88, 16), box(114, 9, 132, 19)].map((p) => at(357, 135, 0.3, 0.3, p, { finish: 'matte', raise: 0, cut: true }));

/** Half a maple leaf from the tip down, and the other half from it. */
const HALF = [[0, -1], [0.17, -0.66], [0.36, -0.76], [0.27, -0.28], [0.5, -0.52], [0.57, -0.38], [0.88, -0.44], [0.78, -0.18], [0.92, -0.08], [0.48, 0.28], [0.54, 0.44], [0.07, 0.38], [0.07, 0.9]], LEAF = [...HALF, ...HALF.slice(1).reverse().map(([a, b]) => [-a, b])];
const HEX = [[0, -19], [16.5, -9.5], [16.5, 9.5], [0, 19], [-16.5, 9.5], [-16.5, -9.5]];

export const BOARDS = {
  kira80: {
    size: 'tkl', name: 'KIRA80', by: 'thesiscamper', year: 2018, price: 400,
    kind: 'Tenkeyless', note: 'With the Windows keys here, or without', ...TKL(WK, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium, brass or plastic plate', angle: 8,
    colours: [['Poseidon Blue', '#4b4e5b'], ['Grey', '#a9aeb8'], ['Deep Black', '#1c1c1f'], ['Pearl Blue', '#8fa6c2']],
    works: { rim: [4.8, 7.6, 7.8], front: 19, corner: 1.5, edge: 1.5, sides: [[0, 2.5, 5, 5], [9, 0.3, 0.6, 0.6], [11, 0]], seam: -13, port: 0.79,
      weight: [...KIRA, ...HOLES],
      feet: dots(9, [0.035, 0.075], [0.965, 0.075], [0.035, 0.84], [0.965, 0.84]), screws: rows4([0.035, 0.32, 0.68, 0.965], 0.945) },
    weight: { name: 'Matte brass', about: 'Four letters: K, I, R and A' }, below: 'Flat metal with its own name let into it in brass, four letters as tall as a matchbox is wide.',
    story: 'People won a raffle to buy one, and paid. Within weeks it was called off and the money went back. Another shop picked it up that autumn and made it after all. The sides are cut in long facets, like a gem.',
    says: 'I paid for it, got my money back, and paid for it again. It felt cheaper.',
  },
  'lz-cls': {
    size: 'tkl', name: 'LZ CLS', by: 'LZ (LifeZone)', year: 2017, price: 447,
    kind: 'Tenkeyless, winkeyless', note: 'You could have the Windows keys as well', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium or steel plate', angle: 10,
    colours: [['Silver', '#b9bbbf'], ['Gray', '#5b5d63'], ['Black', '#232326']],
    works: { rim: [4.8, 6, 8], front: 19.5, corner: 1.2, edge: 0.7, sides: slab(18.5, 3, 5, 7), seam: -12, port: 0.78,
      weight: [{ x0: 0.1, y0: 0.1, x1: 0.9, y1: 0.54, corner: 0.8, hex: '#cbb072', finish: 'brushed', raise: 0.3 }],
      feet: dots(9, ...four(0.05, 0.13, 0.95, 0.88)), screws: [...rows4([0.045, 0.35, 0.65, 0.955], 0.045, 0.955), ...small(spots([0.18, 0.32], [0.82, 0.32]), 1.6)] },
    weight: { name: 'Brushed brass', about: 'Or steel, if you liked that better' }, below: 'A long brushed brass plate with two screws in it, on a wedge that tips the whole thing up by ten degrees.',
    story: 'CLS is short for classic, and that was the idea: a plain keyboard, done properly. In its box it came to about four kilos. An acrylic layer you could order for the seam let the lights shine out at the sides.',
    says: 'People ask what it does. It does not do anything. That is the classic part.',
  },
  'lz-gh': {
    size: 'tkl', name: 'LZ-GH', by: 'LZ (LifeZone)', year: 2013, price: 340, units: 50,
    kind: 'Tenkeyless, winkeyless', note: 'There was one with the Windows keys too', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium on a steel sheet', kg: 2.3, kgAbout: 'by its drawings', mount: 'The plate hangs on ten small tabs', plate: 'silver aluminium plate', angle: 8.5,
    colours: [['Red', '#9c2230'], ['Black', '#222225'], ['Metal Grey', '#6f747a']],
    works: { rim: [6, 7, 10], front: 19.5, corner: 3.5, edge: 0.9, base: '#b4b7ba', sides: [[0, 0.4], [0.6, 0]], port: 0.82,
      curve: [[0, 0], [0.69, 14], [0.697, 8], [0.715, 3.5], [0.745, 0.8], [0.78, 0], [0.815, 0.8], [0.845, 3.5], [0.863, 8], [0.87, 17.7], [1, 20.3]],
      seam: [[0, 0], [0.69, 0], [0.697, 6.1], [0.715, 11], [0.745, 14.3], [0.78, 15.8], [0.815, 15.7], [0.845, 13.6], [0.863, 9.5], [0.87, 0], [1, 0]],
      weight: [{ x0: 0.02, y0: 0.135, x1: 0.98, y1: 0.31, corner: 1, hex: '#cfd1d3', finish: 'mirror', raise: 1.4 }],
      plates: [{ on: 'back', x0: 0.03, x1: 0.13, z0: 0.12, z1: 0.92, finish: 'matte', text: 'LZ GH', ink: '#17171a' }],
      feet: dots(10, ...four(0.055, 0.222, 0.945, 0.93)), screws: rows4([0.09, 0.36, 0.64, 0.91], 0.05, 0.955) },
    weight: { name: 'A round steel bar', about: 'It holds up the back, and comes off' }, below: 'A sheet of bare steel with a fat round bar across it. Take the bar off, turn it over, and the slope changes.',
    story: 'LZ reworked one of their own cases for the members of Geekhack, and ten dollars of each went to the forum. Turning the bar over takes the slope from 8.5 degrees to 7.3. Fifty were planned, first come, first served.',
    says: 'It has two heights. I changed it once. I had to measure it to see if I had.',
  },
  'lz-87': {
    size: 'tkl', name: 'LZ.87', by: 'LZ (LifeZone)', year: 2012, price: 340, priceAbout: 'what the next LZ cost. These were never sold', units: 3,
    kind: 'Tenkeyless', note: 'No joint to be seen anywhere round the sides', ...TKL(WK, undefined, 0.25),
    made: 'Aluminium', kg: 1.5, kgAbout: 'for the case, the plate and the bar', mount: null, plate: 'aluminium or steel plate', angle: 5.5,
    colours: [['Red on Black', '#a8202b', '#1b1c1f'], ['Gunmetal on Black', '#8e908e', '#1b1c1f']],
    works: { rim: [6.3, 9, 9.5], front: 18.5, corner: 2.5, edge: 0.9, base: '#b9bbbe', sides: [[0, 0.3], [0.5, 0]], port: 0.83,
      curve: [[0, 0], [0.805, 10.7], [0.812, 6], [0.835, 1.6], [0.875, 0], [0.915, 1.6], [0.938, 6], [0.945, 12.6], [1, 13.3]],
      seam: [[0, 0], [0.805, 0], [0.812, 4.8], [0.835, 9.5], [0.875, 11.6], [0.915, 10.5], [0.938, 6.4], [0.945, 0], [1, 0]],
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 1, corner: 2, finish: 'matte', raise: 0.1 }, { x0: 0.02, y0: 0.06, x1: 0.98, y1: 0.19, corner: 1, hex: '#cfd1d3', finish: 'mirror', raise: 1.4 }],
      feet: dots(9, ...four(0.05, 0.125, 0.95, 0.925)), screws: rows4([0.09, 0.36, 0.64, 0.91], 0.965) },
    weight: { name: 'A round steel bar', about: 'There to add some weight, and it does' }, below: 'A flat black sheet, and one thick bar of steel along the back that holds it up and makes it heavier.',
    story: 'The first LZ. LifeZone wanted a metal case, so they drew one, had it cut, and posted every step on a Korean forum. Three were made. The comments turned into a queue for something that was not on sale.',
    says: 'There are three of these. I know where the other two are. We nod.',
  },
  'mars-80': {
    size: 'tkl', name: 'MARS 8.0', by: 'Sylvester', year: 2018, price: 280,
    kind: 'Tenkeyless, winkeyless', note: 'A thin line over the F-row, in a colour you chose', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: 2, kgAbout: 'or up to 2.5 with brass parts', mount: null, plate: 'aluminium or brass plate', angle: 8,
    colours: [['Silver White', '#dfe3e8', '#b2282f'], ['Silver White and Gold', '#dfe3e8', '#bfa06a'], ['Black', '#1f1f22', '#b2282f']],
    works: { rim: [6.5, 16.5, 7.5], front: 19.5, corner: 1.4, edge: 0.7, seam: -14, port: 0.78,
      sides: [[0, 3, 17, 6], [2, 3, 10, 6], [5, 3, 5.5, 6], [9, 3, 2.5, 6], [13, 3, 1.5, 6], [-19, 3, 1.5, 6], [-19, 0], [-17.5, 0]],
      extras: [{ kind: 'badge', x: 0.8, y: -0.5, w: 15.4, h: 0.1, hex: '#b2282f', finish: 'satin', inset: 0, high: 1.6 }, { kind: 'badge', x: 16.55, y: -0.71, w: 1.45, h: 0.52, text: 'MARS', hex: 'shell', finish: 'matte', high: 1.5 }],
      weight: [{ x0: 0.13, y0: 0.25, x1: 0.87, y1: 0.65, corner: 1, finish: 'satin', raise: 0.3, marks: [{ text: 'MARS 8.0', x: 0.64, y: 0.47, size: 1 }] }],
      feet: dots(10, ...four(0.06, 0.24, 0.94, 0.86)), screws: [...rows4([0.03, 0.34, 0.66, 0.97], 0.965), ...rows4([0.06, 0.35, 0.65, 0.94], 0.085), ...small(spots([0.165, 0.45], [0.835, 0.45]), 2.6)] },
    weight: { name: 'Coloured aluminium', about: 'Its name is on it. Brass was 40 dollars more' }, below: 'A coloured plate with its name on it, and a back edge rounded off like a bar of soap.',
    story: 'It was first shown days after Christmas 2017, and people said it looked like somebody else\'s. So the underneath was drawn again, rounder, and that is the one that got made. Top and bottom could be two colours.',
    says: 'Mars is the red one. Mine is white with a red line on it. It is winter there.',
  },
  'matrix-8xv1-0': {
    size: 'tkl', name: 'Matrix 8XV1.0', by: 'Matrix Lab', year: 2016, price: 375, units: 20,
    kind: 'Tenkeyless, 87 keys', note: 'An Fn key after F12, and two small solid blocks',
    ...TKL('Control:1.25 |0.625 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 |0.625 Control:1.25', 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Fn |0.25 Print Lock Pause', 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium plate, cyan or rose gold', angle: 5.3,
    colours: [['Light Gray', '#b8b1ac', '#c8b067'], ['Black', '#3d3d45', '#c8b067'], ['Cyan', '#3fb3b6', '#c8b067'], ['Rose Gold', '#d5a090', '#c8b067'], ['Gray Blue', '#48607f', '#35c9c2'], ['Black Blue', '#272d3b', '#b5303a']],
    works: { rim: [4.6, 7.2, 8], front: 17, corner: 2.6, edge: 0.8, sides: slab(16, 3, 1, 5), port: 0.79,
      extras: [17.36, 17.72, 18.08].map((x) => ({ kind: 'screen', x, y: 3.56, w: 0.07, h: 0.07, inset: 0, hex: '#e9f6ff', high: 1.55 })),
      weight: [{ x0: 0.09, y0: 0.004, x1: 0.93, y1: 0.3, corner: 0.6, finish: 'satin', raise: 0.3, marks: [{ text: '8XV1.0', y: 0.54, size: 1.5 }] }],
      feet: dots(10, ...four(0.045, 0.16, 0.955, 0.87)), screws: [...rows4([0.03, 0.3, 0.52, 0.74, 0.97], 0.045), ...rows4([0.03, 0.32, 0.68, 0.97], 0.955)] },
    weight: { name: 'Brass', about: 'The second ten had cyan or red aluminium' }, below: 'A long plate right up against the back edge, with its name in the middle and the screws going through it.',
    story: 'Ten were made in January 2016 and ten more that June. The key after F12 is a nod to the DK Saver, which its fans call the grandfather of metal keyboards. The three pinprick lights are for Caps, Scroll and power.',
    says: 'F12 thought it was the end of the row. Nobody had told it about the Fn.',
  },
  'matrix-8xv1-2': {
    size: 'tkl', name: 'Matrix 8XV1.2', by: 'Matrix Lab', year: 2016, price: 375, units: 20,
    kind: 'Tenkeyless, winkeyless', note: 'A thin strip of light above the arrows', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'silver aluminium plate', angle: 5.3,
    colours: [['Black Gray', '#43464c', '#c8b067'], ['Light Gray', '#b8b3b0', '#c8b067'], ['Sky Blue', '#7fa3c4', '#c8b067']],
    works: { rim: [4.8, 6, 7.5], front: 17, corner: 2.6, edge: 0.8, sides: slab(16, 3, 1, 5), port: 0.79,
      extras: [{ kind: 'screen', x: 15.33, y: 3.58, w: 2.7, h: 0.08, inset: 0, hex: '#a9c8ff', high: 1.55 }],
      weight: [{ x0: 0.235, y0: 0.004, x1: 0.92, y1: 0.37, corner: 0.6, finish: 'satin', raise: 0.3, marks: [{ text: '8XV1.2', x: 0.8, y: 0.62, size: 1 }] }],
      feet: dots(10, ...four(0.045, 0.16, 0.955, 0.87)), screws: [...rows4([0.03, 0.19, 0.48, 0.72, 0.97], 0.045), ...rows4([0.03, 0.31, 0.67, 0.97], 0.955)] },
    weight: { name: 'Brass', about: 'Set to one side, and on purpose' }, below: 'The brass is not in the middle, and it was meant not to be. Some people love that. Some have to look away.',
    story: 'Hardly anyone knew it was coming, and all twenty went almost at once. Five years on, an owner began to worry about the day its circuit board died, so they had new ones made and sold them to the other worriers.',
    says: 'The weight is not in the middle. Thank you. You are the ninth person to tell me.',
  },
  'matrix-me': {
    size: 'tkl', name: 'Matrix ME', by: 'Matrix Lab', year: 2021, price: 405, priceAbout: 'for the SE. The plain one was 285',
    kind: 'Tenkeyless, winkeyless', note: 'A name badge and a small lamp above the arrows', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: 2.48, kgAbout: 'with its keycaps on', mount: 'Top mount, cushioned with foam', plate: 'aluminium or polycarbonate plate', angle: 8,
    colours: [['Creamy White', '#e4e1d4', '#79726d'], ['Grey Blue', '#75829a', '#c2bfb3'], ['China Red', '#b9323a', '#2a2a2c'], ['Jade Green', '#4c8076', '#c2bfb3'], ['Baby Pink', '#e0a5bb', '#c2bfb3'], ['Chocolate', '#4d3733', '#79726d'], ['Black', '#232325', '#79726d']],
    works: { rim: [8.2, 14, 11.5], front: 19, corner: 6, edge: 1.4, sides: [[0, 2, 2, 2], [2, 0]], seam: [[0, 6], [1, 16]], port: 0.82,
      extras: [{ kind: 'badge', x: 16.36, y: 3.56, w: 1.16, h: 0.48, text: 'ME', hex: '#cf4a2b', finish: 'satin', ink: '#5e1d10' }, { kind: 'screen', x: 17.7, y: 3.56, w: 0.46, h: 0.48, hex: '#dfe9f5' }],
      plates: [{ on: 'back', x0: 0.93, x1: 1, z0: 0.5, z1: 0.68, hex: '#cf4a2b', finish: 'satin' }, { on: 'left', x0: 0, x1: 0.16, z0: 0.48, z1: 0.66, hex: '#cf4a2b', finish: 'satin' }],
      weight: [{ x0: 0.035, y0: 0.11, x1: 0.965, y1: 0.87, corner: 2.5, finish: 'brushed', raise: 0.2 }, { x0: 0.445, y0: 0.23, x1: 0.555, y1: 0.39, corner: 1.5, hex: '#2f4464', finish: 'satin', raise: -0.4, marks: [{ text: 'ME', size: 1, ink: '#d8cfa8' }] }],
      feet: bars(42, 6.5, ...four(0.12, 0.05, 0.88, 0.935)), screws: rows4([0.022, 0.34, 0.66, 0.978], 0.05, 0.935) },
    weight: { name: 'A sheet of aluminium', about: 'Or steel, which adds about 600 grams' }, below: 'One wide sheet with a small badge in it. A magnet holds the badge, so you can swap it for another.',
    story: 'Matrix had made keyboards since 2015, but this was the first of its tenkeyless ones sold outside China. There were 28 colours, and so many extras that the maker said it was starting to feel like selling cars.',
    says: 'People ask what it is called. It is ME. Then we have to start all over again.',
  },
  'mech27-tkl': {
    size: 'tkl', name: 'Mech27-TKL', by: 'Mech27', year: 2016, price: 295,
    kind: 'Tenkeyless, winkeyless', note: 'A clear ring of acrylic runs round the middle', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium and acrylic', kg: null, mount: null, plate: 'aluminium plate', angle: 8,
    colours: [['Gold', '#b58846'], ['Black', '#1f1f21'], ['Silver', '#bfc1c4'], ['Cyan', '#3aa9bd'], ['Light Pink', '#e3b3bd']],
    works: { rim: [6.5, 8.5, 9.5], front: 17.5, corner: 1, edge: 0.6, sides: slab(16.8, 3, 5, 6), port: 0.79,
      plates: ['back', 'front', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.2, z1: 0.39, hex: '#dbe6ea', finish: 'satin' })),
      weight: [...[0.392, 0.5, 0.608].map((x) => at(361, 137, x, 0.31, HEX, { corner: 0.6, hex: '#d8b574', finish: 'satin', raise: 0.5 })), at(361, 137, 0.5, 0.315, LEAF.map(([a, b]) => [a * 12.5, b * 12.5]), { hex: '#a47c40', finish: 'satin', raise: -0.8, cut: true })],
      feet: dots(11, ...four(0.045, 0.12, 0.955, 0.88)), screws: rows4([0.022, 0.35, 0.65, 0.978], 0.045, 0.955) },
    weight: { name: 'Polished brass', about: 'One block. Only three hexagons come through' }, below: 'Three brass hexagons in a row, like a bit of honeycomb. The middle one has a maple leaf cut in it.',
    story: 'It comes from Ottawa, from somebody who signs as 27. Most of the brass is inside, where it says 27-TKL to nobody at all. There are lights under the circuit board, and the acrylic lets them out all the way round.',
    says: 'It is Canadian. I press Enter, and I swear it lets the other keys go first.',
  },
};
