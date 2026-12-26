// Our own: one very large wave at sundown, and somebody small getting out of it in time.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A surfer racing out of the barrel of a huge pink wave at sundown, with a pelican keeping pace.';

const w0 = ['#2b0f28', '#3f1836', '#562742', '#6e3756', '#814d70', '#94638a', '#a5749a', '#b585a8', '#cf9ec0', '#ecb8d6', '#f8d9e8', '#fff3f6'], ink = '#260b24', sun = '#ffe3c0', peach = '#f9c4b8', skin = '#a8604f';
const { max, min, round, sin } = Math;

/** The points between two lines, `t` of the way from the first to the second. */
const between = (a, b, t) => a.map(([x, y], i) => [x + (b[i][0] - x) * t, y + (b[i][1] - y) * t]);

export default (w, h) => {
  const p = new Pic(w, h, bands([w0[7], w0[8], w0[9], '#f2c3d2', peach], (x, y) => y / 58, { soft: 0.6 }));
  // The sun going down on the left, bars of cloud, and the next waves of the set far out.
  p.oval(34, 38, 21, 21, w0[10]).oval(34, 38, 16, 16, sun);
  for (const [x, y, n, k] of [[-6, 40, 44, 2], [14, 46, 60, 2], [40, 30, 42, 2], [70, 14, 60, 3], [-10, 9, 50, 3], [196, 5, 80, 3], [96, 22, 30, 1]]) p.rect(x, y, n, k, w0[8]).rect(x + 5, y - 1, n - 14, 1, w0[8]).rect(x + 6, y + k, n - 20, 1, w0[7]);
  p.rect(0, 54, w, h, w0[6]).rect(0, 54, w, 1, w0[5]);
  for (const [x, y, n] of [[-20, 60, 70], [44, 58, 60], [4, 66, 80]]) p.blob([[x, y], [x + n * 0.4, y - 5], [x + n * 0.7, y - 4], [x + n, y + 2], [x + n * 0.5, y + 4]], w0[5]).curve([[x + 6, y - 2], [x + n * 0.4, y - 5], [x + n * 0.7, y - 4]], w0[10]);

  // The face of the wave: from its foot up to its crest, in lines that the water runs along.
  const crest = smooth([[-8, 74], [24, 68], [56, 57], [84, 42], [108, 28], [136, 14]], false, 12), foot = smooth([[-8, 92], [30, 95], [70, 98], [110, 100], [150, 101], [190, 101]], false, 12);
  const face = p.layer().poly([...crest, ...foot.slice().reverse()], w0[5]);
  for (let k = 0; k < 40; k++) { const a = between(crest, foot, k / 40), b = between(crest, foot, (k + 1) / 40), t = k / 39, c = [w0[9], w0[8], w0[7], w0[6], w0[5], w0[4], w0[3]][min(6, Math.floor(t * 7))]; face.poly([...a, ...b.slice().reverse()], c); }
  const n = crest.length - 1, run = (i, t, bend) => { const j = max(0, min(n, i - bend * (1 - t) ** 1.6)), k = Math.floor(j), f = j - k, q = (s) => { const u = s[k], v = s[min(n, k + 1)]; return [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f]; }, [a, b] = [q(crest), q(foot)]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const bare = p.layer().put(face);
  for (let i = 6; i < n + 22; i += 4) { const from = 0.08 + hash(i, 1, 2, 2) * 0.3, to = 0.7 + hash(i, 2, 2, 2) * 0.28; face.line(Array.from({ length: 16 }, (_, s) => run(i, from + ((to - from) * s) / 15, 14)), (x, y) => { const c = bare.get(x, y); return c ? w0[w0.indexOf(c) + (i % 3 ? 1 : -1)] : null; }, i % 3 ? 1 : 2); }
  p.put(face); p.line(crest, w0[11], 2);

  // The barrel, looked into: the water goes up the back of it, over, and down again, and gets darker further in.
  const outer = smooth([[108, 34], [128, 17], [156, 7], [186, 5], [214, 14], [234, 34], [243, 60], [240, 84], [230, 102], [196, 103], [160, 102], [130, 98], [112, 84], [104, 58]], true, 10), inner = smooth([[126, 42], [142, 31], [162, 25], [182, 24], [200, 31], [212, 45], [217, 62], [215, 80], [206, 94], [186, 97], [160, 98], [134, 95], [116, 84], [114, 60]], true, 10);
  const tube = p.layer(), to = (t) => inner.map(([x, y]) => [x + (192 - x) * t, y + (70 - 8 * t - y) * t]);
  for (const [t, c] of [[0, 5], [0.12, 4], [0.26, 3], [0.42, 2], [0.58, 1], [0.76, 0]]) tube.poly(to(t), w0[c]);
  const still = p.layer().put(tube);
  for (let i = 0; i < 46; i++) { const t = 0.05 + (i / 46) * 0.8, ring = to(t), from = 128 + Math.floor(hash(i, 3, 1, 1) * 40), long = Math.floor((26 + hash(i, 4, 1, 1) * 44) * (1 - t * 0.5)); tube.line(Array.from({ length: long }, (_, s) => ring[(from + s + (i % 3) * 34) % ring.length]), (x, y) => { const c = w0.indexOf(still.get(x, y)); return c >= 0 ? w0[c + 1] : null; }, i % 4 ? 1 : 2); }
  p.put(tube);

  // The lip, thrown right over, thick and lit from behind.
  const lip = p.layer().poly([...outer.slice(0, 84), ...inner.slice(0, 84).reverse()], w0[7]);
  for (let k = 0; k < 6; k++) lip.poly([...between(outer, inner, k / 6).slice(0, 84), ...between(outer, inner, (k + 1) / 6).slice(0, 84).reverse()], [w0[11], w0[10], w0[9], w0[8], w0[7], w0[5]][k]);
  for (let i = 4; i < 82; i += 3) { const a = 0.18 + hash(i, 5, 1, 1) * 0.3, b = a + 0.3 + hash(i, 6, 1, 1) * 0.25; lip.line([between(outer, inner, a)[i], between(outer, inner, (a + b) / 2)[i + 1], between(outer, inner, b)[i + 2]], i % 2 ? w0[6] : w0[10]); }
  p.put(lip); p.line(inner.slice(4, 84), ink);

  // White water where it lands, in heaps, and what flies off the top.
  const heaps = [[257, 54, 6], [247, 62, 7], [238, 72, 6], [258, 70, 12], [228, 80, 6], [244, 82, 12], [218, 89, 6], [232, 94, 12], [209, 96, 5], [254, 98, 18], [218, 102, 10], [200, 101, 5], [192, 104, 3], [206, 108, 8], [234, 111, 14], [214, 114, 10]];
  const foam = part(p, (l) => { for (const [x, y, r] of heaps) l.oval(x, y, r, r * 0.9, w0[11]); l.each((c, x, y) => { const t = (x - 190) / 70 + (y - 60) / 55 + 0.12 * sin(x / 5) + 0.1 * sin(y / 4); return t > 1.62 ? w0[9] : t > 1.12 || (t > 1.04 && (x + y) % 2) ? w0[10] : c; }); }, w0[6]);
  for (const [x, y, r] of [[245, 66, 7], [256, 80, 8], [236, 84, 7], [226, 96, 7], [246, 96, 9], [212, 103, 5], [231, 107, 7], [253, 108, 7], [208, 92, 3]]) for (const [k, c] of [[1, w0[8]], [0.55, w0[9]]]) p.curve([[x + r * k, y - r * 0.5 * k], [x + r * 0.7 * k, y + r * 0.45 * k], [x - r * 0.2 * k, y + r * 0.7 * k], [x - r * 0.8 * k, y + r * 0.2 * k]], (u, v) => (foam.has(u, v) ? c : null));
  for (let i = 0; i < 40; i++) { const t = hash(i, 7, 1, 1), [x, y] = outer[Math.floor(t * 66)]; p.rect(round(x - 2 + hash(i, 8, 1, 1) * 12), round(y - 2 - hash(i, 9, 1, 1) * 7), i % 4 ? 1 : 2, i % 4 ? 1 : 2, w0[11]); }

  // The flat water in front.
  const flat = p.layer(); for (let x = 0; x < w; x++) { const y = round(98 + 2 * sin(x / 21) + 1.4 * sin(x / 8)); for (let j = y; j < h; j++) flat.dot(x, j, j < y + 1 ? w0[9] : bands([w0[4], w0[3], w0[2]], (a, b) => (b - 98) / 17, { soft: 0.6 })(x, j)); }
  p.put(flat, 0, 0, { only: (x, y) => !foam.has(x, y) && x < 214 });
  glints(p, 101, 114, [w0[6], w0[9], w0[5]], 3, { n: 46, x1: 190 });

  // The surfer, low on the board, and the white line behind.
  p.line(smooth([[84, 81], [100, 84], [118, 82], [134, 76], [150, 72]]), w0[11], [5, 3, 1]).line(smooth([[88, 84], [104, 87], [124, 84]]), w0[9], [3, 1]);
  part(p, (l) => l.poly([[50, 75], [58, 73], [82, 77], [90, 81], [82, 82], [58, 78]], sun).line([[56, 77], [84, 81]], '#ef8f7a'), ink);
  part(p, (l) => l.line([[62, 73], [60, 67], [67, 64]], skin, 3).line([[80, 77], [80, 69], [72, 65]], skin, 3).line([[67, 64], [74, 65]], w0[2], 5).line([[70, 63], [65, 53]], '#2f7f86', 6).line([[66, 54], [55, 57], [49, 53]], skin, 2).line([[67, 54], [77, 53], [84, 58]], skin, 2).oval(62, 47, 3.4, 3.6, skin).blob([[60, 43], [66, 43], [74, 46], [72, 49], [66, 48], [63, 46]], w0[1]), ink);
  p.dot(60, 47, ink);
  for (const [x, y] of [[46, 79], [43, 76], [41, 80], [47, 72], [90, 76], [94, 78]]) p.rect(x, y, 2, 1, w0[11]);

  // The pelican.
  part(p, (l) => l.poly([[31, 26], [20, 14], [8, 9], [16, 20], [26, 30]], w0[3]).poly([[36, 27], [44, 15], [56, 7], [54, 17], [43, 29]], w0[4]).line([[54, 9], [44, 20]], w0[6]).blob([[24, 30], [31, 25], [42, 25], [50, 29], [40, 33], [30, 34]], w0[9]).each((c, x, y) => (c === w0[9] && y > 30 ? w0[7] : c)).line([[25, 30], [19, 25], [15, 27]], w0[9], 4).oval(15, 26, 3, 2.6, w0[11]).poly([[14, 26], [12, 32], [6, 33], [-1, 29], [4, 27]], '#f2a35e').line([[12, 27], [-1, 28]], '#c96a3c'), ink);
  p.dot(15, 25, ink);
  return p;
};
