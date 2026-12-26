// Our own: a fishing village on a northern fjord, and the one person who missed the whale.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A whale diving in a northern fjord under the aurora, behind the back of the only one out fishing.';

const { min, round, sin } = Math;
const navy = ['#0a1226', '#0f1b35', '#182747', '#243559', '#37456a', '#4e5670', '#747d92', '#a3a9b1', '#d6d6cd', '#efeee4'], lamp = '#e9c878', wood = ['#5b3a36', '#8a4e41', '#b26a52'], ink = navy[0];

export default (w, h) => {
  const p = new Pic(w, h, bands([navy[1], navy[1], navy[2], navy[2], navy[3]], (x, y) => y / 66, { soft: 0.5 }));
  stars(p, 110, [navy[7], navy[8], navy[6]], 21, (x, y) => y < 50);
  // The aurora: a curtain that folds back on itself, brightest at the hem.
  const glow = ['#c3d2c8', '#8aa6a5', '#5f7b8b', '#40566f', '#2a3c5c'];
  const curtain = (at, long, seed) => { for (let i = 0; i <= 900; i++) { const s = i / 900, [x, hem] = at(s), n = long * (0.55 + 0.8 * noise(s * 60, seed, seed)); for (let k = 0; k < n; k++) { const t = k / n; p.dot(x, hem - k, k < 1.5 ? glow[0] : t < 0.2 ? glow[1] : t < 0.42 ? glow[2] : t < 0.68 ? glow[3] : (round(x) + round(hem - k)) % 2 || t < 0.8 ? glow[4] : null); } } };
  curtain((s) => [110 + 170 * s + 8 * sin(s * 13), 17 + 10 * sin(s * 6 + 4)], 15, 8);
  curtain((s) => [-14 + 236 * s + 8 * sin(s * 17 + 2), 34 + 10 * sin(s * 7.4 + 0.4) - 4 * s], 25, 3);

  // Steep walls on both sides, snow on their shoulders.
  const wall = (x, top, foot, left, right, c, seed) => {
    for (let y = top; y < foot; y++) {
      const d = y - top, t = d / (foot - top), jag = (k) => (noise(d / 5, seed * 3 + k, seed) - 0.5) * 8 * min(1, t * 5), a = round(x - left * t ** 1.25 + jag(1)), b = round(x + right * t ** 1.25 + jag(2)), spine = x + 5 * sin(d / 8 + seed) * min(1, t * 3) + d * 0.1;
      for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 5, d / 9, seed + (lit ? 1 : 2)), white = rib > 0.08 + t * 0.62; p.dot(u, y, lit ? (white ? c[0] : c[2]) : white ? c[1] : c[3]); }
    }
  };
  const sea = 72, far = [navy[7], navy[5], navy[5], navy[4]], near = [navy[8], navy[6], navy[4], navy[1]];
  wall(96, 46, sea, 34, 30, far, 4); wall(140, 40, sea, 30, 36, far, 7); wall(118, 56, sea, 24, 22, [navy[6], navy[4], navy[4], navy[4]], 2);
  wall(20, 26, sea, 50, 46, near, 5); wall(58, 48, sea, 30, 26, near, 9);
  wall(236, 20, sea, 58, 60, near, 3); wall(184, 42, sea, 34, 30, near, 6);

  // The fjord, with some of the sky lying in it.
  p.rect(0, sea, w, h, bands([navy[4], navy[3], navy[2], navy[2], navy[1]], (x, y) => (y - sea) / 42, { soft: 0.6 }));
  p.rect(0, sea, w, 1, navy[6]);
  for (let i = 0; i < 90; i++) { const y = sea + 2 + round(hash(i, 2, 4, 1) ** 1.3 * 38), n = 3 + round((y - sea) / 5 + hash(i, 3, 4, 1) * 6), x = round(hash(i, 1, 4, 1) * w); p.rect(x, y, n, 1, [glow[2], navy[5], glow[3], navy[4]][i % 4]); }

  // The whale, on its way down.
  p.oval(47, 101, 34, 4, navy[1]).ring(47, 101, 36, 5, navy[6]).ring(47, 102, 27, 3, navy[7]);
  const tail = part(p, (l) => l.blob([[40, 102], [42, 86], [43, 74], [36, 69], [24, 67], [14, 60], [11, 50], [20, 53], [32, 55], [42, 58], [47, 62], [52, 58], [62, 54], [74, 51], [84, 46], [82, 57], [72, 66], [59, 69], [52, 74], [53, 86], [57, 102]], navy[4]), ink);
  tail.each((c, x, y) => (c === ink ? c : y > 72 && x > 50 ? navy[2] : (x < 47 ? y > 60 + (x - 11) * 0.22 : y > 58 + (84 - x) * 0.18) ? navy[3] : navy[5])); p.put(tail);
  p.line([[47, 63], [47, 76]], navy[2]).line([[46, 66], [46, 74]], navy[6]);
  for (const [x, y] of [[16, 56], [22, 59], [77, 55], [70, 58]]) p.dots([[x, y], [x + 1, y], [x + 1, y + 1], [x + 2, y + 1]], navy[8]);
  for (const [x, y] of [[20, 71], [20, 76], [27, 73], [27, 79], [66, 72], [66, 78], [74, 68], [74, 74], [33, 80], [61, 82]]) p.rect(x, y, 1, 3, navy[8]);
  p.rect(36, 101, 24, 1, navy[8]).rect(32, 103, 12, 1, navy[7]).rect(52, 103, 14, 1, navy[7]);

  // The village: cabins on legs over the water, with their lights in it.
  const cabin = (x, y, n, high, c, lit) => {
    for (const u of [x + 2, x + round(n / 2), x + n - 3]) p.rect(u, y, 2, 13, ink).rect(u, y, 1, 11, navy[5]);
    part(p, (l) => l.rect(x, y - high, n, high, c[1]).rect(x + round(n * 0.62), y - high, n - round(n * 0.62), high, c[0]).each((v, u, t) => (u % 4 === 0 && v === c[1] ? c[2] : v)).rect(x - 2, y - 1, n + 4, 2, navy[5]), ink);
    part(p, (l) => l.poly([[x - 3, y - high], [x + 3, y - high - 9], [x + n - 3, y - high - 9], [x + n + 3, y - high]], navy[8]).poly([[x + n - 9, y - high - 9], [x + n - 3, y - high - 9], [x + n + 3, y - high], [x + n - 3, y - high]], navy[7]).rect(x - 2, y - high - 1, n + 5, 1, navy[7]).rect(x + n - 12, y - high - 13, 4, 6, navy[5]).rect(x + n - 13, y - high - 14, 6, 2, navy[9]), ink);
    for (const u of lit) p.rect(u - 1, y - high + 3, 7, 7, navy[9]).rect(u, y - high + 4, 5, 5, lamp).rect(u + 2, y - high + 4, 1, 5, navy[9]).rect(u, y + 15, 5, 1, lamp).rect(u + 1, y + 18, 4, 1, wood[2]).rect(u - 1, y + 21, 5, 1, lamp);
  };
  const oxide = wood, slate = [navy[3], navy[5], navy[6]], cream = [navy[6], navy[7], navy[8]];
  cabin(164, 80, 22, 14, slate, [168]);
  cabin(196, 84, 28, 17, oxide, [200, 212]);
  cabin(234, 88, 30, 18, cream, [240]);
  // The rack where the fish hang up to dry, and the walk in front.
  part(p, (l) => { l.rect(150, 90, 112, 3, navy[6]).rect(150, 90, 112, 1, navy[8]); for (let x = 156; x < 260; x += 17) l.rect(x, 93, 2, 12, navy[5]); }, ink);
  for (const [x, y] of [[176, 53], [214, 54], [254, 57]]) p.curve([[x, y - 3], [x + 3, y - 9], [x - 1, y - 15], [x + 4, y - 22]], navy[7], [2, 3, 1]);
  p.rect(177, 71, 5, 9, ink).rect(178, 72, 3, 8, navy[7]).rect(255, 79, 5, 10, ink).rect(256, 80, 4, 9, wood[1]);
  // Cod on a rail, drying.
  part(p, (l) => l.rect(152, 77, 2, 13, wood[1]).rect(187, 77, 2, 13, wood[1]).rect(150, 76, 41, 2, wood[2]), ink);
  for (let x = 156; x < 186; x += 6) part(p, (l) => l.stamp(x - 1, 78, `
    a..a
    .aa.
    .ab.
    aabb
    aabb
    aabb
    .ab.
    .ab.`, { a: navy[8], b: navy[7] }), ink);

  // The boat, and somebody who heard something but has a bite.
  p.oval(116, 100, 24, 2, navy[1]);
  part(p, (l) => l.blob([[109, 91], [108, 80], [112, 75], [118, 76], [121, 82], [121, 91]], lamp).each((c, x) => (x > 117 ? '#b98f52' : c)), ink);
  part(p, (l) => l.oval(115, 71, 4, 4, '#dcb79b').blob([[109, 71], [111, 66], [116, 65], [121, 70], [115, 70]], wood[1]).rect(109, 70, 9, 2, wood[2]).rect(112, 63, 3, 3, navy[9]), ink);
  p.dot(118, 72, ink);
  part(p, (l) => l.line([[115, 80], [121, 84], [127, 81]], lamp, 3).rect(126, 79, 3, 3, '#dcb79b'), ink);
  p.line([[127, 82], [140, 67]], ink).line([[126, 82], [139, 67]], wood[2]).line([[140, 67], [143, 98]], navy[7]).ring(143, 99, 4, 1, navy[7]);
  part(p, (l) => l.blob([[93, 87], [99, 91], [116, 92], [133, 91], [140, 86], [137, 96], [131, 100], [102, 100], [96, 96]], (x, y) => (y > 97 ? navy[5] : y > 94 ? navy[7] : navy[8])).line([[95, 89], [100, 93], [116, 94], [133, 93], [138, 89]], wood[2]), ink);
  part(p, (l) => l.rect(100, 82, 5, 7, lamp).rect(100, 81, 5, 1, navy[5]).rect(101, 84, 2, 3, navy[9]), ink);
  for (const [x, y, n] of [[92, 102, 26], [122, 102, 22], [100, 104, 34]]) p.rect(x, y, n, 1, navy[7]);
  p.rect(99, 106, 7, 1, lamp).rect(101, 108, 4, 1, wood[2]);
  return p;
};
