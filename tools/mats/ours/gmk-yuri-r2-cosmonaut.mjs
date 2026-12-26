// Our own: the last minute of the trip, on foot, across somebody's potatoes.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A scorched capsule and its parachute in a ploughed field, with a grandmother, a girl and a calf to meet it.';

const ink = '#1f202b', slate = ['#262733', '#373845', '#474c5b', '#596576', '#73869a', '#93a8bb', '#b7c5cf', '#d9dfe0'], plum = ['#3f2630', '#5c3640', '#7a4a52', '#97636a', '#b98a8a', '#d8b5ae'], suit = ['#8c3f34', '#b85a40', '#d6784f', '#eb9c6c'], cream = '#efe9dd', skin = '#e3b394', shade = '#c08a72', straw = '#d8bd86';

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[5], slate[5], slate[6], slate[6], slate[7], '#e6e2d8'], (x, y) => y / 54, { soft: 0.6 }));
  // Low spring cloud in long shelves.
  for (const [x, y, n, k] of [[30, 9, 84, 1], [64, 14, 60, 1], [150, 7, 96, 1], [196, 13, 80, 1], [6, 27, 60, 0], [110, 24, 76, 0], [214, 29, 60, 0], [70, 36, 50, 0]]) { p.oval(x + n / 2, y, n / 2, 2.4, k ? slate[6] : slate[7]).oval(x + n * 0.42, y - 2, n * 0.28, 2.4, k ? slate[6] : slate[7]).rect(x + 6, y + 2, n - 10, 1, k ? slate[4] : slate[5]); }
  for (const [x, y] of [[94, 19], [101, 16], [109, 21]]) p.dots([[x - 2, y - 1], [x - 1, y], [x, y], [x + 1, y - 1], [x + 2, y - 2], [x - 3, y - 2]], slate[2]);

  // The river, the far bank and a village on it.
  hills(p, 47, 4, 60, slate[5], 3);
  p.rect(0, 50, w, 5, slate[6]).rect(0, 52, w, 1, slate[7]);
  hills(p, 52, 2, 50, slate[4], 11, 0, 150);
  for (const [x, n] of [[70, 8], [82, 10], [97, 8], [118, 9], [130, 7]]) { p.rect(x, 48, n, 4, slate[3]).poly([[x - 1, 48], [x + n * 0.5, 43], [x + n + 1, 48]], slate[2]).rect(x + 2, 49, 2, 2, straw); }
  for (const [x, y] of [[62, 51], [92, 51], [111, 51], [142, 52], [147, 52]]) p.rect(x, y - 11, 1, 11, slate[3]).oval(x, y - 9, 2, 5, slate[4]);

  // The field: furrows that all run to one point.
  p.rect(0, 55, w, h, bands([plum[3], plum[2], plum[2], plum[1]], (x, y) => (y - 55) / 58, { soft: 0.6 })).rect(0, 54, w, 1, slate[2]);
  for (let i = -30; i < 32; i++) for (let y = i % 2 ? 66 : 57; y < h; y++) { const d = (y - 47) / 8, x = 128 + i * 4.6 * d, n = Math.max(1, d * 1.3); p.rect(x, y, n, 1, y < 63 ? plum[2] : plum[1]); if (d > 2.4) p.rect(x + n, y, d * 0.4, 1, y % 5 ? plum[3] : plum[2]); }
  for (let i = 0; i < 60; i++) { const y = 64 + hash(i, 1, 1, 1) * 50, x = hash(i, 2, 1, 1) * w, n = 1 + (y - 60) / 24; p.rect(x, y, n + 1, 1, plum[0]).rect(x, y - 1, n, 1, plum[4]); }

  // The parachute, lying where the wind dropped it, stripe by stripe.
  const top = smooth([[116, 92], [126, 80], [140, 73], [152, 76], [166, 68], [180, 72], [192, 84]]), foot = smooth([[112, 98], [128, 99], [142, 104], [156, 99], [170, 103], [184, 98], [196, 94]]);
  p.poly([...top, ...foot.slice().reverse()].map(([x, y]) => [x + 1, y + 4]), plum[0]);
  part(p, (l) => { const n = top.length - 1, k = 10; for (let i = 0; i < k; i++) { const a = Math.round((i / k) * n), b = Math.round(((i + 1) / k) * n), strip = [...top.slice(a, b + 1), ...foot.slice(a, b + 1).reverse()]; l.poly(strip, i % 2 ? suit[2] : cream); l.line([foot[b], top[b]], i % 2 ? suit[0] : slate[5]); } l.each((c, x, y) => { const i = foot.findIndex((q) => q[0] >= x), low = foot[Math.max(0, i)][1]; return y > low - 7 + 3 * Math.sin(x / 4) ? (c === cream ? slate[6] : c === suit[2] ? suit[1] : c) : c; }); }, ink);
  for (const [x, y, d] of [[134, 80, 13], [147, 79, 14], [162, 74, 15], [177, 76, 13]]) p.curve([[x, y], [x + 3, y + d * 0.5], [x + 1, y + d]], slate[4]);

  // The capsule, as it came: burnt black on the side that went first.
  const cx = 222, cy = 70, r = 28;
  p.oval(cx - 2, 99, 40, 7, plum[0]);
  for (const [x, y] of [[178, 70], [186, 78], [191, 86], [193, 92]]) p.line([[x, y], [205, 52 + (y - 70) * 0.3]], slate[7]);
  part(p, (l) => l.oval(cx, cy, r, r, slate[2]), ink);
  p.each((c, x, y) => { const u = (x - cx) / r, v = (y - cy) / r, d = Math.hypot(u, v); if (d > 0.99 || c !== slate[2]) return c; const lit = Math.hypot(u + 0.42, v + 0.45), burn = v + 0.18 * Math.sin(u * 9) + 0.1 * Math.sin(u * 23) - u * 0.25; return burn > 0.42 ? (lit > 1.1 ? ink : slate[0]) : burn > 0.16 ? (lit > 1.05 ? slate[0] : plum[1]) : lit < 0.34 ? slate[5] : lit < 0.68 ? slate[4] : lit < 1.02 ? slate[3] : slate[2]; });
  for (const [a, b] of [[-0.62, 0.9], [0.55, 0.95]]) p.curve([[cx + a * r * 0.4, cy - r * 0.92], [cx + a * r, cy - r * 0.2], [cx + a * r * b, cy + r * 0.5]], slate[1]);
  for (let i = 0; i < 9; i++) { const x = cx - 21 + i * 5.2, y = cy + 8 + 4 * Math.sin(i * 1.7), n = 6 + 9 * hash(i, 3, 3, 3); if (Math.hypot(x - cx, y + n - cy) < r - 2) p.line([[x, y], [x + (x - cx) * -0.05, y + n]], i % 2 ? plum[2] : ink); }
  part(p, (l) => l.oval(216, 62, 11, 11, slate[5]).oval(217, 62.5, 9, 9, ink), ink);
  p.oval(219, 65, 6, 5, plum[1]).rect(213, 66, 11, 2, straw).rect(214, 68, 9, 3, plum[3]).rect(222, 58, 2, 2, '#e8a03b').rect(218, 58, 2, 2, slate[5]);
  for (let i = 0; i < 10; i++) p.dot(216 + 10.4 * Math.cos(i * 0.63), 62 + 10.4 * Math.sin(i * 0.63), slate[1]);
  part(p, (l) => l.oval(239, 60, 4, 5, slate[4]).oval(239.5, 60.5, 2.4, 3.4, slate[0]), ink);
  // The earth it threw up.
  part(p, (l) => l.poly([[180, 108], [188, 103], [192, 98], [199, 99], [203, 94], [210, 97], [216, 94], [222, 98], [230, 95], [236, 98], [243, 93], [249, 97], [255, 95], [262, 100], [262, 113], [240, 112], [204, 113], [186, 112]], (x, y) => (y > 107 ? plum[1] : plum[2])), ink);
  for (const [x, y, n] of [[193, 100, 5], [204, 97, 5], [216, 97, 5], [229, 98, 5], [243, 96, 5], [198, 106, 7], [222, 104, 8], [240, 105, 9], [210, 109, 5]]) p.rect(x, y, n, 2, plum[3]).rect(x + 1, y + 2, n, 1, plum[0]);
  for (const [x, y, r] of [[176, 100, 2], [170, 106, 1.4], [184, 111, 1.6]]) part(p, (l) => l.oval(x, y, r + 1, r, plum[3]), ink);

  // The one who has just come from there, helmet up, waving.
  const he = p.layer();
  p.oval(111, 108, 15, 2, plum[0]);
  part(he, (l) => l.line([[95, 86], [92, 97], [91, 105]], suit[1], [8, 7, 6]).line([[101, 86], [104, 97], [106, 104]], suit[2], [8, 7, 6]).rect(87, 103, 8, 5, slate[1]).rect(102, 103, 9, 5, slate[1]).rect(87, 103, 8, 1, slate[3]).rect(102, 103, 9, 1, slate[3]), ink);
  part(he, (l) => l.line([[91, 72], [82, 65], [79, 53]], suit[2], [7, 6, 5]).oval(79, 50, 3, 3.4, cream), ink);
  part(he, (l) => l.blob([[90, 70], [98, 67], [106, 70], [106, 80], [105, 88], [91, 88], [90, 80]], suit[2]).each((c, x) => (x > 102 ? suit[1] : x < 93 ? suit[3] : c)).rect(91, 84, 14, 2, slate[2]).line([[95, 68], [94, 84]], suit[0]).line([[101, 68], [102, 84]], suit[0]).rect(96, 74, 5, 4, slate[5]), ink);
  part(he, (l) => l.line([[105, 72], [111, 80], [108, 88]], suit[1], [7, 6, 5]).oval(107, 90, 3, 2.6, cream), ink);
  part(he, (l) => l.oval(98, 58, 9, 9, cream).each((c, x, y) => (x + y > 163 ? slate[6] : c)).rect(94, 66, 9, 2, slate[5]), ink);
  part(he, (l) => l.oval(97, 59, 5, 5, skin).rect(93, 55, 9, 1, shade), ink);
  he.rect(95, 58, 1, 2, ink).rect(99, 58, 1, 2, ink).line([[95, 62], [97, 63], [99, 62]], plum[2]);
  p.put(he, 13, 0);

  // A grandmother with a hoe, not yet sure about this.
  p.oval(46, 110, 34, 3, plum[0]);
  part(p, (l) => l.line([[62, 58], [58, 109]], straw, 2).poly([[56, 107], [66, 109], [65, 112], [56, 111]], slate[4]), ink);
  part(p, (l) => l.poly([[37, 80], [52, 80], [58, 107], [32, 107]], plum[1]).poly([[41, 82], [50, 82], [53, 103], [39, 103]], slate[6]).rect(39, 100, 15, 1, plum[3]).rect(38, 107, 6, 3, slate[0]).rect(47, 107, 6, 3, slate[0]).line([[55, 90], [57, 104]], plum[0]).line([[36, 88], [34, 104]], plum[2]), ink);
  part(p, (l) => l.blob([[35, 82], [35, 71], [40, 65], [49, 65], [54, 71], [54, 82]], slate[3]).each((c, x) => (x > 50 ? slate[2] : x < 38 ? slate[4] : c)).line([[38, 72], [44, 80]], slate[5]).line([[51, 72], [45, 80]], slate[5]), ink);
  part(p, (l) => l.line([[52, 72], [57, 79], [60, 76]], slate[3], 5).oval(60, 75, 2, 2, skin), ink);
  part(p, (l) => l.blob([[37, 60], [39, 52], [45, 49], [51, 52], [53, 59], [50, 66], [41, 66]], cream).poly([[43, 65], [49, 65], [51, 71], [46, 68], [42, 71]], cream), ink);
  part(p, (l) => l.oval(47, 59, 4, 5, skin), shade);
  p.dots([[41, 54], [44, 52], [40, 58], [39, 62], [48, 52], [42, 63]], suit[1]).rect(46, 58, 1, 2, ink).rect(50, 58, 1, 2, ink).rect(47, 62, 3, 1, plum[2]);

  // The girl, who waves back, and her calf.
  part(p, (l) => l.rect(72, 98, 3, 9, slate[6]).rect(77, 98, 3, 9, slate[6]).rect(71, 106, 5, 3, slate[0]).rect(77, 106, 5, 3, slate[0]).poly([[71, 80], [80, 80], [84, 99], [68, 99]], plum[3]).each((c, x) => (c === plum[3] && x > 79 ? plum[2] : c)).line([[80, 82], [85, 75], [87, 68]], plum[3], 4).oval(87, 66, 1.6, 2, skin).line([[71, 82], [66, 88], [66, 91]], plum[3], 4), ink);
  part(p, (l) => l.oval(75, 73, 6, 6, '#6b4a3a').rect(68, 75, 2, 9, '#6b4a3a').rect(68, 82, 2, 2, suit[2]), ink);
  p.oval(77, 74, 3.4, 4, skin).rect(76, 73, 1, 2, ink).rect(79, 73, 1, 2, ink).rect(77, 76, 2, 1, plum[2]).rect(73, 69, 5, 1, '#8a6450');
  part(p, (l) => l.rect(6, 98, 4, 12, cream).rect(12, 98, 3, 11, slate[6]).rect(22, 98, 4, 12, cream).rect(28, 97, 3, 11, slate[6]).blob([[3, 91], [6, 85], [16, 84], [28, 84], [33, 89], [32, 98], [24, 101], [10, 101], [4, 98]], cream).each((c, x, y) => (c === cream && y > 97 && y < 101 ? slate[6] : c)).oval(11, 89, 5, 4, plum[2]).oval(24, 95, 4, 3, plum[2]).oval(20, 85, 3, 2, plum[2]).line([[4, 88], [1, 93], [2, 101]], cream).rect(1, 100, 2, 4, plum[2]), ink);
  part(p, (l) => l.blob([[24, 80], [28, 74], [34, 75], [38, 82], [37, 87], [31, 88], [26, 86]], cream).oval(26, 77, 3, 3.4, plum[2]).poly([[25, 76], [18, 74], [20, 79], [25, 80]], plum[3]).rect(33, 84, 6, 4, plum[4]).rect(25, 86, 6, 2, suit[1]), ink);
  p.rect(31, 78, 1, 2, ink).dot(37, 85, plum[0]).curve([[30, 87], [48, 97], [66, 91]], straw);
  return p;
};
