// Our own: a pocket games machine that went through the wash, hung out to dry with the socks.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { cloud, hills, part } from '../bits.mjs';

export const shows = 'A grey pocket games machine pegged on a washing line among the socks, dripping but still switched on.';

const ink = '#2b2a31', sheet = ['', '', '#b3b4b4', '', '#eceeec', '', '#f4f5f2'], grey = shades('#c9cccd'), mid = shades('#818186'), olive = shades('#6c7f53'), plum = shades('#891654'), pink = shades('#eb4861'), pale = '#e0e3e3', white = '#f4f5f2', screen = ['#2f4327', '#4f6a35', '#87a24a', '#b4c661'];

/** A wooden clothes peg with its top at y. */
const peg = (p, x, y) => part(p, (l) => l.rect(x, y, 4, 10, '#d9b98a').rect(x, y, 1, 10, '#efd9b4').rect(x + 3, y, 1, 10, '#a98555').rect(x, y + 4, 4, 1, mid[4]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands(['#c3c8cb', '#cfd3d4', '#d9dcdc', pale, '#e9eae6'], (x, y) => y / 76, { soft: 0.6 }));
  // A mild grey morning over green hills.
  for (const [x, y, n, s] of [[34, 26, 58, 2], [150, 20, 44, 5], [232, 34, 60, 8], [94, 42, 40, 3]]) cloud(p, x, y, n, [white, '#e6e8e6'], null, s);
  hills(p, 70, 8, 52, mix(olive[5], pale, 0.45), 3);
  hills(p, 80, 7, 40, mix(olive[4], pale, 0.2), 6);
  hills(p, 91, 4, 66, (x, y, top) => (y === top ? olive[6] : bands([olive[5], olive[4], olive[3]], (a, b) => (b - 88) / 28, { soft: 0.6 })(x, y)), 4);
  // A far farm, and a hedge with a gate in it.
  p.rect(130, 67, 13, 8, white).poly([[128, 67], [132, 61], [142, 61], [145, 67]], plum[4]).rect(133, 70, 2, 2, mid[2]).rect(138, 70, 2, 2, mid[2]).rect(139, 58, 2, 4, mid[4]);
  for (let i = 0; i < 40; i++) { const x = i * 7 - 3; if (x > 112 && x < 134) continue; p.oval(x, 88 + (i % 3) - Math.sin(i / 6) * 2, 5, 4, olive[2]).oval(x - 1, 86 + (i % 3) - Math.sin(i / 6) * 2, 3, 2, olive[4]); }
  for (let i = 0; i < 60; i++) { const x = Math.floor(hash(i, 1, 4, 2) * w), y = 97 + Math.floor(hash(i, 2, 4, 2) * 16); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 4 ? olive[2] : olive[6]); if (i % 7 === 0) p.rect(x + 1, y - 4, 2, 2, white); }

  // Two posts and the line, which has a lot to carry.
  const line = (x) => 15 + 9 * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 8) / 243))) ** 0.9;
  for (const x of [6, 250]) part(p, (l) => l.rect(x, 6, 4, 100, mid[4]).rect(x, 6, 1, 100, mid[6]).rect(x + 3, 6, 1, 100, mid[2]).rect(x - 8, 11, 20, 3, mid[4]).rect(x - 8, 11, 20, 1, mid[6]), ink);
  p.line(Array.from({ length: 62 }, (_, i) => [8 + i * 4, line(8 + i * 4)]), ink);
  for (const [a, b] of [[-4, 30], [252, 262]]) p.line([[a, 14], [b, a < 0 ? line(b) : 16]], ink);

  /** Cloth with folds: dark ones lean the way it blows. */
  const cloth = (points, t, more) => part(p, (l) => { l.poly(points, t[4]); more?.(l); l.rim(() => t[6], () => t[2]); }, ink);
  // One sock on its own, because there is always one.
  cloth([[17, 21], [27, 22], [27, 42], [35, 46], [36, 51], [32, 54], [22, 52], [17, 46]], mid, (l) => l.each((c, x, y) => (y < 25 || (x > 28 && y > 40) ? pink[4] : y > 48 ? mid[3] : c)));
  peg(p, 20, 15);

  // The machine: a wide body with round ends, a dial on the left and three buttons on the right.
  part(p, (l) => {
    l.rect(108, 24, 3, 8, mid[3]).rect(108, 22, 3, 3, mid[5]);
    l.poly([[52, 28], [110, 28], [119, 34], [122, 46], [122, 64], [117, 76], [109, 81], [53, 81], [45, 76], [40, 64], [40, 46], [43, 34]], (x, y) => (y > 74 ? grey[2] : y > 67 ? grey[3] : grey[4]));
    l.rim(() => white, () => grey[1]);
  }, ink);
  p.line([[43, 68], [119, 68]], grey[2]).line([[43, 69], [119, 69]], white);
  part(p, (l) => l.poly([[62, 32], [100, 32], [102, 34], [102, 63], [99, 66], [63, 66], [60, 63], [60, 34]], mid[2]).rect(62, 32, 38, 1, mid[4]), grey[2]);
  p.rect(65, 36, 32, 26, screen[3]).rect(65, 36, 32, 1, screen[1]).rect(65, 36, 1, 26, screen[1]);
  // What is on: a little diver, two fish, and a chest at the bottom of the sea.
  p.rect(66, 57, 31, 5, screen[1]).poly([[66, 57], [66, 52], [71, 54], [75, 57]], screen[1]).poly([[88, 57], [92, 53], [96, 51], [96, 57]], screen[1]);
  p.stamp(75, 42, `
..dddd..
.ddlldd.
.dlllld.
.ddlldd.
..dddd..
.dddddd.
d.dddd.d
..d..d..
.dd..dd.`, { d: screen[0], l: screen[3], m: screen[2] });
  for (const [x, y] of [[87, 41], [69, 46]]) p.stamp(x, y, 'd.ddd.\ndddddd\nd.ddd.', { d: screen[1] });
  p.rect(82, 53, 6, 4, screen[0]).rect(83, 54, 4, 1, screen[3]).dots([[84, 45], [85, 42], [83, 39]], screen[1]);
  p.line([[90, 37], [96, 43]], '#cfdc8a').line([[93, 37], [96, 40]], '#cfdc8a');
  // Dial, buttons, a light that is on, and the holes the sound comes out of.
  part(p, (l) => l.oval(50, 47, 6, 6, mid[4]).rim(() => mid[6], () => mid[1]).oval(50, 47, 3, 3, mid[3]).rect(50, 42, 1, 4, white), ink);
  for (const [x, y] of [[111, 41], [107, 50], [115, 50]]) part(p, (l) => l.oval(x, y, 3, 3, plum[4]).rect(x - 2, y - 2, 2, 1, pink[5]).rect(x - 2, y + 2, 4, 1, plum[2]), ink);
  p.rect(48, 60, 4, 2, pink[4]).rect(48, 60, 1, 1, '#ffd0d4');
  for (const x of [106, 109, 112, 115]) p.line([[x + 2, 59], [x, 64]], grey[1]);
  for (const x of [70, 82]) part(p, (l) => l.rect(x, 73, 9, 3, mid[3]).rect(x, 73, 9, 1, mid[5]), ink);
  peg(p, 54, 21); peg(p, 102, 21);

  // Its cartridge, two striped socks, a jumper and a tea towel.
  part(p, (l) => l.rect(130, 29, 16, 19, grey[3]).rect(132, 48, 12, 2, mid[2]).rect(133, 35, 10, 9, pink[4]).poly([[133, 44], [138, 37], [143, 44]], plum[3]).rect(131, 30, 14, 1, white).rect(131, 32, 14, 1, grey[2]).rect(145, 29, 1, 19, grey[1]), ink);
  peg(p, 136, 22);
  for (const x of [153, 166]) { cloth([[x, 27], [x + 8, 27], [x + 8, 50], [x + 14, 54], [x + 14, 59], [x + 4, 60], [x, 55]], sheet, (l) => l.each((c, u, v) => (v < 30 || (v > 33 && v % 6 < 3) ? plum[4] : c))); peg(p, x + 2, 20); }
  cloth([[190, 23], [199, 26], [213, 26], [222, 22], [234, 50], [226, 54], [221, 44], [222, 68], [191, 69], [192, 45], [187, 56], [179, 53]], pink, (l) => {
    l.each((c, x, y) => (y > 64 ? pink[3] : x > 216 && y < 60 ? pink[3] : c)); l.poly([[199, 26], [213, 26], [206, 30]], pink[2]);
    for (let x = 193; x < 222; x += 6) l.dots([[x, 45], [x + 1, 44], [x + 2, 43], [x + 3, 44], [x + 4, 45], [x + 5, 46]], white).dots([[x, 50], [x + 1, 49], [x + 2, 48], [x + 3, 49], [x + 4, 50], [x + 5, 51]], plum[4]);
  });
  peg(p, 194, 18); peg(p, 214, 17);

  // Drips, a puddle, and somebody who likes it.
  p.dots([[60, 86], [60, 87], [78, 90], [78, 91], [98, 85], [98, 86], [86, 95], [86, 96], [160, 64], [160, 65], [206, 74], [206, 75]], '#7fa3ad');
  p.oval(82, 106, 27, 4, '#7f9da6').oval(80, 105, 23, 3, '#a9c3c9').ring(70, 105, 6, 1, white).ring(92, 106, 4, 1, white);
  p.stamp(97, 94, `
..iii...iii..
.iwwwi.iwwwi.
.iwiwiiiwiwi.
.iggggggggggi
iggggggggggggi
igigggggggigi
iggiiiiiiiggi
.iggllllllggi
igggllllllgggi
igigllllllgigi
iggiiiiiiiiggi
.ii........ii.`, { i: ink, w: white, g: '#8fb04c', l: '#cfdc8a' });
  // The basket, with the next load in it.
  part(p, (l) => { l.oval(166, 92, 15, 4, pale).oval(172, 90, 7, 3, plum[4]).oval(158, 91, 6, 3, mid[5]).poly([[148, 93], [185, 93], [181, 108], [152, 108]], '#c9a470'); for (let y = 95; y < 108; y += 3) for (let x = 150 + (y % 2) * 3; x < 183; x += 6) if (l.has(x + 2, y)) l.rect(x, y, 3, 1, '#97733f'); l.rect(147, 92, 39, 2, '#e3c594'); }, ink);
  // A few shades are so near each other that one does for both.
  return p.each((c) => ({ '#6a6a71': '#66666e', '#9d9b97': '#acacb1', '#c8c6c3': '#cbcbce', '#fd6f77': pink[4], '#ffd0d4': pink[6], '#7fa3ad': '#7f9da6', '#373741': ink, '#550039': plum[2], '#eceeec': '#e6e8e6' })[c]);
};
