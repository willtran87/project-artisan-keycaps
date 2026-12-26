// Our own: a building site at night, where a games console is being lowered into a computer.
import { Pic, bands, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A crane lowers a games console into the open top of a computer as big as a house, late at night.';

const ink = '#141210', brown = shades('#302d2a'), clay = shades('#5c554d'), bone = shades('#e8e2d8'), blue = shades('#0e79a9'), pale = shades('#8dabc3'), lamp = '#ffe9b0', orange = shades('#d9822b'), skin = '#d8a07c';

/** Somebody in a hard hat. Letters: h hat, H its shade, f face, j jacket, J its shade, s stripe, t trousers, i a line. */
const WAVE = `
.....iiii......
....ihhhhi.....
ww..iHHHHHi....
.ww.iffffi..ww.
..iiiiffi..ww..
.ijjiijjiiii...
..ijjjjjjjji...
...iijsjiii....
....ijsjJi.....
....ijsjJi.....
....itttti.....
....ittiti.....
....itiiti.....
....iti.iti....
....iii.iii....`;
const CARRY = `
...iiii...
..ihhhhi..
.iHHHHHi..
..iffffi..
..iiffii..
.ijjjjjii.
.ijsjjjjji
.ijsJijjji
.ijsJiiii.
.iiiiii...
.itttti...
.ittiiti..
.iti.iti..
.iti.iti..
.iii.iii..`;
const key = { h: orange[4], H: orange[2], f: skin, j: blue[4], J: blue[2], s: lamp, t: brown[5], i: ink, w: lamp };

export default (w, h) => {
  const p = new Pic(w, h, bands(['#1b1c20', '#1e2226', '#23292e', '#2a3339', '#334149'], (x, y) => y / 92, { soft: 0.5 }));
  stars(p, 60, [pale[3], bone[4], clay[4]], 5, (x, y) => y < 60);
  // The town behind: computers too, and some of them are still awake.
  for (const [x, y, n] of [[0, 62, 13], [15, 52, 11], [28, 66, 15], [45, 58, 12], [59, 68, 14], [88, 64, 16], [192, 60, 13], [207, 50, 12], [221, 64, 16], [239, 54, 21]]) {
    p.rect(x, y, n, 50, '#23262a').rect(x, y, n, 1, '#3b464d').rect(x + 2, y + 4, n - 4, 2, '#15171a').rect(x + 2, y + 8, n - 4, 1, '#15171a');
    for (let j = y + 12; j < 88; j += 5) for (let i = x + 2; i < x + n - 3; i += 4) if ((i * 7 + j * 3) % 5 < 2) p.rect(i, j, 2, 2, (i + j) % 3 ? pale[2] : lamp);
  }
  // Light coming up out of the open case.
  p.poly([[112, 52], [180, 52], [196, 16], [96, 16]], (x, y) => ((x + y) % 2 && y > 22 + Math.abs(x - 146) * 0.2 ? blue[2] : null));
  // The ground, a kerb, and old tyre tracks.
  p.rect(0, 92, w, h, bands([clay[3], clay[2], brown[3]], (x, y) => (y - 92) / 24, { soft: 0.6 })).rect(0, 92, w, 1, clay[4]);
  for (const [x, y, n] of [[62, 104, 34], [70, 108, 46], [120, 110, 30], [170, 104, 24], [184, 109, 50], [6, 112, 40]]) for (let i = 0; i < n; i += 4) p.rect(x + i, y, 2, 1, brown[2]);

  // The crane: mast, arm, ropes and a cab with somebody in it.
  const steel = pale[2], lit = pale[4], brace = pale[1];
  part(p, (l) => {
    l.rect(72, 14, 1, 80, lit).rect(80, 14, 1, 80, steel);
    for (let y = 14; y < 92; y += 8) l.line([[72, y], [80, y + 8]], steel).line([[80, y], [72, y + 8]], brace).rect(72, y, 9, 1, lit);
    l.rect(30, 9, 200, 1, lit).rect(30, 15, 200, 1, steel);
    for (let x = 30; x < 230; x += 8) l.line([[x, 15], [x + 4, 9]], steel).line([[x + 4, 9], [x + 8, 15]], brace);
    l.line([[76, 0], [36, 9]], lit).line([[76, 0], [176, 9]], lit).rect(75, 0, 3, 10, steel);
  }, ink);
  part(p, (l) => l.rect(26, 15, 16, 12, clay[4]).rect(26, 15, 16, 2, clay[5]).rect(33, 15, 1, 12, clay[2]).rect(38, 17, 4, 10, clay[3]), ink);
  part(p, (l) => l.rect(82, 16, 14, 13, blue[4]).rect(82, 16, 14, 2, blue[6]).rect(85, 19, 10, 7, lamp).rect(90, 19, 1, 7, blue[2]).rect(86, 21, 3, 1, orange[4]).rect(86, 22, 3, 2, skin).rect(86, 24, 3, 2, blue[2]), ink);
  part(p, (l) => l.rect(66, 92, 21, 5, clay[4]).rect(66, 92, 21, 1, clay[5]).rect(66, 96, 21, 1, clay[2]), ink);

  // The computer, with its lid leaning on its side.
  p.rect(100, 96, 108, 4, brown[1]);
  part(p, (l) => l.poly([[180, 48], [186, 46], [206, 94], [199, 95]], bone[3]).poly([[184, 47], [186, 46], [206, 94], [204, 95]], bone[2]).line([[180, 48], [199, 95]], bone[5]), ink);
  part(p, (l) => l.poly([[114, 49], [178, 49], [185, 60], [107, 60]], bone[5]).poly([[116, 51], [176, 51], [181, 59], [111, 59]], blue[1]).rect(107, 60, 79, 37, bone[4]), ink);
  p.poly([[117, 52], [175, 52], [177, 55], [115, 55]], blue[3]).rect(120, 53, 12, 6, blue[4]).rect(122, 53, 8, 2, blue[6]).rect(137, 55, 14, 4, blue[2]).rect(139, 54, 3, 5, blue[5]).rect(145, 54, 3, 5, blue[5]).rect(157, 52, 10, 7, blue[4]).rect(159, 53, 6, 4, blue[6]);
  p.rect(107, 60, 79, 1, bone[6]).rect(107, 60, 1, 37, bone[6]).rect(184, 61, 2, 36, bone[2]).rect(108, 95, 78, 2, bone[2]);
  for (const [y, c] of [[66, blue[5]], [79, bone[3]]]) p.rect(113, y, 32, 10, bone[2]).rect(114, y + 1, 30, 8, brown[3]).rect(117, y + 4, 24, 1, ink).rect(138, y + 6, 4, 1, c);
  for (let y = 66; y < 90; y += 3) p.rect(151, y, 14, 1, bone[2]);
  p.rect(170, 66, 9, 6, bone[2]).rect(171, 67, 7, 4, blue[4]).rect(171, 67, 7, 1, blue[6]).rect(170, 76, 9, 2, blue[5]).rect(170, 81, 9, 2, orange[4]).rect(170, 86, 9, 2, bone[2]);

  // The console on its slings, with a cartridge in it, and a pad that nobody has wound up.
  part(p, (l) => l.rect(140, 14, 13, 4, clay[4]).rect(141, 18, 3, 2, brown[2]).rect(149, 18, 3, 2, brown[2]), ink);
  p.rect(146, 19, 1, 5, bone[5]).line([[146, 24], [120, 33]], bone[5]).line([[146, 24], [172, 33]], bone[5]).rect(145, 22, 3, 3, orange[4]);
  part(p, (l) => l.rect(135, 26, 23, 9, clay[3]).rect(135, 26, 23, 1, clay[5]).rect(138, 28, 17, 5, blue[4]).rect(138, 28, 17, 1, blue[6]).rect(141, 30, 6, 2, bone[5]), ink);
  part(p, (l) => l.poly([[118, 33], [174, 33], [178, 38], [114, 38]], brown[5]).rect(114, 38, 65, 8, brown[4]).rect(114, 38, 65, 1, clay[5]).rect(114, 44, 65, 2, brown[2]).rect(131, 34, 31, 2, ink).rect(119, 41, 6, 2, orange[4]).rect(127, 41, 3, 2, blue[5]).rect(144, 40, 9, 4, ink).rect(157, 40, 9, 4, ink).rect(146, 41, 5, 2, clay[4]).rect(159, 41, 5, 2, clay[4]), ink);
  p.curve([[161, 43], [163, 50], [176, 40], [192, 33], [196, 42]], ink, 2);
  part(p, (l) => l.blob([[186, 44], [191, 41], [202, 41], [207, 44], [209, 52], [205, 54], [201, 50], [192, 50], [188, 54], [184, 52]], clay[4]).rect(188, 45, 5, 1, ink).rect(190, 43, 1, 5, ink).rect(200, 46, 2, 2, blue[5]).rect(203, 44, 2, 2, orange[4]), ink);

  // The lorry that brought it, with a load of keys.
  p.rect(2, 106, 62, 2, brown[1]);
  part(p, (l) => l.rect(2, 97, 60, 4, clay[4]).rect(2, 97, 60, 1, clay[5]).poly([[44, 80], [56, 80], [61, 89], [62, 102], [44, 102]], blue[4]).rect(44, 80, 12, 1, blue[6]).rect(44, 98, 18, 4, blue[2]).poly([[49, 83], [55, 83], [58, 89], [49, 89]], pale[5]).rect(60, 93, 2, 3, lamp).rect(46, 92, 3, 1, blue[6]), ink);
  for (const [x, y, c] of [[4, 86, bone], [17, 86, bone], [30, 86, pale], [10, 75, bone], [23, 75, clay]]) part(p, (l) => l.rect(x, y, 11, 10, c[3]).rect(x + 2, y, 7, 6, c[5]).rect(x + 2, y + 1, 7, 5, c[4]).rect(x, y + 9, 11, 1, c[2]), ink);
  for (const x of [10, 24, 53]) part(p, (l) => l.oval(x, 103, 4, 4, brown[2]).rect(x - 1, 102, 3, 3, clay[5]), ink);

  // The crew: one waves it down, and two bring the second cartridge.
  p.rect(90, 110, 12, 1, brown[1]).stamp(88, 95, WAVE, key);
  p.rect(212, 109, 46, 2, brown[1]).stamp(212, 94, CARRY, key).stamp(245, 94, CARRY, key, { flip: true });
  part(p, (l) => l.rect(221, 89, 25, 16, clay[3]).rect(221, 89, 25, 1, clay[5]).rect(224, 92, 19, 8, bone[5]).rect(224, 92, 19, 2, blue[4]).rect(227, 96, 9, 1, clay[4]).rect(227, 98, 6, 1, clay[4]).rect(226, 103, 15, 2, brown[1]), ink);
  // Cones.
  for (const [x, y] of [[112, 109], [150, 112], [190, 107]]) part(p, (l) => l.poly([[x + 2, y - 8], [x + 3, y - 8], [x + 6, y], [x - 1, y]], orange[4]).rect(x, y - 4, 5, 2, bone[5]).rect(x - 2, y, 9, 1, orange[2]), ink);
  return p;
};
