// After Toyohara Chikanobu's Cherry Blossom Viewing, from the Ladies of Chiyoda Castle.
import { Pic, bands, hash, shades } from './kit.mjs';

const line = '#241a2e', red = shades('#e02a34'), coral = shades('#f0743f'), bark = shades('#857b78'), soot = shades('#3a3446'), plum = shades('#6a4aa0'), lilac = shades('#b79bd0'), blue = shades('#8fc8dd'), leaf = shades('#7fa64a'), gold = shades('#f0c648'), pink = shades('#f3b7c0'), tan = shades('#ecc79a'), path = shades('#b98d69'), slate = shades('#8b948f'), grass = shades('#e0dc94'), cream = '#fbf0da', skin = '#fdf3e2', fold = '#ddcdb7', blush = '#efb9a4', rose = '#b0586c', wood = shades('#7f9a78');

/** Heads look to the left; flip them to look right. H lit hair, h hair, s skin, r blush, b brow, e eye, n nose, m mouth. */
const heads = {
  loop: `
........HHHHh...
......HHhhhhhh..
......hhhhhhhhh.
.......hhhhhhhh.
...HHHHhhhhhhh..
..HhhhhhhHHhhhh.
.Hhhhhhhhhhhhhhh
.hhhhhhhhhhhhhhh
hhhhssshhhhhhhhh
hhssssssshhhhhhh
hssssssssshhhhhh
.sbbsssbbbsshhhh
.ssssssssssshhh.
.seesseeessrhhh.
.ssssssssssshh..
.ssnsssssssshh..
.srssssssrssh...
..ssmmsssss.....
...sssssss......
....ssss........`,
  round: `
......HHHHHh....
....HHhhhhhhhh..
...Hhhhhhhhhhhh.
..Hhhhhhhhhhhhhh
.hhhhhhhhhhhhhhh
hhhssshhhhhhhhhh
hhssssshhhhhhhhh
hsssssssshhhhhhh
.bbssbbbsshhhhhh
.ssssssssssshhhh
.eessseesssrhhh.
.sssssssssshhhh.
nssssssssssshh..
.srsssssrsshhh..
..smmsssss.hh...
..sssssssss.....
...ssssssss.....`,
  small: `
...HHhh..
..Hhhhhh.
.hhhhhhhh
.ssshhhhh
.bssshhhh
.sessshh.
.sssrshh.
..mssss..
..ssss...`,
  back: `
...HHhh..
.HHhhhhh.
Hhhhhhhhh
hhhhhhhhh
hhhhhhhhh
.hhhhhhh.
..hhhhh..
...sss...`,
};
/** Near-equal shades become one, to keep the colours few. */
const same = Object.fromEntries(Object.entries({ [line]: '#211a2f #2e283b #140d22 #4d1a10', '#fff6ea': '#fffaf0 #f2f4f0 #fffaea', [cream]: skin, '#f3b7c0': '#fac4c9', '#f0c648': '#f7d26a', '#b79bd0': '#cbaddb', '#9b80b5': '#7a6195', '#a27253': '#dba115 #b87a00 #84533a', '#d398a5': '#ad7585', '#9b9790': '#a08a88 #aba7a0', '#d0a67e': '#cba483', '#ecc79a': '#f2d2aa', '#e8e3a4': '#f8e6a4', '#cfe6e0': '#c0ebf1 #dfe7ea', '#6a4aa0': '#58378d', '#7fa64a': '#578f3b', '#bc1936': '#b32d1d', '#72aac1': '#51869f', '#354642': '#1f4b37' }).flatMap(([to, from]) => from.split(' ').map((c) => [c, to])));
/** Patterns for the cloth. a and b are colours. */
const motifs = { f: '.a.\naba\n.a.', F: '..a..\n.aaa.\naabaa\n.aaa.\n.a.a.', c: '..aaaaa...\naaaaaaaaaa\n...aaaaaa.', n: '.aaa.\naabaa\nabbba\naabaa\n.aaa.', l: 'aa..\n.aaa\n..a.', o: 'aa\naa', d: 'a' };


const { floor, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([blue[4], blue[5], '#cfe6e0', '#e8ecd8', '#f8efd2', '#f8efd2', '#f8efd2', '#f8e6a4'], (x, y) => (y - (x > 176 ? 6 : 0)) / 48, { soft: 0.5 }));

  // Far away: Fuji, brown hills, a green one, and pale fields with strips of scrub.
  p.poly([[116, 53], [129, 44], [140, 33], [147, 33], [157, 43], [170, 53]], blue[5]).poly([[127, 46], [140, 33], [147, 33], [159, 45], [155, 43], [152, 47], [148, 42], [144, 47], [140, 42], [136, 47], [132, 43]], '#fffaf0').line([[116, 53], [129, 44], [140, 33], [147, 33], [157, 43], [170, 53]], blue[2]);
  p.blob([[84, 52], [98, 48], [112, 44], [122, 46], [132, 50], [146, 48], [156, 46], [168, 48], [180, 46], [180, 60], [84, 60]], path[5]);
  p.blob([[14, 52], [28, 41], [44, 36], [58, 36], [68, 41], [80, 46], [96, 52], [96, 62], [14, 62]], leaf[6]);
  p.rect(0, 53, w, 72, grass[5]).blob([[172, 54], [184, 45], [204, 40], [230, 37], [250, 36], [270, 37], [270, 80], [172, 80]], grass[5]);
  p.blob([[60, 47], [70, 45], [88, 49], [100, 53], [80, 56], [62, 53]], grass[5]);
  for (const [x, y, a, b] of [[76, 50, 12, 1], [98, 55, 16, 1], [116, 53, 14, 1], [90, 52, 8, 0], [146, 55, 14, 2], [160, 57, 10, 1], [124, 57, 12, 1], [176, 53, 8, 1]]) p.oval(x, y, a, b, leaf[5]);
  // The lake.
  p.blob([[40, 54], [60, 52], [84, 53], [100, 57], [116, 58], [120, 63], [106, 67], [86, 66], [60, 68], [40, 66]], blue[5]).blob([[40, 54], [60, 52], [84, 53], [100, 57], [90, 58], [60, 58], [40, 60]], blue[4]);
  for (const [x, y, n] of [[66, 61, 12], [84, 62, 14], [96, 60, 10], [82, 56, 8]]) p.rect(x, y, n, 1, blue[6]);
  p.blob([[78, 67], [90, 65], [104, 66], [116, 66], [110, 71], [92, 71], [80, 70]], path[4]);
  p.blob([[84, 80], [92, 73], [106, 68], [124, 64], [150, 58], [176, 56], [180, 96], [120, 96], [84, 90]], grass[5]);
  // Pines, a farm with a straw roof, and far blossom.
  const pine = (x, y, s, c) => { p.line([[x, y], [x + 1, y - 7 * s], [x - 1, y - 14 * s]], bark[2], s > 0.8 ? 2 : 1); for (const [a, b, r] of [[-1, -15, 5], [-5, -11, 5], [5, -10, 6], [-4, -7, 4], [6, -5, 4]]) p.oval(x + a * s, y + b * s, r * s, 1.3 * s, c[1]).oval(x + a * s - 1, y + b * s - 1, (r - 1) * s, 0.4 * s, c[3]); };
  pine(157, 58, 1, wood); pine(38, 41, 0.6, wood); pine(74, 45, 0.7, wood); pine(112, 52, 0.6, wood); pine(119, 52, 0.6, wood); pine(258, 46, 0.8, wood);
  p.poly([[161, 54], [171, 54], [171, 58], [161, 58]], path[2]).poly([[160, 55], [164, 50], [171, 50], [174, 55]], gold[4]).line([[164, 50], [171, 50]], gold[5]).line([[160, 55], [174, 55]], gold[2]).rect(165, 56, 2, 2, path[0]);
  for (const [x, y, a, b] of [[63, 35, 6, 3], [58, 41, 6, 2], [80, 46, 8, 2], [90, 47, 7, 2], [168, 44, 6, 2]]) p.oval(x, y + 1, a, b, pink[3]).oval(x, y, a, b, pink[5]).oval(x - 1, y - 1, a - 3, b - 1, pink[6]);
  p.line([[64, 45], [63, 38]], bark[2]).line([[63, 41], [66, 37]], bark[2]);

  // The bare earth where they play, and the grey ground in front.
  p.blob([[18, 88], [36, 80], [58, 75], [84, 74], [100, 80], [140, 80], [146, 100], [112, 112], [60, 112], [24, 104]], path[4]);
  p.blob([[50, 106], [90, 104], [136, 96], [146, 100], [112, 112], [60, 113]], path[3]);
  for (const [x, y, n] of [[60, 92, 16], [84, 96, 18], [64, 99, 22], [100, 101, 20], [78, 88, 10], [30, 88, 10]]) p.rect(x, y, n, 1, path[3]);
  const near = p.layer();
  near.poly([[-1, 82], [10, 81], [24, 90], [40, 100], [62, 107], [88, 111], [112, 108], [134, 101], [156, 96], [172, 89], [188, 82], [220, 78], [246, 68], [256, 63], [265, 60], [265, 126], [-1, 126]], slate[4]);
  near.each((c, x, y) => (near.has(x, y - 5) ? c : near.has(x, y - 1) ? slate[3] : slate[1]));
  for (const [x, y, n] of [[92, 116, 20], [100, 120, 12], [168, 98, 14], [172, 104, 10], [166, 118, 12], [168, 111, 8], [252, 76, 9], [254, 84, 8], [252, 97, 10], [256, 104, 8], [252, 114, 9], [172, 122, 20], [238, 122, 18]]) near.rect(x, y, n, 1, slate[3]).rect(x + 3, y + 1, n - 4, 1, slate[5]);
  // Tufts of grass.
  for (const [x, y] of [[160, 72], [166, 66], [154, 92], [256, 48], [252, 54], [260, 55], [168, 62], [92, 76], [30, 82], [140, 74], [146, 62], [258, 72], [254, 90]]) p.dots([[x, y], [x + 1, y - 1], [x + 2, y], [x + 4, y], [x + 5, y - 1]], leaf[3]);

  /** Trunks and boughs: light down the left side, dark down the right, and long marks of bark. */
  const trunk = (parts, marks) => { const l = p.layer(); for (const [points, wide] of parts) l.curve(points, bark[4], wide); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 2, y - 1) ? bark[5] : !was.has(x + 3, y + 1) ? bark[2] : c)); const m = p.layer(); for (const [points, wide, c] of marks) m.curve(points, bark[c ?? 2], wide); l.put(m, 0, 0, { only: (x, y) => was.has(x - 1, y) && was.has(x + 1, y) }); p.put(l.outline(line)); };
  trunk([[[[190, -4], [186, 10], [179, 28], [176, 46], [178, 64], [180, 90]], [15, 13, 12, 13, 13, 18]], [[[178, 34], [172, 24], [162, 20], [150, 22], [141, 28], [138, 22], [132, 17], [122, 17], [118, 13], [120, 9], [128, 6]], [9, 8, 7, 6, 6, 5, 4, 3, 3, 3, 2]], [[[139, 24], [140, 16], [146, 9], [136, 11], [128, 19], [124, 24]], [4, 3, 3, 3, 2, 1]], [[[161, 20], [161, 13], [168, 10], [176, 12]], [3, 3, 2, 2]], [[[184, 22], [188, 26], [194, 26], [198, 14]], [4, 3, 3, 3]]],
    [[[[188, 0], [184, 12], [180, 24]], [3, 4, 2]], [[[176, 34], [173, 44], [174, 54]], [2, 4, 2]], [[[180, 44], [179, 56], [181, 66]], [2, 3, 2], 3], [[[174, 62], [177, 72], [176, 84]], [2, 4, 2]], [[[168, 23], [158, 21], [148, 24]], [1, 2, 1], 3]]);
  p.put(near);
  /** Blossom: pale flowers with gold hearts, packed in rows inside a shape, with red buds round its edge. */
  const blossom = (points, seed) => {
    const todo = [], l = p.layer(), area = p.layer().blob(points, pink[4]);
    for (let j = 0, y = -2; y < h + 2; y += 5, j++) for (let x = (j & 1) * 3 - 2; x < w + 2; x += 6) { if (!area.has(x, y)) continue; const c = hash(x, y, seed, 4) > 0.4 ? ['#fff6ea', pink[6]] : [pink[6], pink[5]], u = x + floor(hash(x, y, seed, 5) * 3) - 1, v = y + floor(hash(x, y, seed, 6) * 2); l.oval(u, v + 1, 3, 3, pink[4]); todo.push([u, v, c]); }
    for (const [u, v, [c, d]] of todo) l.stamp(u - 2, v - 2, '.aaa.\naaaaa\naabac\naaacc\n.a.c.', { a: c, b: gold[4], c: d });
    l.outline(rose);
    for (let i = 0; i < points.length; i++) { const [x, y] = points[i]; l.stamp(round(x) - 1, round(y) - 1, i & 1 ? 'rr.\n.rk' : '.rr\nkr.', { r: red[4], k: bark[2] }); }
    p.put(l);
  };
  /** A piece of cloth: flat, light down its left side and dark down the right, with a pattern as [kind, x, y, a, b], folds, and a line round it. */
  const part = (points, t, { deco = [], folds = [], edge } = {}) => { const l = p.layer(), d = p.layer(); l.blob(points, t[4]); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 1, y - 1) ? t[5] : !was.has(x + 2, y + 1) ? t[3] : c)); for (const [k, x, y, a, b = gold[4]] of deco) d.stamp(x, y, motifs[k], { a, b }); l.put(d, 0, 0, { only: (x, y) => was.has(x, y) }); for (const f of folds) l.curve(f, edge ?? t[2]); p.put(l.outline(line)); };
  const white = [0, 0, fold, fold, cream, '#fffaf0'], flesh = [0, 0, blush, blush, skin, skin];
  const head = (x, y, kind, { flip = false, pin, flower, band } = {}) => { const l = p.layer(); l.stamp(x, y, heads[kind], { H: soot[5], h: soot[2], s: skin, r: blush, b: '#a08a88', e: soot[1], n: blush, m: red[4], }, { flip }); if (band) l.each((c, u, v) => (v > y + 2 && v < y + 5 ? blue[5] : c)); l.outline(line).each((c, x, y) => (c === line && [[0, -1], [1, 0], [-1, 0], [0, 1]].every(([a, b]) => { const v = l.get(x + a, y + b); return !v || v === line || v === skin || v === blush || v === '#a06a66'; }) && l.get(x, y + 1) !== soot[2] && [[0, -1], [1, 0], [-1, 0]].some(([a, b]) => l.get(x + a, y + b) === skin) ? '#a06a66' : c)); if (pin) l.line(pin, gold[4]).line(pin.map(([a, b]) => [a, b + 1]), coral[3]); if (flower) l.stamp(...flower, '.rrr.\nrgrgr\nrrgrr\nrgrgr\n.rrr.', { r: red[4], g: coral[5] }); p.put(l); };
  /** The V of a neck: a coloured band, white under-collars, and skin. */
  const collar = ([ax, ay], [bx, by], [cx, cy], t) => { const l = p.layer(); l.poly([[ax - 3, ay + 1], [bx + 3, by + 1], [cx + 2, cy + 8], [cx - 1, cy + 8]], t[4]).line([[ax - 3, ay + 1], [cx - 1, cy + 8]], t[2]).line([[bx + 3, by + 1], [cx + 2, cy + 8]], t[2]).poly([[ax, ay], [bx, by], [cx + 1, cy], [cx, cy]], cream).line([[ax, ay], [cx, cy]], fold).line([[bx, by], [cx, cy]], fold).poly([[ax + 3, ay], [bx - 3, by], [cx, cy - 5]], skin); p.put(l); };

  // The striped curtain behind the ladies on the right.
  for (const [a, b, c] of [[0, 4, red[4]], [4, 9, cream], [9, 14, red[4]]]) p.poly([[186, 41 + a], [204, 38 + a], [236, 37 + a], [236, 37 + b], [204, 38 + b], [186, 41 + b]], c);
  p.line([[186, 41], [204, 38], [236, 37]], line);

  // The lilac curtain on the left, with a maid and a lantern in front of it.
  p.poly([[-1, 36], [14, 41], [32, 44], [43, 45], [44, 68], [-1, 68]], lilac[4]).poly([[-1, 36], [14, 41], [32, 44], [43, 45], [43, 49], [14, 46], [-1, 42]], lilac[6]).line([[-1, 36], [14, 41], [32, 44], [43, 45]], blue[2]);
  p.curve([[0, 46], [14, 58], [30, 62]], lilac[3]).curve([[12, 48], [24, 54], [40, 56]], lilac[3]);
  part([[22, 55], [27, 55], [30, 62], [29, 78], [22, 78], [20, 64]], blue, { deco: [['o', 21, 58, red[4]], ['o', 21, 61, red[4]]] }); head(19, 46, 'small', { flip: true });
  p.put(p.layer().rect(15, 64, 8, 9, soot[2]).poly([[13, 64], [18, 60], [24, 64]], red[3]).dots([[16, 66], [18, 66], [20, 66], [16, 68], [18, 68], [20, 68], [16, 70], [18, 70], [20, 70]], gold[5]).outline(line));

  // The old cherry on the left.
  trunk([[[[-1, 18], [2, 40], [7, 60], [9, 80], [8, 112]], [6, 10, 13, 14, 18]], [[[47, 20], [42, 8], [38, -4]], [8, 7, 7]], [[[68, 9], [67, -3]], 4], [[[48, 22], [57, 12], [68, 7], [80, -4]], [10, 8, 8, 6]], [[[48, 18], [47, 32], [44, 46], [36, 64], [29, 84], [24, 110]], [12, 13, 14, 16, 17, 24]]],
    [[[[3, 44], [7, 58], [8, 70]], [1, 3, 1]], [[[9, 72], [12, 84], [10, 98]], [1, 3, 2]], [[[43, 10], [46, 22], [46, 34]], [1, 3, 2]], [[[52, 18], [62, 11], [74, 4]], [1, 3, 2]], [[[49, 30], [48, 42], [42, 54]], [2, 4, 2], 3], [[[42, 52], [36, 66], [32, 80]], [1, 4, 2]], [[[34, 64], [27, 82], [24, 98]], [1, 3, 2], 3], [[[33, 82], [30, 94], [28, 106]], [2, 4, 3]]]);

  // Blossom hanging in from the top.
  [[[-3, 6], [8, 9], [18, 3], [30, 0], [31, 8], [24, 14], [20, 19], [9, 19], [-3, 18]], [[30, -4], [42, -4], [44, 4], [36, 8], [29, 4]], [[44, -4], [62, -4], [58, 5], [48, 6]], [[-3, 21], [8, 20], [16, 23], [10, 30], [-3, 30]], [[8, 30], [20, 27], [29, 31], [30, 38], [20, 42], [8, 38]],
    [[78, 6], [88, -4], [114, -4], [112, 8], [100, 18], [86, 21], [76, 16]], [[92, 32], [102, 22], [118, 19], [132, 23], [138, 31], [124, 35], [112, 38], [98, 38]], [[88, 46], [100, 41], [118, 38], [120, 44], [106, 49], [92, 52]], [[118, -4], [146, -4], [142, 3], [126, 5]], [[148, -4], [174, -4], [168, 7], [156, 8]],
    [[174, 8], [186, -2], [206, 3], [207, 14], [198, 21], [186, 18], [176, 18]], [[204, -4], [250, -4], [242, 7], [226, 9], [212, 6]], [[246, -4], [268, -4], [268, 10], [256, 13], [248, 6]]].forEach((s, i) => blossom(s, i));

  // Blossom at the foot of the tree, and the red curtain with its rope.
  [[[0, 84], [12, 79], [24, 84], [20, 92], [4, 92]], [[-2, 100], [8, 94], [26, 92], [36, 100], [40, 112], [-2, 112]], [[36, 104], [46, 97], [58, 101], [58, 108], [46, 114], [38, 112]]].forEach((s, i) => blossom(s, 20 + i));
  const drape = p.layer(); drape.poly([[-1, 107], [18, 111], [40, 113], [62, 113], [76, 111], [84, 116], [94, 126], [-1, 126]], red[4]).poly([[-1, 119], [20, 123], [94, 125], [94, 126], [-1, 126]], cream);
  for (const c of [[[30, 114], [32, 122]], [[52, 115], [50, 123]], [[76, 112], [79, 124]], [[8, 110], [9, 119]]]) drape.curve(c, red[2], 2).curve(c.map(([x, y]) => [x - 2, y]), red[5]);
  p.put(drape.outline(line));
  p.put(p.layer().rect(75, 100, 4, 13, soot[2]).rect(74, 98, 6, 3, soot[4]).outline(line));
  const rope = p.layer(); rope.curve([[-2, 105], [18, 109], [40, 111], [62, 111], [76, 109], [86, 115], [97, 126]], cream, 2); rope.each((c, x) => (x % 6 < 2 ? plum[5] : x % 6 < 4 ? blue[4] : c)); p.put(rope.outline(line));
  for (const [x, y] of [[11, 107], [26, 110], [41, 111], [55, 111], [67, 110], [84, 114]]) p.put(p.layer().rect(x, y, 3, 5, '#fffaf0').rect(x, y + 3, 3, 1, blue[5]).outline(line));
  // The party on the bare earth. On the left a lady in black, one playing blind man's buff, and one with a tan coat.
  const sandal = (x, y) => p.put(p.layer().rect(x, y, 5, 2, cream).rect(x, y + 2, 5, 1, gold[4]).outline(line));
  sandal(71, 85); sandal(58, 83);
  part([[53, 54], [50, 48], [51, 47], [55, 53], [55, 58]], flesh); part([[52, 72], [60, 72], [63, 80], [62, 85], [54, 84], [51, 79]], red); part([[53, 65], [60, 65], [60, 74], [62, 80], [55, 81], [52, 75]], soot, { deco: [['f', 54, 68, red[5]], ['f', 57, 73, pink[4]], ['f', 54, 77, coral[5]], ['f', 59, 77, red[5]]] });
  part([[55, 54], [62, 54], [64, 61], [63, 67], [59, 66], [57, 62], [54, 65], [51, 60], [52, 56]], soot, { folds: [[[60, 56], [60, 64]]], edge: soot[4] }); part([[54, 60], [58, 60], [58, 65], [54, 65]], tan); head(54, 44, 'small', { flip: true, pin: [[52, 47], [65, 49]] });
  part([[68, 74], [75, 71], [79, 78], [79, 86], [70, 85], [62, 87], [60, 83]], red); part([[67, 69], [73, 69], [76, 76], [76, 83], [71, 81], [65, 84], [62, 82], [65, 76]], lilac, { deco: [[66, 80], [68, 78], [70, 80], [72, 78], [68, 82], [72, 82]].map(([x, y]) => ['d', x, y, plum[4]]) });
  part([[78, 58], [85, 52], [87, 54], [84, 60], [79, 64]], lilac); part([[84, 53], [86, 48], [88, 49], [87, 54]], flesh);
  part([[70, 56], [77, 56], [80, 62], [83, 69], [78, 71], [73, 67], [73, 72], [66, 72], [67, 62]], lilac, { folds: [[[74, 59], [76, 66]]] }); part([[63, 58], [69, 56], [70, 62], [69, 70], [64, 69], [65, 64]], coral, { deco: [['d', 65, 60, cream], ['d', 66, 60, cream], ['d', 67, 63, blue[4]], ['d', 68, 63, blue[4]], ['d', 66, 66, cream], ['d', 67, 66, cream], ['d', 66, 69, blue[4]], ['d', 67, 69, blue[4]]] }); part([[82, 68], [87, 69], [86, 71], [82, 71]], flesh); head(73, 50, 'small', { flip: true, band: true });
  part([[43, 80], [51, 80], [52, 98], [40, 100], [41, 92]], red); part([[43, 66], [50, 65], [53, 72], [52, 80], [51, 97], [45, 98], [44, 82], [38, 79], [40, 71]], tan, { deco: [['f', 47, 88, blue[4]], ['f', 40, 74, leaf[4]], ['f', 49, 70, lilac[4]], ['f', 48, 94, leaf[4]], ['f', 46, 83, coral[4]]] });
  part([[45, 66], [48, 66], [48, 73], [45, 73]], red); part([[44, 75], [52, 75], [52, 78], [50, 86], [48, 78], [44, 78]], blue); head(43, 56, 'small', { flip: true, pin: [[41, 60], [47, 59]] });

  // In the middle: a tall lady with a red sash, a girl, one seated with her back to us, and one crouching.
  part([[136, 44], [141, 45], [144, 54], [145, 60], [139, 58], [137, 52]], red, { deco: [['d', 139, 48, gold[4]], ['d', 141, 52, gold[4]], ['d', 141, 56, gold[4]]] }); part([[127, 51], [122, 48], [122, 50], [127, 55]], flesh);
  part([[129, 48], [137, 46], [139, 54], [143, 67], [136, 70], [125, 69], [125, 58], [126, 52]], blue.map((c, i) => (i > 3 ? ['', '#dfe7ea', '#f2f4f0'][i - 3] || '#dfe7ea' : c)), { deco: [['f', 135, 58, plum[4]], ['f', 138, 63, red[4]], ['l', 132, 56, leaf[4]], ['l', 135, 65, leaf[4]], ['f', 126, 60, plum[4]]], folds: [[[132, 48], [131, 58]]] }); head(125, 38, 'small', { pin: [[125, 42], [135, 40]] });
  part([[113, 62], [119, 62], [122, 68], [124, 80], [120, 86], [107, 83], [104, 78], [108, 71]], blue, { deco: [['f', 109, 76, red[4]], ['f', 116, 74, coral[4]], ['f', 113, 80, red[4]], ['f', 119, 80, coral[4]]] }); part([[116, 62], [121, 68], [110, 74], [107, 71], [112, 65]], plum, { deco: [[0, 0], [3, -2], [6, -4], [3, 2], [6, 0], [9, -2], [9, -5]].map(([a, b]) => ['d', 108 + a, 71 + b, gold[5]]) }); head(111, 53, 'back', { pin: [[112, 58], [117, 56]] });
  sandal(128, 90);
  part([[124, 67], [131, 67], [135, 75], [136, 84], [133, 90], [120, 90], [115, 86], [120, 80]], red, { deco: [['f', 121, 82, blue[4]], ['f', 131, 73, pink[5]], ['f', 124, 74, leaf[4]], ['f', 132, 82, gold[5]]], folds: [[[128, 70], [128, 78]]] }); part([[127, 78], [129, 78], [130, 90], [121, 92], [125, 85]], white); head(124, 58, 'small');
  part([[92, 79], [98, 78], [106, 84], [116, 88], [113, 95], [104, 96], [97, 93], [91, 87]], plum, { deco: [[93, 82], [96, 80], [96, 85], [99, 83], [100, 88], [97, 90], [103, 91], [108, 93], [112, 91], [104, 94]].map(([x, y]) => ['d', x, y, cream]) }); part([[100, 78], [107, 79], [108, 87], [101, 87]], soot); head(108, 81, 'small', { flip: true });

  // The lady in red kneeling in front, her train spread out on the ground.
  part([[130, 83], [138, 77], [146, 77], [148, 86], [138, 96], [133, 91]], soot, { deco: [['f', 134, 81, gold[4]], ['l', 138, 80, leaf[4]], ['f', 140, 83, coral[4]], ['f', 136, 87, blue[4]]] });
  part([[142, 100], [160, 100], [164, 110], [157, 113], [153, 119], [150, 128], [124, 128], [117, 120], [126, 114], [135, 108]], red, { deco: [['F', 126, 116, blue[4]], ['F', 139, 112, blue[5]], ['F', 143, 119, lilac[4]], ['n', 130, 121, gold[4], plum[4]], ['n', 133, 108, gold[4], plum[4]], ['l', 132, 116, leaf[4]], ['l', 121, 119, leaf[4]], ['l', 146, 114, leaf[4]], ['F', 149, 106, lilac[4]], ['l', 138, 119, leaf[4]]] });
  
  part([[161, 109], [165, 109], [168, 114], [169, 118], [165, 117], [162, 114]], flesh);
  part([[149, 75], [160, 75], [164, 82], [165, 98], [167, 110], [161, 113], [150, 112], [146, 104], [148, 90]], red, { deco: [['F', 148, 88, blue[4]], ['F', 156, 98, lilac[4]], ['l', 159, 91, leaf[4]], ['n', 148, 103, gold[4], plum[4]], ['l', 158, 104, leaf[4]], ['f', 159, 82, gold[5]], ['l', 154, 92, leaf[4]]], folds: [[[161, 86], [161, 100], [162, 109]]] });
  part([[149, 76], [142, 84], [139, 94], [136, 110], [142, 112], [147, 102], [152, 90], [152, 80]], red, { folds: [[[146, 84], [145, 92], [141, 104]]] }); part([[150, 93], [146, 97], [147, 101], [150, 98], [154, 99], [155, 95]], flesh);
  part([[150, 112], [158, 113], [167, 119], [163, 123], [152, 123], [147, 117]], coral); part([[149, 114], [156, 116], [163, 121], [152, 122], [147, 118]], white, { folds: [[[151, 117], [158, 120]]] });
  collar([150, 75], [160, 75], [154, 86], red); head(149, 57, 'round', { pin: [[164, 68], [170, 71]], flower: [148, 56] });

  // The great red parasol, with a crest on each side.
  const shade = p.layer();
  shade.blob([[188, 27], [198, 20], [213, 15], [230, 12], [242, 13], [247, 16], [240, 21], [222, 26], [204, 29], [193, 30]], coral[4]);
  shade.each((c, x, y) => (shade.has(x, y + 2) ? c : coral[3]));
  for (const c of [[[216, 15], [204, 20], [194, 30]], [[216, 15], [210, 21], [206, 29]], [[217, 15], [218, 22], [220, 27]], [[218, 15], [226, 18], [232, 25]], [[218, 14], [232, 14], [243, 20]]]) shade.curve(c, coral[2]);
  for (const [x, y, a] of [[202, 23, -0.28], [231, 16.5, -0.1]]) shade.oval(x, y, 9, 3.8, cream, a).oval(x, y, 6, 2.2, coral[4], a).oval(x, y, 3, 0.8, cream, a);
  shade.rect(215, 13, 4, 3, coral[5]);
  p.put(p.layer().line([[218, 22], [220, 40]], soot[3], 2).outline(line)); p.put(shade.outline(line));

  // The three ladies. The one on the right in tan, with a pink bow.
  sandal(238, 119);
  part([[233, 106], [231, 112], [237, 119], [246, 120], [252, 115], [251, 104]], coral);
  const maple = [['F', 243, 52, plum[4]], ['F', 236, 61, red[4]], ['F', 234, 74, red[4]], ['F', 246, 62, leaf[4]], ['F', 237, 84, plum[4]], ['F', 235, 94, leaf[4]], ['F', 243, 104, red[4]], ['F', 243, 95, coral[4]], ['f', 239, 69, coral[4]], ['f', 240, 78, coral[4]], ['f', 248, 71, coral[4]], ['f', 237, 102, coral[4]]];
  part([[235, 50], [241, 47], [248, 48], [252, 56], [254, 66], [250, 76], [249, 88], [249, 100], [252, 109], [247, 115], [238, 115], [233, 104], [231, 88], [230, 70], [231, 56]], tan, { deco: maple, folds: [[[232, 100], [240, 101], [246, 110], [251, 108]], [[238, 90], [244, 89], [249, 91]], [[233, 68], [240, 74], [252, 72]], [[241, 58], [248, 58], [252, 62]]], edge: blue[3] });
  part([[241, 75], [250, 75], [253, 85], [249, 89], [251, 97], [246, 93], [244, 97], [243, 89], [240, 86]], pink, { folds: [[[245, 77], [244, 88]], [[248, 77], [249, 87]]] });
  collar([236, 46], [247, 46], [238, 58], coral); head(235, 29, 'loop', { pin: [[245, 34], [255, 34]] });
  // The one on the left in black, pointing.
  sandal(188, 115);
  part([[188, 84], [183, 95], [179, 106], [181, 113], [190, 116], [203, 116], [201, 98]], coral); part([[187, 85], [183, 96], [180, 106], [182, 112], [187, 114], [190, 104], [190, 92]], white, { folds: [[[187, 92], [184, 108]]] });
  p.put(p.layer().stamp(174, 56, 'ss.......\n.sssss...\n..sssssss.\n..sssssssss\n...rssssss\n.....rssss\n.......sss', { s: skin, r: blush }).outline(line));
  part([[189, 48], [198, 47], [204, 51], [206, 60], [202, 72], [202, 112], [192, 113], [189, 98], [187, 82], [186, 62]], soot, { deco: [['F', 199, 51, blue[4]], ['l', 200, 59, leaf[4]], ['l', 192, 72, leaf[4]], ['f', 195, 77, red[5]], ['l', 191, 84, leaf[4]], ['F', 191, 91, blue[4]], ['l', 193, 101, leaf[4]], ['f', 192, 106, red[5]]] });
  part([[188, 49], [184, 56], [183, 68], [183, 79], [189, 81], [191, 72], [191, 58]], soot, { deco: [['l', 185, 58, leaf[4]], ['f', 187, 63, red[5]], ['F', 185, 70, coral[5]], ['l', 186, 76, leaf[4]]] });
  part([[193, 62], [202, 62], [201, 67], [194, 67]], gold, { deco: [['o', 195, 63, blue[4]], ['o', 199, 63, blue[4]], ['o', 197, 65, coral[4]]] }); collar([188, 46], [198, 46], [191, 57], coral); head(184, 29, 'loop', { flip: true, pin: [[180, 34], [189, 35]] });
  // And the one in front in red.
  sandal(202, 115);
  part([[210, 88], [204, 99], [199, 109], [202, 116], [210, 122], [226, 124], [234, 117], [232, 104]], coral); part([[210, 88], [205, 98], [200, 109], [203, 115], [210, 120], [212, 110], [212, 96]], white, { folds: [[[209, 94], [205, 104], [206, 113]], [[210, 98], [209, 114]]] });
  part([[211, 90], [215, 104], [217, 118], [212, 121], [211, 108]], coral);
  part([[210, 52], [203, 60], [199, 68], [197, 86], [196, 105], [202, 107], [208, 96], [211, 82], [212, 66]], red, { deco: [['F', 203, 63, pink[5]], ['n', 200, 74, gold[4], soot[2]], ['c', 197, 84, blue[5]], ['F', 200, 92, coral[5]], ['F', 197, 100, blue[4]], ['f', 206, 86, pink[5]], ['f', 200, 69, gold[5]], ['d', 208, 58, cream], ['d', 201, 81, cream], ['d', 206, 95, cream], ['d', 199, 97, cream], ['l', 204, 98, leaf[4]]] });
  part([[213, 50], [224, 48], [230, 53], [233, 64], [235, 86], [234, 106], [235, 113], [229, 120], [219, 119], [215, 106], [211, 90], [209, 74], [208, 60]], red, { deco: [['F', 212, 69, blue[4]], ['c', 211, 76, blue[5]], ['F', 213, 84, plum[5]], ['n', 212, 92, gold[4], plum[4]], ['F', 215, 100, pink[5]], ['c', 217, 107, blue[5]], ['F', 221, 112, plum[5]], ['F', 228, 110, coral[5]], ['f', 217, 81, gold[5]], ['d', 211, 81, cream], ['d', 219, 88, cream], ['d', 213, 99, cream], ['l', 217, 72, leaf[4]], ['l', 216, 90, leaf[4]], ['d', 227, 117, cream], ['l', 217, 115, leaf[4]], ['f', 212, 63, pink[5]]] });
  part([[226, 50], [231, 56], [235, 70], [237, 86], [237, 103], [229, 106], [225, 94], [223, 78], [224, 62]], red, { deco: [['F', 226, 57, plum[5]], ['f', 231, 65, pink[5]], ['F', 226, 69, pink[5]], ['c', 224, 76, blue[5]], ['F', 230, 84, coral[5]], ['n', 229, 91, gold[4], soot[2]], ['c', 229, 99, blue[5]], ['f', 227, 88, blue[5]], ['d', 229, 63, cream], ['d', 232, 72, cream], ['d', 226, 82, cream], ['d', 234, 96, cream], ['l', 230, 74, leaf[4]]] });
  part([[221, 74], [223, 74], [226, 92], [228, 107], [222, 108], [222, 92]], coral); part([[221, 76], [222, 76], [224, 92], [225, 107], [222, 107], [221, 92]], white);
  collar([212, 47], [223, 47], [214, 60], coral); head(211, 29, 'loop', { pin: [[221, 35], [232, 36]], flower: [208, 33] });
  return p.each((c) => same[c]);
};
