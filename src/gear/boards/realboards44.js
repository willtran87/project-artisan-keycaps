// Real keyboards: ones from an ordinary shop, with a box and a name on it, from the years when that was how most
// people met a mechanical keyboard. The shape of an entry is explained in realboards.js. No DOM in here.
import { CAPS, SHIFT, TAB, TILDE, TKL, bars, spots, within } from './boardparts.js';

const BLACK = '#141316', PRINT = { deep: 0, shade: 0 }, PALE = '#d9d9da', INK = '#29272e';
const WIN = 'Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Menu:1.25 Ctrl:1.25';
const TOP = 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Lock Pause |4.25', PAD = '|0.25 Num / * -';
/** A full-size one, which is the same nearly everywhere but for its bottom row. */
const FULL = (bottom, { top = TOP, one = TILDE, two = TAB, four = `${SHIFT} Shift:2.75`, gap = 0.5 } = {}) => ({
  rows: [top, `${one} |0.25 Ins Home PgUp ${PAD}`, `${two} |0.25 Del End PgDn |0.25 7 8 9 +`, `${CAPS} |3.5 4 5 6 _`, `${four} |1.25 ↑ |1.25 1 2 3 Enter`, `${bottom} |0.25 ← ↓ → |0.25 0:2 . _`], gaps: { 1: gap },
});

/** A foot that folds out, lying in its well. */
const flip = (x0, x1, y0, y1, hex = '#26262a') => [
  { x0, y0, x1, y1, corner: 0.6, hex: BLACK, finish: 'matte', raise: -1.2, bevel: 0.4 },
  { x0: x0 + 0.006, y0: y0 + 0.012, x1: x1 - 0.006, y1: y1 - 0.08, corner: 0.8, hex, finish: 'matte', raise: 0.4, bevel: 0.6 },
];
const both = (make, x0, x1, ...rest) => [...make(x0, x1, ...rest), ...make(1 - x1, 1 - x0, ...rest)];
const round = (x, y, text, hex = PALE, w = 0.013, h = 0.036) => ({ x0: x - w, y0: y - h, x1: x + w, y1: y + h, form: 'round', hex, finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: text ? [{ text, size: 0.5, ink: INK, ...PRINT }] : [] });
const dent = (x0, y0, x1, y1, raise = -1.2, like = {}) => ({ x0, y0, x1, y1, corner: 0.8, hex: BLACK, finish: 'matte', raise, bevel: 0.5, ...like });
const poly = (box, at, like) => ({ ...within(box, ...at), corner: 1, finish: 'matte', ...like });
const lamps = (xs, y, hex = '#8f9a86') => xs.map((x) => ({ kind: 'knob', x, y, w: 0.18, h: 0.18, over: true, inset: 0, high: 1.7, hex }));
/** A name printed on the case: a badge in the colour of the case, for keyboards that came in one colour. */
const name = (text, x, y, w, h, hex, ink = '#ececee') => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, high: 1.5, text, hex, finish: 'matte', ink });

export const BOARDS = {
  'ducky-shine-3': {
    size: 'tkl', name: 'Ducky Shine 3', by: 'Ducky', year: 2013, price: 160,
    kind: 'Full size', note: 'Four extra keys, and a snake on the space bar', ...FULL(WIN.replace('Code:1.25 Menu:1.25', 'Code:1.25 Fn:1.25'), { top: TOP.replace('|4.25', '|0.25 _ _ _ _') }),
    made: 'Plastic', kg: 1.4, mount: null, plate: 'metal plate', angle: 4.4,
    colours: [['Black', '#262629'], ['White', '#e6e4df']],
    works: { rim: [6.7, 7.2, 9], front: 19, corner: 2.5, edge: 1, sides: [[0, 2], [6, 1.2], [6, 0], [8, 0]],
      weight: [
        dent(0.03, 0.025, 0.97, 0.325, -0.7, { hex: undefined, corner: 1.2 }), dent(0.39, 0.33, 0.61, 0.52, -0.7, { hex: undefined, corner: 1.2 }),
        dent(0.185, 0.055, 0.815, 0.1), dent(0.47, 0.1, 0.528, 0.29, -1.8), ...both(flip, 0.074, 0.132, 0.175, 0.36), round(0.557, 0.215, 'OK'),
        dent(0.29, 0.68, 0.33, 0.79), ...[0.298, 0.307, 0.316].map((x) => ({ x0: x, y0: 0.71, x1: x + 0.005, y1: 0.76, corner: 0.2, hex: '#efeeea', finish: 'matte', raise: 0.2, bevel: 0.2, cut: true })),
        { x0: 0.435, y0: 0.6, x1: 0.572, y1: 0.845, corner: 0.6, hex: '#b9bcc2', finish: 'brushed', raise: 0.2, bevel: 0.3, marks: [{ text: 'DUCKY', x: 0.5, y: 0.26, size: 0.8, ink: INK, ...PRINT }, { art: 'lines', gap: 3.4, thick: 0.8, from: 0.5, to: 0.86, ink: '#4a4a50', ...PRINT }] }],
      feet: [...bars(42, 11, [0.108, 0.09], [0.892, 0.09]), ...bars(46, 13, [0.112, 0.9], [0.888, 0.9])], screws: spots([0.038, 0.2], [0.962, 0.2]) },
    weight: null, below: 'Tiny switches in a window, a silver label, and a trench for the cable to hide in.',
    story: '2013 was a Year of the Snake, so Ducky drew one on the space bar. The lights have seven ways of showing off. The keys over the number pad open the calculator, the computer, the post and the home page.',
    says: 'Switch four is the demo. It lights up, and types nothing. I know people like that.',
  },
  'cm-storm-quickfire-rapid': {
    size: 'tkl', name: 'QuickFire Rapid', by: 'CM Storm, by Cooler Master', year: 2012, price: 100,
    kind: 'Tenkeyless', note: 'The cheap one that turned out to be a good one', ...TKL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25'),
    made: 'Plastic, in Taiwan', kg: 0.94, mount: null, plate: 'metal plate', angle: 4.2,
    colours: [['Black', '#262629'], ['Grey', '#66686d']],
    works: { rim: [3.7, 4.7, 6.5], front: 16.5, corner: 3, edge: 0.9, sides: [[0, 2.2], [3.5, 1.6], [3.5, 0.2], [6, 0]],
      weight: [dent(0.02, 0.022, 0.98, 0.058, -1, { hex: undefined }), dent(0.45, 0.04, 0.53, 0.29, -1.6), dent(0.484, 0, 0.496, 0.05, -1.6), ...both(flip, 0.068, 0.132, 0.03, 0.31), round(0.585, 0.15, 'OK', PALE, 0.018, 0.036),
        { x0: 0.415, y0: 0.34, x1: 0.585, y1: 0.53, corner: 0.6, hex: '#0d0d0f', finish: 'satin', raise: 0.1, bevel: 0.2, marks: [{ text: 'QUICK FIRE RAPID', x: 0.5, y: 0.27, size: 0.36, ink: '#ececee', ...PRINT }, { art: 'bars', gap: 3, thick: 1.6, from: 0.55, to: 0.66, ink: '#c9c9cc', ...PRINT }] }],
      plates: [{ on: 'back', x0: 0.4, x1: 0.6, z0: 0.3, z1: 0.72, hex: '#262629', finish: 'matte', text: 'CM STORM', ink: '#c8302b', raise: 0.1 }],
      feet: [...bars(28, 7, [0.185, 0.11], [0.815, 0.11]), ...bars(30, 9, [0.085, 0.86], [0.915, 0.86])], screws: spots([0.5, 0.93], [0.035, 0.2], [0.965, 0.2]) },
    weight: null, below: 'Three ways out for the cable, four rubber bars, and a black label in the middle.',
    story: 'The first ones had a soft grey coat with so many logos on it that people laughed. A year later there was one logo left, and it was on the back. It cost much less than the keyboards it was compared with.',
    says: 'The cable can leave by three different doors. It still ends up in my tea.',
  },
  'cooler-master-novatouch': {
    size: 'tkl', name: 'NovaTouch TKL', by: 'Cooler Master, with Topre', year: 2014, price: 200,
    kind: 'Tenkeyless', note: 'Topre switches that take ordinary keycaps', ...TKL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Ctrl:1.25'),
    made: 'Plastic, in China', kg: 0.9, mount: null, plate: null, angle: 4.4,
    colours: [['Black', '#29292c']],
    works: { rim: [5.7, 6.5, 7.7], front: 18, corner: 2.5, edge: 1, sides: [[0, 1.6], [8, 1.2], [8, 0], [10, 0]],
      weight: [poly({ x0: 0.327, y0: 0.03, x1: 0.683, y1: 0.455 }, [[0.327, 0.03], [0.683, 0.03], [0.652, 0.455], [0.36, 0.455]], { hex: '#0f0f11', raise: 0.1, bevel: 0.2, marks: [{ text: 'NOVATOUCH TKL', x: 0.6, y: 0.22, size: 0.42, ink: '#ececee', ...PRINT }, { x: 0.6, y: 0.47, art: 'label', size: 0.3, ink: '#ececee', ...PRINT }, { text: 'MADE IN CHINA', x: 0.5, y: 0.8, size: 0.3, ink: '#a9a9ad', ...PRINT }] }),
        ...both(flip, 0.061, 0.122, 0.15, 0.44), round(0.045, 0.78, 'OK', PALE, 0.02, 0.05)],
      plates: [{ on: 'back', x0: 0.4, x1: 0.6, z0: 0.35, z1: 0.75, hex: '#29292c', finish: 'matte', text: 'CM STORM', ink: '#8d8f95', raise: 0.1 }],
      feet: [...bars(26, 8, [0.09, 0.06], [0.91, 0.06]), ...bars(26, 8, [0.09, 0.94], [0.91, 0.94])], screws: spots([0.03, 0.22], [0.97, 0.22]) },
    weight: null, below: 'One black label, two feet that fold out, and nothing at all to set.',
    takes: ['topre-45-mx'],
    story: 'The switches are Topre\'s, with the cross of a Cherry on top, so ordinary keycaps fit. It was the first to do that. Many were bought only for those parts. Ask if this one still has its own.',
    says: 'People keep offering to take it apart for me. I keep both hands on it.',
  },
  'das-keyboard-2': {
    size: 'tkl', name: 'Das Keyboard II', by: 'Metadot', year: 2006, price: 80,
    kind: 'Full size', note: 'Nothing is printed on the keys. Not one of them', ...FULL(WIN, { gap: 0.75 }),
    made: 'Plastic, made by Cherry', kg: null, mount: 'Switches in the board, no plate', plate: null, angle: 5,
    colours: [['Black', '#232326']],
    works: { rim: [20.7, 40, 26], front: 13.5, corner: 7, edge: 1.6, sides: [[0, 7, 1.5, 4], [6, 0]], port: 0.12,
      extras: [name('Das Keyboard', 0, -1.35, 5.6, 0.75, '#232326'), ...lamps([19.3, 20.4, 21.5], 0.42)],
      weight: [{ x0: 0.425, y0: 0.004, x1: 0.572, y1: 0.05, corner: 1, finish: 'matte', raise: 1.6, bevel: 0.8 },
        ...both((a, b) => [dent(a, 0.05, b, 0.33, -1.6), { x0: a + 0.004, y0: 0.06, x1: b - 0.004, y1: 0.22, corner: 0.8, finish: 'matte', raise: 0.3, bevel: 0.5 }], 0.104, 0.146),
        ...[[0.177, 0.05], [0.34, 0.06], [0.63, 0.06], [0.057, 0.26], [0.34, 0.26], [0.63, 0.26]].map(([x, y]) => dent(x, y, x + 0.027, y + 0.022, -1.4, { corner: 0.3 })),
        { x0: 0.375, y0: 0.38, x1: 0.617, y1: 0.67, corner: 0.6, hex: '#dcdcdc', finish: 'satin', raise: 0.1, bevel: 0.2, marks: [{ text: 'DAS KEYBOARD', x: 0.5, y: 0.28, size: 1, ink: INK, ...PRINT }, { text: 'DESIGNED IN AUSTIN, TX', x: 0.5, y: 0.7, size: 0.5, ink: INK, ...PRINT }] }],
      feet: [...bars(16, 6, [0.052, 0.095], [0.948, 0.095]), ...bars(18, 6, [0.142, 0.915], [0.85, 0.915])], screws: spots([0.094, 0.35], [0.339, 0.35], [0.664, 0.35], [0.904, 0.35]) },
    weight: null, below: 'A smooth black sheet with slots in it, and a white label from Texas.',
    story: 'Underneath, this is a black Cherry G80-3000 with blue switches. Somebody took the letters off every key and put the name on the case, large. F and J are a little deeper, so that your fingers know where they live.',
    says: 'I can type on it without looking. I can also look. It makes no difference.',
  },
  'rosewill-rk-9000': {
    size: 'tkl', name: 'Rosewill RK-9000', by: 'Rosewill, made by Costar', year: 2010, price: 99,
    kind: 'Full size', note: 'A Filco case, and somebody else\'s name on it', ...FULL(WIN),
    made: 'Plastic', kg: 1.2, mount: null, plate: 'red metal plate', angle: 4.4,
    colours: [['Black', '#252528']],
    works: { rim: [5.7, 6, 8.2], front: 19, corner: 3.5, edge: 1.1, sides: [[0, 3.4], [2.6, 3], [2.6, 0.5], [8, 0]], port: 0.8, plate: '#7d1a1e',
      extras: [name('Rosewill', 19.4, 0.05, 2.3, 0.6, '#252528'), ...lamps([19.85, 20.8, 21.75], 0.85, '#5f8dff')],
      weight: [...both(flip, 0.07, 0.13, 0.045, 0.31), { x0: 0.41, y0: 0.34, x1: 0.575, y1: 0.61, corner: 0.8, hex: '#e9e8e4', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: 'RK-9000', x: 0.5, y: 0.28, size: 0.9, ink: INK, ...PRINT }, { art: 'lines', gap: 4, thick: 0.9, from: 0.52, to: 0.8, ink: '#8d8b92', ...PRINT }] }],
      feet: [...bars(46, 9, [0.195, 0.09], [0.805, 0.09]), ...bars(36, 10, [0.075, 0.905], [0.925, 0.905])], screws: spots([0.04, 0.12], [0.96, 0.12], [0.5, 0.94]) },
    weight: null, below: 'Feet that fold out of two sloping wells, four rubber bars and a label.',
    story: 'Rosewill had it made by Costar, who make the Filco as well. It is the same case with another name in the corner, for a good deal less money. The cable comes off, and it fits at the back near the number pad.',
    says: 'It has a brother who cost more. They do not speak. They sound exactly the same.',
  },
  'steelseries-7g': {
    size: 'tkl', name: 'SteelSeries 7G', by: 'SteelSeries', year: 2008, price: 150,
    kind: 'Full size', note: 'It sits in a frame that is mostly wrist rest',
    ...FULL(WIN, { one: '` 1 2 3 4 5 6 7 8 9 0 - = \\ Backspace', two: 'Tab:1.5 Q W E R T Y U I O P [ ] _:1.5' }),
    made: 'Plastic', kg: null, mount: null, plate: 'metal plate', angle: 4.8,
    colours: [['Black', '#26262a']],
    works: { rim: [24, 18, 98], front: 12, corner: 3, edge: 1.6, sides: [[0, 1.6], [2, 0]], port: 0.42,
      extras: [name('steelseries', 18.9, 0.02, 3.4, 0.6, '#26262a'), ...lamps([19.45, 20.6, 21.75], 0.8),
        ...[[-0.56, -0.33, 0.07, 7.2], [22.99, -0.33, 0.07, 7.2], [-0.49, -0.33, 23.48, 0.07], [-0.49, 6.8, 23.48, 0.07]].map(([x, y, w, h]) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, high: 1.5, hex: '#0b0b0d', finish: 'matte' }))],
      weight: [
        { x0: 0.026, y0: 0.05, x1: 0.974, y1: 0.592, corner: 2.4, hex: BLACK, finish: 'matte', raise: -1.6, bevel: 0.6 }, { x0: 0.031, y0: 0.062, x1: 0.969, y1: 0.58, corner: 2.2, finish: 'matte', raise: 0, bevel: 0.6 },
        ...[[0.215, 0.462], [0.53, 0.782]].flatMap(([a, b]) => [dent(a, 0.075, b, 0.29, -3.4, { hex: undefined, corner: 1.4, bevel: 1.4 }), dent(a, 0.29, b, 0.57, -1.8, { hex: undefined, corner: 1.4, bevel: 1.4 })]),
        { x0: 0.8, y0: 0.24, x1: 0.92, y1: 0.33, corner: 0.6, hex: '#e6e6e4', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ art: 'bars', gap: 2, thick: 0.9, from: 0.25, to: 0.75, ink: INK, ...PRINT }] },
        round(0.83, 0.42, 'VQ', '#efeeea', 0.012, 0.024), round(0.862, 0.4, 'QA', '#efeeea', 0.012, 0.024)],
      feet: [...bars(38, 13, [0.12, 0.115], [0.88, 0.115], [0.115, 0.51], [0.885, 0.51]).map((f) => ({ ...f, r: 6.4 })), ...bars(30, 9, [0.08, 0.93], [0.92, 0.93])], screws: spots([0.33, 0.18], [0.655, 0.18], [0.05, 0.18], [0.95, 0.18]) },
    weight: null, below: 'The keyboard, held by its frame, on oval feet with a grid pressed into them.',
    story: 'It has four plugs: one for the keys, one for the USB sockets and two for sound. On the old round one you can hold down every key at once. It lies loose in its frame, which can stay at home.',
    says: 'Every key at once. I have tried it, with both arms. The computer was very patient.',
  },
  'steelseries-6gv2': {
    size: 'tkl', name: 'SteelSeries 6Gv2', by: 'SteelSeries', year: 2010, price: 100,
    kind: 'Full size', note: 'The 7G, and only the part with the keys', ...FULL(WIN, { two: 'Tab:1.5 Q W E R T Y U I O P [ ] _:1.5', four: `${SHIFT} \\ Shift:1.75` }),
    made: 'Plastic', kg: 1.2, mount: null, plate: 'metal plate', angle: 4.8,
    colours: [['Black', '#232326']],
    works: { rim: [9.7, 5, 6.2], front: 15.5, corner: 5, edge: 1.4, sides: [[0, 3.5], [5, 2.6], [5, 0.2], [7, 0]], port: 0.5,
      extras: [name('steelseries', 18.9, 0.02, 3.4, 0.6, '#232326'), ...lamps([19.45, 20.6, 21.75], 0.8)],
      weight: [
        ...[[0.21, 0.462], [0.528, 0.785]].flatMap(([a, b]) => [dent(a, 0.02, b, 0.4, -4, { hex: undefined, corner: 2, bevel: 2 }), dent(a, 0.4, b, 0.97, -2.2, { hex: undefined, corner: 2, bevel: 2 })]),
        { x0: 0.83, y0: 0.36, x1: 0.93, y1: 0.55, corner: 0.8, hex: '#0f0f11', finish: 'satin', raise: 0.1, bevel: 0.2, cut: true, marks: [{ text: '6GV2', x: 0.28, y: 0.4, size: 0.62, ink: '#ececee', ...PRINT }, { x: 0.74, y: 0.45, art: 'label', size: 0.4, ink: '#a9a9ad', ...PRINT }] },
        { x0: 0.845, y0: 0.6, x1: 0.93, y1: 0.68, corner: 0.6, hex: '#e6e6e4', finish: 'matte', raise: 0.1, bevel: 0.2, cut: true, marks: [{ art: 'bars', gap: 2, thick: 0.9, from: 0.25, to: 0.75, ink: INK, ...PRINT }] }, round(0.857, 0.755), round(0.886, 0.745)],
      feet: bars(38, 13, [0.12, 0.09], [0.885, 0.09], [0.115, 0.87], [0.89, 0.87]).map((f) => ({ ...f, r: 6.4 })), screws: spots([0.335, 0.22], [0.655, 0.22], [0.02, 0.26], [0.98, 0.26]) },
    weight: null, below: 'Two hollows, two broad ridges to stand on, and no feet that fold.',
    story: 'This is the 7G after it was told to bring only what it needs. The frame, the USB sockets and the headphone jacks stayed at home, and so did fifty dollars. Where the left Windows key was, there is one of its own.',
    says: 'No feet to fold out. You get one angle, and somebody has already decided on it.',
  },
  'logitech-g710-plus': {
    size: 'tkl', name: 'Logitech G710+', by: 'Logitech', year: 2012, price: 130,
    kind: 'Full size', note: 'Six macro keys, and a rubber ring under each cap',
    rows: ((g) => FULL('Ctrl:1.5 Code Alt:1.25 _:6.5 Alt:1.25 Code Menu Ctrl:1.5').rows.map((row, i) => `G${i + 1} ${g} ${row}`))('|0.625'), gaps: { 1: 0.5 },
    made: 'Plastic', kg: 2.2, mount: null, plate: 'metal plate', angle: 3.8,
    colours: [['Blue grey', '#474d58', '#e8531f']],
    works: { rim: [14, 27, 14], front: 17.5, corner: 7, edge: 2.6, sides: [[0, 3], [7, 1.6], [7, 0], [9, 0]], base: '#1b1b1e', seam: 7,
      extras: [
        ...[[-0.2, -0.2, 0.13, 6.9], [1.07, -0.2, 0.13, 6.9], [-0.07, -0.2, 1.14, 0.13], [-0.07, 6.57, 1.14, 0.13]].map(([x, y, w, h]) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, high: 2.4, hex: '#e8531f', finish: 'matte' })),
        ...[3.6, 4.6, 5.6, 6.6, 8, 14.8, 15.7, 16.9, 17.95, 19, 20.05].map((x) => ({ kind: 'badge', x, y: -0.85, w: 0.8, h: 0.4, over: true, inset: 0, high: 2.4, hex: '#1a1a1d', finish: 'matte' })),
        { kind: 'badge', x: 20.7, y: 0.45, w: 0.85, h: 0.5, inset: 0, high: 2.4, hex: '#1a1a1d', finish: 'matte' }, { kind: 'badge', x: 22.1, y: 0.4, w: 1.9, h: 0.6, inset: 0, high: 3.6, hex: '#111113', finish: 'satin' },
        { kind: 'badge', x: 17.0, y: 3.58, w: 2.9, h: 0.84, inset: 0, high: 1.8, text: 'G710+', ink: '#e4e6ea', hex: '#2b2e35', finish: 'mirror' },
        { kind: 'badge', x: 10.6, y: 6.72, w: 2.8, h: 0.4, over: true, inset: 0, high: 1.8, hex: '#c3c6cc', finish: 'satin' }],
      weight: [
        dent(0.375, 0.19, 0.615, 0.78, -1.6, { ...within({ x0: 0.375, y0: 0.19, x1: 0.615, y1: 0.78 }, [0.375, 0.19], [0.615, 0.19], [0.495, 0.78]), hex: '#16161a', corner: 1.5 }),
        poly({ x0: 0.393, y0: 0.22, x1: 0.597, y1: 0.4 }, [[0.393, 0.22], [0.597, 0.22], [0.563, 0.4], [0.427, 0.4]], { raise: 0.1, bevel: 0.2, marks: [{ text: 'G710+', x: 0.5, y: 0.5, size: 0.62, ink: '#2a2a2e', ...PRINT }] }),
        { x0: 0.45, y0: 0.47, x1: 0.54, y1: 0.52, corner: 0.4, hex: '#16161a', finish: 'matte', raise: 0, bevel: 0.2, cut: true, marks: [{ art: 'bars', gap: 3.4, thick: 1.6, from: 0.2, to: 0.8, ink: '#c9c9cc', ...PRINT }] },
        poly({ x0: 0.08, y0: 0.235, x1: 0.438, y1: 0.765 }, [[0.325, 0.235], [0.438, 0.765], [0.08, 0.765], [0.08, 0.68]], { hex: '#1b1b1e', raise: -1.6, bevel: 1.6 }),
        poly({ x0: 0.548, y0: 0.235, x1: 0.93, y1: 0.765 }, [[0.68, 0.235], [0.93, 0.68], [0.93, 0.765], [0.548, 0.765]], { hex: '#1b1b1e', raise: -1.6, bevel: 1.6 }),
        dent(0.66, 0, 0.67, 0.29, -1.6, { corner: 0.4 }), dent(0.627, 0.63, 0.637, 0.95, -1.6, { corner: 0.4 }), dent(0.29, 0.915, 0.33, 0.965), dent(0.66, 0.915, 0.7, 0.965),
        ...both(flip, 0.14, 0.215, 0.05, 0.24)],
      feet: [...bars(32, 14, [0.095, 0.14], [0.905, 0.14]), ...bars(34, 15, [0.06, 0.82], [0.94, 0.82])], screws: spots([0.255, 0.08], [0.54, 0.05], [0.73, 0.1], [0.025, 0.45], [0.975, 0.45], [0.24, 0.92], [0.495, 0.93], [0.745, 0.92]) },
    weight: null, below: 'Three sunken triangles. The one in the middle is orange, and has its name on it.',
    story: 'Logitech put a rubber ring under every cap at the factory, so that a key lands softly. In 2014 they filmed a sixteen ton tank destroyer driving over one of these. They put the caps back on, and it worked.',
    says: 'Six extra keys. One of them types my address. I have not needed the other five.',
  },
  'razer-blackwidow-2010': {
    size: 'tkl', name: 'Razer BlackWidow', by: 'Razer, made by iOne', year: 2010, price: 80,
    kind: 'Full size', note: 'A vote, blue switches and a great deal of shine',
    rows: FULL('Ctrl:1.5 Code Alt:1.5 _:6 Alt:1.5 Fn Menu Ctrl:1.5').rows.map((row, i) => (i ? `M${i} |0.25 ${row}` : '|1.25 Esc |1.5 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print Lock Pause |4.25')), gaps: { 1: 0.125 },
    made: 'Plastic', kg: 1.5, mount: null, plate: 'metal plate', angle: 3.8,
    colours: [['Gloss black', '#1c1c1f']],
    works: { rim: [11.5, 26, 30], front: 11, corner: 5, edge: 3, sides: [[0, 6, 2, 3], [5, 3, 1, 1.5], [5, 0]], port: 0.5,
      extras: [{ kind: 'badge', x: 11.1, y: 6.55, w: 1.5, h: 0.75, over: true, inset: 0, high: 1.7, hex: '#101012', finish: 'mirror' }, ...lamps([20.4, 21.4, 22.4], 0.2, '#5f9dff')],
      weight: [dent(0.012, 0.86, 0.988, 0.885, -1.4, { corner: 0.4 }), dent(0.455, 0, 0.545, 0.022, -1.6), ...both(flip, 0.04, 0.1, 0.1, 0.28),
        { x0: 0.39, y0: 0.23, x1: 0.575, y1: 0.58, corner: 1.4, hex: '#0f0f11', finish: 'satin', raise: 0.1, bevel: 0.2, marks: [{ text: 'BLACKWIDOW', x: 0.5, y: 0.26, size: 0.55, ink: '#d4d4d8', ...PRINT }, { art: 'bars', gap: 2.6, thick: 1.2, from: 0.46, to: 0.6, ink: '#e6e6e8', ...PRINT }, { art: 'lines', gap: 4, thick: 0.7, from: 0.7, to: 0.9, ink: '#7f7f86', ...PRINT }] },
        ...[[[0.012, 0.03], [0.045, 0.03], [0.012, 0.115]], [[0.988, 0.03], [0.955, 0.03], [0.988, 0.115]], [[0.012, 0.85], [0.045, 0.85], [0.012, 0.765]], [[0.988, 0.85], [0.955, 0.85], [0.988, 0.765]]].map((at) => poly({ x0: at[0][0] < 0.5 ? 0.012 : 0.955, y0: at[0][1] < 0.5 ? 0.03 : 0.765, x1: at[0][0] < 0.5 ? 0.045 : 0.988, y1: at[0][1] < 0.5 ? 0.115 : 0.85 }, at, { hex: '#2d2c31', raise: 0.8, bevel: 0.5 }))],
      feet: [], screws: [] },
    weight: null, below: 'Rubber in all four corners, two feet that fold out, and a label.',
    story: 'In the summer of 2010 Razer asked people online which switch a keyboard should have. This came out that year with blue ones, which click, and five spare keys down the left. The case keeps every fingerprint.',
    says: 'My flatmate voted as well. Afterwards, and out loud.',
  },
  'deck-legend': {
    size: 'tkl', name: 'Deck Legend', by: 'Deck, of TG3 Electronics', year: null, price: 180,
    kind: 'Full size, 105 keys', note: 'One light under every key, in a very thick case', ...FULL('Ctrl:1.25 Code:1.25 Alt:1.25 _:6 Fn Alt Code Menu Ctrl:1.25', { gap: 0.9 }),
    made: 'Plastic', kg: 1.6, mount: null, plate: null, angle: 5,
    colours: [['Black', '#37373a']],
    works: { rim: [20.7, 31, 16], front: 20, corner: 5, edge: 2, sides: [[0, 3], [8, 0]],
      extras: [name('Deck', 19.1, 0.05, 2.1, 0.65, '#37373a', '#c9cacd'), ...lamps([19.4, 20.6, 21.8], 0.95, '#e0762c')],
      feet: bars(24, 10, [0.09, 0.1], [0.91, 0.1], [0.09, 0.92], [0.91, 0.92]) },
    weight: null, below: 'Not much to see. Four feet, and a case that does not bend when you try it.',
    story: 'It came as Ice, Fire, ToXic or Frost. That is blue, red, green or white, and it stayed that colour, because every key had one small light of its own and no opinions. PS/2 and USB were two different keyboards.',
    says: 'The space bar sits a bit lower than the rest. It has never felt part of the set.',
  },
};
