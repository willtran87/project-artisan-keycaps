// After Uehara Konen's Waves.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';

const sea = shades('#3b8ba3'), pale = shades('#74bab9'), navy = shades('#3f6390'), foam = '#f5ebd1', mist = '#c9dfd3', deep = navy[1], line = navy[0];
const { ceil, cos, floor, hypot, max, sin } = Math;

/** A sheet of water between two curves with the same number of points. */
function sheet(a, b) {
  const A = smooth(a, false, 16), B = smooth(b, false, 16), n = A.length - 1, at = (t, s) => { const i = max(0, Math.min(n, s * n)), j = floor(i), k = Math.min(n, j + 1), f = i - j, [x, y, u, v] = [0, 1].flatMap((q) => [A, B].map((C) => C[j][q] + (C[k][q] - C[j][q]) * f)); return [x + (y - x) * t, u + (v - u) * t]; };
  const me = {
    at,
    /** Fill it with broad flat bands: `tones` is a list of [where the band ends, colour]. */
    fill(l, tones) { const m = ceil(max(...A.map(([x, y], i) => hypot(x - B[i][0], y - B[i][1]))) * 2.5), k = ceil(A.slice(1).reduce((s, p, i) => s + max(hypot(p[0] - A[i][0], p[1] - A[i][1]), hypot(B[i + 1][0] - B[i][0], B[i + 1][1] - B[i][1])), 0) * 1.6); for (let i = 0; i <= m; i++) for (let j = 0; j <= k; j++) { const t = i / m; l.dot(...at(t, j / k), tones.find(([e]) => t <= e)[1]); } return me; },
    /** One brush line that keeps its place `t` between the curves, from `s0` to `s1` along them. */
    stroke(l, t, s0, s1, c, wide = 1) { l.line(Array.from({ length: 61 }, (_, i) => at(t, s0 + ((s1 - s0) * i) / 60)), c, wide); return me; },
  };
  return me;
}
/** Lumps of foam along a line, big and small ones, with little hooks of spray flying off to the side `out`. */
function lumps(l, points, r, seed, out = -1) {
  const path = smooth(points, false, 12); let gone = 9, k = 0;
  path.slice(1).forEach(([x, y], i) => {
    const [u, v] = path[i], d = hypot(x - u, y - v), nx = (-(y - v) / d) * -out, ny = ((x - u) / d) * -out;
    gone += d;
    if (gone < r * 1.25) return;
    gone = 0; k++;
    const z = r * [0.7, 1.15, 0.85, 1.3, 0.6][k % 5], j = (hash(i, seed, 1, 3) - 0.3) * r * 0.7, a = x - nx * j, b = y - ny * j;
    l.oval(a, b, z, z * 0.85, foam);
    if (k % 2) l.line([[a - nx * z, b - ny * z], [a - nx * (z + 2), b - ny * (z + 2)], [a - nx * (z + 2) + 1.6, b - ny * (z + 1.4)]], foam);
  });
}
/** Little brush marks in the foam: short dashes and hooks, close together near its edges and few in the middle. */
function marks(p) {
  const was = p.px.slice(), white = (x, y) => x < 0 || y < 0 || x >= p.w || y >= p.h || [foam, mist].includes(was[floor(y) * p.w + floor(x)]);
  const edge = (x, y) => { for (let d = 1; d < 16; d++) for (let k = 0; k < 8; k++) if (!white(x + d * cos(k * 0.785), y + d * sin(k * 0.785))) return d; return 16; };
  for (let j = 0; j < p.h / 3; j++) for (let i = 0; i < p.w / 5; i++) {
    const x = Math.round(i * 5 + (j % 2) * 2 + hash(i, j, 1, 5) * 3), y = Math.round(j * 3 + hash(i, j, 2, 5) * 2), d = white(x, y) ? edge(x, y) : 0;
    if (d < 3 || hash(i, j, 3, 5) > (d < 6 ? 0.8 : d < 10 ? 0.4 : 0.12)) continue;
    const k = floor(hash(i, j, 4, 5) * 5), c = k === 2 ? sea[4] : sea[2];
    p.dots([[[0, 0], [1, 0], [2, 1]], [[0, 1], [1, 0], [2, 0]], [[0, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 2]]][k].map(([a, b]) => [x + a, y + b]), c);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([pale[3], pale[4]], (x, y) => (y - 4) / 40, { soft: 0.24 }));
  for (const [x, y, n] of [[158, 6, 30], [194, 12, 40], [236, 5, 24], [172, 16, 18], [226, 18, 30], [12, 4, 26], [62, 9, 22]]) p.rect(x, y, n, 1, pale[4]);

  // The far wave at the left, dark, with spray thrown up behind it.
  const far = p.layer();
  lumps(far, [[-2, 18], [8, 19], [16, 15], [24, 12], [34, 13], [42, 17], [50, 21], [60, 23], [70, 23], [80, 27], [92, 28], [120, 27], [148, 29]], 4.4, 1);
  lumps(far, [[92, 26], [91, 21], [95, 17], [99, 21], [99, 27]], 4, 2); lumps(far, [[107, 26], [111, 19], [116, 14], [121, 18], [126, 24], [134, 24]], 4.6, 3);
  p.put(far);
  p.blob([[-6, 21], [10, 20], [22, 18], [34, 21], [50, 25], [64, 27], [80, 31], [96, 32], [104, 44], [-6, 44]], deep);
  for (const [a, b] of [[[18, 22], [40, 29]], [[34, 25], [56, 31]], [[50, 28], [72, 34]], [[66, 30], [88, 37]]]) p.curve([a, [(a[0] + b[0]) / 2, a[1] + 2], b], sea[2]);

  // The far wave at the right: a thin white crest, and the water under it in long bands.
  const c0 = [[150, 31], [172, 35], [192, 37], [212, 35.4], [232, 30.6], [250, 28.4], [268, 29]], c1 = [[166, 44], [186, 47], [204, 49], [222, 49], [238, 46], [252, 42], [268, 37]], c2 = [[166, 50], [186, 54], [204, 58], [222, 60], [238, 60], [252, 59], [268, 58]], c3 = [[172, 58], [190, 62], [207, 66], [224, 70], [238, 71], [252, 71], [268, 70]], c4 = [[172, 70], [190, 74], [207, 78], [224, 82], [238, 84], [252, 84], [268, 83]];
  sheet(c0, c1).fill(p, [[1, sea[2]]]);
  for (let i = 0; i < 12; i++) { const x = 200 + i * 6, y = 41 - Math.min(6, i * 0.7); p.curve([[x, y], [x + 5, y + 2], [x + 7, y + 6]], i % 3 ? deep : sea[4]); }
  sheet(c1, c2).fill(p, [[0.3, sea[4]], [0.6, pale[4]], [1, sea[3]]]).stroke(p, 0.05, 0.1, 1, sea[1]).stroke(p, 0.3, 0.3, 0.95, sea[2]).stroke(p, 0.45, 0.45, 1, foam).stroke(p, 0.62, 0.2, 0.9, sea[2]).stroke(p, 0.85, 0.3, 1, sea[1]);
  sheet(c2, c3).fill(p, [[1, deep]]).stroke(p, 0.3, 0.45, 0.9, sea[3]).stroke(p, 0.65, 0.5, 1, sea[2]);
  sheet(c3, c4).fill(p, [[1, pale[4]]]).stroke(p, 0.2, 0.3, 0.9, sea[3]);
  const top = p.layer(); lumps(top, c0.map(([x, y]) => [x, y + 1.6]).slice(1), 2, 4, 1); p.put(top, 0, 0, { only: (x, y) => y > 28 }); p.curve(c0.map(([x, y]) => [x, y - 0.6]), line);

  // The long swell across the middle.
  const s0 = [[80, 39], [92, 34], [108, 30], [128, 28], [148, 29], [164, 34], [180, 43], [196, 51.6], [212, 60], [228, 66.6], [246, 71], [268, 78]], s1 = [[80, 43], [94, 44], [108, 48], [128, 51], [148, 50], [164, 51], [180, 56], [196, 64], [212, 71], [228, 74], [246, 78], [268, 85]], swell = sheet(s0, s1);
  swell.fill(p, [[0.1, sea[2]], [0.24, sea[4]], [0.46, pale[4]], [0.62, sea[3]], [1, deep]]);
  swell.stroke(p, 0.18, 0.36, 0.7, foam, [1, 3, 3, 1]).stroke(p, 0.36, 0.3, 0.6, foam, [1, 2, 2, 1]).stroke(p, 0.28, 0.1, 0.62, sea[2]).stroke(p, 0.48, 0.12, 0.66, sea[1]).stroke(p, 0.56, 0.2, 0.62, sea[4]).stroke(p, 0.76, 0.16, 0.6, sea[2]).stroke(p, 0.12, 0.05, 0.36, line).stroke(p, 0, 0, 1, line);

  // Everything in front of it is foam.
  const l0 = [[-4, 34], [12, 31], [28, 30], [46, 32], [62, 35], [76, 39.4], [88, 46], [98, 54], [106, 63], [113, 74], [117, 85]], l1 = [[-4, 60], [12, 57], [28, 52], [46, 46], [58, 45], [68, 48], [76, 53], [84, 60], [91, 69], [96, 78], [99, 86]];
  p.poly([...smooth(l0).slice(0, 56), ...smooth(s1).slice(6), [w + 4, h + 4], [-4, h + 4]], foam);

  // The left wave: its crest streaks away to the right, then falls in long hairs.
  const left = sheet(l0, l1);
  for (let i = 0; i < 9; i++) left.stroke(p, 0.04 + i * 0.115, 0, [0.5, 0.36, 0.44, 0.27, 0.37, 0.22, 0.3, 0.17, 0.22][i], [sea[4], pale[4], sea[3]][i % 3], [4, 4, 3, 1]);
  for (let i = 0; i < 7; i++) left.stroke(p, 0.1 + i * 0.13, 0, [0.42, 0.3, 0.38, 0.2, 0.3, 0.14, 0.2][i], [sea[1], foam][i % 2], [1, 1.6, 1]);
  for (let i = 0; i < 14; i++) { const t = i * 0.07; left.stroke(p, t, [0.4, 0.52, 0.46, 0.6][i % 4] + t * 0.14, [1, 0.84, 0.94, 0.78, 0.9][i % 5], [sea[1], sea[3], deep, pale[4]][i % 4], [1, 2, 2, 1]); }
  left.stroke(p, 0, 0, 0.98, line);

  // Billows in the foam: only a pale shadow under each.
  for (const [x, y, z] of [[52, 52, 9], [66, 60, 10], [78, 72, 8], [90, 84, 9], [102, 92, 10], [96, 104, 7], [112, 104, 9], [126, 96, 10], [140, 88, 7], [128, 108, 7], [142, 99, 6], [122, 56, 8], [138, 58, 7], [152, 64, 6], [116, 78, 8], [182, 84, 7], [186, 96, 8], [200, 92, 9], [202, 102, 6], [214, 88, 8], [216, 99, 7], [228, 92, 8], [240, 90, 8], [230, 104, 6], [254, 94, 8], [24, 12, 5], [38, 15, 5], [58, 22, 4], [95, 20, 5], [116, 17, 6], [130, 24, 4]])
    p.line(Array.from({ length: 14 }, (_, i) => [x + z * cos(i * 0.17 - 0.35), y + z * 0.8 * sin(i * 0.17 - 0.35)]), (u, v) => (p.get(u, v) === foam ? mist : null), [1, 2.6, 2.6, 1]);

  // The hairs that hang from the swell.
  const edge = smooth(s1, false, 16), hang = p.layer();
  for (let i = 0; i < 40; i++) {
    const [x, y] = edge[Math.round(56 + i * 2.95)], f = i / 39, long = 7 + 17 * sin(Math.PI * Math.min(1, f * 1.25 + 0.1)) ** 2 * (0.7 + hash(i, 5, 0, 3) * 0.5) + (f > 0.8 ? 6 : 0);
    hang.curve([[x, y - 1], [x + 5 + long * 0.16, y + long * 0.34], [x + 7 + long * 0.34, y + long]], [sea[1], pale[4], sea[2], sea[4]][i % 4], [2, 2.4, 1.6, 1]);
  }
  p.put(hang);

  // The hollow, with foam eating into its edges.
  p.blob([[60, 80], [68, 77], [79, 80], [81, 90], [82, 98], [74, 92]], sea[4]);
  const pit = p.layer();
  pit.blob([[110, 118], [122, 121], [132, 117], [140, 111], [150, 111], [154, 100], [159, 96], [158, 91], [148, 90], [149, 80], [140, 77], [129, 77], [125, 70], [131, 65], [143, 65], [147, 71], [155, 72], [160, 79], [168, 80], [173, 86], [170, 92], [177, 100], [184, 106], [192, 109], [206, 108], [218, 106], [225, 113], [234, 108], [242, 114], [252, 130], [130, 130]], deep);
  for (let i = 0; i < 12; i++) { const x = 156 + i * 7, y = 104 + (i % 3) * 5; pit.line([[x, y], [x + 7, y + 9], [x + 16, y + 18]], i % 4 === 3 ? sea[2] : navy[2], i % 4 === 3 ? 1 : [1, 3, 1]); }
  p.put(pit);
  for (const [c, r, s, o] of [[[[60, 78], [70, 76], [81, 80], [84, 90], [86, 99]], 2.6, 9, 1], [[[112, 114], [124, 116], [134, 112], [142, 107], [149, 106], [149, 98], [155, 93]], 3.4, 5, 1], [[[126, 80], [138, 80], [146, 84], [146, 91], [153, 94]], 3, 6, -1], [[[122, 68], [128, 61], [138, 62], [147, 64], [158, 71], [165, 75], [173, 79], [177, 87], [175, 93], [181, 98], [187, 103], [196, 105], [208, 103], [217, 103], [225, 109], [232, 105], [238, 104]], 3.6, 7, 1]]) lumps(p, c, r, s, o);
  p.each((c, x, y) => (pit.has(x, y) && p.get(x, y) !== foam && (p.get(x, y - 1) === foam || p.get(x, y - 2) === foam) ? sea[2] : c));

  // Small curls at the lower right.
  p.blob([[232, 130], [234, 112], [238, 103], [250, 104], [270, 102], [270, 130]], foam);
  for (let i = 0; i < 10; i++) { const x = 234 + i * 3.4; p.curve([[x, 101], [x + 1, 110], [x + 5, 118], [x + 13, 126]], [sea[1], sea[3], deep][i % 3], [1, 2.4, 2, 1]); }

  lumps(p, [[233, 106], [240, 103], [250, 102], [268, 101]], 2.8, 11, 1);

  // The wave in front, all combed water.
  const f0 = [[-4, 56], [12, 56.5], [26, 59], [40, 64], [54, 73], [68, 84], [82, 97], [96, 108], [110, 117], [128, 127]], f1 = [[-6, 114], [-3, 115.5], [0, 117], [3, 119], [6, 121], [9, 123], [12, 125], [15, 127], [18, 129], [21, 131]], front = sheet(f0, f1);
  p.poly([...smooth(f0), [-4, 130]], foam);
  front.fill(p, [[0.05, foam], [0.17, pale[4]], [0.27, sea[4]], [0.37, sea[3]], [0.46, sea[2]], [0.54, sea[3]], [0.62, pale[4]], [0.68, foam], [0.76, sea[4]], [0.84, foam], [0.92, pale[4]], [1, foam]]);
  for (let i = 0; i < 24; i++) { const t = 0.04 + i * 0.036, a = hash(i, 6, 0, 3) * 0.2, dark = t > 0.26 && t < 0.56; front.stroke(p, t, a, 0.72 + hash(i, 7, 0, 3) * 0.28, dark ? [deep, sea[1], pale[4]][i % 3] : [sea[1], foam, sea[2]][i % 3], [1, 2, 1.6, 1]); }
  front.stroke(p, 0, 0, 1, line);
  marks(p);
  return p;
};
