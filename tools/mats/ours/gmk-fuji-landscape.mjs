// Our own: a snowy mountain on its head in a still lake before sunrise, and a pedal swan that got away.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A snowy mountain mirrored in a still lake at dawn, with pink trees on the shore and a stray swan boat.';

const navy = '#354658', grey = '#798a9b', pale = '#c7cdd2', pink = '#dcb4ca', ink = '#16202b', snow = '#eef1f3', deep = '#243341', steel = shades('#5b6f84'), wood = shades('#6b5a5f');
const bloom = ['#7d6480', '#a98299', pink, '#edd0de', '#fbeaf0'], SHORE = 73;

/** One round clump of blossom, lit from the top left, with a crumbly edge between its tones. */
function puff(l, x, y, r, tones, seed = 1) {
  const bumps = Math.round(r * 0.8) + 4;
  for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r * 1.25 - 1); i <= x + r * 1.25 + 1; i++) {
    const u = (i - x) / (r * 1.2), v = (j - y) / r, d = Math.hypot(u, v), rim = 0.9 + 0.12 * Math.abs(Math.sin(Math.atan2(v, u) * bumps * 0.5 + seed));
    if (d > rim) continue;
    const cell = hash(Math.floor((i + (j >> 1) % 2) / 2), j >> 1, seed, 3) - 0.5, t = 0.55 - u * 0.28 - v * 0.52 + cell * 0.3 - d * d * 0.12;
    l.dot(i, j, tones[Math.max(0, Math.min(4, Math.floor(t * 5)))]);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([navy, '#41546a', '#54687e', '#6d8197', '#94a1b3', '#c3b6c8', '#e6cfd8'], (x, y) => y / (SHORE + 2), { soft: 0.5 }));
  // The mountain, wider than the mat is high. The side towards the dawn is pink, the other blue.
  const topX = 158, topY = 8, left = smooth([[151, 9], [140, 20], [120, 38], [92, 54], [58, 66], [18, SHORE + 1]]), right = smooth([[166, 9], [176, 19], [196, 37], [222, 53], [250, 64], [290, SHORE + 1]]);
  part(p, (l) => {
    l.poly([[151, 9], [155, 7], [159, 9], [163, 7], [166, 9], ...right, ...left.slice().reverse()], (x, y) => {
      const ridge = topX + 3 * Math.sin(y / 5) + (y - topY) * 0.12, lit = x > ridge, u = (x - topX) / (6 + (y - topY) * 1.5);
      // Snow reaches down the gullies in long tongues.
      const line = 25 + 13 * Math.abs(Math.sin(u * 9 + 0.6)) + 6 * Math.sin(u * 23) + 5 * Math.abs(u);
      if (y < line) return lit ? (Math.sin(u * 16) > 0.55 ? pale : u > 0.75 && y > 22 ? pale : snow) : Math.sin(u * 14) > 0.2 ? '#a9b6c4' : pale;
      return lit ? (Math.sin(u * 14 + 1) > 0.5 ? grey : '#8e9db0') : Math.sin(u * 12) > 0.4 ? '#5d7086' : '#6b7d92';
    });
  });
  // Long thin clouds, pink underneath where the light comes from, and mist along the foot.
  const streak = (x, y, n, tall, top, under) => { for (let j = -tall; j <= tall; j++) { const k = n * (1 - (Math.abs(j) / (tall + 0.6)) ** 2) * (j < 0 ? 0.8 : 1), at = x + (n - k) / 2 + 5 * Math.sin(j * 2.4 + x); p.rect(Math.round(at), y + j, Math.round(k), 1, j > 0 ? under : top); } };
  streak(176, 22, 66, 3, pale, pink); streak(214, 33, 58, 2, pale, pink); streak(188, 44, 54, 2, snow, pink);
  streak(-14, 34, 84, 3, '#a9b6c4', '#c3b6c8'); streak(52, 25, 50, 2, '#8e9db0', '#a9b6c4'); streak(74, 45, 62, 2, pale, pink); streak(-6, 50, 50, 1, pale, pink);
  for (const [x, y, n] of [[20, 64, 70], [96, 67, 60], [170, 64, 66], [60, 69, 90], [226, 67, 40]]) p.rect(x, y, n, 1, pale).rect(x + 6, y + 1, n - 10, 1, pale).rect(x + 14, y - 1, n * 0.5, 1, pale);

  // The far shore: a dark wood, cherry trees in front of it, and a few roofs.
  for (let x = 0; x < w; x += 4) { const y = SHORE - 5 - 6 * hash(x, 1, 5, 1) - (x < 40 ? 5 : 0) - (x > 214 ? 6 : 0); p.poly([[x + 2, y], [x + 5, SHORE + 1], [x - 1, SHORE + 1]], x % 3 ? deep : navy); }
  for (const [x, n] of [[84, 10], [98, 8], [196, 9]]) p.rect(x, SHORE - 5, n, 5, '#8e9db0').poly([[x - 2, SHORE - 5], [x + 1, SHORE - 9], [x + n - 1, SHORE - 9], [x + n + 2, SHORE - 5]], navy).rect(x + 2, SHORE - 3, 2, 2, '#ffdf9c');
  const row = p.layer();
  for (const [x, r] of [[2, 5], [12, 8], [25, 6], [35, 4], [58, 5], [68, 7], [118, 4], [127, 6], [139, 9], [152, 6], [163, 4], [180, 5], [213, 5], [224, 9], [238, 7], [249, 5], [258, 8]]) { row.rect(x, SHORE - 4, r > 6 ? 2 : 1, 4, wood[1]); puff(row, x, SHORE - 3 - r * 0.85, r, bloom, x); if (r > 6) puff(row, x + r * 0.8, SHORE - 3 - r * 0.5, r * 0.6, bloom, x + 1); }
  p.put(row);

  // The lake is the same picture on its head, darker, and cut by level lines.
  for (let y = SHORE; y < h; y++) for (let x = 0; x < w; x++) { const d = y - SHORE, sway = Math.round(Math.sin(y * 1.7) * Math.min(3, d / 9)), src = p.get(Math.max(0, Math.min(w - 1, x + sway)), Math.max(0, SHORE - 1 - Math.round(d * 0.8) * 2 - (d & 1))); p.px[y * w + x] = dim(src); }
  p.rect(0, SHORE, w, 1, deep);
  for (let i = 0; i < 64; i++) { const t = hash(i, 5, 3, 2), y = Math.round(SHORE + 3 + t * 38), x = Math.round(hash(i, 6, 3, 2) * w), n = Math.round(4 + t * 16); p.rect(x, y, n, 1, i % 3 ? '#41546a' : grey); }

  // The last stars.
  for (const [x, y] of [[14, 8], [40, 15], [66, 5], [22, 20], [186, 6], [214, 12], [243, 5], [104, 12], [232, 11]]) p.dot(x, y, snow);
  // The jetty, and the swans that are tied up for the night.
  const swan = (x, y, flip) => part(p, (l) => {
    const X = (n) => x + (flip ? -n : n);
    l.blob([[X(-15), y - 9], [X(-10), y - 7], [X(0), y - 5], [X(9), y - 7], [X(13), y - 3], [X(10), y + 3], [X(-8), y + 3], [X(-13), y - 2]], (u, v) => (v > y ? '#a9b6c4' : v > y - 3 ? pale : snow));
    l.line([[X(-6), y - 6], [X(-6), y - 16]], steel[2]).line([[X(3), y - 6], [X(3), y - 16]], steel[2]).rect(Math.min(X(-8), X(5)), y - 18, 14, 3, pink).rect(Math.min(X(-8), X(5)), y - 18, 14, 1, bloom[4]).rect(Math.min(X(-4), X(1)), y - 9, 6, 4, steel[2]);
    l.line(smooth([[X(9), y - 3], [X(13), y - 9], [X(9), y - 15], [X(11), y - 20]]), snow, [6, 4, 4, 4]).oval(X(12), y - 21, 3, 2.4, snow).rect(Math.min(X(15), X(17)), y - 21, 3, 2, '#e8a03b').dot(X(14), y - 22, ink);
    l.line([[X(-10), y - 4], [X(-3), y - 2], [X(4), y - 4]], '#a9b6c4');
  }, ink);
  const wake = (x, y, n) => { p.rect(x - n / 2, y, n, 1, pale).rect(x - n / 2 + 4, y + 2, n - 10, 1, grey).rect(x - n / 2 - 6, y + 1, 8, 1, grey); };
  for (const [x, y] of [[54, 88], [92, 95]]) { wake(x, y + 4, 36); swan(x, y); }
  part(p, (l) => { l.poly([[-2, 97], [72, 97], [78, 105], [-2, 105]], wood[4]); for (let x = 4; x < 76; x += 6) l.line([[x - 4, 97], [x + 2, 105]], wood[2]); l.line([[-2, 97], [72, 97]], wood[6]).rect(-2, 105, 81, 2, wood[2]); }, ink);
  for (const x of [8, 40, 70]) p.rect(x, 108, 3, 7, ink).rect(x, 108, 1, 7, wood[2]);
  for (const [x, y] of [[30, 98], [66, 98]]) part(p, (l) => l.rect(x, y - 8, 3, 9, wood[3]).rect(x, y - 8, 1, 9, wood[5]).rect(x - 1, y - 5, 5, 2, pale), ink);
  // A hut for the tickets, shut, with its lamp still on.
  part(p, (l) => l.rect(2, 72, 20, 27, steel[3]).rect(2, 72, 4, 27, steel[4]).rect(8, 78, 10, 9, '#ffdf9c').rect(8, 82, 10, 1, wood[2]).rect(12, 78, 1, 9, wood[2]).rect(6, 88, 14, 2, wood[5]).poly([[-4, 73], [2, 64], [21, 64], [27, 73]], (x, y) => (y < 67 ? steel[5] : x % 5 ? steel[2] : steel[1])), ink);
  // The one that got away.
  wake(212, 103, 52); swan(210, 98, true);
  for (const [x, y] of [[236, 104], [246, 107], [250, 102]]) p.rect(x, y, 9, 1, pale);
  return p;
};
// In the water some colours are too close to tell apart.
const SAME = { '#a98299': '#7d6480', '#edd0de': pink, '#fbeaf0': pink, '#6b7d92': '#6d8197', '#5d7086': '#54687e', '#8e9db0': '#94a1b3', '#a9b6c4': '#94a1b3', '#e6cfd8': pink, '#243341': navy, [grey]: '#6d8197', [snow]: pale };
const cache = new Map();
const dim = (c) => { if (!cache.has(c)) cache.set(c, mix(SAME[c] ?? c, navy, 0.42)); return cache.get(c); };
