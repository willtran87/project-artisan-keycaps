// Our own: the dragon of the sea at home, and the gate it goes round by.
import { Pic, bands, mix, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A white sea dragon winding through a sunken red gate after a pearl, with a turtle watching it go.';

const ink = '#0a0c24', night = '#10133a', navy = '#151842', deep = '#1d2756', blue = '#2b3d6b', slate = '#4b6077', grey = '#91a6b1', pale = '#c4d0d6', white = '#e8eaeb', red = '#e41c25', dark = '#9e1328', wine = '#5c1230', coral = '#f4715c', gold = '#f2cf8a';

export default (w, h) => {
  const p = new Pic(w, h, bands([blue, deep, navy, navy, night], (x, y) => y / 100 + 0.0007 * Math.abs(x - 150), { soft: 0.5 }));
  // Light from above, and the underside of the waves.
  for (const [x, a, b] of [[120, 16, 34], [158, 10, 20], [190, 18, 30], [28, 12, 22]]) p.poly([[x, 0], [x + a, 0], [x + a - 26, 88], [x - b - 26, 88]], (u, v) => (v < 62 || (u + v) % 2 ? mix(p.get(u, v), slate, 0.26) : null));
  for (let x = 0; x < w; x++) { const y = Math.round(4 + 2 * Math.sin(x / 11) + 1.5 * Math.sin(x / 4.7)); p.rect(x, 0, 1, y, slate).dot(x, y, grey); if (Math.sin(x / 7) > 0.2) p.dot(x, y + 3, blue); }
  // Mountains under the sea, and the floor.
  for (let x = 0; x < w; x++) { const a = Math.round(94 - 26 * Math.exp(-(((x - 20) / 18) ** 2)) - 34 * Math.exp(-(((x - 252) / 24) ** 2)) - 14 * Math.exp(-(((x - 150) / 26) ** 2)) - 2 * Math.abs(Math.sin(x / 5))); p.rect(x, a, 1, h, deep); const b = Math.round(104 + 2 * Math.sin(x / 19) + Math.sin(x / 6)); p.rect(x, b, 1, h, night).dot(x, b, slate); }

  // The gate. Its left post stands before the dragon, and its right one behind.
  const post = (x) => part(p, (l) => l.poly([[x - 4, 30], [x + 4, 30], [x + 5, 108], [x - 5, 108]], red).each((c, u) => (u > x + 1 ? dark : u < x - 2 ? coral : c)).rect(x - 6, 100, 13, 8, slate).rect(x - 6, 100, 13, 1, grey), ink);
  post(100);
  part(p, (l) => l.rect(46, 38, 64, 6, red).rect(46, 38, 64, 1, coral).rect(46, 43, 64, 1, dark).rect(75, 30, 6, 8, dark), ink);
  part(p, (l) => l.poly([[36, 18], [52, 22], [104, 22], [120, 18], [117, 28], [39, 28]], red).poly([[34, 15], [52, 19], [104, 19], [122, 15], [120, 20], [104, 23], [52, 23], [36, 20]], slate).line([[35, 15], [52, 19], [104, 19], [121, 15]], grey).rect(40, 27, 77, 1, dark), ink);
  for (const [x, n] of [[50, 9], [64, 6], [90, 8], [106, 5]]) p.curve([[x, 44], [x + 1, 44 + n * 0.5], [x - 1, 44 + n]], slate);

  // The dragon's body: every dot knows how far along it is, and how far from the middle.
  const path = smooth([[214, 50], [232, 56], [243, 72], [238, 92], [216, 101], [188, 97], [160, 84], [136, 66], [112, 55], [88, 60], [68, 76], [46, 88], [24, 80], [14, 60], [22, 42], [36, 36]], false, 14), long = [0]; path.slice(1).forEach(([x, y], i) => long.push(long[i] + Math.hypot(x - path[i][0], y - path[i][1])));
  const all = long.at(-1), half = (t) => (t < 0.08 ? 6.5 + t * 25 : 8.6 * Math.min(1, (1.02 - t) / 0.62) ** 0.8 + 0.5), way = (i) => { const [a, b] = [path[Math.max(0, i - 1)], path[Math.min(path.length - 1, i + 1)]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  // It rolls over once, behind the coral, so that its back is on top the rest of the way.
  const l = p.layer(), side = (s) => (s < 62 ? 1 : -1);
  // Red fins along its back first.
  for (let s = 14, n = 0; s < all - 6; s += 8, n++) { const i = long.findIndex((v) => v >= s), [tx, ty] = way(i), r = half(s / all), [x, y] = path[i], up = (r + 2 + r * 0.55) * side(s), low = (r - 2) * side(s); l.poly([[x + ty * low - tx * 4, y - tx * low - ty * 4], [x + ty * up + tx * 5, y - tx * up + ty * 5], [x + ty * low + tx * 4, y - tx * low + ty * 4]], n % 2 ? dark : red); }
  // The tail ends in a red brush.
  for (const [a, b] of [[[52, 30], [66, 31]], [[50, 36], [64, 40]], [[46, 41], [54, 49]], [[48, 31], [56, 24]]]) l.line(smooth([[35, 36], a, b]), red, [5, 5, 1]);
  path.forEach(([x, y], i) => { const r = half(long[i] / all); l.oval(x, y, r, r, white); });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (l.get(x, y) === white) {
    let near = 0, best = 1e9; for (let i = 0; i < path.length; i += 2) { const d = (path[i][0] - x) ** 2 + (path[i][1] - y) ** 2; if (d < best) { best = d; near = i; } }
    const [tx, ty] = way(near), [ox, oy] = [x - path[near][0], y - path[near][1]], s = long[near] + ox * tx + oy * ty, r = half(s / all), d = (side(s) * (ox * ty - oy * tx)) / r;
    // The belly in bands, the rest in rows of scales, darker on the side away from the light.
    const across = (d + 0.36) * r, row = Math.floor(across / 4), u = (s + (row % 2) * 3 + 60) % 6, v = across - row * 4 - 1.6, away = d * side(s) * ty + 0 > 0.5 || oy > r * 0.45;
    l.dot(x, y, d < -0.36 ? ((s + 50) % 5 < 1 ? grey : d < -0.78 ? grey : pale) : d < -0.22 ? slate : r > 3.5 && Math.abs(u - 4 + v * v * 0.6) < 0.62 ? (away ? slate : grey) : away ? pale : white);
  }
  l.outline(ink); p.put(l);
  post(58);

  // Legs, with three claws and a little fire at the elbow.
  const leg = (a, b, c, claws, fire) => { if (fire) part(p, (q) => q.line(smooth([[b[0] + 5, b[1] + 3], [b[0] + 13, b[1] - 1], [b[0] + 20, b[1] - 7]]), red, [5, 4, 1]).line(smooth([[b[0] + 4, b[1] + 5], [b[0] + 12, b[1] + 5], [b[0] + 18, b[1] + 1]]), dark, [4, 3, 1]), ink); part(p, (q) => { for (const [x, y] of claws) q.line(smooth([c, [(c[0] + x) / 2 + 1, (c[1] + y) / 2 - 2], [x, y]]), white, [4, 3, 1]); q.line(smooth([a, b, c]), pale, [9, 7, 5]); }, ink); p.line(smooth([[a[0] - 2, a[1]], [b[0] - 1, b[1]], c]), white, 2); };
  leg([196, 96], [186, 82], [172, 76], [[160, 72], [160, 80], [166, 86]], true);
  leg([128, 62], [140, 50], [134, 38], [[123, 36], [128, 28], [138, 29]]);

  // The pearl, with its own small light.
  p.oval(155, 47, 12, 12, (x, y) => ((x + y) % 2 ? mix(p.get(x, y), gold, 0.4) : null));
  part(p, (q) => q.oval(155, 47, 7, 7, gold).oval(154, 46, 5, 5, '#fff3cf').oval(152, 44, 1.6, 1.6, '#ffffff'), ink);

  // Its mane, its horns, and the head.
  part(p, (q) => { for (const [a, b, c] of [[[218, 30], [234, 26], red], [[224, 38], [242, 36], dark], [[224, 46], [240, 48], red], [[220, 54], [234, 62], dark], [[214, 60], [224, 74], red], [[206, 64], [210, 78], dark]]) q.line(smooth([[208, 44], a, b]), c, [12, 8, 1]); }, ink);
  part(p, (q) => { q.line(smooth([[203, 34], [208, 22], [220, 14], [232, 15]]), grey, [4, 4, 3, 1]).line(smooth([[211, 19], [210, 11], [214, 7]]), grey, [3, 2, 1]); q.line(smooth([[197, 34], [198, 22], [204, 13]]), pale, [4, 3, 1]).line([[198, 23], [192, 16]], pale, [3, 1]); }, ink);
  part(p, (q) => { q.poly(smooth([[208, 50], [198, 57], [186, 58], [177, 55], [178, 61], [187, 66], [202, 65], [213, 58]], true), pale).poly([[204, 60], [186, 63], [180, 60], [186, 66], [202, 65]], grey); }, ink);
  p.poly([[208, 49], [178, 48], [178, 55], [187, 58], [198, 57], [208, 54]], wine); p.line(smooth([[203, 55], [193, 54], [184, 55]]), coral, [3, 3, 1]);
  part(p, (q) => {
    q.poly(smooth([[171, 46], [170, 40], [175, 36], [181, 38], [187, 39], [192, 33], [200, 30], [210, 33], [217, 42], [215, 53], [207, 54], [198, 50], [186, 49], [177, 50]], true), white);
    q.each((c, x, y) => (x > 211 || y > 47 + (x > 198 ? 3 : 0) ? grey : y > 44 && x > 186 ? pale : c));
  }, ink);
  for (const [x, y, n] of [[176, 50, 4], [182, 49, 3], [189, 49, 3], [196, 50, 4]]) p.poly([[x - 1, y], [x + 2, y], [x + 0.5, y + n]], '#ffffff'); for (const [x, y] of [[180, 54], [186, 55], [193, 56]]) p.poly([[x - 1, y + 2], [x + 2, y + 2], [x + 0.5, y - 1]], '#ffffff');
  p.line([[188, 38], [194, 36], [201, 38]], ink, 2).rect(193, 39, 6, 4, gold).rect(194, 39, 2, 4, ink).line([[192, 43], [199, 43]], ink).rect(173, 40, 2, 2, ink).curve([[178, 43], [184, 44], [189, 47]], grey).curve([[203, 40], [208, 44], [206, 50]], grey).line([[176, 37], [180, 40]], pale);
  part(p, (q) => q.poly([[208, 36], [221, 31], [214, 43]], white).poly([[211, 37], [217, 34], [213, 41]], coral), ink);
  // Whiskers that go where the water goes.
  p.line(smooth([[172, 42], [163, 34], [165, 22], [154, 16], [146, 21]]), ink, 3).line(smooth([[172, 42], [163, 34], [165, 22], [154, 16], [146, 21]]), white).line(smooth([[180, 62], [178, 70], [184, 74]]), white, [3, 2, 1]).line(smooth([[187, 65], [187, 73], [193, 76]]), pale, [3, 2, 1]);

  // Coral, a turtle that has seen this before, and small fish.
  const branch = (x, y, n, a, c, r) => { const e = [x + n * Math.cos(a), y + n * Math.sin(a)]; p.line([[x, y], e], ink, r + 2); if (n > 4) { branch(...e, n * 0.74, a - 0.5, c, Math.max(1, r - 0.8)); branch(...e, n * 0.7, a + 0.45, c, Math.max(1, r - 0.8)); } p.line([[x, y], e], c, r); };
  branch(252, 108, 10, -1.75, red, 3.4); branch(138, 110, 7, -1.5, dark, 2.6); branch(80, 111, 6, -1.6, dark, 2.4);
  part(p, (q) => q.poly([[18, 105], [9, 110], [7, 113], [19, 110]], grey).poly([[33, 105], [33, 113], [39, 113], [40, 105]], grey).oval(46, 101, 4, 3, grey).blob([[13, 105], [18, 99], [28, 97], [38, 100], [42, 105], [28, 108]], slate).line([[14, 106], [41, 106]], pale, 2), ink);
  p.line([[22, 99], [25, 103], [32, 103], [35, 99]], blue).line([[25, 103], [22, 105]], blue).line([[32, 103], [35, 105]], blue).rect(47, 100, 1, 2, ink);
  for (const [x, y, c] of [[84, 88, coral], [92, 92, white], [80, 95, white], [88, 99, coral], [16, 24, grey], [24, 20, grey], [10, 31, grey]]) p.rect(x, y, 5, 2, c).dots([[x + 1, y - 1], [x + 2, y - 1], [x - 1, y - 1], [x - 1, y + 2], [x - 2, y - 1], [x - 2, y + 2]], c).dot(x + 4, y, ink);
  for (const [x, y, r] of [[168, 30, 1], [140, 12, 1], [226, 84, 1], [252, 60, 2], [250, 50, 1], [122, 92, 2], [126, 84, 1], [72, 58, 1]]) p.ring(x, y, r, r, grey);
  return p;
};
