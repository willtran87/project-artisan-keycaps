// Our own: the black snail, about as big as a hill, going past a town at night without waking it.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A black snail as big as a hill slides past a sleeping town with onion domes under a red moon.';

const k0 = '#0c0908', k1 = '#15100f', k2 = '#261412', k3 = '#3d1512', d1 = '#590f0b', d2 = '#700e08', r1 = '#9c1209', r2 = '#d9150a', r3 = '#f0503a', glow = '#ff9a5c', cream = '#ffe0b0';
const { PI, cos, sin, hypot, atan2, log, floor, round, max } = Math;

/** The shell: each coil is round by itself, with a red seam, ribs across it and light from the side of the moon. */
function shell(l, cx, cy, R, grow = 0.083) {
  for (let y = floor(cy - R - 2); y <= cy + R + 2; y++) for (let x = floor(cx - R - 2); x <= cx + R + 2; x++) {
    const dx = x - cx, dy = y - cy, r = max(0.5, hypot(dx, dy)), turn = (2.4 - atan2(dy, dx) + 4 * PI) % (2 * PI), v = log(R / r) / (2 * PI * grow) - turn / (2 * PI);
    if (v < 0) continue;
    const f = v - floor(v), out = cos(PI * f), light = (-0.62 * dx / r - 0.6 * dy / r) * out + 0.5 * sin(PI * f), rib = r > 13 && f > 0.14 && f < 0.86 && ((turn + f * 0.3) / 0.2618) % 1 < 1.25 / (r * 0.2618), t = light;
    l.dot(x, y, r > 2.5 && f * r * 0.52 < 1.1 && v > 1 ? r2 : rib ? (t > 0.6 ? d1 : t > 0.3 ? k2 : t > -0.2 ? k1 : k0) : t > 0.76 ? r1 : t > 0.6 ? d2 : t > 0.38 ? k3 : t > 0 ? k2 : k1);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([k1, k2, k3, d1, d2, r1], (x, y) => y / 84 + 0.0016 * (70 - Math.abs(x - 44)), { soft: 0.7 }));
  // The moon, and long thin clouds across it.
  p.oval(44, 34, 21, 21, r3).each((c, x, y) => (c === r3 && hypot(x - 39, y - 29) > 20.5 ? r2 : c));
  p.each((c, x, y) => (c === r3 && hypot(x - 47, y - 37) > 21.4 ? '#ff7d5e' : c));
  for (const [x, y, a, b] of [[38, 28, 5, 3], [52, 38, 4, 3], [40, 45, 3, 2], [50, 24, 2, 2]]) p.oval(x, y, a, b, r2);
  for (const [x, y, n, c] of [[6, 41, 58, d2], [22, 44, 50, d2], [50, 17, 44, d1], [66, 20, 34, d1], [196, 12, 46, k3], [214, 15, 40, k3], [-6, 60, 40, r1]]) p.rect(x, y, n, 2, c).rect(x + 5, y + 2, n - 12, 1, c).rect(x + 7, y - 1, n - 20, 1, c);
  for (let i = 0; i < 18; i++) { const x = floor(108 + hash(i, 1, 3, 3) * 150), y = floor(hash(i, 2, 3, 3) * 34); p.dot(x, y, r1); if (i % 5 === 0) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], d2).dot(x, y, r3); }
  // Hills far off, and the one it is on.
  hills(p, 72, 9, 40, r1, 4); hills(p, 78, 7, 34, d2, 12);
  const top = (x) => 80 - 4 * sin((x - 40) / 52);
  for (let x = 0; x < w; x++) for (let y = round(top(x)); y < h; y++) p.dot(x, y, y - top(x) < 1 ? r1 : y - top(x) < 9 ? k3 : k2);

  // The snail: foot, neck and head in one, then the shell on it.
  part(p, (l) => {
    l.poly(smooth([[256, 78], [228, 74], [204, 62], [150, 60], [118, 60], [108, 51], [102, 40], [94, 33], [84, 33], [76, 38], [71, 46], [74, 53], [83, 58], [89, 68], [88, 78], [150, 81], [210, 81]], true), k2);
    l.rim((c, x, y) => (x < 112 && y < 78 ? r3 : d2)).each((c, x, y) => (y > 76 ? k1 : c === k2 && x < 112 && !l.has(x - 4, y - 1) ? d2 : c));
    for (let i = 0; i < 24; i++) { const x = 92 + i * 6.5, y = 64 + (i % 3) * 4 - (i < 3 ? 14 - i * 5 : 0); l.line([[x, y], [x + 3, y + 1]], k3); }
    l.line([[73, 50], [77, 51], [81, 49]], k0);
  }, k0);
  for (const [x, y] of [[70, 53], [76, 57]]) part(p, (l) => l.line([[x + 3, y - 2], [x, y + 2]], k3, 3).dot(x - 1, y + 1, r3).dot(x - 1, y + 2, r3), k0);
  for (const [a, b, c, d] of [[83, 36, 72, 13], [95, 35, 98, 9]]) {
    part(p, (l) => l.curve([[a, b], [(a + c) / 2 + (c < a ? 1 : -1), (b + d) / 2 + 1], [c, d]], k2, [5, 3]), k0);
    part(p, (l) => l.oval(c, d, 5, 5, (x, y) => (y < d ? (x < c - 1 && y < d - 2 ? d1 : k3) : y === d ? k0 : cream)).rect(c - 2, d + 1, 3, 3, k0), k0);
  }
  part(p, (l) => shell(l, 166, 38, 45), k0);
  // What it leaves behind it.
  p.line([[214, 82], [260, 81]], r3).line([[226, 83], [260, 83]], r2);

  // The town: walls, a roof with the moon on one side of it, and a window or two still lit.
  const house = (x, wide, wall, peak, lit, gable = false) => part(p, (l) => {
    l.rect(x, wall, wide, h - wall, k1).rect(x, wall, 1, h - wall, d2);
    if (gable) l.poly([[x - 2, wall + 1], [x + wide / 2, peak], [x + wide + 2, wall + 1]], (u) => (u < x + wide / 2 ? d1 : k2)).line([[x - 2, wall], [x + wide / 2, peak]], r2);
    else { l.poly([[x - 2, wall + 1], [x + 3, peak], [x + wide - 3, peak], [x + wide + 2, wall + 1]], d1).rect(x + 3, peak, wide - 6, 1, r2); for (let i = 0; i < wide / 5; i++) l.line([[x + 4 + i * 5, peak + 1], [x + 2 + i * 5.6, wall]], k3); l.rect(x + wide - 8, peak - 5, 4, 6, k2).rect(x + wide - 8, peak - 5, 1, 6, r1); }
    lit.forEach((on, i) => { const a = x + 3 + i * 7, b = wall + 4; l.rect(a, b, 4, 5, on ? glow : k3); if (on) l.rect(a, b, 4, 1, cream).rect(a + 2, b, 1, 5, k1); });
  }, k0);
  const church = (x, base, k) => part(p, (l) => {
    for (const [dx, up, r] of [[-9, 0, 5], [9, 0, 5], [0, 12, 7]]) {
      const cx = x + dx * k, y = base - up * k, n = r * k;
      l.rect(round(cx - n * 0.6), y, round(n * 1.2), h - y, k2).rect(round(cx - n * 0.6), y, 1, h - y, r1).rect(round(cx), y + 4, 2, 5, dx ? k0 : glow);
      l.poly(smooth([[cx - n * 0.6, y], [cx - n * 1.15, y - n * 0.65], [cx - n * 0.95, y - n * 1.25], [cx - n * 0.3, y - n * 1.8], [cx, y - n * 2.5], [cx + n * 0.3, y - n * 1.8], [cx + n * 0.95, y - n * 1.25], [cx + n * 1.15, y - n * 0.65], [cx + n * 0.6, y]], true), (u, v) => (u < cx - n * 0.35 ? r2 : u < cx + n * 0.2 ? r1 : d1)).rect(round(cx), round(y - n * 2.4) - 4, 1, 5, r3);
    }
  }, k0);
  church(22, 80, 1); church(238, 72, 1.15);
  house(38, 20, 88, 80, [0, 1]); house(-4, 18, 90, 78, [1, 0], true);
  house(60, 22, 91, 82, [0, 0, 1], true); house(84, 26, 93, 85, [1, 0, 0]); house(112, 19, 91, 80, [0, 1], true);
  house(133, 27, 94, 86, [0, 0, 1]); house(162, 20, 92, 81, [1, 0], true); house(184, 24, 93, 85, [0, 1, 0]); house(209, 20, 90, 79, [0, 1], true); house(248, 20, 92, 83, [1, 0]);
  // A cat on a roof, who has seen it.
  part(p, (l) => l.stamp(90, 77, '..a.a.\n..aaa.\n..aaaa\n.aaaa.\n.aaaa.\na.aaa.\naaaaa.', { a: k0 }), r1);
  return p;
};
