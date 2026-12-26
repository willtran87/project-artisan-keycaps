import { TKL, bars, dots, four, slab, spots } from './boardparts.js';

const WKL = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5', SIX = 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25';
const { PI, cos, sin, sqrt } = Math, whole = { x0: 0, y0: 0, x1: 1, y1: 1 }, steps = (n) => Array.from({ length: n + 1 }, (_, i) => i / n);

// Onyx: a piece of a ring round the middle of the underside, which is W by H millimetres. The angles are in degrees, anticlockwise from the right.
const bow = (W, H, r, thick, from, to) => ({ ...whole, corner: 0.8, points: [...steps(24).map((t) => [r + thick / 2, from + (to - from) * t]), ...steps(24).map((t) => [r - thick / 2, to + (from - to) * t])].map(([q, a]) => [0.5 + (q * cos((a * PI) / 180)) / W, 0.5 - (q * sin((a * PI) / 180)) / H]) });

// The Moon: a phase between two tips, `high` above and below its middle, with how far each side bulges to the right, in millimetres.
const phase = (W, H, x, high, left, right) => ({ ...whole, corner: 0.3, points: [...steps(16).map((t) => [right, t * 2 - 1]), ...steps(16).map((t) => [left, 1 - t * 2])].map(([b, t]) => [x + (b * sqrt(1 - t * t)) / W, 0.475 + (high * t) / H]) });
const MOONS = [[0.2, 16.5, 8, 15.7], [0.291, 15.7, 0, 16], [0.391, 15, -7, 13]].flatMap(([x, high, left, right]) => [phase(357.7, 137, x, high, left, right), phase(357.7, 137, 1 - x, high, -right, -left)]);

// TaiChi: the weight ends in a long S from side to side, which is the same upside down.
const HALF = [[0, 0.5], [0.012, 0.36], [0.035, 0.25], [0.07, 0.175], [0.11, 0.13], [0.16, 0.11], [0.22, 0.112], [0.28, 0.14], [0.33, 0.19], [0.38, 0.27], [0.42, 0.355], [0.46, 0.435]];
const CURL = [[0, 0], [1, 0], ...[...HALF, [0.5, 0.5], ...HALF.map(([x, y]) => [1 - x, 1 - y]).reverse()].reverse()].map(([x, y]) => [0.024 + 0.952 * x, 0.042 + 0.89 * y]);
const O = (x, y, r, W, H) => ({ x0: x - r / W, y0: y - r / H, x1: x + r / W, y1: y + r / H, form: 'round' });

export const BOARDS = {
  'matrix-abel': {
    size: 'tkl', name: 'Matrix Abel', by: 'Matrix Lab', year: 2016, price: 285,
    kind: 'Tenkeyless, winkeyless', note: 'Two more keys if you took the other top', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: null, plate: 'green plate', angle: null,
    colours: [['Black', '#212225', '#b3222f'], ['Dark Grey', '#414650', '#b3222f'], ['Silver', '#b7b7bc', '#2f9577'], ['Orange', '#d8694b', '#2f9577'], ['Blue', '#2f4aa0', '#2f9577']],
    works: { angle: 5.5, rim: [8, 12, 10], front: 19, corner: 3.5, edge: 2, plate: '#2c8a74', sides: [[0, 0.8], [0.8, 0]], plates: [{ on: 'back', x0: 0.85, x1: 0.966, z0: 0.24, z1: 0.8, raise: 1.2, finish: 'satin', text: 'ABEL', ink: '#ece8e4' }], feet: dots(10, ...four(0.05, 0.1)), screws: [] },
    weight: null, below: 'Four plain feet and no more to see. The badge with its name on is on the wall at the back.',
    story: 'Matrix Lab sold these to people in China. One buyer there took orders for everyone else, paid, and posted the parcels on. The places were gone before the forum had even approved the announcement.',
    says: 'No, I am not called Abel. The badge does confuse people.',
  },
  'onyx-frl-tkl': {
    size: 'tkl', name: 'Onyx', by: 'funderburker and quaddepos', year: 2021, price: 520,
    kind: 'TKL without an F-row', note: 'Four keys down the left instead of a top row',
    rows: ['F1 |0.25 Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2 |0.25 Ins Home PgUp', 'F2 |0.25 Tab:1.5 Q W E R T Y U I O P [ ] \\:1.5 |0.25 Del End PgDn', 'F3 |0.25 Caps_Lock:1.75 A S D F G H J K L : \' Enter:2.25', 'F4 |0.25 Shift:2.25 Z X C V B N M , . / Shift:2.75 |1.25 ↑', '|1.25 Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5 |0.25 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: 'Gasket', plate: 'aluminium, brass or plastic plate', angle: 7,
    colours: [['Navy Blue', '#27356a', '#27356a'], ['Green', '#3f7a5e', '#3f7a5e'], ['Black', '#1e1e20', '#1e1e20'], ['Silver and Red', '#c4c6cb', '#a32b34'], ['E-White', '#e9e4da', '#e9e4da']],
    works: { rim: [5, 6, 9], front: 17, corner: 3.5, edge: 1.6, base: 'metal', sides: [[0, 1], [1, 0]], weight: [bow(381.5, 110.25, 26.6, 5.4, 59, 210), bow(381.5, 110.25, 26.6, 5.4, 239, 390)].map((p) => ({ ...p, hex: '#d0aa66', finish: 'satin', raise: 0.3 })), feet: dots(9, ...four(0.032, 0.12)), screws: [] },
    weight: { name: 'Brass', about: 'All you see of it is a ring in two halves' }, below: 'A thin ring of brass, cut in two, in the middle of a lot of plain metal. No screws anywhere.',
    story: 'One designer had a layout in mind and wrote to another. The F-row went, and four keys came back as a column on the left. It took the forum two minutes to notice what they were for. Artisans.',
    says: 'They are macro keys. I have never set one up. Look what fits on them, though.',
  },
  'otd-356-2': {
    size: 'tkl', name: 'OTD 356.2', by: 'Eungsam of OTD', year: 2013, price: 300, priceAbout: 'for the 356CL, the one it improves on',
    kind: 'Tenkeyless, winkeyless', note: 'Solid metal where the Windows keys would be', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium or half plastic plate', angle: null,
    colours: [['Bluish Silver', '#a3abc2'], ['Gunmetal Silver', '#a5a39f'], ['Grey Blue', '#666c86']],
    works: { angle: 6, rim: [4.5, 8, 8], front: 18.7, port: 0.78, corner: 2.5, edge: 0.8, sides: slab(17.5, 0.6, 4, 7), seam: -11, extras: [{ kind: 'badge', x: 15.4, y: 3.42, w: 2.7, h: 0.7, text: '356.2', hex: 'shell', over: true }],
      weight: [{ x0: 0.075, y0: 0.1, x1: 0.925, y1: 0.46, corner: 2, hex: '#b89a58', finish: 'satin', raise: 0.2, marks: [{ text: '356.2', x: 0.58, y: 0.4, size: 2 }, { text: 'POWERED BY OTD', x: 0.58, y: 0.78, size: 0.5 }] }],
      feet: dots(10, ...four(0.05, 0.07, 0.95, 0.93)), screws: spots([0.19, 0.28], [0.81, 0.28], [0.35, 0.95], [0.65, 0.95]) },
    weight: { name: 'Bare brass', about: 'On show, held by two screws' }, below: 'A long plate of brass, out where you can see it. The 356CL kept its brass inside the case.',
    story: 'You could not just pay for one. OTD was a Korean forum where taking part earned you points, and this was offered only to members who had plenty. One collector thinks about seventy were made.',
    says: 'Somebody earned this by being helpful for years. Then I bought it from them.',
  },
  'otd-356l': {
    size: 'tkl', name: 'OTD 356L', by: 'Eungsam of OTD', year: 2008, price: 300, priceAbout: 'for the 356CL, which came a year later', units: 60,
    kind: 'Tenkeyless', note: 'All 87 keys, in a nearly flat box', ...TKL(SIX, undefined, 0.25),
    made: 'German aluminium', kg: 1.5, mount: 'Top mount', plate: 'black aluminium plate', angle: null,
    colours: [['Black', '#222225']],
    // The case is flat. Its two tall feet at the back do the tilting.
    works: { angle: 4.5, rim: [4.2, 9, 9], front: 21, port: 0.72, corner: 1, edge: 0.4, sides: [[0, 0.3], [0.3, 0]], seam: 2.5, curve: [[0, 0], [1, 10]],
      marks: [{ text: '356-L', x: 0.79, y: 0.775, size: 2, ink: '#c9cbd0' }, { text: 'LIMITED EDITION 41/60', x: 0.79, y: 0.875, size: 0.5, ink: '#c9cbd0' }],
      feet: [...dots(23, [0.055, 0.17], [0.945, 0.17]).map((f) => ({ ...f, high: 10.5 })), ...dots(8, [0.03, 0.94], [0.97, 0.94])], screws: spots([0.05, 0.035], [0.23, 0.035], [0.415, 0.035], [0.655, 0.035], [0.965, 0.035], [0.35, 0.965], [0.65, 0.965]) },
    weight: null, below: 'Flat black metal, two tall round feet at the back, and its number out of sixty in the corner.',
    story: 'Sixty sets on a Korean forum in March 2008, the first run of its kind there. The controller came out of a Cherry keyboard you already had. One set was lost in the post, which leaves fifty-nine.',
    says: 'If you ever find the one that went missing in the post, ring me first.',
  },
  'dnworks-ryujin': {
    size: 'tkl', name: 'Ryujin', by: 'dnworksco', year: null, price: 2100, priceAbout: 'for one of the extras',
    kind: 'Tenkeyless, winkeyless', note: 'Narrow borders, and nothing written on top', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount, or on a rubber ring', plate: null, angle: 6,
    colours: [['Green', '#46603a']],
    works: { rim: [3.8, 7.5, 8], front: 18.5, corner: 1.5, edge: 0.6, base: '#26332f', sides: [[0, 0.6], [0.6, 0]], seam: 2.5,
      weight: [{ x0: 0.315, y0: 0.33, x1: 0.685, y1: 0.63, corner: 1.5, hex: '#bf9f50', finish: 'satin', raise: -0.5, marks: [{ text: 'RYUJIN', size: 2, deep: -0.6, shade: 0.9 }] }],
      feet: dots(9, ...four(0.045, 0.1, 0.955, 0.9)), screws: spots([0.03, 0.045], [0.345, 0.045], [0.655, 0.045], [0.97, 0.045], [0.03, 0.955], [0.345, 0.955], [0.655, 0.955], [0.97, 0.955]) },
    weight: { name: 'Bare brass', about: 'Its name stands out of it, in Korean on the real one' }, below: 'A window of brass in a dark flat bottom, with the name standing up out of it. It has started to go brown.',
    story: 'The plate can hang from the top half or rest on a rubber ring. From above it is a plain green keyboard and gives nothing away. The extras cost 2,100 dollars each, which does.',
    says: 'That is not what all my keyboards cost. That is what the green one cost.',
  },
  'fox-square-80': {
    size: 'tkl', name: 'SQUARE 80', by: 'FOX and iNETT', year: 2019, price: 420,
    kind: 'Tenkeyless', note: 'Three little square lights over the arrows', ...TKL(SIX),
    made: '6063 aluminium', kg: 3.5, kgAbout: 'as a kit', mount: 'Plate held between the two halves', plate: 'aluminium plate, 4 mm thick', angle: 7,
    colours: [['E-Yellow', '#eda72c', '#232326'], ['E-White', '#e6e7ea', '#232326'], ['Black', '#2b2c30', '#161618'], ['Red', '#a3232c', '#232326']],
    works: { rim: [6.7, 8.7, 8.7], front: 19, corner: 5, edge: 0.8, sides: slab(16.5, 4, 9, 8), seam: -7, extras: [0, 1, 2].map((i) => ({ kind: 'screen', x: 17.32 + i * 0.29, y: 3.86, w: 0.2, h: 0.2, over: true, hex: '#a9dfe8' })),
      weight: [...[[0.06, 0.275], [0.725, 0.94]].map(([x0, x1]) => ({ x0, y0: 0.082, x1, y1: 0.135, corner: 1, finish: 'matte', raise: -0.9 }))],
      marks: [{ text: 'SQUARE', y: 0.19, size: 2.5, deep: -0.8, shade: 0.5, ink: '#1d1d20' }, { text: 'FOX AND INETT 80', y: 0.42, size: 0.5 }],
      feet: dots(9, ...four(0.055, 0.2, 0.945, 0.93)), screws: [] },
    weight: { name: 'Aluminium', about: 'Its letters come up through the case' }, below: 'SQUARE in raised letters, which belong to the weight inside. Two slots at the back let you see more of it.',
    story: 'There were fifty places and a week to take them, and they went in a day. The plate is four millimetres of aluminium, clamped between the two halves, and it has nowhere to go.',
    says: 'Two long sides and two short ones. SQUARE, it says. I let it have that.',
  },
  'eve-taichi-tkl': {
    size: 'tkl', name: 'TaiChi TKL', by: 'EVE', year: 2018, price: 320,
    kind: 'Tenkeyless, winkeyless', note: 'Round edges, and a brass coin by the arrows', ...TKL(WKL, undefined, 0.25),
    made: '6061 aluminium', kg: null, mount: 'Top mount', plate: 'aluminium or brass plate', angle: 7,
    colours: [['Indigo', '#3a5480', '#b3b1aa'], ['Ink Black', '#232428', '#c3c4c6'], ['Red', '#a3262f', '#77767a'], ['Titanium Grey', '#4c4d52', '#252d2a'], ['White', '#e8e8e6', '#2a2a2c']],
    works: { rim: [7, 8, 9], front: 19, corner: 3, edge: 2.6, sides: [[0, 7, 4, 7.5], [-17.2, 7, 4, 7.5], [-17.1, 3.4, 2.4, 3], [-14, 0.9], [-10.5, 0]], extras: [{ kind: 'knob', x: 17.4, y: 4.38, w: 0.74, h: 0.74, hex: '#c8a95f', high: 1.9, inset: 1 }],
      weight: [{ ...whole, points: CURL, corner: 0.2, finish: 'satin', raise: 0.2 }, ...[[0.225, 0.515], [0.775, 0.47]].map(([x, y]) => ({ ...O(x, y, 17, 361.7, 136), hex: '#c2a184', finish: 'satin', raise: 0.2 }))],
      feet: dots(9, ...four(0.055, 0.12, 0.945, 0.86)), screws: [] },
    weight: { name: 'Aluminium and brass', about: 'One half of the sign, and a dot for each half' }, below: 'The case is one half and the weight is the other, with a spot of brass in each. It is the whole underside.',
    story: 'The idea came from taiji, two halves that make one thing. The case and the weight curl round each other underneath, and the same sign is on a brass coin by the arrow keys, small enough to miss.',
    says: 'The top is for typing. The bottom is for calming down afterwards.',
  },
  'eve-moon-tkl': {
    size: 'tkl', name: 'The Moon', by: 'EVE and zzyjayfree', year: 2017, price: 435,
    kind: 'Tenkeyless, winkeyless', note: 'Metal stripes and its name along the back wall', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium or brass plate', angle: 8,
    colours: [['Carbon and Orange', '#38343a', '#c8772f'], ['Silver and Green', '#c4c6ca', '#4f8a66']],
    works: { rim: [5, 10, 8], front: 17, corner: 2.5, edge: 1.4, base: 'metal', sides: [[0, 3, 0.5, 9], [5, 1, 0, 4], [11, 0]], seam: 6, smooth: true, curve: [[0, 0], [0.12, 0.4], [0.4, 4.5], [0.66, 7], [0.84, 2.5], [0.93, 0], [1, 0]],
      plates: [...[[0.015, 0.405], [0.595, 0.985]].map(([x0, x1]) => ({ on: 'back', x0, x1, z0: 0.34, z1: 0.94, finish: 'satin' })), { on: 'back', x0: 0.425, x1: 0.575, z0: 0.4, z1: 0.88, hex: '#cfae6b', finish: 'satin', text: 'MOON', ink: '#3a3138' }],
      weight: [...MOONS, O(0.5, 0.475, 13.5, 357.7, 137)].map((p) => ({ ...p, hex: '#cfae6b', finish: 'satin', raise: -0.3 })),
      feet: dots(9, [0.09, 0.09], [0.36, 0.09], [0.64, 0.09], [0.91, 0.09], [0.06, 0.88], [0.94, 0.88]), screws: spots([0.345, 0.93], [0.655, 0.93]) },
    weight: { name: 'Brass, for 30 dollars more', about: 'The phases of the moon. It came in aluminium' }, below: 'Seven moons in a row, from thin to full to thin again, showing through the bottom of the case.',
    story: 'Two people from the forum drew the logo and the weight, and were offered 200 dollars or half off their own. That is how the phases of the moon got onto the bottom of a keyboard.',
    says: 'The one in the middle is always full. Very dependable, for a moon.',
  },
  'equalz-zer09': {
    size: 'tkl', name: 'Zer0.9', by: 'Equalz', year: 2019, price: 320,
    kind: 'Tenkeyless, winkeyless', note: 'A bright brass plate inside a frosted case', ...TKL(WKL, undefined, 0.25),
    made: 'Frosted polycarbonate', kg: null, mount: 'Top mount', plate: 'mirror brass or plastic plate', angle: 7,
    colours: [['Clear', '#c6d2d8']],
    works: { rim: [6.5, 8, 9], front: 18, corner: 3.5, edge: 1, plate: '#d1a94a', sides: slab(14.5, 2, 8, 8), seam: -9, extras: [{ kind: 'badge', x: 15.4, y: 3.37, w: 2.7, h: 0.66, hex: '#d0ad68', finish: 'satin', text: 'ZER0.9' }],
      weight: [{ x0: 0.33, y0: 0.07, x1: 0.715, y1: 0.4, corner: 3, lean: 4, hex: '#d6e0e5', finish: 'matte', raise: 1 },
        { x0: 0.365, y0: 0.115, x1: 0.555, y1: 0.255, corner: 1, marks: [{ text: 'EQUALZ', size: 1.5, deep: -0.5, shade: 0.9 }] }, { x0: 0.575, y0: 0.115, x1: 0.68, y1: 0.18, corner: 0.8, marks: [{ text: 'ZERO', size: 0.5, deep: -0.5, shade: 0.9 }] },
        { x0: 0.365, y0: 0.295, x1: 0.625, y1: 0.35, corner: 0.8 }, { x0: 0.645, y0: 0.215, x1: 0.68, y1: 0.31, corner: 1 }].map((p) => ({ hex: '#b9a06e', finish: 'satin', raise: 0.2, ...p })),
      feet: dots(9, ...four(0.05, 0.13, 0.95, 0.92)), screws: [] },
    weight: { name: 'Coated brass', about: 'You see it through windows shaped to fit the words' }, below: 'A raised block of frosted plastic with windows cut in it, and brass letters looking out.',
    story: 'It was cut out of solid plastic, not poured into a mould, and then sandblasted until it looked like ice. The brass plate has a mirror coat, so there is a gold light between the keys.',
    says: 'Zero point nine. The last tenth is you, with a soldering iron.',
  },
};
