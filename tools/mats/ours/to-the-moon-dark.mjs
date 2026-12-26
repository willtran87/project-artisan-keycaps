// Our own: there is a cable car, and it leaves every half hour.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A red cable car full of passengers on its way from a snowy mountain station up to the moon.';

const ink = '#08080a', night = ['#0c0c0e', '#111111', '#17191c', '#1e2327'], moon = ['#5c5f62', '#83868a', '#a4a6a8', '#c4c4c4', '#dcdcda', '#f2f1ec'], ice = ['#1d2a30', '#2b3f48', '#3f5b67', '#54798a', '#6f97a6', '#a9c4cc', '#dfeaec'], red = shades('#c8322c'), gold = '#f2a62c', warm = '#ffd98a', cream = '#f1ead9', steel = ['#2a2d31', '#44494f', '#6c737a', '#9aa1a7'];

/** Points along a cable that hangs a little. */
const cable = (x0, y0, x1, y1, sag) => Array.from({ length: 41 }, (_, i) => { const t = i / 40; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]; });
/** A traveller, standing, with a case. */
const WAIT = `
.hhh..
hhhhh.
.sss..
.sss..
ccccc.
ccccci
ccccci
ccccc.
cccckk
.d.dkk
.d.dkk`;

const DOG = `
.dd.....d
eddd....d
.ddd...dd
..rrrddd.
..dddddd.
..dddddd.
..d.d.dd.
..d.d.d.d`;

export default (w, h) => {
  const p = new Pic(w, h, bands(night, (x, y) => y / 108, { soft: 0.6 }));
  stars(p, 130, ['#8d9aa0', cream, '#54616a'], 31, (x, y) => y < 88);

  // The moon, close enough to see where one gets off.
  const disc = part(p, (l) => l.oval(34, 42, 47, 47, moon[3]), ink);
  disc.each((c, x, y) => { if (c === ink) return c; const d = Math.hypot(x - 22, y - 28) / 60 + 0.018 * Math.sin(x * 0.5 + y * 0.3); return bands([moon[4], moon[3], moon[3], moon[2], moon[1]], () => d * 0.98, { soft: 0.5 })(x, y); });
  p.put(disc);
  for (const pts of [[[12, 18], [26, 12], [40, 17], [44, 28], [32, 36], [16, 32]], [[36, 48], [52, 44], [62, 54], [56, 68], [42, 66]], [[-4, 50], [10, 48], [16, 58], [8, 70], [-4, 68]]]) p.blob(pts, (x, y) => (disc.get(x, y) === moon[1] ? moon[0] : disc.get(x, y) === moon[4] ? moon[3] : moon[2]));
  for (const [x, y, r] of [[52, 24, 6], [24, 50, 8], [30, 24, 4], [12, 78, 5], [60, 36, 3], [38, 76, 4], [6, 34, 4], [48, 57, 4], [66, 62, 3], [20, 66, 2.5]]) { const d = r > 5 ? 1.4 : 1; p.oval(x + d, y + d, r, r, moon[5]).oval(x, y, r, r, moon[0]).oval(x + d, y + d, r - d, r - d, moon[1]).oval(x + d * 1.6, y + d * 1.6, r - d * 2, r - d * 2, moon[2]); }

  // Peaks above a sea of cloud.
  const ridge = (pts, lit, dark, snow, edge) => { const l = p.layer(); l.poly([...pts, [pts.at(-1)[0], 130], [pts[0][0], 130]], dark); l.each((c, x, y) => { const i = Math.max(0, pts.findIndex((q) => q[0] > x) - 1), a = pts[i], b = pts[i + 1] ?? a, up = b[1] < a[1], top = a[1] + ((b[1] - a[1]) * (x - a[0])) / Math.max(1, b[0] - a[0]), peak = Math.min(...pts.filter((q) => Math.abs(q[0] - x) < 26).map((q) => q[1])); return y - peak < 15 + 5 * Math.sin(x * 1.1) + 4 * hash(Math.floor(x / 3), 1, 1, 1) ? (up || y - top > 12 ? snow[0] : snow[1]) : up ? lit : dark; }); if (edge) l.outline(edge); p.put(l); };
  ridge([[74, 118], [92, 92], [100, 97], [112, 80], [126, 96], [134, 90], [152, 110], [170, 118]], ice[1], ice[0], [ice[3], ice[2]]);
  ridge([[-2, 104], [8, 96], [18, 104], [30, 98], [46, 112], [60, 118]], ice[1], ice[0], [ice[3], ice[2]]);
  ridge([[146, 124], [164, 98], [172, 100], [188, 86], [262, 86], [270, 90]], steel[1], steel[0], [ice[5], ice[4]], ink);

  // Two cables and the far car that is coming home.
  const up = cable(80, 30, 214, 56, 7), down = cable(80, 24, 214, 48, 5);
  p.line(down, steel[2]).line(up, steel[3]);
  const far = down[8];
  part(p, (l) => l.rect(far[0], far[1], 1, 5, steel[3]).rect(far[0] - 5, far[1] + 5, 11, 8, red[3]).rect(far[0] - 5, far[1] + 5, 11, 1, red[5]).rect(far[0] - 4, far[1] + 7, 4, 3, warm).rect(far[0] + 1, far[1] + 7, 4, 3, warm), ink);

  // Where it ends: a landing on the edge of the moon, with a lamp and somebody waving.
  part(p, (l) => l.rect(66, 38, 24, 3, steel[2]).rect(66, 38, 24, 1, steel[3]).line([[70, 41], [70, 50]], steel[2]).line([[86, 41], [72, 52]], steel[2]).rect(77, 20, 3, 18, steel[2]).rect(77, 20, 1, 18, steel[3]).rect(74, 19, 12, 2, red[4]).rect(68, 27, 1, 11, steel[3]).rect(67, 25, 3, 3, warm), ink);
  part(p, (l) => l.rect(71, 31, 4, 7, ice[4]).rect(71, 28, 4, 3, cream).line([[75, 32], [77, 28]], ice[4]), ink);

  // The big car, with everybody at the window.
  const [cx, cy] = up[19];
  part(p, (l) => l.rect(cx - 9, cy - 2, 5, 4, steel[2]).rect(cx + 3, cy - 1, 5, 4, steel[2]).line([[cx - 7, cy + 1], [cx + 6, cy + 2]], steel[3], 2).line([[cx, cy + 2], [cx + 5, cy + 6], [cx + 1, cy + 11]], steel[2], 2.4), ink);
  const X = Math.round(cx) - 27, Y = Math.round(cy) + 11;
  part(p, (l) => {
    l.rect(X + 4, Y, 48, 4, steel[1]).rect(X + 4, Y, 48, 1, steel[3]).blob([[X, Y + 12], [X + 3, Y + 5], [X + 12, Y + 3], [X + 44, Y + 3], [X + 53, Y + 5], [X + 56, Y + 12], [X + 55, Y + 32], [X + 49, Y + 38], [X + 7, Y + 38], [X + 1, Y + 32]], red[4]);
    l.each((c, x, y) => (c !== red[4] ? c : y < Y + 5 ? red[6] : y > Y + 34 ? red[1] : x > X + 50 ? red[2] : x < X + 3 ? red[5] : y > Y + 30 ? red[3] : c));
    l.rect(X + 1, Y + 26, 55, 2, cream).rect(X + 28, Y + 5, 1, 32, red[2]).rect(X + 30, Y + 29, 3, 1, steel[3]).rect(X + 23, Y + 29, 3, 1, steel[3]);
  }, ink);
  const face = '#d99a72', dark = '#4a2c22';
  for (const x of [X + 5, X + 17, X + 30, X + 42]) p.rect(x, Y + 8, 11, 15, ink).rect(x + 1, Y + 9, 9, 13, warm);
  const inside = (x, draw) => { const l = p.layer(); draw(l); p.put(l, 0, 0, { only: (u, v) => u > x && u < x + 10 && v > Y + 8 && v < Y + 22 }); };
  inside(X + 5, (l) => l.oval(X + 10, Y + 15, 3, 3, face).rect(X + 7, Y + 10, 7, 3, ice[2]).rect(X + 5, Y + 13, 11, 1, ice[2]).rect(X + 6, Y + 19, 9, 4, ice[2]).dot(X + 9, Y + 15, ink).rect(X + 7, Y + 17, 4, 1, dark));
  inside(X + 17, (l) => l.oval(X + 22, Y + 16, 3, 3, face).oval(X + 22, Y + 12, 4, 3, moon[4]).rect(X + 18, Y + 20, 9, 3, red[2]).dot(X + 21, Y + 16, ink).dot(X + 24, Y + 16, ink));
  inside(X + 30, (l) => l.oval(X + 35, Y + 15, 5, 5, moon[5]).oval(X + 34, Y + 15, 3, 3, ice[3]).rect(X + 32, Y + 14, 2, 1, cream).rect(X + 31, Y + 21, 9, 3, moon[3]));
  inside(X + 42, (l) => l.oval(X + 46, Y + 19, 3, 3, face).rect(X + 43, Y + 15, 7, 2, dark).rect(X + 48, Y + 16, 2, 4, dark).dot(X + 45, Y + 19, ink).line([[X + 50, Y + 20], [X + 51, Y + 14]], face));

  // The station: a barn of a place with the wheel in its mouth.
  part(p, (l) => l.rect(206, 54, 50, 32, ice[2]).rect(206, 54, 16, 32, '#131a1e').rect(222, 54, 1, 32, ice[4]).each((c, x, y) => (c === ice[2] && (x - 222) % 6 === 0 ? ice[1] : c)), ink);
  part(p, (l) => l.ring(214, 57, 8, 5, steel[3], 0, 2).rect(213, 52, 2, 20, steel[2]), ink);
  part(p, (l) => l.poly([[198, 50], [226, 34], [262, 46], [262, 55], [226, 43], [199, 55]], ice[5]).poly([[198, 50], [226, 34], [227, 38], [199, 54]], ice[6]).poly([[199, 53], [226, 40], [262, 52], [262, 55], [226, 43], [199, 56]], ice[4]), ink);
  part(p, (l) => l.rect(239, 30, 7, 10, steel[1]).rect(239, 30, 2, 10, steel[2]).rect(238, 28, 9, 2, ice[6]), ink);
  for (const [x, y, r] of [[244, 23, 2.5], [248, 18, 3], [254, 14, 3.6]]) p.oval(x, y, r, r - 0.6, night[3]);
  for (const x of [227, 239]) part(p, (l) => l.rect(x, 60, 8, 9, warm).rect(x + 4, 60, 1, 9, ice[1]).rect(x, 64, 8, 1, ice[1]), ink);
  part(p, (l) => l.rect(250, 62, 8, 24, red[3]).rect(251, 64, 6, 8, warm), ink);
  part(p, (l) => l.rect(225, 47, 20, 7, cream).rect(228, 50, 5, 1, red[3]).rect(234, 50, 8, 1, red[3]), ink);

  // The platform, and the queue on it.
  part(p, (l) => l.rect(188, 86, 74, 4, ice[6]).rect(188, 88, 74, 2, ice[4]), ink);
  for (let x = 192; x < 262; x += 13) p.rect(x, 91, 2, 8, ink);
  const who = (x, hat, coat, bag) => part(p, (l) => l.stamp(x, 75, WAIT, { h: hat, s: face, c: coat, i: coat, d: steel[0], k: bag }), ink);
  who(224, dark, gold, dark); who(233, red[4], ice[4], red[2]); who(243, moon[4], red[2], gold);
  part(p, (l) => l.rect(191, 76, 1, 10, steel[3]).rect(190, 74, 3, 3, warm), ink);
  part(p, (l) => l.stamp(200, 77, DOG, { d: moon[4], e: ink, r: red[4] }), ink);

  // Cloud, a long way below.
  for (const [k, c, lit, y0] of [[0, ice[1], ice[2], 111], [1, ice[2], ice[3], 116], [2, ice[3], ice[4], 122]]) for (let i = -1; i < 22; i++) { const x = i * 13 + k * 5, r = 7 + 5 * hash(i, k, 5, 5), y = y0 + 3 * Math.sin(i * 1.1 + k * 2); p.oval(x, y, r + 2, r, c).oval(x - 2, y - 2, r - 2, r - 3, lit).oval(x, y + 1, r, r - 3, c); }
  return p;
};
