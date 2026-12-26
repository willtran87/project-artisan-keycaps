// Our own: the mountain is only here upside down, and a rowing boat is about to spoil it.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two people rowing across the upside down reflection of a snowy mountain, seen from under red maples.';

const { abs, cos, max, round, sin } = Math;
const deep = '#22566b', teal = '#2a8084', red = '#7a2932', cream = '#d6cdc0', sea = ['#12303f', '#1a4256', deep, '#266b78', teal, '#4f9d9c', '#86bdb6'], maple = ['#4a1a26', red, '#a03a3a', '#c4573f', '#dd8350'], white = '#efe9de', ink = '#10222e', wood = ['#4c2f2c', '#7b4f3d', '#a8754f', '#c99a6c'];

/** A maple leaf with its stalk at (x, y), `r` long, pointing along `a`. */
function leaf(p, x, y, r, a, c) {
  const pts = [[0, 0.1], [2.5, 0.42], [2.05, 0.3], [1.25, 0.86], [0.85, 0.42], [0.6, 0.55], [0.35, 0.5], [0, 1], [-0.35, 0.5], [-0.6, 0.55], [-0.85, 0.42], [-1.25, 0.86], [-2.05, 0.3], [-2.5, 0.42]].map(([t, k]) => [x + r * 0.35 * cos(a) + r * k * cos(a + t), y + r * 0.35 * sin(a) + r * k * sin(a + t)]);
  part(p, (l) => { l.poly(pts, c[1]).each((v, u, t) => ((u - x) * -sin(a) + (t - y) * cos(a) > 0.6 ? c[0] : v)); for (const t of [0, 1.25, -1.25]) l.line([[x, y], [x + r * 0.35 * cos(a) + r * 0.66 * cos(a + t), y + r * 0.35 * sin(a) + r * 0.66 * sin(a + t)]], c[2]); }, ink);
}

export default (w, h) => {
  // The sky, lying in the water: pale by the far shore and deeper towards us.
  const p = new Pic(w, h, bands([sea[6], sea[5], teal, sea[3], deep, sea[1]], (x, y) => (y - 12) / 100, { soft: 0.5 }));
  const shore = 13;
  // The mountain, tip down. Each line of water carries its piece of it a little to one side.
  const mx = 92, tip = 99, wide = (y) => 6 + 116 * max(0, (tip - y) / (tip - shore)) ** 1.5;
  for (let y = shore; y < tip; y++) {
    const off = round(sin(y * 1.7) * (0.6 + (y - shore) / 30) + 1.6 * sin(y / 5)), r = wide(y);
    for (let x = round(mx - r); x <= mx + r; x++) {
      const u = (x - mx) / r, up = tip - y, tooth = 30 + 15 * abs(((u * 3.3 + 9.2) % 1) * 2 - 1), dark = u > 0.16 + 0.1 * sin(y / 4), rib = noise(u * 9 + 20, up / 24, 2);
      if (up < 3 && abs(x - mx) < 3) continue;
      p.dot(x + off, y, up < tooth ? (dark ? '#a9bcb6' : cream) : dark ? sea[1] : rib > 0.6 ? sea[3] : deep);
    }
  }
  // Red hills on their heads at the far side, and the real shore above them.
  for (let x = 0; x < w; x++) { const n = round(9 + 6 * sin(x / 33 + 1) + 9 * max(0, (x - 176) / 84) + 3 * sin(x / 9)), off = round(sin(x / 5)); for (let y = shore; y < shore + n; y++) if (y - shore < n - 3 || (y + off) % 2) p.dot(x, y, y - shore > n * 0.55 ? maple[1] : maple[0]); }
  for (let x = 0; x < w; x++) { const y = round(4 - 3 * sin(x / 33 + 1) - 5 * max(0, (x - 176) / 84) - 1.5 * abs(sin(x / 4))); for (let j = max(0, y); j < shore; j++) p.dot(x, j, j - y < 2 ? maple[3] : j - y < 5 ? maple[2] : maple[1]); if (y > 0) for (let j = 0; j < y; j++) p.dot(x, j, sea[6]); }
  for (let x = 1; x < w; x += 5) p.poly([[x, 5 + hash(x, 1, 1, 1) * 4], [x + 2.5, shore], [x - 2.5, shore]], x % 3 ? sea[1] : sea[0]);
  p.rect(0, shore, w, 1, cream).rect(0, shore + 1, w, 1, sea[0]);
  // Ripples: level strokes, longer the nearer they are.
  for (let i = 0; i < 88; i++) { const t = hash(i, 2, 9, 1), y = round(shore + 4 + t * 96), n = 3 + round(t * 11 * hash(i, 3, 9, 1)), x = round(hash(i, 1, 9, 1) * w); for (let k = 0; k < n; k++) { const c = p.get(x + k, y); p.dot(x + k, y, c === cream || c === '#a9bcb6' ? sea[5] : y < 40 ? sea[5] : i % 3 ? sea[3] : teal); } }

  // The boat and the long V it leaves behind it.
  for (const [a, b, y] of [[196, 236, 84], [204, 250, 88], [214, 262, 93], [200, 226, 80], [222, 262, 99], [118, 134, 86], [108, 128, 90], [98, 120, 95]]) p.line([[a, y], [b, y]], sea[6]).line([[a + 6, y + 1], [b - 4, y + 1]], sea[4]);
  p.oval(164, 88, 40, 4, sea[0]);
  part(p, (l) => l.line([[170, 72], [196, 88]], wood[3], 2).line([[193, 86], [201, 91]], wood[2], 4), ink);
  // One rows, the other holds the hat and gives directions.
  part(p, (l) => l.blob([[166, 80], [165, 68], [169, 61], [176, 61], [180, 68], [180, 80]], maple[3]).each((c, x) => (x < 169 ? maple[4] : x > 176 ? maple[2] : c)), ink);
  part(p, (l) => l.oval(172, 55, 5, 5, '#e0b797').each((c, x, y) => (y < 53 || x > 174 ? '#3a2529' : c)), ink);
  p.dot(169, 56, ink);
  part(p, (l) => l.line([[172, 66], [165, 71], [158, 72]], maple[4], 4).rect(156, 71, 3, 3, '#e0b797'), ink);
  part(p, (l) => l.blob([[136, 80], [135, 70], [139, 64], [145, 64], [149, 70], [150, 80]], cream).each((c, x) => (x < 139 ? white : x > 146 ? '#a9bcb6' : c)), ink);
  part(p, (l) => l.oval(143, 58, 5, 5, '#e0b797').each((c, x, y) => (x < 141 && y > 54 ? '#3a2529' : c)), ink);
  p.dot(146, 58, ink).dot(146, 61, maple[2]);
  part(p, (l) => l.blob([[133, 55], [138, 50], [148, 50], [153, 55], [143, 57]], '#dcb873').rect(138, 53, 11, 2, red), ink);
  part(p, (l) => l.line([[139, 68], [133, 62], [136, 55]], cream, 3), ink);
  part(p, (l) => l.line([[158, 72], [139, 88]], wood[3], 2).line([[142, 86], [134, 92]], wood[2], 4), ink);
  const hull = part(p, (l) => l.blob([[120, 73], [132, 78], [156, 80], [184, 79], [203, 74], [199, 85], [188, 91], [136, 91], [125, 84]], wood[2]), ink);
  hull.each((c, x, y) => (c === ink ? c : y > 87 ? wood[0] : y > 83 ? wood[1] : y < 81 ? wood[3] : c)); p.put(hull);
  p.line([[123, 76], [134, 80], [158, 82], [184, 81], [200, 77]], wood[0]);
  for (const [a, y, n] of [[126, 92, 30], [168, 92, 34], [140, 94, 52]]) p.rect(a, y, n, 1, white);

  // Maples lean in from both sides, and drop a few.
  const red3 = [[maple[0], maple[1], maple[2]], [maple[1], maple[2], maple[3]], [maple[2], maple[3], maple[4]]];
  part(p, (l) => l.curve([[264, 34], [246, 26], [226, 24], [208, 30]], wood[0], [5, 3, 1]).curve([[246, 26], [236, 14], [222, 8]], wood[0], [3, 1]).curve([[-4, 78], [14, 84], [28, 96], [34, 106]], wood[0], [6, 4, 1]).curve([[14, 84], [28, 82], [40, 86]], wood[0], [3, 1]), ink);
  for (const [x, y, r, a, k] of [[222, 8, 9, 2.8, 0], [236, 15, 10, 1.9, 1], [250, 8, 10, 1.6, 0], [210, 29, 10, 2.4, 2], [224, 25, 11, 1.5, 1], [238, 28, 12, 1.3, 2], [252, 30, 12, 1.9, 1], [257, 46, 10, 1.4, 0], [228, 10, 8, -2.6, 2]]) leaf(p, x, y, r, a, red3[k]);
  for (const [x, y, r, a, k] of [[4, 82, 11, 1.4, 0], [14, 84, 12, -1.2, 1], [40, 86, 11, 0.1, 2], [28, 83, 10, -1, 0], [22, 92, 11, 2.2, 1], [34, 105, 11, 0.6, 1], [30, 97, 10, 0.3, 0], [12, 100, 11, 1.2, 2]]) leaf(p, x, y, r, a, red3[k]);
  for (const [x, y, r, a, k] of [[74, 104, 7, 0.4, 1], [62, 62, 6, 2.6, 2], [228, 72, 6, 0.8, 1], [112, 107, 6, -0.6, 2]]) { p.rect(round(x - r), y + 5, r * 2 + 2, 1, sea[5]); leaf(p, x, y, r, a, red3[k]); }
  return p;
};
