// Our own: the river at first light, after the poem. She was as light as a startled swan, it says.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A white swan taking off from a misty river, and a small traveller with a horse who can only watch.';

const t = ['#0d333b', '#174c56', '#2f7480', '#4f969c', '#74b8b8', '#9bcfcc', '#c2e0dc', '#dff0ec', '#f7fbf8'], blue = '#3f8fb0', gold = '#e3c078', rose = '#d98a8a', ink = t[0];

/** Mist the way the old painters did it: level bands with round ends. */
function mist(p, list, c, under) { for (const [x, y, b, n] of list) { p.rect(x, y - n, b, n * 2 + 1, c).oval(x, y, n, n, c).oval(x + b, y, n, n, c); if (under) p.rect(x, y + n, b, 1, under); } }

/** A tall painted cliff: blue on top, green lower down, and gone in the mist at its foot. */
function cliff(p, points, seed, top, low, edge) {
  const l = p.layer().poly(points, low), y0 = Math.min(...points.map((q) => q[1]));
  l.each((c, x, y) => { let up = 0; while (up < 40 && l.has(x, y - up)) up++; return up < 7 + 5 * hash(Math.floor(x / 5), seed, 1, 1) ? top : c; });
  // Folds in the rock, steep ones.
  for (let i = 0; i < 9; i++) { const xs = points.map((q) => q[0]), a = Math.min(...xs) + (i + 0.5) * (Math.max(...xs) - Math.min(...xs)) / 9; for (let y = y0; y < 80; y++) { const x = Math.round(a + (y - y0) * 0.12 * (i % 2 ? 1 : -1) + Math.sin(y / 5 + i)); if (l.has(x, y - 3) && y < y0 + 60) l.dot(x, y, edge); } }
  l.outline(edge); p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([t[4], t[5], t[6], t[7], t[8]], (x, y) => y / 62, { soft: 0.6 }));
  p.oval(208, 27, 13, 13, t[7]).oval(208, 27, 10, 10, t[8]);
  // Far peaks, only shapes.
  for (const [x, y, b, c] of [[84, 38, 17, t[6]], [102, 20, 15, t[6]], [150, 36, 20, t[6]], [236, 22, 17, t[6]], [118, 34, 14, t[5]], [93, 46, 13, t[5]], [221, 36, 13, t[5]], [254, 32, 15, t[5]]]) p.blob([[x - b, 76], [x - b * 0.72, y + 26], [x - b * 0.4, y + 8], [x - b * 0.1, y], [x + b * 0.2, y + 2], [x + b * 0.45, y + 13], [x + b * 0.62, y + 27], [x + b, 76]], c);
  mist(p, [[86, 60, 70, 3], [170, 63, 100, 4], [120, 52, 30, 2], [214, 54, 40, 2]], t[8]);

  // The river.
  p.rect(0, 66, w, h, bands([t[7], t[6], t[5], t[4], t[4], t[3], t[2]], (x, y) => (y - 66) / 50, { soft: 0.6 }));
  // Its waves: rows of arcs, and curling crests nearer to us.
  for (let j = 0; j < 5; j++) { const y = 80 + j * 7, k = 11 + j * 3; for (let x = 66 + ((j * 7) % k) - k; x < w; x += k) if (hash(x, j, 3, 3) > 0.3) p.curve([[x, y], [x + k * 0.25, y - 2 - j * 0.3], [x + k * 0.5, y - 3 - j * 0.3], [x + k * 0.75, y - 2 - j * 0.3], [x + k, y]], j < 2 ? t[8] : j % 2 ? t[6] : t[7]).curve([[x + k * 0.25, y + 1], [x + k * 0.5, y - 1], [x + k * 0.75, y + 1]], j < 2 ? t[4] : t[5]); }

  // The cliffs on his side, with a pine and a waterfall.
  cliff(p, [[-6, 96], [-6, 14], [2, 6], [12, 4], [20, 12], [25, 30], [33, 36], [38, 56], [44, 96]], 1, blue, t[3], t[1]);
  cliff(p, [[26, 96], [30, 52], [37, 38], [46, 34], [54, 42], [59, 58], [68, 70], [74, 96]], 5, blue, t[3], t[1]);
  part(p, (l) => l.poly([[22, 40], [27, 40], [30, 90], [22, 90]], t[7]).line([[24, 41], [25, 90]], t[5]).line([[27, 48], [28, 90]], t[8]), t[1]);
  part(p, (l) => l.blob([[17, 43], [20, 38], [26, 37], [31, 40], [30, 44], [26, 42], [22, 43]], t[2]).line([[20, 39], [27, 38]], blue), t[1]);
  part(p, (l) => l.curve([[44, 36], [48, 28], [57, 24], [66, 26]], t[1], [3, 2, 1]), null);
  for (const [x, y, r] of [[50, 24, 7], [61, 21, 7], [70, 26, 6], [43, 30, 5]]) part(p, (l) => l.oval(x, y, r, 2.6, t[2]).rect(x - r + 1, y - 2, r * 2 - 2, 2, t[3]), ink);
  mist(p, [[-6, 74, 66, 4], [30, 66, 30, 2]], t[8], t[6]);
  // The tower on the other side, very small.
  p.rect(243, 33, 5, 12, t[3]).poly([[240, 36], [245.5, 32], [251, 36]], t[2]).poly([[240, 41], [245.5, 37], [251, 41]], t[2]).poly([[241, 32], [245.5, 27], [250, 32]], t[2]).rect(245, 24, 1, 4, t[2]);

  // The bank, the traveller, his horse, and the lamp he forgot to put out.
  part(p, (l) => l.blob([[-20, 92], [10, 87], [40, 88], [64, 92], [78, 99], [72, 106], [82, 112], [74, 124], [-20, 124]], bands([t[4], t[3], t[2]], (x, y) => (y - 86) / 28, { soft: 0.5 })), ink);
  for (const [x, y] of [[8, 104], [22, 110], [34, 98], [56, 109], [66, 102], [44, 106]]) p.line([[x, y], [x + 1, y - 3]], t[1]).line([[x + 2, y], [x + 3, y - 4]], t[1]).line([[x + 4, y], [x + 6, y - 2]], t[1]);
  part(p, (l) => {
    for (const [x, k] of [[12, 0], [17, 1], [28, 1], [33, 0]]) l.line([[x, 84], [x + (k ? 1 : -1), 90], [x, 97]], k ? t[6] : t[8], 2);
    l.blob([[9, 80], [11, 75], [18, 75], [26, 76], [34, 73], [37, 78], [34, 86], [24, 85], [12, 87]], t[8]).poly([[28, 78], [32, 69], [37, 60], [42, 64], [40, 72], [37, 81]], t[8]);
    l.poly([[36, 60], [40, 58], [44, 61], [50, 68], [50, 71], [47, 72], [43, 69], [38, 68]], t[8]).poly([[37, 60], [37, 55], [40, 59]], t[8]).each((c, x, y) => (c === t[8] && (y > 83 && x > 14 && x < 34 || (x > 46 && y > 69)) ? t[6] : c));
    l.line([[35, 57], [31, 66], [28, 75]], t[1], 3).curve([[9, 77], [5, 81], [5, 92]], t[1], 3).rect(16, 73, 9, 6, rose).rect(16, 73, 9, 1, gold);
  }, ink);
  p.dot(43, 63, ink).dot(49, 69, ink).line([[45, 69], [47, 65]], rose).curve([[47, 71], [51, 76], [56, 80]], rose);
  part(p, (l) => l.poly([[53, 97], [55, 80], [59, 75], [64, 80], [67, 97]], t[2]).poly([[61, 77], [64, 80], [67, 97], [61, 97]], t[1]).poly([[55, 80], [59, 77], [61, 88], [57, 89]], t[4]).rect(57, 85, 8, 2, gold).oval(60, 71, 3, 4, '#f1d8c0').rect(57, 67, 6, 3, ink).rect(59, 64, 3, 3, ink).line([[64, 80], [71, 78]], t[2], 3).rect(71, 77, 2, 2, '#f1d8c0'), ink);
  p.dot(62, 71, ink);

  // Where she went: rings on the water, one after the other, and the light on them.
  for (const [x, y, r] of [[90, 96, 7], [103, 91, 6], [115, 87, 6], [126, 83, 5], [136, 80, 5]]) { p.oval(x, y, r, 2, t[7]).ring(x, y, r + 3, 3, t[8]).oval(x, y, r - 3, 1, t[8]); }
  for (const [x, y] of [[131, 74], [137, 71], [128, 78], [142, 75], [121, 80], [146, 78], [134, 66]]) p.rect(x, y, 1, 2, t[8]);

  // The swan: far wing, neck, body, near wing.
  part(p, (l) => l.blob([[172, 62], [171, 44], [180, 26], [194, 12], [210, 5], [212, 8], [207, 14], [209, 17], [202, 23], [203, 27], [196, 32], [197, 37], [190, 42], [187, 60]], t[6]).each((c, x, y) => (x + y > 236 - (y - 20) * 0.1 && y < 42 && (x - y * 0.4) % 6 < 2 ? t[5] : c)), t[1]);
  part(p, (l) => l.line([[180, 64], [193, 65], [204, 60], [214, 52], [225, 48]], t[8], [12, 9, 6, 5, 5]).oval(227, 48, 4, 3.4, t[8]), t[1]);
  p.line([[186, 69], [196, 68], [206, 63], [216, 55]], t[6], 2);
  part(p, (l) => l.poly([[231, 46], [239, 49], [238, 51], [231, 50]], gold), t[1]); p.rect(230, 46, 2, 4, ink).dot(228, 47, ink);
  part(p, (l) => l.poly([[140, 62], [131, 66], [135, 69], [130, 73], [148, 73]], t[7]).blob([[142, 66], [152, 60], [170, 57], [184, 59], [191, 65], [184, 73], [166, 77], [150, 75]], t[8]).each((c, x, y) => (y > 71 + Math.abs(x - 166) * 0.02 ? t[5] : y > 67 && x < 182 ? t[6] : c)), t[1]);
  part(p, (l) => l.line([[156, 76], [146, 81]], t[2], 2).line([[162, 77], [153, 83]], t[2], 2), t[1]);
  const wing = part(p, (l) => l.poly([[180, 66], [184, 52], [177, 36], [163, 22], [145, 12], [124, 6], [112, 6], [117, 11], [111, 13], [119, 18], [113, 21], [123, 26], [118, 30], [129, 34], [125, 38], [136, 42], [133, 47], [144, 51], [144, 57], [156, 63], [168, 69]], t[8]), t[1]);
  p.each((c, x, y) => { if (!wing.has(x, y) || c !== t[8]) return c; const d = (x - 178) * 0.55 - (y - 36) * 0.83, far = Math.hypot(x - 180, y - 60); return far > 22 && d < -26 + far * 0.02 ? t[8] : c; });
  for (const [a, b] of [[[166, 34], [117, 11]], [[166, 39], [119, 18]], [[166, 44], [123, 26]], [[167, 49], [129, 34]], [[168, 54], [136, 42]], [[170, 59], [146, 52]]]) p.line([[a[0] - 6, a[1] - 1], b], t[5]);
  p.curve([[180, 62], [178, 46], [166, 32], [148, 20], [128, 11]], t[6], 2).curve([[176, 66], [168, 54], [152, 40], [140, 30]], t[6]);

  // What she takes with her: a pendant on a ribbon. He had only just given it.
  p.curve([[238, 51], [236, 57], [240, 62], [238, 67]], rose, 2).curve([[238, 51], [231, 58], [226, 66], [218, 70], [212, 78]], rose, 2);
  part(p, (l) => l.oval(238, 70, 3, 3, t[4]).oval(238, 70, 1, 1, t[8]).rect(237, 74, 1, 5, gold).rect(239, 74, 1, 5, gold), ink);

  // Reeds and lotus leaves nearest to us.
  for (const [x, y, r] of [[214, 107, 12], [238, 110, 13], [196, 112, 9], [256, 102, 8]]) part(p, (l) => l.oval(x, y, r, 3.4, t[2]).rect(x - r + 3, y - 2, r, 1, t[4]).poly([[x, y], [x + r + 1, y - 2], [x + r + 1, y + 2]], t[1]), ink);
  for (const [x, y] of [[225, 100], [247, 98]]) { p.line([[x, y], [x + 1, 108]], t[1], 2); part(p, (l) => l.poly([[x - 7, y - 5], [x - 2, y - 3], [x, y - 10], [x + 2, y - 3], [x + 7, y - 5], [x + 3, y + 1], [x - 3, y + 1]], '#f3d9d6').poly([[x - 3, y - 6], [x, y - 11], [x + 3, y - 6], [x, y + 1]], rose), ink); }
  return p;
};
