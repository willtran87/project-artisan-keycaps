// Nine real keyboards that come apart in the middle, or look as if they are about to. Written like those
// in realboards.js. No DOM in here.
import { CAPS, TAB, bars, dots, four, spots, within } from './boardparts.js';

const DARK = { hex: '#0b0b0d', finish: 'matte' }, PITCH = 19.05;
/**
 * Where a keyboard comes apart, drawn on its top, its underside and its walls. `cuts` are dark pieces in keys from the
 * top left one, [from, to, top, bottom], the first one at the back edge and the last one at the front.
 */
const apart = ([side, back, front], wide, deep, cuts) => {
  const W = wide * PITCH + 2 * side, D = deep * PITCH + back + front, under = (x) => 1 - (side + x * PITCH) / W, down = (y) => (back + y * PITCH) / D, [first, last] = [cuts[0], cuts.at(-1)];
  return { under, down,
    top: cuts.map(([a, b, y, z]) => ({ kind: 'badge', x: a, y, w: b - a, h: z - y, over: true, inset: 0, high: 1.5, ...DARK })),
    walls: [{ on: 'back', x0: under(first[1]), x1: under(first[0]), z0: 0, z1: 1, raise: 0.1, ...DARK }, { on: 'front', x0: 1 - under(last[0]), x1: 1 - under(last[1]), z0: 0, z1: 1, raise: 0.1, ...DARK }],
    below: cuts.map(([a, b, y, z]) => ({ x0: under(b), x1: under(a), y0: down(y), y1: down(z), corner: 0.1, raise: -1, cut: true, ...DARK })) };
};
/** The cuts of two halves pushed together: thin lines down between the rows, and the short steps from one to the next. `at` is [across, from, to]. */
const zigzag = (...at) => { const t = 0.05, cuts = at.map(([x, y, z]) => [x - t, x + t, y, z]); return [cuts[0], ...at.slice(1).map(([x, y], i) => [Math.min(x, at[i][0]) - t, Math.max(x, at[i][0]) + t, y - t, y + t]), ...cuts.slice(1)]; };
/** A line along all four walls, as where a plate shows between two parts. */
const around = (z0, z1, hex, finish = 'matte') => ['back', 'front', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0, z1, hex, finish }));
/** The half of a bent keyboard that has nothing beyond it, set a little lower to be level with the other one. */
const low = (row) => row.split(' ').map((k) => (k[0] === '|' ? k : k[0] === '!' ? `!v${k.slice(1)}` : `v${k}`)).join(' ');

const VEA = [5.4, 6, 7], VEA_CUT = apart(VEA, 19, 6, [[9.37, 9.88, -0.4, 2], [8.87, 9.38, 2, 3], [9.12, 9.63, 3, 4], [9.62, 10.13, 4, 5], [9.12, 9.63, 5, 6.45]]);
const MISTEL = [4.7, 12.2, 17], MISTEL_CUT = apart(MISTEL, 15, 5, zigzag([6, -0.7, 1], [6.5, 1, 2], [6.75, 2, 3], [7.25, 3, 4], [6.75, 4, 6]));
const UHK = [6.4, 28.5, 8.25], UHK_CUT = apart(UHK, 14.5, 5, zigzag([7, -1.55, 1], [6.5, 1, 2], [6.75, 2, 3], [7.25, 3, 4], [6.75, 4, 5.5]));
const SP = [13, 13, 8], SP_CUT = apart(SP, 22.5, 6.75, [[12.13, 12.62, -0.75, 1.5], [11.63, 12.12, 1.5, 2.5], [11.13, 11.62, 2.5, 3.5], [11.38, 11.87, 3.5, 4.5], [11.88, 12.37, 4.5, 5.5], [11.63, 12.12, 5.5, 7.25]]);

/** The metal border round the keys of the Enso-E, which bends with its rows. */
const ENSO = 0.07, sag = (x, w = 1) => Math.round(Math.max(0, x + w / 2 < 8.375 ? x - 1.25 : 16.75 - x - w) * ENSO * 16) / 16, runs = (from, n) => Array.from({ length: n }, (_, i) => from + i);
const border = [
  [-0.32, -0.3, 0.7, 0.3], [-0.32, 0, 0.32, 4.3], [0, 0, 0.375, 1], [0, 1, 0.125, 1], ...[...runs(0.375, 7), ...runs(8.25, 8)].map((x) => [x, sag(x) - 0.32, 1, 0.32]), [7.375, 0.1, 0.875, 0.45], [16.25, -0.3, 0.82, 1.3], [16.625, 1, 0.445, 2], [16.75, 3, 0.32, 1.3],
  ...[[7.375, 8.25], [6.625, 8.125], [6.75, 8.375], [7.25, 8]].map(([a, b], y) => [a, y + 0.36, b - a, 1.15]), [7.125, 4.4, 1, 1.5],
  [-0.32, 4, 2.57, 0.25], ...[...runs(2.25, 5), ...runs(8, 6)].map((x) => [x, 4 + sag(x), 1, 0.3]), [14, 4.05, 3.07, 0.25],
  [1.32, 4.2, 0.305, 1.35], [1.32, 5.25, 1.305, 0.3], [2.625, 5.35, 1.5, 0.3], [4.125, 5.45, 3, 0.35], [8.125, 5.64, 3, 0.28], [11.125, 5.54, 1.5, 0.3], [12.625, 5.46, 1.3, 0.3], [13.625, 4.2, 0.3, 1.5],
].map(([x, y, w, h]) => ({ kind: 'badge', x, y, w, h, over: true, inset: 0, high: 1.6, hex: '#aeaca8', finish: 'satin' }));

export const BOARDS = {
  'oddforge-vea': {
    size: '75', name: 'VE.A', by: 'Oddforge', year: 2016, price: 450,
    kind: '75%, in two halves', note: 'Shown close together. A cable joins the halves',
    rows: ['|2.25 Esc F1 F2 F3 F4 F5 F6 |0.75 F7 F8 F9 F10 F11 F12 Print Lock Del', 'M1 M2 |0.25 ` 1 2 3 4 5 6 |0.75 7 8 9 0 - = Backspace:2 Home', 'M3 M4 |0.25 Tab:1.5 Q W E R T |0.75 Y U I O P [ ] \\:1.5 PgUp', 'M5 M6 |0.25 Caps_Lock:1.75 A S D F G |0.75 H J K L : \' Enter:2.25 PgDn', 'M7 M8 |0.25 Shift:2.25 Z X C V B |0.75 N M , . / Shift:1.75 ↑ End', 'M9 M0 |0.25 Ctrl:1.25 Code:1.25 Alt:1.25 Fn _:2 |0.75 _:2.75 Alt:1.25 Code Ctrl:1.25 ← ↓ →'],
    made: 'Aluminium and polycarbonate', kg: null, mount: null, plate: 'stainless steel plate',
    colours: [['Black', '#232428'], ['Navy', '#262d45']],
    works: { angle: 2.5, rim: VEA, front: 17, corner: 3, edge: 0.8, sides: [[0, 0.8], [0.8, 0]], port: 0.17,
      extras: [...VEA_CUT.top, { kind: 'badge', x: 0.3, y: 0.02, w: 1.7, h: 0.8, hex: 'shell', finish: 'matte', text: 'VE.A' }, ...[0.22, 0.4, 0.58].map((y) => ({ kind: 'badge', x: 0.1, y, w: 0.08, h: 0.08, over: true, inset: 0, high: 1.9, hex: '#cfe3f2', finish: 'matte' }))],
      plates: [...around(0.36, 0.56, '#c9d6e4', 'satin'), ...VEA_CUT.walls],
      weight: [...VEA_CUT.below, ...[[0.018, 0.05], [0.95, 0.982]].map(([x0, x1]) => ({ x0, x1, y0: 0.24, y1: 0.76, corner: 4, raise: -0.6, cut: true, hex: '#1c1d20', finish: 'matte' }))],
      feet: dots(11, ...[0.05, 0.445, 0.545, 0.95].flatMap((x) => [[x, 0.1], [x, 0.9]])), screws: spots(...[0.085, 0.41, 0.58, 0.915].flatMap((x) => [[x, 0.07], [x, 0.93]])) },
    weight: null, below: 'Flat metal. Each half has four feet, four small screws, and a long shallow groove at its outer end.',
    story: 'The halves are joined by a SATA cable, the sort that goes to a hard drive. Between the metal parts runs a strip of clear plastic, and the lights underneath the keyboard shine out through it.',
    says: 'I once plugged the left half into a hard drive. Neither of them learned anything.',
  },
  'mistel-md600': {
    size: '60', name: 'Mistel Barocco MD600', by: 'Mistel', year: 2017, price: 180,
    kind: '60%, in two halves', note: 'Shown pushed together. It parts at the 6',
    rows: ['Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2', TAB, CAPS, 'Shift:2.25 Z X C V B N M , . / Shift:2.75', 'Ctrl:1.25 Win:1.25 Alt:1.25 _:3 _:3.25 Alt:1.25 Fn:1.25 Pn:1.25 Ctrl:1.25'],
    made: 'Plastic', kg: null, mount: 'Plate mount', plate: null, angle: 4.1,
    colours: [['Black', '#2a2a2d']],
    works: { rim: MISTEL, front: 20, corner: 2, edge: 0.8, sides: [[0, 0.5, 2.5, 0.5], [9, 0.3, 0, 0.3], [10, 0]], port: 0.547,
      extras: [...MISTEL_CUT.top, { kind: 'badge', x: 12.75, y: -0.52, w: 1.9, h: 0.42, over: true, inset: 0, high: 1.5, hex: '#2a2a2d', finish: 'matte', text: 'MISTEL', ink: '#d8d8da' }, { kind: 'badge', x: -0.2, y: 5.32, w: 15.4, h: 0.05, over: true, inset: 0, high: 1.5, ...DARK }, ...[13.4, 13.9, 14.4].map((x) => ({ kind: 'badge', x, y: 5.12, w: 0.09, h: 0.09, over: true, inset: 0, high: 1.6, ...DARK }))],
      plates: [...MISTEL_CUT.walls, ...[0.156, 0.238, 0.453, 0.714, 0.894].map((x) => ({ on: 'back', x0: x - 0.018, x1: x + 0.018, z0: 0.34, z1: 0.54, hex: '#0e0e10', finish: 'matte', raise: 0.05 })), ...[0.156, 0.238, 0.453, 0.714, 0.894].map((x) => ({ on: 'back', x0: x - 0.012, x1: x + 0.012, z0: 0.39, z1: 0.49, hex: '#9fa1a6', finish: 'satin', raise: 0.12 }))],
      weight: [...MISTEL_CUT.below, ...[[0.22, 0.4], [0.67, 0.85]].map(([x0, x1]) => ({ x0, x1, y0: 0.4, y1: 0.62, corner: 0.6, hex: '#c6c6c4', finish: 'matte', raise: 0.05, marks: [{ art: 'lines', gap: 4.5, thick: 1, ink: '#6a6a6c', deep: 0, shade: 0, from: 0.15, to: 0.85 }] }))],
      feet: [...bars(22, 8, [0.07, 0.09], [0.52, 0.09], [0.67, 0.09], [0.93, 0.09]), ...bars(16, 6, [0.06, 0.93], [0.49, 0.93], [0.61, 0.93], [0.94, 0.93])], screws: [] },
    weight: null, below: 'Black plastic, a label on each half, and two feet at the back of each one that flick out.',
    story: 'Pushed together it passes for an ordinary small keyboard, which is how it gets into offices. There are five USB sockets along the back, and either thumb can have a space bar of its own.',
    says: 'It came apart in my hands. For once I did not have to apologise.',
  },
  'uhk-60': {
    size: '60', name: 'UHK 60', by: 'Ultimate Hacking Keyboard', year: 2018, price: 352, priceAbout: 'for the second version',
    kind: '60%, in two halves', note: 'No Esc and no arrows. Hold down Mod to get them',
    rows: ['*` 1 2 3 4 5 6 7 8 9 0 - = Backspace:1.5', 'Tab:1.5 Q W E R T Y U I O P [ ] \\', 'Mouse:1.75 A S D F G H J K L : \' Enter:1.75', 'Shift:2.25 Z X C V B N M , . / Shift:2.25', 'Ctrl:1.25 Super:1.25 Alt:1.25 Fn:1.25 Mod:1.75 _:1.75 Fn:1.25 Alt:1.25 Super:1.25 Ctrl:2.25'],
    made: 'Plastic', kg: 1, mount: null, plate: null, angle: 0,
    colours: [['Black', '#2c2d30'], ['Dark Red', '#7c1d22'], ['Mustard', '#c79a2b'], ['Navy Blue', '#232f4d'], ['White', '#e3e3e0']],
    works: { rim: UHK, front: 21, corner: 2, edge: 0.8, sides: [[0, 0.6], [0.6, 0]], port: 0.22,
      extras: [...UHK_CUT.top, { kind: 'badge', x: 5.3, y: -1.52, w: 3.4, h: 1.1, over: true, inset: 0, high: 1.55, ...DARK }, ...Array.from({ length: 16 }, (_, i) => ({ kind: 'badge', x: 5.32 + i * 0.21, y: -1.18, w: 0.16, h: 0.36, over: true, inset: 0, high: 3, hex: '#35353a', finish: 'matte' })), { kind: 'screen', x: 2.9, y: -1.18, w: 2.4, h: 0.78, over: true, inset: 0, high: 1.7, hex: '#0a0a0c', text: 'QWR', ink: '#f2f4f5' }],
      plates: [...UHK_CUT.walls, { on: 'back', x0: UHK_CUT.under(8.7), x1: UHK_CUT.under(5.3), z0: 0, z1: 1, raise: 0.1, ...DARK }], weight: [...UHK_CUT.below, { x0: UHK_CUT.under(8.7), x1: UHK_CUT.under(5.3), y0: -0.05, y1: UHK_CUT.down(-0.42), corner: 0.5, raise: -1, cut: true, ...DARK }], feet: dots(9, ...[0.05, 0.46, 0.57, 0.95].flatMap((x) => [[x, x > 0.4 && x < 0.6 ? 0.24 : 0.08], [x, 0.93]])), screws: [] },
    weight: null, below: 'Plain plastic on round rubber bumpers. Four feet that fold out can be clipped on as well.',
    story: 'It splits in the middle and clicks back together. There is a key called Mouse: hold it, and the letters push the pointer about. Keys, a ball or a touchpad for the thumbs clip on where the halves meet.',
    says: 'It has a small screen. It says QWR. That is all it has ever said to me.',
  },
  'clever-enso-e': {
    size: 'alice', name: 'Enso-E', by: 'Clever', year: 2025, price: 450, priceAbout: 'for Snow. Stone is 519.99',
    kind: 'Split ergo, HHKB style', note: 'The rows bend, and the lowest one hangs apart', tilt: ENSO, gaps: { 4: 0.25 },
    rows: ['|0.375 Esc 1 2 3 4 5 6 |0.875 7 8 9 0 - = \\ ` |0.5', '|0.125 Tab:1.5 Q W E R T |1.5 Y U I O P [ ] Backspace:1.5 |0.125', 'Control:1.75 A S D F G |1.625 H J K L : \' Enter:2.25 |0.125', 'Shift:2.25 Z X C V B |0.75 B N M , . / Shift:1.75 Fn', '|1.625 Super Alt:1.5 _:3 |1 _:3 Control:1.5 Super |3.125'],
    made: 'Aluminium and polycarbonate', kg: null, mount: 'Silicone gasket socks', plate: 'aluminium or stainless steel plate', angle: 8.1,
    colours: [['Stone', '#352b28', '#a39d94'], ['Snow', '#e4e4e2', '#bfc1c4']],
    works: { rim: [10, 10.6, 14], front: 17.3, corner: 7, edge: 1.6, sides: [[0, 1], [1, 0]], extras: border,
      plates: ['left', 'right'].flatMap((on) => [0.04, 0.12, 0.2, 0.28, 0.36].map((z) => ({ on, x0: 0, x1: 0.34 - z * 0.72, z0: z, z1: z + 0.055, finish: 'satin' }))).concat({ on: 'back', x0: 0, x1: 1, z0: 0, z1: 0.42, finish: 'satin' }),
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 0.3, corner: 0.1, finish: 'satin', raise: 0.2, marks: [{ art: 'rings', x: 0.45, y: 0.4, reach: 0.056, gap: 2.4, thick: 1.1 }, { art: 'rings', x: 0.503, y: 0.52, reach: 0.068, gap: 2.4, thick: 1.1 }, { art: 'rings', x: 0.548, y: 0.72, reach: 0.04, gap: 2.4, thick: 1.1 }] }],
      marks: [{ text: 'E N S O', x: 0.5, y: 0.38, size: 0.35 }], feet: [...dots(9, ...four(0.06, 0.13, 0.94, 0.92)), ...dots(6, [0.12, 0.93], [0.88, 0.93])], screws: [] },
    weight: { name: 'A band across the back', about: 'Engraved like raked gravel. It shows at the sides' }, below: 'A pale metal band across the back, with three ringed circles in it, as if somebody had raked them.',
    story: 'An enso is the circle a Zen painter draws in one stroke. This one has rings raked into its metal, a clear plastic top over them, and a border held on by magnets. There are steel chopsticks in the box.',
    says: 'It is very calming. I have only shouted at it twice.',
  },
  'viktus-sp-111': {
    size: 'tkl', name: 'SP-111', by: 'Viktus Design', year: 2023, price: 460,
    kind: 'Full size, two halves', note: 'The number pad goes with the left half', gaps: { 1: 0.5 },
    rows: ['F13 F14 F15 F16 |0.5 Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 |0.75 F7 F8 |0.25 F9 F10 F11 F12 |0.25 Print |0.25 Lock Pause', 'Num / * - |0.5 ` 1 2 3 4 5 6 |0.75 7 8 9 0 - = Backspace:2 |0.25 Ins Home', '7 8 9 + |0.5 Tab:1.5 Q W E R T |0.75 Y U I O P [ ] \\:1.5 |0.25 Del End', '4 5 6 _ |0.5 Caps_Lock:1.75 A S D F G |0.75 H J K L : \' Enter:2.25 |0.25 PgUp PgDn', '1 2 3 Enter |0.5 Shift:2.25 Z X C V B |0.75 N M , . / Shift:1.75 Fn |0.25 v↑ |1', '0 _ . _ |0.5 Ctrl:1.5 Code Alt:1.5 _:3 |0.75 _:3 Alt:1.5 Code Ctrl:1.5 |0.25 v← v↓ v→'],
    made: 'Aluminium', kg: 2.38, kgAbout: 'both halves, before switches', mount: 'Sandwich mount', plate: 'aluminium plate', angle: 7,
    colours: [['Wine', '#5e1a26'], ['Lavender', '#7a76a8'], ['Sea Blue', '#123d5c'], ['Gray', '#45454f']],
    works: { rim: SP, front: 21, corner: 3, edge: 1, sides: [[0, 0.8], [0.8, 0]], port: 0.3, curve: [[0, 0], [0.87, 0], [0.89, 8], [0.93, 13], [1, 16]], smooth: true,
      extras: [...SP_CUT.top, { kind: 'badge', x: 21.55, y: 4.72, w: 0.9, h: 0.8, over: true, inset: 0, high: 1.5, hex: 'shell', finish: 'matte', text: 'SP111' }, ...[['#d8485a', 1.06], ['#58c76a', 1.24], ['#5a8fe0', 1.42]].map(([hex, y]) => ({ kind: 'badge', x: 4.2, y, w: 0.1, h: 0.1, over: true, inset: 0, high: 1.7, hex, finish: 'matte' }))],
      plates: [...around(0.6, 0.66, '#121214'), ...SP_CUT.walls], weight: SP_CUT.below,
      feet: dots(10, ...[0.035, 0.43, 0.51, 0.965].flatMap((x) => [[x, 0.19], [x, 0.93]])), screws: spots(...[0.02, 0.24, 0.445, 0.495, 0.75, 0.98].flatMap((x) => [[x, 0.165], [x, 0.965]])) },
    weight: null, below: 'Two flat pieces of metal, scooped out along the back, on small black feet. No weight.',
    story: 'It is a full keyboard, down the middle, with nothing left out to make it easier. The number pad and four spare keys live on the left, the arrows on the right. It arrives in its own carrying case.',
    says: 'I need two desks. The second one is for my right hand.',
  },
  'flx-virgo': {
    size: 'alice', name: 'Virgo', by: 'FLX', year: 2022, price: 650, units: 200,
    kind: 'Bent tenkeyless', note: 'One case, with a bend of 12 degrees in it', tilt: 0.09, gaps: { 1: 0.25 },
    rows: [`${low('Esc |0.5 F1 F2 F3 F4 |0.5 F5')} |2 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.75 Print Lock Pause`, `${low('` 1 2 3 4 5 6')} |2 7 8 9 0 - = Backspace:2 |0.25 !Ins !Home !PgUp`, `${low('Tab:1.5 Q W E R T')} |2 Y U I O P [ ] \\:1.5 |0.25 !Del !End !PgDn`, `${low('Caps_Lock:1.75 A S D F G')} |2 H J K L : ' Enter:2.25`, `${low('Shift:2.25 Z X C V B')} |1 B N M , . / Shift:2.75 |1.25 ↑ |1`, `${low('Ctrl:1.5 |1 Alt:1.5 Fn _:2.25')} |1 _:2.75 Fn Alt:1.5 |1 Ctrl:1.5 |1.25 ← ↓ →`],
    made: 'Aluminium', kg: 3.54, mount: 'Rubber grommets', plate: 'aluminium plate', angle: 7,
    colours: [['Beige', '#c4bab3', '#2c2c2e'], ['Teak', '#6e6056', '#2c2c2e'], ['Void', '#3a3a3c', '#151517'], ['Polycarbonate', '#c9c9cc', '#6a2fc0']],
    works: { rim: [8, 8, 8], front: 19, corner: 2.5, edge: 0.8, sides: [[0, 0.8], [0.8, 0]],
      weight: [{ ...within({ x0: 0.1, y0: 0.2, x1: 0.88, y1: 0.72 }, [0.1, 0.2], [0.24, 0.2], [0.59, 0.43], [0.88, 0.27], [0.88, 0.55], [0.59, 0.72], [0.24, 0.49], [0.1, 0.49]), corner: 2, finish: 'mirror', raise: 0.2, marks: [{ text: 'Virgo', x: 0.11, y: 0.42, size: 0.5 }] }],
      feet: bars(14, 5.5, ...four(0.05, 0.08, 0.95, 0.91)), screws: spots([0.02, 0.04], [0.24, 0.04], [0.58, 0.2], [0.8, 0.09], [0.98, 0.04], [0.02, 0.95], [0.24, 0.8], [0.59, 0.96], [0.98, 0.95]) },
    weight: { name: 'Coated brass', about: 'Polished to a mirror, and bent like the case' }, below: 'A long dark mirror with a bend in it, the name at one end, and small screws round the edge.',
    story: 'A tenkeyless that has been folded in the middle, so that each hand gets its own straight run at it. This round was a raffle for 200. The wrist rest, bent to match, is another kilo and a half.',
    says: 'I straightened the desk, the chair and the mat. It was never the desk.',
  },
  'lz-ergo': {
    size: 'alice', name: 'LZ ErGO', by: 'LifeZone', year: 2016, price: 440, units: 49,
    kind: 'Bent tenkeyless', note: 'Two halves that turn away from each other', tilt: 0.075, gaps: { 1: 0.25 },
    rows: [`${low('Esc |1 F1 F2 F3 F4 F5')} |2 F6 F7 F8 F9 F10 F11 F12 |1.5 Print Lock Pause`, `${low('` 1 2 3 4 5 6')} |2 7 8 9 0 - = Backspace:2 |0.5 !Ins !Home !PgUp`, `${low('Tab:1.5 Q W E R T')} |2 Y U I O P [ ] \\:1.5 |0.5 !Del !End !PgDn`, `${low('Caps_Lock:1.75 A S D F G')} |2 H J K L : ' Enter:2.25`, `${low('Shift:2.25 Z X C V B')} |1 Fn N M , . / Shift:2.75 |1.5 ↑ |1`, `${low('Ctrl:1.5 Win Fn Alt:1.5 _:2.25')} |1 _:2.75 Alt:1.5 Fn Code Control:1.5 |1.5 ← ↓ →`],
    made: 'Aluminium', kg: null, mount: null, plate: 'aluminium or stainless steel plate', angle: 9.5,
    colours: [['Black over Grey', '#222327', '#77757a'], ['Silver over Black', '#b4b6bb', '#1d1e21']],
    works: { rim: [9, 8, 8], front: 17, corner: 2, edge: 0.8, base: 'metal', port: 0.82, seam: -7.5, sides: [[0, 7, 2, 2.4], [-9, 1.5, 1.5, 1.5], [-7.6, 1.5, 1.5, 1.5], [-7.5, 0]],
      extras: [16.25, 16.5, 16.75].map((x) => ({ kind: 'badge', x, y: 0.4, w: 0.09, h: 0.09, over: true, inset: 0, high: 1.6, ...DARK })), feet: dots(10, ...four(0.05, 0.1, 0.95, 0.88)), screws: [] },
    weight: null, below: 'One plain sheet of metal on four round feet.',
    story: 'Only 49 were offered. Five years on, a thread about bent keyboards still named it as a favourite. The 6 went to the left hand, and somebody in the queue said at once that it belonged on the right.',
    says: 'We do not discuss which hand gets the 6. Not since the last meetup.',
  },
  'lz-physix': {
    size: 'alice', name: 'LZ PhysiX', by: 'LifeZone', year: 2019, price: 496,
    kind: 'Alice with arrows', note: 'Three keys step down the right side', tilt: 0.09,
    rows: [`|0.75 ${low('Esc 1 2 3 4 5 6')} |0.75 7 8 9 0 - = Backspace:2 |0.5 !PgUp |0.5`, `|0.5 ${low('Tab:1.5 Q W E R T')} |1.25 Y U I O P [ ] \\:1.5 |0.5 !PgDn |0.25`, `|0.25 ${low('Caps_Lock:1.75 A S D F G')} |1.75 H J K L : ' Enter:2.25 |0.5 !End`, `${low('Shift:2.25 Z X C V B')} |1.25 B N M , . / Shift:1.75 ↑ |1.25`, `|0.125 ${low('Ctrl:1.5 |1.125 Alt:1.25 _:2.25 Fn')} |1.25 _:2.75 Alt:1.25 |1.25 Ctrl:1.5 ← ↓ → |0.25`],
    made: 'Aluminium', kg: null, mount: 'Plate on rubber grommets', plate: 'aluminium, steel, carbon or plastic', angle: 7,
    colours: [['Silver', '#b9bbc0', '#2a2b2e'], ['Black', '#222327', '#222327'], ['Red', '#8e1f28', '#2a2b2e'], ['Gray', '#5f6167', '#2a2b2e']],
    works: { rim: [8.8, 13, 11], front: 21, corner: 3, edge: 1, base: 'metal', seam: -9.5, sides: [[0, 1, 1, 1], [1, 0]],
      extras: [{ kind: 'badge', x: -0.1, y: -0.5, w: 2.3, h: 0.42, over: true, inset: 0, high: 1.5, hex: 'shell', finish: 'matte', text: 'PHYSIX' }],
      plates: ['left', 'right'].map((on) => ({ on, x0: 0.12, x1: 0.82, z0: 0.08, z1: 0.46, hex: '#17171a', finish: 'matte' })), feet: dots(10, ...four(0.06, 0.12, 0.94, 0.9)), screws: [] },
    weight: { name: 'Brushed stainless steel', about: 'Going by the maker\'s own list of parts', hidden: true }, below: 'A plain dark base on four round feet.',
    story: 'The plate rests on rubber, and no screw goes through it. LifeZone thought enough of the shape to sell it again a year later, with a slightly different top and a new name, the Phase.',
    says: 'Both of my elbows say thank you. My wrists want it in writing.',
  },
  metanoia: {
    size: '65', name: 'Metanoia', by: 'AKB', year: 2026, price: 399,
    kind: '65%, one more column', note: 'Four F keys down the left, and a badge above them',
    rows: ['|1.25 Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2 Del', `F1 |0.25 ${TAB} PgUp`, `F2 |0.25 ${CAPS} PgDn`, 'F3 |0.25 Shift:2.25 Z X C V B N M , . / Shift:1.75 ↑ End', 'F4 |0.25 Ctrl:1.25 Super:1.25 Alt:1.25 _:6.25 Alt:1.25 Fn:1.25 |0.5 ← ↓ →'],
    made: 'Aluminium', kg: 1.71, kgAbout: 'built, or up to 2.21', mount: 'Top mount', plate: 'carbon, aluminium or plastic plate', angle: 7,
    colours: [['Alta Dolch', '#26262a', '#6b6462'], ['Alta Luna', '#a9a8ae', '#3d3d44'], ['Alta Corde', '#6e2233', '#6e2233'], ['Alta Labe', '#0f5674', '#123a50']],
    works: { rim: [8, 10, 9.6], front: 17.1, corner: 4, edge: 1, base: 'metal', seam: [[0, 4], [1, 12]], sides: [[0, 0.8, 0.8, 3], [4, 0]],
      extras: [{ kind: 'badge', x: 0, y: 0, w: 1, h: 1, hex: 'shell', finish: 'satin', high: 1.9 }, ...[[0.2, 0.22], [0.68, 0.3], [0.5, 0.68]].map(([x, y]) => ({ kind: 'knob', x, y, w: 0.2, h: 0.2, over: true, inset: 0, high: 2.7, hex: '#c9c9cc', finish: 'mirror' }))],
      weight: [
        { x0: 0.112, y0: 0.03, x1: 0.888, y1: 0.592, corner: 1, finish: 'matte', raise: -0.5, cut: true },
        { x0: 0.12, y0: 0.045, x1: 0.88, y1: 0.578, corner: 0.6, finish: 'satin', raise: 0.2, marks: [252, 226, 203, 164, 141, 119, 40].map((gap) => ({ art: 'ring', x: 0.885, y: 1, gap, thick: 1 })) },
        { ...within({ x0: 0.71, y0: 0.32, x1: 0.876, y1: 0.572 }, ...Array.from({ length: 13 }, (_, i) => [0.793 - Math.cos((i / 12) * Math.PI) * 0.081, 0.57 - Math.sin((i / 12) * Math.PI) * 0.243])), corner: 0.2, hex: '#c9c9cc', finish: 'mirror', raise: 0.6 },
        ...[[0.162, 0.18, 5], [0.238, 0.48, 7.5], [0.317, 0.13, 15], [0.452, 0.324, 6], [0.569, 0.154, 11], [0.653, 0.1, 4.5], [0.667, 0.49, 8]].map(([x, y, d]) => ({ x0: x - d / 690, x1: x + d / 690, y0: y - d / 230, y1: y + d / 230, form: 'round', hex: '#c9c9cc', finish: 'mirror', raise: 0.6 }))],
      feet: bars(16, 5.5, [0.069, 0.154], [0.926, 0.154], [0.066, 0.89], [0.928, 0.89]), screws: spots([0.014, 0.035], [0.984, 0.035], [0.014, 0.962], [0.986, 0.962], [0.498, 0.962]) },
    weight: { name: 'A small solar system', about: 'Metal discs, on orbits cut into the bottom' }, below: 'Seven planets on their orbits, and half of a sun at one end. Five small screws round the edge.',
    story: 'Metanoia is Greek for a change of mind, and it leaves you room for one. The badge at the top left comes out if you would sooner have a key there. The planets are underneath, where only you know about them.',
    says: 'I changed my mind about buying one. Then I changed it back.',
  },
};
