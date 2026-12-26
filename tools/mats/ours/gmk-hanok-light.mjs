// Our own: the courtyard of a Korean house in autumn, with indigo cloth drying and jars of soy sauce.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'The yard of a tiled Korean house, with sauce jars, indigo cloth drying and a persimmon tree.';

const beige = '#cfcabc', ink = '#2b2a2c', tile = shades('#5a5958'), wood = shades('#8b5a45'), blue = shades('#185195'), orange = shades('#e06a2c'), paper = '#f3eddc', wall = '#ded9cb', sand = ['', '', '', '#af977a', '#c9b79a', '#d8c7a9'], jar = [ink, '#3c211f', '#4a2623', '#633530', '#7a463d', '#a8776a', '#d9ab9a'], stone = shades('#a39c8e');

/** A tiled roof from the front: `x0` to `x1` is the ridge, `a` to `b` the eaves, which turn up at the ends. */
function roof(p, x0, x1, a, b, top, foot, lift, tone, edge, gap) {
  const mid = (a + b) / 2, eave = (x) => foot - lift * Math.abs((x - mid) / ((b - a) / 2)) ** 2.6, ridge = (x) => top - lift * 0.5 * Math.abs((x - mid) / ((x1 - x0) / 2)) ** 2.4;
  const xs = (u, v) => Array.from({ length: 25 }, (_, i) => u + ((v - u) * i) / 24);
  return part(p, (l) => {
    l.poly([...xs(x0, x1).map((x) => [x, ridge(x)]), [x1 + 5, top + (foot - top) * 0.52], ...xs(b, a).map((x) => [x, eave(x)]), [x0 - 5, top + (foot - top) * 0.52]], tone[3]);
    const n = Math.round((b - a) / gap);
    for (let i = 0; i <= n; i++) { const t = i / n, u = x0 - 3 + (x1 - x0 + 6) * t, v = a + (b - a) * t; for (let y = top; y <= foot; y++) { const k = (y - top) / (foot - top), x = Math.round(u + (v - u) * k ** 1.25); if (y < eave(x) && l.has(x, y)) l.dot(x, y, tone[1]).dot(x + 1, y, (c) => tone[i < n * 0.45 ? 5 : 4]); } }
    l.line(xs(a, b).map((x) => [x, eave(x)]), tone[5]);
  }, edge);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#ded9cb', beige, '#d9cfbb', '#d8c7a9'], (x, y) => y / 60, { soft: 0.5 }));
  // The village behind, only roofs.
  const far = [0, '#b3ab9d', 0, '#bdb5a6', '#bdb5a6', '#a9a194'], near = [0, '#968f85', 0, '#a39b8f', '#a39b8f', '#89827a'];
  for (const [x, y, n] of [[14, 38, 26], [52, 32, 22], [214, 34, 24], [250, 38, 22]]) { p.rect(x - n * 0.7, y, n * 1.4, 40, '#d9cfbb'); roof(p, x - n * 0.6, x + n * 0.6, x - n, x + n, y - 9, y + 3, 3, far, null, 4); }
  for (const [x, y, n] of [[30, 50, 26], [236, 50, 28]]) { p.rect(x - n * 0.8, y, n * 1.6, 40, '#c9b79a'); roof(p, x - n * 0.6, x + n * 0.6, x - n, x + n, y - 10, y + 4, 3, near, null, 5); }

  // The yard, and the low wall round it with tiles on top.
  p.rect(0, 84, w, 40, bands([sand[5], sand[4], sand[4], sand[3]], (x, y) => (y - 84) / 31, { soft: 0.6 }));
  part(p, (l) => { l.rect(-2, 62, w + 4, 23, stone[4]); for (let y = 64, k = 0; y < 84; y += 5, k++) for (let x = (k % 2) * 5 - 4; x < w; x += 10) l.rect(x, y, 8, 4, [stone[5], stone[3], wall][Math.floor(hash(x, y, 1, 2) * 3)]); l.rect(-2, 57, w + 4, 5, tile[3]).rect(-2, 57, w + 4, 1, tile[5]); for (let x = 0; x < w; x += 4) l.rect(x, 58, 1, 4, tile[1]).dot(x + 2, 61, tile[5]); }, ink);

  // The house: stone foot, wooden posts, paper doors, and the open floor in the middle.
  part(p, (l) => { l.rect(74, 86, 128, 9, stone[4]); for (let x = 74; x < 200; x += 16) l.rect(x, 87, 15, 7, stone[(x / 16) % 2 < 1 ? 5 : 3]); l.rect(74, 86, 128, 1, stone[6]); }, ink);
  part(p, (l) => {
    l.rect(82, 48, 112, 38, wall).rect(82, 48, 112, 6, wood[2]);
    for (let x = 83; x < 194; x += 4) l.rect(x, 48, 2, 3, wood[4]);
    l.rect(118, 54, 40, 26, jar[2]).rect(130, 58, 16, 14, '#d9cfbb').rect(130, 66, 16, 6, '#a9b08c').rect(137, 58, 1, 14, wood[2]);
    l.rect(82, 80, 112, 6, wood[3]).rect(82, 80, 112, 1, wood[5]); for (let x = 90; x < 194; x += 9) l.rect(x, 82, 1, 4, wood[1]);
    for (const x of [82, 116, 157, 191]) l.rect(x, 52, 4, 34, wood[4]).rect(x, 52, 1, 34, wood[5]).rect(x + 3, 52, 1, 34, wood[2]);
    for (const x of [90, 102, 165, 177]) { l.rect(x, 57, 11, 22, wood[2]).rect(x + 1, 58, 9, 20, paper); for (const d of [3, 6]) l.rect(x + 1 + d, 58, 1, 20, wood[3]); for (const y of [60, 66, 67, 73, 74]) l.rect(x + 1, y, 9, 1, wood[3]); }
  }, ink);
  p.rect(82, 52, 112, 2, ink);
  roof(p, 102, 174, 62, 214, 17, 49, 8, tile, ink, 6);
  // Its ridges, with a line of white plaster.
  for (const pts of [[[98, 13], [118, 16], [138, 17], [158, 16], [178, 13]], [[100, 17], [96, 30], [84, 38], [66, 41]], [[176, 17], [180, 30], [192, 38], [210, 41]]]) { const s = smooth(pts); part(p, (l) => l.line(s, tile[2], 3), ink); p.line(s.map(([x, y]) => [x, y - 1]), paper); }
  // A stone to step up by, with somebody's white rubber shoes on it.
  part(p, (l) => l.rect(126, 93, 24, 6, stone[4]).rect(126, 93, 24, 1, stone[6]), ink);
  for (const x of [132, 139]) part(p, (l) => l.rect(x, 91, 5, 2, paper).dot(x, 90, paper), ink);

  // Indigo cloth drying on the left.
  for (const x of [6, 72]) part(p, (l) => l.rect(x, 44, 2, 50, wood[4]), ink);
  p.curve([[7, 47], [39, 50], [73, 47]], ink);
  for (const [x, n, long, c] of [[10, 17, 34, blue], [29, 18, 38, [0, 0, blue[5], '#5f8fbb', '#6f9fc8', '#9fc3de']], [49, 19, 32, [0, 0, blue[3], blue[4], '#2f6fb0', '#5f8fbb']]]) part(p, (l) => { for (let i = 0; i < n; i++) { const k = i % 6, y = 49 + Math.round(Math.sin(((x + i - 7) / 66) * Math.PI) * 2 - 1); l.rect(x + i, y, 1, long + (k > 3 ? -1 : 0), c[k === 0 ? 5 : k > 3 ? 3 : 4]); } for (let i = 0; i < n; i++) l.dot(x + i, 47 + long, c[5]).dot(x + i, 45 + long, c[2]); }, ink);

  // The jars, on their own low terrace.
  part(p, (l) => l.rect(-2, 99, 74, 7, (x, y) => (y === 99 ? stone[6] : (x + (y > 102 ? 6 : 0)) % 13 === 0 ? stone[2] : y > 102 ? stone[3] : stone[4])), ink);
  const pot = (x, y, r, high) => part(p, (l) => {
    l.blob([[x - r * 0.62, y], [x - r, y - high * 0.55], [x - r * 0.7, y - high * 0.95], [x + r * 0.7, y - high * 0.95], [x + r, y - high * 0.55], [x + r * 0.62, y]], (u, v) => (u > x + r * 0.45 ? jar[2] : u < x - r * 0.5 ? jar[4] : jar[3]));
    l.rect(x - Math.round(r * 0.85), Math.round(y - high) - 1, Math.round(r * 1.7) + 1, 3, jar[2]).rect(x - Math.round(r * 0.85), Math.round(y - high) - 1, Math.round(r * 1.7) + 1, 1, jar[5]).rect(x - 1, Math.round(y - high) - 3, 3, 2, jar[3]);
    l.line([[x - r * 0.6, y - high * 0.7], [x - r * 0.72, y - high * 0.45]], jar[6]).line([[x - r + 2, y - high * 0.36], [x, y - high * 0.31], [x + r - 2, y - high * 0.36]], jar[2]);
  }, ink);
  pot(11, 99, 9, 21); pot(31, 99, 8, 17); pot(49, 99, 9, 22); pot(65, 99, 6, 12); pot(22, 105, 6, 10); pot(41, 106, 7, 12);

  // The persimmon tree, with most of its leaves gone, and a magpie that has seen the fruit.
  part(p, (l) => {
    l.curve([[236, 114], [234, 96], [238, 78], [234, 60], [238, 42], [234, 24], [240, 8]], wood[2], [9, 7, 6, 5, 3, 2]);
    for (const [pts, n] of [[[[236, 66], [224, 54], [212, 50], [202, 40]], [4, 1.4]], [[[238, 52], [248, 42], [262, 38]], [4, 2]], [[[236, 38], [226, 28], [214, 24], [206, 14]], [3, 1.2]], [[[237, 28], [248, 20], [258, 8]], [3, 1.2]], [[[212, 50], [206, 54], [200, 54]], [2, 1.2]], [[[250, 41], [254, 50], [260, 54]], [2, 1.2]]]) l.curve(pts, wood[2], n);
  }, ink);
  p.curve([[233, 112], [232, 96], [236, 78], [232, 60], [236, 42]], wood[4]);
  for (const [x, y] of [[202, 46], [212, 57], [222, 61], [205, 20], [214, 31], [226, 36], [246, 50], [257, 45], [252, 26], [257, 15], [240, 13], [230, 18], [222, 46], [255, 58], [198, 60], [246, 33]]) part(p, (l) => l.oval(x, y, 3, 2.5, (u, v) => orange[u > x + 1 || v > y + 1 ? 3 : 4]).dot(x - 1, y - 1, sand[5]).line([[x - 1, y - 3], [x + 1, y - 3]], '#a9b08c'), ink);
  for (const [x, y] of [[209, 45], [232, 8], [218, 21], [250, 16], [242, 40], [229, 50]]) p.dots([[x, y], [x + 1, y], [x + 2, y + 1], [x + 1, y + 1]], orange[2]);
  // Fallen fruit in a basket, and the dog that guards it lying down.
  part(p, (l) => { for (const [x, y] of [[208, 98], [213, 96], [218, 98], [211, 99], [216, 100]]) l.oval(x, y, 3, 2.4, orange[y > 98 ? 4 : 5]); l.poly([[203, 100], [223, 100], [220, 109], [206, 109]], (x, y) => ((x + (y >> 1) * 2) % 4 < 2 ? sand[3] : sand[5])).rect(203, 100, 21, 1, paper); }, ink);
  p.oval(178, 109, 17, 2, sand[3]);
  part(p, (l) => { l.blob([[163, 105], [168, 98], [180, 96], [190, 99], [194, 106], [190, 109], [166, 109]], (x, y) => (y > 105 || x > 188 ? '#d8c7a9' : paper)); l.blob([[186, 100], [189, 92], [196, 92], [197, 99], [192, 101], [193, 96], [190, 101]], paper); }, ink);
  part(p, (l) => l.poly([[161, 99], [161, 92], [166, 97]], paper).poly([[167, 97], [172, 92], [172, 100]], '#d8c7a9').blob([[153, 105], [159, 99], [166, 96], [173, 99], [174, 105], [168, 109], [156, 109]], paper), ink);
  p.line([[161, 103], [163, 103]], ink).line([[168, 103], [170, 103]], ink).rect(153, 104, 2, 2, ink).line([[155, 108], [160, 107]], sand[3]);
  // A magpie on the ridge.
  p.stamp(118, 6, `
...iii........
..iiiii.......
iiiiiii.......
...iiiiii.....
...wwibbbi....
...wwwibbbii..
....wwwiiiiii.
.....www...iiii
......i.......
......i.......`, { i: ink, w: paper, b: blue[4] });
  return p;
};
