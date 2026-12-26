// Our own: a kobold, the mine goblin that cobalt is named after, on the late shift.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A mine goblin in a pink hood pushing a cart of blue crystals past a seam that is still full of them.';

const rock = shades('#939ca3'), navy = ['#0c0833', '#17105c', '#27208a', '#3d3cb8', '#6674de', '#a9b8f4', '#e6ecfb'], pink = ['#2d002b', '#4a0a40', '#7d1470', '#b5209f', '#d452b0', '#f39ad0', '#fbdcec'];
const ink = '#0e0a2b', pale = '#d9d5dc', wood = ['#2b1026', '#4a0a40', '#66294f', '#85486a', '#a56b84'], warm = '#ffe19a', amber = '#f0a848', skin = shades('#a9b9b4');

/** A six-sided crystal from its foot, leaning by `turn` (0 is upright). Lit from the left. */
function crystal(p, x, y, long, wide, turn, c) {
  const to = (a, b) => [x + a * wide * Math.cos(turn) + b * long * Math.sin(turn), y + a * wide * Math.sin(turn) - b * long * Math.cos(turn)], tip = to(0.12, 1);
  part(p, (l) => {
    l.poly([to(-0.5, 0), to(0.5, 0), to(0.5, 0.74), tip, to(-0.5, 0.68)], c[3]);
    l.poly([to(0.2, 0), to(0.5, 0), to(0.5, 0.74), to(0.2, 0.62)], c[2]).poly([to(-0.5, 0), to(-0.22, 0), to(-0.22, 0.6), to(-0.5, 0.68)], c[4]);
    l.poly([to(-0.5, 0.68), to(-0.22, 0.6), tip], c[5]).poly([to(-0.22, 0.6), to(0.2, 0.62), tip], c[4]).poly([to(0.2, 0.62), to(0.5, 0.74), tip], c[3]);
    if (wide > 8) l.line([to(-0.22, 0.06), to(-0.22, 0.6), tip], c[5]).line([to(-0.38, 0.24), to(-0.38, 0.5)], c[6]);
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, rock[3]);
  // The wall: slabs of grey, lighter near the lantern in the middle.
  p.all(bands([rock[4], rock[4], rock[3], rock[3], rock[2]], (x, y) => Math.hypot((x - 126) / 170, (y - 52) / 90), { soft: 0.7 }));
  for (let i = 0; i < 30; i++) { const x = hash(i, 1, 2, 3) * w, y = 18 + hash(i, 2, 2, 3) * 66, n = 7 + hash(i, 3, 2, 3) * 13; p.poly([[x, y], [x + n, y - 3], [x + n * 1.3, y + 3], [x + n * 0.6, y + 6]], i % 3 ? mix(p.get(Math.floor(x), Math.floor(y)) ?? rock[3], rock[1], 0.22) : mix(rock[4], pale, 0.35)); }

  // The old tunnel behind, with a light a long way in.
  p.poly([[112, 94], [112, 50], [120, 38], [136, 34], [152, 38], [160, 50], [160, 94]], ink);
  p.poly([[119, 93], [119, 58], [126, 48], [146, 48], [153, 58], [153, 93]], navy[0]).poly([[126, 92], [126, 66], [131, 59], [141, 59], [146, 66], [146, 92]], navy[1]);
  p.line([[136, 60], [136, 66]], navy[0]).oval(136, 70, 6, 6, bands([amber, '#a34a58', '#5d2060'], (x, y) => Math.hypot(x - 136, y - 70) / 6.6, { soft: 0.7 })).rect(135, 67, 3, 5, warm);
  p.poly([[133, 92], [140, 92], [150, 100], [122, 100]], navy[1]);

  // The floor.
  hills(p, 92, 2, 25, (x, y, top) => (y === top ? pale : y < top + 6 ? rock[3] : rock[2]), 4);

  for (const [x, y, n] of [[14, 109, 5], [58, 111, 4], [88, 109, 3], [120, 111, 6], [160, 109, 4], [181, 111, 3], [208, 110, 5], [244, 111, 4]]) part(p, (l) => l.oval(x, y, n, n * 0.5, rock[3]).rect(x - n + 2, y - Math.round(n * 0.4), n, 1, rock[5]), rock[1]);

  // Timber: two props and a beam, and the lantern on it.
  part(p, (l) => { for (const x of [98, 168]) l.rect(x, 27, 8, 68, wood[3]).rect(x, 27, 2, 68, wood[4]).rect(x + 6, 27, 2, 68, wood[2]).line([[x + 4, 40], [x + 4, 52]], wood[2]).line([[x + 3, 64], [x + 3, 82]], wood[2]); l.rect(90, 19, 94, 9, wood[3]).rect(90, 19, 94, 2, wood[4]).rect(90, 26, 94, 2, wood[2]).line([[110, 23], [134, 23]], wood[2]).line([[146, 24], [166, 24]], wood[2]); }, ink);
  part(p, (l) => l.poly([[106, 38], [116, 28], [120, 28], [106, 43]], wood[2]).poly([[167, 38], [157, 28], [153, 28], [167, 43]], wood[2]), ink);
  p.line([[136, 28], [136, 32]], ink);
  part(p, (l) => l.rect(132, 32, 9, 2, wood[4]).rect(133, 34, 7, 9, warm).rect(133, 34, 1, 9, '#fff6da').rect(138, 34, 2, 9, amber).rect(136, 37, 1, 4, '#ffffff').rect(132, 43, 9, 2, wood[4]), ink);

  // The rails.
  for (let x = 2; x < w; x += 13) p.rect(x, 103, 7, 4, wood[1]).rect(x, 103, 7, 1, wood[3]);
  p.rect(0, 100, w, 1, ink).rect(0, 101, w, 1, pale).rect(0, 102, w, 1, rock[3]).rect(0, 103, w, 1, ink);

  // Crystals out of the roof, and out of the floor on the left.
  for (const [x, y, n, k, t, c] of [[33, 12, 25, 9, 2.8, navy], [21, 12, 32, 11, 3.3, navy], [47, 9, 17, 7, 2.7, pink], [9, 16, 24, 9, 3.4, pink], [84, 4, 18, 7, 3.2, navy], [93, 4, 12, 6, 2.8, pink]]) crystal(p, x, y, n, k, t, c);
  // The roof, in broken slabs.
  const roof = (x) => Math.round(8 + 3 * Math.sin(x / 19) + 16 * Math.abs((x - 130) / 130) ** 2.4 + 7 * hash(Math.floor(x / 13), 1, 1, 1) * (1 - (x % 13) / 13) + 7 * hash(Math.floor(x / 13) + 1, 1, 1, 1) * ((x % 13) / 13));
  for (let x = 0; x < w; x++) for (let y = roof(x), j = 0; j <= y; j++) p.dot(x, j, j === y ? ink : j > y - 3 ? rock[3] : j > y - 4 - (x % 26 < 13 ? 5 : 2) ? rock[2] : rock[1]);
  for (const [x, y, n, k, t, c] of [[3, 96, 40, 12, -0.12, navy], [14, 97, 27, 10, 0.35, pink], [5, 100, 20, 9, 0.1, navy]]) crystal(p, x, y, n, k, t, c);

  // The seam on the right, the one worth coming for.
  for (const [x, y, n, k, t, c] of [[232, 98, 82, 19, 0.16, navy], [212, 98, 66, 16, -0.2, navy], [250, 98, 60, 15, 0.4, pink], [196, 98, 42, 13, -0.5, pink], [222, 99, 52, 15, -0.02, pink], [240, 100, 40, 14, 0.24, navy], [207, 100, 32, 12, -0.3, navy], [190, 101, 20, 9, -0.75, navy], [226, 102, 25, 11, 0.1, navy], [253, 102, 26, 11, 0.2, navy], [213, 102, 17, 8, -0.15, pink]]) crystal(p, x, y, n, k, t, c);
  for (const [x, y] of [[238, 26], [205, 40], [70, 47], [22, 30]]) p.line([[x - 3, y], [x + 3, y]], '#ffffff').line([[x, y - 3], [x, y + 3]], '#ffffff');

  // The cart and its load.
  for (const [x, y, n, k, t, c] of [[84, 74, 24, 9, -0.5, navy], [98, 74, 25, 9, 0.45, pink], [91, 74, 30, 10, -0.05, navy], [79, 75, 14, 7, -0.8, pink], [104, 75, 16, 8, 0.7, navy], [88, 75, 15, 8, -0.2, pink], [97, 75, 16, 8, 0.2, navy]]) crystal(p, x, y, n, k, t, c);
  part(p, (l) => l.poly([[71, 72], [112, 72], [107, 93], [76, 93]], rock[2]).poly([[71, 72], [79, 72], [82, 93], [76, 93]], rock[3]).rect(70, 71, 43, 3, rock[4]).rect(70, 71, 43, 1, pale).line([[91, 74], [91, 93]], rock[1]).rect(76, 91, 32, 2, rock[1]).dots([[76, 78], [79, 88], [88, 78], [88, 88], [94, 78], [94, 88], [106, 78], [103, 88]], rock[5]), ink);
  for (const x of [82, 101]) part(p, (l) => l.oval(x, 96, 4, 4, rock[1]).oval(x, 96, 2, 2, rock[4]).dot(x, 96, ink), ink);

  // The kobold.
  part(p, (l) => l.line([[47, 88], [40, 94], [36, 98]], navy[2], 5).line([[33, 98], [38, 99]], wood[1], 4), ink);
  part(p, (l) => l.blob([[42, 84], [45, 74], [54, 70], [60, 75], [58, 86], [51, 91], [44, 90]], navy[3]).each((c, x, y) => (y > 85 ? navy[2] : x < 47 ? navy[4] : c)).line([[43, 85], [58, 85]], amber, 2), ink);
  part(p, (l) => l.line([[54, 88], [57, 94], [55, 98]], navy[2], 5).line([[54, 99], [60, 99]], wood[1], 4), ink);
  part(p, (l) => l.poly([[49, 60], [33, 53], [36, 62], [47, 68]], skin[4]).poly([[46, 62], [37, 56], [39, 61], [46, 65]], pink[4]), ink);
  part(p, (l) => l.oval(56, 63, 9, 8, skin[4]).poly([[62, 60], [71, 63], [72, 67], [67, 69], [61, 68]], skin[4]).each((c, x, y) => (y > 68 ? skin[3] : c)), ink);
  part(p, (l) => l.blob([[45, 60], [47, 52], [44, 44], [34, 42], [45, 38], [56, 43], [65, 53], [66, 59], [55, 58]], pink[3]).each((c, x, y) => (y > 56 ? pink[2] : x + y < 93 ? pink[4] : c)), ink);
  part(p, (l) => l.rect(62, 50, 4, 5, warm).rect(61, 50, 1, 5, amber), ink);
  p.rect(61, 62, 2, 3, ink).dot(61, 62, '#ffffff').line([[61, 69], [64, 70], [67, 69]], ink).rect(64, 70, 1, 2, '#ffffff').line([[68, 65], [70, 65]], skin[5]);
  part(p, (l) => l.line([[51, 76], [60, 80], [68, 76]], navy[4], 4).oval(69, 76, 2.4, 2.4, skin[4]), ink);
  return p;
};
