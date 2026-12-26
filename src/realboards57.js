// Real keyboards, pack 57: TKL, part 4. Sources and guesses are in notes/57.json.
import { dots, bars, four, spots, slab, TKL } from './boardparts.js';

const WKL = 'Control:1.5 |1 Alt:1.5 _:7 Alt:1.5 |1 Control:1.5';
const WITH_WIN = 'Control:1.25 Code:1.25 Alt:1.25 _:6.25 Alt:1.25 Code:1.25 Fn:1.25 Control:1.25';
const WITH_F13 = 'Esc |0.25 F1 F2 F3 F4 |0.25 F5 F6 F7 F8 |0.25 F9 F10 F11 F12 |0.25 F13 |0.25 Print Lock Pause';

/** A closed line round (cx, cy), in shares of the underside. What falls outside the case is not drawn. */
const ring = (cx, cy, rx, ry, raise = 0) => ({
  x0: 0, y0: 0, x1: 1, y1: 1, corner: 0.5, raise, bevel: 3, finish: 'satin', cut: true,
  points: Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 2 * Math.PI; return [Math.min(1.03, Math.max(-0.03, cx + rx * Math.cos(a))), Math.min(1.06, Math.max(-0.06, cy + ry * Math.sin(a)))]; }),
});

/** The long hollow along a short side of the Koala: straight on the outside, bowed on the inside. */
const hollow = (x, way) => ({
  x0: 0, y0: 0, x1: 1, y1: 1, corner: 0.3, raise: 0, bevel: 0.4, finish: 'satin', cut: true,
  points: [[x, 0.1], ...Array.from({ length: 11 }, (_, i) => { const t = (i + 1) / 12; return [x + way * 0.026 * Math.sin(t * Math.PI), 0.1 + 0.8 * t]; }), [x, 0.9]],
});

export const BOARDS = {
  'linworks-montage': {
    size: 'tkl', name: 'Montage', by: 'Linworks', year: 2019, price: 350,
    kind: 'TKL, winkeyless', note: 'Fifty of them sold in 84 seconds', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium, brass and steel', kg: 2.65, mount: 'Sandwich, fixed top and bottom', plate: 'aluminium plate, or brass', angle: 6.5,
    colours: [['Lin Choice', '#20729a', '#b8965a'], ['Black', '#232428', '#b8965a'], ['Silver', '#c2c4c8', '#b8965a']],
    works: { rim: [5, 7, 8.5], front: 16.5, port: 0.83, corner: 1.5, edge: 0.5, sides: slab(16, 0.5, 0, 5.5), seam: -7,
      plates: [{ on: 'back', x0: 0.69, x1: 0.9, z0: 0, z1: 0.36, hex: '#c5c8cc', finish: 'brushed', text: 'MONTAGE', most: 1 }],
      weight: [
        { x0: 0.08, y0: 0.215, x1: 0.93, y1: 0.58, corner: 2, finish: 'satin', raise: 0.2 },
        { x0: 0.71, y0: 0, x1: 0.91, y1: 0.045, corner: 0.5, hex: '#c5c8cc', finish: 'brushed', raise: 0.1 },
      ],
      feet: dots(8, ...four(0.05, 0.09, 0.95, 0.91)), screws: spots([0.1, 0.395], [0.91, 0.395], [0.05, 0.025], [0.36, 0.025], [0.665, 0.025], [0.955, 0.025], [0.05, 0.965], [0.36, 0.965], [0.665, 0.965], [0.955, 0.965]) },
    weight: { name: 'Brass and stainless steel', about: 'The steel block sits in the back wall' }, below: 'A long brass weight on two screws, and the edge of a steel block along the back.',
    story: 'Fifty were on offer and they went in 84 seconds. Ten more people were in before the two minute mark, and they were let in too. Fifteen others were all brass, for 500 dollars more.',
    says: 'I was the fifty-first. I have never been so glad to be late for something.',
  },
  'owlab-mr-suit': {
    size: 'tkl', name: 'Mr. Suit', by: 'Owlab', year: 2021, price: 390, priceAbout: 'what the second version cost',
    kind: 'Winkeyless TKL, F13', note: 'The best looking parts are on the inside', ...TKL(WKL, WITH_F13, 0.25),
    made: 'Aluminium', kg: null, mount: 'Gasket, in silicone socks', plate: null, angle: null,
    colours: [['Teal', '#17465a', '#3a3d46'], ['Black', '#222327', '#3a3d46'], ['White', '#e4e3df', '#c9a45a']],
    works: { rim: [5, 9, 9], front: 18, angle: 8, port: 0.5, corner: 2, edge: 0.7, sides: [[0, 7, 3, 5], [9, 0]], seam: 9,
      feet: dots(10, ...four(0.08, 0.12, 0.92, 0.86)), screws: spots([0.03, 0.05], [0.35, 0.05], [0.65, 0.05], [0.97, 0.05], [0.03, 0.95], [0.35, 0.95], [0.65, 0.95], [0.97, 0.95]) },
    weight: { name: 'Three dark mirror plates', about: 'With a bow tie on them, inside the case', hidden: true }, below: 'Plain, with four round feet. The show is on the other side of this wall.',
    story: 'Owlab put its best work where nobody looks. Under the circuit board are three mirror plates, with a bow tie and the name on them. You see them once, on the day you build it.',
    says: 'There is a bow tie in there. It is a bit overdressed for what I type.',
  },
  norbatouch: {
    size: 'tkl', name: 'Norbatouch', by: 'Norbauer & Co.', year: 2016, price: 200, priceAbout: 'for the case alone',
    kind: 'TKL case, for a donor', note: 'This one has a MasterKeys Pro S inside', ...TKL(WITH_WIN),
    made: 'Aluminium', kg: null, mount: 'As the Cooler Master inside it', plate: null, angle: null,
    colours: [['Grey', '#847b74'], ['Black', '#25262a'], ['Aerospace Aluminium', '#b9bbc0'], ['White', '#e6e5e0']],
    works: { rim: [7, 11.5, 11.5], front: 24.8, angle: 7.9, port: 0.8, corner: 2.5, edge: 0.8, sides: [[0, 0.5], [0.5, 0]], seam: -5, curve: [[0, 0], [1, 20]],
      feet: dots(10, [0.04, 0.91], [0.96, 0.91]).concat(dots(13, [0.07, 0.19], [0.93, 0.19]).map((f) => ({ ...f, high: 16.2 }))),
      screws: spots([0.02, 0.03], [0.26, 0.03], [0.74, 0.03], [0.98, 0.03], [0.02, 0.97], [0.26, 0.97], [0.74, 0.97], [0.98, 0.97]) },
    weight: null, below: 'Plain aluminium and eight screws. The two tall cone feet at the back were an extra.',
    story: 'A better suit of clothes for a plastic Cooler Master. You take yours apart and move the insides over. A later powder finish was matched to the consoles in Star Trek: The Next Generation.',
    says: 'It has the same finish as a starship. I use it to order cat food.',
  },
  'noxary-280': {
    size: 'tkl', name: 'Noxary 280', by: 'Noxary', year: 2018, price: 550, priceAbout: 'what one buyer paid',
    kind: 'TKL, winkeyless', note: 'The brass goes right through the bottom', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium and brass', kg: 2.28, kgAbout: 'for the case and its brass', mount: 'Top mount', plate: 'aluminium, brass or polycarbonate', angle: 8,
    colours: [['Blue Gray', '#5b6784', '#c2a562'], ['Pink', '#c9779a', '#c2a562'], ['Ultra Violet', '#3f2566', '#c2a562'], ['Lightning Silver', '#c3c5c9', '#c2a562'], ['Jet Black', '#222326', '#c2a562'], ['Crimson Red', '#8e1f2b', '#c2a562'], ['Olive Green', '#5a5d3c', '#c2a562']],
    works: { rim: [4.6, 7, 8], front: 15, port: 0.5, corner: 3, edge: 0.6, sides: [[0, 0.5], [0.5, 0]], seam: 7.5,
      weight: [{ x0: 0.128, y0: 0.17, x1: 0.878, y1: 0.51, corner: 2, finish: 'satin', raise: 0.2, marks: [{ text: 'NOXARY 280', x: 0.5, y: 0.5, size: 1.2 }] }],
      feet: dots(8, ...four(0.05, 0.07, 0.95, 0.93)), screws: spots(...[0.02, 0.345, 0.667, 0.98].flatMap((x) => [[x, 0.022], [x, 0.978]])) },
    weight: { name: 'Bare brass', about: 'Nearly a kilo and a half of it' }, below: 'A long bar of brass with the name in small letters. The other side of it shows inside the case.',
    story: 'It had a twin, a number pad called the 220. Both were ordered in the same violet, by the same number, and came back in two different ones. The maker posted the photos and offered some money back.',
    says: 'The top and the bottom are nearly the same colour. I keep it away from windows.',
  },
  'otd-356-n': {
    size: 'tkl', name: 'OTD 356-N', by: 'Eungsam of OTD', year: 2008, price: 260, priceAbout: 'what the second run cost', units: 30,
    kind: 'Tenkeyless', note: 'A bright red plate, and no seam to be seen', ...TKL(WITH_WIN, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount, with a rubber ring', plate: 'red aluminium plate', angle: null,
    colours: [['Silver', '#c3c6ca'], ['Chrome', '#dfe5ea']],
    works: { rim: [8, 8, 11], front: 19, angle: 6, port: 0.77, corner: 8, edge: 0.6, sides: [[0, 0.6], [0.6, 0]], plate: '#a3262f', curve: [[0, 0], [1, 14.5]],
      feet: dots(9, [0.05, 0.92], [0.95, 0.92]).concat(dots(13, [0.055, 0.185], [0.945, 0.185]).map((f) => ({ ...f, high: 11.8 }))),
      screws: spots([0.03, 0.05], [0.35, 0.04], [0.65, 0.04], [0.97, 0.05], [0.03, 0.95], [0.35, 0.96], [0.65, 0.96], [0.97, 0.95]) },
    weight: null, below: 'No weight, only screws round the edge and two tall cone feet at the back.',
    story: 'The N is for non click: it was made for tactile switches. There is empty space left in the bottom so that they ring, and a rubber ring under the plate for some bounce. About thirty were made.',
    says: 'Listen. It pings. No, please do not fix it. It was designed to ping.',
  },
  'otd-456gt': {
    size: 'tkl', name: 'OTD 456GT', by: 'Eungsam of OTD', year: 2012, price: 330, priceAbout: 'what the 356CL before it cost',
    kind: 'TKL, winkeyless', note: 'Eleven degrees, which is steep', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium and brass', kg: null, mount: 'Top mount', plate: 'aluminium plate', angle: 11,
    colours: [['Iron Man', '#b0607a', '#b5934f'], ['Black', '#1f2024', '#b5934f'], ['Silver', '#b9bbbf', '#b5934f']],
    works: { rim: [5, 7, 10], front: 17.5, port: 0.75, corner: 1, edge: 0.5, sides: slab(17, 0.5, 2, 7), seam: -8,
      weight: [{ x0: 0.045, y0: 0.095, x1: 0.46, y1: 0.58, corner: 1, finish: 'satin', raise: 0.2 }, { x0: 0.5, y0: 0.095, x1: 0.955, y1: 0.58, corner: 1, finish: 'satin', raise: 0.2 }],
      feet: dots(8, [0.05, 0.055], [0.95, 0.055], [0.05, 0.95], [0.95, 0.95]), screws: spots([0.085, 0.33], [0.42, 0.33], [0.54, 0.33], [0.915, 0.33], [0.028, 0.03], [0.21, 0.03], [0.39, 0.03], [0.635, 0.03], [0.972, 0.03], [0.028, 0.975], [0.345, 0.975], [0.645, 0.975], [0.972, 0.975]) },
    weight: { name: 'Two brass plates', about: 'Cut in two because one cost more to make' }, below: 'Two plates of old brass side by side, each held on by two screws.',
    story: 'It takes its name from a Ferrari, the 456 GT. The pink one is called Iron Man. The brass was split into two pieces to save on machining, and there was a wrist rest to match.',
    says: 'It is named after a Ferrari. Mine mostly does the school run.',
  },
  'otd-koala': {
    size: 'tkl', name: 'OTD Koala', by: 'Korellas', year: 2011, price: 320, priceAbout: 'going by a Korean price list',
    kind: 'TKL, winkeyless', note: 'Look at the curve along the side', ...TKL(WKL, undefined, 0.25),
    made: 'Aluminium', kg: null, mount: 'Top mount', plate: 'aluminium plate', angle: null,
    colours: [['Silver', '#bfc0c2'], ['Black', '#222327'], ['Pink', '#c98a9c']],
    works: { rim: [5, 7, 9], front: 18, angle: 7, port: 0.78, corner: 3, edge: 1.4, sides: [[0, 0.8], [0.8, 0]], seam: -7, curve: [[0, 0], [0.1, 0], [0.5, 3], [0.9, 0], [1, 0]], smooth: true,
      weight: [hollow(0.05, 1), hollow(0.95, -1)],
      feet: bars(15, 6, ...four(0.105, 0.1, 0.895, 0.9)).map((f) => ({ ...f, r: 3 })), screws: spots(...four(0.03, 0.06, 0.97, 0.94), [0.36, 0.03], [0.64, 0.03], [0.36, 0.97], [0.64, 0.97]) },
    weight: null, below: 'Plain metal, with a long shallow hollow cut along each end.',
    story: 'Only the first ten had a brass weight, and this is a later one. The drawings leaked, so there are copies about. Its plate went into general use too: the TGR Jane and the Whale have the same one.',
    says: 'I have looked all over it for a koala. They sleep twenty hours a day, so I let it be.',
  },
  'project-nebula-s': {
    size: 'tkl', name: 'Nebula ver. S', by: 'Okonomiyaki, on geekhack', year: 2020, price: 420,
    kind: 'Tenkeyless', note: 'The brass is off to one side on purpose', ...TKL('Control:1.5 Code Alt:1.5 _:7 Alt:1.5 Code Control:1.5', undefined, 0.25),
    made: 'Aluminium and brass', kg: 2.3, mount: 'Top mount', plate: 'aluminium plate, or brass', angle: 7.5,
    colours: [['Lavender', '#b5a3cf'], ['Silver', '#c0c3c8'], ['Pink', '#c98893'], ['Dark Purple', '#3b2a4d'], ['Black', '#232327']],
    works: { rim: [7, 7, 8], front: 23, port: 0.8, corner: 5, edge: 2.8, sides: [[0, 2, 0.6, 6], [5, 1, 0.4, 2.4], [10, 0]], seam: -11,
      plates: [0.07, 0.37, 0.63, 0.93].map((x) => ({ on: 'back', x0: x - 0.005, x1: x + 0.005, z0: 0.3, z1: 0.62, hex: '#3c3c42', finish: 'matte' })),
      weight: [ring(0.4, 0.5, 0.62, 1.25, 1), ring(0.5, 0.49, 0.51, 0.98, 1.2), ring(0.59, 0.48, 0.41, 0.74, 1.4), ring(0.67, 0.47, 0.315, 0.54, 1.6), ring(0.73, 0.465, 0.24, 0.38, 1.8), { ...ring(0.775, 0.46, 0.155, 0.26, 0.4), cut: false, bevel: 0.6, hex: '#c2a45c' }],
      feet: dots(9, ...four(0.055, 0.12, 0.945, 0.88)), screws: spots(...four(0.03, 0.05, 0.97, 0.95)) },
    weight: { name: 'Sandblasted brass', about: 'An oval, under the Escape end' }, below: 'An oval of brass near one end. The aluminium goes away from it in bigger and bigger rings.',
    story: 'A hundred were on offer, and 61 went on the first day. It was run from Singapore by one person with a forum name. Eight months later the title of the thread said that every one had been delivered.',
    says: 'A nebula makes stars. So far mine has made one asterisk, and I was aiming for an 8.',
  },
};
