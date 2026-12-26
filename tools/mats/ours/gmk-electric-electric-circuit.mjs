// Our own: a circuit board as a small town at night, with the current on.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A town on a circuit board at night: chips are houses, the tracks are streets, and trams run on them.';

const ink = '#0c0f0f', t = ['#121516', '#191a1a', '#1f2828', '#253837', '#2c5754', '#357876', '#3e9a9a', '#74cfc6', '#d2fbee'], warm = '#ffd27c', red = '#e5674a', metal = ['#37484a', '#5d7577', '#8fa9a8', '#c9d9d5'];
// The board is seen from a corner. `a` runs down to the right, `b` down to the left, `z` is up.
const at = (a, b, z = 0) => [130 + a - b, 57 + (a + b) / 2 - z];
/** Where on the board a dot of the picture is. */
const on = (x, y) => [y - 57 + (x - 130) / 2, y - 57 - (x - 130) / 2];

export default (w, h) => {
  const p = new Pic(w, h, t[1]);
  // Blocks between the streets, a little lighter.
  p.all((x, y) => { const [a, b] = on(x, y); return Math.floor((a + 200) / 13) % 2 && Math.floor((b + 200) / 13) % 2 ? t[2] : null; });
  const street = (pts, wide, c) => pts.slice(1).forEach(([a1, b1], i) => { const [a0, b0] = pts[i], r = wide / 2, u = a0 === a1 ? r : 0, v = b0 === b1 ? r : 0, e = u ? [0, r] : [r, 0]; p.poly([at(Math.min(a0, a1) - (v ? r : 0) - u, Math.min(b0, b1) - v - (u ? r : 0)), at(Math.max(a0, a1) + e[0] + u, Math.min(b0, b1) - v - (u ? r : 0)), at(Math.max(a0, a1) + e[0] + u, Math.max(b0, b1) + v + e[1]), at(Math.min(a0, a1) - (v ? r : 0) - u, Math.max(b0, b1) + v + e[1])], c); });
  const pad = (a, b, r) => { const [x, y] = at(a, b); p.oval(x, y, r, r / 2, t[6]).oval(x, y, r * 0.4, r * 0.2, t[0]); };

  // Small streets, from the processor to everybody's door.
  for (const k of [-15, -9, -3, 3, 9, 15]) { street([[-64 - Math.abs(k), k], [64 + Math.abs(k), k]], 1.6, t[5]); street([[k, -64 - Math.abs(k)], [k, 64 + Math.abs(k)]], 1.6, t[5]); for (const [a, b] of [[-65 - Math.abs(k), k], [65 + Math.abs(k), k], [k, -65 - Math.abs(k)], [k, 65 + Math.abs(k)]]) pad(a, b, 2.4); }
  // The ring of avenues, with rails.
  for (const s of [-1, 1]) for (const q of [0, 1]) { const line = (o, wide, c) => street(q ? [[s * 45 + o, -150], [s * 45 + o, 150]] : [[-150, s * 45 + o], [150, s * 45 + o]], wide, c); line(0, 11, t[0]); line(0, 9, t[4]); line(-2, 1, t[6]); line(2, 1, t[6]); }
  for (const a of [-45, 45]) for (const b of [-45, 45]) { const [x, y] = at(a, b); p.oval(x, y, 11, 5.5, t[0]).oval(x, y, 10, 5, t[4]).ring(x, y, 7, 3.4, t[6]).oval(x, y, 3, 1.4, t[3]); }

  // A box with its corner at a, b. `c` is [top, left side, right side].
  const box = (l, a, b, la, lb, z, up, c) => l.poly([at(a, b + lb, z), at(a + la, b + lb, z), at(a + la, b + lb, z + up), at(a, b + lb, z + up)], c[1]).poly([at(a + la, b + lb, z), at(a + la, b, z), at(a + la, b, z + up), at(a + la, b + lb, z + up)], c[2]).poly([at(a, b, z + up), at(a + la, b, z + up), at(a + la, b + lb, z + up), at(a, b + lb, z + up)], c[0]);
  // Windows in its two sides, some of them lit.
  const windows = (l, a, b, la, lb, z, rows, seed) => { for (let j = 0; j < rows; j++) { for (let i = 3; i < la - 2; i += 4) { const [x, y] = at(a + i, b + lb, z + 3 + j * 4); l.rect(x, y - 1, 2, 2, hash(i, j, seed, 1) > 0.35 ? warm : t[5]); } for (let i = 3; i < lb - 2; i += 4) { const [x, y] = at(a + la, b + i, z + 3 + j * 4); l.rect(x - 1, y - 1, 2, 2, hash(i, j, seed, 2) > 0.45 ? warm : t[4]); } } };
  /** A chip on its legs. */
  const chip = (x, y, la, lb, up, rows, seed) => { const [m, n] = on(x, y), a = m - la / 2, b = n - lb / 2, long = la > lb; part(p, (l) => {
    for (let i = 3; i < (long ? la : lb) - 1; i += 4) for (const s of [0, 1]) { const q = long ? at(a + i, b + (s ? lb + 2 : -2)) : at(a + (s ? la + 2 : -2), b + i); l.rect(q[0], q[1] - 3, 2, 4, metal[3]).dot(q[0] + 1, q[1], metal[1]); }
    box(l, a, b, la, lb, 2, up, [t[4], t[3], t[2]]); windows(l, a, b, la, lb, 2, rows, seed);
    l.line([at(a, b + lb, up + 2), at(a, b, up + 2), at(a + la, b, up + 2)], t[6]); const [u, v] = long ? at(a + 4, b + lb / 2, up + 2) : at(a + la / 2, b + 4, up + 2); l.oval(u, v, 2, 1, t[7]);
  }, ink); };
  /** A capacitor: a round tower with a cross in its lid. */
  const tower = (x, y, r, up, lit = true) => part(p, (l) => {
    for (let k = 0; k <= up; k++) l.oval(x, y - k, r, r / 2, (u, v) => (u < x - r * 0.55 ? t[7] : u < x - r * 0.1 ? t[6] : u < x + r * 0.45 ? t[5] : u < x + r * 0.8 ? t[8] : t[4]));
    l.oval(x, y - up, r, r / 2, metal[2]).line([[x - r * 0.6, y - up], [x + r * 0.6, y - up]], metal[0]).line([[x, y - up - r * 0.3], [x, y - up + r * 0.3]], metal[0]).ring(x, y - up, r, r / 2, metal[3]);
    if (lit) for (let j = 0; j < Math.floor(up / 6); j++) l.rect(x - r * 0.4, y - 4 - j * 6 + 1, 2, 3, warm).rect(x + r * 0.15, y - 4 - j * 6 + 2, 2, 3, j % 2 ? warm : t[3]);
  }, ink);
  /** A small lamp that is the street light here. */
  const lamp = (x, y, c, hi) => { p.oval(x, y, 7, 3.5, (u, v) => ((u + v) % 2 ? c : null)); part(p, (l) => l.oval(x, y - 1, 3, 1.5, metal[1]).rect(x - 2, y - 7, 5, 6, c).oval(x, y - 7, 2, 2, c).rect(x - 1, y - 8, 1, 4, hi), ink); };
  /** A tram on its rails, along a or along b. */
  const tram = (a, b, along, c) => part(p, (l) => { const [la, lb] = along ? [17, 6] : [6, 17]; box(l, a, b, la, lb, 1, 8, c); for (let i = 2; i < 15; i += 4) { const [x, y] = along ? at(a + i, b + lb, 6) : at(a + la, b + i + 2, 6); l.rect(x - (along ? 0 : 1), y - 1, 3, 3, warm); } const [u, v] = along ? at(a + la, b + 1, 4) : at(a + 1, b + lb, 4); l.rect(u - 2, v, 1, 2, t[8]); }, ink);

  // From the back to the front. A hall with fins on its roof first, and steam over it.
  chip(91, 9, 14, 36, 8, 1, 3);
  tower(34, 23, 9, 19); tower(55, 14, 7, 12); tower(14, 34, 8, 14);
  part(p, (l) => { const [m, n] = on(214, 19), a = m - 17, b = n - 17; box(l, a, b, 34, 34, 0, 7, [metal[0], metal[1], metal[0]]); for (let i = 0; i < 34; i += 6) box(l, a, b + i, 34, 2, 7, 9, [metal[3], metal[2], metal[1]]); }, ink);
  chip(166, 7, 26, 12, 8, 1, 5);
  tower(251, 40, 8, 13);
  tram(-4, -48, true, [t[8], t[7], t[6]]);
  lamp(76, 32, t[7], t[8]); lamp(222, 42, red, warm);
  tram(-48, 22, false, ['#ffe9b8', red, '#a8412f']);

  // The processor is the town hall: a green square, a silver lid, and the thing it all runs on.
  part(p, (l) => { for (let i = -23; i < 26; i += 4) { for (const q of [at(i, 28), at(28, i)]) l.rect(q[0] - 1, q[1] - 2, 2, 3, warm); } box(l, -27, -27, 54, 54, 1, 4, [t[4], t[5], t[3]]); }, ink);
  for (let i = -23; i < 25; i += 4) for (const q of [at(i, -23, 5), at(-23, i, 5), at(i, 22, 5), at(22, i, 5)]) p.rect(q[0], q[1], 2, 1, t[6]);
  part(p, (l) => { box(l, -19, -19, 38, 38, 5, 8, [metal[2], metal[1], metal[0]]); windows(l, -19, -19, 38, 38, 5, 1, 9); l.line([at(-19, 18, 13), at(-19, -19, 13), at(18, -19, 13)], metal[3]); }, ink);
  part(p, (l) => l.poly([[134, 33], [119, 46], [129, 46], [123, 56], [141, 42], [131, 42], [138, 33]], warm).line([[134, 33], [120, 45]], '#fff3cf'), ink);

  // In front of it: two rows of houses, a coil, more towers.
  tram(4, 42, true, ['#ffe9b8', red, '#a8412f']); tram(42, -20, false, [t[8], t[7], t[6]]);
  chip(10, 60, 10, 18, 7, 1, 11); chip(251, 60, 18, 10, 7, 1, 12);
  lamp(75, 86, red, warm); lamp(166, 76, t[7], t[8]);
  chip(46, 97, 38, 15, 13, 2, 13);
  part(p, (l) => { const [m, n] = on(199, 92); box(l, m - 15, n - 15, 30, 30, 0, 3, [t[3], t[2], t[2]]); for (let k = 0; k < 5; k++) l.oval(199, 88 - k * 2, 13, 6.5, k % 2 ? red : '#a8412f'); l.oval(199, 79, 8, 4, metal[1]).oval(199, 78, 8, 4, metal[3]).oval(199, 78, 5, 2.4, metal[2]); }, ink);
  tower(236, 90, 8, 15); tower(251, 105, 9, 20); tower(13, 91, 8, 14);
  chip(163, 108, 12, 30, 9, 1, 15); lamp(98, 110, t[7], t[8]); lamp(222, 111, red, warm);
  // Three people who missed the tram, and their dog.
  for (const [x, y, c] of [[108, 98, t[8]], [112, 100, red], [118, 102, t[7]]]) p.rect(x, y - 5, 2, 2, '#f0c9a4').rect(x, y - 3, 2, 3, c).dot(x, y, ink).dot(x + 1, y, ink); p.rect(121, 102, 3, 1, warm).dot(121, 103, warm).dot(123, 103, warm).dot(124, 101, warm);
  return p;
};
