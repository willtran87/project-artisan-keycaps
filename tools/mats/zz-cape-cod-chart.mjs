// After NOAA's nautical chart of Cape Cod Bay.
import { Pic, hash, shades } from './kit.mjs';

const land = shades('#f0d79a'), marsh = shades('#a8c57e'), brown = shades('#a07a4a'), mag = shades('#cf62b4'), purple = shades('#96529f');
const water = '#fcfaf2', shoal = '#a5dbea', shelf = '#d8f0f4', grid = '#e4e4e6', ink = '#b4b6c2', coast = brown[0];
const { cos, sin, PI, round, hypot, floor } = Math;

/** A compass rose: two rings with dots between them, and a star that points north. */
function rose(p, x, y, r) {
  p.oval(x, y, r + 1, r + 1, water);
  p.ring(x, y, r, r, mag[4]); p.ring(x, y, r - 4, r - 4, mag[4]);
  for (let i = 0; i < 36; i++) { const t = (i * PI) / 18; if (i % 9 === 0) p.line([[x + (r - 3) * cos(t), y + (r - 3) * sin(t)], [x + (r - 1) * cos(t), y + (r - 1) * sin(t)]], mag[4]); else p.dot(x + (r - 2) * cos(t), y + (r - 2) * sin(t), mag[5]); }
  for (let k = 1; k < r * 0.36; k++) p.dots([[x - k, y - k], [x + k, y - k], [x - k, y + k], [x + k, y + k]], mag[4]);
  for (let k = r - 6; k > 0; k--) { const wide = floor((r - 5 - k) / 3); for (let o = -wide; o <= wide; o++) { const c = o < 0 ? mag[4] : mag[2]; p.dot(x + o, y - k, c).dot(x - o, y + k, c).dot(x + k, y + o, c).dot(x - k, y - o, c); } }
  p.dot(x, y, water).poly([[x - 2.5, y - r - 1], [x, y - r - 5], [x + 2.5, y - r - 1]], mag[3]);
}
/** A line of dashes. */
const dashes = (p, pts, c, on = 4, off = 3) => { const l = p.layer(); l.line(pts, c); let n = 0; const [[x0, y0]] = pts, all = []; l.px.forEach((v, i) => { if (v) all.push([i % l.w, floor(i / l.w)]); }); all.sort((a, b) => hypot(a[0] - x0, a[1] - y0) - hypot(b[0] - x0, b[1] - y0)); for (const [x, y] of all) if (n++ % (on + off) < on) p.dot(x, y, c); };
/** A lighthouse: a dark dot with a magenta flare the shape of a drop. */
const light = (p, x, y, turn) => { const at = (a, b) => [x + a * cos(turn) - b * sin(turn), y + a * sin(turn) + b * cos(turn)]; p.poly([at(0, 0), at(5, -2.4), at(7, -2.4), at(8.6, 0), at(7, 2.4), at(5, 2.4)], mag[4]); p.rect(round(x) - 1, round(y) - 1, 3, 3, coast).dot(x, y, land[6]); };
const BUOY = `
  .m.
  mmm
  mmm
  .m.
  ...
  .k.`;

export default (w, h) => {
  const p = new Pic(w, h, water);
  // Lines of latitude and longitude, the edge of the deep, and two old courses.
  for (const x of [14, 54, 94, 134, 174, 214]) p.rect(x, 0, 1, h, grid);
  for (const y of [24, 64, 104]) p.rect(0, y, w, 1, grid);
  p.curve([[24, -2], [34, 8], [46, 6], [58, 9], [74, 5], [92, 12], [108, 9], [122, 4], [142, 8], [160, 18], [176, 34], [188, 56], [198, 82], [207, 116]], ink);
  p.line([[90, 22], [118, 49]], ink).line([[76, 104], [130, 50]], ink);

  // The land: the mainland with its bay on the left, and the arm of the Cape.
  const l = p.layer();
  l.poly([[-2, -2], [5, -2], [8, 5], [11, 10], [15, 15], [20, 20], [20, 24], [18, 26], [19, 33], [15, 34], [13, 37], [12, 42], [10, 44], [13, 46], [12, 49], [9, 48], [8, 45], [3, 47], [4, 52], [8, 56], [11, 61], [15, 65], [20, 68], [27, 70], [31, 66], [35, 65], [38, 69], [44, 73], [43, 78], [45, 83], [47, 88], [47, 94], [48, 97], [45, 101], [45, 107], [46, 111], [48, 116], [-2, 116]], land[4]);
  l.line([[19, 32], [23, 40], [28, 47]], land[4], 2).line([[30, 48], [25, 49], [22, 52]], land[4], 3).line([[24, 69], [21, 62], [19, 57]], marsh[4], 2).line([[18, 57], [23, 56]], marsh[4], 3);
  l.poly([[116, 30], [118, 26], [122, 23], [130, 22], [140, 24], [150, 28], [157, 32], [163, 38], [168, 45], [173, 55], [177, 64], [181, 74], [184, 86], [187, 98], [189, 108], [190, 116], [170, 116], [173, 108], [173, 90], [170, 84], [168, 78], [166, 74], [162, 73], [160, 80], [159, 86], [160, 92], [157, 95], [154, 92], [156, 86], [156, 70], [156, 58], [154, 46], [151, 39], [146, 34], [140, 30], [134, 31], [130, 34], [129, 38], [131, 41], [134, 41], [130, 44], [126, 42], [123, 38], [121, 33]], land[4]);

  // Shallow water: a pale shelf along every coast, and a deeper blue right beside it.
  const edge = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (l.has(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => !l.has(x + i, y + j))) edge.push([x, y]);
  const bay = [[4, 46], [14, 36], [19, 35], [28, 48], [30, 56], [26, 64], [26, 69], [14, 64], [5, 53]], flats = [[156, 70], [150, 76], [146, 86], [139, 95], [134, 107], [144, 103], [152, 99], [157, 102], [161, 97], [166, 104], [168, 116], [174, 116], [174, 80], [164, 72]];
  const far = p.layer(); for (const [x, y] of edge) far.oval(x, y, 11, 11, water);
  far.outline(shoal); p.each((c, x, y) => (far.get(x, y) === shoal ? shoal : c));
  for (const [x, y] of edge) p.oval(x, y, 5, 5, shelf);
  p.blob(flats, shelf).blob(bay, shelf);
  for (const [x, y] of edge) p.oval(x, y, 2.4, 2.4, shoal);
  p.blob([[5, 48], [14, 37], [19, 36], [27, 49], [21, 60], [14, 63], [6, 53]], shoal).blob([[156, 72], [152, 78], [149, 88], [143, 96], [152, 95], [160, 95], [166, 96], [171, 106], [174, 100], [174, 82], [164, 73]], shoal);
  p.poly([[160, 90], [163, 84], [167, 81], [165, 86]], water);

  // Marsh, ponds and roads.
  const on = (x, y) => l.has(x, y), top = p.layer();
  for (const b of [[[0, -2], [6, -2], [9, 6], [11, 12], [10, 17], [6, 18], [8, 10], [4, 4]], [[11, 27], [18, 26], [19, 33], [12, 33]], [[43, 100], [48, 98], [46, 106], [44, 108]], [[123, 36], [128, 36], [134, 42], [129, 45], [125, 42]], [[116, 30], [118, 27], [121, 29], [121, 32]], [[154, 66], [158, 68], [158, 80], [160, 92], [157, 96], [153, 92]], [[166, 78], [172, 79], [176, 86], [176, 116], [168, 116]], [[160, 68], [166, 67], [167, 73], [162, 74]], [[156, 50], [161, 51], [160, 55], [156, 55]], [[184, 102], [190, 104], [190, 114], [186, 112]]]) top.blob(b, marsh[4]);
  for (const r of [[[-1, 20], [6, 19], [12, 22], [18, 22]], [[13, 14], [12, 26], [8, 36], [2, 44], [-1, 46]], [[-1, 60], [8, 62], [16, 69], [28, 73], [38, 74], [41, 82], [43, 94], [42, 104], [42, 116]], [[8, 62], [6, 70], [-1, 74]], [[120, 28], [126, 26], [134, 27], [144, 29], [152, 34], [159, 43], [163, 54], [169, 64], [171, 74], [177, 82], [179, 94], [179, 116]], [[169, 64], [175, 66]], [[163, 54], [169, 52]], [[179, 94], [186, 97]], [[179, 106], [173, 109]]]) top.curve(r, brown[4]);
  for (const [x, y, a, b] of [[9, 70, 2, 1.4], [173, 60, 1, 2], [174, 70, 1.4, 1], [183, 88, 1.4, 1], [183, 107, 1.6, 1.4], [164, 45, 1, 1], [126, 32, 1.6, 1]]) top.oval(x, y, a, b, shoal);
  l.put(top, 0, 0, { only: on });
  for (const [x, y] of [[2, 10], [2, 26], [6, 30], [2, 38], [14, 18], [33, 69], [3, 67], [15, 72], [37, 80], [38, 90], [38, 100], [132, 24], [139, 26], [150, 31], [161, 40], [157, 44], [165, 50], [170, 56], [163, 60], [174, 74], [181, 82], [174, 92], [182, 92], [181, 101], [176, 104]]) l.dots([[x, y + 1], [x + 1, y], [x + 2, y + 1]], brown[5]);
  l.rim(() => land[6], () => land[3]);
  // Notes and scales on the mainland, as bars and rows of dashes.
  l.rect(3, 77, 31, 11, land[6]); for (let i = 0; i < 9; i++) l.rect(5 + i * 3, 80, 3, 2, i % 2 ? land[6] : brown[2]).rect(5 + i * 3, 84, 3, 2, i % 2 ? brown[2] : land[6]);
  for (const [x, y, a, b] of [[3, 77, 31, 1], [3, 87, 31, 1], [3, 77, 1, 11], [33, 77, 1, 11]]) l.rect(x, y, a, b, brown[3]);
  for (let j = 0; j < 7; j++) for (const [x, n] of [[4, 5], [23, 4]]) for (let i = 0; i < n; i++) if (j % 4 !== 3) l.rect(x + i * 3 + (j % 4 === 0 ? 1 : 0), 92 + j * 3, i === n - 1 ? 1 : 2, 1, x === 23 && j % 4 === 0 ? mag[4] : brown[5]);
  l.outline(coast);
  p.put(l);

  // The compass roses, the shipping lane over one of them, and the courses.
  rose(p, 85, 60, 16); rose(p, 195, 25, 15);
  p.poly([[191, -1], [202, -1], [232, 63], [232, 78]], purple[4]).line([[191, -1], [232, 78]], purple[2]).line([[202, -1], [232, 63]], purple[5]);
  dashes(p, [[208, 0], [231, 49]], mag[4], 5, 3); dashes(p, [[182, 0], [231, 96]], mag[5], 5, 3);
  for (const c of [[[34, 0], [39, 9], [47, 13], [54, 13], [59, 11], [66, 2]], [[47, 13], [51, 34], [55, 62], [58, 80], [58, 113]], [[59, 11], [64, 45], [69, 76]], [[59, 11], [116, 58]]]) for (let i = 1; i < c.length; i++) dashes(p, [c[i - 1], c[i]], mag[5]);

  // A few printed notes, as rows of dashes.
  for (const [x, y, n, c] of [[30, 14, 4, mag[5]], [78, 9, 4, mag[5]], [102, 17, 5, mag[5]], [68, 34, 6, shoal], [104, 4, 5, shoal], [164, 7, 6, shoal], [164, 14, 5, mag[5]], [120, 66, 4, mag[5]], [80, 88, 4, mag[5]], [122, 80, 3, mag[5]], [208, 96, 5, mag[5]], [62, 110, 4, mag[5]], [142, 110, 4, mag[5]]]) for (let i = 0; i < n; i++) p.rect(x + i * 3, y, 2, 1, c);
  // Soundings: pairs of small ticks, in uneven rows, on open water only.
  const marks = [[[0, 0], [0, 1], [2, 0], [2, 1]], [[0, 0], [0, 1], [2, 1]], [[0, 0], [0, 1]], [[0, 0], [2, 0], [2, 1]], [[0, 1], [2, 0], [2, 1]]];
  for (let j = 0; j < 20; j++) for (let i = 0; i < 36; i++) {
    const x = 1 + round(i * 6.6 + (j % 2) * 3.3 + hash(i, j, 1, 4) * 2), y = 1 + j * 6 + round(hash(i, j, 2, 4) * 2);
    let free = true; for (let b = -1; b < 3; b++) for (let a = -1; a < 4; a++) if (![water, shelf, null].includes(p.get(x + a, y + b))) free = false;
    if (free) p.dots(marks[floor(hash(i, j, 3, 4) * marks.length)].map(([a, b]) => [x + a, y + b]), ink);
  }
  // Lighthouses and buoys.
  light(p, 117, 30, PI); light(p, 167, 43, -0.5); light(p, 183, 80, -0.3); light(p, 31, 48, 0.4); light(p, 129, 44, 1.6);
  for (const [x, y, c] of [[43, 34, mag[3]], [70, 20, purple[2]], [108, 88, mag[3]], [132, 68, purple[2]], [146, 14, mag[3]], [204, 72, purple[2]], [220, 104, mag[3]], [94, 100, purple[2]], [62, 78, mag[3]], [188, 6, purple[2]]]) p.rect(x - 1, y - 1, 5, 8, water).stamp(x, y, BUOY, { m: c, k: coast });
  return p;
};
