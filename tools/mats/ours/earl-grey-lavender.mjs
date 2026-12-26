// Our own: a teapot that is a hot-air balloon, over rows of lavender in the evening.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part, pine } from '../bits.mjs';

export const shows = 'A teapot flying like a balloon over rows of lavender in the evening, with two people in the cup below it.';

const { floor, round, sin, cos, PI, hypot } = Math;
const green = shades('#94bd88'), tan = shades('#d9bd8a'), sky = shades('#b9c4e4'), lav = shades('#8a6cb0'), cream = '#f2eee4', ink = '#3a2a54', shade = '#d8cfd8', deep = '#b3a6c4', stone = shades('#cdb79c'), roof = shades('#c08a6a'), glow = '#ffe2a0', rose = '#eec3b8', gold = shades('#d9a95a');

/** A teapot in the air. (x, y) is the middle of its belly and `r` its size; `tone` is [light, plain, shaded, deep], `trim` the colour of its bands. */
function balloon(p, x, y, r, tone, trim, edge, flip = 1) {
  const big = r > 14, X = (a) => x + flip * a * r, Y = (b) => y + b * r;
  // Ropes, and the cup they carry.
  for (const a of [-0.34, 0.34]) p.line([[X(a * 1.35), Y(0.86)], [X(a), Y(1.62)]], edge);
  part(p, (l) => { l.ring(X(0.42), Y(1.82), r * 0.13, r * 0.12, tone[1], 0, big ? 2 : 1).blob([[X(-0.42), Y(1.62)], [X(0.42), Y(1.62)], [X(0.34), Y(1.94)], [X(0.16), Y(2.08)], [X(-0.16), Y(2.08)], [X(-0.34), Y(1.94)]], (i) => ((i - x) / r > 0.16 ? tone[2] : tone[1])).rect(round(x - r * 0.42), round(Y(1.62)), round(r * 0.84) + 1, 1, trim[4]); }, edge);
  // Handle and spout, then the belly over them, then the lid.
  part(p, (l) => l.curve([[X(-0.8), Y(-0.42)], [X(-1.32), Y(-0.5)], [X(-1.42), Y(0.02)], [X(-1.1), Y(0.4)], [X(-0.72), Y(0.46)]], tone[flip > 0 ? 1 : 2], Math.max(2, r * 0.17)), edge);
  part(p, (l) => l.blob([[X(0.72), Y(0.42)], [X(1), Y(0.1)], [X(1.16), Y(-0.34)], [X(1.34), Y(-0.66)], [X(1.58), Y(-0.74)], [X(1.44), Y(-0.42)], [X(1.32), Y(0.16)], [X(0.8), Y(0.74)]], tone[flip > 0 ? 2 : 1]), edge);
  const l = part(p, (l) => l.poly([[X(-0.5), Y(0.7)], [X(0.5), Y(0.7)], [X(0.4), Y(0.98)], [X(-0.4), Y(0.98)]], trim[3]).oval(x, y, r, r * 0.86, (i, j) => { const d = hypot((i - x) / r + 0.34, ((j - y) / r + 0.32) * 1.1); return d < 0.42 ? tone[0] : d < 1.04 ? tone[1] : d < 1.28 ? tone[2] : tone[3]; }), edge);
  return { l, X, Y };
}
export default (w, h) => {
  const p = new Pic(w, h, bands([sky[3], sky[4], sky[5], '#e6dfe8', rose, '#f7dcb4'], (x, y) => y / 66, { soft: 0.6 }));
  p.oval(196, 47, 15, 15, '#fbeccb');
  for (const [x, y, k] of [[34, 16, 1.2], [150, 12, 1], [226, 20, 1.3], [132, 40, 0.8]]) p.rect(x - 15 * k, y, 31 * k, 2, '#f1e8ea').oval(x - 5 * k, y - 1 * k, 7 * k, 3 * k, '#f1e8ea').oval(x + 5 * k, y - 2 * k, 6 * k, 4 * k, '#f1e8ea').rect(x - 10 * k, y + 2, 28 * k, 1, sky[4]);
  hills(p, 54, 10, 44, mix(lav[4], sky[5], 0.62), 4);
  hills(p, 59, 7, 32, mix(lav[4], sky[5], 0.36), 7);
  for (let x = 2; x < w; x += 4) p.oval(x, 65, 3, 2 + (x * 7) % 3, green[2]);

  // Rows of lavender that run together far away. Each is a string of round bushes, small ones first.
  p.rect(0, 66, w, 60, bands([green[4], green[4], green[5]], (x, y) => (y - 66) / 48, { soft: 0.6 }));
  for (let y = 67; y < h; y++) for (let x = 0; x < w; x++) {
    const d = y - 61, u = (x - 152) / d / 0.78, k = floor(u), f = u - k - 0.07 * Math.abs(sin(Math.log(d) * 11 + k * 2));
    p.dot(x, y, Math.abs(u) > d * 0.36 ? [lav[3], lav[4], lav[2]][(y - 67) % 3] : f < 0 ? green[5] : f < 0.12 ? green[4] : f < 0.36 ? lav[5] : f < 0.66 ? lav[4] : f < 0.84 ? lav[3] : lav[1]);
  }
  // Spikes of flowers stand up along the rows, taller close by.
  for (let d = 12; d < 60; d *= 1.09) { const gap = d * 0.78, y = 61 + d, n = Math.ceil(170 / gap); for (let k = -n; k <= n; k++) for (const [a, c] of [[0.24, lav[6]], [0.44, lav[5]], [0.62, lav[5]], [0.78, lav[4]]]) { if (Math.abs(k + a) > d * 0.34) continue; const x = 152 + (k + a + 0.05 * sin(d * 3 + k * 5 + a * 20)) * gap, long = Math.max(1, round(d * 0.085)); p.rect(round(x), round(y - long - d * 0.05 * hash(k + 50, round(d), 3, 1)), d > 34 ? 2 : 1, long, c); } }

  // A stone house with its lamps on, and cypresses.
  for (const [x, y, n] of [[205, 74, 30], [213, 75, 24], [252, 77, 34]]) { part(p, (l) => l.blob([[x, y - n], [x + n * 0.13, y - n * 0.5], [x + n * 0.12, y - 2], [x, y], [x - n * 0.12, y - 2], [x - n * 0.13, y - n * 0.5]], (i) => (i > x ? green[1] : green[2])), ink); }
  part(p, (l) => l.rect(219, 56, 27, 21, stone[5]).rect(240, 56, 6, 21, stone[3]).poly([[215, 57], [221, 46], [244, 46], [250, 57]], roof[4]).line([[222, 47], [243, 47]], roof[6]).line([[218, 53], [247, 53]], roof[2]).rect(238, 40, 5, 8, stone[4]), ink);
  for (const x of [222, 233]) p.rect(x, 61, 5, 6, ink).rect(x + 1, 62, 3, 4, glow); p.rect(228, 67, 5, 10, ink).rect(229, 68, 3, 9, lav[3]); for (const [x, y] of [[224, 71], [236, 72], [242, 60], [236, 58]]) p.rect(x, y, 3, 1, stone[3]);
  p.curve([[241, 38], [243, 34], [240, 30], [243, 26]], '#f1e8ea', [1, 2, 3]);

  // Small ones a long way off, then the big one.
  balloon(p, 168, 26, 8, [cream, sky[6], sky[4], sky[3]], lav, lav[2], -1);
  balloon(p, 138, 46, 4.4, [cream, rose, '#d6a6a8', '#bb8f9e'], lav, lav[2], 1);
  const { l, X, Y } = balloon(p, 72, 34, 25, ['#fffdf6', cream, shade, deep], lav, ink, 1);
  // Its pattern goes round the belly: a purple band with sprigs, and gold lines.
  const inside = (x, y) => l.has(x, y) && l.get(x, y) !== ink, m = p.layer(), bend = (x, b) => 34 + b * 25 + 5 * Math.sqrt(Math.max(0, 1 - ((x - 72) / 26) ** 2));
  for (let x = 44; x < 101; x++) { for (let j = 0; j < 11; j++) m.dot(x, bend(x, -0.2) + j, x > 88 ? lav[2] : x < 52 ? lav[5] : lav[4]); for (const b of [-0.28, 0.24]) m.dot(x, bend(x, b), gold[4]); }
  for (const x of [51, 61, 72, 83, 93]) m.stamp(x - 2, round(bend(x, -0.2)) + 1, '..w..\n.wpw.\n..w..\n.wpw.\n..w..\ng.g..\n.gg.g\n..gg.\n..g..', { w: cream, p: lav[6], g: green[6] });
  p.put(m, 0, 0, { only: inside });
  // The lid, and a little steam out of the spout.
  part(p, (q) => q.blob([[X(-0.44), Y(-0.76)], [X(-0.3), Y(-1)], [X(0), Y(-1.08)], [X(0.3), Y(-1)], [X(0.44), Y(-0.76)]], (x) => (x > X(0.14) ? shade : '#fffdf6')).rect(X(-0.5), Y(-0.8), 25, 2, lav[4]).oval(X(0), Y(-1.18), 3, 2.6, gold[4]).dot(X(0) - 1, Y(-1.18) - 1, gold[6]), ink);
  p.curve([[X(1.5), Y(-0.75)], [X(1.62), Y(-0.92)], [X(1.48), Y(-1.08)], [X(1.66), Y(-1.24)]], '#ffffff', [2, 3, 2, 1]);
  // Two who came along: they look over the edge of the cup.
  for (const [x, c, t] of [[66, '#7a4d3a', roof], [77, '#5b3a2e', green]]) part(p, (q) => q.rect(x - 3, Y(1.46), 7, 6, t[4]).oval(x, Y(1.32), 3, 3.2, '#e8b594').rect(x - 3, Y(1.18), 7, 2, c).dot(x + 1, Y(1.32), ink).dot(x + 3, Y(1.32), ink), ink);
  part(p, (q) => q.blob([[X(-0.42), Y(1.62)], [X(0.42), Y(1.62)], [X(0.34), Y(1.94)], [X(0.16), Y(2.08)], [X(-0.16), Y(2.08)], [X(-0.34), Y(1.94)]], (i) => (i > X(0.16) ? shade : '#fffdf6')).rect(X(-0.42), Y(1.62), 22, 2, lav[4]).rect(X(-0.34), Y(1.86), 18, 1, gold[4]), ink);
  // A bee on her way home.
  p.stamp(120, 78, '....iii.iii..\n...iwwwiwwwi.\n...iwwwwwwwi.\n....iwwwwwi..\n..iiiiiiiiii.\n.igggiggiggii\nigiggiggiggi.\niggggiggiggi.\n.iiiiiiiiii..', { i: ink, w: '#ffffff', g: gold[4] });
  return p;
};
