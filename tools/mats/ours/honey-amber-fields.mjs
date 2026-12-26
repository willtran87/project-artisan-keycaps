// Our own: amber fields from the air, laid out like honeycomb, and the bees who approve.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Two bees high over amber fields that lie like honeycomb, with hedges, hay bales, a stream and a farm.';

const { abs, floor, max, round, sin, sqrt } = Math;
const gold = shades('#e8b52c'), rust = shades('#b17234'), cream = '#f4e4b0', ink = '#492e18', hedge = ['#3a2a12', '#4a3a16', '#5c4f1e', '#746726', '#8f8236'], sky = shades('#c4d4e4'), straw = shades('#d9c27c');

// The land lies flat under us: from a dot to a place on it, and back again.
const H = 175, F = 235, S = 38, land = (x, y) => [((x - 118) * H) / (y + 60), (H * F) / (y + 60)], seen = (X, Z) => { const t = (H * F) / Z; return [118 + (X * t) / H, t - 60]; };
/** Which six-sided field a place is in. */
function field(X, Z) {
  const q = ((sqrt(3) / 3) * X - Z / 3) / S, r = ((2 / 3) * Z) / S, s = -q - r;
  let [a, b, c] = [round(q), round(r), round(s)];
  const [i, j, k] = [abs(a - q), abs(b - r), abs(c - s)];
  if (i > j && i > k) a = -b - c; else if (j > k) b = -a - c;
  return [a, b];
}
const middle = (a, b) => [S * sqrt(3) * (a + b / 2), S * 1.5 * b];

/** A bee from the side. `k` is its size, `way` 1 when it flies to the right. */
function bee(p, x, y, k, way) {
  const at = (a, b) => [x + way * a * k, y + b * k], lean = -0.18 * way, spot = (l, a, b, rx, ry, c, turn = lean) => l.oval(...at(a, b), rx * k, ry * k, c, turn);
  // The far wing, then the body, then the near wing.
  part(p, (l) => spot(l, 1, -10.5, 3.6, 8, sky[4], 0.5 * way), ink);
  for (const [a, b] of [[-5, 6], [0, 8], [5, 7]]) p.line([at(a, b - 2), at(a - 1, b + 2), at(a - 3, b + 4)], ink, k > 1 ? 2 : 1);
  const tail = part(p, (l) => { spot(l, -8, 2, 10, 6.4, gold[4]); l.poly([at(-16, 1), at(-21, 5.5), at(-16, 6)], ink); }, ink);
  tail.each((c, i, j) => { const u = ((i - x) * way) / k - (j - y) / k * 0.18; return c === ink ? c : u < -14.5 || (u > -11.5 && u < -8) || (u > -5 && u < -1.6) ? (j < y - 1.8 * k && u < -4 ? '#6f4a2a' : ink) : j < y - 1.6 * k ? gold[6] : j > y + 4.6 * k ? gold[3] : c; });
  p.put(tail);
  const fur = part(p, (l) => spot(l, 3.5, 0, 6, 6, cream), ink);
  fur.each((c, i, j) => (c === ink ? c : j > y + 2.6 * k ? straw[3] : (i + j * 2) % 5 === 0 && j > y - 2 * k ? straw[4] : c)); p.put(fur);
  part(p, (l) => spot(l, 10.5, -0.6, 4, 4.2, gold[3]).each((c, i, j) => (j < y - 2.2 * k ? gold[5] : c)), ink);
  spot(p, 11.6, -1.2, 1.1, 1.7, ink, 0); p.dot(...at(11.4, -2.2), cream);
  p.curve([at(12, -4), at(14, -8), at(17, -8)], ink).curve([at(10, -5), at(11, -10), at(14, -11)], ink);
  part(p, (l) => spot(l, 5, 7.5, 2, 1.6, gold[5], 0), ink);
  const wing = part(p, (l) => spot(l, -4, -11, 4.4, 10, sky[5], -0.55 * way), ink);
  wing.each((c, i, j) => (c === ink ? c : (i - x) * way > (y - j) * -0.62 - 9.5 * k + 0.4 * k && (i - x) * way < (y - j) * -0.62 + 3.6 * k && abs((i - x) * way + 4 * k + (y - j - 11 * k) * 0.62) < 0.6 ? sky[3] : c)); p.put(wing);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[4], sky[5], '#e9e4cf', cream], (x, y) => y / 20, { soft: 0.6 }));
  for (const [x, y, n] of [[150, 9, 26], [58, 6, 20], [252, 7, 18]]) { p.oval(x, y, n, 2, '#fbf6e4').oval(x - n * 0.3, y - 3, n * 0.35, 3, '#fbf6e4').oval(x + n * 0.25, y - 2, n * 0.3, 2, '#fbf6e4').rect(x - n * 0.7, y + 3, n * 1.5, 1, '#fbf6e4'); }
  hills(p, 18, 5, 40, straw[4], 3);
  hills(p, 22, 3, 30, mix(straw[3], rust[4], 0.35), 6);

  // The fields. Each has its own crop, in rows that run its own way.
  const crops = [[gold[4], gold[5]], [rust[4], rust[3]], [cream, straw[5]], [gold[3], gold[4]], [straw[4], straw[3]], [rust[5], rust[4]], [gold[5], cream]], id = new Map();
  const cell = (x, y) => { const k = y * 1000 + x; if (!id.has(k)) id.set(k, field(...land(x, y))); return id.get(k); }, kind = (a, b) => (((a * 2 + b * 3) % 7) + 7) % 7;
  for (let y = 23; y < h; y++) for (let x = 0; x < w; x++) {
    const [a, b] = cell(x, y), [X, Z] = land(x, y), [mx, mz] = middle(a, b), c = crops[kind(a, b)], turn = (hash(a, b, 1, 1) * 3) | 0, row = turn === 0 ? X - mx : turn === 1 ? (X - mx) * 0.5 + (Z - mz) * 0.86 : (X - mx) * 0.5 - (Z - mz) * 0.86;
    const [r, u] = [cell(x + 1, y), cell(x, y + 1)], edge = r[0] !== a || r[1] !== b || u[0] !== a || u[1] !== b;
    p.dot(x, y, edge ? hedge[1] : y > 34 && floor(row / (y > 60 ? 4 : 6)) & 1 ? c[1] : c[0]);
  }
  // A stream that goes through the middle of it all, and a road beside a hedge.
  const water = Array.from({ length: 40 }, (_, i) => { const t = i / 39; return [104 + 26 * sin(t * 5.4) + t * 34, 22 + t * 96]; });
  p.line(water, hedge[2], [2, 5, 9, 13]).line(water, sky[4], [1, 3, 6, 9]).line(water.map(([x, y]) => [x - 1 - y / 60, y]), sky[6], [0.5, 1, 1.4, 2]);
  // Bushes along the hedges, small far off.
  for (let y = 26; y < h; y++) for (let x = 1; x < w - 1; x++) if (p.get(x, y) === hedge[1] && hash(x, y, 4, 4) < 0.1) { const r = 0.6 + (y - 20) / 42, near = y > 60; p.oval(x, y - r * 0.6, r * 1.2, r, hedge[near ? 1 : 2]).oval(x - r * 0.3, y - r * 0.9, r * 0.8, r * 0.6, hedge[4]); }

  // Hay bales in the cut fields.
  for (let b = 3; b < 10; b++) for (let a = -20; a < 14; a++) if ([2, 4].includes(kind(a, b))) for (let i = 0; i < 4; i++) {
    const [mx, mz] = middle(a, b), [x, y] = seen(mx + (i % 2 ? 13 : -13) + (i > 1 ? 7 : 0), mz + (i > 1 ? 13 : -11)).map(round), n = max(1, round((y - 14) / 24));
    if (y < 36 || y > h + 3 || abs(x - 118) > 160 || (x > 40 && x < 104 && y > 40 && y < 74) || [-6, -3, 0, 3, 6].some((d) => p.get(x + d, y) === sky[4])) continue;
    p.rect(x + 1, y, n + 3, max(1, n - 1), rust[2]).rect(x - n + 1, y - n, n * 2, n + 1, rust[4]).rect(x - n + 1, y - n, n * 2, 1, gold[6]);
  }
  // The farm: a house, a barn, and a silo with nothing but flowers for a neighbour.
  p.oval(74, 62, 25, 7, straw[4]).oval(74, 62, 23, 6, straw[5]);
  part(p, (l) => l.rect(56, 52, 15, 9, cream).poly([[54, 53], [58, 46], [69, 46], [73, 53]], sky[2]).line([[58, 46], [69, 46]], sky[5]).rect(62, 56, 3, 5, rust[2]).rect(58, 55, 2, 2, ink).rect(67, 55, 2, 2, ink).rect(66, 43, 2, 4, rust[3]), ink);
  part(p, (l) => l.poly([[77, 63], [77, 54], [83, 49], [89, 54], [89, 63]], rust[3]).poly([[83, 49], [89, 54], [98, 54], [93, 49]], sky[3]).rect(90, 55, 8, 8, rust[2]).rect(80, 57, 6, 6, ink).line([[80, 57], [85, 62]], rust[5]).line([[85, 57], [80, 62]], rust[5]), ink);
  part(p, (l) => l.rect(47, 49, 5, 13, sky[4]).rect(50, 49, 2, 13, sky[3]).oval(49, 49, 2.4, 2, sky[5]), ink);

  // The shadows go first over the corn, a good way below.
  const dark = (x, y, rx, ry) => { for (let j = floor(y - ry); j <= y + ry; j++) for (let i = floor(x - rx); i <= x + rx; i++) if (((i - x) / rx) ** 2 + ((j - y) / ry) ** 2 <= 1 && p.get(i, j)) p.dot(i, j, mix(p.get(i, j), ink, 0.35)); };
  dark(210, 105, 26, 5); dark(30, 98, 11, 2.5);
  bee(p, 210, 66, 1.9, -1);
  bee(p, 23, 40, 0.9, 1);
  return p;
};
