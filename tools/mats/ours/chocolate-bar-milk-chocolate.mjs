// Our own: how the bar is made, from the tank to the red paper, and who checks it.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A chocolate works: a tank, a pour into moulds, foil and red paper on rolls, and a taster at work.';

const { floor, round, sin, cos, PI, hypot } = Math;
const choc = shades('#722b18'), deep = '#4d1d10', ink = '#2b0f0a', red = shades('#d2392f'), steel = shades('#bfbfc0'), white = '#fbf6ee', wall = shades('#b87a58'), sky = '#f3dfc2', gold = shades('#d9a04e'), skin = shades('#e0a884'), milk = shades('#97492c'), belt = shades('#cdb394');

/** A bar standing up, `n` squares wide and `m` high, each square with a lit and a dark edge. */
const bar = (p, x, y, n, m, sx, sy, edge = ink) => {
  part(p, (l) => l.rect(x, y, n * sx + 1, m * sy + 1, choc[3]), edge);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = x + 1 + i * sx, b = y + 1 + j * sy; p.rect(a, b, sx - 1, sy - 1, milk[4]).rect(a, b, sx - 1, 1, milk[6]).rect(a, b, 1, sy - 1, milk[5]).rect(a, b + sy - 2, sx - 1, 1, milk[2]).rect(a + sx - 2, b + 1, 1, sy - 2, milk[2]); }
};
/** A roll of something hung up by its middle, with its sheet coming down. */
const roll = (p, x, y, r, tone) => part(p, (l) => { l.oval(x, y, r, r, tone[4]).oval(x - r * 0.15, y - r * 0.15, r * 0.78, r * 0.78, tone[5]).ring(x, y, r * 0.66, r * 0.66, tone[3]).ring(x, y, r * 0.42, r * 0.42, tone[3]).oval(x, y, r * 0.24, r * 0.24, ink).dot(x - 1, y - 1, steel[6]); l.curve([[x - r * 0.8, y - r * 0.2], [x - r * 0.4, y - r * 0.75]], tone[6]); }, ink);
/** A dial with a needle. */
const dial = (p, x, y, r, a) => part(p, (l) => l.oval(x, y, r, r, white).ring(x, y, r - 0.4, r - 0.4, steel[3]).line([[x, y], [x + (r - 1) * cos(a), y + (r - 1) * sin(a)]], red[4]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([wall[4], wall[4], wall[3]], (x, y) => y / 90, { soft: 0.6 }));
  // Bricks here and there, and tall windows.
  for (let j = 0; j < 13; j++) for (let i = 0; i < 12; i++) if ((i * 5 + j * 3) % 7 < 2) p.rect(i * 23 + (j % 2) * 11, 4 + j * 6, 9, 3, wall[j % 3 ? 3 : 5]);
  for (const x of [70, 124, 178, 232]) {
    part(p, (l) => { l.oval(x + 17, 22, 17, 17, white).rect(x, 22, 35, 36, white).oval(x + 17, 22, 14, 14, sky).rect(x + 3, 22, 29, 33, sky); l.each((c, a, b) => (b > 57 ? white : c)); }, ink);
    p.rect(x + 3, 40, 29, 15, '#e7c29a').rect(x + 6, 34, 6, 8, '#e7c29a').rect(x + 19, 37, 10, 6, '#e7c29a').rect(x + 8, 28, 2, 8, '#e7c29a').rect(x + 16, 6, 3, 52, white).rect(x + 2, 36, 31, 2, white).rect(x + 2, 20, 31, 2, white);
  }
  // The floor.
  p.rect(0, 94, w, 30, bands([choc[4], choc[3]], (x, y) => (y - 94) / 22, { soft: 0.6 })).rect(0, 93, w, 1, ink);
  for (let x = -60; x < 330; x += 22) p.line([[130 + (x - 130) * 0.8, 94], [x, 115]], choc[2]); for (const y of [99, 106]) p.rect(0, y, w, 1, choc[2]);

  // Pipes: from the tank along the top, with a tap to each machine.
  part(p, (l) => l.rect(44, 8, 60, 5, steel[4]).rect(44, 8, 60, 1, steel[6]).rect(44, 12, 60, 1, steel[2]).rect(98, 8, 6, 20, steel[4]).rect(98, 8, 1, 20, steel[6]).rect(103, 9, 1, 19, steel[2]).rect(68, 6, 4, 9, steel[3]).rect(96, 20, 10, 3, steel[3]), ink);
  part(p, (l) => l.ring(82, 5, 4, 3, red[4]).rect(81, 5, 2, 4, red[3]), ink);

  // The tank, with a window on the chocolate.
  part(p, (l) => l.line([[12, 70], [8, 96]], steel[2], 4).line([[50, 70], [54, 96]], steel[2], 4).rect(26, 68, 10, 18, steel[3]), ink);
  part(p, (l) => l.blob([[4, 18], [14, 8], [31, 5], [48, 8], [58, 18], [59, 44], [57, 60], [46, 71], [31, 74], [16, 71], [5, 60], [3, 44]], (x) => (x < 9 ? steel[5] : x < 17 ? steel[6] : x < 40 ? steel[5] : x < 50 ? steel[4] : steel[2])), ink);
  for (const y of [18, 62]) p.rect(5, y, 53, 1, steel[2]); for (let x = 8; x < 58; x += 6) p.dot(x, 20, steel[2]).dot(x, 60, steel[2]);
  part(p, (l) => l.oval(31, 40, 17, 17, red[4]).oval(31, 40, 14, 14, choc[3]), ink);
  p.oval(31, 40, 13, 13, (x, y) => (y > 33 + 1.6 * sin(x / 3) ? (hypot(x - 31, y - 44) % 6 < 2.4 ? milk[5] : milk[4]) : choc[1]));
  p.line([[31, 30], [31, 44]], steel[5], 2).line([[25, 45], [37, 43]], steel[4], 2).curve([[21, 35], [23, 31], [27, 29]], white, 2);
  dial(p, 14, 13, 4, -2);

  // The belt.
  part(p, (l) => l.rect(62, 72, 200, 16, belt[4]).rect(62, 72, 200, 1, belt[5]).rect(62, 85, 200, 3, belt[3]).rect(58, 88, 204, 5, steel[3]).rect(58, 88, 204, 1, steel[6]), ink);
  for (let x = 66; x < w; x += 9) part(p, (l) => l.oval(x, 91, 2.4, 2.4, steel[5]).dot(x, 91, ink), ink);
  for (const x of [84, 146, 206, 252]) part(p, (l) => l.rect(x, 94, 5, 16, steel[3]).rect(x, 94, 1, 16, steel[5]).rect(x - 2, 109, 9, 3, steel[2]), ink);

  // The pour: four streams into a tray of moulds.
  const tray = (x) => { part(p, (l) => l.poly([[x + 9, 73], [x + 45, 73], [x + 36, 85], [x, 85]], steel[5]).rect(x, 85, 37, 2, steel[3]), ink); for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const a = x + 7.5 + i * 8.4 - j * 4, b = 75 + j * 5; p.poly([[a + 1, b], [a + 7, b], [a + 4, b + 4], [a - 2, b + 4]], milk[3]).line([[a + 1, b], [a + 5, b]], milk[5]); } };
  tray(78);
  for (const x of [89, 97, 105, 113]) part(p, (l) => l.rect(x, 38, 4, 38, milk[4]).rect(x, 38, 1, 38, milk[6]).rect(x + 3, 38, 1, 38, milk[2]).oval(x + 1.5, 77, 4, 1.4, milk[5]), ink);
  part(p, (l) => { l.rect(82, 26, 40, 9, steel[4]).rect(82, 26, 40, 1, steel[6]).rect(114, 27, 8, 8, steel[2]).rect(82, 26, 2, 9, steel[6]); for (const x of [88, 96, 104, 112]) l.rect(x, 35, 6, 4, steel[3]); }, ink); dial(p, 101, 31, 3.4, -0.6);

  // The cooler: in on the left, out on the right.
  part(p, (l) => l.rect(130, 36, 42, 52, red[4]).rect(130, 36, 42, 3, red[6]).rect(130, 36, 2, 52, red[5]).rect(166, 39, 6, 49, red[2]).rect(136, 32, 30, 4, steel[4]).rect(142, 26, 5, 6, steel[3]).rect(155, 26, 5, 6, steel[3]).rect(130, 70, 42, 1, red[2]), ink);
  part(p, (l) => l.rect(137, 73, 25, 15, ink), steel[5]); for (let x = 138; x < 161; x += 4) p.rect(x, 73, 3, 12, x % 8 ? steel[3] : steel[4]);
  part(p, (l) => l.oval(149, 55, 11, 11, white), ink); for (let k = 0; k < 3; k++) { const [c, s] = [cos(k * PI / 3 + PI / 2), sin(k * PI / 3 + PI / 2)]; p.line([[149 - 8 * c, 55 - 8 * s], [149 + 8 * c, 55 + 8 * s]], steel[2]); for (const q of [-1, 1]) for (const t of [-0.6, 0.6]) p.line([[149 + q * 5 * c, 55 + q * 5 * s], [149 + q * 8 * cos(k * PI / 3 + PI / 2 + t), 55 + q * 8 * sin(k * PI / 3 + PI / 2 + t)]], steel[2]); }

  // One bar as it is, one in foil, one in its red paper; the rolls hang over them.
  part(p, (l) => l.rect(182, 12, 80, 3, steel[3]).rect(182, 12, 80, 1, steel[6]).rect(200, 15, 3, 14, steel[3]).rect(232, 15, 3, 14, steel[3]), ink);
  p.oval(191, 85, 14, 2, belt[2]).oval(219, 85, 14, 2, belt[2]).oval(247, 85, 14, 2, belt[2]);
  bar(p, 180, 55, 3, 4, 7, 7);
  part(p, (l) => l.poly([[205, 30], [213, 30], [225, 56], [212, 56]], (x, y) => ((x - floor(y / 3)) % 5 < 2 ? steel[6] : steel[4])), ink);
  part(p, (l) => l.poly([[236, 30], [244, 30], [253, 56], [240, 56]], (x, y) => (x - y * 0.3 > 233 ? red[3] : red[4])), ink);
  roll(p, 202, 29, 12, steel); roll(p, 233, 29, 12, red);
  part(p, (l) => l.rect(208, 55, 22, 29, steel[5]).each((c, x, y) => { const f = (x * 2 + y * 3) % 23; return f < 4 ? white : f < 9 ? steel[6] : f > 19 ? steel[3] : c; }).rect(208, 81, 22, 3, steel[3]), ink); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) p.line([[210 + i * 7, 60 + j * 7], [214 + i * 7, 60 + j * 7]], steel[3]);
  part(p, (l) => l.rect(236, 55, 22, 29, red[4]).rect(236, 55, 22, 3, steel[6]).rect(236, 81, 22, 3, steel[4]).rect(236, 58, 2, 23, red[6]).rect(255, 58, 3, 23, red[2]), ink);
  p.rect(240, 63, 14, 10, white).rect(242, 65, 4, 3, milk[4]).rect(247, 65, 4, 3, milk[4]).rect(242, 69, 4, 3, milk[4]).rect(247, 69, 4, 3, milk[4]).rect(241, 76, 11, 1, gold[5]);

  // The taster, who takes the work seriously.
  const q = p.layer(); q.oval(67, 111, 15, 2, choc[1]);
  part(q, (l) => l.rect(60, 92, 6, 18, steel[2]).rect(69, 92, 6, 18, steel[2]).rect(58, 108, 8, 4, ink).rect(69, 108, 8, 4, ink), ink);
  part(q, (l) => l.blob([[56, 98], [56, 70], [61, 64], [73, 64], [78, 70], [79, 98]], white).rect(74, 70, 4, 28, '#dccfbf').rect(67, 72, 1, 26, '#dccfbf').rect(59, 84, 6, 6, '#dccfbf'), ink);
  part(q, (l) => l.rect(64, 60, 6, 6, skin[3]).oval(67, 53, 8.5, 9, skin[4]).rect(58, 46, 5, 10, choc[2]).oval(61, 55, 1.6, 2.2, skin[3]).blob([[57, 47], [58, 39], [67, 36], [76, 39], [77, 47]], white).rect(57, 45, 21, 3, red[4]), ink);
  q.line([[67, 53], [69, 52], [70, 53]], ink).line([[73, 53], [74, 52], [75, 53]], ink).rect(69, 57, 6, 2, milk[2]).rect(68, 56, 1, 2, milk[4]).rect(75, 58, 1, 2, milk[4]).rect(65, 55, 2, 1, red[5]);
  const bit = q.layer(); bar(bit, 82, 55, 2, 3, 7, 7, null); bit.layer().put(bit).each((c, x, y) => { if (Math.min(hypot(x - 81, y - 55) - 5, hypot(x - 87, y - 53) - 4.4) < 0) bit.px[y * w + x] = null; return c; });
  bit.outline(ink); q.put(bit);
  part(q, (l) => l.line([[60, 72], [68, 83], [81, 74]], white, [8, 7, 6]).line([[66, 85], [80, 76]], '#dccfbf', 2), ink); part(q, (l) => l.oval(84, 72, 3.4, 3.4, skin[4]), ink);
  p.put(q, -12, 0);

  // A sack of beans, a pod cut open, and a crate that is ready to go.
  part(p, (l) => l.blob([[104, 112], [102, 100], [106, 94], [126, 94], [130, 100], [128, 112]], belt[4]).rect(105, 92, 22, 4, belt[5]).each((c, x) => (x > 123 ? belt[2] : c)), ink); for (const [x, y] of [[108, 92], [113, 90], [118, 91], [123, 92], [111, 88], [116, 87], [121, 88]]) part(p, (l) => l.oval(x, y, 3, 2, choc[4], x % 2 ? 0.5 : -0.4).dot(x - 1, y - 1, choc[6]), ink);
  part(p, (l) => l.oval(146, 107, 11, 6, gold[3], -0.12).oval(145, 106, 8, 4, white, -0.12), ink); for (const [x, y] of [[140, 107], [144, 105], [148, 107], [150, 104], [145, 109]]) p.rect(x, y - 1, 2, 2, choc[4]);
  part(p, (l) => { for (let i = 0; i < 7; i++) l.rect(176 + i * 7, 95, 6, 14, red[4]).rect(176 + i * 7, 95, 6, 2, steel[6]).rect(176 + i * 7, 97, 1, 12, red[6]).rect(181 + i * 7, 97, 1, 12, red[2]).rect(182 + i * 7, 95, 1, 14, ink); }, ink);
  part(p, (l) => l.rect(172, 102, 56, 12, gold[3]).rect(172, 102, 56, 1, gold[5]).rect(172, 107, 56, 1, gold[1]).rect(172, 108, 56, 1, gold[5]).rect(176, 102, 4, 12, gold[2]).rect(220, 102, 4, 12, gold[2]), ink);
  return p;
};
