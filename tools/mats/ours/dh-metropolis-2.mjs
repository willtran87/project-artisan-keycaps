// Our own: the city cut open like a cake, with its three lines under it.
import { Pic, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A sleeping city cut open like a cake: three trains, their stations, and a dinosaur nobody has found yet.';

const deep = '#0f1f2d', ink = '#08131d', teal = shades('#52b2a6'), red = shades('#ce4135'), gold = shades('#ebb84f'), sage = shades('#a2b890'), cream = '#f4ead0', earth = ['#16293a', '#1a3143', '#1f394b', '#27465a'], bone = '#d8dcc0';

export default (w, h) => {
  const p = new Pic(w, h, deep);
  // The night above: a moon, and three rows of buildings.
  p.oval(206, 9, 5, 5, sage[5]).oval(208, 8, 4, 4, deep);
  for (const [x, y] of [[14, 6], [33, 11], [61, 4], [97, 8], [128, 3], [151, 9], [183, 5], [230, 6], [249, 12], [76, 12]]) p.dot(x, y, sage[4]);
  const row = (seed, base, low, high, c, lit) => { for (let x = -4, i = 0; x < w; i++) { const n = 9 + Math.floor(hash(i, 1, seed, 1) * 9), y = base - low - Math.floor(hash(i, 2, seed, 1) * high); p.rect(x, y, n, base - y, c); if (hash(i, 3, seed, 1) > 0.6) p.rect(x + 3, y - 4, 1, 4, c); if (lit) for (let j = y + 3; j < base - 5; j += 4) for (let k = x + 2; k < x + n - 2; k += 3) { const t = hash(k, j, seed, 2); if (t > 0.42) p.rect(k, j, 1, 2, lit[t > 0.93 ? 2 : t > 0.7 ? 0 : 1]); } x += n + (hash(i, 4, seed, 1) > 0.7 ? 3 : 0); } };
  row(3, 34, 10, 14, earth[0]);
  row(8, 34, 5, 16, earth[2], [gold[4], gold[2], teal[4]]);

  // The street: lamps, round trees, a bus, somebody late, and the way down.
  p.rect(0, 34, w, 2, teal[2]).rect(0, 34, w, 1, teal[4]);
  for (const x of [52, 88, 124, 160, 196, 232]) p.rect(x, 24, 1, 10, ink).rect(x, 23, 4, 1, ink).rect(x + 2, 24, 3, 1, cream);
  for (const x of [66, 74, 142, 178, 214, 246]) part(p, (l) => l.oval(x, 27, 4, 4, sage[2]).oval(x - 1, 26, 2, 2, sage[3]).rect(x, 31, 1, 3, sage[1]), ink);
  part(p, (l) => { l.rect(98, 23, 23, 9, red[4]).rect(98, 23, 23, 1, red[6]).rect(98, 29, 23, 1, red[2]); for (let i = 0; i < 4; i++) l.rect(100 + i * 5, 25, 4, 3, cream); l.rect(101, 31, 4, 3, ink).rect(114, 31, 4, 3, ink); }, ink);

  // The ground in layers, with stones in it.
  const line = (k, x) => Math.round([36, 60, 85, 109][k] + 2 * Math.sin(x / 17 + k * 2) + 1.4 * Math.sin(x / 7 + k));
  for (let x = 0; x < w; x++) for (let k = 0; k < 4; k++) { const y0 = k ? line(k, x) : 36; for (let y = y0; y < h; y++) p.dot(x, y, earth[2 - (k % 3)] ?? earth[0]); if (k) p.dot(x, y0, earth[3]); }
  for (let i = 0; i < 46; i++) { const x = hash(i, 1, 5, 5) * w, y = 38 + hash(i, 2, 5, 5) * 74; p.rect(Math.round(x), Math.round(y), 3, 1, earth[3]).rect(Math.round(x), Math.round(y) + 1, 2, 1, ink); }

  // Tunnels, and the lit stations in them. Each is [top, from, to].
  const hall = [[41, 26, 104], [65, 96, 176], [90, 158, 246]], floorAt = (k) => hall[k][0] + 15;
  for (const [k, [y, a, b]] of hall.entries()) {
    // The middle line stops where the digging did.
    const e = k === 1 ? 184 : w;
    p.rect(0, y - 1, e + 1, 19, teal[1]).rect(0, y, e, 17, ink);
    for (let x = 6; x < e; x += 12) p.rect(x, y, 1, 14, earth[0]);
    p.rect(0, y + 15, e, 1, earth[3]);
    const c = [teal, gold, red][k];
    p.rect(a - 1, y - 2, b - a + 2, 20, ink).rect(a, y - 1, b - a, 16, sage[4]).rect(a, y - 1, b - a, 2, cream).rect(a, y + 4, b - a, 2, c[4]);
    for (let x = a + 7; x < b; x += 8) p.rect(x, y + 1, 1, 14, sage[3]);
    for (let x = a + 12; x < b - 14; x += 26) p.rect(x, y + 7, 9, 6, ink).rect(x + 1, y + 8, 7, 4, c[5]).rect(x + 2, y + 9, 3, 2, c[2]);
    p.rect(a, y + 15, b - a, 3, sage[2]).rect(a, y + 15, b - a, 1, cream);
  }
  // Moving stairs from one to the next, with people standing on the right.
  const stairs = (x0, y0, x1, y1, c, top = 0) => {
    const n = y1 - y0, at = (j) => x0 + ((x1 - x0) * j) / n;
    part(p, (l) => l.poly([[x0 - 6, y0 - 13], [x0 + 9, y0 - 13], [x1 + 10, y1 - 12], [x1 + 10, y1], [x1 - 3, y1], [x0 - 6, y0 + 3]], (i, j) => (j < top ? null : sage[3])), ink);
    for (let t = 0.12; t < 0.9; t += 0.27) { const x = Math.round(x0 + 9 + (x1 - x0) * t), y = Math.round(y0 - 10 + n * t); if (y > top) p.rect(x, y, 5, 6, ink).rect(x + 1, y + 1, 3, 4, c[5]).rect(x + 1, y + 3, 2, 1, c[2]); }
    for (let j = 0; j <= n; j++) { const x = Math.round(at(j)); p.rect(x - 4, y0 + j, 5, 1, j % 2 ? ink : sage[1]); }
    for (const [d, k] of [[6, 4], [5, 2]]) p.line([[x0 + 1, y0 - d], [x1 + 1, y1 - d]], (i, j) => (j < top ? null : c[k]));
  };
  const folk = (x, y, c, bag) => part(p, (l) => { l.rect(x, y - 7, 3, 5, c[4]).rect(x + 2, y - 7, 1, 5, c[2]).rect(x, y - 2, 1, 2, ink).rect(x + 2, y - 2, 1, 2, ink).rect(x, y - 10, 3, 3, '#d8a585').rect(x, y - 10, 3, 1, ink); if (bag) l.rect(x + 3, y - 4, 2, 3, bag); }, null);
  stairs(10, 36, 32, 56, teal, 36);
  stairs(102, 56, 126, 80, gold);
  stairs(170, 80, 196, 105, red);
  part(p, (l) => l.rect(1, 24, 16, 2, teal[4]).rect(2, 26, 1, 9, teal[2]).rect(16, 26, 1, 9, teal[2]).rect(5, 20, 8, 4, gold[4]).rect(7, 21, 4, 2, ink), ink);

  // Trains: rounded cars with people in the windows, and a light in front.
  const train = (x, y, cars, c, way) => {
    const n = 37, end = way > 0 ? x + cars * n : x;
    p.poly([[end, y + 4], [end + way * 44, y - 3], [end + way * 44, y + 17], [end, y + 11]], (i, j) => (p.get(i, j) === ink || p.get(i, j) === earth[0] ? (Math.abs(j - y - 8) < 1.5 + Math.abs(i - end) * 0.1 ? '#6b6242' : (i + j) % 2 ? '#6b6242' : null) : null));
    for (let k = 0; k < cars; k++) part(p, (l) => {
      const a = x + k * n, front = way > 0 ? k === cars - 1 : k === 0;
      l.rect(a, y + 1, n - 2, 12, c[4]).rect(a + 1, y, n - 4, 1, c[6]).rect(a, y + 9, n - 2, 1, c[6]).rect(a, y + 11, n - 2, 2, c[2]);
      for (const [i, m] of [[2, 6], [15, 6], [28, 5]]) { l.rect(a + i, y + 3, m, 5, cream); if (hash(a, i, 3, 3) > 0.35) l.rect(a + i + 1, y + 5, 2, 3, ink).dot(a + i + 1, y + 4, ink); if (hash(a, i, 4, 3) > 0.6) l.rect(a + i + 4, y + 5, 1, 3, earth[3]); }
      for (const i of [10, 23]) l.rect(a + i, y + 2, 4, 10, c[2]).rect(a + i, y + 3, 1, 5, cream).rect(a + i + 3, y + 3, 1, 5, cream);
      if (front) { const f = way > 0 ? a + n - 5 : a; l.rect(f, y + 3, 3, 5, teal[6]).rect(way > 0 ? f + 1 : f, y + 9, 2, 2, cream); }
      for (const i of [5, 9, 25, 29]) l.rect(a + i, y + 13, 3, 2, ink);
    }, ink);
  };
  train(134, 42, 3, teal, 1);
  train(-18, 66, 2, gold, 1);
  train(20, 91, 3, red, 1);
  // People who have just missed one, or are early for the next.
  for (const [x, y, c, bag] of [[42, 0, red], [48, 0, gold, teal[2]], [66, 0, sage], [83, 0, teal], [90, 0, red, gold[3]], [138, 1, teal], [144, 1, red], [158, 1, sage, red[3]], [208, 2, gold], [221, 2, teal, red[2]], [227, 2, sage], [238, 2, gold]]) folk(x, floorAt(y), c, bag);
  folk(19, 45, gold); folk(111, 65, red); folk(118, 72, teal); folk(182, 92, gold);

  // Deeper: a skeleton that is going to spoil somebody's building plans.
  part(p, (l) => {
    const spine = smooth([[205, 66], [210, 72], [217, 73], [225, 69], [234, 68], [242, 72], [248, 79], [256, 83]], false, 4);
    l.line(spine, bone, [1, 2.4, 3, 3, 2.4, 1]);
    for (let i = 0; i < 6; i++) l.curve([[221 + i * 3, 70], [219 + i * 3, 75], [221 + i * 3, 80 - Math.abs(i - 2)]], bone);
    l.curve([[218, 74], [215, 79], [218, 82], [215, 86], [212, 86]], bone, [2, 1.4]).curve([[240, 72], [243, 78], [239, 82], [240, 86], [236, 86]], bone, [2.4, 1.4]);
    l.blob([[197, 64], [203, 61], [208, 64], [206, 68], [198, 68]], bone);
  }, ink);
  p.rect(203, 63, 2, 2, ink).line([[197, 66], [202, 66]], ink);
  for (let x = 209; x < 254; x += 4) for (let y = 62; y < 88; y++) if (p.get(x, y) === bone && y < 71 + Math.max(0, (x - 238) * 0.8)) p.dot(x, y, sage[3]);
  return p;
};
