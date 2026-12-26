// Our own: a launderette at ten past three, where the moon goes round and round.
import { Pic, bands } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Somebody alone in a launderette at night, where the washing in the round doors looks like the moon.';

const n = ['#040c11', '#12141c', '#1f1e29', '#2b2937', '#393645', '#484557', '#625f72', '#83818f'], m = ['#8f8f93', '#ababab', '#c6c6c6', '#e0e0df', '#f6f5f1'], ink = n[0], amber = '#d9b77a';

/** Whether a dot of a round moon is lit. `t` goes from -1 (new) over 0 (full) to 1 (new again). */
const lit = (x, y, r, t) => { const s = Math.sqrt(Math.max(0, r * r - y * y)); return t < 0 ? x > s * (-2 * t - 1) : x < s * (1 - 2 * t); };

export default (w, h) => {
  const p = new Pic(w, h, bands([n[3], n[4], n[4], n[3]], (x, y) => y / 96, { soft: 0.6 }));
  // Tiles on the wall, only where the tubes light them.
  for (let y = 24; y < 40; y += 5) for (let x = 60 + (y % 2) * 5; x < w; x += 10) p.rect(x, y, 9, 1, n[5]);
  p.rect(0, 0, w, 6, n[1]).rect(0, 6, w, 1, n[2]);
  for (const x of [72, 142, 212]) { part(p, (l) => l.rect(x, 5, 40, 4, n[6]).rect(x + 2, 9, 36, 2, m[4]), ink); p.poly([[x + 1, 12], [x + 39, 12], [x + 45, 17], [x - 5, 17]], (u, v) => ((u + v) % 2 ? n[6] : null)); }

  // The street outside, with the real one over it.
  part(p, (l) => l.rect(4, 12, 48, 76, n[6]).rect(4, 12, 48, 1, n[7]), ink);
  p.rect(7, 15, 42, 70, bands([n[1], n[2], n[3], n[5]], (x, y) => (y - 15) / 52, { soft: 0.6 })); stars(p, 260, [m[1], m[3], n[6]], 4, (x, y) => x > 8 && x < 47 && y > 16 && y < 46 && Math.hypot(x - 33, y - 30) > 13);
  p.oval(33, 30, 10, 10, m[4]); for (const [x, y, r] of [[29, 27, 3], [36, 33, 2.4], [35, 25, 1.4], [30, 35, 1.4]]) p.oval(x, y, r, r * 0.9, m[2]);
  for (const [x, y, b] of [[7, 54, 11], [18, 47, 10], [28, 57, 9], [37, 50, 12]]) { p.rect(x, y, b, 24, n[1]).rect(x, y, b, 1, n[4]); for (let j = y + 4; j < 74; j += 5) for (let i = x + 2; i < x + b - 2; i += 4) p.rect(i, j, 2, 2, n[3]); }
  p.rect(20, 56, 2, 2, amber).rect(7, 77, 42, 8, n[3]).rect(7, 77, 42, 1, n[6]).rect(9, 81, 8, 1, n[6]).rect(26, 81, 8, 1, n[6]).rect(27, 13, 2, 73, n[6]).rect(27, 13, 1, 73, n[7]);
  part(p, (l) => l.rect(12, 55, 1, 25, n[7]).rect(12, 55, 5, 1, n[7]).rect(15, 56, 3, 2, m[4]), ink);

  // The clock, and the shelf with the powder.
  part(p, (l) => l.oval(61, 30, 6, 6, m[3]), ink); p.line([[61, 30], [65, 31]], ink).line([[61, 30], [63, 26]], ink);
  part(p, (l) => l.rect(224, 34, 30, 2, n[6]), ink);
  for (const [x, b, k, c, d] of [[226, 6, 9, m[1], n[5]], [234, 5, 12, m[3], n[6]], [241, 7, 8, n[7], m[3]]]) part(p, (l) => l.rect(x, 33 - k, b, k, c).rect(x, 33 - k, 1, k, m[3]).rect(x + 1, 36 - k, b - 2, 3, d), ink);
  // A board for lost things. Nobody has come back for the sock.
  part(p, (l) => l.rect(110, 21, 26, 21, n[6]).rect(110, 21, 26, 1, n[7]).rect(112, 23, 22, 17, n[2]), ink);
  part(p, (l) => l.poly([[118, 25], [123, 25], [123, 32], [129, 34], [129, 38], [120, 38], [118, 35]], m[2]).rect(118, 27, 5, 1, n[6]).rect(126, 34, 3, 4, m[0]), ink); p.rect(120, 23, 2, 3, amber);

  // The machines. Each is a little further on than the one before.
  const T = [-0.98, -0.7, -0.5, -0.28, 0, 0.28, 0.5, 0.7], wide = 25;
  part(p, (l) => l.rect(58, 45, 204, 5, n[7]).rect(58, 45, 204, 1, m[2]).rect(58, 50, 204, 1, n[5]), ink);
  T.forEach((t, i) => {
    const x = 58 + i * (wide + 0.4), cx = Math.round(x + 12), cy = 74, r = 9, full = i === 4;
    part(p, (l) => l.rect(Math.round(x), 51, wide - 1, 44, n[6]).rect(Math.round(x), 51, 2, 44, n[7]).rect(Math.round(x) + wide - 4, 51, 3, 44, n[5]).rect(Math.round(x), 51, wide - 1, 8, n[5]).rect(Math.round(x), 59, wide - 1, 1, n[4]).rect(Math.round(x), 91, wide - 1, 4, n[4]), ink);
    p.rect(cx - 9, 53, 8, 4, n[2]).rect(cx - 8, 54, full ? 6 : 3, 1, full ? amber : m[1]).oval(cx + 4, 55, 1, 1, m[2]).rect(cx + 8, 54, 1, 2, full ? amber : n[7]);
    p.oval(cx, cy, 12, 12, ink).oval(cx, cy, 11, 11, full ? m[4] : m[1]).ring(cx, cy, 11, 11, full ? m[4] : m[2]).oval(cx, cy, r, r, ink);
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (Math.hypot(u, v) <= r - 0.6) p.dot(cx + u, cy + v, lit(u, v, r, t) ? m[4] : n[2]);
    // Folds in the washing, that could be craters.
    for (const [a, b, k] of [[-4, -3, 2], [3, 3, 2], [3, -4, 1], [-2, 5, 1], [-6, 2, 1], [6, 0, 1]]) if (lit(a, b, r, t) && lit(a + k, b, r, t) && lit(a - k, b, r, t)) p.oval(cx + a, cy + b, k, k * 0.7, m[2]);
    p.line([[cx - 6, cy - 5], [cx - 4, cy - 7]], full ? '#ffffff' : n[7]).rect(cx + 11, cy - 2, 2, 5, ink);
  });

  // The floor, with the full one lying on it as well.
  const row = [97, 100, 104, 109, 116], glow = (x, y) => Math.hypot((x - 171) / 2.6, y - 104) < 9.4;
  p.all((x, y) => { if (y < 97) return null; const j = row.findIndex((v, i) => y < row[i + 1]), k = Math.floor((x - 171) / (11 + (y - 97) * 0.34) + 100), dark = (j + k) % 2; return glow(x, y) ? (dark ? m[1] : m[3]) : dark ? n[2] : n[4]; }).rect(0, 96, w, 1, ink);

  // Somebody on the bench, watching it, with an empty basket.
  p.oval(96, 113, 42, 2, n[1]);
  part(p, (l) => l.rect(60, 101, 74, 4, n[7]).rect(60, 101, 74, 1, m[2]).rect(65, 105, 3, 9, n[5]).rect(126, 105, 3, 9, n[5]), ink);
  part(p, (l) => l.line([[80, 97], [96, 96]], n[4], 8).line([[97, 96], [96, 108]], n[4], 6).line([[78, 98], [92, 98]], n[5], 7).line([[93, 98], [90, 108]], n[5], 6).rect(87, 109, 9, 4, m[3]).rect(95, 109, 8, 4, m[1]).line([[96, 93], [99, 96], [98, 107]], n[7]), ink);
  part(p, (l) => l.blob([[72, 101], [70, 88], [73, 78], [79, 74], [86, 77], [87, 87], [85, 101]], m[0]).each((c, x) => (x > 83 ? m[2] : x < 74 ? n[7] : c)).blob([[71, 80], [73, 74], [80, 73], [82, 78], [76, 82]], n[7]), ink);
  part(p, (l) => l.oval(83, 67, 6, 6.4, m[3]).rect(88, 67, 2, 2, m[3]).blob([[75, 68], [76, 61], [82, 58], [88, 60], [89, 63], [84, 64], [82, 69], [79, 73], [76, 72]], n[2]), ink);
  p.rect(87, 66, 1, 2, ink).line([[78, 61], [82, 60]], n[6]).line([[86, 72], [88, 72]], m[0]);
  part(p, (l) => l.line([[80, 82], [90, 93]], m[1], 5).line([[91, 92], [88, 77]], m[1], 4).rect(86, 73, 5, 4, m[3]), ink); p.line([[93, 91], [91, 79]], m[4]);
  part(p, (l) => l.poly([[108, 88], [128, 88], [125, 101], [111, 101]], m[1]).rect(107, 86, 23, 3, m[3]), ink); for (let x = 112; x < 126; x += 4) p.rect(x, 91, 1, 8, n[6]); p.line([[111, 94], [126, 94]], n[6]);
  return p;
};
