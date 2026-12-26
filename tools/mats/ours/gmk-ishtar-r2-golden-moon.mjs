// Our own: Ishtar's own animal, off duty, with her star over the city.
import { Pic, bands, hash } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A lion resting on a tiled wall, looking over a river to a stepped temple under a crescent moon and a star.';

const ink = '#140d10', black = '#1b191a', wine = ['#2a1417', '#471b1c', '#632a24', '#884835', '#a66742', '#c58a55'], gold = ['#7a5722', '#b98f2e', '#dcb450', '#f6dc8c', '#fff3c8'], lapis = ['#152c44', '#1f466a', '#33698f'];
const { cos, sin, PI, round, hypot } = Math;

/** A date palm. */
function palm(p, x, foot, high, dark, lit, edge) {
  part(p, (l) => l.curve([[x, foot], [x + 1, foot - high * 0.5], [x + 3, foot - high]], dark, high > 30 ? 3 : 1.4), edge);
  const [cx, cy] = [x + 3, foot - high], r = high * 0.42;
  part(p, (l) => { for (const [a, k] of [[-0.35, 1], [0.35, 1], [-1.05, 0.95], [1.05, 0.95], [-1.75, 0.9], [1.75, 0.9]]) { const tx = cx + r * k * sin(a * 1.05), ty = cy - r * k * cos(a) * 0.8 + r * 0.34; l.curve([[cx, cy], [cx + (tx - cx) * 0.55, Math.min(cy, ty) - r * 0.18], [tx, ty]], a < 0 ? lit : dark, high > 30 ? [3.4, 2.6, 1] : [2, 1]); } if (high > 30) l.oval(cx - 2, cy + 3, 2, 2.4, gold[1]).oval(cx + 3, cy + 3, 2, 2.4, gold[0]); }, edge);
}
/** An eight-petalled flower of glazed brick. */
function rosette(p, x, y, r) { for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI; p.oval(x + r * 0.66 * cos(a), y + r * 0.66 * sin(a), r * 0.26, r * 0.26, i % 2 ? gold[3] : gold[2]); } p.oval(x, y, r * 0.24, r * 0.24, wine[3]); }

export default (w, h) => {
  const glow = (x, y) => Math.max(0, 1 - hypot((x - 196) / 150, (y - 74) / 54));
  const p = new Pic(w, h, bands([black, wine[0], wine[1], wine[1], wine[2], wine[3], wine[4], wine[5], gold[2]], (x, y) => y / 74 * 0.42 + glow(x, y) * 0.62, { soft: 0.6 }));
  stars(p, 90, [gold[2], gold[4], wine[4]], 19, (x, y) => y < 50 && glow(x, y) < 0.42);

  // The moon on its back, as it lies in that country, and her star next to it.
  const mx = 128, my = 26;
  for (let y = my - 18; y < my + 20; y++) for (let x = mx - 20; x < mx + 20; x++) { const d = hypot(x - mx, y - my), e = hypot(x - mx - 3, y - my + 7); if (d < 17 && e > 15.4) p.dot(x, y, d > 15.8 || e < 16.3 ? gold[1] : x - mx + (y - my) * 0.4 < 5 ? gold[3] : gold[2]); else if (d < 17 && d > 16) p.dot(x, y, wine[2]); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI, r = i % 2 ? 6 : 11; p.poly([[205 + r * cos(a), 16 + r * sin(a)], [205 + 2.4 * cos(a + 0.8), 16 + 2.4 * sin(a + 0.8)], [205 + 2.4 * cos(a - 0.8), 16 + 2.4 * sin(a - 0.8)]], i % 2 ? gold[2] : gold[3]); }
  p.oval(205, 16, 2.4, 2.4, gold[4]);

  // The far bank: low houses, the wall with its teeth, and the stepped temple.
  const step = (x0, x1, y, high) => { p.rect(x0, y, x1 - x0, high, wine[3]).rect(x0, y, x1 - x0, 1, wine[5]).rect(round(x0 + (x1 - x0) * 0.64), y + 1, round((x1 - x0) * 0.36), high - 1, wine[2]); for (let x = x0 + 4; x < x1 - 2; x += 6) p.rect(x, y + 3, 1, high - 3, x > x0 + (x1 - x0) * 0.64 ? wine[1] : wine[2]); p.rect(x0 - 1, y, 1, high, wine[1]).rect(x1, y, 1, high, wine[0]).rect(x0, y - 1, x1 - x0, 1, wine[0]); };
  for (const [x, y, n, k] of [[104, 72, 14, 9], [117, 69, 11, 12], [127, 73, 15, 8], [141, 68, 10, 13], [240, 70, 14, 11], [252, 66, 12, 15]]) p.rect(x, y, n, k, wine[2]).rect(x, y, n, 1, wine[3]).rect(x + n - 1, y, 1, k, wine[1]).rect(x + 3, y + 3, 2, 3, (x * 7) % 3 ? gold[3] : wine[0]).rect(x + 7, y + 4, 2, 2, wine[0]);
  step(152, 240, 66, 15); step(162, 230, 54, 12); step(172, 220, 43, 11); step(181, 211, 34, 9);
  part(p, (l) => l.rect(188, 26, 16, 8, lapis[1]).rect(188, 26, 16, 1, lapis[2]).rect(194, 28, 4, 6, gold[4]).rect(187, 24, 3, 2, lapis[2]).rect(192, 24, 3, 2, lapis[2]).rect(197, 24, 3, 2, lapis[2]).rect(202, 24, 3, 2, lapis[1]), wine[0]);
  // The stair up the middle, with a fire at every landing.
  p.poly([[193, 34], [199, 34], [205, 81], [187, 81]], wine[4]); for (let y = 36; y < 81; y += 2) p.rect(193 - (y - 34) * 0.13, y, 6 + (y - 34) * 0.26, 1, wine[2]); p.line([[193, 34], [187, 81]], wine[0]).line([[199, 34], [205, 81]], wine[0]);
  for (const [x, y] of [[176, 42], [216, 42], [166, 53], [226, 53], [156, 65], [236, 65]]) p.rect(x, y - 2, 2, 2, wine[0]).rect(x, y - 5, 2, 3, gold[3]).dot(x, y - 6, gold[2]);
  // Palms along the water, and the quay.
  for (const [x, n] of [[110, 17], [122, 13], [146, 20], [158, 13], [232, 14], [246, 21], [256, 15]]) palm(p, x, 82, n, wine[0], wine[1]);
  p.rect(0, 81, w, 2, wine[1]).rect(0, 81, w, 1, wine[3]);

  // The river, with all of it upside down.
  p.rect(0, 83, w, 32, bands([wine[2], wine[3], wine[2], wine[1]], (x, y) => (y - 83) / 18, { soft: 0.7 }));
  for (let y = 83; y < 101; y++) { const n = 5 + 4 * hash(y, 1, 1, 6) + (y - 83) * 0.5; p.rect(196 - n + 2 * sin(y * 1.9), y, n * 2, 1, y % 3 ? gold[1] : gold[2]); if (y % 2) p.rect(196 - n * 0.4, y, n * 0.8, 1, gold[3]).rect(128 - 5 + 3 * sin(y), y, 8, 1, y % 4 === 1 ? gold[1] : wine[4]); }
  glints(p, 84, 100, [wine[4], wine[1], gold[0]], 4, { n: 90, x0: 96 });
  // Two boats of reeds, home late.
  for (const [x, y, k, f] of [[116, 86, 0.6, -1], [154, 92, 1.1, 1]]) {
    const X = (u) => x + u * k * f, Y = (v) => y - v * k;
    p.rect(x - 14 * k, y + 3, 28 * k, 1, wine[0]);
    part(p, (l) => l.blob([[X(-17), Y(10)], [X(-13), Y(3)], [X(0), Y(1)], [X(13), Y(3)], [X(17), Y(10)], [X(14), Y(-1)], [X(0), Y(-3)], [X(-14), Y(-1)]], wine[4]).each((c, a, b) => (b > y ? wine[3] : c)), ink);
    for (const u of [-9, -3, 3, 9]) p.rect(X(u), Y(1.6), 1, 4 * k, wine[1]);
    part(p, (l) => l.rect(X(-4) - 1, Y(9), 4 * k, 7 * k, wine[1]).oval(X(-3) - 0.5, Y(11), 1.6 * k, 1.6 * k, wine[3]).line([[X(-1), Y(7)], [X(-9), Y(16)]], wine[5]).line([[X(-1), Y(7)], [X(4), Y(-1)]], wine[5]), ink);
    part(p, (l) => l.rect(X(9), Y(8), 2, 3, gold[3]), ink);
  }

  // The wall on our side: glazed bricks with a row of flowers.
  p.rect(0, 100, w, 15, lapis[1]).rect(0, 99, w, 1, ink).rect(0, 100, w, 2, wine[5]).rect(0, 102, w, 1, wine[2]).rect(0, 103, w, 1, ink).rect(0, 113, w, 2, gold[1]).rect(0, 112, w, 1, ink);
  for (let x = 4; x < w; x += 1) for (const [y, o] of [[106, 0], [109, 4]]) if ((x + o) % 9 === 0) p.rect(x, y, 1, 3, lapis[0]);
  p.rect(0, 106, w, 1, lapis[0]).rect(0, 109, w, 1, lapis[0]);
  for (let i = 0; i < 17; i++) { const x = 6 + i * 15.5; p.oval(x, 108, 5, 4, lapis[0]); rosette(p, x, 108, 5); }

  // The lion: hindquarters, back, forelegs along the wall, then the mane and the face.
  p.oval(56, 100, 50, 1.4, wine[1]);
  const fur = (l, low) => l.each((c, x, y) => (c === ink ? c : l.get(x, y - 1) === ink || l.get(x, y - 2) === ink || l.get(x - 1, y) === ink ? gold[2] : low(x, y) ? gold[0] : c));
  const body = part(p, (l) => l.blob([[8, 90], [10, 76], [20, 68], [36, 67], [54, 64], [70, 60], [82, 68], [84, 88], [76, 98], [30, 99], [12, 98]], gold[1]), ink);
  p.put(fur(body, (x, y) => y > 91 + 3 * sin(x / 8)));
  const paw = (pts, wide) => { const l = part(p, (l) => l.line(pts, gold[1], wide), ink); p.put(fur(l, (x, y) => l.get(x, y + 1) === ink)); };
  paw([[74, 88], [88, 95], [106, 96]], [12, 8, 7]);
  const hip = part(p, (l) => l.blob([[10, 88], [15, 77], [27, 74], [38, 81], [41, 92], [34, 99], [14, 99]], gold[1]), ink); p.put(fur(hip, (x, y) => x + y > 124));
  paw([[28, 97], [40, 97], [50, 97]], [6, 6, 6]);
  paw([[70, 88], [80, 96], [97, 97]], [13, 8, 7]);
  for (const [x, y] of [[98, 97], [101, 97], [107, 96], [51, 97], [48, 97]]) p.rect(x, y, 1, 3, wine[1]);
  for (const [x, y] of [[44, 74], [50, 78], [58, 73], [46, 84], [56, 86]]) p.line([[x, y], [x + 4, y + 1]], gold[0]);
  part(p, (l) => l.curve([[9, 92], [2, 96], [3, 104], [8, 109]], gold[1], 3), ink);
  part(p, (l) => l.blob([[6, 107], [11, 106], [14, 111], [10, 115], [6, 112]], wine[2]), ink);
  // The mane is locks, one row over the next.
  const mane = part(p, (l) => { for (const [n, r, c] of [[17, 1, wine[2]], [14, 0.78, wine[3]], [11, 0.55, wine[4]]]) for (let i = 0; i < n; i++) { const a = 0.55 + (i / (n - 1)) * 4.9, R = (a > 1 && a < 2.6 ? 31 : 23) * r, x = 80, y = 56; l.poly([[x + R * cos(a), y + R * sin(a)], [x + R * 0.62 * cos(a + 0.36), y + R * 0.62 * sin(a + 0.36)], [x, y], [x + R * 0.62 * cos(a - 0.3), y + R * 0.62 * sin(a - 0.3)]], c); } }, ink);
  p.put(mane);
  part(p, (l) => l.oval(76, 42, 4, 4.4, gold[1]).oval(77, 43, 2, 2.6, wine[2]), ink);
  const face = part(p, (l) => l.blob([[79, 46], [87, 42], [93, 46], [97, 52], [104, 56], [105, 61], [101, 66], [92, 69], [83, 67], [78, 58]], gold[1]), ink);
  p.put(fur(face, (x, y) => y > 63 || x < 81));
  p.blob([[96, 57], [103, 56], [105, 61], [101, 65], [94, 64]], gold[3]).poly([[101, 53], [106, 56], [105, 59], [101, 57]], wine[1]).line([[104, 59], [101, 62], [96, 62]], wine[1]).line([[93, 50], [97, 54], [100, 56]], gold[2]);
  p.rect(89, 51, 4, 1, ink).rect(90, 52, 3, 1, gold[4]).dot(92, 52, ink).line([[87, 48], [93, 49]], gold[0]).dots([[97, 60], [99, 59], [98, 61]], wine[2]).blob([[90, 67], [100, 66], [96, 73]], wine[3]);

  // On the right, a bowl of pomegranates nobody has guarded.
  part(p, (l) => l.poly([[227, 93], [251, 93], [246, 99], [232, 99]], wine[3]).rect(227, 93, 24, 1, wine[5]), ink);
  for (const [x, y] of [[232, 90], [239, 89], [246, 90], [236, 85], [243, 85]]) { part(p, (l) => l.oval(x, y, 3, 3, '#a8402f').rect(x - 1, y - 4, 2, 1, gold[1]), ink); p.rect(x - 2, y - 2, 2, 1, '#d8704a'); }
  return p;
};
