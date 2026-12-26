// Ten more real keyboards of forty percent and under, down to one with twenty-eight keys.
// What the rows and the cases mean is explained in realboards.js and casework.js. No DOM in here.

import { bars, dots, four, spots } from './boardparts.js';

const U = 19.05, BRASS = '#c4a25c';
/** Any shape on the underside, with its corners in millimetres from the top left of a sheet this wide and high. */
const shape = (W, H, hex, at, like = {}) => ({ x0: 0, y0: 0, x1: 1, y1: 1, corner: 0.2, points: at.map(([x, y]) => [x / W, y / H]), hex, finish: 'matte', raise: 0, cut: true, ...like });
const oval = (cx, cy, rx, ry, lean = 0) => Array.from({ length: 28 }, (_, i) => { const t = (i * Math.PI) / 14, y = ry * Math.sin(t); return [cx + rx * Math.cos(t) - lean * y, cy + y]; });
/** Brass posts between two sheets, as you see them from the side: along which wall, and where. */
const posts = (z1, ...at) => at.flatMap(([on, w, ...where]) => where.map((x) => ({ on, x0: x - w / 2, x1: x + w / 2, z0: 0, z1, raise: 0.2, hex: BRASS, finish: 'satin' })));

// The bare board under a Gherkin: how big it is, and then a big hole and four small ones to every switch.
const GHERKIN = [10 * U + 1, 3 * U + 1], HOLES = [[0, 0, 2, '#08160c'], [-3.8, 2.5, 0.9, '#d9ddd6'], [2.5, 5, 0.9, '#d9ddd6'], [-1.3, -5, 0.8, '#d9ddd6'], [1.3, -5, 0.8, '#d9ddd6']];
const drilled = Array.from({ length: 30 }, (_, i) => [0.5 + ((i % 10) + 0.5) * U, 0.5 + (Math.floor(i / 10) + 0.5) * U]).flatMap(([x, y]) => HOLES.map(([dx, dy, r, hex]) => ({ x0: (x + dx - r) / GHERKIN[0], y0: (y + dy - r) / GHERKIN[1], x1: (x + dx + r) / GHERKIN[0], y1: (y + dy + r) / GHERKIN[1], form: 'round', hex, finish: 'matte', raise: -0.4, cut: true })));

const ALPHA = [10 * U + 2, 3 * U + 2];

export const BOARDS = {
  gherkin: {
    size: '40', name: 'Gherkin', by: '40percent.club', year: 2016, price: 35, priceAbout: 'about, for a kit without switches',
    kind: '30%, in a grid', note: '30 keys, and the bottom row does two jobs', rows: ['Q W E R T Y U I O P', 'A S D F G H J K L Esc', 'Z X C V !Backspace !_ B N M Enter'],
    made: 'Two circuit boards, no case', kg: null, mount: 'Switches soldered to the board', plate: 'no plate at all', angle: null,
    colours: [['Green', '#1d7a3a'], ['Black', '#212124']],
    works: { angle: 0, rim: [0.5, 0.5, 0.5], lid: -7, front: 9.2, corner: 2, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 1.5], [7.6, 1.5], [7.6, 0]], port: 0.95,
      plates: [...['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0, z1: 0.8, hex: '#17201a', finish: 'matte' })), ...posts(0.8, ['front', 0.016, 0.1, 0.3, 0.5, 0.7, 0.9], ['back', 0.016, 0.1, 0.3, 0.5, 0.7, 0.9], ['left', 0.05, 0.33, 0.67], ['right', 0.05, 0.33, 0.67])],
      weight: drilled, marks: [{ text: 'GHERKIN', x: 0.42, y: 0.5, size: 3, ink: '#e6e9e4', deep: 0, shade: 0 }],
      feet: dots(8, ...four(0.03, 0.1)), screws: spots(...[0.1, 0.3, 0.5, 0.7, 0.9].flatMap((x) => [[x, 0.035], [x, 0.965]]), [0.011, 0.33], [0.011, 0.67], [0.989, 0.33], [0.989, 0.67]).map((s) => ({ ...s, r: 1.3 })) },
    weight: null, below: 'Its name in big white letters. The bottom is a second circuit board with nothing soldered to it.',
    story: 'It was the smallest thing its designer had made with ordinary switches, and then the files went online for anybody. Tap a key in the bottom row and you get a letter. Hold it down and it is something else.',
    says: 'Thirty keys. I have a cardigan with more buttons.',
  },
  'jd40-mk2': {
    size: '40', name: 'JD40 Mk. II', by: 'Carpe Keyboards and Wilba', year: 2016, price: 65, priceAbout: 'for the circuit board alone',
    kind: '40%', note: '40 keys with one long space bar', rows: ['Esc Q W E R T Y U I O P Backspace', 'Tab:1.25 A S D F G H J K L Enter:1.75', 'Shift:1.75 Z X C V B N M , Shift:1.25 .', 'Control:1.25 !Code !Alt _:6.25 Fn:1.25 Control:1.25'],
    made: 'Milled metal', kg: null, mount: 'Tray mount', plate: 'brushed metal plate', angle: null,
    colours: [['Grey', '#5b5860']],
    works: { angle: 4, rim: [6.5, 6, 8], lid: 2.4, front: 16, corner: 6, edge: 1.2, sides: [[0, 1], [1, 0]], port: 0.09, feet: dots(9, ...four(0.06, 0.13)), screws: [] },
    weight: null, below: 'A plain metal tray. The circuit board inside is bright red, and only the builder gets to see it.',
    story: 'The first JD40 had its brains on a separate little board. For the second they went on to the main one. In 2014 the first came second in a vote for the best small keyboard, two votes behind the winner.',
    says: 'It lost by two votes. I have two hands. I have thought about this a lot.',
  },
  'le-chiffre': {
    size: '40', name: 'Le Chiffre', by: 'tominabox1', year: 2020, price: 40, priceAbout: 'guessed from the same maker\'s QAZ',
    kind: '30%, split in one case', note: 'Drawn straight. The halves really lean', tilt: 0.1, gaps: { 3: 0.125 },
    rows: ['vQ vW E vR vT |1.5 vY vU I vO vP', 'vA vS D vF vG |1.5 vH vJ K vL v:', '*vZ vX C vV vB |1.5 vN vM , v. v/', '|1.75 !vControl:1.25 vEnter:2 |1.5 v_:2 !vFn:1.25 |1.75'],
    made: 'Printed plastic', kg: null, mount: null, plate: 'two plates, one for each hand', angle: null,
    colours: [['Clear', '#d3d3ca']],
    works: { angle: 3, rim: [9, 7, 9], lid: 3, front: 18, corner: 7, edge: 1.4, sides: [[0, 1], [1, 0]], port: 0.5,
      extras: [{ kind: 'knob', x: 5.13, y: 0.75, w: 1.24, h: 1.24, hex: '#26262a', finish: 'matte', high: 14 }, { kind: 'badge', x: 5.2, y: 2.12, w: 1.1, h: 2.3, inset: 0.4, high: 3.2, hex: '#1b1a20', finish: 'satin' }, { kind: 'screen', x: 5.46, y: 2.42, w: 0.58, h: 1.7, over: true, inset: 0, high: 3.4, hex: '#33202a' }],
      feet: dots(9, ...four(0.06, 0.12)), screws: [] },
    weight: null, below: 'Plain printed plastic. Hold it up to the light and you can see the pattern the printer left inside.',
    story: 'The middle can have a knob, a small screen, both, or nothing. The plans are free, down to the shopping list. It takes three different families of switch, so nobody has an excuse.',
    says: 'The name is French for the number. There is not one number on it. They know.',
  },
  v4n4g0n: {
    size: '60', name: 'V4N4G0N', by: 'Trash Man', year: 2019, price: 360, priceAbout: 'for the first round', units: 25,
    kind: '45%, half a top row', note: 'The numbers stop at 6', rows: ['|0.5 1 2 3 4 5 6 |6.25', 'Esc Q W E R T Y U I O P Backspace:1.75', 'Tab:1.25 A S D F G H J K L : Enter:1.5', 'Shift:1.75 Z X C V B N M , . \u2191 Shift', 'Control:1.25 Code Alt:1.25 _:6.25 \u2190 \u2193 \u2192'],
    made: 'Aluminium and brass', kg: null, mount: 'Six rubber bumps as gaskets', plate: 'FR4 plate', angle: 4,
    colours: [['Black and Brass', '#212123', BRASS]],
    works: { rim: [6.6, 8, 7.5], lid: 3, front: 18, corner: 5, edge: 1.6, sides: [[0, 0.8], [0.8, 0]], port: 0.13,
      extras: [{ kind: 'badge', x: 7.95, y: -0.36, w: 4.95, h: 0.9, over: true, inset: 0, high: 3.15, hex: '#1d1d1f', ink: '#4a4a50', finish: 'matte', text: 'V4N4G0N' }, { kind: 'badge', x: 7.75, y: 0.6, w: 5.34, h: 0.12, over: true, inset: 0, high: 3.3, hex: BRASS, finish: 'satin' },
        ...Array.from({ length: 9 }, (_, i) => ({ kind: 'badge', x: 6.86 + i * 0.1, y: -0.4 + i * 0.112, w: 0.15, h: 0.13, over: true, inset: 0, high: 3.3, hex: BRASS, finish: 'satin' })),
        ...[0.2, 0.45, 0.7].map((y) => ({ kind: 'knob', x: 0.17, y, w: 0.16, h: 0.16, over: true, inset: 0, high: 3.3, hex: '#0c0c0e' }))],
      plates: ['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.46, z1: 0.64, finish: 'satin' })),
      feet: dots(10, ...four(0.07, 0.16)), screws: spots(...[0.02, 0.34, 0.66, 0.98].flatMap((x) => [[x, 0.035], [x, 0.965]]), [0.014, 0.35], [0.014, 0.67], [0.986, 0.35], [0.986, 0.67]) },
    weight: null, below: 'Twelve small screws, holding three layers together. The one in the middle is brass.',
    story: 'It is named after a Volkswagen camper whose roof pops up at the back, and the case steps up in the same place. There is a drawing of the van on the circuit board, under the numbers.',
    says: 'The numbers go up to six. I have arranged my life around that.',
  },
  'alpha-28': {
    size: '40', name: 'Alpha', by: 'PyroL', year: 2018, price: 20, priceAbout: 'for the circuit board alone',
    kind: '28 keys', note: 'The alphabet and two more keys', rows: ['Q W E R T Y U I O P', 'A S D F G H J K L *Fn', '|0.5 !Z X C V Shift:2 B N !M |0.5'],
    made: 'Two acrylic sheets', kg: null, mount: 'Sheets held by five posts', plate: 'acrylic plate', angle: null,
    colours: [['Clear', '#c9d5d8'], ['Green', '#1f7f55']],
    works: { angle: 0, rim: [1, 1, 1], lid: -1.5, front: 16, corner: 2.5, edge: 0.3, sides: [[0, 0], [3, 0], [3, 2.4], [13, 2.4], [13, 0]], port: 0.24,
      plates: ['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0.01, x1: 0.99, z0: 0, z1: 0.78, hex: '#2b3034', finish: 'satin' })),
      weight: [{ x0: 0.012, y0: 0.03, x1: 0.988, y1: 0.97, corner: 2, hex: '#1a1b1f', finish: 'satin', raise: -0.3, cut: true, marks: [{ text: 'ALPHA', x: 0.27, y: 0.42, size: 1.5, ink: '#e9ebec', deep: 0, shade: 0 }] },
        shape(...ALPHA, '#eceeee', oval(122, 30, 19, 26)), shape(...ALPHA, '#1a1b1f', oval(121, 30, 11, 21)),
        shape(...ALPHA, '#eceeee', [[143, 4], [152, 4], [143, 27], [147, 42], [152, 46], [159, 41], [161, 43], [153, 54], [144, 54], [138, 45], [135, 30]])],
      feet: dots(8, ...four(0.035, 0.11)), screws: spots([0.026, 0.8], [0.974, 0.8], [0.2, 0.34], [0.5, 0.34], [0.8, 0.34]).map((s) => ({ ...s, r: 1.9 })) },
    weight: null, below: 'A clear sheet and five screws. Behind it the circuit board has a white alpha as tall as itself.',
    story: 'It began as a dare to make a Gherkin with even less on it. On top the circuit board says there are too many keys. Three layers down in the first keymap, one key types out an apology from the designer.',
    says: 'I gave up commas for it. My sister says my messages sound out of breath.',
  },
  ampersand: {
    size: '40', name: 'Ampersand', by: 'whitefacemountain', year: 2023, price: 250,
    kind: '40%, a little wider', note: 'The bottom corners stand on their own', rows: ['Esc Q W E R T Y U I O P - Backspace:1.5', 'Tab:1.25 A S D F G H J K L : \' Enter:1.25', 'Shift:1.75 Z X C V B N M , . / Shift:1.75', '!Control |0.75 Alt Code _:6 Code Alt |0.75 !Control'],
    made: 'Frosted polycarbonate', kg: null, mount: 'Rubber cord round the plate', plate: 'POM plate', angle: 6,
    colours: [['Frosted', '#c3c7cf', BRASS]],
    works: { rim: [8.5, 7.5, 8], lid: 3.2, front: 19, corner: 2, edge: 0.8, sides: [[0, 0.6], [0.6, 0]], port: 0.16,
      weight: [{ x0: 0, y0: 0, x1: 1, y1: 0.24, corner: 0.3, finish: 'satin', raise: 0.2 }],
      plates: [{ on: 'back', x0: 0, x1: 1, z0: 0, z1: 0.3, finish: 'satin' }, { on: 'left', x0: 0, x1: 0.22, z0: 0, z1: 0.3, finish: 'satin' }, { on: 'right', x0: 0.78, x1: 1, z0: 0, z1: 0.3, finish: 'satin' }],
      feet: [...dots(9, [0.05, 0.1], [0.95, 0.1]), ...dots(9, [0.05, 0.92], [0.95, 0.92])], screws: [] },
    weight: { name: 'Blasted brass', about: 'A bar along the back, with no coating on it' }, below: 'Cloudy plastic, and a bar of bare brass at the back that also shows from the sides.',
    story: 'Most keyboards this small need odd sizes of key that few sets come with. This one was made thirteen and a half keys wide so that ordinary sets would have more of a chance.',
    says: 'It takes three fingers to type an ampersand on it. I just write and.',
  },
  cornelius: {
    size: '40', name: 'Cornelius', by: 'foostan', year: 2021, price: 480,
    kind: '40%, split in one case', note: 'Drawn straight. Each half leans by ten degrees', tilt: 0.05,
    rows: ['vTab vQ W E vR vT |1.25 vY vU I O vP vBackspace', "vEsc vA S D vF vG |1.25 vH vJ K L v: v'", 'vShift vZ X C vV vB |1.25 vN vM , . v/ vShift', '!v_ vControl Code |0.5 vAlt vLower v_ |0.25 vEnter vRaise vAlt |0.5 Code vControl !v_'],
    made: 'Aluminium', kg: null, mount: 'Gasket mount', plate: 'plate in black, blue, red or purple', angle: 6.5,
    colours: [['E-White', '#dde0df', '#1b1b1e'], ['Black', '#252427', '#1b1b1e'], ['Dark Grey', '#7d7872', '#1b1b1e']],
    works: { rim: [10, 7, 11], lid: 3, front: 19, corner: 2.5, edge: 0.8, sides: [[0, 1.2], [1.2, 0]], port: 0.5,
      weight: [{ x0: 0.2, y0: 0.3, x1: 0.8, y1: 0.6, corner: 0.6, finish: 'satin', raise: -0.4, marks: [{ text: 'CORNELIUS', size: 2.5, ink: '#39393e', deep: 0.4 }] }],
      feet: dots(9, ...four(0.045, 0.12)), screws: spots([0.18, 0.975], [0.4, 0.975], [0.6, 0.975], [0.82, 0.975], [0.18, 0.025], [0.82, 0.025]).map((s) => ({ ...s, r: 1.5 })) },
    weight: { name: 'Blackened brass', about: 'A long bar with its name on it' }, below: 'A black bar let into the metal, with CORNELIUS along it in letters you could read from a bus.',
    story: 'The Corne comes in two halves and its plans are free. Its designer then made this one, in one piece, and kept most of the plans. As it arrives, the two keys in the bottom corners do nothing at all.',
    says: 'I used to lose half my keyboard at a time. Now I lose all of it at once.',
  },
  'inland-47': {
    size: '40', name: 'Inland 47', by: 'Inland, for Micro Center', year: 2023, price: 40, priceAbout: 'ready built, in 2026',
    kind: '40%, in a grid', note: 'One key in the middle is twice as wide', rows: ['Esc Q W E R T Y U I O P Backspace', 'Tab A S D F G H J K L : Enter', 'Shift Z X C V B N M , . \u2191 /', 'Control Code Alt Hyper !Lower _:2 !Raise Fn \u2190 \u2193 \u2192'],
    made: 'Sold ready built', kg: null, mount: null, plate: null, angle: null,
    colours: [['Black', '#242427']],
    works: { angle: 3, rim: [3, 3, 3.6], lid: 0.8, front: 15, corner: 1.5, edge: 0.5, sides: [[0, 0.8], [0.8, 0]], port: 0.5, feet: dots(8, ...four(0.05, 0.12)), screws: [] },
    weight: null, below: 'Plain black, with rubber feet. Everything it has to show you is on the top.',
    story: 'Keyboards this small mostly come from group buys, or in bags of parts. This one is the house brand of a chain of computer shops. It cost about fifty dollars in 2023, and forty by 2026.',
    says: 'I went in for a printer cable. I still have no printer cable.',
  },
  jd45: {
    size: '40', name: 'JD45', by: 'Carpe Keyboards', year: 2016, price: 180, priceAbout: 'and up, before the postage',
    kind: '40%', note: '47 keys and two short space bars', rows: ['Esc Q W E R T Y U I O P [ Backspace', 'Tab:1.25 A S D F G H J K L : Enter:1.75', 'Shift:1.75 Z X C V B N M , . / Shift:1.25', 'Control:1.25 !Fn Code:1.25 Alt:1.25 Backspace:1.75 _:1.75 Alt:1.25 Menu:1.25 !Fn Control:1.25'],
    made: 'Aluminium, from one block', kg: null, mount: 'Tray mount', plate: 'aluminium plate', angle: null,
    colours: [['Black', '#25262d'], ['Silver', '#c3cac9']],
    works: { angle: 4, rim: [5.5, 6, 7.5], lid: 2.6, front: 16, corner: 6, edge: 1.2, sides: [[0, 1], [1, 0]], port: 0.09, feet: bars(20, 6, ...four(0.09, 0.09)), screws: [] },
    weight: null, below: 'The case is one solid piece of metal, so there is nothing to undo from this side.',
    story: 'You could have it built, with keycaps on, or as a bag of parts. There was a second case with the two bottom corners filled in, for people who missed their HHKB. The switches could be MX or Alps.',
    says: 'There are two keys marked Fn. I had hoped for twice the fun.',
  },
};
