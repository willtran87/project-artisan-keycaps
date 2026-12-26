// Our own: three musk oxen and a calf, waiting for the wind to finish.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Musk oxen standing close together in blowing snow, with a calf between them and a ptarmigan on one back.';

const { min, round, sin } = Math;
const pale = '#b8c4da', blue = '#7697ad', white = '#e8e6e4', bright = '#f7f6f3', dark = '#2a3345', ink = '#171d2a', ice = ['#4f6d86', '#6384a0', blue, '#97afc4', pale, '#ced6e3'], coat = ['#1f2635', dark, '#3b465b', '#536079', '#8391a6'], horn = ['#a58f78', '#cdbb9f', '#e9dfc9'];

export default (w, h) => {
  const p = new Pic(w, h, bands([ice[3], ice[3], pale, ice[5], white], (x, y) => y / 60 + 0.03 * sin(x / 30), { soft: 0.6 }));
  // Old worn mountains, a long way off.
  const peak = (x, top, foot, left, right, c, seed) => {
    for (let y = top; y < foot; y++) {
      const d = y - top, t = d / (foot - top), jag = (k) => (noise(d / 5, seed * 3 + k, seed) - 0.5) * 6 * min(1, t * 5), a = round(x - left * t ** 0.85 + jag(1)), b = round(x + right * t ** 0.85 + jag(2)), spine = x + 6 * sin(d / 8 + seed) * min(1, t * 3) + d * 0.3;
      for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 6, d / 9, seed + (lit ? 1 : 2)); p.dot(u, y, lit ? (rib > 0.6 ? c[1] : c[0]) : rib > 0.58 ? c[2] : c[3]); }
    }
  };
  peak(14, 32, 74, 60, 62, [white, pale, ice[3], ice[2]], 4); peak(84, 40, 74, 50, 56, [white, pale, ice[3], ice[2]], 7); peak(236, 26, 74, 84, 60, [bright, pale, ice[3], ice[2]], 11); peak(160, 38, 74, 56, 60, [white, pale, ice[3], ice[2]], 2);
  // Snow, blown into long soft steps.
  p.rect(0, 70, w, h, ice[5]);
  for (let k = 0; k < 6; k++) for (let x = 0; x < w; x++) { const y = round(72 + k * 7.6 + (3 + k * 0.5) * sin(x / (30 + k * 5) + k * 2.1) + 1.2 * sin(x / 11 + k)); for (let j = y; j < h; j++) p.dot(x, j, j - y < 2 ? bright : j - y < 5 ? white : j - y < 7 && (x + j) % 2 ? white : ice[5]); if ((x + k * 20) % 74 < 40) p.dot(x, y - 1, pale); }

  // A musk ox from the side, looking left. (x, y) is its top left corner and it is about 84 by 58.
  const ox = (x, y, flip) => {
    const l = p.layer(), at = (list) => list.map(([a, b]) => [flip ? x + 84 - a : x + a, y + b]), X = (u) => (flip ? x + 84 - u : u - x);
    for (const [a, c] of [[24, 0], [34, 1], [62, 0], [71, 1]]) l.poly(at([[a, 44], [a + 6, 44], [a + 5, 58], [a, 58]]), coat[3 + c]).poly(at([[a - 1, 56], [a + 6, 56], [a + 6, 59], [a - 1, 59]]), ink);
    l.outline(ink);
    const hair = part(l, (q) => { q.blob(at([[12, 18], [18, 6], [28, 1], [38, 5], [52, 9], [68, 8], [78, 15], [82, 28], [81, 42], [70, 47], [44, 48], [24, 48], [14, 40]]), coat[2]); for (let a = 15; a < 80; a += 6) q.poly(at([[a - 1, 42], [a + 7, 42], [a + 4 + (a % 4), 51 + (a * 7) % 4]]), coat[2]); }, ink);
    hair.each((c, u, v) => {
      if (c === ink) return c; const a = X(u), b = v - y, strand = noise((a + b * 0.22) / 2.4, b / 13, 5);
      if (b < 24 + 3 * sin(a / 5) && a > 38 && a < 60 && b > 8) return strand > 0.55 ? coat[4] : coat[3];
      return b > 35 + 3 * sin(a / 6) ? (strand > 0.55 ? coat[1] : coat[0]) : b < 14 ? (strand > 0.5 ? coat[3] : coat[2]) : strand > 0.62 ? coat[3] : strand > 0.36 ? coat[2] : coat[1];
    });
    l.put(hair);
    const face = part(l, (q) => q.blob(at([[4, 18], [12, 11], [22, 13], [25, 24], [18, 36], [10, 42], [3, 40], [2, 30]]), coat[1]), ink);
    face.each((c, u, v) => (c === ink ? c : v - y > 34 ? (v - y > 38 ? coat[3] : coat[2]) : X(u) < 7 ? coat[2] : c)); l.put(face);
    l.poly(at([[7, 21], [11, 21], [11, 24], [7, 24]]), ink).poly(at([[8, 21], [9, 21], [9, 22], [8, 22]]), bright).poly(at([[2, 36], [4, 36], [4, 38], [2, 38]]), ink).line(at([[4, 41], [9, 40]]), ink);
    part(l, (q) => q.curve(at([[12, 11], [18, 13], [21, 21], [18, 29], [11, 33], [4, 31], [1, 25]]), horn[1], [7, 7, 5, 4, 3, 1.4]).curve(at([[11, 10], [17, 11], [20, 18]]), horn[2], [2, 2, 1]).curve(at([[17, 31], [11, 34], [6, 33]]), horn[0]), ink);
    // Snow that has settled along its back.
    for (const [a, b, n] of [[24, 2, 11], [48, 8, 14], [66, 8, 8]]) l.poly(at([[a, b], [a + 2, b - 2], [a + n - 2, b - 2], [a + n, b + 1], [a + n - 3, b + 3], [a + 3, b + 3]]), bright);
    p.put(l);
  };
  // The one in the middle looks straight at us.
  part(p, (l) => { for (const x of [113, 122, 136, 145]) l.rect(x, 84, 6, 14, coat[3]).rect(x - 1, 95, 8, 3, ink); }, ink);
  const front = part(p, (l) => { l.blob([[106, 62], [109, 44], [120, 36], [132, 34], [144, 36], [154, 45], [157, 62], [156, 88], [107, 88]], coat[2]); for (let x = 108; x < 154; x += 6) l.poly([[x - 1, 84], [x + 7, 84], [x + 3, 91 + (x * 5) % 4]], coat[2]); }, ink);
  front.each((c, x, y) => { if (c === ink) return c; const n = noise((x + (x > 131 ? -y : y) * 0.18) / 2.6, y / 14, 8); return y > 76 + 3 * sin(x / 6) ? (n > 0.55 ? coat[1] : coat[0]) : y < 48 ? (n > 0.5 ? coat[4] : coat[3]) : n > 0.6 ? coat[3] : n > 0.36 ? coat[2] : coat[1]; }); p.put(front);
  const face = part(p, (l) => l.blob([[119, 52], [131, 48], [143, 52], [143, 66], [139, 80], [131, 84], [123, 80], [119, 66]], coat[1]), ink);
  face.each((c, x, y) => (c === ink ? c : y > 74 ? (y > 79 ? coat[4] : coat[3]) : x > 139 ? coat[0] : x < 122 ? coat[2] : c)); p.put(face);
  for (const s of [-1, 1]) {
    part(p, (l) => l.curve([[131 + s * 4, 52], [131 + s * 12, 53], [131 + s * 17, 61], [131 + s * 18, 71], [131 + s * 23, 75], [131 + s * 27, 70]], horn[s < 0 ? 1 : 1], [8, 7, 5, 4, 3, 1.4]).curve([[131 + s * 4, 50], [131 + s * 11, 51]], horn[2], 2), ink);
    p.rect(131 + s * 7 - 1, 62, 3, 3, ink).dot(131 + s * 7 - 1, 62, bright).rect(131 + s * 3, 78, 2, 2, ink);
  }
  p.poly([[114, 40], [122, 34], [134, 32], [146, 36], [150, 41], [142, 39], [132, 41], [122, 40]], bright);
  ox(6, 37, false); ox(170, 39, true);

  // The calf, in the warm place.
  part(p, (l) => l.rect(97, 92, 4, 9, coat[3]).rect(110, 92, 4, 9, coat[3]).rect(96, 99, 6, 2, ink).rect(109, 99, 6, 2, ink), ink);
  const calf = part(p, (l) => l.blob([[93, 84], [95, 75], [102, 72], [112, 73], [118, 80], [117, 93], [112, 97], [97, 97], [93, 93]], coat[3]), ink);
  calf.each((c, x, y) => (c === ink ? c : y > 91 ? coat[1] : noise(x / 2, y / 8, 4) > 0.55 ? coat[2] : x < 98 ? coat[4] : c)); p.put(calf);
  part(p, (l) => l.oval(94, 74, 2, 3, coat[2]).oval(109, 74, 2, 3, coat[2]).blob([[96, 73], [102, 70], [108, 73], [108, 82], [102, 88], [96, 82]], coat[2]).rect(99, 83, 7, 4, coat[4]), ink);
  p.rect(98, 77, 2, 2, ink).rect(104, 77, 2, 2, ink).dot(98, 77, bright).dot(104, 77, bright).dot(100, 85, ink).dot(104, 85, ink);

  // A ptarmigan has found the best seat.
  part(p, (l) => l.blob([[193, 45], [189, 38], [193, 33], [201, 33], [206, 28], [211, 28], [213, 32], [211, 40], [205, 46]], bright).each((c, x, y) => (y > 41 || x < 193 ? ice[5] : c)).rect(186, 36, 5, 3, white), ink);
  p.rect(209, 31, 2, 2, ink).line([[208, 29], [210, 29]], '#c4574f').rect(213, 32, 2, 1, ink).curve([[196, 38], [200, 41], [205, 39]], pale);

  // Loose snow over their feet, and the wind carrying more of it.
  for (let x = 0; x < w; x++) { const y = round(94 + 2 * sin(x / 15 + 1) + 1.4 * sin(x / 6)); for (let j = y; j < 104; j++) p.dot(x, j, j - y < 2 ? bright : j - y < 6 || (j - y < 8 && (x + j) % 2) ? white : ice[5]); }
  for (let i = 0; i < 54; i++) { const x = hash(i, 1, 5, 1) * 280 - 20, y = 4 + (i % 27) * 4 + hash(i, 2, 5, 1) * 3, n = 7 + hash(i, 3, 5, 1) * 16; if (y > 48 && y < 84 && ((x + n > 90 && x < 146) || x < 32 || x + n > 226)) continue; for (let k = 0; k < n; k++) p.dot(x + k, y + k * 0.16, bright); }
  return p;
};
