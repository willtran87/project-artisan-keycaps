// Our own: a swallowtail among spider lilies in front of a dark red moon, gold with pollen.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black swallowtail shakes gold pollen from its wings over red spider lilies, before a dark red moon.';

const K = ['#070505', '#120a0a', '#200c0c', '#3a0b0a', '#54100e'], R = ['#4a0c0b', '#6e1210', '#a11f19', '#d33a28', '#f4775a'], G = ['#6b4a1a', '#96702a', '#c59a3a', '#f0cf78', '#fff0c0'], stem = ['#1d1f10', '#3a3f1c', '#5d6230'];
const { cos, sin, PI, round } = Math;

/** A spider lily from the side: six florets, whose petals roll back, and long threads that bend up with pollen at the end. */
function lily(p, cx, cy, r, foot, lean, tone = R, gold = G, edge = K[0]) {
  part(p, (l) => l.curve([[cx, cy], [cx + lean * 0.3, cy + (foot - cy) * 0.5], [cx + lean, foot]], stem[1], [r / 7, r / 6]), edge);
  p.curve([[cx - 1, cy + 3], [cx - 1 + lean * 0.3, cy + (foot - cy) * 0.5], [cx - 1 + lean, foot]], stem[2]);
  // Threads behind everything, from low on one side over the top to the other.
  const thread = (a, k, c) => { const s = cos(a) < 0 ? -1 : 1, x = cx + cos(a) * r * k, y = cy + sin(a) * r * k; p.curve([[cx, cy - 1], [cx + cos(a) * r * 0.55, cy + sin(a) * r * 0.42 + r * 0.1], [x, y], [x + s * r * 0.05, y - r * 0.2]], c); p.rect(round(x + s * r * 0.05) - 1, round(y - r * 0.2) - 1, r > 20 ? 3 : 2, r > 20 ? 2 : 1, gold[2]).dot(x + s * r * 0.05 - 1, y - r * 0.2 - 1, gold[3]); };
  const n = r > 20 ? 13 : 9;
  for (let i = 0; i < n; i++) thread(PI * (0.98 + (1.04 * i) / (n - 1)), 1.12 + 0.13 * sin(i * 2.3), i % 2 ? tone[2] : tone[3]);
  // Petals, the far ones darker, each rolled back on itself.
  const petal = (a, k, c, lit) => { const s = cos(a) < 0 ? -1 : 1, P = (u, v) => [cx + cos(a) * r * u * k - sin(a) * s * r * v * k, cy + sin(a) * r * u * k + cos(a) * s * r * v * k]; const path = smooth([P(0, 0), P(0.4, -0.08), P(0.74, 0), P(0.84, 0.22), P(0.66, 0.34), P(0.54, 0.24)]); part(p, (l) => l.line(path, c, [r / 9, r / 5, r / 5.5, r / 8, 1]), edge); p.line(path.slice(4, 24), lit); };
  for (const a of [1.08, 1.27, 1.5, 1.73, 1.92]) petal(PI * a, 0.86, tone[1], tone[2]);
  for (const a of [0.95, 1.17, 1.38, 1.62, 1.83, 2.05]) petal(PI * a, 0.95, tone[2], tone[3]);
  for (const a of [0.8, 2.2]) petal(PI * a, 0.7, tone[2], tone[3]);
  part(p, (l) => l.oval(cx, cy, r / 9, r / 8, tone[3]), edge);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([K[0], K[0], K[1], K[1], K[2]], (x, y) => y / 90, { soft: 0.6 }));
  // The moon, just risen, behind bars of cloud.
  p.oval(118, 58, 47, 47, bands([R[1], R[1], K[4], K[4], K[3]], (x, y) => (y - 14) / 72, { soft: 0.6 }));
  p.oval(102, 40, 9, 7, K[4]).oval(134, 36, 6, 4, K[4]).oval(126, 54, 12, 5, K[3]).oval(92, 60, 5, 3, K[3]);
  for (const [x, y, n] of [[58, 30, 44], [128, 24, 52], [40, 50, 50], [136, 46, 48], [70, 66, 40]]) p.rect(x, y, n, 2, K[1]).rect(x + 6, y - 1, n - 16, 1, K[1]).rect(x + 10, y + 2, n - 14, 1, K[1]);
  for (const [x, y] of [[8, 10], [30, 22], [16, 38], [60, 8], [82, 5], [176, 6], [196, 20], [230, 8], [250, 26], [246, 4], [206, 6]]) p.dot(x, y, G[0]);

  // Terraced rice fields: black banks with a gold line of light on the water between them.
  for (const [y0, k, c, line] of [[72, 1, K[2], R[1]], [80, 2, K[1], G[0]], [88, 3, K[2], R[1]], [96, 4, K[1], G[1]], [105, 5, K[0], G[0]]]) for (let x = 0; x < w; x++) { const y = round(y0 + 3 * sin(x / (17 + k * 5) + k * 2) + 2 * sin(x / 9 + k)); for (let j = y; j < h; j++) p.dot(x, j, c); if (hash(x >> 3, k, 5, 1) > 0.25) p.dot(x, y, line); if (k > 1 && hash(x >> 2, k, 6, 1) > 0.6) p.dot(x, y + 2, line === R[1] ? R[0] : K[3]); }

  // Far lilies along the banks, only specks and threads.
  for (const [x, y] of [[62, 80], [71, 84], [80, 79], [122, 84], [131, 88], [140, 83], [178, 82], [186, 86], [108, 92], [150, 92]]) { p.line([[x, y], [x, y + 7]], stem[1]).stamp(x - 3, y - 4, `\nr.r.r.r\n.roror.\n..ror..\n...r...`, { r: R[2], o: R[3] }); }

  // The lilies near by, at different heights, none with a leaf.
  lily(p, 92, 92, 14, 116, 2, [K[3], R[0], R[1], R[2], R[3]], [G[0], G[0], G[1], G[2], G[3]]);
  lily(p, 196, 90, 13, 116, -2, [K[3], R[0], R[1], R[2], R[3]], [G[0], G[0], G[1], G[2], G[3]]);
  lily(p, 62, 74, 21, 118, -4);
  lily(p, 244, 76, 21, 118, 3);
  lily(p, 24, 48, 27, 118, 5);
  lily(p, 212, 46, 26, 118, -5);

  // The swallowtail: far wings, near wings, body.
  const wing = (points, c, edge) => part(p, (l) => l.blob(points, c), edge);
  const veins = (from, list, c) => { for (const to of list) p.line([from, to], c); };
  for (const s of [-1, 1]) {
    const X = (x) => 138 + s * x, m = (list) => list.map(([x, y]) => [X(x), y]);
    wing(m([[3, 44], [14, 42], [27, 47], [30, 55], [25, 61], [26, 68], [22, 74], [19, 66], [12, 62], [5, 54]]), K[2], G[2]);
    veins([X(4), 45], m([[25, 50], [25, 58], [17, 62], [10, 58]]), G[0]);
    for (const [x, y] of [[26, 52], [24, 58], [18, 62], [12, 58]]) p.oval(X(x), y, 1.6, 1.2, R[3]);
    wing(m([[2, 42], [6, 30], [18, 17], [34, 10], [41, 12], [38, 24], [31, 36], [20, 43], [8, 45]]), K[2], G[3]);
    veins([X(4), 41], m([[38, 13], [38, 20], [35, 27], [31, 34], [23, 40], [14, 43]]), G[1]);
    for (const [x, y] of [[33, 15], [33, 21], [29, 27], [25, 33], [18, 38]]) p.oval(X(x), y, 2, 1.4, G[2]).dot(X(x), y - 1, G[3]);
    p.curve(m([[1, 37], [4, 28], [9, 22]]), G[2]).rect(X(9) - 1, 20, 2, 2, G[3]);
  }
  part(p, (l) => l.oval(138, 38, 2, 2.4, K[3]).oval(138, 45, 2.2, 5, G[1]).line([[138, 50], [138, 62]], K[3], [4, 2]).rect(137, 53, 3, 1, G[2]).rect(137, 56, 3, 1, G[2]).rect(137, 59, 2, 1, G[2]), K[0]);

  // Pollen: it falls from the wings in two threads that wind round each other.
  for (let i = 0; i < 84; i++) {
    const t = (i >> 1) / 42, turn = i % 2 ? PI : 0, x = 138 + (16 + 26 * t) * sin(t * 7.4 + turn + 0.9) + 5 * (hash(i, 2, 8, 1) - 0.5), y = 64 + 46 * t + 5 * (hash(i, 1, 8, 1) - 0.5), near = cos(t * 7.4 + turn + 0.9) > 0;
    if (i % 7 === 0) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], G[2]).dot(x, y, G[4]); else p.rect(round(x), round(y), near ? 2 : 1, near && i % 3 ? 2 : 1, near ? G[3] : G[2]);
  }
  return p;
};
