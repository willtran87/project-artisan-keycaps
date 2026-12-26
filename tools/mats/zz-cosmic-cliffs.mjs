// After the Webb telescope's Cosmic Cliffs in the Carina Nebula.
import { Pic, bands, hash, mix, shades, smooth } from './kit.mjs';

const night = '#120f22', blue = shades('#2f6fc0'), amber = shades('#dc9448'), rust = shades('#b2512f'), plum = shades('#5e2d3a'), smoke = shades('#8d8296');
const { floor, max, min, sin } = Math;

/** How high a line through the points is at every x. */
const heights = (points, w) => { const s = smooth(points), out = []; for (let x = 0; x < w; x++) { const i = max(1, s.findIndex((q) => q[0] >= x)), [a, b] = [s[i - 1], s[i]]; out.push(a[1] + ((x - a[0]) / (b[0] - a[0] || 1)) * (b[1] - a[1])); } return out; };

/** A star with the telescope's six long spikes and two short ones. */
function star(p, x, y, long, core, spike) {
  for (let i = long; i > 0; i--) { const c = i > long * 0.55 ? spike[0] : spike[1]; p.dots([[x, y - i], [x, y + i]], c); const u = Math.round(i * 0.8), v = Math.round(i * 0.46); p.dots([[x - u, y - v], [x + u, y - v], [x - u, y + v], [x + u, y + v]], c); if (i < long * 0.45) p.dots([[x - i, y], [x + i, y]], c); }
  p.rect(x - 1, y - 1, 3, 3, spike[2]); if (long > 6) p.dots([[x - 2, y], [x + 2, y], [x, y - 2], [x, y + 2]], spike[2]);
  p.dot(x, y, core).dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], core);
}

/** Colours from a list, by how far a dot is under the top of its bank. */
const bandsBelow = (c, rise, deep) => { const paint = bands(c.slice(1), (x, y) => (y - rise[x]) / deep, { soft: 0.4 }); return (_, x, y) => paint(x, y); };

export default (w, h) => {
  const top = heights([[-2, 22], [6, 21], [12, 22], [17, 29], [28, 32], [38, 34], [46, 42], [52, 51], [60, 54], [72, 52], [84, 48], [94, 44], [102, 41], [110, 43], [121, 50], [130, 48], [140, 48], [149, 53], [160, 51], [168, 46], [178, 46], [186, 40], [196, 38], [206, 37], [214, 32], [222, 25], [234, 21]], w);
  // The sky: nearly black at the left, bright blue at the right and just above the cloud.
  const p = new Pic(w, h, bands([night, mix(night, blue[0], 0.6), blue[0], blue[1], blue[2], blue[3], blue[4]], (x, y) => min(0.62, (x / w) * 0.74) + max(0, 0.34 - max(0, top[x] - y) / 60) + 0.05 * sin(x * 0.09 + y * 0.05), { soft: 0.35 }));
  for (let i = 0; i < 210; i++) { const x = floor(hash(i, 1, 0, 2) * w), y = floor(hash(i, 2, 0, 2) * 54), c = hash(i, 3, 0, 2); p.dot(x, y, c > 0.8 ? '#ffffff' : c > 0.62 ? '#ffd9b0' : blue[5]); if (c > 0.93) p.dots([[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]], blue[5]); }

  // The gas, in banks of round puffs from the far edge to the front. Each bank: its line, how big its
  // puffs are, and its colours from the lit rim to the shade below.
  const banks = [
    [top, 5, [amber[6], amber[5], amber[4], amber[3], rust[4]]],
    [heights([[-2, 32], [14, 38], [30, 43], [46, 52], [58, 60], [76, 58], [100, 51], [122, 57], [146, 59], [164, 57], [182, 50], [204, 46], [220, 38], [234, 31]], w), 7, [amber[5], amber[4], amber[3], rust[4], rust[3]]],
    [heights([[-2, 47], [20, 52], [40, 60], [58, 66], [78, 62], [104, 62], [130, 66], [154, 66], [176, 62], [200, 58], [234, 46]], w), 8, [smoke[5], smoke[4], smoke[2], plum[4], plum[3]]],
    [heights([[-2, 58], [24, 64], [50, 74], [74, 72], [100, 73], [128, 76], [156, 72], [184, 70], [210, 66], [234, 58]], w), 8, [amber[5], amber[3], rust[4], rust[3], rust[2]]],
    [heights([[-2, 72], [24, 78], [52, 85], [80, 82], [108, 85], [136, 85], [166, 80], [196, 80], [234, 74]], w), 10, [amber[4], rust[4], rust[3], rust[2], plum[3]]],
    [heights([[-2, 86], [30, 92], [60, 96], [96, 93], [130, 97], [164, 91], [200, 93], [234, 88]], w), 10, [rust[4], rust[3], rust[2], plum[3], plum[2]]],
    [heights([[-2, 100], [36, 104], [80, 107], [120, 104], [160, 106], [200, 103], [234, 104]], w), 11, [rust[3], plum[4], plum[3], plum[2], plum[1]]],
  ];
  banks.forEach(([line, size, c], n) => {
    const all = p.layer(), puffs = [];
    for (let i = 0, x = -4; x < w + size; i++) { const r = size * (0.55 + 0.85 * hash(i, n, 1, 6)); puffs.push([x, line[max(0, min(w - 1, floor(x)))] + r * 0.9, r]); x += r * (1.1 + 0.5 * hash(i, n, 3, 6)); }
    all.all((x, y) => (y > line[x] + size * 0.7 ? c[1] : null));
    for (const [x, y, r] of puffs) all.oval(x, y, r, r * 0.9, c[1]);
    const rise = Array.from({ length: w }, (_, x) => { let y = 0; while (y < h && !all.has(x, y)) y++; return y; });
    all.each(bandsBelow(c, rise, size * 3.2));
    // Curls: the lit upper left of a puff inside the bank, with its shade under it.
    puffs.forEach(([x, y, r], i) => { if (i % 2 || r < size * 0.7) return; const at = (a, k, dy) => [x + r * 0.7 + Math.cos(a) * k, y + r * dy + sin(a) * k * 0.9], arc = (k, dy) => [3.5, 4.1, 4.7, 5.3, 5.8].map((a) => at(a, k, dy)); all.curve(arc(r * 0.8, 1.05), c[2], 2); all.curve(arc(r * 0.86, 0.95), c[1]); });
    all.each((_, x, y) => (y <= rise[x] || (x && !all.has(x - 1, y)) ? c[0] : null));
    p.put(all);
  });
  // The little tower on the left.
  p.blob([[40, 40], [43, 31], [46, 29], [49, 31], [49, 38], [52, 50], [44, 50]], amber[3]); p.curve([[42, 36], [43, 31], [46, 29], [49, 31]], amber[6]); p.curve([[47, 33], [47, 38], [49, 44]], rust[2], 2);
  for (const [x, y, l, k] of [[84, 9, 9, 0], [94, 21, 12, 1], [200, 26, 13, 1], [174, 36, 8, 0], [150, 5, 4, 0], [103, 45, 9, 2], [34, 15, 4, 1], [22, 48, 6, 1], [67, 68, 7, 2], [60, 78, 5, 1], [4, 90, 7, 1], [48, 103, 10, 0], [23, 100, 5, 2], [172, 95, 6, 1], [191, 89, 6, 1], [152, 104, 4, 1], [222, 79, 4, 2], [122, 88, 4, 0], [212, 60, 4, 1], [140, 62, 4, 2]]) star(p, x, y, l, '#ffffff', [[blue[4], blue[5], '#cfe4ff'], [amber[4], amber[5], '#ffe6c2'], ['#8a62c8', '#b48ae8', '#ecd8ff']][k]);
  return p;
};
