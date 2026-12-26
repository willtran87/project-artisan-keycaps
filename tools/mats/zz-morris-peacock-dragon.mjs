// After William Morris's Peacock and Dragon.
import { Pic, hash, shades } from './kit.mjs';

const buff = shades('#d9b375'), gold = shades('#eccb82'), olive = shades('#83813c'), coral = shades('#dc7750'), red = shades('#cf4233'), blue = shades('#2f5c86'), grey = shades('#7f95a3'), cream = shades('#f5e3b8');
const ground = buff[4], line = '#2b2212';
const { cos, sin, PI, floor } = Math;

/** Draw something on its own layer, with a dark line round it. */
const on = (p, draw, edge = line) => { const l = p.layer(); draw(l); if (edge) l.outline(edge); p.put(l); };
/** A broad leaf from (x, y) towards `turn`: two tones, a pale rib and a few veins, with a pale edge as on the cloth. */
function leaf(p, x, y, turn, long, wide, c = olive, edge = cream[4], ribs = 3) {
  const at = (a, b) => [x + a * cos(turn) - b * sin(turn), y + a * sin(turn) + b * cos(turn)], up = cos(turn) >= 0 ? -1 : 1;
  on(p, (l) => { l.blob([at(0, 0), at(long * 0.2, -wide * 0.4), at(long * 0.55, -wide / 2), at(long, 0), at(long * 0.55, wide / 2), at(long * 0.2, wide * 0.4)], c[3]); l.blob([at(0, 0), at(long * 0.2, up * wide * 0.4), at(long * 0.55, up * wide / 2), at(long, 0), at(long * 0.5, 0)], c[4]);
    for (let i = 0; i < ribs; i++) for (const s of [1, -1]) { const a = long * (0.2 + i * 0.2); l.line([at(a, 0), at(a + wide * 0.2, s * wide * 0.27)], c[2]); }
    l.line([at(1, 0), at(long * 0.85, 0)], c[1]); }, edge);
}
/** A long feather that ends in an eye. */
function feather(p, points, c, eye = true) {
  on(p, (l) => { l.curve(points, c[4], [2, 3.4, 4]); l.curve(points, c[2]); });
  if (eye) { const [x, y] = points.at(-1); on(p, (l) => { l.oval(x, y, 2.7, 3, gold[4]); l.oval(x, y, 1.4, 1.7, blue[4]); l.dot(x, y, blue[1]); }); }
}

const tint = { o: coral[4], O: coral[5], d: coral[2], k: line, w: cream[5], t: cream[5], r: red[4], y: gold[4], b: blue[4], B: blue[2], g: grey[4], G: grey[2], c: cream[4] };
const HEAD = `
  ......OOOO.....
  ....OOoooOOO...
  ..OOoowwkoooOO.
  .OooookwkooooOO
  OkooooookooooooO
  oooooooooooooooo
  kkkkkkkkkooooooo
  .t.t.t.kkkoooooo
  ........kkoooooo
  rrr.t.t.kooooooo
  ..rkkkkkooooooo
  ..ooooooooooooo
  ...ddddddddoo`;
const PLUME = `
  .b.
  byb
  bbb
  .b.`;
const DAISY = `
  .g.g.
  ggGgg
  .GyG.
  ggGgg
  .g.g.`;

/** The peacock, facing left. */
function peacock(p) {
  for (const [c, ...pts] of [[coral, [92, 66], [103, 78], [112, 88]], [gold, [91, 68], [102, 82], [111, 97]], [coral, [90, 68], [99, 82], [105, 100]], [gold, [88, 68], [95, 80], [99, 95]], [gold, [90, 70], [99, 77], [106, 89]], [coral, [88, 70], [95, 77], [100, 86]], [gold, [86, 70], [91, 76], [94, 85]]]) feather(p, pts, c);
  // Legs, then a scaly body.
  on(p, (l) => { for (const [x, d] of [[74, -1], [83, 1]]) l.line([[x, 76], [x + d, 90]], gold[4], 2).line([[x + d - 4, 91], [x + d + 3, 91]], gold[4], 1.6); });
  on(p, (l) => { l.blob([[59, 66], [63, 59], [72, 56], [86, 60], [95, 69], [89, 76], [78, 80], [67, 78], [61, 73]], gold[4]); l.each((c, x, y) => { const j = floor(y / 3), i = (x + (j % 2) * 3) % 6, k = y % 3; return (k === 2 && i > 0 && i < 5 && (i === 2 || i === 3)) || (k === 1 && (i === 1 || i === 4)) || (k === 0 && (i === 0 || i === 5)) ? coral[3] : c; }); l.rim(null, () => buff[2]); });
  // Neck and head.
  const n = p.layer();
  n.curve([[64, 64], [70, 57], [72, 51], [67, 46]], blue[4], [11, 8, 5.4, 5]); n.oval(66, 46, 3, 2.6, blue[4]);
  n.rim(() => blue[5], () => blue[2]);
  for (const [x, y] of [[69, 53], [71, 57], [66, 58], [68, 61]]) n.line([[x - 1, y], [x, y + 1], [x + 1, y]], blue[2]);
  n.line([[63, 46], [59, 48]], gold[4], [2.6, 1]); n.dots([[65, 45], [66, 45], [65, 47], [66, 47], [67, 46]], cream[5]).dots([[65, 46], [66, 46]], line);
  n.outline(line);
  for (const [x, y] of [[70, 35], [75, 36], [79, 39], [80, 44]]) p.line([[68, 44], [x, y]], blue[2]).stamp(x - 1, y - 2, PLUME, tint);
  p.put(n);
  // The red wing: a round shoulder with a curl, then two rows of long feathers.
  on(p, (l) => {
    l.blob([[62, 65], [66, 60], [74, 58], [86, 58], [97, 63], [104, 71], [94, 71], [80, 72], [68, 72], [63, 69]], red[4]);
    for (const pts of [[[75, 61], [90, 61], [103, 70]], [[76, 64], [90, 65], [101, 70]], [[76, 67], [88, 68], [97, 70]], [[75, 70], [84, 70], [92, 71]]]) l.curve(pts, red[2]);
    for (const pts of [[[75, 60], [88, 59], [98, 65]], [[76, 63], [88, 63], [98, 68]]]) l.curve(pts, red[5]);
    l.curve([[84, 57], [87, 64], [84, 72]], cream[4]); l.curve([[74, 57], [77, 64], [73, 73]], cream[4], 1.8);
    l.curve([[70, 61], [66, 62], [65, 66], [68, 69], [71, 67], [70, 64], [68, 65]], cream[4], 1.4);
  });
}

/** The dragon, facing left, with a wing up and a curled tail. */
function dragon(p) {
  on(p, (l) => { l.curve([[96, 20], [104, 24], [111, 20], [110, 12], [104, 11], [103, 16], [106, 17]], coral[4], [7, 5, 4, 3, 2.6, 2]); l.rim(() => coral[5], () => coral[2]); });
  on(p, (l) => { for (const pts of [[[95, 20], [99, 25], [97, 28]], [[83, 20], [81, 25], [78, 28]]]) l.curve(pts, coral[3], [6, 4, 3]); for (const x of [97, 77]) l.line([[x + 1, 28], [x - 4, 29]], coral[3], 2).dots([[x - 5, 29], [x - 5, 30], [x - 2, 30], [x + 1, 30]], gold[4]); });
  const b = p.layer();
  b.curve([[100, 21], [90, 18], [82, 20], [78, 15], [79, 8]], coral[4], [7, 10, 11, 9, 7]);
  b.rim(() => coral[5], () => coral[2]);
  for (const [x, y] of [[74, 15], [75, 18], [78, 21], [82, 23], [86, 23], [90, 22]]) b.line([[x, y], [x + 1, y]], cream[4], 2);
  for (const [x, y] of [[81, 12], [82, 16], [87, 17], [92, 18], [96, 20]]) b.line([[x, y - 1], [x + 1, y], [x, y + 1]], coral[2]);
  b.stamp(67, 1, HEAD, tint);
  b.outline(line);
  p.put(b);
  on(p, (l) => l.curve([[80, 6], [84, 5], [88, 1], [88, -3]], gold[4], [2, 3.4, 2.4, 1]));
  for (const [x, y, c] of [[104, 13, coral[4]], [110, 9, coral[5]], [113, 4, coral[4]], [111, -2, coral[5]], [103, -4, coral[4]]]) on(p, (l) => l.oval(88, 17, 2.4, 2.4, c).line([[88, 17], [(88 + x) / 2 + 1, (17 + y) / 2 - 1], [x, y]], c, [3, 5, 1.4]));
}

/** Half a repeat, from between the peacocks (x = 56) to the blue crown (x = 115). The other half is its mirror image. */
function half(w, h) {
  const p = new Pic(w, h, ground);
  // Little leaves in the ground, only a shade darker than it.
  for (let j = 0; j < 15; j++) for (let i = 0; i < 9; i++) { const t = hash(i, j, 0, 3) * 6, x = 54 + i * 8 + (j % 2) * 4, y = 3 + j * 8; p.curve([[x, y], [x + 3 + cos(t) * 2, y + sin(t) * 2], [x + cos(t) * 6, y + sin(t) * 6]], buff[3], [1, 2.4, 1]); }
  // Broad olive leaves behind everything.
  for (const [x, y, t, l, d] of [[88, 46, -0.9, 18, 12], [92, 54, -0.1, 18, 13], [92, 42, -0.2, 18, 11], [104, 60, -0.6, 15, 11], [116, 84, -2.2, 22, 13], [115, 82, -PI / 2, 24, 11], [108, 34, -2.9, 18, 9], [114, 34, -PI / 2, 14, 10], [60, 84, -0.4, 15, 10], [62, 92, 0.1, 13, 7], [80, 90, -1.1, 10, 7]]) leaf(p, x, y, t, l, d);
  // The tree between the dragons.
  for (const [x, y, t, l, d, c] of [[57, 30, -0.35, 16, 9], [57, 24, -0.75, 18, 9], [57, 15, -0.7, 16, 8], [57, 8, -0.6, 14, 8], [56, 30, -PI / 2, 15, 9, coral], [56, 14, -PI / 2, 17, 9, coral]]) leaf(p, x, y, t, l, d, c ?? olive);
  // Blue-grey leaves and flowers over the peacocks' heads.
  leaf(p, 58, 43, -0.75, 15, 7, grey); leaf(p, 60, 31, 0.25, 15, 7, grey);
  for (const [x, y] of [[82, 30], [85, 36], [83, 43], [80, 50], [87, 51], [56, 48], [56, 55], [56, 62], [57, 70]]) p.stamp(x - 2, y - 2, DAISY, tint);
  leaf(p, 115, 17, -PI / 2, 15, 7, coral, cream[4], 2);
  // The crown: grey plumes over a blue ring with a flower in it.
  for (const t of [-3, -2.55, -2.1, -PI / 2]) leaf(p, 115, 48, t, 13.4, 6, grey, line, 1);
  on(p, (l) => l.oval(115, 54, 9, 8, blue[3]).oval(115, 55, 6.4, 6, gold[4])); 
  p.ring(115, 54, 8.4, 7.4, blue[5]);
  on(p, (l) => l.line([[115, 60], [115, 50]], coral[4], [3, 5, 1]).line([[115, 60], [110, 54]], coral[3], [3, 3, 1]));

  // The branch the peacocks stand on, and scrolls below it.
  on(p, (l) => { l.curve([[62, 104], [70, 96], [84, 93], [100, 95], [110, 104]], olive[4], [2, 5, 6, 5, 2]); l.rim(() => olive[5], () => olive[2]); }, cream[4]);
  for (const [x, y, t, l, d, c] of [[72, 101, 0.5, 15, 8], [98, 100, 2.2, 15, 8], [84, 114, -PI / 2, 15, 8, coral], [84, 114, -0.5, 13, 7], [84, 114, -2.6, 13, 7], [104, 114, -1, 14, 8], [66, 114, -1.4, 11, 6], [115, 116, -PI / 2, 15, 9, coral]]) leaf(p, x, y, t, l, d, c ?? olive);
  // The striped bud between the peacocks.
  for (const x of [68, 63, 56]) on(p, (l) => l.curve([[57, 112], [(x + 57) / 2 + (x > 56 ? 3 : -1), 100], [x, 86]], x === 63 ? cream[4] : coral[4], [6, 7, 1]).curve([[57, 111], [(x + 57) / 2 + (x > 56 ? 3 : -1), 100], [x, 90]], x === 63 ? gold[2] : coral[2]));

  dragon(p); peacock(p);
  return p;
}

export default (w, h) => {
  const tile = half(w, h), p = new Pic(w, h, ground);
  return p.all((x, y) => { const d = (((x - 56) % 118) + 118) % 118; return tile.get(56 + Math.min(d, 118 - d), y); });
};
