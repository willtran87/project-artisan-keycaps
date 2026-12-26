// Our own: a climb through a row of shrine gates at night, and somebody's lunch on the wall.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'Salmon red gates climbing a hill at night, and a stone fox keeping an eye on a packed lunch.';

const navy = shades('#14293c'), red = shades('#e75d6b'), plum = shades('#8d4757'), ink = '#081019', stone = shades('#62788c'), sky = ['#0e1c2b', '#14293c', '#1b364d', '#25465f', '#33586f'], warm = '#ffdca6', white = '#f3ead9';

/** A gate with its feet at `foot`; `s` is its size, 1 for the nearest. */
function gate(p, cx, foot, s) {
  const hw = 43 * s, top = foot - 99 * s, t = 9 * s, edge = s > 0.45 ? ink : navy[1], side = (x, mid) => (x > mid + t * 0.12 ? plum[3] : x < mid - t * 0.28 ? red[5] : red[4]);
  part(p, (l) => {
    for (const d of [-1, 1]) {
      const a = cx + d * hw, b = a - d * 2.5 * s;
      l.poly([[a - t / 2, foot], [b - t / 2, top], [b + t / 2, top], [a + t / 2, foot]], (x, y) => (y > foot - 9 * s ? (x > a ? ink : navy[2]) : side(x, a + (b - a) * ((foot - y) / (foot - top)))));
    }
    l.rect(Math.round(cx - hw - 7 * s), Math.round(top + 19 * s), Math.round(hw * 2 + 14 * s), Math.max(1, Math.round(6 * s)), (x, y) => (y > top + 22.5 * s ? plum[3] : red[4]));
    const bar = (up, a, b, c) => l.poly([[cx - hw - (13 - up) * s, a - 5 * s], [cx - hw * 0.5, a - 0.8 * s], [cx, a], [cx + hw * 0.5, a - 0.8 * s], [cx + hw + (13 - up) * s, a - 5 * s], [cx + hw + (11 - up) * s, b - 4 * s], [cx, b], [cx - hw - (11 - up) * s, b - 4 * s]], c);
    bar(2, top + 2 * s, top + 9 * s, (x, y) => ((y - top) > 5 * s ? plum[3] : red[4]));
    bar(0, top - 3 * s, top + 3 * s, (x, y) => (y - top < -4 * s ? '#4a7391' : '#2b4c66'));
    if (s > 0.3) l.rect(Math.round(cx - 4 * s), Math.round(top + 8 * s), Math.round(8 * s), Math.round(12 * s), navy[2]).rect(Math.round(cx - 2.5 * s), Math.round(top + 9.5 * s), Math.round(5 * s), Math.round(9 * s), '#c9a06a');
  }, edge);
  if (s > 0.9) p.line([[cx - hw + 6, top + 18], [cx - hw - 6, top + 18]], red[6]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[0], sky[1], sky[1], sky[2], sky[3]], (x, y) => y / 74 - (x - 190) ** 2 / 90000, { soft: 0.6 }));
  p.oval(236, 17, 8, 8, (x, y) => (Math.hypot(x - 240, y - 14.5) < 8 ? null : white));
  stars(p, 90, [white, warm, sky[4]], 5, (x, y) => y < 44);
  // Wooded hills with pointed tops.
  const trees = (y, high, long, c, seed) => { hills(p, y, high, long, c, seed); for (let x = 0; x < w; x += 6) { const n = 8 + hash(x, seed, 1, 1) * 9; let j = 0; while (j < h && p.get(x, j) !== c) j++; p.poly([[x + 0.5, j - n], [x + 5, j + 4], [x - 4, j + 4]], c); } };
  trees(44, 8, 50, sky[2], 6);
  trees(56, 9, 44, '#10273a', 3);

  // The slope, and the steps that go up it.
  p.poly([[0, 84], [60, 74], [150, 52], [200, 50], [260, 62], [260, 115], [0, 115]], bands(['#16303f', '#122838', '#0e2030'], (x, y) => (y - 50) / 50, { soft: 0.6 }));
  const at = (s) => [205 - 143 * s, 47 + 64 * s];
  for (let k = 0; k < 24; k++) { const s = 0.87 ** k * 1.12, [cx, y] = at(s), [, y2] = at(s * 0.87); p.poly([[cx - 47 * s, y], [cx + 47 * s, y], [cx + 47 * s, y2 + 1], [cx - 47 * s, y2 + 1]], stone[k < 5 ? 3 : 2]); p.rect(Math.round(cx - 47 * s), Math.round(y - Math.max(1, 3 * s)), Math.round(94 * s), Math.max(1, Math.round(3 * s)), k < 8 ? stone[1] : navy[1]); p.rect(Math.round(cx - 47 * s), Math.round(y - Math.max(1, 3 * s)) - 1, Math.round(94 * s), 1, stone[5]); }

  for (let k = 10; k >= 0; k--) { const s = 0.8 ** k, [cx, foot] = at(s); gate(p, cx, foot, s); }

  // Ferns on the bank, and one paper lantern where the way goes over the hill.
  for (const [x, y] of [[150, 90], [166, 78], [178, 84], [190, 70], [203, 62], [204, 80], [252, 74], [8, 98], [36, 88], [257, 92]]) for (const [a, b] of [[-6, -3], [-3, -6], [1, -7], [5, -5], [7, -2]]) p.line([[x, y], [x + a * 0.6, y + b], [x + a, y + b + 2]], a < 0 ? '#2f5a62' : '#1f434f');
  for (const [x, y] of [[196, 45]]) { p.rect(x, y - 2, 1, 9, ink); part(p, (l) => l.rect(x - 2, y - 8, 5, 7, (u) => (u > x + 1 ? '#f0a870' : warm)), ink); }

  // The wall along the path.
  part(p, (l) => { l.poly([[122, 115], [134, 98], [262, 98], [262, 116]], stone[2]); for (let j = 0; j < 3; j++) for (let x = 120 + j * 5; x < 262; x += 15) { const k = 11 + Math.round(hash(x, j, 1, 1) * 2); for (let v = 0; v < 5; v++) for (let u = 0; u < k; u++) if (l.has(x + u, 99 + j * 6 + v)) l.dot(x + u, 99 + j * 6 + v, stone[v === 0 ? 4 : hash(x, j, 2, 1) > 0.6 ? 2 : 3]); } }, ink);
  p.line([[135, 98], [260, 98]], stone[5]);

  // The stone fox on its block, with a bib.
  part(p, (l) => l.rect(204, 90, 46, 8, (x, y) => stone[y === 90 ? 6 : x > 236 ? 3 : 4]), ink);
  part(p, (l) => l.blob([[238, 88], [248, 82], [252, 68], [247, 54], [241, 45], [241, 56], [238, 66], [234, 76]], (x, y) => stone[x > 247 ? 3 : x < 243 && y < 64 ? 6 : 5]), ink);
  part(p, (l) => l.blob([[212, 89], [214, 76], [213, 66], [220, 58], [228, 62], [234, 70], [241, 80], [241, 89], [226, 89.5]], (x, y) => stone[x > 235 || (y > 80 && x > 221 && x < 225) ? 3 : x < 218 ? 6 : 5]), ink);
  p.curve([[238, 77], [230, 76], [226, 82], [228, 88]], stone[2]);
  part(p, (l) => l.poly([[214, 52], [214, 40], [220, 47]], stone[5]).poly([[220, 48], [226, 40], [227, 53]], stone[4]).blob([[202, 61], [206, 55], [212, 49], [221, 47], [228, 52], [227, 61], [219, 66], [210, 65]], (x, y) => stone[y > 62 ? 3 : x < 216 ? 6 : 5]), ink);
  p.line([[202, 60], [203, 60]], ink).line([[210, 55], [213, 57]], ink).line([[205, 63], [211, 63]], stone[2]).line([[222, 45], [224, 49]], red[3]);
  part(p, (l) => l.poly([[211, 65], [228, 62], [229, 66], [222, 77], [212, 75], [210, 68]], (x) => (x > 222 ? plum[4] : red[4])).line([[211, 66], [228, 63]], warm), ink);

  // The packed lunch: rice with a plum, salmon, egg and greens, and its lid.
  part(p, (l) => l.poly([[178, 98], [193, 85], [196, 86], [182, 98]], plum[2]).line([[178, 97], [193, 85]], plum[5]), ink);
  part(p, (l) => l.poly([[143, 84], [175, 84], [180, 91], [139, 91]], plum[1]).rect(139, 91, 42, 7, (x, y) => (y === 91 ? plum[5] : x > 170 ? plum[2] : plum[3])), ink);
  p.poly([[145, 85], [157, 85], [156, 90], [142, 90]], white).rect(149, 87, 3, 2, red[3]).poly([[159, 85], [166, 85], [167, 90], [158, 90]], '#f59a6e').line([[160, 86], [165, 86]], '#ffd0ac').line([[160, 88], [166, 88]], '#ffd0ac').rect(168, 85, 5, 3, '#f7cf5e').rect(170, 88, 6, 3, '#6f9a5e').dots([[171, 87], [173, 88], [175, 87]], '#a4c37a');
  return p;
};
