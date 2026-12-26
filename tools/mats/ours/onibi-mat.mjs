// Our own: ghost lights showing small souls the way over a marsh.
import { Pic, bands, hash, mix, noise, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Floating flames with sleepy faces leading a row of small white souls along a boardwalk over a marsh.';

const ink = '#151112', night = '#1f1a1b', coal = '#2b2526', soot = '#3a3233', ash = '#544b4d', stone = '#8d8a8c', pale = '#c6bfb9', white = '#f2ede8', red = '#a83520', fire = '#e8552b', amber = '#f6a93b', gold = '#fbd27a', wood = shades('#6e4a3c');

/** A flame that hangs in the air: `r` is the size of its round foot. */
function flame(p, x, y, r, lean = 1, face = true) {
  const at = (pts) => pts.map(([a, b]) => [x + lean * a * r, y + b * r]);
  part(p, (l) => {
    l.blob(at([[0, 1], [-0.8, 0.65], [-1, 0], [-0.85, -0.7], [-0.4, -1.2], [-0.45, -1.8], [0.1, -1.55], [0.55, -2.1], [0.75, -2.9], [1, -1.9], [0.75, -1.15], [1, -0.5], [1, 0.2], [0.7, 0.75]]), fire);
    l.blob(at([[0, 0.85], [-0.6, 0.55], [-0.75, 0], [-0.55, -0.6], [-0.1, -1], [0.3, -1.2], [0.55, -1.7], [0.6, -0.9], [0.75, -0.3], [0.75, 0.2], [0.5, 0.65]]), amber);
    l.blob(at([[0, 0.7], [-0.45, 0.4], [-0.5, 0], [-0.2, -0.5], [0.2, -0.6], [0.5, -0.1], [0.5, 0.3]]), gold);
  }, red);
  for (const [a, b, s] of [[-1.35, -1.1, 0.16], [1.45, -1.5, 0.14], [0.1, -2.8, 0.12]]) if (r > 6) p.oval(x + lean * a * r, y + b * r, s * r, s * r * 1.4, fire);
  if (!face) return;
  const e = Math.round(r * 0.36), n = Math.max(1, Math.round(r / 7)), X = Math.round(x), Y = Math.round(y);
  for (const s of [-1, 1]) p.line([[X + s * e - n, Y], [X + s * e - n + 1, Y + 1], [X + s * e + n - 1, Y + 1], [X + s * e + n, Y]], ink);
  if (r > 6) p.line([[X - n, Y + r * 0.42], [X - n + 1, Y + r * 0.42 + 1], [X + n - 1, Y + r * 0.42 + 1], [X + n, Y + r * 0.42]], red);
}

/** A soul, no bigger than a rice cake. */
function soul(p, x, y, k, flip = 1) {
  part(p, (l) => { l.blob([[x - 5 * k, y], [x - 5 * k, y - 6 * k], [x, y - 10 * k], [x + 5 * k, y - 6 * k], [x + 5 * k, y]], white).curve([[x - flip * 4 * k, y - 1], [x - flip * 8 * k, y], [x - flip * 10 * k, y - 4 * k]], white, [3 * k, 1]); l.each((c, u, v) => (flip * (u - x) < -2 * k || v > y - 1 ? pale : c)); }, ink);
  p.rect(x + flip * 2 - 2, y - 6 * k, 1, 2, ink).rect(x + flip * 2 + 1, y - 6 * k, 1, 2, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, night, night, coal, soot, ash], (x, y) => y / 62, { soft: 0.7 }));
  stars(p, 60, [stone, white, ash], 9, (x, y) => y < 30);
  // Hills like cut paper, mist between them.
  const ridge = (y0, high, long, c, seed) => { for (let x = 0; x < w; x++) { const t = Math.round(y0 - high * noise(x / long, seed, seed)); for (let y = t; y < 66; y++) p.dot(x, y, y > 57 + 2 * Math.sin(x / 9 + seed) ? mix(c, stone, 0.25) : c); } };
  ridge(58, 34, 34, soot, 2); ridge(62, 24, 24, coal, 5);

  // The marsh, black and still.
  p.rect(0, 66, w, h, bands([ash, soot, coal, night, night, ink], (x, y) => (y - 66) / 46, { soft: 0.7 })).rect(0, 66, w, 1, stone);
  // The lights, and the same again in the water, broken up.
  const lights = [[42, 46, 15.6, 1], [104, 51, 11, -1], [146, 51, 8, 1], [177, 52, 6, -1], [201, 53, 4.4, 1]], air = p.layer(), dim = { [fire]: red, [amber]: fire, [gold]: amber };
  for (const [x, y, r, f] of lights) flame(air, x, y, r, f, false);
  for (let y = 68; y < h; y++) for (let x = 0; x < w; x++) if (y % 4) { const c = dim[air.get(x + Math.round(2.2 * Math.sin(y * 1.1)), 134 - y)]; if (c) p.dot(x, y, y > 92 && c === red ? '#5e241b' : c); }
  for (let i = 0; i < 24; i++) { const x = hash(i, 1, 7, 1) * w, y = 70 + hash(i, 2, 7, 1) * 42; p.rect(x, y, 5 + (i % 5) * 2, 1, y < 84 ? stone : ash); }

  // The far shore, where the road is dry again, and its gate.
  p.oval(234, 47, 17, 17, soot).oval(234, 47, 13, 13, ash).oval(234, 47, 9, 9, stone);
  part(p, (l) => l.blob([[190, 77], [202, 70], [218, 66], [240, 65], [266, 64], [266, 84], [236, 82], [212, 81]], (x, y) => (y < 68 ? ash : y > 77 ? coal : soot)), ink);
  part(p, (l) => l.rect(222, 36, 3, 32, fire).rect(243, 36, 3, 32, fire).rect(218, 41, 32, 2, fire).poly([[212, 29], [217, 31], [251, 31], [256, 29], [254, 35], [214, 35]], fire).rect(233, 35, 2, 6, fire).each((c, x, y) => (y > 32 && y < 36 || x === 224 || x === 245 || y === 42 ? red : y > 64 ? coal : c)), ink);
  for (const x of [213, 256]) part(p, (l) => l.rect(x - 1, 60, 3, 9, stone).rect(x - 3, 53, 7, 7, stone).rect(x - 1, 55, 3, 3, gold).rect(x - 4, 51, 9, 2, pale), ink);

  // A bridge of planks that goes this way and that, so that nothing bad can follow.
  for (const [x, y, n, d] of [[180, 77, 32, 3], [146, 82, 42, 4], [102, 88, 53, 5], [50, 95, 64, 6], [-6, 103, 70, 7]]) {
    for (const u of [x + 4, x + n - 6]) p.rect(u, y + d, 3, 8, ink);
    part(p, (l) => l.poly([[x + d * 0.5, y], [x + n, y], [x + n - d * 0.5, y + d], [x, y + d]], wood[4]).each((c, u, v) => (v === y ? wood[6] : v === y + (d >> 1) ? wood[2] : lights.some(([a, , r]) => Math.abs(u - a) < r) ? wood[5] : c)).rect(x, y + d, n - (d >> 1), 2, wood[1]), ink);
  }

  // Those who know the way, and those who do not.
  for (const [x, y, k] of [[36, 106, 1.4], [78, 98, 1.2], [124, 90, 1], [161, 84, 0.8]]) soul(p, x, y, k);
  for (const [x, y, r, f] of lights) flame(p, x, y, r, f, r > 5);

  // Reeds in front, and a frog who has seen it all before.
  const reed = (x, n, lean) => { part(p, (l) => l.curve([[x, 118], [x + lean * 0.3, 118 - n * 0.5], [x + lean, 118 - n]], stone), ink); part(p, (l) => l.rect(x + lean - 1, 118 - n - 6, 3, 9, wood[3]).rect(x + lean - 1, 118 - n - 6, 1, 9, wood[5]), ink); };
  const blade = (x, n, lean, c) => part(p, (l) => l.curve([[x, 118], [x + lean * 0.25, 118 - n * 0.6], [x + lean, 118 - n]], c, [3, 2, 1]), ink);
  for (const [x, n, d] of [[3, 34, 9], [226, 26, -9], [238, 32, 8], [252, 36, -6], [259, 26, -8]]) blade(x, n, d, soot);
  for (const [x, n, d] of [[8, 46, 1], [233, 37, 1], [246, 30, 2]]) reed(x, n, d);
  for (const [x, n, d] of [[0, 22, 12], [13, 18, 7], [230, 18, -10], [242, 20, 9], [256, 24, -9]]) blade(x, n, d, ash);
  for (const [x, y, r] of [[188, 103, 11], [212, 110, 9], [146, 109, 8], [108, 111, 7]]) part(p, (l) => l.oval(x, y, r, 2.6, soot).line([[x - r + 2, y - 1], [x + r - 4, y - 2]], ash), ink);
  part(p, (l) => l.oval(187, 97, 7, 5, stone).oval(183, 91, 2.4, 2.4, stone).oval(191, 91, 2.4, 2.4, stone).oval(180, 101, 3, 1.5, stone).oval(194, 101, 3, 1.5, stone).each((c, x, y) => (x > 191 || y > 100 ? ash : c)).oval(187, 99, 4, 2, pale), ink);
  p.rect(182, 91, 3, 1, ink).rect(190, 91, 3, 1, ink).curve([[182, 96], [187, 97], [192, 96]], ink);
  return p;
};
