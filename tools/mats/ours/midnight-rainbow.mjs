// Our own: a moonbow, the kind of rainbow a waterfall makes at night, and two who stayed up for it.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { glints, part, peak, pine, stars } from '../bits.mjs';

export const shows = 'A rainbow made by moonlight over a waterfall, with a bear and her cub sitting on a rock to watch it.';

const ink = '#10142a', slate = shades('#3f4868'), rock = shades('#4a5170'), bow = ['#f4621f', '#f7a531', '#e6e84a', '#2f9e62', '#3b3fc0'], pale = '#c9d3ea', white = '#eef3fb', fir = shades('#24504e'), bear = shades('#5a4a55');

export default (w, h) => {
  const CX = 152, CY = 98, R = 84, arc = (x, y) => Math.hypot(x - CX, y - CY);
  const p = new Pic(w, h, bands([ink, '#1a2040', '#262d50', slate[3], slate[4]], (x, y) => y / 84, { soft: 0.6 }));
  stars(p, 110, [pale, white, slate[5]], 8, (x, y) => y < 60);
  // The sky under a bow is always a little lighter than the sky outside it.
  p.oval(CX, CY, R, R, (x, y) => { const c = p.get(x, y); return c === white || c === pale ? c : mix(c, slate[5], 0.3); });
  peak(p, 118, 84, 96, 38, [ink, slate[1], slate[2], slate[3], slate[3], slate[4]], [pale, slate[5]], { seed: 4, cap: 0.3 });
  peak(p, 186, 84, 110, 48, [ink, slate[1], slate[2], slate[3], slate[3], slate[4]], [pale, slate[5]], { seed: 7, cap: 0.32 });
  for (let x = 84; x < w; x += 5) pine(p, x + (x % 3), 87, 9 + ((x * 7) % 8), [slate[1], slate[1], slate[1], slate[2], slate[2]]);

  // The bow.
  for (let y = 0; y < 90; y++) for (let x = 0; x < w; x++) { const k = (R - arc(x, y)) / 3.2; if (k >= 0.08 && k < 5) p.dot(x, y, bow[Math.floor(k)]); else if (k >= 5 && k < 6 && (x + y) % 2) p.dot(x, y, bow[4]); }

  // The river, with the bow broken up in it.
  p.rect(0, 88, w, 27, bands([slate[4], slate[3], slate[2], slate[1]], (x, y) => (y - 86) / 29, { soft: 0.6 })).rect(84, 87, w, 1, slate[5]);
  glints(p, 90, 113, [slate[5], pale, slate[5]], 4, { n: 70 });
  for (let y = 90; y < 113; y += 2) for (let i = 0; i < 5; i++) { const k = R - i * 3.2 - 1.6, d = Math.sqrt(Math.max(0, k * k - (y - 88) ** 2 * 5)); for (const s of [1, -1]) { const x = Math.round(CX + s * d + Math.sin(y * 1.3) * 2), n = 3 + ((y * 3 + i) % 3); if (x > 76) p.rect(x - 1, y, n, 1, bow[i]); } }

  // The cliff on the left, in steps, and the fall over it.
  const cliff = part(p, (l) => l.poly([[-2, 16], [14, 13], [24, 18], [36, 20], [64, 21], [72, 25], [76, 40], [84, 46], [86, 70], [94, 78], [96, 91], [-2, 96]], rock[3]), ink);
  for (const pts of [[[0, 24], [12, 22], [22, 27], [30, 26], [30, 50], [22, 56], [24, 90], [0, 94]]]) p.poly(pts, rock[4]);
  p.poly([[70, 26], [76, 42], [84, 48], [85, 70], [93, 80], [94, 90], [72, 92], [68, 60]], rock[2]);
  for (const [x, y, n] of [[3, 34, 14], [12, 44, 12], [2, 56, 12], [9, 68, 13], [3, 80, 16], [72, 52, 9], [74, 66, 8], [76, 78, 13]]) if (cliff.has(x, y)) p.line([[x, y], [x + n * 0.6, y - 1], [x + n, y + 2]], rock[1]).line([[x, y + 1], [x + n * 0.6, y]], x > 60 ? rock[3] : rock[5]);
  for (const [x, y, n] of [[7, 26, 9], [16, 60, 11], [4, 74, 9], [20, 38, 7], [80, 57, 8], [87, 82, 6]]) p.line([[x, y], [x + 1, y + n]], x > 60 ? rock[1] : rock[2]);
  p.line([[0, 15], [14, 12], [24, 17], [35, 19]], fir[4], 2);
  // Water: long strands, darker towards the right side.
  for (let x = 32; x < 70; x++) { const t = (x - 32) / 38, top = 20 + Math.round(t * 2), foot = 94 + Math.round(3 * Math.sin(t * 3.14)), kind = hash(x, 1, 2, 2); for (let y = top; y < foot; y++) p.dot(x, y, x === 32 || x === 69 ? slate[4] : kind < 0.3 ? white : kind < 0.62 ? pale : kind < 0.86 ? '#9fb0d4' : slate[5]); }
  for (let i = 0; i < 26; i++) { const x = 33 + Math.floor(hash(i, 1, 6, 2) * 35), y = 24 + Math.floor(hash(i, 2, 6, 2) * 58); p.rect(x, y, 1, 7, i % 2 ? white : slate[5]); }
  p.rect(33, 20, 36, 1, white).rect(33, 21, 36, 1, pale);
  for (const [x, y, r] of [[45, 56, 5], [58, 40, 4], [51, 76, 4]]) part(p, (l) => l.blob([[x - r, y + 4], [x - r + 1, y - 2], [x, y - 4], [x + r, y - 1], [x + r, y + 4]], rock[2]).line([[x - r + 2, y - 2], [x + 1, y - 3]], rock[5]), ink);
  for (const [x, y, r, c] of [[30, 98, 7, '#9fb0d4'], [42, 95, 8, pale], [56, 96, 9, '#9fb0d4'], [70, 95, 8, pale], [80, 97, 6, '#9fb0d4'], [36, 99, 6, pale], [50, 98, 7, white], [64, 99, 7, white], [75, 99, 5, pale]]) p.oval(x, y, r, r * 0.7, c);
  p.rect(22, 101, 66, 1, pale).rect(28, 103, 50, 1, slate[5]);

  // Firs on both sides.
  pine(p, 6, 17, 22, fir, { edge: ink }); pine(p, 22, 21, 16, fir, { edge: ink });
  for (const [x, y, n] of [[238, 96, 58], [222, 94, 40], [254, 100, 74]]) pine(p, x, y, n, fir, { edge: ink });

  // The rock at the front, the bear and the cub, from behind.
  part(p, (l) => l.blob([[146, 108], [154, 99], [172, 95], [204, 95], [226, 93], [270, 92], [270, 124], [150, 124]], rock[3]).each((c, x, y) => (y > 109 ? rock[1] : y > 103 - (x % 20 < 9 ? 1 : 0) ? rock[2] : c)).line(smooth([[153, 100], [172, 96], [204, 96], [226, 94], [260, 93]]), rock[5]), ink);
  const sits = (x, y, k, tone) => {
    const lit = (at, wide) => (c, i, j) => { const t = (i - x) + (j - at) * 0.35; return t < -wide * 0.55 ? tone[5] : t > wide * 0.5 ? tone[2] : c; };
    part(p, (l) => l.blob([[-19, 0], [-20, -10], [-16, -22], [-9, -30], [9, -30], [16, -22], [20, -10], [19, 0], [0, 3]].map(([a, b]) => [x + a * k, y + b * k]), tone[4]).each(lit(y - 14 * k, 18 * k)).oval(x, y - 3 * k, 3 * k, 2.4 * k, tone[5]), ink);
    part(p, (l) => l.oval(x - 9 * k, y - 48 * k, 3.6 * k, 3.6 * k, tone[4]).oval(x + 9 * k, y - 48 * k, 3.6 * k, 3.6 * k, tone[3]).oval(x, y - 39 * k, 12 * k, 10.5 * k, tone[4]).each(lit(y - 39 * k, 12 * k)), ink);
    p.line([[x - 8 * k, y - 48 * k], [x - 9 * k, y - 47 * k]], tone[1]).line([[x + 8 * k, y - 48 * k], [x + 9 * k, y - 47 * k]], tone[1]);
  };
  sits(192, 101, 1, bear); sits(161, 103, 0.62, shades('#6d5a62'));
  return p;
};
