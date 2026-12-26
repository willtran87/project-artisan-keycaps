// Our own: a temple garden at night, and the ghosts who look after it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, petals, stars } from '../bits.mjs';

export const shows = 'Small ghosts raking gravel and clipping a pine at night, while two swords rest on the veranda.';

const n = ['#0b0c1c', '#12142a', '#1c2040', '#2a3056', '#3f4672', '#5f6791'], plum = shades('#7a4f74'), teal = shades('#1f9c92'), pale = '#eceeec', dim = ['#8fb0ba', '#c3d6da'], pink = ['#9c4f78', '#e58fae', '#f8c6d4'], wood = ['#2c1c30', '#4a2f47', '#6b4560', '#93647d'], straw = ['#a98253', '#e0bd7c'], ink = n[0];

/** A ghost: round, with two dots for eyes, a wisp for legs and stubs for arms. */
function ghost(p, x, y, r, side = 1, arms = []) {
  part(p, (l) => {
    l.curve([[x - side * r * 0.1, y + r * 0.5], [x - side * r * 0.5, y + r * 1.4], [x - side * r * 1.4, y + r * 1.7], [x - side * r * 1.9, y + r * 1.3]], pale, [r * 1.6, r, r * 0.6, 1]).oval(x, y, r, r * 1.05, pale);
    l.each((c, u, v) => { const d = (u - x) * 0.7 + (v - y) * 0.7; return d > r * 0.72 || v > y + r * 1.25 ? dim[0] : d > r * 0.36 || v > y + r * 0.9 ? dim[1] : c; });
    for (const [a, b] of arms) l.line([[x + (a > x ? r * 0.7 : -r * 0.7), y + r * 0.4], [a, b]], a > x ? dim[1] : pale, 3);
  }, ink);
  const e = x + side * r * 0.25; p.rect(Math.round(e - r * 0.4), Math.round(y - r * 0.15), 1, 2, ink).rect(Math.round(e + r * 0.4), Math.round(y - r * 0.15), 1, 2, ink);
}
/** A straw hat for a ghost. */
const hat = (p, x, y, r) => part(p, (l) => l.poly([[x - r, y], [x, y - r * 0.8], [x + r, y]], straw[1]).poly([[x + 1, y], [x, y - r * 0.8], [x + r, y]], straw[0]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([n[1], n[1], n[2], n[3], plum[2]], (x, y) => y / 58, { soft: 0.6 }));
  stars(p, 60, ['#8d95bd', pale, n[5]], 12, (x, y) => y < 34);
  hills(p, 38, 12, 60, n[2], 4);
  // Bamboo behind the wall.
  for (let i = 0; i < 17; i++) { const x = 60 + i * 12.4 + hash(i, 1, 1, 6) * 5, top = 3 + hash(i, 2, 1, 6) * 15, c = i % 2 ? teal[1] : teal[0]; p.line([[x, 60], [x + 2, top]], c, 3); for (let y = top + 6; y < 50; y += 9) p.rect(x - 1, y, 4, 1, n[1]); for (const [s, d] of [[1, 0], [-1, 3], [1, 9], [-1, 13], [1, 19], [-1, 24]]) p.poly([[x + 1, top + d], [x + 1 + s * 5, top + d], [x + 1 + s * 10, top + d + 6], [x + 1 + s * 4, top + d + 4]], c); }
  // The garden wall with its tiles.
  p.rect(0, 46, w, 24, bands([plum[3], plum[3], plum[2]], (x, y) => (y - 46) / 24, { soft: 0.5 })).rect(0, 62, w, 8, n[3]).rect(0, 62, w, 1, n[1]);
  part(p, (l) => { l.rect(-1, 39, w + 2, 7, n[3]).rect(-1, 39, w + 2, 2, n[5]); for (let x = 0; x < w; x += 5) l.rect(x, 41, 1, 5, n[1]).rect(x + 1, 44, 3, 2, n[4]); }, ink);

  // Gravel, raked into lines, with rings round the stones.
  p.rect(0, 70, w, h, bands([n[4], n[5], n[5], n[4]], (x, y) => (y - 70) / 46, { soft: 0.6 })).rect(0, 70, w, 1, n[2]);
  const rocks = [[118, 82, 11, 9], [131, 86, 7, 5], [206, 106, 9, 6]];
  p.all((x, y) => { if (y < 72) return null; const d = Math.min(...rocks.map(([a, b, r]) => Math.hypot(x - a, (y - b) * 2.1) - r)); return d < 22 ? (d > 0 && Math.round(d) % 5 === 0 ? '#8d95bd' : null) : y % 4 === 0 ? '#8d95bd' : null; });

  // Azaleas clipped into balls, in flower.
  const ball = (x, y, r) => { part(p, (l) => l.oval(x, y, r, r * 0.8, teal[2]).each((c, u, v) => { const d = (u - x) * 0.6 + (v - y); return d < -r * 0.35 ? teal[4] : d > r * 0.4 ? teal[1] : c; }), ink); for (let i = 0; i < r * 2; i++) { const a = hash(i, x, 1, 1) * 6.3, d = Math.sqrt(hash(i, x, 2, 1)) * r * 0.8, u = Math.round(x + d * Math.cos(a)), v = Math.round(y + d * 0.75 * Math.sin(a)); p.rect(u, v, 2, 2, pink[1]).dot(u, v, pink[2]).dot(u + 1, v + 1, pink[0]); } };
  ball(84, 70, 11); ball(101, 71, 7); ball(144, 70, 8); ball(157, 73, 11);

  // Stones with moss, and a lantern.
  for (const [x, y, r, k] of rocks.slice(0, 2)) part(p, (l) => l.blob([[x - r, y + 3], [x - r * 0.7, y - k], [x, y - k * 1.5], [x + r * 0.7, y - k * 0.7], [x + r, y + 3]], n[3]).each((c, u, v) => (v < y - k * 0.7 ? teal[3] : u < x - r * 0.2 ? n[4] : c)), ink);
  part(p, (l) => l.rect(173, 60, 5, 19, n[4]).rect(176, 60, 2, 19, n[3]).rect(169, 77, 13, 4, n[3]).rect(169, 58, 13, 3, n[4]).rect(170, 49, 11, 9, n[3]).rect(172, 50, 7, 7, teal[5]).rect(175, 50, 1, 7, n[3]).poly([[165, 49], [171, 43], [180, 43], [186, 49]], n[4]).poly([[176, 43], [180, 43], [186, 49], [176, 49]], n[3]).rect(174, 39, 3, 4, n[4]), ink);

  // The pine: a bent trunk, and pads of needles that somebody keeps in shape.
  part(p, (l) => l.line([[226, 112], [229, 100], [240, 88], [240, 74], [230, 60], [233, 44], [226, 30]], wood[2], [10, 8, 7, 6, 5, 4, 3]).line([[240, 80], [252, 72]], wood[2], 3).line([[238, 72], [214, 64]], wood[2], 3).line([[231, 54], [250, 46]], wood[2], 3).each((c, x, y) => ((x * 2 + y) % 9 < 3 ? wood[1] : c)), ink);
  for (const [x, y, r] of [[250, 72, 13], [213, 62, 15], [250, 45, 13], [222, 40, 13], [228, 24, 15]]) { part(p, (l) => { for (let i = -2; i < 3; i++) l.oval(x + i * r * 0.36, y - (2 - Math.abs(i)) * 2, r * 0.42, 4.5, teal[2]); l.each((c, u, v) => (v < y - 4 ? teal[4] : v < y - 1 ? teal[3] : v > y + 2 ? teal[1] : c)); }, ink); for (let i = 0; i < 5; i++) p.line([[x - r * 0.7 + i * r * 0.33, y - 1], [x - r * 0.7 + i * r * 0.33 + 1, y - 4]], teal[5]); }

  petals(p, 34, [pink[1], pink[2], pink[0]], 6, (x, y) => x > 66 && y > 12);

  // Three at work, and one who is not.
  part(p, (l) => l.line([[190, 112], [197, 52]], wood[3], 2).line([[204, 112], [204, 52]], wood[3], 2), ink); for (let y = 58; y < 110; y += 8) p.rect(191 + Math.round((110 - y) * 0.12), y, Math.round(12 - (110 - y) * 0.1), 2, wood[3]);
  ghost(p, 199, 36, 8, 1, [[210, 38], [209, 43]]);
  hat(p, 200, 31, 10);
  p.line([[209, 39], [220, 33]], pale).line([[209, 43], [220, 36]], dim[1]).ring(208, 38, 1, 1, pink[1]).ring(208, 44, 1, 1, pink[1]);
  part(p, (l) => l.line([[139, 82], [158, 106]], wood[3], 2), ink); part(p, (l) => { l.rect(151, 106, 17, 2, wood[3]); for (let x = 151; x < 168; x += 3) l.rect(x, 108, 1, 3, wood[3]); }, null);
  ghost(p, 140, 94, 9, 1, [[146, 90], [152, 98]]);
  part(p, (l) => l.poly([[131, 90], [135, 85], [145, 85], [149, 90]], pink[1]).poly([[132, 90], [128, 88], [129, 94]], pink[0]), ink);
  ball(116, 104, 8);
  ghost(p, 82, 99, 8, 1, [[92, 99]]);
  part(p, (l) => l.rect(92, 96, 9, 8, teal[3]).rect(92, 96, 9, 1, teal[5]).line([[101, 102], [107, 93]], teal[3], 2).ring(95, 94, 3, 3, teal[4]), ink);
  p.dots([[109, 93], [111, 93], [110, 95], [112, 95], [114, 96], [112, 98]], dim[1]);

  // The veranda: a post, a paper door with a light behind it, boards, and the two swords on their rack.
  part(p, (l) => l.rect(-2, 0, 58, 84, wood[1]).rect(0, 14, 50, 66, straw[1]).rect(0, 14, 50, 4, straw[0]), ink);
  for (const x of [12, 25, 38]) p.rect(x, 14, 1, 66, wood[2]); for (const y of [27, 40, 53, 66]) p.rect(0, y, 50, 1, wood[2]);
  p.rect(24, 14, 3, 66, wood[1]).rect(0, 68, 50, 12, wood[2]).rect(0, 68, 50, 1, wood[0]);
  part(p, (l) => l.rect(50, 0, 7, 88, wood[2]).rect(50, 0, 2, 88, wood[3]).rect(-2, 6, 66, 6, wood[2]).rect(-2, 6, 66, 1, wood[3]), ink);
  part(p, (l) => l.poly([[-2, 82], [62, 82], [70, 96], [-2, 96]], wood[3]).rect(-2, 96, 72, 7, wood[1]), ink);
  for (const y of [86, 91]) p.line([[0, y], [62 + (y - 82) * 0.5, y]], wood[2]); p.rect(6, 103, 6, 12, wood[0]).rect(54, 103, 6, 12, wood[0]).rect(0, 103, 70, 1, ink);
  p.poly([[0, 82], [50, 82], [54, 86], [0, 86]], (x, y) => ((x + y) % 2 ? straw[0] : null));
  part(p, (l) => l.rect(4, 86, 48, 4, plum[1]).rect(4, 86, 48, 1, plum[3]).rect(9, 58, 4, 28, plum[1]).rect(9, 58, 1, 28, plum[3]).rect(43, 58, 4, 28, plum[1]).rect(43, 58, 1, 28, plum[3]), ink);
  const sword = (y, a, b, c, d) => { part(p, (l) => l.curve([[a, y + 2], [(a + b) / 2, y], [b, y + 3]], c, 4).line([[a, y + 2], [a + 13, y + 1]], pale, 4).rect(a + 13, y - 2, 2, 7, straw[1]).rect(b - 2, y + 1, 3, 4, straw[1]), ink); for (let x = a + 1; x < a + 13; x += 3) p.dots([[x, y + 1], [x + 1, y + 2], [x, y + 3]], d); p.curve([[a + 16, y], [(a + b) / 2 + 6, y - 1], [b - 3, y + 1]], d); };
  sword(61, 2, 60, teal[2], teal[4]); sword(74, 7, 48, plum[2], pink[1]);
  p.line([[22, 65], [23, 71], [21, 73]], pink[1], 2);
  // A cup of tea for the one who is having a break.
  ghost(p, 61, 74, 6, -1); part(p, (l) => l.rect(49, 78, 5, 4, teal[4]).rect(49, 78, 5, 1, teal[6]), ink); p.line([[50, 76], [51, 73]], dim[1]);

  return p;
};
