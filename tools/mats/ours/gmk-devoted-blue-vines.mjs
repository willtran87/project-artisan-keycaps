// Our own: a grand piano left so long in a garden that the roses have moved in, and a hedgehog who plays it.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A grand piano left in a garden at night, taken over by blue vines and pale roses, with a hedgehog at the keys.';

const black = '#141416', navy = '#253658', blue = '#3b5280', rose = ['#4d4a78', '#7d76a8', '#a79cc8', '#c4bad7', '#ece6f5'], leaf = ['#16203a', navy, blue, '#5b78ae', '#86a3d0'], ink = '#0a0a0d', steel = shades('#6d7694');
const { cos, sin, PI, round } = Math;

/** A rose from the front: outer petals, a ring of inner ones, a curl in the heart. `r` from 4 to 12. */
function bloom(p, x, y, r, turn = 0) {
  part(p, (l) => {
    // Five outer petals, each lying over the last, then three round the heart.
    const ring = (n, out, big, t0, edge) => { for (let i = 0; i < n; i++) { const a = turn + t0 + (i / n) * 2 * PI, lit = sin(a) + cos(a) * 0.6; part(l, (m) => m.oval(x + cos(a) * r * out, y + sin(a) * r * out * 0.92, r * big, r * big * 0.86, lit < -0.3 ? rose[4] : lit < 0.5 ? rose[3] : rose[2], a + PI / 2), edge); } };
    ring(5, 0.52, 0.5, 0, r > 5 ? rose[1] : rose[2]);
    ring(3, r > 5 ? 0.24 : 0.2, 0.34, 0.6, rose[1]);
    l.oval(x, y, r * 0.2, r * 0.18, rose[1]); if (r > 6) l.dot(x, y, rose[0]).dot(x - 1, y - 1, rose[4]);
  }, ink);
}
/** A rose leaf, pointed, with a rib. */
function blade(p, x, y, n, a, k = 0) {
  const at = (u, v) => [x + cos(a) * u - sin(a) * v, y + sin(a) * u + cos(a) * v];
  part(p, (l) => l.poly([at(0, 0), at(n * 0.3, -n * 0.3), at(n * 0.7, -n * 0.22), at(n, 0), at(n * 0.7, n * 0.24), at(n * 0.3, n * 0.3)], leaf[2 + k]).poly([at(0, 0), at(n, 0), at(n * 0.7, n * 0.24), at(n * 0.3, n * 0.3)], leaf[1 + k]).line([at(0, 0), at(n * 0.85, 0)], leaf[3 + (k > 0 ? 1 : 0)]), ink);
}
/** A vine along a line, with leaves on both sides. */
function vine(p, pts, wide, size, every, seed = 1) {
  const path = smooth(pts);
  part(p, (l) => l.line(path, leaf[2], wide), ink); p.line(path.map(([x, y]) => [x - 0.6, y - 0.6]), leaf[4]);
  for (let i = every >> 1; i < path.length - 1; i += every) { const [x, y] = path[i], [u, v] = path[i + 1], a = Math.atan2(v - y, u - x), s = (i / every) % 2 < 1 ? 1 : -1; blade(p, x, y, size * (0.8 + 0.4 * hash(i, seed, 2, 2)), a + s * (0.9 + 0.3 * hash(i, seed, 3, 2)), i % 2 ? 1 : 0); }
}

export default (w, h) => {
  // Night over a garden, lighter low down, with a moon on the left.
  const p = new Pic(w, h, bands([black, '#181b26', '#1c2338', '#212b48', navy, '#2d4069'], (x, y) => y / 78, { soft: 0.6 }));
  for (const [x, y] of [[70, 8], [84, 24], [58, 34], [10, 46], [216, 8], [232, 22], [250, 10], [206, 20], [244, 34], [64, 18], [92, 5]]) p.dot(x, y, rose[3]);
  p.oval(33, 22, 14, 14, rose[4]).oval(37, 26, 3.4, 2.6, rose[3]).oval(27, 18, 2.6, 2, rose[3]).oval(36, 14, 1.6, 1.4, rose[3]).oval(29, 29, 2, 1.4, rose[3]);
  for (const [x, y, n] of [[-6, 30, 42], [22, 34, 40], [44, 12, 30]]) p.rect(x, y, n, 2, '#212b48').rect(x + 5, y - 1, n - 14, 1, '#212b48').rect(x + 8, y + 2, n - 12, 1, '#2d4069');
  // The garden behind: tall cypresses, a clipped hedge with balls on it.
  for (const [x, y, r] of [[4, 40, 6], [218, 30, 7], [233, 44, 6]]) p.blob([[x, y], [x + r, y + 22], [x + r, 84], [x - r, 84], [x - r, y + 22]], '#181b26').curve([[x - 2, y + 6], [x - r + 2, y + 24], [x - r + 2, 76]], '#212b48', 2);
  p.rect(0, 70, w, 20, '#181b26').rect(0, 70, w, 1, blue); for (const x of [194, 212]) p.oval(x, 65, 7, 7, '#181b26').curve([[x - 6, 64], [x - 4, 60], [x, 58]], blue);
  for (let x = 2; x < w; x += 9) p.rect(x + (x % 4), 73 + (x % 3) * 3, 4, 1, '#212b48');
  // The lawn, which nobody has cut.
  p.rect(0, 86, w, h, bands([navy, '#212b48', '#1c2338'], (x, y) => (y - 86) / 30, { soft: 0.6 })).rect(0, 86, w, 1, blue);
  p.oval(130, 105, 84, 5, '#181b26');
  // Grass that comes up where it likes.
  for (let i = 0; i < 46; i++) { const x = round(hash(i, 1, 5, 9) * w), y = 100 + round(hash(i, 2, 5, 9) * 14), n = 3 + round(hash(i, 3, 5, 9) * 4); p.line([[x, y], [x + 1, y - n]], i % 3 ? blue : '#5b78ae').line([[x + 3, y], [x + 2, y - n + 2]], blue); }

  // The piano: back legs, then the lid with its long curve, seen from below.
  const wood = [black, '#1b1d26', '#262a38', '#3a4258'];
  const leg = (x, y, foot) => { part(p, (l) => l.poly([[x - 4, y], [x + 4, y], [x + 2, foot - 5], [x - 2, foot - 5]], wood[1]).rect(x - 3, foot - 6, 7, 3, wood[2]).oval(x, foot - 1, 2, 2, steel[3]), ink); p.line([[x - 2, y + 2], [x - 1, foot - 7]], wood[3]); };
  leg(108, 74, 100);
  part(p, (l) => l.poly([[90, 56], [96, 9], [150, 8], ...smooth([[150, 8], [170, 12], [182, 24], [192, 36], [208, 42], [213, 50], [208, 56]])], (x, y) => { const t = x * 0.8 + y; return t > 118 && t < 128 ? wood[3] : t > 134 && t < 137 ? wood[3] : t > 176 ? wood[1] : wood[2]; }), ink);
  p.line([[97, 9], [150, 8], ...smooth([[150, 8], [170, 12], [182, 24], [192, 36], [208, 42], [213, 50]])], '#86a3d0').line([[96, 11], [91, 54]], '#5b78ae');
  // Its strings, and what has seeded itself between them.
  part(p, (l) => l.poly([[78, 66], [92, 56], [208, 56], [214, 60], [206, 66]], '#33405f'), ink);
  for (let i = 0; i < 9; i++) p.line([[88 + i * 1.4, 65 - i], [206 - i * 0.6, 65 - i]], i % 2 ? steel[3] : '#1c2338');
  // The rim, and the bend in its side.
  part(p, (l) => l.poly([[74, 66], [206, 66], [214, 60], [216, 66], [212, 78], [200, 82], [74, 82]], (x, y) => (y < 68 ? wood[3] : x > 200 ? wood[1] : x > 156 && x < 176 ? wood[1] : x > 144 && x < 156 && (x + y) % 2 ? wood[1] : y > 79 ? wood[0] : wood[2])), ink);
  p.line([[75, 66], [206, 66], [214, 61]], '#86a3d0').line([[77, 81], [200, 81], [211, 77]], '#5b78ae').rect(80, 72, 62, 1, wood[3]).rect(180, 72, 14, 1, wood[3]);
  // The keys, one of them pressed.
  part(p, (l) => l.poly([[58, 72], [76, 72], [89, 57], [71, 57]], rose[4]), ink);
  for (let i = 0; i < 6; i++) { const y = 59 + i * 2, x = 70 - i * 1.8; p.line([[x, y], [x + 16, y]], rose[1]); if (i !== 2) p.rect(x + 9, y, 8, 1, ink); }
  part(p, (l) => l.poly([[54, 73], [76, 73], [76, 82], [56, 82]], (x, y) => (y < 75 ? wood[3] : wood[2])), ink);
  leg(70, 82, 107); leg(198, 82, 106);
  part(p, (l) => l.line([[130, 66], [142, 20]], '#5b4a55', 3), ink); p.line([[129, 65], [141, 20]], rose[2]);
  // Three pedals.
  part(p, (l) => l.rect(92, 83, 2, 17, wood[2]).rect(104, 83, 2, 17, wood[2]).rect(89, 99, 20, 4, wood[2]).rect(89, 99, 20, 1, wood[3]), ink); for (const x of [84, 86]) p.rect(x, 101 + (x - 84), 6, 1, steel[4]);

  // Vines: up the back leg and over the tail, along the rim, out of the strings, up to the top of the lid.
  vine(p, [[226, 110], [214, 98], [220, 84], [208, 74], [214, 60], [206, 48], [192, 36], [180, 22], [164, 10], [146, 9]], [4, 4, 3, 1], 9, 6, 1);
  vine(p, [[186, 108], [194, 96], [202, 90], [192, 80], [176, 70], [160, 74], [146, 68], [132, 74], [118, 68], [104, 74], [92, 70]], [4, 3, 3, 1], 11, 6, 2);
  vine(p, [[150, 62], [142, 52], [138, 40], [146, 30], [140, 20], [130, 16], [118, 20], [108, 16]], [3, 3, 1], 8, 6, 3);
  vine(p, [[168, 72], [166, 84], [172, 92]], [2, 1], 7, 6, 4); vine(p, [[118, 70], [122, 82], [116, 92]], [2, 1], 7, 6, 5);
  for (const [x, y, r, t] of [[204, 67, 6, 1.6], [222, 68, 5, 0.4], [214, 57, 9, 0.2], [197, 38, 5, 1], [150, 14, 5, 0.6], [161, 9, 7, 1.8], [193, 94, 5, 0.3], [203, 87, 7, 0.9], [173, 74, 6, 0.3], [156, 60, 5, 1.4], [130, 59, 6, 0.7], [143, 54, 9, 0], [145, 34, 5, 1], [108, 17, 5, 1.1], [107, 69, 5, 2], [118, 73, 7, 0.4], [172, 93, 5, 0.6], [116, 93, 4.6, 2]]) bloom(p, x, y, r, t);

  // The rose bush on the right, which started it.
  vine(p, [[240, 116], [238, 98], [248, 82], [240, 66], [250, 52], [244, 42]], [5, 4, 1], 10, 6, 6); vine(p, [[246, 116], [256, 100], [252, 88], [262, 76]], [4, 1], 9, 6, 7); vine(p, [[236, 116], [228, 104], [218, 106]], [4, 1], 9, 5, 8);
  for (const [x, y, r, t] of [[241, 64, 7, 0.3], [252, 50, 6, 1], [250, 82, 8, 0.6], [236, 94, 7, 1.7], [255, 101, 8, 0.1], [218, 103, 6, 0.9], [240, 40, 4, 0.2]]) bloom(p, x, y, r, t);
  // And one in the stone urn on the left.
  part(p, (l) => l.poly([[2, 76], [26, 76], [22, 90], [17, 94], [11, 94], [6, 90]], (x) => (x < 9 ? steel[4] : x > 18 ? steel[1] : steel[2])).rect(0, 73, 28, 4, steel[3]).rect(0, 73, 28, 1, steel[5]).rect(10, 94, 8, 4, steel[2]).rect(5, 98, 18, 12, steel[2]).rect(5, 98, 18, 2, steel[4]).rect(18, 100, 5, 10, steel[1]), ink);
  for (const [x, y, n, a] of [[10, 72, 13, -2.7], [18, 72, 13, -0.4], [14, 68, 14, -1.5], [22, 74, 12, 0.7]]) blade(p, x, y, n, a, 1);
  for (const [x, y, r, t] of [[7, 68, 7, 0.4], [21, 67, 7, 1.2], [14, 58, 6, 0.1]]) bloom(p, x, y, r, t);

  // The stool, and the one who plays when it is quiet.
  part(p, (l) => l.line([[36, 92], [33, 109]], wood[2], 3).line([[50, 92], [53, 109]], wood[2], 3).rect(33, 88, 20, 4, wood[2]).rect(32, 85, 22, 4, '#5d4f7d').rect(32, 85, 22, 1, rose[1]), ink);
  part(p, (l) => l.poly([[53, 62], [50, 57], [47, 60], [43, 57], [42, 61], [37, 60], [38, 65], [33, 66], [35, 70], [30, 72], [33, 75], [30, 79], [34, 81], [34, 85], [50, 85], [53, 74]], '#5a5468'), ink);
  for (const [x, y] of [[44, 62], [40, 65], [46, 66], [37, 70], [42, 70], [36, 76], [41, 76], [45, 73], [39, 82], [44, 80]]) p.line([[x, y], [x - 2, y - 2]], rose[3]).dot(x + 1, y + 1, ink);
  part(p, (l) => l.blob([[46, 74], [51, 71], [55, 75], [56, 82], [53, 85], [46, 85]], '#a48e94').rect(50, 82, 8, 3, '#cbb6b4'), ink);
  part(p, (l) => l.blob([[46, 66], [48, 60], [53, 59], [57, 62], [63, 66], [62, 69], [55, 71], [49, 71]], '#cbb6b4').line([[48, 70], [58, 69]], '#a48e94'), ink);
  part(p, (l) => l.oval(48, 61, 2, 2, '#a48e94'), ink); p.rect(54, 63, 2, 2, ink).dot(54, 63, rose[4]);
  part(p, (l) => l.line([[51, 77], [57, 77], [62, 73]], '#cbb6b4', 3), ink);
  p.rect(61, 64, 3, 2, ink).dot(61, 64, steel[5]);

  // Moths come up out of the strings like notes.
  const moth = (x, y, k, a) => { for (const s of [-1, 1]) part(p, (l) => { const at = (u, v) => [x + s * u * k * cos(a) - v * k * sin(a), y + s * u * k * sin(a) + v * k * cos(a)]; l.poly([at(0, -1), at(5, -5), at(7, -3), at(5, 1), at(4, 5), at(1, 3)], s < 0 ? rose[4] : rose[3]).dot(...at(4, -2), rose[1]); }, ink); p.line([[x + sin(a) * 2 * k, y - 2 * k], [x - sin(a) * 2 * k, y + 3 * k]], rose[0], 1); };
  moth(76, 44, 1, 0.4); moth(66, 28, 0.9, -0.3); moth(80, 14, 0.8, 0.5); moth(200, 16, 0.9, -0.4);

  // Fallen petals in front.
  for (const [x, y] of [[128, 102], [144, 106], [156, 101], [178, 108], [98, 109], [82, 112], [112, 111], [134, 112], [166, 112], [62, 111], [200, 112], [30, 113]]) p.dots([[x, y], [x + 1, y], [x + 2, y], [x + 1, y - 1]], rose[3]).dot(x + 2, y, rose[2]);
  return p;
};
