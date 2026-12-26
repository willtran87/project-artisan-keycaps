// Our own: a ship frozen in for the winter, right under the pole star.
import { Pic, bands, hash, shades, step } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A three masted ship frozen into the ice under an arch of green light, and a bear with her cub looking on.';

const dark = ['#0b0d10', '#121519', '#15222a', '#17323a', '#1a4a50'], arch = ['#eef3b4', '#c9dd8a', '#8bcf88', '#4db986', '#22a088', '#148a8b', '#106d71', '#12474e'], ice = ['#1b4d57', '#2f7478', '#64a79c', '#a9d3bb', '#e4f1d6'], ink = '#07090b', wood = shades('#5a4a3a'), lamp = '#ffcf7a', warm = '#e88f45', fur = ['#7fa79b', '#c3d9c4', '#f0f4e0'];
const { sin, hypot, floor, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([dark[1], dark[1], dark[2], dark[3]], (x, y) => y / 90, { soft: 0.6 }));
  const cx = 138, foot = 90;
  // The arch of light from one side of the world to the other, its rays pointing away from the middle.
  const glow = (rx, ry, tall, cols, seed) => {
    for (let y = 0; y < foot; y++) for (let x = 0; x < w; x++) {
      const a = Math.atan2((foot + 6 - y) / ry, (x - cx) / rx), r = hypot((x - cx) / rx, (foot + 6 - y) / ry) + 0.035 * sin(a * 9 + seed), ray = hash(floor(a * 46 + 1.2 * sin(a * 21)), seed, 2, 2), t = (r - 1) / (tall * (0.62 + 0.55 * ray));
      if (t < 0 || t > 1) continue;
      const k = step(t * (cols.length + 0.6) - 0.5, x, y, 0.5); if (k < cols.length - 1) p.dot(x, y, cols[Math.max(0, k)]); else if ((x + y) % 2) p.dot(x, y, cols[cols.length - 1]);
    }
  };
  glow(152, 80, 0.5, arch.slice(3), 3);
  glow(112, 56, 0.44, arch, 7);
  stars(p, 130, [arch[1], arch[0], arch[5]], 4, (x, y) => y < 74 && dark.includes(p.get(x, y)));
  // The pole star, exactly where it should be.
  const [sx, sy] = [134, 9]; p.line([[sx - 9, sy], [sx + 9, sy]], arch[1]).line([[sx, 0], [sx, sy + 9]], arch[1]).oval(sx, sy, 2.4, 2.4, '#ffffff').dots([[sx - 3, sy - 3], [sx + 3, sy - 3], [sx - 3, sy + 3], [sx + 3, sy + 3]], arch[0]).rect(sx - 5, sy, 11, 1, '#ffffff').rect(sx, sy - 5, 1, 11, '#ffffff');

  // Pack ice to the horizon: ridges with a lit side.
  p.rect(0, 84, w, h, bands([ice[0], ice[1], ice[1], ice[0]], (x, y) => (y - 84) / 32, { soft: 0.6 }));
  const slab = (x, y, a, b, lean) => part(p, (l) => l.poly([[x, y], [x + a * 0.25 + lean, y - b], [x + a * 0.6 + lean, y - b * 0.85], [x + a, y]], ice[3]).poly([[x + a * 0.55 + lean * 0.7, y - b * 0.75], [x + a * 0.6 + lean, y - b * 0.85], [x + a, y], [x + a * 0.5, y]], ice[1]).line([[x + a * 0.25 + lean, y - b], [x + a * 0.6 + lean, y - b * 0.85]], ice[4]), dark[2]);
  for (let i = 0; i < 26; i++) { const x = i * 10.5 - 6; slab(x, 88, 11, 3 + hash(i, 1, 6, 6) * 6, (hash(i, 2, 6, 6) - 0.5) * 6); }

  // The ship, leaning a little the way the ice pushes: x along, y down.
  const T = ([x, y]) => [x + (y - 84) * 0.06, y + (x - cx) * 0.05], P = (l, pts, c) => l.poly(pts.map(T), c), L = (l, pts, c, wide) => l.line(pts.map(T), c, wide);
  const masts = [[92, 24, 17], [130, 15, 21], [166, 26, 16]];
  // Ropes first, then masts and yards with the sails tied up on them.
  for (const [x, top, r] of masts) for (const s of [-1, 1]) { for (const k of [0.45, 0.75]) L(p, [[x, top + 6], [x + s * r * k, 78]], dark[0]); for (let y = top + 22; y < 76; y += 7) { const n = r * 0.75 * ((y - top - 6) / (72 - top)); L(p, [[x + s * 2, y], [x + s * n, y]], dark[0]); } }
  L(p, [[92, 26], [62, 74]], dark[0]); L(p, [[92, 27], [130, 40]], dark[0]); L(p, [[130, 18], [166, 40]], dark[0]); L(p, [[166, 28], [206, 66]], dark[0]); L(p, [[166, 44], [198, 69]], dark[0]);
  for (const [x, top, r] of masts) {
    part(p, (l) => { L(l, [[x, 84], [x, top]], wood[3], [4, 3, 2]); L(l, [[x - 1, 84], [x - 1, top + 6]], wood[5], 1); }, ink);
    for (const [y, k] of [[top + 9, 0.6], [top + 22, 0.85], [top + 37, 1]]) part(p, (l) => { L(l, [[x - r * k, y], [x + r * k, y]], wood[4], 2); for (let u = -r * k + 2; u < r * k - 2; u += 5) { const [a, b] = T([x + u + 2, y + 2]); l.oval(a, b, 2.4, 1.6, ice[3]).rect(a - 1, b - 1, 3, 1, ice[4]); } }, ink);
    part(p, (l) => { const [a, b] = T([x, top + 28]); l.poly([[a - 4, b - 3], [a + 4, b - 3], [a + 3, b + 2], [a - 3, b + 2]], wood[4]); }, ink);
  }
  part(p, (l) => L(l, [[186, 74], [212, 63]], wood[4], [4, 2]), ink);
  part(p, (l) => {
    P(l, [[58, 66], [72, 68], [78, 75], [172, 75], [180, 70], [196, 69], [190, 84], [182, 98], [74, 98], [64, 86]], wood[2]);
    P(l, [[58, 66], [72, 68], [78, 75], [172, 75], [180, 70], [196, 69], [194, 73], [181, 74], [174, 79], [76, 79], [70, 72], [59, 70]], wood[4]);
    P(l, [[64, 84], [189, 84], [187, 86], [65, 86]], arch[6]); L(l, [[70, 91], [186, 91]], wood[1]);
  }, ink);
  L(p, [[59, 66], [72, 68], [78, 75], [172, 75], [180, 70], [195, 69]], ice[4]);
  for (const x of [84, 96, 108, 120, 144, 156, 168]) { const [a, b] = T([x, 80]).map(round); p.rect(a - 1, b - 1, 4, 4, ink).rect(a, b, 2, 2, lamp); }
  for (const [x, y] of [[62, 73], [66, 74]]) { const [a, b] = T([x, y]).map(round); p.rect(a - 1, b - 1, 4, 5, ink).rect(a, b, 2, 3, lamp); }
  for (const [x, y] of [[112, 70], [186, 64]]) { const [a, b] = T([x, y]).map(round); part(p, (l) => l.rect(a, b, 2, 3, lamp).rect(a, b - 1, 2, 1, wood[4]), ink); }
  // Icicles, and the ice piled against her side.
  for (let x = 82; x < 172; x += 6) { const [a, b] = T([x, 76]).map(round); p.rect(a, b, 1, 2 + (x % 4), ice[4]); }
  for (const [x, y, a, b, d] of [[52, 100, 26, 14, 4], [72, 103, 24, 10, -3], [92, 101, 20, 8, 3], [140, 105, 26, 9, -4], [160, 104, 24, 14, 3], [178, 104, 26, 18, -5]]) slab(x, y, a, b, d);
  // A hole in the heap where the gangplank comes down, light on the snow.
  for (const [x, y, n] of [[116, 107, 26], [112, 109, 32], [118, 111, 28], [110, 113, 24]]) p.rect(x, y, n, 1, lamp);
  part(p, (l) => l.poly([[118, 80], [126, 80], [134, 107], [122, 107]], wood[4]).poly([[124, 80], [126, 80], [134, 107], [130, 107]], wood[3]), ink); for (let y = 85; y < 106; y += 4) p.line([[119 + (y - 80) * 0.15, y], [126 + (y - 80) * 0.28, y]], wood[2]);

  // Camp: a tent with a lamp in it, dogs, and somebody measuring the star.
  part(p, (l) => l.poly([[206, 108], [224, 80], [230, 80], [252, 108]], warm).poly([[228, 80], [252, 108], [234, 108]], '#b9633a').poly([[214, 108], [224, 88], [229, 108]], lamp).line([[226, 76], [226, 81]], wood[5]), ink);
  part(p, (l) => l.blob([[189, 109], [189, 96], [193, 92], [198, 95], [199, 109]], arch[6]).oval(194, 88, 3.6, 4, '#d9a27e').blob([[190, 90], [190, 84], [195, 82], [199, 86], [196, 86], [193, 88]], wood[5]).line([[195, 97], [188, 91], [187, 84]], arch[6], 3), ink);
  part(p, (l) => l.line([[191, 87], [182, 75]], lamp, 2).line([[184, 78], [182, 75]], wood[5], 2), ink);
  const DOG = `
..i...i........
.isi.isi.......
.isssssiiiiii..
iswsswsssssssi.
isiisiisssssssi
isswwsssswwwssi
.iswisssiwwwwsi
..iwwwiiiwwwii.
...iiiiiiiii...`;
  for (const [x, y, flip] of [[158, 104, false], [238, 104, true]]) p.stamp(x, y, DOG, { i: ink, s: fur[0], w: fur[2] }, { flip });

  // The bear and her cub on their hummock.
  part(p, (l) => l.blob([[-6, 120], [-6, 98], [8, 91], [28, 93], [46, 101], [58, 120]], (x, y) => (x + y > 142 ? ice[1] : y < 97 ? ice[4] : ice[3])), dark[2]);
  const bear = (x, y, k) => {
    part(p, (l) => l.blob([[x - 10 * k, y], [x - 11 * k, y - 10 * k], [x - 7 * k, y - 20 * k], [x + 1 * k, y - 24 * k], [x + 6 * k, y - 16 * k], [x + 8 * k, y - 5 * k], [x + 12 * k, y]], fur[2]).each((c, u, v) => (u < x - 6 * k || v > y - 3 * k ? fur[1] : c)), ink);
    p.curve([[x - 3 * k, y - 11 * k], [x + 2 * k, y - 6 * k], [x + 3 * k, y]], fur[0]);
    part(p, (l) => l.oval(x - 1 * k, y - 32 * k, 2 * k, 2 * k, fur[2]).blob([[x - 5 * k, y - 23 * k], [x - 4 * k, y - 30 * k], [x + 2 * k, y - 32 * k], [x + 8 * k, y - 30 * k], [x + 13 * k, y - 28 * k], [x + 13 * k, y - 25 * k], [x + 7 * k, y - 22 * k], [x + 2 * k, y - 19 * k]], fur[2]).each((c, u, v) => (v > y - 23.5 * k ? fur[1] : c)), ink);
    p.rect(x + 12 * k, y - 29 * k, 2, 2, ink).rect(x + 5 * k, y - 28 * k, k > 0.8 ? 2 : 1, k > 0.8 ? 2 : 1, ink);
  };
  bear(16, 98, 1.15); bear(37, 101, 0.62);
  return p;
};
