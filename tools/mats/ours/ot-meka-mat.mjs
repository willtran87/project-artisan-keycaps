// Our own: a giant machine sitting down for a rest in its hangar at night, while the crew sees to its boot.
import { Pic, bands } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A giant machine sitting on its hangar floor at night while four mechanics see to its boot.';

const ink = '#020202', night = ['#0b0b0d', '#141416', '#1c1c1f', '#262629', '#323235', '#393939'];
const white = ['#4a4a4d', '#6f6f73', '#a3a3a6', '#cbcbcd', '#efefef', '#ffffff'], iron = ['#141416', '#232326', '#323235', '#47474a', '#66666a', '#909094'], far = ['#1c1c1f', '#2c2c2f', '#47474a', '#5e5e62', '#78787c', '#909094'], amber = '#ffb347', glow = '#ffe2a8';

/** An armour plate: lit along its top and left, dark along its foot and right, with a line round it. */
const plate = (p, points, t, more) => part(p, (l) => { const ys = points.map((q) => q[1]), top = Math.min(...ys), high = Math.max(...ys) - top; l.poly(points, bands([t[4], t[3], t[3], t[2]], (x, y) => (y - top) / high, { soft: 0.25 })).rim(() => t[5], () => t[1]); more?.(l); }, ink);
const disc = (p, x, y, r, t) => part(p, (l) => { l.oval(x, y, r, r, t[3]).rim(() => t[5], () => t[1]).ring(x, y, r - 3, r - 3, t[1]); if (r > 6) l.oval(x, y, r - 6, r - 6, t[2]); }, ink);
/** A mechanic: helmet, face, overalls. `up` is whether an arm is raised. */
const worker = (p, x, y, up = 0) => part(p, (l) => { l.rect(x, y - 11, 4, 2, amber).rect(x, y - 9, 4, 2, white[3]).rect(x - 1, y - 7, 6, 4, iron[4]).rect(x, y - 3, 1, 3, iron[3]).rect(x + 3, y - 3, 1, 3, iron[3]); if (up) l.line([[x + (up > 0 ? 5 : -2), y - 6], [x + (up > 0 ? 7 : -4), y - 9]], iron[4]); }, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([night[2], night[1], night[1], night[0]], (x, y) => y / 92, { soft: 0.6 }));
  // The far wall: steel ribs, and high windows with the moon behind them.
  for (let x = 8; x < w; x += 42) {
    p.rect(x + 8, 12, 26, 20, night[4]).rect(x + 9, 13, 24, 18, bands(['#5e5e62', '#47474a'], (u, v) => (v - 13) / 18, { soft: 0.6 }));
    if (x === 176) p.oval(202, 20, 4, 4, white[3]).oval(201, 18, 2, 2, white[4]);
    p.rect(x + 20, 12, 2, 20, night[2]).rect(x + 8, 21, 26, 1, night[2]);
    p.rect(x - 3, 0, 5, 92, night[3]).rect(x - 3, 0, 1, 92, night[5]).rect(x + 2, 0, 1, 92, ink);
  }
  p.rect(0, 0, w, 6, night[3]).rect(0, 6, w, 1, ink);
  for (let x = -4; x < w; x += 12) p.line([[x, 1], [x + 6, 5], [x + 12, 1]], night[5]);
  // The floor, with the light of the windows on it.
  p.rect(0, 92, w, h, bands([night[4], night[3], night[2]], (x, y) => (y - 92) / 23, { soft: 0.5 })).rect(0, 92, w, 1, night[5]);
  for (const x of [8, 92, 176, 230]) p.poly([[x, 96], [x + 30, 96], [x + 44, 114], [x + 8, 114]], (u, v) => ((u + v) % 2 ? night[5] : null));

  // The machine. Far arm and far leg first: the knee is up and the arm rests on it.
  p.oval(130, 108, 100, 5, ink);
  plate(p, [[96, 86], [112, 60], [126, 54], [134, 62], [116, 92]], far);
  plate(p, [[126, 56], [140, 60], [148, 98], [132, 98]], far, (l) => l.line([[133, 66], [139, 94]], far[1]));
  plate(p, [[130, 98], [150, 96], [164, 101], [166, 108], [130, 108]], far, (l) => l.line([[131, 105], [165, 105]], far[1]));
  disc(p, 131, 58, 8, far);
  plate(p, [[98, 44], [118, 46], [124, 52], [104, 56]], far);
  plate(p, [[118, 43], [142, 44], [146, 48], [144, 53], [118, 53]], far, (l) => l.line([[136, 45], [136, 52]], far[1]));
  plate(p, [[144, 46], [152, 48], [153, 60], [149, 62], [145, 56]], iron, (l) => l.line([[148, 52], [148, 60]], iron[0]));

  // The body, with the hatch in its chest open.
  plate(p, [[50, 84], [94, 84], [100, 96], [92, 106], [48, 106], [44, 96]], iron, (l) => l.line([[46, 95], [98, 95]], iron[1]));
  plate(p, [[42, 42], [100, 40], [108, 54], [100, 72], [92, 86], [54, 86], [44, 66]], white, (l) => l.line([[44, 66], [102, 68]], white[1]).line([[92, 42], [98, 56], [90, 84]], white[2]));
  part(p, (l) => { l.poly([[74, 46], [95, 46], [98, 55], [92, 65], [76, 65]], night[1]); for (let i = 0; i < 4; i++) l.rect(78, 49 + i * 4, 14 - (i === 3 ? 2 : 0), 2, iron[3]).dot(80 + i * 3, 49 + i * 4, amber); }, ink);
  // The head, dozing.
  plate(p, [[70, 34], [86, 34], [88, 43], [68, 43]], iron);
  plate(p, [[60, 16], [68, 9], [86, 9], [94, 15], [96, 26], [90, 36], [66, 36], [59, 28]], white, (l) => l.line([[66, 36], [68, 28], [94, 28]], white[1]).line([[72, 10], [72, 16], [94, 16]], white[2]));
  part(p, (l) => l.poly([[76, 19], [95, 19], [95, 25], [78, 25]], ink).rect(82, 22, 10, 1, amber), ink);
  disc(p, 66, 23, 5, iron);
  p.line([[63, 14], [57, 2]], white[3]).rect(56, 1, 2, 2, amber);
  // The near leg, stretched out.
  plate(p, [[62, 88], [80, 82], [134, 80], [142, 90], [136, 102], [72, 106], [60, 100]], white, (l) => l.line([[84, 82], [90, 92], [86, 105]], white[1]).line([[90, 92], [138, 90]], white[2]).rect(98, 85, 22, 3, white[1]));
  plate(p, [[146, 82], [192, 80], [200, 90], [196, 104], [146, 103]], white, (l) => l.line([[150, 92], [196, 91]], white[1]).rect(164, 84, 3, 5, white[2]).rect(170, 84, 3, 5, white[2]).rect(176, 84, 3, 5, white[2]));
  disc(p, 142, 92, 11, iron);
  plate(p, [[196, 62], [206, 60], [212, 66], [214, 108], [194, 108], [192, 88]], white, (l) => l.line([[194, 88], [213, 86]], white[1]).line([[197, 70], [211, 70]], white[2]));
  part(p, (l) => { l.rect(214, 62, 5, 47, iron[3]); for (let y = 64; y < 108; y += 5) l.rect(216, y, 3, 2, iron[0]); l.rect(214, 62, 1, 47, iron[5]); }, ink);
  // The near arm, its hand on the floor behind.
  plate(p, [[40, 60], [54, 60], [50, 84], [36, 84]], iron, (l) => l.line([[45, 64], [42, 82]], iron[1]));
  plate(p, [[32, 80], [50, 82], [48, 104], [26, 102]], white, (l) => l.line([[32, 94], [48, 96]], white[1]).rect(37, 85, 6, 3, white[2]));
  plate(p, [[16, 104], [28, 100], [48, 102], [50, 109], [14, 109]], iron, (l) => l.line([[24, 104], [22, 109]], iron[0]).line([[32, 103], [31, 109]], iron[0]));
  plate(p, [[28, 48], [36, 38], [52, 36], [62, 44], [62, 58], [54, 66], [36, 66], [28, 58]], white, (l) => l.line([[30, 58], [60, 58]], white[1]).rect(38, 44, 10, 2, white[2]).rect(38, 48, 10, 2, white[2]));

  // The crew: one with a mug on the thigh, one down by the hand, two at the boot with a new sole for it.
  worker(p, 112, 78);
  part(p, (l) => l.rect(118, 72, 3, 3, white[4]), ink);
  part(p, (l) => l.line([[8, 91], [14, 58]], iron[4]).line([[13, 91], [19, 58]], iron[4]).line([[10, 82], [15, 82]], iron[4]).line([[11, 76], [16, 76]], iron[4]).line([[12, 70], [17, 70]], iron[4]).line([[13, 64], [18, 64]], iron[4]));
  worker(p, 15, 57, 1);
  // A tower of scaffolding with a lamp on it.
  part(p, (l) => { l.rect(228, 56, 1, 54, iron[4]).rect(251, 56, 1, 54, iron[4]).line([[229, 74], [250, 92]], iron[3]).line([[250, 74], [229, 92]], iron[3]).rect(225, 72, 30, 2, iron[5]).rect(225, 94, 30, 2, iron[5]); }, ink);
  worker(p, 233, 71, -1);
  worker(p, 242, 93);
  // The crane, letting the new sole down.
  part(p, (l) => l.rect(206, 7, 40, 4, iron[4]).rect(206, 7, 40, 1, iron[5]).rect(222, 11, 8, 4, iron[3]), ink);
  p.rect(225, 15, 1, 12, white[2]).line([[225, 26], [222, 31]], white[2]).line([[225, 26], [229, 31]], white[2]);
  part(p, (l) => { l.rect(222, 31, 7, 26, iron[4]).rect(222, 31, 2, 26, white[3]); for (let y = 33; y < 56; y += 5) l.rect(226, y, 3, 2, iron[0]); }, ink);
  // Sparks where the old one comes off.
  p.oval(221, 68, 2, 2, glow).dots([[226, 66], [225, 72], [223, 75], [228, 70], [219, 77], [224, 62], [222, 80]], amber);
  return p;
};
