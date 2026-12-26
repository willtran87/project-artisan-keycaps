// After Hokusai's Fuji Behind Cherry Trees in Bloom.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';

const rose = shades('#d9695f'), green = shades('#4f7f62'), line = '#403c42', ink = '#a2967f', paper = '#f0e2bf', snow = '#f9f1dc', mist = '#dde4d2', bark = '#7b746d', deep = '#59534f', moss = '#a5b897', pale = '#cbd8ba';
const { round, sin } = Math;
/** Blossom colours: w petal, r between the petals, c the heart, edge round the whole cloud. */
const PINK = { w: '#fce3d6', r: '#eba797', c: rose[4], edge: '#d98676' }, WHITE = { w: '#f1f5e6', r: '#b3cbae', c: green[5], edge: '#8fae90' }, FAR = { w: '#fae0d2', r: '#f3cbb9', c: '#eba797' };
const flower = `
....www....
...wwwww...
.ww.www.ww.
wwwwrwrwwww
wwwwwcwwwww
.wwwcccwww.
...wrcrw...
..wwwrwww..
..wwwrwww..
...ww.ww...`;
/** A small picture of its own, to be laid down many times. */
const small = (art, key, edge) => new Pic(13, 12).stamp(1, 1, art, key).outline(edge);

export default (w, h) => {
  // Paper, a little warmer along the top as printers wipe it, and pale mist below.
  const p = new Pic(w, h, (x, y) => (y < 60 ? bands(['#e9d5a6', paper], () => y / 14, { soft: 0.5 }) : bands([paper, snow], () => (y - 60) / 40, { soft: 0.5 }))(x, y));
  /** A cloud of blossom: whole flowers, locked together in rows, wherever one falls inside some ovals. Every other row hangs upside down. */
  const cloud = (ovals, key, dx = 0, dy = 0) => {
    const l = p.layer(), one = small(flower, key, key.r), at = []; for (const [x, y, a, b] of ovals) l.oval(x, y, a * 0.6, b * 0.5, key.r);
    for (let j = 0, y = dy; y < h + 9; y += 9, j++) for (let x = dx + (j & 1) * 6; x < w + 9; x += 12) if (ovals.some(([cx, cy, a, b]) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 < 1.2)) at.push([x, y + round(hash(x, y, 2)), hash(x, y, 3) > 0.6]);
    for (const [x, y] of at) l.oval(x, y, 6, 4.6, key.r);
    for (const [x, y, over] of at) l.put(one, x - 6, y - 5, { over });
    if (key.edge) l.outline(key.edge); p.put(l);
  };
  /** A lesser tree: dark on the left, mossy on the right, with knots along it. */
  const tree = (paths) => {
    const l = p.layer(); for (const [points, wide] of paths) l.curve(points, bark, wide);
    const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x + 1, y) || (!was.has(x + 2, y) && y % 6 < 4) ? moss : !was.has(x - 1, y) ? deep : (y + x) % 6 < 1 ? moss : (y + x) % 6 > 4 ? deep : c));
    p.put(l.outline(line));
  };
  const LEAF = ['g.g.\nGgg.\n.Ggg', '.g.g\n.ggG\nggG.', '.Ggg\nGgg.\ng.g.', 'ggG.\n.ggG\n.g.g'], leaf = (x, y, k) => p.stamp(x, y, LEAF[k], { g: green[3], G: green[2] });
  /** Red buds, rolled up like little roses, with young leaves at two corners. */
  const bud = new Pic(5, 5).stamp(0, 0, '.rrr.\nrpprd\nrpdpd\nrrprd\n.ddd.', { r: rose[4], p: '#f3ab98', d: rose[3] });
  const buds = (x, y, n = 1) => {
    const k = (x + y) & 1, wide = n > 1 ? 5 : 0;
    if (k || n > 2) leaf(x - 5, y - 4, 0); if (!k || n > 2) leaf(x + wide + 2, y - 4, 1); if (!k) leaf(x - 5, y + 2, 2); if (k) leaf(x + wide + 1, y + 2, 3);
    for (const [i, j] of [[2, -4], n > 2 || k ? [5, 1] : [5, -2], [0, 0]].slice(3 - n)) p.put(bud, x + i - 2, y + j - 2);
  };

  // Fuji, one thin line, with pale mist lying on its side.
  const fuji = smooth([[58, 65], [74, 51], [88, 37], [98, 24], [104, 15]]), east = smooth([[115, 15], [122, 24], [132, 35], [144, 47], [166, 63]]);
  p.poly([...fuji, [107, 15], [109, 17], [112, 17], ...east, [166, 100], [58, 100]], snow);
  p.poly([[114, 56], [115, 42], [118, 37], [119, 46], [121, 50], [123, 43], [126, 52], [129, 49], [133, 58], [137, 55], [146, 63], [156, 74], [152, 80], [146, 83], [134, 84], [126, 88], [116, 85], [112, 78], [108, 72], [112, 66]], mist).poly([[88, 60], [94, 57], [97, 66], [104, 73], [98, 80], [86, 82], [76, 80], [80, 70]], mist).rect(83, 84, 13, 1, mist).rect(88, 86, 5, 1, mist).rect(118, 90, 16, 1, mist).rect(124, 92, 7, 1, mist);
  p.line(fuji, line).line([[104, 15], [107, 15], [109, 17], [112, 17], [115, 15]], line).line(east, line); for (const c of [[[107, 19], [103, 25]], [[111, 19], [108, 26]], [[114, 19], [119, 28]]]) p.line(c, ink);
  // Lines of mist, some of which turn back on themselves.
  for (const [x, y, n, back] of [[170, 81, 76, 3], [160, 85, 26, 3], [161, 90, 24, 3], [104, 93, 84, 0], [118, 98, 30, 3], [62, 104, 24, 0], [128, 103, 40, 3], [100, 107, 34, 0], [30, 105, 24, 0], [74, 122, 90, 0], [150, 120, 20, 3]]) { p.rect(x, y, n, 1, ink); if (back) p.dot(x - 1, y + 1, ink).dot(x - 1, y + 2, ink).rect(x, y + back, n >> 1, 1, ink); }

  // The far trees, a pale flush of pink.
  cloud([[186, 8, 24, 11], [166, 34, 24, 12], [192, 40, 22, 13], [160, 23, 14, 5], [176, 22, 18, 8], [251, 12, 17, 14], [226, 47, 8, 6], [215, 24, 10, 20]], FAR);
  // White blossom.
  cloud([[225, 5, 15, 7], [207, 14, 9, 8], [199, 23, 12, 5], [206, 39, 9, 6], [228, 34, 6, 8], [165, 63, 10, 9], [186, 62, 12, 12], [192, 77, 10, 9], [204, 59, 8, 7]], WHITE);
  cloud([[206, 93, 13, 9], [208, 107, 14, 8], [178, 108, 16, 10], [239, 90, 10, 9], [88, 111, 13, 8], [118, 117, 15, 6], [234, 117, 10, 8]], WHITE);
  // Pink blossom.
  cloud([[27, 43, 16, 7], [8, 53, 14, 7], [25, 54, 13, 7], [16, 63, 19, 7], [10, 70, 11, 5], [34, 72, 8, 9], [56, 48, 10, 5], [67, 51, 9, 4], [62, 58, 9, 6], [56, 63, 12, 5], [45, 62, 9, 7], [64, 67, 6, 5]], PINK);
  cloud([[15, 90, 11, 6], [38, 88, 9, 7], [10, 96, 13, 6], [20, 104, 12, 9], [12, 113, 15, 9], [22, 121, 14, 6], [40, 112, 10, 10], [40, 123, 9, 5]], PINK);
  cloud([[253, 37, 13, 9], [244, 45, 11, 7], [240, 55, 11, 9], [256, 58, 11, 10], [236, 62, 10, 7]], PINK);
  cloud([[259, 84, 11, 14], [254, 98, 15, 11], [251, 116, 15, 10], [243, 105, 9, 7]], PINK);

  // The lesser trees.
  tree([[[[21, 73], [23, 80], [27, 90], [29, 102], [30, 114], [28, 128]], [3, 4, 5, 6, 6, 7]], [[[24, 67], [24, 76]], [3, 3]], [[[29, 93], [33, 86], [36, 79]], [4, 3, 2]]]);
  tree([[[[52, 98], [54, 106], [56, 116], [56, 128]], [3, 4, 6, 6]], [[[53, 103], [57, 94]], [3, 2]], [[[56, 116], [65, 111], [72, 104], [79, 101], [84, 98], [95, 97]], [5, 4, 4, 3, 3, 2]], [[[75, 102], [75, 96], [76, 91]], [3, 2]], [[[76, 98], [81, 94]], [2, 2]]]);
  tree([[[[176, 49], [175, 58], [172, 67], [178, 77], [184, 87], [191, 99], [198, 108], [202, 117]], [5, 5, 5, 6, 6, 7, 7, 6]], [[[181, 79], [185, 68], [187, 61], [186, 54]], [5, 4, 4, 3]], [[[187, 61], [193, 56], [191, 50], [189, 43]], [4, 4, 3, 2]], [[[191, 51], [196, 45]], [3, 2]]]);
  tree([[[[246, 57], [248, 68], [247, 80], [246, 95]], [3, 4, 5, 6]], [[[247, 86], [254, 74], [257, 67], [266, 62]], [4, 4, 3, 2]]]);
  tree([[[[240, 126], [243, 116], [251, 107]], [5, 4, 3]]]);
  // The great trunk: knotted edges, bark on the left, moss on the right, and rows of short bowed strokes.
  const west = [[219, 7], [215, 13], [212, 20], [210, 30], [208, 40], [207, 50], [206, 57], [208, 66], [211, 78], [214, 88], [217, 98], [219, 110], [220, 128]], right = [[233, 128], [234, 112], [232, 100], [229, 90], [225, 80], [223, 70], [221, 60], [220, 50], [221, 40], [221, 31], [224, 23], [231, 19], [237, 15], [243, 16], [242, 11], [236, 10], [229, 15], [231, 7]];
  const big = p.layer(), edge = (side) => smooth(side).map(([x, y], i) => [x + (y > 24 ? [0, 1, 1, 0, -1, -1][i % 6] * 0.9 : 0), y]), wl = smooth(west), at = (y, k) => { const l = wl.find((q) => q[1] >= y) ?? wl.at(-1), r = smooth(right).find((q) => q[1] <= y && q[0] < 236); return l[0] + (r[0] - l[0]) * k; };
  big.poly([...edge(west), ...edge(right)], bark); const was = p.layer().put(big);
  big.each((c, x, y) => (x > at(y, 0.52 + 0.1 * sin(y / 9)) ? moss : c)); big.each((c, x, y) => (!was.has(x - 1, y) || !was.has(x, y + 1) ? deep : !was.has(x + 1, y) ? bark : c));
  for (let y = 12, j = 0; y < 124; y += 4, j++) for (const k of j & 1 ? [0.12, 0.5, 0.82] : [0.3, 0.68]) { const x = round(at(y, k)), c = k < 0.5 ? (j % 4 ? moss : deep) : k > 0.6 ? (j % 3 ? pale : bark) : pale; big.line([[x - 2, y], [x - 1, y + 1], [x + 1, y + 1], [x + 3, y - 1]], (u, v) => (was.has(u - 1, v) && was.has(u + 1, v) ? c : null)); }
  big.curve([[227, 21], [233, 17], [238, 14], [242, 15]], bark, 2).line([[232, 14], [238, 12]], pale); p.put(big.outline(line));
  // Blossom that hangs in front of them.
  cloud([[205, 121, 13, 5], [168, 118, 9, 5]], PINK); cloud([[222, 3, 14, 5]], WHITE);

  // Buds: along the edges of the blossom, and a few drifting in the mist.
  for (const b of [[4, 45, 2], [14, 38, 3], [34, 36, 2], [44, 44], [53, 46, 3], [17, 53, 2], [40, 57, 2], [66, 58, 2], [48, 67, 2], [6, 67, 2], [21, 69], [66, 69, 1], [12, 89, 3], [40, 82, 2], [8, 101, 2], [43, 97, 2], [47, 110, 2], [22, 110], [20, 122, 2], [66, 117, 2], [50, 121], [64, 97],
    [52, 77, 2], [82, 69, 3], [67, 84, 2], [100, 69, 2], [97, 85], [111, 88, 2], [128, 84, 3], [144, 78, 2], [92, 104], [101, 113, 3], [116, 109, 2], [136, 105, 2], [142, 116, 3], [156, 111, 2], [126, 122, 2],
    [137, 37, 3], [157, 23, 3], [170, 14, 3], [183, 6, 3], [182, 21], [154, 46, 3], [177, 38, 2], [197, 29], [180, 54, 2], [200, 55], [162, 73, 2], [201, 74, 2], [192, 84], [157, 62], [240, 26, 1, 1], [249, 6, 2], [261, 20, 2], [226, 54, 3], [235, 64], [236, 45, 2], [259, 30, 2], [258, 54, 2], [240, 77, 2], [240, 94, 2], [199, 92], [168, 101], [188, 106], [234, 108], [229, 117, 2], [197, 122, 2], [168, 118], [258, 100, 2], [250, 122, 2]]) buds(...b);
  for (const [x, y, k] of [[88, 79, 0], [92, 80, 1], [86, 91, 1], [118, 90, 0], [150, 88, 1], [184, 34, 0], [189, 36, 1], [196, 48, 0], [252, 17, 1], [36, 101, 0], [104, 80, 0], [106, 101, 1], [146, 101, 0], [74, 71, 1]]) leaf(x, y, k);
  return p;
};
