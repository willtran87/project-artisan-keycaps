// Our own: a page of a witch's garden book, above the ground and below it.
import { Pic, hash, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An ink page with a great moth over a night garden, mandrakes asleep in the soil and a mole with a book.';

const ink = '#35332f', soft = '#57554c', grey = '#7d7b6e', sand = '#a9a796', page = '#c2bfb0', pale = '#d6d3c4', white = '#ece9dc', earth = '#6a685d', moss = '#6f7758', leaf = '#8d9474', rust = '#8f5f49', blush = '#b98a72', glow = '#e3cf98';

/** Leaves that come out of one place and bend over, the outer ones first. */
const tuft = (p, x, y, n, long) => { for (const i of Array.from({ length: n }, (_, k) => k).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2))) {
  const t = (i / (n - 1) - 0.5) * 2, s = Math.abs(t), way = smooth([[x + t * 2, y], [x + t * long * 0.45, y - long * (0.8 - s * 0.25)], [x + t * long * 1.05, y - long * (1 - s * 0.72)]]);
  part(p, (l) => l.line(way, t > 0.1 ? moss : leaf, [2, long / 4, long / 3.6, 1]), ink); if (long > 14) p.line(way.slice(2, -2), t > 0.1 ? leaf : moss);
} };

// A foxglove bell and an ivy leaf, row by row.
const BELL = '.ii...\nibbii.\nibbbbi\n.ibbbbi\n.ibbbbbi\n..iwbwbi\n...iiii';
const IVY = '...i...\n.iiiii.\nillilli\nillilli\n.ilili.\n..ili..\n...i...';

/** A mandrake asleep. `k` is its size, `arms` two ends for its arms, from its shoulders. */
function mandrake(p, x, y, k, arms, awake = false) {
  const at = (pts) => pts.map(([a, b]) => [x + a * k, y + b * k]);
  for (const [a, b, c, d] of [[-3, 26, -7, 38], [3, 26, 6, 40]]) p.line(smooth(at([[a, b], [(a + c) / 2 + 1, (b + d) / 2], [c, d], [c * 1.6, d + 3]])), pale);
  const l = part(p, (q) => {
    q.line(smooth(at([[-3, 20], [-5, 28], [-4, 34], [-8, 38]])), pale, [6 * k, 4 * k, 3 * k, 1]).line(smooth(at([[3, 20], [5, 28], [3, 34], [6, 40]])), pale, [6 * k, 4 * k, 3 * k, 1]);
    q.blob(at([[-3, 0], [-8, 3], [-8, 10], [-5, 13], [-7, 18], [-6, 24], [0, 27], [6, 24], [7, 18], [5, 13], [8, 10], [8, 3], [3, 0]]), pale);
    q.each((c, u, v) => (u > x + 4 * k ? sand : c));
  }, ink);
  for (const s of [-1, 1]) part(p, (q) => q.line(smooth(at([[s * 6, 15], ...arms[s < 0 ? 0 : 1]])), s < 0 ? white : pale, [4 * k, 3 * k, 1]), ink);
  for (const [a, b, n] of [[-6, 4, 3], [2, 2, 3], [-5, 23, 3], [1, 21, 4], [-3, 25, 3]]) p.line(at([[a, b], [a + n, b]]), sand);
  for (const s of [-1, 1]) { const [[u, v]] = at([[s * 3.4, 7]]), X = Math.round(u), Y = Math.round(v); if (awake) p.rect(X - 1, Y - 1, 2, 2, ink); else p.line([[X - 1, Y], [X, Y + 1], [X + 1, Y]], ink); }
  p.rect(x - 1, y + 10 * k, 2, 1, ink).dot(x - 5 * k, y + 9 * k, blush).dot(x + 5 * k, y + 9 * k, blush);
  return l;
}

const toadstool = (p, x, y, high, r, lean) => {
  part(p, (l) => l.line(smooth([[x, y + 2], [x + lean * 0.3, y - high * 0.5], [x + lean, y - high]]), pale, [8, 5, 5]).each((c, u) => (u > x + lean * 0.5 + 1 ? sand : c)), ink);
  part(p, (l) => l.oval(x + lean, y - high, r - 1, r * 0.28, white), ink); for (let i = -r + 3; i < r - 1; i += 3) p.line([[x + lean + i, y - high + 1], [x + lean + i * 0.6, y - high + r * 0.24]], grey);
  const l = part(p, (q) => q.blob([[x + lean - r, y - high], [x + lean - r * 0.75, y - high - r * 0.6], [x + lean, y - high - r * 0.95], [x + lean + r * 0.75, y - high - r * 0.6], [x + lean + r, y - high], [x + lean, y - high - 1]], rust), ink);
  l.each((c, u, v) => (c === ink ? c : (u - x - lean) * 0.6 + (v - y + high) < -r * 0.75 ? blush : u > x + lean + r * 0.45 ? '#754a39' : c)); p.put(l);
  for (const [a, b, s] of [[-0.5, -0.4, 0.13], [0.05, -0.65, 0.12], [0.45, -0.35, 0.14], [-0.1, -0.22, 0.08]]) p.oval(x + lean + a * r, y - high + b * r, s * r, s * r * 0.8, white);
};

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => { const n = noise(x / 19, y / 12, 5); return n > 0.66 ? pale : n < 0.32 ? '#b5b2a2' : page; });
  const land = (x) => Math.round(63 + 2 * Math.sin(x / 19) + 2 * noise(x / 8, 1, 4));
  // A sky in pen strokes, closer together high up.
  for (const [y, k] of [[9, 30], [13, 22], [18, 14], [24, 8]]) for (let i = 0; i < k; i++) { const x = 8 + hash(i, y, 1, 1) * 234; p.line([[x, y], [x + 5 + hash(i, y, 2, 1) * 9, y]], sand); }

  // The soil, and what an engraver puts in it.
  for (let x = 0; x < w; x++) for (let y = land(x); y < h; y++) { const d = y - land(x); p.dot(x, y, d === 0 ? ink : d < 5 ? soft : noise(x / 13, y / 6, 7) > 0.62 ? grey : earth); }
  for (let i = 0; i < 60; i++) { const x = hash(i, 1, 4, 4) * w, y = 74 + hash(i, 2, 4, 4) * 34; p.line([[x, y], [x + 4, y + 1]], soft); }
  for (const [x, y, r] of [[14, 84, 5], [112, 104, 6], [139, 82, 5], [246, 98, 6], [121, 82, 3], [18, 104, 4]]) { part(p, (l) => l.oval(x, y, r, r * 0.7, sand).each((c, u, v) => (u - x + v - y > r * 0.5 ? grey : u - x + v - y < -r * 0.6 ? pale : c)), ink); if (r === 6) p.ring(x, y, 3, 2, ink).dot(x, y, ink); }

  // The moth.
  const wing = (s) => {
    const at = (pts) => pts.map(([a, b]) => [130 + s * a, b]), c = (u) => s * (u - 130);
    const low = part(p, (l) => l.blob(at([[3, 34], [16, 37], [30, 42], [31, 50], [22, 55], [14, 52], [9, 56], [5, 48]]), sand), ink);
    low.each((v, x, y) => (v === ink ? v : Math.hypot(c(x) - 3, y - 34) > 27 ? soft : Math.hypot(c(x) - 3, y - 34) > 23 ? pale : v)); p.put(low);
    const top = part(p, (l) => l.blob(at([[3, 26], [14, 15], [34, 8], [55, 10], [60, 15], [52, 24], [48, 34], [34, 40], [16, 38], [4, 35]]), pale), ink);
    top.each((v, x, y) => { if (v === ink) return v; const d = Math.hypot(c(x) - 2, (y - 30) * 1.25) + 1.5 * Math.sin(y / 2.2); return d > 51 ? soft : d > 47 ? white : d > 41 ? grey : d > 38 ? soft : d < 15 ? sand : v; }); p.put(top);
    for (const [a, b] of [[44, 12], [40, 22], [34, 34]]) p.line(at([[6, 31], [a * 0.5 + 3, (31 + b) / 2 - 1], [a - 4, b]]), sand);
    for (const [a, b, r] of [[28, 24, 6.5], [20, 45, 4.4]]) part(p, (l) => l.oval(130 + s * a, b, r, r, white).oval(130 + s * a, b, r * 0.72, r * 0.72, rust).oval(130 + s * a, b, r * 0.42, r * 0.42, ink).rect(130 + s * a - 2, b - 2, 2, 1, white), ink);
    p.curve(at([[2, 22], [7, 13], [16, 6]]), ink); for (let i = 0; i < 6; i++) p.line(at([[4 + i * 2, 18 - i * 2], [4 + i * 2, 14 - i * 2.2]]), ink).line(at([[4 + i * 2, 18 - i * 2], [8 + i * 2, 18 - i * 2]]), ink);
  };
  wing(-1); wing(1);
  const fur = part(p, (l) => l.oval(130, 47, 4, 13, sand).oval(130, 31, 6, 8, pale).oval(130, 22, 4, 4, sand), ink);
  fur.each((c, x, y) => (c === ink ? c : y > 38 ? (y % 4 < 2 ? soft : sand) : (x + y) % 5 === 0 ? grey : c)); p.put(fur).rect(127, 21, 2, 2, ink).rect(132, 21, 2, 2, ink);

  // Foxglove, and the mandrakes' own leaves.
  tuft(p, 17, 66, 5, 15); part(p, (l) => l.line(smooth([[17, 64], [16, 40], [18, 13]]), moss, [3, 3, 1]), ink);
  for (let i = 0; i < 3; i++) part(p, (l) => l.oval(18 + (i - 1) * 2.4, 13 + (i % 2) * -3, 1.4, 1.6, blush), ink);
  for (const [i, y] of [18, 23, 28, 34, 40].entries()) p.stamp(i % 2 ? 8 : 18, y, BELL, { i: ink, b: i % 2 ? blush : rust, w: white }, { flip: i % 2 > 0 });
  tuft(p, 44, 66, 7, 25); tuft(p, 75, 67, 5, 13); tuft(p, 98, 66, 5, 16);
  for (const [x, y] of [[40, 48], [50, 50], [45, 43]]) part(p, (l) => l.oval(x, y, 2.6, 2.6, glow).dot(x - 1, y - 1, white), ink);

  // The family below.
  mandrake(p, 44, 67, 1.02, [[[-12, 18], [-15, 25]], [[12, 19], [19, 24]]]);
  mandrake(p, 75, 69, 0.72, [[[-11, 17], [-16, 13]], [[10, 20], [13, 27]]]);
  mandrake(p, 98, 68, 0.88, [[[-10, 20], [-13, 27]], [[11, 18], [15, 24]]], true);
  // A worm on its way past the only one awake.
  part(p, (l) => l.line(smooth([[117, 94], [122, 91], [127, 94], [132, 91], [137, 93]]), blush, 3), ink); p.dot(118, 93, ink);

  // Toadstools, a snail with time on its hands, fern tips.
  toadstool(p, 216, 65, 32, 19, -3); toadstool(p, 240, 66, 17, 11, 2); toadstool(p, 192, 65, 13, 8, -1);
  part(p, (l) => l.line([[208, 17], [222, 17]], pale, 3).line([[222, 16], [225, 12]], pale, 3).oval(213, 12, 5, 5, sand), ink); p.ring(213, 12, 3, 3, ink).dot(213, 12, ink).line([[225, 10], [224, 7]], ink).line([[227, 11], [229, 8]], ink);
  for (const [x, s, n] of [[170, 1, 24], [178, 1, 15]]) { p.curve([[x, 66], [x + s, 66 - n * 0.7], [x + s * 5, 66 - n], [x + s * 9, 66 - n * 0.85], [x + s * 6, 66 - n * 0.72]], ink, 2); for (let i = 1; i < 5; i++) p.line([[x - 3, 66 - i * n * 0.14 - 2], [x, 66 - i * n * 0.14], [x + 4, 66 - i * n * 0.14 - 2]], moss); }
  for (let i = 0; i < 44; i++) { const x = 4 + i * 5.8, y = land(Math.min(w - 1, Math.round(x))); p.line([[x, y], [x + (i % 3) - 1, y - 3 - (i % 4)]], i % 2 ? ink : moss); }

  // The burrow: a mole, a candle, the relevant page.
  part(p, (l) => l.blob([[156, 100], [158, 82], [172, 75], [196, 73], [222, 76], [234, 86], [234, 101], [222, 107], [168, 107]], ink), soft);
  p.oval(178, 92, 17, 14, soft).oval(178, 91, 11, 9, grey);
  for (const [x, y, n] of [[168, 74, 7], [205, 73, 6], [226, 79, 5]]) p.line(smooth([[x, y], [x + 1, y + n * 0.5], [x - 1, y + n]]), sand);
  part(p, (l) => l.rect(162, 104, 66, 3, sand).rect(162, 104, 66, 1, pale));
  part(p, (l) => l.rect(170, 93, 5, 9, white).rect(174, 93, 1, 9, sand).rect(167, 102, 11, 2, rust), ink); part(p, (l) => l.blob([[172, 91], [170, 88], [172, 82], [175, 88], [173, 91]], glow), rust);
  part(p, (l) => l.blob([[205, 103], [204, 90], [209, 82], [218, 80], [226, 86], [228, 103]], soft).poly([[208, 84], [198, 90], [206, 94]], soft).oval(198, 90, 1.6, 1.6, blush).each((c, x, y) => (c === soft && x > 222 ? '#45433c' : c === soft && x + y < 298 ? grey : c)), sand);
  p.ring(208, 87, 2, 2, white).ring(213, 87, 2, 2, white).dot(208, 87, ink).dot(213, 87, ink).dot(210, 87, white);
  part(p, (l) => l.poly([[182, 95], [193, 98], [204, 95], [205, 102], [193, 104], [181, 102]], white).line([[193, 98], [193, 103]], ink).line([[184, 98], [190, 99]], grey).line([[184, 100], [190, 101]], grey).line([[196, 99], [202, 98]], grey).line([[196, 101], [202, 100]], grey), ink);
  part(p, (l) => l.line([[215, 96], [208, 100]], soft, 5).oval(205, 100, 2.6, 2, blush), sand); for (const [i, c] of [rust, sand, moss].entries()) part(p, (l) => l.rect(219 - i, 101 - i * 3, 12 + i, 3, c).rect(228, 101 - i * 3, 2, 3, white), ink);

  // Ivy along the top of the page.
  p.line(Array.from({ length: w }, (_, x) => [x, 2 + 1.2 * Math.sin(x / 11)]), ink, 2);
  for (const [i, x] of [2, 31, 46, 60, 76, 92, 152, 170, 184, 232, 248].entries()) p.stamp(x, 3 + (i % 2), IVY, { i: ink, l: i % 3 ? moss : leaf });
  return p;
};
