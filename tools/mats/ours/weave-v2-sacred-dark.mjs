// Our own: moonlight through a rose window at night, and somebody trying to sweep it up.
import { Pic, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dark cathedral at night, a rose window lying in light on the floor, and a sexton sweeping it.';

// Ten greys from the darkest corner to the moon, and a little candle.
const G = ['#0c0c0d', '#161617', '#1f1f20', '#2a292b', '#383739', '#4b494a', '#676566', '#8a8889', '#b4b1af', '#e4e0d8'], ink = G[0], flame = '#f4c469', ember = '#b9763d';
const { abs, atan2, cos, floor, hypot, max, min, PI, round, sin } = Math;
const up = (c, n = 1) => { const i = G.indexOf(c); return i < 0 ? c : G[max(0, min(9, i + n))]; };

/** The rose window as a sum: how light the glass is at (u, v), where the rim is at 1. Null is stone or lead. */
function rose(u, v) {
  const r = hypot(u, v) * 38, n = 12, wide = (2 * PI) / n, a = atan2(v, u) + PI / 2 + PI * 4, i = floor(a / wide + 0.5) % n, d = a - floor(a / wide + 0.5) * wide, side = r * sin(d), out = r * cos(d);
  if (r > 37.4) return null;
  if (r < 7) { const k = abs(((a / (PI / 2)) % 1) - 0.5); return r < 1.8 ? 9 : r > 6 ? null : k > 0.42 ? null : 8; }
  if (r < 8.4) return null;
  // Twelve long lights with round heads, and a round one between every two of them.
  const room = r * sin(wide / 2) * 0.99 - 0.75;
  if (out < 23.5 ? abs(side) < room : hypot(side, out - 23.5) < 5.2) return abs(side) < 0.5 && out > 13 && out < 26 ? null : abs(out - 17) < 0.5 ? null : out < 17 ? (i % 2 ? 7 : 8) : (i % 2 ? 9 : 7);
  const e = a - (floor(a / wide) + 0.5) * wide, s2 = r * sin(e), o2 = r * cos(e);
  if (hypot(s2, o2 - 32) < 3.9) return hypot(s2, o2 - 32) < 1.2 ? 9 : 7;
  if (hypot(side, out - 33.4) < 2.4) return 6;
  return null;
}

/** The same window as it lies on the floor, where only the big pieces are left. */
function lying(u, v) {
  const r = hypot(u, v), n = 10, wide = (2 * PI) / n, a = atan2(v, u) + PI * 4 + 0.1, i = floor(a / wide), d = abs(a / wide - i - 0.5);
  if (r > 1) return 0; if (r > 0.93) return 6; if (r > 0.76) return d < 0.36 ? 7 : 5; if (r > 0.7) return 5; if (r > 0.26) return d < 0.4 ? (i % 2 ? 8 : 7) : 5; return r > 0.19 ? 5 : 9;
}

export default (w, h) => {
  const p = new Pic(w, h, G[1]), cx = 62, cy = 44;
  // The end wall, in big blocks of stone.
  p.rect(0, 0, 126, 92, G[2]);
  for (let j = 0; j < 9; j++) { p.rect(0, j * 11 + 3, 126, 1, G[1]); for (let i = 0; i < 6; i++) p.rect(i * 24 + (j % 2) * 12, j * 11 - 8, 1, 11, G[1]); for (let i = 0; i < 6; i++) if (hash(i, j, 2, 2) > 0.72) p.rect(i * 24 + (j % 2) * 12 + 1, j * 11 - 7, 23, 10, G[3]); }
  // The aisle on the right, one arch behind the other, with a tall window far off in each.
  for (const [x, n] of [[142, 50], [204, 50]]) {
    p.blob([[x, 96], [x, 44], [x + 5, 26], [x + n / 2, 6], [x + n - 5, 26], [x + n, 44], [x + n, 96]], G[0]);
    p.poly([[x + 8, 92], [x + 8, 46], [x + 12, 32], [x + n / 2, 17], [x + n - 12, 32], [x + n - 8, 46], [x + n - 8, 92]], G[2]);
    for (const [a, b] of [[x + 17, 5], [x + 29, 5]]) part(p, (l) => l.poly([[a - 3, 74], [a - 3, 44], [a + 1, 36], [a + 1.5, 36], [a + b, 44], [a + b, 74]], (u, v) => (v % 6 === 0 || u === a + 1 ? G[2] : v < 52 ? G[5] : G[4])), G[1]);
    part(p, (l) => l.oval(x + n / 2, 30, 3.4, 3.4, G[5]).rect(x + n / 2, 27, 1, 7, G[2]).rect(x + n / 2 - 3, 30, 7, 1, G[2]), G[1]);
  }

  // The floor in squares, and a step in front of the wall.
  for (let y = 90; y < h; y++) for (let x = 0; x < w; x++) { const z = 260 / (y - 74), u = ((x - 118) * z) / 150; p.dot(x, y, (floor(u + 40) + floor(z * 1.15)) & 1 ? G[2] : G[3]); }
  p.rect(0, 88, 142, 2, G[4]).rect(0, 90, 142, 3, G[1]);

  // The window: rings of carved stone, then the glass.
  p.oval(cx, cy, 43, 43, G[4]).ring(cx, cy, 43, 43, G[1]).ring(cx, cy, 41, 41, G[2], 0, 1).oval(cx, cy, 39, 39, G[1]);
  for (let i = 0; i < 36; i++) { const a = (i / 36) * 2 * PI; p.dot(cx + cos(a) * 42, cy + sin(a) * 42, G[6]); }
  for (let y = -39; y <= 39; y++) for (let x = -39; x <= 39; x++) { const t = rose(x / 38, y / 38); if (t !== null) p.dot(cx + x, cy + y, x * 0.5 + y > 27 ? G[t - 1] : G[t]); }

  // Moonlight, down across the nave.
  const beam = (x, y) => { const top = 4 + (x - 80) * 0.56, low = 82 + (x - 46) * 0.24, t = (y - top) / (low - top); return x < 46 || hypot(x - cx, y - cy) < 44 || t < 0 || t > 1 ? 0 : t > 0.09 && t < 0.91 ? 1 : 0.5; };
  const lift = (n) => p.each((c, x, y) => { const b = beam(x, y); return b === 1 || (b && (x + y) % 2) ? up(c, n) : c; });

  // Pillars, each a bundle of thin ones.
  const pillar = (x, n, tone, foot) => part(p, (l) => {
    l.rect(x, -2, n, foot, G[tone]); const k = n / 4; for (let i = 0; i < 4; i++) { l.rect(round(x + i * k), -2, 1, foot, G[max(0, tone - 2)]).rect(round(x + i * k) + 1, -2, 1, foot, G[min(8, tone + (i < 2 ? 2 : 1))]); }
    l.rect(x - 2, 38, n + 4, 5, G[tone + 1]).rect(x - 2, 38, n + 4, 1, G[tone + 3]).rect(x - 1, 43, n + 2, 1, G[tone - 1]).rect(x - 2, foot - 9, n + 4, 4, G[tone + 1]).rect(x - 2, foot - 9, n + 4, 1, G[tone + 3]).rect(x - 4, foot - 5, n + 8, 5, G[tone]).rect(x - 4, foot - 5, n + 8, 1, G[tone + 2]);
  }, ink);
  pillar(126, 14, 3, 97); pillar(192, 11, 3, 94);
  lift(1);

  // The window again, lying on the floor.
  const fx = 186, fy = 101;
  for (let y = 87; y < h; y++) for (let x = 100; x < w; x++) { const v = (y - fy) / 13, t = lying((x - fx - (y - fy) * 1.2) / 53, v); if (t && (y > 93 || x < 186 || x > 209)) p.dot(x, y, G[t]); }

  // The sexton, who has done half of it.
  part(p, (l) => l.line([[139, 74], [156, 103]], G[6], 1.4).poly([[153, 101], [158, 98], [165, 106], [157, 108]], (x, y) => ((x + y) % 3 ? G[7] : G[5])), ink);
  part(p, (l) => { l.blob([[128, 77], [134, 73], [141, 76], [143, 88], [146, 106], [124, 106], [126, 90]], (x, y) => (x > 139 + (y - 80) * 0.12 ? G[7] : x > 135 ? G[4] : G[3])).line([[135, 79], [143, 85], [148, 88]], G[4], 4).line([[136, 77], [144, 82], [149, 86]], G[7], 1).rect(147, 86, 3, 3, G[8]).rect(140, 80, 3, 2, G[8]); }, ink);
  part(p, (l) => l.oval(137, 67, 5, 5.4, G[8]).blob([[131, 70], [131, 62], [137, 60], [142, 63], [138, 65], [135, 71]], G[6]).rect(142, 67, 1, 2, G[8]), ink);
  p.rect(140, 66, 1, 2, ink).rect(139, 70, 3, 1, G[5]).rect(127, 106, 7, 2, ink).rect(137, 106, 8, 2, ink);
  // What the broom has got together: a small heap of light.
  part(p, (l) => l.blob([[164, 109], [168, 104], [173, 101], [179, 105], [184, 109]], (x, y) => ((x + y * 2) % 5 === 0 ? G[7] : G[9])), ink);
  for (const [x, y] of [[163, 99], [169, 96], [161, 95], [176, 97]]) p.dot(x, y, G[9]);

  // Candles by the wall and in front, the only warm things here.
  const candle = (x, y, n, big = false) => { part(p, (l) => l.rect(x, y - n, big ? 3 : 2, n, G[7]).rect(x, y - n, 1, n, G[9]), ink); p.rect(x + (big ? 1 : 0), y - n - 2, 1, 2, ink); part(p, (l) => l.rect(x, y - n - 4, big ? 3 : 2, 3, flame).rect(x + (big ? 1 : 0), y - n - 6, 1, 2, flame).rect(x + (big ? 1 : 0), y - n - 3, 1, 2, '#fff1c9'), ember); };
  part(p, (l) => l.rect(4, 100, 38, 2, G[5]).rect(4, 100, 38, 1, G[7]).rect(22, 101, 2, 12, G[5]).rect(15, 112, 16, 2, G[5]).rect(9, 96, 28, 2, G[4]).rect(9, 96, 28, 1, G[6]), ink);
  for (const [x, n] of [[10, 5], [16, 8], [22, 10], [28, 7], [34, 4]]) candle(x, 96, n);
  for (const [x, n] of [[6, 4], [13, 3], [20, 5], [27, 4], [38, 6]]) candle(x, 104, n);
  // Two rows of benches, dark against the floor.
  for (const [x, y, k] of [[56, 97, 0], [50, 107, 1]]) part(p, (l) => l.rect(x, y, 54 + k * 8, 9, G[k ? 3 : 4]).rect(x, y, 54 + k * 8, 1, G[6 + k]).rect(x + 3, y + 3, 48 + k * 8, 1, G[2]).rect(x - 2, y - 3, 5, 14, G[4]).rect(x - 2, y - 3, 5, 1, G[7]).rect(x + 51 + k * 8, y - 3, 5, 14, G[4]).rect(x + 51 + k * 8, y - 3, 5, 1, G[7]).rect(x + 54 + k * 8, y - 3, 2, 14, G[6]), ink);

  // A pillar close by, and the other one here who makes rosettes.
  part(p, (l) => { l.rect(240, -2, 24, 130, G[1]).rect(240, -2, 2, 130, G[5]).rect(247, -2, 1, 130, G[4]).rect(248, -2, 1, 130, G[0]).rect(255, -2, 1, 130, G[3]).rect(236, 104, 30, 14, G[2]).rect(236, 104, 30, 1, G[6]).rect(238, 100, 30, 4, G[3]).rect(238, 100, 30, 1, G[5]); }, ink);
  const web = [0.02, 0.24, 0.48, 0.74, 0.98].map((t) => [cos(PI / 2 * (1 + t)), sin(PI / 2 * (1 + t))]);
  for (const [a, b] of web) p.line([[239, 0], [239 + a * 48, b * 48]], G[6]);
  for (const r of [10, 18, 26, 34, 42]) web.slice(1).forEach(([a, b], i) => { const [c, d] = web[i]; p.line([[239 + c * r, d * r], [239 + (a + c) * 0.45 * r, (b + d) * 0.45 * r], [239 + a * r, b * r]], G[7]); });
  p.line([[214, 34], [214, 60]], G[6]);
  for (const k of [-1, 1]) p.line([[214 + k * 2, 62], [214 + k * 5, 59], [214 + k * 6, 62]], G[8]).line([[214 + k * 2, 64], [214 + k * 5, 63], [214 + k * 7, 66]], G[8]).line([[214 + k * 2, 66], [214 + k * 4, 68], [214 + k * 4, 71]], G[8]);
  part(p, (l) => l.oval(214, 65, 2.4, 3.4, G[8]).oval(214, 61, 1.2, 1, G[8]).dot(213, 63, G[9]).dot(214, 66, G[5]).dot(214, 68, G[5]), ink);
  return p;
};
