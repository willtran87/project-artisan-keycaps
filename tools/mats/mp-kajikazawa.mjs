// After Hokusai's Kajikazawa in Kai Province.
import { Pic, bands, hash, mix, shades, smooth } from './kit.mjs';

const sea = shades('#3d80b0'), rock = shades('#3d8f92'), red = shades('#dc5438'), paper = '#f9e3bd', dusk = ['#f4c48c', '#efad6e'], sage = '#dfdfbd', foam = '#fdf1d6', line = '#142443', skin = '#f7d3a4', straw = shades('#eed9a4'), wood = shades('#b5714c'), mist = sea[2];
const { abs, cos, floor, hypot, round, sin } = Math;
/** Tufts of weed on the rock. */
const tufts = ['...kk..\nkkkkk..\n.kkkkkk\n....kk.', '.....oo\nkkk..\n.kk....', 'kkk....\n.kkkkk.\n...kkkk\n.oo....', '..kkk.\nkkk...\n...ooo'];

export default (w, h) => {
  // An early sky: peach with flat strips of rose-gold, then a cool haze, then warm paper down to the water.
  const p = new Pic(w, h, bands([paper, dusk[0], sage, mix(sage, paper, 0.5), paper, paper, paper], (x, y) => y / 74, { soft: 0.4 }));
  for (const [x, y, a, b, c] of [[60, 14, 52, 1, 1], [104, 18, 44, 1, 1], [20, 9, 34, 1, 0], [138, 9, 24, 1, 0], [30, 19, 30, 0, 1], [232, 12, 34, 1, 1], [240, 17, 30, 1, 1], [214, 7, 26, 1, 0], [150, 14, 14, 0, 1], [80, 22, 40, 1, 0]]) p.oval(x, y, a, b, dusk[c]);
  for (const [x, y, a] of [[40, 30, 40], [120, 33, 44], [236, 31, 30], [80, 38, 50], [20, 42, 24], [160, 40, 30]]) p.oval(x, y, a, 1, y > 34 ? sage : mix(sage, paper, 0.5));

  for (const [x, y, a] of [[70, 47, 40], [20, 53, 30], [150, 50, 26], [118, 56, 24], [206, 52, 26], [246, 58, 34], [196, 64, 34], [240, 71, 30], [216, 78, 26], [84, 60, 20]]) p.oval(x, y, a, 1, '#f5d6a6');

  // Fuji: blue at the top, melting into the haze below.
  const slope = smooth([[136, 28], [148, 23], [158, 17], [165, 11], [171, 4], [176, 7], [181, 6], [188, 13], [197, 22], [208, 29], [222, 36], [240, 43], [268, 51]]);
  const fuji = p.layer().poly([...slope, [268, 60], [136, 60]], bands([sea[2], sea[3], sea[4], sea[5], '#c8d8c8'], (x, y) => (y - 4) / 23, { soft: 0.8 }));
  p.put(fuji, 0, 0, { only: (x, y) => y < 27 - abs(x - 176) * 0.1 });
  p.line(slope, line);
  p.curve([[176, 7], [175, 12], [177, 17]], sea[2]).curve([[181, 7], [184, 13], [189, 19]], sea[2]).curve([[170, 6], [168, 13], [163, 19]], sea[5]);

  // Long lines of mist and water, all bending the same way.
  for (const c of [[[-1, 61], [20, 66], [40, 70], [60, 74], [80, 77], [100, 78], [138, 79], [170, 83], [200, 86], [230, 87], [265, 87]], [[-1, 69], [20, 75], [40, 80], [60, 84], [80, 86], [104, 87]], [[44, 64], [60, 66], [76, 69], [92, 70], [108, 70]], [[72, 72], [90, 74], [112, 74], [134, 74], [144, 75], [170, 78], [198, 81]],
    [[42, 77], [60, 80], [80, 83], [100, 84], [126, 84], [146, 84], [175, 88], [200, 91], [230, 92], [265, 92]], [[150, 91], [165, 93], [184, 96], [210, 97], [265, 97]]]) p.curve(c, mist);

  /** A band of water between two lines: a dry brush edge on top, and streaks along it. */
  const water = (top, foot, streaks = []) => {
    const l = p.layer(), t = smooth(top), f = smooth(foot);
    l.poly([...t, ...f.reverse()], sea[3]);
    for (let x = 0; x < w; x++) { let y = 0; while (y < h && !l.has(x, y)) y++; if (y < h && y) for (let k = [0, 1, 1, 2, 1, 0, 1, 2, 0][floor(x / 3) % 9]; k > 0; k--) l.dot(x, y - k, sea[3]); }
    for (const s of streaks) l.curve(s, sea[4]);
    p.put(l); p.curve(foot, line);
  };
  p.poly([[-1, 78], [60, 90], [104, 94], [104, 126], [-1, 126]], foam);
  water([[-3, 78], [20, 83], [40, 87], [60, 90], [80, 92], [108, 93]], [[-3, 94], [20, 90], [40, 94], [60, 97], [80, 99], [108, 99]], [[[2, 82], [24, 87], [44, 90], [70, 94], [96, 96]], [[30, 86], [52, 91], [74, 93]]]);
  water([[24, 95], [44, 99], [64, 101], [84, 102], [100, 102]], [[24, 128], [60, 128], [100, 128]], [[[40, 102], [60, 105], [84, 106]]]);
  p.poly([[134, 102], [265, 102], [265, 126], [120, 126]], foam);
  water([[148, 100], [176, 103], [206, 104], [236, 104], [267, 103]], [[148, 102], [176, 105], [206, 108], [236, 108], [267, 107]]);
  water([[138, 105], [166, 108], [198, 111], [230, 111], [267, 110]], [[134, 108], [166, 113], [198, 116], [230, 116], [267, 115]], [[[146, 108], [176, 111], [206, 113], [240, 113]]]);
  water([[126, 113], [150, 116], [176, 119], [204, 122], [230, 122], [267, 120]], [[120, 130], [190, 130], [267, 130]], [[[140, 117], [164, 120], [190, 123]], [[206, 125], [236, 124], [260, 123]]]);
  p.curve([[140, 111], [168, 116], [198, 119], [230, 119], [267, 118]], mist);

  /** Foam like lace: a pale mass with rows of blue holes in it, and curling fingers [x, y, turn, size, side] along its edge. */
  const lace = (mass, claws, seed) => {
    const l = p.layer(); for (const [x, y, a, b] of mass) l.oval(x, y, a, b, foam);
    const was = p.layer().put(l);
    for (let y = 1; y < h; y += 3) for (let i = 0; i < w; i += 5) { const x = i + (y % 2) * 2 + floor(hash(i, y, seed, 2) * 2); if (was.has(x - 1, y - 2) && was.has(x + 3, y - 1) && was.has(x, y + 2)) l.rect(x, y, 2, 1, sea[2]).dot(x + (hash(i, y, seed, 4) > 0.5 ? 0 : 1), y + 1, sea[3]); }
    p.put(l.outline(line));
    for (const [x, y, turn, size = 0.8, side = 1] of claws) {
      const at = ([a, b]) => [x + (a * cos(turn) - b * side * sin(turn)) * size, y + (a * sin(turn) + b * side * cos(turn)) * size], c = p.layer();
      p.put(c.curve([[-3, 1], [2, -1], [6, 0], [7.5, 3], [6, 5]].map(at), foam, [5 * size, 4.4 * size, 3 * size, 1]).outline(line)).curve([[-2, 2.2], [2, 1], [4.4, 1.8]].map(at), sea[5]);
    }
  };
  lace([[2, 92, 6, 5], [12, 90, 7, 4]], [[2, 90, -1.7, 0.8, 1], [8, 88, -1.5, 0.8, 1], [15, 88, -1.2, 0.8, 1], [21, 89, -0.6, 0.7, 1]], 1);
  lace([[42, 107, 8, 6], [54, 109, 9, 5], [50, 115, 11, 5], [66, 111, 7, 4], [76, 107, 5, 4], [82, 103, 4, 3]], [[36, 104, -2.3, 0.9, -1], [42, 102, -1.6, 0.9, 1], [49, 102, -1.3, 0.9, 1], [56, 105, -1, 0.9, 1], [63, 108, -1.1, 0.8, 1], [70, 107, -1.6, 0.9, 1], [77, 103, -1.4, 0.9, 1], [84, 101, -1, 0.8, 1], [34, 109, 2.8, 0.7, -1]], 2);
  lace([[30, 123, 8, 4], [44, 123, 7, 3]], [[25, 121, -2, 0.8, -1], [31, 120, -1.5, 0.9, 1], [38, 121, -1, 0.8, 1], [45, 122, -0.9, 0.7, 1]], 3);
  lace([[138, 122, 9, 4], [150, 123, 8, 4]], [[130, 121, -2.2, 0.8, -1], [136, 119, -1.8, 0.9, -1], [142, 118, -1.3, 0.9, 1], [149, 120, -1.1, 0.9, 1], [156, 122, -0.7, 0.8, 1]], 4);
  lace([[242, 124, 10, 3], [258, 123, 9, 4]], [[232, 124, -2.2, 0.7, -1], [238, 122, -1.8, 0.8, -1], [245, 121, -1.4, 0.9, 1], [252, 121, -1.7, 0.9, -1], [259, 120, -1.3, 0.9, 1], [265, 121, -1, 0.8, 1]], 5);

  /** Rock: teal, lit from the top left, with dark tufts of weed set along lines that follow its shape. */
  const crag = (points, flows) => {
    const l = p.layer(); l.poly(points, rock[4]);
    const was = p.layer().put(l), marks = p.layer(), inside = (x, y) => was.has(x, y) || y >= h || x < 0;
    l.each((c, x, y) => (!inside(x - 1, y - 2) ? rock[5] : !inside(x + 2, y + 2) ? rock[2] : c));
    for (const [n, c] of flows.entries()) { const s = smooth(c, false, 24); let d = 5 + n * 4, k = n; s.forEach(([x, y], i) => { if (i) d += hypot(x - s[i - 1][0], y - s[i - 1][1]); if (d >= 10) { d -= 10; marks.stamp(round(x) - 3, round(y) - 1, tufts[k++ % 4], { k: rock[1], o: rock[5] }); } }); }
    l.put(marks, 0, 0, { only: (x, y) => was.has(x, y - 1) && inside(x + 1, y + 1) });
    p.put(l.outline(line));
  };
  crag([[-3, 99], [4, 95], [12, 91], [20, 89], [26, 90], [33, 94], [39, 97], [39, 101], [34, 106], [30, 110], [35, 115], [40, 120], [28, 121], [20, 127], [-2, 127]], [[[2, 100], [12, 96], [24, 94], [34, 98]], [[0, 106], [12, 102], [24, 100], [34, 102]], [[0, 112], [12, 108], [22, 106], [28, 110]], [[0, 118], [12, 114], [24, 113], [32, 117]], [[0, 123], [10, 120], [20, 119]]]);
  crag([[46, 127], [52, 120], [62, 119], [72, 113], [82, 108], [90, 101], [100, 97], [120, 96], [126, 91], [136, 89], [150, 91], [158, 93], [166, 96], [160, 100], [152, 102], [147, 106], [140, 108], [135, 115], [128, 122], [125, 127]],
    [[[92, 104], [108, 100], [126, 98], [140, 94], [156, 95]], [[84, 110], [100, 105], [120, 103], [138, 98], [154, 99]], [[74, 115], [92, 111], [112, 108], [130, 105], [144, 102]], [[66, 120], [86, 116], [106, 113], [126, 111], [138, 106]], [[60, 125], [84, 121], [106, 118], [124, 117], [133, 112]], [[88, 126], [106, 123], [122, 122]]]);

  // The lines, from the fisherman's hand down into the water.
  for (const x of [188, 203, 218, 242]) p.line([[168, 68], [x, 126]], line);

  /** One piece of a figure: flat, a lighter edge on the left and a darker one on the right, dark marks, and a line round it. */
  const part = (points, t, marks = []) => { const l = p.layer().poly(points, t[4]), was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 1, y) || !was.has(x, y - 1) ? t[5] : !was.has(x + 1, y + 1) ? t[3] : c)); for (const m of marks) l.put(p.layer().line(m, t[1]), 0, 0, { only: (x, y) => was.has(x, y) }); p.put(l.outline(line)); };
  const hair = [0, sea[2], 0, line, line, sea[1]], flesh = [0, '#b87a5a', 0, '#e2ae80', skin, '#fbe6c4'];

  // The fisherman, bent over the edge: feet, dark leggings, bare knees, red trousers, a straw skirt, a red coat.
  part([[140, 88], [144, 88], [150, 91], [150, 93], [143, 92]], flesh); part([[137, 87], [141, 87], [144, 91], [138, 91]], flesh);
  for (const [x, y] of [[136, 0], [142, 0]]) { part([[x, 72], [x + 4, 72], [x + 4, 79], [x + 1, 79]], flesh); part([[x, 78], [x + 5, 78], [x + 4, 88 + y], [x + 1, 88 + y]], [0, sea[4], 0, sea[1], sea[2], sea[4]]); }
  part([[130, 65], [139, 66], [141, 74], [136, 76], [131, 72]], red, [[[133, 69], [133, 71]], [[136, 71], [137, 73]]]);
  part([[134, 57], [129, 61], [127, 66], [128, 71], [131, 69], [134, 70], [137, 68], [140, 73], [144, 74], [147, 72], [145, 63], [140, 59]], straw, [[[133, 60], [130, 68]], [[136, 60], [134, 69]], [[138, 61], [138, 68]], [[141, 62], [142, 72]], [[143, 64], [145, 71]]]);
  part([[142, 50], [136, 54], [133, 58], [138, 61], [144, 65], [149, 61], [153, 61], [158, 66], [163, 65], [160, 59], [154, 54], [148, 53]], red, [[[139, 55], [141, 55]], [[138, 58], [140, 58]], [[144, 57], [146, 57]], [[143, 61], [145, 61]], [[149, 58], [151, 58]], [[155, 59], [157, 59]], [[157, 63], [159, 63]]]);
  p.put(p.layer().curve([[148, 66], [149, 75], [154, 80], [160, 77], [165, 70]], straw[4]).outline(line));
  part([[161, 63], [164, 64], [168, 67], [166, 70], [162, 67]], flesh);
  p.put(p.layer().stamp(142, 45, `
.......hh.hhh.....
......hhhhhsssss..
..hhhhhhhhsssssss.
.hhhhhhhhhhssssss.
hhhhHhhhhhhsssess.
hhhhhHhhhhhsssssss
.hhhhhhhhhsrssssb.
..hhhhhhh.ssssmm..
...hhhh....ssss...`, { h: line, H: sea[2], s: skin, r: '#e2ae80', e: line, m: red[3], b: '#e2ae80' }).outline(line));

  // His boy, minding the basket.
  part([[118, 80], [123, 84], [125, 91], [122, 96], [115, 96], [112, 89], [115, 84]], red, [[[117, 87], [119, 89]], [[121, 86], [122, 89]], [[118, 92], [120, 93]]]);
  part([[108, 92], [113, 89], [117, 92], [118, 97], [109, 97]], flesh, [[[112, 92], [114, 95]]]);
  p.line([[110, 88], [102, 92]], line).line([[112, 89], [107, 92]], line);
  part([[98, 93], [102, 91], [109, 91], [112, 93], [110, 98], [100, 98]], wood, [[[100, 95], [111, 95]], [[102, 93], [102, 97]], [[105, 93], [105, 97]], [[108, 93], [108, 97]]]);
  p.put(p.layer().stamp(105, 78, `
....hhhhhh...
..hhhhhhhhhh.
.hhhHHhhhhhhh
hhhhhhHhhhhhh
hhhhhhhhhhhh.
.hsssshhhhh..
..sessshhh...
..sssss......
...sss.......`, { h: line, H: sea[2], s: skin, e: line }).outline(line));
  return p;
};
