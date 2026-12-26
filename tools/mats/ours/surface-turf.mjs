// Our own: a lawn from the height of an ant, and what they found in it on Monday.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A lawn as the ants see it: tall blades, dew, a snail, a daisy, and a lost keycap being looked into.';

const deep = shades('#1d4d2c'), turf = shades('#36663c'), leaf = shades('#50824b'), haze = shades('#6f937b'), ink = '#0c2417', light = '#dbe6b4', dew = '#e9f5e6', cream = shades('#e6dcc0'), red = shades('#c4493c'), gold = '#e9b949', shell = shades('#b98a5a'), slug = shades('#c9b98f'), soil = shades('#8b8656');

export default (w, h) => {
  const p = new Pic(w, h, bands(['#c5d8a4', '#b3cba0', '#9dba94', haze[5], haze[4]], (x, y) => y / 92 + Math.abs(x - 150) * 0.0012, { soft: 0.6 }));
  // The sun, somewhere up there, broken into rounds by what is in the way.
  for (const [x, y, r] of [[150, 14, 11], [118, 26, 6], [184, 30, 7], [92, 10, 5], [212, 12, 5], [140, 44, 4], [66, 28, 4], [168, 52, 3]]) p.oval(x, y, r, r, light);

  // Blades: far ones are flat, near ones have a fold, a lit side and a line round them.
  const blade = (x, y, n, wide, bend, c, edge) => {
    const at = (t) => [x + bend * t * t, y - n * t + Math.abs(bend) * 0.25 * t ** 4], pts = Array.from({ length: 15 }, (_, i) => at(i / 14)), r = (t) => (wide / 2) * (1 - t ** 2.2) + 0.3;
    const left = pts.map(([a, b], i) => [a - r(i / 14), b]), right = pts.map(([a, b], i) => [a + r(i / 14), b]);
    const l = p.layer().poly([...left, ...right.slice().reverse()], c[1]);
    if (c[0] !== c[1]) l.poly([...left, ...pts.slice().reverse()], c[0]);
    if (edge) { l.outline(edge); l.line(pts.slice(0, 13), c[2]); }
    p.put(l);
  };
  const crowd = (seed, count, y, n, more, wide, c) => { for (let i = 0; i < count; i++) blade(((i + hash(i, 1, seed, 2)) / count) * (w + 20) - 10, y, n + hash(i, 2, seed, 2) * more, wide, (hash(i, 3, seed, 2) - 0.5) * 34, [c, c]); };
  crowd(1, 34, h, 62, 34, 6, haze[4]);
  crowd(2, 30, h, 52, 34, 7, haze[3]);
  crowd(3, 26, h, 40, 34, 8, leaf[3]);
  crowd(4, 24, h, 24, 30, 9, turf[3]);

  // Clover on the left, the ground, and small stones in it.
  p.blob([[-10, 100], [30, 94], [80, 97], [130, 93], [190, 97], [270, 92], [270, 130], [-10, 130]], deep[2]);
  p.blob([[-10, 106], [40, 101], [110, 104], [170, 100], [270, 104], [270, 130], [-10, 130]], soil[4]).blob([[-10, 111], [60, 108], [150, 111], [270, 109], [270, 130], [-10, 130]], soil[3]);
  for (const [x, y, r] of [[58, 108, 4], [70, 110, 3], [182, 107, 5], [214, 111, 4], [98, 112, 3]]) part(p, (l) => l.oval(x, y, r, r * 0.7, haze[3]).oval(x - 1, y - 1, r * 0.5, r * 0.3, haze[5]), ink);

  // A daisy from below, on the right, with a stalk like a tree.
  const near = [leaf[5], leaf[3], leaf[2]], mid = [leaf[4], turf[3], deep[3]], low = [turf[4], deep[4], deep[2]];
  p.curve([[232, 110], [236, 74], [228, 40], [222, 26]], ink, 7).curve([[232, 110], [236, 74], [228, 40], [222, 26]], leaf[4], 5).curve([[230, 110], [234, 74], [226, 40], [220, 26]], leaf[6], 1);
  part(p, (l) => { for (let i = 0; i < 15; i++) { const a = (i / 15) * 2 * Math.PI, x = 220 + 19 * Math.cos(a), y = 17 + 9.5 * Math.sin(a); l.oval(x, y, 8, 3.2, i % 2 ? cream[6] : cream[5], Math.atan2(9.5 * Math.sin(a), 19 * Math.cos(a))); } }, ink);
  for (let i = 0; i < 15; i++) { const a = ((i + 0.5) / 15) * 2 * Math.PI; p.line([[220 + 13 * Math.cos(a), 17 + 6.5 * Math.sin(a)], [220 + 23 * Math.cos(a), 17 + 11 * Math.sin(a)]], cream[3]); }
  part(p, (l) => l.oval(220, 16, 10, 6, gold).oval(218, 14, 6, 3, '#f6d676'), ink);

  // The near blades, on both sides of the clearing.
  [[4, 118, 96, 13, 20, near], [22, 118, 74, 11, -26, mid], [34, 118, 108, 13, 26, near], [52, 118, 62, 10, -14, low], [72, 118, 84, 11, 26, mid], [170, 118, 78, 11, -22, mid], [190, 118, 96, 13, -14, near], [206, 118, 56, 10, 16, low], [252, 118, 88, 13, -20, near], [262, 118, 62, 11, -30, mid]].forEach((b) => blade(...b, ink));

  // The keycap: it fell on its side skirt, and the moss has started on it.
  p.oval(130, 107, 36, 4, ink);
  part(p, (l) => l.poly([[108, 58], [146, 55], [160, 104], [98, 107]], cream[4]).poly([[146, 55], [160, 104], [148, 106], [140, 66]], cream[2]).poly([[98, 107], [103, 82], [140, 79], [148, 106]], cream[3]), ink);
  part(p, (l) => l.poly([[107, 60], [110, 57], [143, 55], [147, 57], [144, 81], [140, 84], [108, 86], [104, 83]], cream[5]), ink);
  p.poly([[111, 62], [141, 59], [138, 79], [109, 82]], cream[6]).poly([[141, 59], [138, 79], [134, 79], [138, 60]], cream[4]).line([[109, 82], [138, 79]], cream[4]);
  p.stamp(114, 65, `
iiii.........
i....iii.iii.
iii..i...i...
i.....i..i...
iiii.iii.iii.`, { i: red[3] });
  for (const [x, y, r] of [[100, 104, 6], [110, 107, 5], [156, 103, 6], [147, 107, 5], [163, 107, 4]]) part(p, (l) => l.oval(x, y, r, r * 0.8, leaf[4]).oval(x - 1, y - 2, r * 0.6, r * 0.35, leaf[6]), ink);

  // Ants: a line of them, one on the top with a flag, one that thinks it can lift it.
  const ant = (x, y, flip = false) => {
    part(p, (l) => l.stamp(x, y, `
.bbb...........
brrbb.....bbb..
brbbb.brb.brbb.
bbbbbbbbbbbbib.
.bbb..bbb..bb..`, { b: '#9c4230', r: '#d98060', i: ink }, { flip }), ink);
    p.stamp(x, y - 2, `
.............a.
............a..
...........a...
...............
...............
...............
...............
.....a.a.a.....
....a..a..a....
...a...a...a...`, { a: ink }, { flip });
  };
  for (const [x, y] of [[42, 103], [61, 100], [81, 102]]) ant(x, y);
  ant(168, 101, true); ant(211, 102, true); ant(236, 100, true);
  ant(111, 48); p.rect(128, 35, 1, 19, ink).poly([[129, 35], [140, 39], [129, 43]], red[4]);
  ant(119, 72, true);

  // A snail, on her way up a blade for the view, and a ladybird ahead of her.
  part(p, (l) => l.blob([[16, 74], [22, 76], [40, 72], [52, 66], [56, 58], [60, 58], [60, 66], [52, 76], [36, 81], [18, 79]], slug[4]).line([[57, 60], [55, 52]], slug[4], 2).line([[60, 60], [62, 53]], slug[4], 2), ink);
  p.rect(54, 51, 2, 2, ink).rect(62, 52, 2, 2, ink).line([[57, 66], [59, 65]], ink).line([[22, 79], [48, 76]], slug[2]);
  part(p, (l) => l.oval(34, 61, 14, 13, shell[4]).each((c, x, y) => (x + y > 104 ? shell[2] : x + y < 84 ? shell[5] : c)), ink);
  p.line(smooth(Array.from({ length: 18 }, (_, i) => { const a = 0.6 + i * 0.62, r = 12.5 - i * 0.68; return [34 + r * Math.cos(a), 61 + r * Math.sin(a) * 0.95]; })), shell[1]);
  part(p, (l) => l.oval(185, 48, 6, 5, red[4], -0.9).oval(188, 43, 3, 2.4, ink, -0.9), ink);
  p.line([[182, 52], [187, 45]], ink).dots([[182, 48], [185, 52], [187, 49], [184, 45]], ink).dot(182, 46, red[6]);

  // Dew: round, dark at the top, bright at the foot, as drops are.
  for (const [x, y, r] of [[47, 26, 3], [12, 46, 2], [88, 52, 3], [163, 60, 2], [181, 72, 3], [244, 52, 3], [58, 88, 2], [250, 84, 2], [204, 78, 2], [96, 34, 2]]) part(p, (l) => l.oval(x, y, r, r, haze[5]).oval(x + r * 0.3, y + r * 0.4, r * 0.6, r * 0.5, dew).dot(x - r * 0.5, y - r * 0.5, '#ffffff'), deep[3]);
  return p;
};
