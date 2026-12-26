// Our own: the kraken that moved into the sunken temple, and is putting it back together.
import { Pic, bands, mix, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A kraken living in a sunken temple, holding up the roof, sweeping the steps and mending a column.';

const ink = '#050f18', night = '#0a1a28', deep = '#102735', navy = '#1b3642', far = '#1f4450', haze = '#2a5a63', stone = ['#2b4653', '#3d5d69', '#587c86', '#7fa3a8', '#aecbca'], skin = ['#1c4a49', '#2a6a66', '#3f9285', '#65c3b3', '#a9e6d4'], pale = '#dcf5ea', gold = '#e9c46a', rust = '#b9853f';
const { abs, hypot, max, round, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([haze, far, navy, deep, deep, night], (x, y) => hypot((x - 200) / 2.1, y + 14) / 112, { soft: 0.6 }));
  // Light from above on the right, and the rest of the city behind.
  for (const [x, a, k] of [[168, 12, -34], [194, 18, -16], [226, 10, 4]]) p.poly([[x, -1], [x + a, -1], [x + a * 1.7 + k, 86], [x + k, 86]], (u, v) => (v < 56 || (u + v) % 2 ? mix(p.get(u, v), skin[3], 0.13) : null));
  const town = (c, lit, list) => { for (const [x, y, n, kind] of list) { p.rect(x, y, n, 104 - y, c).rect(x, y, 1, 104 - y, lit); if (kind === 1) p.oval(x + n / 2, y, n / 2, n / 2, (u, v) => (v > y ? null : u < x + n * 0.35 ? lit : c)).rect(x + n / 2, y - n / 2 - 4, 1, 4, c); if (kind === 2) p.poly([[x - 2, y], [x + n / 2, y - n * 0.5], [x + n + 2, y]], c).line([[x - 2, y], [x + n / 2, y - n * 0.5]], lit); if (kind === 3) p.rect(x - 1, y - 2, 3, 3, c).rect(x + n - 2, y - 2, 3, 3, c); for (let j = y + 6; j < 96; j += 8) for (let i = x + 3; i < x + n - 2; i += 5) p.rect(i, j, 2, 4, deep); } };
  town(navy, far, [[150, 62, 16, 1], [168, 50, 10, 3], [180, 70, 24, 2], [214, 56, 22, 1], [240, 44, 9, 3], [250, 66, 16, 2]]);

  // Sand, with a paved road half under it.
  for (let x = 0; x < w; x++) { const y = round(97 + 2 * sin(x / 23) + sin(x / 7)); for (let j = y; j < h; j++) p.dot(x, j, bands([haze, far, navy], (u, v) => (v - 97) / 24 + abs(u - 200) / 420, { soft: 0.5 })(x, j)); p.dot(x, y, stone[2]); }
  for (const [x, y, n] of [[156, 104, 16], [178, 107, 20], [204, 109, 14], [232, 104, 18], [160, 111, 22], [226, 112, 24]]) p.rect(x, y, n, 1, stone[1]).rect(x + 3, y + 1, n - 2, 1, deep);

  /** A piece of column, standing: flutes on it, light from the left. */
  const drum = (l, x, y, n, high) => { l.rect(x, y, n, high, stone[2]); for (let i = 0; i < n; i++) if (i % 3 === 2) l.rect(x + i, y, 1, high, i > n * 0.6 ? stone[0] : stone[1]); else if (i > n * 0.66) l.rect(x + i, y, 1, high, stone[1]); else if (i < n * 0.3) l.rect(x + i, y, 1, high, stone[3]); };
  const cap = (l, x, y, n) => l.rect(x - 3, y, n + 6, 2, stone[4]).rect(x - 2, y + 2, n + 4, 2, stone[3]).rect(x - 1, y + 4, n + 2, 1, stone[1]);

  // The dark inside the temple, and what is in there: a brow, a cheek, one eye.
  p.rect(8, 38, 140, 58, ink);
  p.poly(smooth([[24, 98], [28, 66], [44, 48], [74, 42], [106, 48], [122, 66], [126, 98]], true), skin[0]);
  p.poly(smooth([[32, 98], [36, 68], [50, 54], [74, 47], [98, 53], [112, 68], [114, 98]], true), (x, y) => (noise(x / 6, y / 6, 4, 1) > 0.66 ? skin[2] : skin[1]));
  part(p, (l) => l.oval(74, 69, 19, 15, pale).each((c, x, y) => (y < 57 + abs(x - 74) * 0.12 ? skin[2] : c)), ink);
  p.oval(77, 70, 11, 11, rust).oval(77, 70, 10, 10, gold).oval(76, 69, 6, 6, '#f6e2a0').rect(69, 68, 16, 5, ink).rect(71, 67, 12, 7, ink).rect(71, 65, 4, 3, '#ffffff');
  p.curve([[52, 60], [64, 55], [76, 53], [90, 56], [98, 63]], ink).curve([[53, 58], [64, 53], [76, 51], [90, 54], [98, 60]], skin[3]);

  // Steps, columns with a gap in the middle, roof.
  for (const [i, [x, n]] of [[10, 136], [5, 146], [0, 156]].entries()) part(p, (l) => l.rect(x, 91 + i * 4, n, 4, stone[2]).rect(x, 91 + i * 4, n, 1, stone[4]).rect(x + n - 30, 92 + i * 4, 30, 3, stone[1]), ink);
  for (const x of [12, 36, 108, 132]) part(p, (l) => { drum(l, x, 43, 12, 46); cap(l, x, 38, 12); l.rect(x - 2, 88, 16, 3, stone[3]).rect(x + 8, 88, 6, 3, stone[1]); }, ink);
  part(p, (l) => { l.rect(4, 29, 148, 9, stone[2]).rect(4, 29, 148, 1, stone[4]).rect(4, 36, 148, 2, stone[1]); for (let x = 9; x < 150; x += 12) l.rect(x, 31, 5, 5, stone[1]).rect(x + 1, 31, 1, 5, stone[3]).rect(x + 3, 31, 1, 5, stone[3]); }, ink);
  part(p, (l) => l.poly([[-2, 28], [78, 2], [128, 18], [124, 21], [134, 24], [131, 28]], stone[2]).poly([[14, 26], [78, 6], [118, 19], [115, 26]], stone[0]).line([[-1, 27], [78, 2], [127, 18]], stone[4]), ink);
  // A shell in the gable, a crack, weed that has grown on it.
  for (let i = -3; i <= 3; i++) p.line([[78, 25], [78 + i * 5, 12 + abs(i) * 2.2]], i % 2 ? stone[3] : stone[2]); p.rect(75, 24, 7, 2, stone[3]);
  p.line([[104, 29], [107, 33], [105, 37]], ink).line([[52, 12], [55, 17], [53, 22]], ink);
  for (const [x, y, n] of [[8, 38, 9], [30, 38, 14], [33, 38, 8], [122, 38, 16], [127, 38, 9], [149, 38, 12], [100, 38, 6]]) p.curve([[x, y], [x + 1, y + n * 0.5], [x - 1, y + n]], skin[2], [2, 1]);

  // An arm: thick at the body and thin at the tip, a row of suckers on one side.
  const arm = (points, wide, side = 1) => {
    const line = smooth(points, false, 12), size = (t) => wide * (1 - 0.78 * t ** 0.9), l = p.layer(); l.line(line, skin[2], [0, 0.25, 0.5, 0.75, 1].map(size)).rim(() => skin[3], () => skin[1]).outline(ink); p.put(l);
    for (let i = 4; i < line.length - 2; i += 1) { const t = i / line.length, r = size(t) / 2, gap = max(3, round(r * 0.9)); if (i % gap) continue; const [x, y] = line[i], [a, b] = line[i + 1], d = hypot(a - x, b - y) || 1, u = x - ((b - y) / d) * r * 0.55 * side, v = y + ((a - x) / d) * r * 0.55 * side; if (r > 3.2) p.oval(u, v, r * 0.28, r * 0.28, pale).dot(u, v, skin[1]); else if (r > 1.4) p.dot(u, v, pale); }
  };
  // One arm where the middle column was.
  arm([[88, 94], [97, 82], [98, 64], [92, 50], [96, 42], [90, 39]], 13, 1);
  // One with a broom.
  part(p, (l) => l.line([[44, 74], [22, 104]], rust, 2.4).poly([[24, 99], [28, 103], [20, 113], [8, 110]], gold).line([[22, 103], [13, 110]], rust).line([[25, 105], [18, 112]], rust), ink);
  arm([[68, 94], [54, 91], [42, 95], [32, 94], [29, 85], [37, 79], [42, 85]], 12, -1);
  for (const [x, y, r] of [[4, 106, 3], [-1, 101, 2.4], [6, 100, 1.6]]) p.oval(x, y, r, r * 0.7, stone[3]);

  // The column on the right that is nearly done, spare pieces, and the arm with the next one.
  part(p, (l) => { drum(l, 196, 86, 18, 16); l.rect(192, 101, 26, 4, stone[3]).rect(206, 101, 12, 4, stone[1]); }, ink); part(p, (l) => { drum(l, 197, 70, 17, 15); l.rect(197, 70, 17, 1, stone[4]); }, ink);
  part(p, (l) => { l.rect(226, 95, 22, 13, stone[1]).oval(226, 101, 5, 6.4, stone[3]).ring(226, 101, 3, 4, stone[2]).oval(248, 101, 4, 6.4, stone[1]); for (const y of [97, 101, 105]) l.rect(231, y, 20, 1, y > 100 ? stone[0] : stone[2]); }, ink);
  part(p, (l) => { drum(l, 200, 34, 17, 16); l.oval(208, 34, 8.5, 2.4, stone[4]); }, ink);
  arm([[84, 96], [112, 99], [146, 104], [170, 94], [178, 72], [172, 48], [184, 30], [206, 28], [222, 36], [216, 45], [200, 44]], 16, -1);
  // Where they all begin: what comes out over the top step.
  const fold = part(p, (l) => l.blob([[52, 95], [54, 87], [64, 84], [80, 85], [96, 83], [104, 90], [104, 99], [92, 104], [72, 105], [56, 102]], (x, y) => (y > 99 - abs(x - 76) * 0.12 ? skin[1] : skin[2])).rim(() => skin[3], () => skin[1]), ink);
  for (const [x, y, r] of [[66, 90, 2], [73, 94, 1.4], [90, 89, 2], [84, 95, 1.4], [97, 95, 1.6], [62, 97, 1.4]]) if (fold.has(x, y)) p.oval(x, y, r, r * 0.8, skin[1]);
  // One more comes up out of the sand, holding a plumb line.
  arm([[262, 116], [252, 92], [256, 66], [250, 42], [238, 26], [226, 20], [218, 24]], 12, 1);
  p.line([[219, 24], [219, 62]], pale); part(p, (l) => l.poly([[216, 62], [222, 62], [219, 69]], gold), ink);

  // Fish going in and out as they please.
  for (const [x, y, s] of [[150, 24, 1], [160, 19, 1], [158, 30, 1], [170, 25, 1], [186, 14, 1], [240, 84, -1], [230, 78, -1], [140, 70, -1]]) p.oval(x, y, 3, 1.4, skin[4]).poly([[x - s * 2, y], [x - s * 6, y - 3], [x - s * 6, y + 3]], skin[3]).dot(x + s * 2, y, ink);
  for (const [x, y, r] of [[104, 60, 1.4], [108, 54, 1], [186, 58, 1.6], [190, 50, 1]]) p.ring(x, y, r, r, skin[4]);
  return p;
};
