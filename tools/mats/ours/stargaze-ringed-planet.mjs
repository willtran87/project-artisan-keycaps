// Our own: the ringed planet from its own ground, with the rings going over like a bridge.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'The rings of a planet seen from its own pink dunes, arching over an observatory while meteors fall.';

const night = '#17187a', deep = '#0f0f56', ink = '#0b0a3a', pink = shades('#e62c58'), teal = shades('#0d8a8c'), blush = '#f0c4c0', lilac = shades('#b98ae8'), cream = '#fdeee4';

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, deep, night, night, '#2a2394', '#4a35a8'], (x, y) => y / 88, { soft: 0.5 }));
  stars(p, 90, [lilac[5], cream, lilac[3]], 5);

  // The rings: every band has its own pattern, and its colours fade where the planet's shadow falls on it.
  const cx = 122, cy = 150.4, look = (x, y) => { const u = (x - cx) / 1.28, v = y - cy; return [Math.hypot(u, v), Math.atan2(u, -v)]; };
  const paint = [[142, 140, () => lilac[4]], [138.6, 131, (r, a) => (Math.floor(a * 40 + 100) % 3 ? pink[4] : pink[5])], [129.5, 128, () => blush], [126.6, 118, (r, a) => { const k = ((a * 24 + 100) % 1) - 0.5; return Math.hypot(k * 5.3, (r - 122.3) / 1) < 1.9 ? cream : teal[4]; }], [116.6, 115, () => teal[5]], [113.6, 107, (r, a) => (Math.floor(a * 60 + r * 0.5 + 100) % 2 ? lilac[3] : lilac[4])], [105.6, 104, () => blush], [102.6, 99, () => pink[3]]];
  p.each((c, x, y) => { const [r, a] = look(x, y); for (const [out, inn, f] of paint) if (r <= out && r > inn) { const v = f(r, a); return a > 0.52 + r * 0.0006 && a < 0.86 ? mix(v, deep, 0.62) : v; } else if (r <= out + 0.9 && r > out) return ink; return c; });

  // Two moons under the arch, one plain and one striped.
  part(p, (l) => l.oval(150, 70, 7, 7, (x, y) => (x - 150 + y - 70 > 3 ? teal[3] : (x - y + 200) % 5 < 2 ? teal[5] : teal[4])), ink);
  part(p, (l) => l.oval(172, 60, 3, 3, (x, y) => (x + y > 233 ? lilac[4] : cream)), ink);
  // Meteors, in front of everything up there: a round head and a tail in three colours.
  for (const [x, y, n] of [[40, 30, 40], [112, 66, 26], [196, 26, 46], [236, 70, 26], [140, 21, 24]]) {
    const r = n > 30 ? 4 : 3, tip = (k) => [x + n * k, y - n * k * 0.6], side = (k) => [[x - k * 0.6, y - k], [x + k * 0.6, y + k]];
    part(p, (l) => { for (const [k, long, c] of [[r, 1, pink[4]], [r * 0.66, 0.76, lilac[5]], [r * 0.3, 0.5, cream]]) { const [q, z] = side(k); l.poly([q, tip(long), z], c); } l.oval(x, y, r, r, (u, v) => (u - x + v - y > r * 0.7 ? blush : cream)).dot(x - 1, y - 1, '#ffffff'); }, ink);
  }

  // Dunes, far to near, each cut from another patterned paper.
  hills(p, 84, 6, 50, (x, y, top) => (y === top ? ink : y < top + 3 ? lilac[5] : (y - top) % 5 === 0 ? lilac[3] : lilac[4]), 3);
  hills(p, 92, 8, 66, (x, y, top) => (y === top ? ink : y < top + 2 ? pink[5] : ((x + (((y - top) >> 2) & 1) * 4) & 7) < 2 && ((y - top) & 3) < 2 ? pink[5] : pink[4]), 11);

  // The observatory, its lid open and its telescope out.
  const ox = 62, dome = bands([cream, cream, blush, blush, mix(blush, lilac[3], 0.5)], (x, y) => (x - ox + 24 + (y - 58) * 0.7) / 66, { soft: 0.5 });
  part(p, (l) => l.oval(ox, 80, 24, 22, (x, y) => (y > 80 ? null : dome(x, y))).poly([[ox - 3, 57], [ox + 8, 58], [ox + 17, 80], [ox + 1, 80]], ink).poly([[ox - 1, 59], [ox + 7, 60], [ox + 15, 78], [ox + 3, 78]], '#2a2394').rect(ox - 26, 78, 53, 4, teal[5]).rect(ox - 23, 82, 47, 17, teal[4]).rect(ox + 11, 82, 13, 17, teal[3]).rect(ox - 23, 82, 47, 2, teal[2]), ink);
  part(p, (l) => l.line([[ox + 5, 71], [ox + 24, 55]], lilac[4], 7).line([[ox + 4, 69], [ox + 22, 53]], lilac[6], 2).line([[ox + 22, 51], [ox + 28, 58]], pink[4], 3).line([[ox + 13, 60], [ox + 18, 66]], lilac[2], 2), ink);
  for (const x of [ox - 17, ox - 7, ox + 14]) part(p, (l) => l.rect(x, 87, 5, 6, cream).rect(x, 87, 5, 1, pink[5]), ink);
  part(p, (l) => l.rect(ox + 2, 87, 7, 12, pink[3]).dot(ox + 7, 93, cream), ink);

  // The near dune, and plants that are only shapes.
  hills(p, 103, 7, 80, (x, y, top) => (y === top ? ink : y < top + 2 ? pink[3] : ((x + y - top) >> 2) % 3 ? pink[2] : pink[1]), 6);
  const ball = (x, y, n, r, c) => { p.rect(x, y - n, 1, n + 2, ink); part(p, (l) => l.oval(x, y - n, r, r, (u, v) => (u - x + v - y + n > r * 0.6 ? c[2] : v - y + n < -r * 0.3 ? c[5] : c[4])), ink); };
  const spike = (x, y, n, c) => part(p, (l) => { for (let k = 0; k < 3; k++) l.poly([[x + 0.5, y - n + k * n * 0.22], [x + 5.5 - (2 - k), y - n * (0.62 - k * 0.3)], [x - 4.5 + (2 - k), y - n * (0.62 - k * 0.3)]], (u) => (u > x ? c[3] : c[5])); }, ink);
  spike(10, 108, 26, teal); spike(21, 111, 18, teal); ball(33, 110, 13, 4, lilac); ball(4, 113, 9, 3, lilac);
  ball(118, 107, 14, 4, teal); ball(127, 110, 8, 3, teal); spike(252, 106, 24, teal); spike(243, 109, 15, teal);

  // One of them has come down already.
  p.oval(152, 107, 13, 4, ink).oval(152, 107, 12, 3, pink[0]);
  part(p, (l) => l.oval(152, 105, 4, 4, (x, y) => (x + y > 259 ? blush : cream)), ink);
  for (const [x, y] of [[149, 96], [153, 90], [150, 84]]) p.dots([[x, y], [x + 1, y - 1], [x + 1, y - 2], [x, y - 3]], lilac[5]);

  // So the person at the small telescope has brought an umbrella.
  p.oval(202, 110, 26, 3, pink[1]);
  part(p, (l) => l.line([[180, 110], [185, 96]], cream).line([[190, 110], [185, 96]], cream).line([[185, 110], [185, 96]], lilac[3]).line([[177, 86], [193, 97]], teal[4], 5).line([[178, 85], [192, 94]], teal[6], 1).line([[175, 89], [180, 82]], lilac[4], 2), ink);
  p.rect(213, 78, 1, 32, cream).rect(214, 78, 1, 32, ink);
  part(p, (l) => l.rect(204, 98, 8, 9, lilac[4]).rect(209, 98, 3, 9, lilac[3]).rect(196, 104, 11, 4, '#2a2394').rect(195, 104, 3, 6, '#2a2394').rect(204, 90, 7, 7, blush).rect(204, 89, 7, 3, pink[2]).rect(209, 90, 3, 6, pink[2]).dot(205, 93, ink).line([[208, 100], [213, 97]], lilac[5], 2), ink);
  part(p, (l) => l.oval(212, 87, 18, 14, (x, y) => (y > 85 ? null : Math.floor((x - 212) / (1.6 + (y - 72) * 0.42) + 20.5) % 2 ? cream : pink[4])).rect(212, 71, 1, 3, cream), ink);
  return p;
};
