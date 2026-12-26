// Six that fit nowhere else: the biggest keyboard there is, two small runs from Malaysia and Korea, one from a club in Vietnam, one that came once, and one with a ruler for a foot.
import { CAPS, NUMBERS, SHIFT, TAB, TILDE, bars, dots, four, slab, spots, within } from './boardparts.js';

const { PI, cos, sin, min, max } = Math, BRASS = '#c9a75e';
/** A piece with these corners, which are in millimetres from its middle, on an underside `W` by `H` millimetres. */
const cutOut = (W, H, x, y, mm, more) => {
  const at = mm.map(([a, b]) => [x + a / W, y + b / H]), xs = at.map((p) => p[0]), ys = at.map((p) => p[1]);
  return { ...within({ x0: min(...xs), y0: min(...ys), x1: max(...xs), y1: max(...ys) }, ...at), ...more };
};
const round = (r, degrees) => [r * sin((degrees * PI) / 180), -r * cos((degrees * PI) / 180)];
/** A sun with eight rays that get wider outwards, and a star with five points. The first of them points to the back, or to the front with `turn`. */
const sun = (r) => Array.from({ length: 8 }, (_, i) => [[r * 0.6, i * 45 - 13], [r * 0.97, i * 45 - 14], [r, i * 45], [r * 0.97, i * 45 + 14], [r * 0.6, i * 45 + 13]].map(([q, a]) => round(q, a))).flat();
const star = (r, turn = 0) => Array.from({ length: 10 }, (_, i) => round(i % 2 ? r * 0.42 : r, i * 36 + turn));

const KIRA = [382.5, 136.1], INLAY = { corner: 0.2, hex: BRASS, finish: 'satin', raise: -0.2, bevel: 0.3 };

export const BOARDS = {
  'hyper-7': {
    size: 'tkl', name: 'Hyper 7', by: 'MechBoards', year: 2025, price: 350, priceAbout: 'for the kit, without switches or caps', units: 500,
    kind: '178 keys, six blocks', note: 'The upper three blocks tip up towards you', gaps: { 3: 1 },
    rows: ['Help:2 Macro:2 |0.5 Terminal:2 Quote:2 Over_Strike:2 Clear_Input:2 Clear_Screen:2 Hold_Output:2 Stop_Output:2 Abort:2 Break:2 Resume:2 |0.5 Call:2 Reset:2',
      'Local:2 Network:2 |0.5 System:2 Refresh:2 Buffers:2 ■:2 ●:2 ▲:2 ◆:2 Repeat:2 Transmit:2 Status:2 |0.5 Suspend:2 Caps_Lock:2',
      '*F1 F2 Close Open |0.5 Escape:2 ? ! @ £ € ¥ . . . . - < > | { } Complete:2 |0.5 ^ % # $',
      'F3 F4 Find Write |0.5 Compose:1.5 ~ : 1 2 3 4 5 6 7 8 9 0 - = \\ { } Undo:1.5 |0.5 - / * -',
      'F5 F6 Mark Undo |0.5 Paste Cut:1.5 Tab:1.5 Q W E R T Y U I O P [ ] Bsp:1.5 Clear:1.5 Begin |0.5 7 8 9 +',
      "F7 F8 Select Debug |0.5 Function:1.5 Mode:1.5 Top:1.5 A S D F G H J K L ; ' Return:1.5 Line:1.5 Page:1.5 |0.5 4 5 6 &",
      'F9 F10 TTY Lock |0.5 Begin End Symbol:1.5 Shift:1.5 Z X C V B N M , . / Shift:1.5 Symbol:1.5 ↑ Meta |0.5 1 2 3 =',
      'F11 F12 Home EOF |0.5 Prior Next Smol Hyper:1.5 Alt:1.5 _:7 Super Hyper:1.5 Meta:1.5 ← ↓ → |0.5 Del 0 . Fun'],
    made: 'Stainless steel', kg: 5, mount: 'Held to its plate by the switches', plate: 'stainless steel plate', angle: 5,
    colours: [['Grey', '#464c56'], ['Black', '#19191b'], ['Cream', '#e4dbc8'], ['Stainless Steel', '#a49e95']],
    works: { angle: 10, rim: [21.3, 24, 24.5], front: 20, corner: 1.2, edge: 0.9, sides: [[0, 0.8], [2.4, 0.8], [2.4, 0]],
      extras: [[11.05, -3.05, 6.9, 0.5], [11.05, -2.6, 0.5, 1.36], [17.45, -2.6, 0.5, 1.36]].map(([x, y, w, h]) => ({ kind: 'badge', x, y, w, h, inset: 0.4, high: 5, hex: '#c3c6cb', finish: 'satin' })),
      feet: dots(10, ...four(0.022, 0.045), [0.5, 0.045]), screws: spots([0.012, 0.12], [0.012, 0.33], [0.012, 0.45], [0.988, 0.12], [0.988, 0.33], [0.988, 0.45], [0.012, 0.88], [0.988, 0.86], [0.05, 0.965], [0.29, 0.965], [0.53, 0.965], [0.76, 0.965], [0.96, 0.93]).map((s) => ({ ...s, r: 1.7 })) },
    weight: null, below: 'One flat sheet of steel, thirteen small screws round the edge, and the handle you carry it by.',
    story: 'Drawn after the keyboards of the Lisp machines in the 1970s, only with many more keys. In the software written for it, the key with a triangle types a sentence about the illuminati. Nobody has explained this.',
    says: 'One of these keys is called Smol. It is not talking about itself.',
  },
  'kira-exs': {
    size: 'tkl', name: 'KIRA EXS', by: 'thesiscamper, for Monokei', year: 2018, price: 390, units: 25,
    kind: '96%', note: 'A number pad, and arrows a quarter key low',
    rows: ['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Print Lock |0.5 Ins Home PgUp PgDn', `${TILDE} |0.5 Del / * -`, `${TAB} |0.5 7 8 9 +`, `${CAPS} |0.5 4 5 6 _`, `${SHIFT} Shift:1.75 |0.25 v↑ |0.25 1 2 3 Enter`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Control:1.5 |0.25 v← v↓ v→ |0.25 0 . _'],
    made: 'Metal, with a clear stripe', kg: 3.3, kgAbout: 'about, for the whole kit', mount: null, plate: 'aluminium, brass or plastic plate', angle: 8,
    colours: [['Silver', '#c4c6ca', BRASS], ['Grey', '#55555c', BRASS], ['Red', '#a51f2d', BRASS]],
    works: { rim: [5.5, 10, 7], front: 20.4, corner: 1.2, edge: 0.6, sides: [[0, 1, 15, 8], [-15.2, 0]],
      plates: ['back', 'left', 'right', 'front'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.01, z1: 0.17, hex: '#eceef0', finish: 'satin' })),
      weight: [cutOut(...KIRA, 0.5, 0.52, sun(17), INLAY), cutOut(...KIRA, 0.44, 0.425, star(6.4), INLAY), cutOut(...KIRA, 0.56, 0.425, star(6.4), INLAY), cutOut(...KIRA, 0.5, 0.715, star(6.8, 180), INLAY)],
      feet: dots(9, [0.07, 0.17], [0.93, 0.17], [0.045, 0.9], [0.955, 0.9]), screws: spots([0.035, 0.96], [0.34, 0.965], [0.66, 0.965], [0.965, 0.96]) },
    weight: { name: 'Matte brass', about: 'It shows through holes cut as a sun and stars' }, below: 'A sun with eight rays and three stars, cut right through the case, with a sheet of brass behind them.',
    story: 'Twenty-five were made and names were drawn for them. The bright stripe round the middle is a separate layer between the two halves. It came in acrylic, and for 38 dollars more you could have it in aluminium.',
    says: 'The sun only comes out when I turn it over. Same as last winter.',
  },
  'lz-st': {
    size: '65', name: 'LZ St', by: 'LZ (LifeZone)', year: 2017, price: 396,
    kind: '65%', note: 'Two spare keys up in the corner, on their own', rows: [`${NUMBERS} |0.5 Ins`, `${TAB} |0.5 Del`, CAPS, `${SHIFT} Shift:2.25 ↑`, 'Control:1.25 Code Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Control:1.25 ← ↓ →'],
    made: 'Aluminium', kg: null, mount: null, plate: 'red aluminium or steel plate', angle: 11,
    colours: [['Silver', '#c6c8cb', '#c6a664'], ['Black', '#202123', '#c6a664'], ['Red', '#b02635', '#c6a664']],
    works: { rim: [5, 11, 12], front: 15.5, corner: 1, edge: 0.5, sides: [[0, 0.4], [0.4, 0]], seam: -12,
      weight: [{ x0: 0.052, y0: 0.145, x1: 0.948, y1: 0.7, corner: 1, finish: 'brushed', raise: 0.1, marks: [{ text: 'LZ St', size: 2, y: 0.5 }] }],
      feet: dots(7, ...four(0.055, 0.065)), screws: [...spots(...four(0.022, 0.055), [0.5, 0.045], [0.5, 0.95]), { x: 0.19, y: 0.42, r: 1.6 }, { x: 0.81, y: 0.42, r: 1.6 }] },
    weight: { name: 'Brushed brass', about: 'Or stainless steel, with its name cut in outline' }, below: 'A wide brass plate held by two screws, nearer the back than the front, with its name in the middle.',
    story: 'It leans at eleven degrees, which is a lot. The order page said there would be no letters on the brass, and five days later it said there would. They were posted from Korea in boxes printed with melons.',
    says: 'It came in a melon box. For a minute I was pleased about the melon.',
  },
  vn66: {
    size: '65', name: 'VN66', by: 'VNMK, made by EVE', year: 2019, price: 425, units: 17,
    kind: '65%, wide border', note: 'A knob in the corner, or a key if you prefer', rows: [`*${TILDE} |1.25`, `${TAB} |0.25 Del`, CAPS, `${SHIFT} Shift:1.75 |0.25 v↑`, 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.5 Control:1.5 |0.25 v← v↓ v→'],
    made: 'Aluminium', kg: 3.8, kgAbout: '4.5 with switches and caps', mount: 'Top mount', plate: 'brass plate', angle: 7,
    colours: [['White', '#e9e7e3', BRASS], ['Dark Blue', '#3b4f70', BRASS], ['Black', '#2a2b2e', BRASS]],
    works: { rim: [23.5, 15.5, 21], front: 18.5, corner: 7, edge: 4.5, sides: [[0, 1, 26, 17], [-17.5, 0.4], [-17, 0]], seam: -12.6, port: 0.5,
      extras: [{ kind: 'knob', x: 15.25, y: 0.02, w: 1, h: 1, hex: '#c08f45', high: 11 }, { kind: 'badge', x: 15.33, y: 2.05, w: 0.84, h: 0.84, hex: BRASS, finish: 'satin', text: 'VN', high: 1.9 }],
      weight: [{ x0: 0.17, y0: 0.545, x1: 0.83, y1: 0.725, corner: 10, finish: 'satin', raise: 0.2 }], feet: bars(200, 4, [0.5, 0.42], [0.5, 0.87]), screws: [] },
    weight: { name: 'Sandblasted brass', about: 'A long bar here, and a second one inside' }, below: 'A long brass bar with round ends, between two strips of rubber. The back and the sides slope away.',
    story: 'A keyboard club in Vietnam made seventeen and drew lots for them. Twelve stayed at home and five went abroad. The border comes from an Apple of the 1980s, and its proportions come from the Fibonacci numbers.',
    says: 'I measured it, and it really is Fibonacci. I had a quiet weekend.',
  },
  lyra: {
    size: '40', name: 'Lyra', by: 'alexbarb', year: 2020, price: 260,
    kind: '40% and a number pad', note: 'A split space bar, a long way off centre', rows: ['Esc Q W E R T Y U I O P [ ] Backspace 7 8 9', "Tab:1.25 A S D F G H J K L ; ' Enter:1.75 4 5 6", 'Shift:1.75 Z X C V B N M , . / Shift:1.25 ↑ 1 2 3', 'Control:1.25 !Code Alt:1.25 _:2.25 !Lower:1.25 _:2.75 Alt:1.25 !Control ← ↓ → 0 .'],
    made: 'Hard 7075 aluminium', kg: 0.81, mount: 'The plate is screwed to the case', plate: 'black POM plate', angle: 6,
    colours: [['Cobalt', '#323035'], ['Blue Titanium', '#24505f'], ['Polar Blue', '#4c86b4'], ['Pink Champagne', '#a87786'], ['Bright Purple', '#7f4f9f'], ["Robin's Egg Blue", '#5cc9be'], ['Corvette Yellow', '#f0a81f']],
    works: { rim: [7.3, 14.2, 13.6], front: 16, corner: 4, edge: 2.2, sides: slab(13.5, 1.6, 2.4, 2.4), feet: dots(9, [0.03, 0.09], [0.97, 0.09], [0.03, 0.89], [0.97, 0.89]), screws: [] },
    weight: null, below: 'Nothing at all but four round feet, each in its own shallow hollow. Even the screws are inside.',
    story: 'The colour is Cerakote, a ceramic coating mostly sold for guns. You chose the number pad on the left or on the right. The maker promised one run and no second, and then the circuit boards got stuck in Poland.',
    says: 'The space bar is well off to one side. After a year, so am I.',
  },
  'work-louder-nomad-e': {
    size: '65', name: 'Nomad [E]', by: 'Work Louder', year: 2024, price: 350,
    kind: '65%, low profile', note: 'Three knobs, a screen, and four round buttons',
    rows: ['|1.75 Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:1.75 |1', '|1.75 Tab:1.75 Q W E R T Y U I O P [ ] \\ Del', "|1.75 Caps_Lock:2 A S D F G H J K L ; ' Enter:1.75 PgUp", '|1.75 Shift:2.25 Z X C V B N M , . / Shift:1.5 ↑ PgDn', '|1.75 Fn Control Alt Code:1.25 _:6 Code:1.5 Alt ← ↓ →'],
    made: 'Polycarbonate over aluminium', kg: null, mount: null, plate: null, angle: null, takes: ['gateron-ks-33-low-profile-red', 'gateron-ks-33-low-profile-brown', 'gateron-ks-33-low-profile-blue'],
    colours: [['Graphite', '#454348'], ['Chalk', '#e6e5e2'], ['Atomic', '#8f9294'], ['Atomic Purple', '#54427a']],
    works: { angle: 4.2, rim: [3.1, 14, 4.5], lid: 2.2, front: 14, corner: 3, edge: 0.8, seam: 3.5, sides: [[0, 0.8], [0.8, 0]], curve: [[0, 0], [1, 8.35]], port: 0.06,
      plates: [{ on: 'back', x0: 0.03, x1: 0.97, z0: 0.14, z1: 0.8, hex: '#242327', finish: 'matte' }],
      extras: [...[[0.2, 0.02], [0.92, 0.02], [16.52, 0.02]].map(([x, y], i) => ({ kind: 'knob', x: x + (i > 1 ? 0.18 : 0), y: y + 0.18, w: 0.62, h: 0.62, inset: 0.4, high: 12.5, hex: '#1d1c1f' })), { kind: 'screen', x: 0.24, y: 1.1, w: 1.24, h: 2.2, text: '12:17', high: 2.5 },
        ...[[0.24, 3.55], [0.9, 3.55], [0.24, 4.2], [0.9, 4.2]].map(([x, y]) => ({ kind: 'knob', x, y, w: 0.58, h: 0.58, inset: 0.4, high: 3.8, hex: '#232226' }))],
      weight: [{ ...within({ x0: 0.033, y0: 0.096, x1: 0.967, y1: 0.905 }, [0.033, 0.096], [0.098, 0.096], [0.098, 0.245], [0.902, 0.245], [0.902, 0.096], [0.967, 0.096], [0.967, 0.905], [0.033, 0.905]), corner: 1.2, hex: '#2a292d', finish: 'matte', raise: 0.3, marks: [{ text: 'NOMAD [E]', size: 1.5, y: 0.5, ink: '#0f0f11', deep: 0, shade: 0 }] }],
      feet: [{ x: 0.5, y: 0.147, w: 262, h: 16, r: 7, high: 7 }], screws: [] },
    weight: null, below: 'A dark panel, and one long bar across the back that lifts it. The bar pulls off, and it is a ruler.',
    story: 'It was paid for by crowdfunding. By the maker\'s own count, under 15 in every 100 of the first thousand were faulty, some with sticky knobs, so the moulds were changed. A timer on the screen tells you when to rest.',
    says: 'The foot is a ruler. I have now measured everything on this table.',
  },
};
