// Our own: a boat of lychees and pearl tea on a grey river, seen past a branch full of fruit.
import { Pic, bands, hash, mix, noise, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black boat with lychees and tall cups of pearl tea on a misty river, behind a branch of ripe fruit.';

const { floor, round, sin, cos, PI, hypot } = Math;
const red = shades('#bb424f'), grey = shades('#b1b0af'), pale = '#d8d6d4', light = '#e9e6e2', white = '#fbf8f4', ink = '#160402', dark = shades('#3a2a2a'), leaf = shades('#5f6d5f'), rose = '#f0b9b4', tea = shades('#d98a78');

/** A lychee: a red skin of small bumps, lit from the top left. */
const lychee = (p, x, y, r, edge = ink) => {
  const l = part(p, (l) => l.oval(x, y, r, r * 1.04, red[4]), edge);
  for (let j = floor(y - r); j <= y + r; j++) for (let i = floor(x - r); i <= x + r; i++) {
    if (!l.has(i, j) || l.get(i, j) === edge) continue;
    const d = hypot(i - x + r * 0.35, j - y + r * 0.4) / r, k = d < 0.42 ? 5 : d < 0.95 ? 4 : d < 1.25 ? 3 : 2, a = (i + (floor(j / 3) % 2) * 2 + 400) % 4, b = ((j % 3) + 3) % 3;
    p.dot(i, j, r < 5 ? red[k] : b === 2 || a === 3 ? red[k - 1] : a === 0 && b === 0 ? red[Math.min(6, k + 1)] : red[k]);
  }
};
/** One that is half out of its skin. */
const open = (p, x, y, r) => { part(p, (l) => l.oval(x, y, r, r * 1.04, white).each((c, i, j) => (hypot(i - x + r * 0.3, j - y + r * 0.4) > r * 1.12 ? grey[5] : hypot(i - x + r * 0.3, j - y + r * 0.4) > r * 0.86 ? pale : c)).oval(x - r * 0.4, y + r * 0.1, r * 0.2, r * 0.34, '#ffffff', 0.4), ink); const m = p.layer(); lychee(m, x, y, r); p.put(m, 0, 0, { only: (i, j) => j < y - r * 0.12 + 1.6 * sin(i * 1.3) + (i - x) * 0.25 }); for (let i = round(x - r) + 1; i < x + r; i++) { const j = round(y - r * 0.12 + 1.6 * sin(i * 1.3) + (i - x) * 0.25); if (hypot(i - x, j - y) < r) p.dot(i, j, ink); } };
/** A long leaf with a light rib. */
const blade = (p, x, y, n, turn, c = leaf) => { part(p, (l) => l.blob([[x, y], [x + n * 0.4 * cos(turn) - n * 0.17 * sin(turn), y + n * 0.4 * sin(turn) + n * 0.17 * cos(turn)], [x + n * cos(turn), y + n * sin(turn)], [x + n * 0.4 * cos(turn) + n * 0.17 * sin(turn), y + n * 0.4 * sin(turn) - n * 0.17 * cos(turn)]], c[2]).each((v, i, j) => ((i - x) * sin(turn) - (j - y) * cos(turn) > 0 ? c[3] : v)), ink); p.line([[x + 1, y], [x + n * 0.86 * cos(turn), y + n * 0.86 * sin(turn)]], c[5]); };
/** A tower of rock with bushes on its head and its foot in the mist. `c` is [shaded, lit, bushes, mist]. */
const karst = (p, x, foot, wide, high, c, seed) => {
  const half = (j, s) => { const t = j / high; return wide / 2 * (0.2 + 0.62 * Math.min(1, t * 1.5) ** 0.75 + 0.18 * t) * (0.82 + 0.4 * noise(j / 9, seed, s)); };
  for (let j = 0; j < high; j++) for (let i = round(x - half(j, 1)); i <= x + half(j, 4); i++) p.dot(i, foot - high + j, i > x + half(j, 4) * 0.25 + 3 * sin(j / 4 + seed) ? c[0] : c[1]);
  for (let j = 1; j < high * 0.75; j += 4) { const a = hash(j, seed, 1, 1), b = hash(j, seed, 2, 1); if (a > 0.35) p.oval(x - half(j, 1) + 1, foot - high + j, 1.5 + a * 2, 1 + a, c[2]); if (b > 0.45) p.oval(x + half(j, 4) - 1, foot - high + j + 1, 1.5 + b * 2, 1 + b, c[2]); }
  p.oval(x, foot - high, wide * 0.14 + 1, 2, c[2]);
  for (const k of [0.25, 0.5]) p.line([[x - wide * 0.1 + k * 6, foot - high * (1 - k)], [x - wide * 0.12 + k * 6, foot - high * (0.75 - k)]], c[0]);
  p.oval(x - wide * 0.1, foot - 1, wide * 0.8, 3, c[3]).oval(x + wide * 0.3, foot - 5, wide * 0.42, 1.4, c[3]).oval(x - wide * 0.35, foot - 9, wide * 0.3, 1, c[3]);
};

export default (w, h) => {
  const p = new Pic(w, h, bands([grey[5], pale, light, white, light], (x, y) => y / 72, { soft: 0.6 }));
  // A red sun in the mist, and the towers of rock.
  p.oval(176, 24, 12, 12, red[5]);
  for (const [x, f, a, b, s] of [[112, 64, 24, 34, 1], [138, 66, 18, 24, 2], [160, 66, 22, 40, 3], [205, 64, 24, 50, 4], [240, 66, 30, 36, 5]]) karst(p, x, f, a, b, [grey[5], '#cfccc9', '#b8b5b3', light], s);
  for (const [x, f, a, b, s] of [[94, 73, 28, 44, 6], [186, 73, 24, 30, 7], [224, 74, 30, 58, 8], [254, 74, 26, 42, 9]]) karst(p, x, f, a, b, ['#8f8b8b', grey[4], '#757171', white], s);
  // The river.
  p.rect(0, 72, w, 50, bands([white, light, pale, grey[5], grey[4]], (x, y) => (y - 72) / 44, { soft: 0.6 }));
  for (const [x, y, n] of [[150, 78, 40], [214, 82, 34], [96, 84, 26], [180, 104, 44], [120, 108, 30], [214, 110, 26], [92, 98, 22], [140, 90, 20]]) p.rect(x, y, n, 1, y < 90 ? grey[5] : white).rect(x + 6, y + 2, n - 14, 1, y < 90 ? grey[5] : light);
  for (const [x, y] of [[214, 14], [206, 18], [221, 19], [230, 12]]) p.dots([[x, y], [x - 1, y - 1], [x - 2, y - 1], [x - 3, y], [x + 1, y - 1], [x + 2, y - 1], [x + 3, y]], dark[3]);

  // The boat: its shade on the water, the hull, the fruit, the tea.
  p.oval(178, 101, 62, 3, grey[2]).rect(136, 105, 70, 1, grey[2]).rect(156, 107, 44, 1, grey[3]);
  part(p, (l) => l.line([[132, 40], [106, 108]], white, 3), ink);
  for (let k = 0; k < 9; k++) p.line([[131 - k * 3, 42 + k * 7.9], [130 - k * 3, 45 + k * 7.9]], red[4], 3);
  // Whoever steers has a cone hat and a pole that is a straw.
  part(p, (l) => l.blob([[124, 88], [124, 66], [129, 60], [136, 60], [141, 66], [142, 88]], red[3]).each((c, x) => (x < 129 ? red[4] : c)), ink);
  part(p, (l) => l.line([[128, 65], [122, 71], [124, 63]], red[4], 4).oval(124, 62, 2, 2, tea[5]).line([[137, 66], [127, 76], [120, 72]], red[4], 4).oval(119, 71, 2, 2, tea[5]), ink);
  part(p, (l) => l.rect(129, 52, 8, 8, tea[5]).poly([[120, 54], [133, 43], [147, 54]], grey[5]).line([[121, 54], [133, 44]], white).line([[134, 46], [144, 53]], grey[3]), ink); p.rect(130, 56, 1, 2, ink).rect(134, 56, 1, 2, ink);
  // The cups: red tea, pale cream on top, pearls below.
  for (const [x, y, n, s] of [[190, 62, 13, -1], [206, 58, 15, 1], [223, 64, 12, 1]]) {
    const foot = 87, W = (t) => n / 2 - t * 2; p.line([[x + s, y + 6], [x + s * 5, y - 15]], ink, 5).line([[x + s, y + 6], [x + s * 5, y - 15]], s > 0 ? white : red[4], 3);
    part(p, (l) => { for (let j = y; j < foot; j++) { const t = (j - y) / (foot - y); l.rect(round(x - W(t)), j, round(W(t) * 2), 1, (i) => (t < 0.2 ? white : t < 0.32 ? rose : i > x + W(t) * 0.45 ? red[3] : red[4])); } l.rect(round(x - n / 2) - 1, y - 1, n + 2, 2, pale); }, ink);
    for (const [a, b] of [[-4, 1], [0, 1], [4, 1], [-2, 5], [2, 5]]) p.oval(x + a, foot - b, 1.7, 1.7, ink).dot(x + a - 1, foot - b - 1, white).dot(x + a, foot - b, dark[3]);
    p.rect(round(x - n / 2) + 2, y + 3, 1, foot - y - 10, white);
  }
  // Baskets of fruit.
  for (const [x, y] of [[152, 78], [158, 74], [165, 73], [172, 75], [178, 79], [149, 83], [155, 81], [161, 79], [168, 79], [174, 82], [181, 84]]) lychee(p, x, y, 4);
  part(p, (l) => { l.poly([[144, 84], [186, 84], [182, 94], [148, 94]], (x, y) => (floor(x / 3) + floor(y / 2)) % 2 ? dark[5] : tea[2]).rect(144, 83, 43, 2, tea[4]); }, ink);
  const hull = part(p, (l) => l.blob([[108, 78], [116, 86], [134, 90], [180, 91], [226, 89], [240, 82], [250, 72], [247, 86], [236, 98], [214, 102], [142, 102], [120, 97], [111, 88]], (x, y) => (y > 97 ? ink : dark[1])), ink);
  p.curve([[110, 82], [118, 88], [136, 92], [180, 93], [226, 91], [240, 85], [248, 76]], dark[4]); for (const x of [146, 170, 194, 218]) p.line([[x, 94], [x + 1, 101]], dark[3]); p.curve([[116, 93], [140, 97], [180, 98], [220, 97], [238, 92]], red[3]);
  part(p, (l) => l.line([[246, 74], [240, 66]], dark[2], 2).rect(236, 68, 7, 8, red[4]).rect(238, 68, 2, 8, red[6]).rect(237, 66, 5, 2, ink).rect(237, 76, 5, 1, ink), ink);

  // Pearls lie at the edge like wet stones, and an egret has taken one.
  const pearl = (x, y, r) => { p.oval(x + 2, y + r * 0.7, r * 1.3, r * 0.4, grey[3]); part(p, (l) => l.oval(x, y, r, r * 0.92, dark[0]).oval(x - r * 0.15, y - r * 0.2, r * 0.7, r * 0.6, dark[2]).oval(x - r * 0.35, y - r * 0.42, r * 0.26, r * 0.16, white, -0.5).curve([[x - r * 0.1, y + r * 0.66], [x + r * 0.4, y + r * 0.5], [x + r * 0.68, y + r * 0.1]], dark[4]), ink); };
  for (const [x, y, r] of [[8, 104, 9], [27, 110, 8], [45, 113, 6], [64, 112, 5], [232, 113, 6], [251, 108, 10]]) pearl(x, y, r);

  p.stamp(61, 91, `
....iiii..
...iwwwwi.
rriiwiwwi.
....iiwwi.
.....iwwi.
....iwwi..
...iwwi...
...iwwiii.
...iwwwwwi
...iwwwwgi
....iwwggi
.....iigi.
......i.i.
......i.i.
......i.i.
......i.i.
......i.i.`, { i: ink, w: white, g: grey[4], r: red[5] }, { flip: true });

  // The branch, close by: leaves, then fruit, one of them open.
  part(p, (l) => l.curve([[-3, 18], [16, 14], [36, 18], [56, 14], [78, 20]], dark[3], [6, 4, 3, 2]).curve([[24, 15], [26, 26], [22, 36]], dark[3], 2).curve([[48, 16], [50, 26], [54, 36]], dark[3], 2).curve([[70, 18], [74, 26], [74, 32]], dark[3], 2), ink);
  for (const [x, y, n, a] of [[6, 16, 26, -0.7], [22, 14, 30, -0.35], [44, 14, 30, -0.6], [62, 16, 30, -0.15], [78, 20, 24, 0.5], [12, 18, 22, 2.2], [2, 22, 26, 1.3], [60, 18, 20, 1.2]]) blade(p, x, y, n, a);
  for (const [x, y, r] of [[8, 54, 12], [30, 46, 13], [75, 42, 12]]) lychee(p, x, y, r);
  open(p, 52, 50, 14); lychee(p, 20, 71, 13); lychee(p, 41, 73, 12);
  return p;
};
