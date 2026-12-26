// Our own: the two pillars at the end of the old world, and a ship that sails on.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A small ship sailing out between two giant pillars, and a sea serpent that makes room for it.';

const t = ['#0c3a3f', '#145257', '#1f7377', '#29979b', '#3cb2b6', '#6fcac9', '#a9dedb', '#d3eceb', '#f7faf9'], coral = ['#8e2f38', '#c94b49', '#e9755f'], ink = '#08292e', wood = ['#5a3b34', '#8a5f48', '#b98a62'];

/** A fluted column with a ribbon wound round it. `k` is its size: 1 for a shaft of 20 dots. */
function pillar(p, x, top, foot, k, tone) {
  const r = 10 * k;
  part(p, (l) => {
    l.rect(x - r, top, r * 2, foot - top, tone[3]);
    for (let u = 0; u < r * 2; u++) { const c = u < r * 0.35 ? tone[3] : u < r * 0.9 ? tone[4] : u < r * 1.3 ? tone[3] : u < r * 1.7 ? tone[2] : tone[1]; l.rect(x - r + u, top, 1, foot - top, u % Math.round(4 * k) === 0 ? tone[Math.max(0, tone.indexOf(c) - 1)] : c); }
  }, tone[0]);
  // Capital and base: rings and square slabs, the scrolls at each end.
  part(p, (l) => l.rect(x - r - 2 * k, top - 3 * k, r * 2 + 4 * k, 3 * k, tone[4]).rect(x + r * 0.3, top - 3 * k, r * 0.7 + 2 * k, 3 * k, tone[2]).rect(x - r - 5 * k, top - 9 * k, r * 2 + 10 * k, 4 * k, tone[5]).rect(x + r * 0.3, top - 9 * k, r * 0.7 + 5 * k, 4 * k, tone[3]).rect(x - r - 5 * k, top - 9 * k, r * 2 + 10 * k, 1, tone[5]).rect(x - r - 2 * k, top - 5 * k, r * 2 + 4 * k, 2 * k, tone[3]), tone[0]);
  for (const s of [-1, 1]) part(p, (l) => l.oval(x + s * (r + 2.5 * k), top - 3 * k, 3 * k, 3 * k, s < 0 ? tone[4] : tone[2]).oval(x + s * (r + 2.5 * k), top - 3 * k, k, k, tone[1]), tone[0]);
  part(p, (l) => l.rect(x - r - 2 * k, foot - 2 * k, r * 2 + 4 * k, 3 * k, tone[4]).rect(x + r * 0.3, foot - 2 * k, r * 0.7 + 2 * k, 3 * k, tone[2]).rect(x - r - 5 * k, foot + k, r * 2 + 10 * k, 5 * k, tone[4]).rect(x - r - 5 * k, foot + k, r * 2 + 10 * k, 1, tone[5]).rect(x + r * 0.3, foot + k + 1, r * 0.7 + 5 * k, 5 * k - 1, tone[2]), tone[0]);
  // The ribbon goes round the front twice, and its end flies off to the right.
  const y0 = top + (foot - top) * 0.86, y1 = top + (foot - top) * 0.42, e = Math.ceil(r + k);
  part(p, (l) => l.blob([[x + e - 2, y1 - 9 * k], [x + e + 7 * k, y1 - 14 * k], [x + e + 13 * k, y1 - 9 * k], [x + e + 21 * k, y1 - 12 * k], [x + e + 18 * k, y1 - 7 * k], [x + e + 20 * k, y1 - 3 * k], [x + e + 12 * k, y1], [x + e + 6 * k, y1 - 5 * k], [x + e - 2, y1]], (u) => (u < x + e + 6 * k ? coral[0] : u < x + e + 13 * k ? coral[2] : coral[1])), ink);
  for (const y of [y0, y1]) for (let u = -e; u <= e; u++) { const v = Math.round(y - (u / r) * 7 * k + 3 * k * Math.sqrt(Math.max(0, 1 - (u / e) ** 2))), n = Math.round(8 * k); p.rect(x + u, v - n, 1, n, u < -r * 0.3 ? coral[2] : u < r * 0.55 ? coral[1] : coral[0]).dot(x + u, v - n, ink).dot(x + u, v, ink); if (Math.abs(u) === e) p.rect(x + u, v - n, 1, n, ink); }
}

/** Rocks at the foot of a pillar, lit from the left, with foam round them. */
function rocks(p, x, foot, wide, high, tone, seed) {
  p.oval(x, foot, wide * 0.62, 3, t[7]);
  for (let i = 0; i < 6; i++) { const a = x + ((i * 0.37) % 1 - 0.42) * wide, b = wide * (0.2 + 0.12 * hash(i, seed, 1, 1)), n = high * (0.55 + 0.5 * hash(i, seed, 2, 1)); part(p, (l) => l.poly([[a - b, foot], [a - b * 0.7, foot - n * 0.7], [a - b * 0.1, foot - n], [a + b * 0.6, foot - n * 0.75], [a + b, foot]], tone[2]).poly([[a, foot], [a + b * 0.1, foot - n * 0.7], [a + b * 0.6, foot - n * 0.75], [a + b, foot]], tone[1]).line([[a - b * 0.7, foot - n * 0.7], [a - b * 0.1, foot - n]], tone[4]), ink); }
}

export default (w, h) => {
  // The sun is just under the horizon, and its rays go all the way up.
  const p = new Pic(w, h, (x, y) => { const a = Math.atan2(70 - y, x - 146), ray = Math.floor((a / Math.PI) * 17 + 0.5) % 2; return bands(ray ? [t[8], t[8], t[7], t[6], t[5], t[5]] : [t[8], t[7], t[6], t[5], t[4], t[4]], () => (Math.hypot(x - 146, (y - 70) * 1.4) - 6) / 128, { soft: 0.35 })(x, y); });
  const heap = (x, y, k, list) => { const l = p.layer(); for (const [a, b, r] of list) l.oval(x + a * k, y + b * k, r * k, r * k, t[8]); l.each((c, i, j) => (l.has(i, j - Math.round(6 * k)) && l.has(i - Math.round(4 * k), j - Math.round(3 * k)) ? t[7] : c)); for (let j = y; j < h; j++) l.rect(0, j, w, 1, () => null); p.put(l, 0, 0, { only: (i, j) => j < y }); p.put(l.layer().put(l).each((c, i, j) => (l.has(i, j - Math.round(13 * k)) ? t[6] : c)), 0, 0, { only: (i, j) => j < y }); };
  heap(92, 70, 1, [[-22, 0, 6], [-13, -5, 8], [-1, -11, 11], [11, -5, 8], [21, 0, 6]]);
  heap(244, 70, 1.15, [[-20, 0, 6], [-10, -6, 9], [3, -13, 11], [14, -8, 9], [22, 0, 6]]);
  heap(184, 70, 0.7, [[-18, 0, 6], [-6, -5, 8], [7, -7, 8], [18, 0, 6]]);
  for (const [x, y, b] of [[96, 12, 30], [110, 16, 34], [176, 25, 18], [158, 8, 20]]) p.rect(x, y, b, 2, t[8]).rect(x + 4, y + 2, b - 10, 1, t[7]);

  // The sea, with the light lying on it.
  p.rect(0, 69, w, h, bands([t[4], t[3], t[3], t[2], t[2], t[1]], (x, y) => (y - 69) / 48, { soft: 0.6 })).rect(0, 69, w, 1, t[6]);
  for (let i = 0; i < 26; i++) { const y = 70 + i, b = 5 + ((i * 7) % 11) - i * 0.12, x = 146 + ((i * 13) % 9) - 4; p.rect(Math.round(x - b), y, Math.round(b * 2), 1, i % 3 ? t[7] : t[5]); }
  for (let i = 0; i < 46; i++) { const y = 73 + Math.floor(hash(i, 1, 3, 3) * 38), x = Math.floor(hash(i, 2, 3, 3) * w), n = 3 + Math.floor((y - 68) / 7); p.curve([[x, y + 1], [x + n * 0.5, y], [x + n, y + 1], [x + n * 1.5, y], [x + n * 2, y + 1]], i % 3 ? t[5] : t[1]); }

  // The far pillar, with a stork that nests on it, and the near one.
  const far = [t[1], t[3], t[4], t[6], t[7], t[8]];
  rocks(p, 212, 77, 46, 14, [ink, t[1], t[2], t[3], t[5]], 3);
  pillar(p, 212, 28, 60, 0.85, far);
  part(p, (l) => l.poly([[200, 15], [224, 15], [220, 21], [204, 21]], wood[1]).line([[201, 17], [221, 19]], wood[2]).line([[204, 20], [223, 16]], wood[0]), ink);
  part(p, (l) => l.rect(213, 11, 1, 4, coral[1]).blob([[205, 7], [212, 5], [218, 7], [215, 11], [208, 11]], t[8]).poly([[203, 7], [210, 7], [207, 11]], t[0]).line([[217, 7], [218, 3]], t[8], 2).rect(217, 1, 4, 3, t[8]), ink);
  p.rect(221, 3, 6, 1, coral[1]).dot(219, 2, ink);
  pillar(p, 40, 21, 86, 1.8, [ink, t[3], t[5], t[7], t[8], t[8]]);

  // The ship, all sails up.
  p.oval(150, 84, 28, 2, t[2]);
  part(p, (l) => l.poly([[124, 62], [134, 63], [137, 66], [160, 66], [164, 65], [174, 64], [170, 74], [164, 82], [134, 82], [128, 75]], wood[1]).each((c, x, y) => (y > 78 ? wood[0] : c)).line([[125, 66], [136, 67]], wood[2]).line([[129, 74], [168, 74]], wood[2]).rect(127, 69, 3, 2, '#ffe7a6').rect(132, 69, 2, 2, '#ffe7a6').line([[172, 65], [184, 58]], wood[1]), ink);
  for (const [x, y] of [[132, 34], [146, 25], [161, 33]]) p.rect(x, y, 2, 70 - y, ink);
  const sail = (x, y, b, n) => part(p, (l) => l.poly([[x, y], [x + b, y], [x + b + 3, y + n * 0.3], [x + b + 4, y + n * 0.65], [x + b + 1, y + n], [x - 1, y + n], [x + 2, y + n * 0.65], [x + 2, y + n * 0.3]], (u, v) => (v > y + n * 0.72 || u > x + b ? t[6] : t[8])).line([[x + b * 0.5, y + 1], [x + b * 0.5 + 2, y + n * 0.5], [x + b * 0.5, y + n - 1]], t[7]), ink);
  sail(127, 41, 11, 12); sail(127, 54, 12, 6); sail(140, 32, 12, 11); sail(138, 45, 16, 15); sail(156, 39, 11, 10); sail(155, 51, 13, 9);
  part(p, (l) => l.poly([[171, 50], [183, 58], [171, 62]], t[7]), ink);
  for (const [x, y] of [[134, 32], [148, 23], [163, 31]]) part(p, (l) => l.poly([[x, y], [x + 9, y + 1], [x + 6, y + 3], [x + 9, y + 5], [x, y + 4]], coral[1]).rect(x, y, 6, 1, coral[2]), ink);
  p.line([[122, 83], [132, 84], [168, 84], [178, 82]], t[8]).line([[116, 86], [130, 87], [160, 87]], t[7]);

  // A serpent from the edge of the map. It has seen ships before.
  part(p, (l) => l.line([[262, 98], [254, 93], [247, 98], [245, 114]], t[4], 9).each((c, x, y) => (x + y > 352 ? t[3] : c)), ink);
  part(p, (l) => {
    l.poly([[233, 82], [243, 78], [239, 87]], coral[1]).poly([[236, 90], [245, 88], [239, 96]], coral[1]).poly([[238, 99], [246, 98], [240, 105]], coral[1]);
    l.line([[238, 118], [237, 106], [233, 95], [226, 90]], t[5], [14, 12, 11, 10]).blob([[232, 80], [220, 82], [207, 88], [205, 93], [213, 97], [229, 98], [238, 92], [238, 84]], t[5]);
    l.each((c, x, y) => (c === t[5] && ((y > 93 && x < 226) || x > 238 || (y > 96 && x > 235)) ? t[4] : c));
  }, ink);
  p.line([[206, 93], [214, 93], [219, 91]], ink).rect(222, 85, 4, 4, t[8]).rect(222, 86, 2, 3, ink).rect(221, 83, 5, 1, ink).dot(209, 89, ink).curve([[230, 99], [232, 107], [232, 115]], t[7], 2).dots([[231, 86], [234, 89], [231, 91], [237, 100], [236, 95]], t[3]).line([[209, 96], [205, 101]], ink).line([[213, 97], [211, 103]], ink);
  for (const x of [250, 257]) p.poly([[x - 2, 91], [x + 2, 85], [x + 4, 91]], coral[1]);
  p.line([[222, 107], [243, 107]], t[8]).line([[240, 109], [257, 109]], t[7]);

  // Two waves in front.
  for (const [y, c, s, k] of [[106, t[2], 0, 17], [111, t[1], 9, 21]]) for (let x = 0; x < w; x++) { const u = ((x + s) % k) / k, top = Math.round(y + 3 - 4 * Math.sin(Math.PI * u) ** 0.7); p.rect(x, top, 1, h - top, c).rect(x, top, 1, 1, t[7]); }
  for (const [x, y] of [[106, 26], [114, 34], [100, 44], [184, 14]]) p.line([[x - 4, y - 2], [x, y], [x + 4, y - 3]], ink).line([[x - 3, y - 2], [x, y - 1], [x + 3, y - 3]], t[8]);
  return p;
};
