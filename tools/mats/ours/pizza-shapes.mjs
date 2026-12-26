// Our own: a good wind, and three slices up already.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { cloud, hills, part } from '../bits.mjs';

export const shows = 'Three children flying slices of pizza as kites over pink hills, and a gull that has found the best one.';

const { abs, cos, floor, hypot, round, sin } = Math;
const sky = shades('#8bcbe8'), pink = shades('#e6a8d0'), plum = shades('#7d4a78'), ink = '#3a2140', white = '#fdf3f8', cheese = shades('#f6cf6b'), crust = shades('#d08f4e'), sauce = shades('#cf4f4a'), leaf = shades('#6ba35a'), cream = '#f7e6c8';

/** A slice, tip down: (cx, cy) is the middle of its crust, `n` its length, `turn` how it leans. `on` is a list of [across, along, topping]. */
function slice(p, cx, cy, n, turn, on) {
  const k = cos(turn), s = sin(turn), W = n * 0.44, q = n / 52;
  return part(p, (l) => {
    for (let y = floor(cy - n * 0.6); y < cy + n * 1.2; y++) for (let x = floor(cx - n); x < cx + n; x++) {
      const u = (x - cx) * k + (y - cy) * s, v = (y - cy) * k - (x - cx) * s, bow = v + 5 * q * (1 - (u / W) ** 2), half = W * (1 - v / n) + 1.4 * sin(v * 0.55) * (v > 8 ? 1 : 0);
      if (bow >= 0 && bow < 9 * q && abs(u) < W + 2 * q - (bow < 2 ? 2 : 0)) { l.dot(x, y, bow < 2.4 * q ? crust[6] : bow < 5.5 * q ? crust[4] : bow < 7.5 * q ? crust[3] : crust[2]); continue; }
      if (bow < 9 * q || v > n || abs(u) > half) continue;
      l.dot(x, y, bow < 11 * q ? sauce[4] : u > half - 2.4 ? cheese[3] : u < -half + 2 ? cheese[6] : (u * 0.6 + v + 90) % 13 < 1.6 && abs(u) < half - 4 ? cheese[5] : cheese[4]);
    }
    for (const [a, b, what] of on) {
      const u = a * q, v = b * q, x = cx + u * k - v * s, y = cy + v * k + u * s, r = 4.6 * q, at = (i, j) => [x + (i * k - j * s) * q, y + (j * k + i * s) * q];
      if (what === 'p') l.oval(x + 0.6, y + 0.8, r, r, cheese[2]).oval(x, y, r, r, sauce[3]).oval(x - 0.5, y - 0.5, r - 1.2, r - 1.2, sauce[4]).dots([[x - 1, y - 2 * q], [x - 2 * q, y]], sauce[6]).dot(x + 1.6 * q, y + 1, sauce[2]);
      if (what === 'o') l.oval(x, y, r * 0.62, r * 0.62, plum[2]).oval(x, y, r * 0.2, r * 0.2, cheese[5]);
      if (what === 'b') l.poly([at(-5, 0), at(-1, -3), at(5, 0), at(-1, 3)], leaf[3]).line([at(-4, 0), at(4, 0)], leaf[5]);
      if (what === 'm') l.poly([at(-5, 1), at(-4, -3), at(0, -5), at(4, -3), at(5, 1), at(1.6, 1), at(1.6, 5), at(-1.6, 5), at(-1.6, 1)], cream).line([at(-4, 1), at(-1, 0)], crust[5]).line([at(4, 1), at(1, 0)], crust[5]).line([at(0, -3), at(0, -1)], crust[5]);
    }
  }, ink);
}
/** The tail of a kite: a ribbon with bows on it. */
function tail(p, points, c) { const s = smooth(points); p.line(s, plum[3]); for (let i = 7; i < s.length; i += 7) { const [x, y] = s[i]; part(p, (l) => l.poly([[x, y], [x - 4, y - 3], [x - 4, y + 2]], c[4]).poly([[x, y], [x + 4, y - 2], [x + 4, y + 3]], c[5]).dot(x, y, c[2]), ink); } }
/** A child of 27 dots, leaning back on the string. */
function child(p, x, foot, look, shirt, legs, hair, skin, bob = false) {
  const X = (a) => x + a * look;
  p.oval(x, foot + 1, 11, 2, plum[4]);
  part(p, (l) => l.line([[X(-1), foot - 11], [X(3), foot - 5], [X(5), foot - 1]], legs[3], 4).line([[X(-2), foot - 11], [X(-4), foot - 5], [X(-3), foot - 1]], legs[4], 4).rect(X(5) - 1, foot - 1, 4, 2, ink).rect(X(-3) - 1, foot - 1, 4, 2, ink), ink);
  part(p, (l) => l.blob([[X(-7), foot - 18], [X(-1), foot - 21], [X(3), foot - 18], [X(2), foot - 9], [X(-6), foot - 9]], shirt[4]).each((c, i) => ((i - x) * look < -4 ? shirt[3] : c)), ink);
  part(p, (l) => { l.oval(X(-4), foot - 26, 5, 5, hair).oval(X(-3), foot - 25, 4, 4, skin); if (bob) l.oval(X(-9), foot - 25, 2, 3, hair); l.rect(Math.min(X(-9), X(0)), foot - 31, 10, 3, hair); }, ink);
  p.dot(X(-1), foot - 26, ink).dot(X(-4), foot - 26, ink).line([[X(-3), foot - 23], [X(-1), foot - 23]], sauce[3]);
  part(p, (l) => l.line([[X(-3), foot - 17], [X(4), foot - 20], [X(9), foot - 25]], shirt[5], 3).rect(X(9) - 1, foot - 27, 3, 3, skin), ink);
  return [X(9), foot - 27];
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[3], sky[4], sky[4], sky[5], sky[6]], (x, y) => y / 88, { soft: 0.6 }));
  // Clouds the colour of the hills.
  cloud(p, 118, 62, 74, [white, pink[6], pink[5]], null, 3); cloud(p, 22, 16, 50, [white, pink[6], pink[5]], null, 5); cloud(p, 246, 66, 52, [white, pink[6], pink[5]], null, 8); cloud(p, 160, 17, 40, [white, pink[6]], null, 2);
  // Hills, with three-cornered trees along the far one.
  hills(p, 78, 8, 48, (x, y, t) => (y === t ? pink[6] : pink[5]), 4);
  for (let i = 0; i < 22; i++) { const x = 4 + i * 12 + (i % 3) * 3, y = 84 + (i % 2), n = 9 + (i * 5) % 7; p.poly([[x, y - n], [x + n * 0.45, y], [x - n * 0.45, y]], (u) => (u > x ? plum[5] : pink[3])); }
  hills(p, 88, 6, 66, (x, y, t) => (y === t ? pink[5] : bands([pink[4], pink[4], pink[3]], () => (y - 86) / 28, { soft: 0.6 })(x, y)), 9);
  for (let i = 0; i < 46; i++) { const x = floor(hash(i, 1, 6, 1) * w), y = 93 + floor(hash(i, 2, 6, 1) * 20); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? plum[5] : pink[6]); }

  // The box they came in, open on the grass.
  p.oval(133, 109, 26, 3, plum[4]);
  part(p, (l) => l.poly([[112, 101], [152, 101], [156, 110], [108, 110]], cream).poly([[114, 102], [150, 102], [153, 107], [111, 107]], crust[5]).poly([[112, 100], [116, 80], [148, 80], [152, 100]], cream).poly([[115, 98], [118, 82], [146, 82], [149, 98]], white).rect(108, 110, 48, 2, crust[4]), ink);
  part(p, (l) => l.oval(132, 90, 9, 6, sauce[4]).oval(132, 90, 7, 4, white).poly([[132, 94], [128, 87], [136, 87]], sauce[4]), null);
  for (const [x, y] of [[119, 104], [140, 105], [131, 103]]) p.oval(x, y, 2, 1, crust[3]);

  // The far kite first, then the near two, with their tails.
  const far = child(p, 164, 103, -1, cheese, plum, ink, '#c98d6a');
  const one = child(p, 26, 108, 1, sky, plum, ink, '#a66d50', true);
  const two = child(p, 236, 109, -1, sauce, sky, crust[1], '#f3c3a0');
  p.line([far, [134, 36]], white).line([one, [66, 34]], white).line([two, [196, 40]], white);
  tail(p, [[142, 49], [147, 57], [141, 66], [147, 75]], sauce);
  slice(p, 128, 16, 38, -0.42, [[-7, 17, 'o'], [8, 15, 'b'], [-1, 27, 'p'], [6, 34, 'o']]);
  tail(p, [[84, 58], [92, 68], [86, 79], [97, 90]], sky);
  slice(p, 58, 14, 56, -0.5, [[-12, 14, 'p'], [6, 13, 'm'], [-2, 26, 'b'], [9, 25, 'p'], [-6, 33, 'o'], [2, 39, 'p']]);
  tail(p, [[183, 66], [176, 75], [183, 85], [176, 94]], cheese);
  slice(p, 201, 16, 58, 0.34, [[-13, 13, 'b'], [0, 14, 'p'], [13, 15, 'o'], [-7, 24, 'm'], [6, 28, 'p'], [-1, 37, 'o'], [1, 44, 'b']]);

  // The gull, holding on with its beak.
  part(p, (l) => l.poly([[237, 25], [245, 7], [251, 3], [249, 23]], sky[4]).blob([[221, 27], [225, 23], [231, 24], [239, 26], [253, 31], [251, 37], [237, 37], [227, 34]], white).each((c, x, y) => (c === white && y > 32 ? pink[5] : c)).poly([[235, 29], [239, 11], [251, 5], [247, 27]], sky[5]).poly([[239, 11], [251, 5], [249, 11]], plum[2]).poly([[222, 26], [215, 28], [215, 31], [223, 31]], cheese[3]), ink);
  p.rect(226, 27, 2, 2, ink).line([[224, 25], [228, 26]], ink);
  return p;
};
