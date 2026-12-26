// Our own: a crate of green switches that nobody came back for, and who looks after it now.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old crate of green keyboard switches, tipped over and long grown in with moss, minded by a toad.';

const { cos, sin, round } = Math;
const deep = shades('#355c4e'), moss = shades('#567a66'), cream = shades('#e6e4c8'), ink = '#16241e', dark = '#23352e', wood = shades('#7d7354'), bright = shades('#86a25c'), brass = shades('#b79a55');

/** A green switch with a cream stem, seen from the front and leaning by `turn`. `n` is its width. */
function sw(p, x, y, n, turn = 0) {
  const k = n / 14, at = (a, b) => [x + ((a - 7) * cos(turn) - (b - 8) * sin(turn)) * k, y + ((a - 7) * sin(turn) + (b - 8) * cos(turn)) * k], box = (l, a, b, c, d, tone) => l.poly([at(a, b), at(c, b), at(c, d), at(a, d)], tone);
  part(p, (l) => {
    box(l, 3.5, 15, 4.6, 19, brass[4]); box(l, 9.4, 15, 10.4, 18, brass[4]); box(l, 5.8, 15, 8.2, 17.4, deep[3]);
    box(l, 5.2, -1, 8.8, 5, cream[5]); box(l, 7.6, -1, 8.8, 5, cream[3]);
    l.poly([at(1.8, 3.6), at(12.2, 3.6), at(13.2, 9), at(0.8, 9)], moss[5]).poly([at(10.4, 3.6), at(12.2, 3.6), at(13.2, 9), at(11, 9)], moss[3]); box(l, 4.2, 3.6, 9.8, 5, ink); box(l, 5.2, 3, 8.8, 4.4, cream[4]);
    box(l, 0, 9, 14, 10.8, moss[6]); box(l, 0.8, 10.8, 13.2, 15.4, deep[4]); box(l, 10.4, 10.8, 13.2, 15.4, deep[2]); box(l, 4.6, 12, 8.6, 13.6, deep[5]);
  }, ink);
}
/** A cushion of moss: round, bright on top, with a ragged foot. */
function cushion(p, x, y, rx, ry, seed = 1, tone = [deep[2], deep[4], moss[4], bright[4], bright[5]]) {
  part(p, (l) => l.oval(x, y, rx, ry, tone[1]).each((c, i, j) => { const u = (i - x) / rx, v = (j - y) / ry, t = u * 0.45 + v + (hash(i >> 1, j >> 1, seed, 5) - 0.5) * 0.5; return v > 0.72 && hash(i, 1, seed, 6) < 0.4 ? null : t > 0.45 ? tone[0] : t > 0 ? tone[1] : t > -0.5 ? tone[2] : t > -0.86 ? tone[3] : tone[4]; }), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([cream[5], cream[4], mix(cream[4], moss[5], 0.4), moss[5], mix(moss[5], moss[4], 0.5)], (x, y) => Math.hypot((x - 168) / 190, (y + 4) / 110), { soft: 0.6 }));
  // The wood behind: trunks in mist, then nearer ones.
  for (const [x, n] of [[96, 5], [120, 4], [139, 6], [196, 5], [216, 4], [160, 3], [80, 6]]) p.rect(x, 0, n, 90, mix(moss[5], cream[4], 0.35));
  for (const [x, n] of [[66, 9], [108, 8], [186, 9], [234, 12]]) p.poly([[x, 0], [x + n, 0], [x + n + 2, 90], [x - 2, 90]], (i) => (i < x + n * 0.35 ? moss[4] : moss[3]));
  for (const [x, y, n] of [[112, 20, 16], [190, 30, 14], [70, 12, 14]]) p.curve([[x, y], [x + n * 0.6, y - 5], [x + n, y - 14]], moss[3], [3, 1]);
  // Light in three slanting bars.
  for (const [a, b] of [[120, 14], [152, 22], [196, 10]]) p.poly([[a, -1], [a + b, -1], [a + b - 60, 90], [a - 66, 90]], (x, y) => mix(p.get(x, y), cream[5], 0.22));
  // Ground: a far slope, then the floor.
  for (let x = 0; x < w; x++) { const a = round(66 + 5 * sin(x / 31 + 1) + 2 * sin(x / 9)), b = round(80 + 3 * sin(x / 23) + 2 * sin(x / 8 + 2)); for (let y = a; y < h; y++) p.dot(x, y, y === a ? moss[5] : y < a + 4 ? moss[4] : moss[3]); for (let y = b; y < h; y++) p.dot(x, y, y === b ? moss[4] : y < b + 10 ? deep[4] : y < b + 11 && x & 1 ? deep[4] : deep[3]); }

  // An old tree at the left, with shelves of fungus.
  const tree = part(p, (l) => l.blob([[-20, -10], [30, -10], [31, 20], [34, 48], [42, 72], [64, 90], [40, 92], [20, 100], [-20, 100]], wood[2]), ink);
  tree.each((c, x, y) => (c === ink ? c : x > 25 + y * 0.12 ? wood[1] : (x + round(3 * sin(y / 11))) % 9 === 0 ? wood[1] : (x + round(3 * sin(y / 11))) % 9 === 1 && y % 23 < 15 ? wood[3] : c)); p.put(tree);
  for (const [x, y, n] of [[31, 30, 10], [35, 40, 13], [33, 51, 9]]) part(p, (l) => l.oval(x, y, n, 3.4, cream[4]).each((c, i, j) => (j < y - 1 ? cream[6] : j > y + 1 ? wood[4] : c)).each((c, i) => (i < x - n * 0.7 ? null : c)), ink);
  for (const [x, y, a, b] of [[4, 6, 16, 9], [22, -1, 14, 8], [2, 62, 12, 8], [44, 84, 14, 7], [12, 84, 20, 12]]) cushion(p, x, y, a, b, x + y);

  // The crate, on its side, open towards us.
  p.oval(156, 99, 74, 7, deep[2]);
  part(p, (l) => l.poly([[104, 34], [196, 30], [206, 42], [112, 47]], wood[4]).poly([[196, 30], [206, 42], [207, 93], [198, 84]], wood[2]), ink);
  part(p, (l) => l.poly([[112, 46], [206, 42], [207, 94], [113, 97]], dark).each((c, x, y) => (y < 54 - (x - 112) * 0.04 ? ink : c)), ink);
  part(p, (l) => { l.poly([[111, 45], [207, 41], [207, 48], [111, 52]], wood[4]).poly([[111, 90], [207, 87], [208, 95], [112, 98]], wood[3]).poly([[111, 45], [119, 45], [120, 97], [112, 98]], wood[4]).poly([[199, 41], [207, 41], [208, 95], [200, 95]], wood[3]); l.line([[111, 45], [207, 41]], wood[6]).line([[111, 45], [112, 96]], wood[5]).line([[120, 90], [199, 87]], wood[5]); for (const [x, y] of [[115, 49], [203, 45], [116, 93], [203, 91]]) l.rect(x, y, 2, 2, ink); }, ink);
  p.line([[108, 39], [200, 35]], wood[2]).line([[150, 32], [157, 44]], wood[2]);
  // What is in it, and what fell out.
  for (const [x, y, t] of [[134, 73, -0.12], [161, 70, 0.1], [187, 72, -0.08]]) sw(p, x, y, 23, t);
  for (const [x, y, t] of [[147, 83, 0.5], [174, 84, -0.35]]) sw(p, x, y, 21, t);
  part(p, (l) => l.poly([[112, 90], [207, 87], [208, 95], [113, 98]], wood[4]).line([[112, 90], [207, 87]], wood[6]).line([[113, 97], [208, 94]], wood[2]), ink);
  // Moss over the crate.
  for (const [x, y, a, b] of [[122, 36, 20, 9], [107, 50, 8, 13], [150, 34, 14, 6], [189, 33, 15, 7], [206, 48, 7, 11]]) cushion(p, x, y, a, b, x);
  for (const [x, y, n] of [[116, 50, 14], [121, 48, 9], [134, 44, 10], [186, 42, 12], [192, 43, 18], [198, 44, 9]]) { p.line([[x, y], [x, y + n]], ink).line([[x - 1, y], [x - 1, y + n - 2]], bright[4]); for (let j = 2; j < n; j += 3) p.dots([[x - 2, y + j], [x, y + j + 1]], moss[5]); }

  // The floor in front: stones, more switches, and moss on all of it.
  sw(p, 90, 89, 24, -0.6); sw(p, 218, 96, 22, 0.5);
  cushion(p, 74, 104, 20, 10, 3); cushion(p, 240, 104, 24, 13, 8); cushion(p, 102, 108, 14, 7, 5); cushion(p, 206, 110, 16, 7, 2);
  sw(p, 152, 102, 23, 1.4);
  cushion(p, 132, 113, 20, 7, 11); cushion(p, 172, 114, 16, 6, 12); cushion(p, 30, 110, 34, 11, 13);

  // The toad, on the best seat.
  part(p, (l) => l.blob([[222, 92], [221, 78], [228, 66], [238, 58], [246, 58], [253, 66], [256, 80], [254, 92], [238, 95]], bright[3]).each((c, x, y) => ((x - 238) * 0.4 + y > 87 ? bright[2] : (x - 238) * 0.5 + y < 66 ? bright[5] : c)).blob([[224, 90], [225, 79], [233, 74], [241, 79], [242, 91], [233, 94]], cream[4]), ink);
  part(p, (l) => l.blob([[218, 70], [221, 61], [230, 56], [241, 57], [247, 64], [246, 72], [234, 77], [222, 75]], bright[4]).each((c, x, y) => (y > 71 ? cream[4] : y < 61 ? bright[5] : c)), ink);
  for (const [x, y] of [[223, 58], [241, 57]]) part(p, (l) => l.oval(x, y, 4, 4, bright[5]).oval(x, y + 0.5, 2.6, 2.4, brass[5]).rect(x - 2, y, 5, 2, ink), ink);
  p.curve([[220, 69], [228, 72], [238, 72], [245, 67]], ink).rect(229, 65, 1, 1, ink).rect(233, 65, 1, 1, ink);
  for (const [x, y] of [[250, 72], [246, 80], [251, 84]]) p.oval(x, y, 1.4, 1.2, bright[2]);
  for (const x of [225, 243]) part(p, (l) => l.blob([[x - 4, 95], [x - 2, 86], [x + 4, 86], [x + 6, 95]], bright[4]).rect(x - 5, 94, 12, 2, bright[5]), ink);
  // Small things that grow: stalks with caps, and two ferns that are still rolled up.
  for (const [x, y, n] of [[62, 96, 9], [66, 98, 13], [71, 95, 10], [112, 34, 9], [117, 30, 11], [184, 29, 9], [190, 28, 12], [14, 76, 9], [20, 74, 12]]) p.line([[x, y], [x + 1, y - n]], bright[3]).rect(x + 1, y - n - 2, 2, 3, brass[4]).dot(x + 1, y - n - 2, cream[5]);
  for (const [x, y, n, s] of [[50, 108, 34, 1], [40, 110, 19, -1]]) part(p, (l) => l.curve([[x, y], [x - s, y - n * 0.6], [x + s * 2, y - n], [x + s * 7, y - n + 1], [x + s * 8, y - n + 6], [x + s * 4, y - n + 6]], bright[4], [3, 2]), ink);
  return p;
};
