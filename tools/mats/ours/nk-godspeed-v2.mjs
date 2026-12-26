// Our own: a museum hall at night, where the ninth planet is being hung up again.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A museum hall with model planets on wires, and somebody on a ladder hanging the small ninth one back up.';

const ink = '#141219', dark = '#1b1921', wall = '#2d2b35', g1 = '#403e47', g2 = '#5e5d66', g3 = '#85848e', g4 = '#adacb6', g5 = '#d3d2d9', white = '#f4f3f7', warm = '#f2dfae', amber = shades('#c9a86a');

/** A ball with the light on its top left. `mark(u, v, t)` may move a dot up or down the list of tones. */
function ball(p, cx, cy, r, tones, mark = () => 0) {
  const lit = bands(tones, (x, y) => { const u = (x - cx) / r, v = (y - cy) / r, n = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return 0.1 + 0.85 * (n * 0.6 - u * 0.5 - v * 0.6) + mark(u, v, n); }, { soft: 0.5 });
  return part(p, (l) => l.oval(cx, cy, r, r, lit), ink);
}

/** Somebody small. `up` is how the arms go: down, or both raised to a side. */
function person(p, x, y, coat, hair, up = 0, skin = g4) {
  part(p, (l) => {
    l.rect(x - 2, y - 6, 2, 6, g1).rect(x + 1, y - 6, 2, 6, g1).rect(x - 3, y - 14, 6, 9, coat[0]).rect(x + 1, y - 14, 2, 9, coat[1]);
    l.rect(x - 2, y - 19, 5, 5, skin).rect(x - 2, y - 20, 5, 2, hair).rect(up < 0 ? x + 1 : x - 2, y - 19, 2, 3, hair);
    if (up) l.line([[x + up * 2, y - 13], [x + up * 5, y - 18]], coat[1], 2);
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, wall);
  // The back wall: tall windows full of night between flat pillars.
  for (let i = 0; i < 7; i++) {
    const x = 4 + i * 38;
    p.rect(x + 25, 10, 9, 76, g1).rect(x + 25, 10, 2, 76, g2).rect(x + 33, 10, 1, 76, dark).rect(x + 23, 82, 13, 4, g2).rect(x + 23, 10, 13, 3, g2);
    p.oval(x + 10, 28, 11, 12, dark).rect(x - 1, 28, 23, 52, dark);
    for (let k = 0; k < 9; k++) p.dot(x + 1 + Math.floor(hash(i, k, 1, 1) * 19), 21 + Math.floor(hash(i, k, 2, 1) * 56), k % 3 ? g2 : g4);
    p.ring(x + 10, 28, 12, 13, g2).rect(x - 2, 28, 25, 53, (u, v) => (u === x - 2 || u === x + 22 || v === 80 ? g2 : (v - 28) % 17 === 0 || u === x + 10 ? g1 : null)).rect(x - 3, 81, 27, 2, g3);
  }
  p.rect(0, 0, w, 9, g1).rect(0, 9, w, 1, ink).rect(0, 6, w, 1, g2);
  for (let x = 2; x < w; x += 8) p.rect(x, 2, 4, 3, wall);
  // The floor: big tiles that run towards the back, with a rail in front of the windows.
  p.rect(0, 86, w, h, (x, y) => { const d = y - 76, a = Math.floor((x - 130) / (d * 0.95) + 50), b = [88, 91, 96, 104, 116].findIndex((t) => y < t); return (a + b) & 1 ? g1 : b < 2 ? '#4e4c57' : g2; }).rect(0, 86, w, 1, ink).rect(0, 85, w, 1, g3);

  // Wires first, then the planets, the lamp that is their sun at the right.
  for (const [x, y] of [[238, 20], [216, 40], [204, 24], [190, 48], [177, 26], [132, 16], [82, 30], [50, 16]]) p.rect(x, 9, 1, y - 9, g4);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, k = i % 2 ? 17 : 20; p.line([[238 + 15 * Math.cos(a), 33 + 15 * Math.sin(a)], [238 + k * Math.cos(a), 33 + k * Math.sin(a)]], amber[5]); }
  ball(p, 238, 33, 12, [amber[4], amber[5], warm, warm, white, white]);
  ball(p, 216, 43, 3, [g1, g2, g3, g4]);
  ball(p, 204, 29, 5, [g2, g3, g4, g5, white]);
  ball(p, 190, 53, 6, [g1, g2, g3, g4, g5], (u, v) => (Math.sin(u * 6 + 1) + Math.cos(v * 7 + u * 3) > 0.7 ? 0.3 : -0.05));
  ball(p, 177, 30, 4, [g1, g1, g2, g3, g4]);
  ball(p, 132, 40, 24, [g1, g2, g3, g4, g5, white], (u, v, n) => { const b = Math.sin(v * 13 + Math.sin(u * 9) * 0.25); return (((u - 0.3) / 0.27) ** 2 + ((v - 0.34) / 0.15) ** 2 < 1 ? -0.24 : b > 0.35 ? -0.16 : b < -0.6 ? 0.1 : 0); });
  // The one with the rings, in front of and behind itself.
  const ring = (low) => part(p, (l) => { for (let r = 21; r <= 27; r += 0.5) l.ring(82, 44, r, r * 0.27, r === 23.5 || r === 24 ? ink : r > 24 ? g3 : g5, -0.22); l.each((c, x, y) => ((y - 44 + (x - 82) * 0.22 > 0) === low ? c : null)); for (let i = 0; i < l.px.length; i++) { const x = i % w, y = Math.floor(i / w); if ((y - 44 + (x - 82) * 0.22 > 0) !== low) l.px[i] = null; } }, ink);
  ring(false);
  ball(p, 82, 44, 14, [g1, g2, g3, g4, g5], (u, v) => (Math.sin(v * 12 + u * 2.4) > 0.5 ? -0.14 : 0));
  ring(true);
  ball(p, 50, 24, 8, [g2, g3, g4, g5, white]);

  // The ladder, whoever is on it, and the smallest planet on its way back to its hook.
  p.rect(23, 9, 1, 12, g4).dots([[22, 21], [22, 22], [23, 23], [24, 22]], g4);
  part(p, (l) => { l.line([[36, 52], [24, 108]], g4, 2).line([[41, 52], [53, 108]], g3, 2).rect(34, 50, 10, 3, g5); for (let k = 0; k < 6; k++) l.line([[34.5 - k * 1.9, 59 + k * 8], [42.5 + k * 1.9, 59 + k * 8]], g5, 1); }, ink);
  part(p, (l) => {
    l.rect(34, 40, 3, 10, g1).rect(38, 40, 3, 10, g1).rect(33, 48, 4, 2, ink).rect(38, 48, 4, 2, ink);
    l.rect(33, 28, 8, 13, g5).rect(38, 28, 3, 13, g4).rect(33, 38, 8, 1, g2);
    l.rect(34, 20, 6, 7, g4).rect(34, 19, 6, 3, g1).rect(38, 20, 3, 5, g1).dot(35, 23, ink);
    l.line([[34, 30], [28, 32]], g5, 3).line([[34, 31], [27, 35]], g5, 2);
  }, ink);
  ball(p, 23, 30, 5, [amber[2], amber[3], amber[4], amber[5], warm]);
  p.stamp(21, 29, '\n.w.w.\nwwwww\n.www.\n..w..', { w: white });

  // People have views. Two are for it, one is not, and one holds the ladder.
  const sign = (x, y, art) => part(p, (l) => l.rect(x + 6, y + 11, 2, 14, amber[2]).rect(x, y, 14, 11, white).stamp(x + 3, y + 2, art, { r: amber[3], k: ink }), ink);
  const heart = '\n.rr.rr..\nrrrrrrr.\nrrrrrrr.\n.rrrrr..\n..rrr...\n...r....';
  person(p, 61, 110, [g4, g3], ink, -1);
  person(p, 86, 105, [g3, g2], g1, 1); sign(85, 70, heart);
  person(p, 107, 109, [g5, g4], amber[2], 1); sign(106, 74, heart);
  person(p, 172, 108, [g2, g1], g5, -1); sign(159, 73, '\nk.....k.\n.k...k..\n..k.k...\n...k....\n..k.k...\n.k...k..\nk.....k.');
  // The bench, with somebody who only came in to sit down.
  part(p, (l) => l.rect(200, 100, 44, 4, amber[3]).rect(200, 100, 44, 1, amber[5]).rect(204, 104, 3, 7, amber[2]).rect(236, 104, 3, 7, amber[2]), ink);
  part(p, (l) => l.rect(218, 88, 8, 12, g3).rect(223, 88, 3, 12, g2).rect(212, 97, 11, 4, g1).rect(212, 100, 3, 10, g1).rect(210, 109, 5, 2, ink).rect(218, 80, 6, 7, g4).rect(218, 78, 7, 3, g5).rect(223, 80, 2, 5, g5).dot(219, 83, ink).rect(211, 90, 8, 6, white).rect(215, 91, 1, 5, g3), ink);
  return p;
};
