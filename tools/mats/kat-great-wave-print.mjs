// After Hokusai's Under the Wave off Kanagawa.
import { Pic, bands, hash, mix, shades } from './kit.mjs';

const navy = shades('#28486f'), sea = shades('#3f86ad'), foam = '#f6efdc', mint = '#bcd8cf', line = navy[0], paper = shades('#efe2ba'), dusk = shades('#a39a88'), wood = shades('#dfae6c');
const { cos, sin } = Math;

/** One finger of foam: it leans out from (x, y) towards `turn`, and its tip curls over. */
function claw(p, x, y, turn, size = 1, side = 1) {
  const at = ([a, b]) => [x + (a * cos(turn) - b * side * sin(turn)) * size, y + (a * sin(turn) + b * side * cos(turn)) * size], l = p.layer();
  l.curve([[-3, 1], [2, -1], [6, 0], [7.5, 3], [6, 5]].map(at), foam, [5 * size, 4.4 * size, 3 * size, 1]);
  l.outline(line);
  p.put(l);
  p.curve([[-2, 2.2], [2, 1], [4.4, 1.8]].map(at), mint);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([paper[5], paper[4], mix(paper[4], dusk[5], 0.5), dusk[5], dusk[4], dusk[3]], (x, y) => (y - 44) / 58, { soft: 0.5 }));
  // Clouds, no more than a warmer shade of the paper.
  for (const [x, y, a, b] of [[226, 14, 44, 9], [206, 25, 34, 5], [24, 10, 40, 8], [150, 6, 26, 4]]) p.oval(x, y, a, b, '#f1d3a6');
  // The far sea on the left, behind the great wave.
  p.blob([[-4, 43], [14, 42], [24, 41], [16, 47], [-4, 52]], navy[4]);

  // Fuji, with snow down to its foot.
  p.poly([[146, 109], [158, 99], [164, 92], [169, 92], [176, 99], [190, 109]], navy[4]);
  p.poly([[151, 105], [158, 99], [164, 92], [169, 92], [175, 98], [182, 105], [178, 104], [175, 106], [172, 103], [169, 106], [166, 103], [163, 106], [160, 103], [157, 106], [154, 104]], foam);
  p.line([[146, 109], [158, 99], [164, 92], [169, 92], [176, 99], [188, 109]], line);

  // The great wave: its pale back, and the dark hollow in front of it.
  const back = p.layer();
  back.blob([[-6, 52], [6, 49], [22, 41], [34, 26], [54, 10], [72, 1], [100, -6], [126, 8], [134, 24], [118, 34], [106, 44], [103, 58], [106, 76], [116, 92], [130, 102], [142, 112], [150, 124], [-8, 124]], foam);
  back.outline(line);
  p.put(back);
  const deep = p.layer();
  deep.blob([[60, 27], [64, 22], [72, 21], [78, 15], [88, 18], [96, 12], [104, 20], [114, 27], [113, 37], [105, 44], [102, 56], [104, 72], [112, 88], [124, 100], [112, 97], [102, 84], [88, 79], [78, 87], [70, 96], [54, 99], [38, 92], [24, 82], [14, 72], [20, 66], [30, 59], [44, 63], [58, 60], [72, 56], [82, 55], [78, 47], [66, 40], [60, 36]], navy[3]);
  // Stripes of lighter water, running up under the crest and over with it.
  const stripes = [
    [[121, 98], [110, 86], [101, 70], [99, 54], [101, 42], [110, 32]], [[112, 93], [104, 80], [96, 66], [94, 52], [95, 38], [103, 25]], [[96, 78], [91, 66], [89, 52], [88, 38], [94, 22]],
    [[84, 52], [82, 40], [85, 28], [90, 20]], [[77, 46], [75, 36], [77, 26], [82, 19]], [[69, 39], [68, 32], [71, 25]],
    [[84, 82], [76, 74], [72, 64], [74, 57]], [[72, 92], [62, 82], [56, 70], [58, 62]], [[60, 96], [50, 86], [43, 75], [44, 65]], [[46, 94], [36, 83], [30, 72], [32, 62]], [[34, 88], [26, 79], [21, 70]],
  ];
  for (const s of stripes) deep.curve(s, sea[3], [1, 3.4, 2.6, 1]);
  for (const s of stripes) deep.curve(s.map(([x, y]) => [x + 1.4, y]), sea[5], 1);
  deep.outline(line);
  p.put(deep);
  // Spray over the dark water.
  for (let i = 0; i < 150; i++) { const x = 18 + hash(i, 1, 0, 5) * 92, y = 40 + hash(i, 2, 0, 5) * 58, big = hash(i, 3, 0, 5) > 0.72; if (deep.has(Math.round(x), Math.round(y)) && deep.has(Math.round(x) + 1, Math.round(y) + 1)) { p.dot(x, y, foam); if (big) p.dots([[x + 1, y], [x, y + 1], [x + 1, y + 1]], foam); } }

  // Foam breaking over the lower waves, from the back to the front.
  for (const [x, y, t, s, d] of [[70, 57, 0.4, 1, 1], [80, 60, 0.7, 0.9, 1], [92, 57, 0.5, 0.8, 1], [60, 62, 0.5, 1, 1], [48, 66, 0.6, 1.1, 1], [36, 63, 0.7, 1, 1], [26, 66, 0.8, 1, 1], [16, 72, 0.9, 1, 1], [40, 76, 0.7, 0.9, 1], [54, 77, 0.8, 0.8, 1], [28, 79, 0.8, 0.9, 1], [68, 73, 0.7, 0.8, 1]]) claw(p, x, y, t, s, d);
  // The crest: fingers all along it, the far ones first.
  for (const [x, y, t, s, d] of [[74, 14, -0.9, 0.9, 1], [84, 9, -0.8, 1, 1], [94, 5, -0.7, 1.1, 1], [104, 3, -0.4, 1.2, 1], [114, 6, -0.1, 1.2, 1], [122, 12, 0.1, 1.2, 1], [62, 21, 2.2, 0.9, -1], [69, 18, 2, 0.8, -1],
    [128, 21, -0.2, 1.1, 1], [137, 24, 0, 1.1, 1], [143, 30, 0.4, 1.1, 1], [134, 32, 0.3, 1, 1], [146, 38, 0.8, 0.9, 1], [124, 27, 0.5, 1.1, 1], [118, 22, 0.6, 1, 1], [114, 32, 0.6, 1.1, 1], [122, 36, 0.8, 1.1, 1], [131, 40, 0.9, 1, 1], [139, 44, 1, 1, 1], [121, 43, 1.1, 0.8, 1], [138, 52, 1.2, 0.7, 1], [106, 24, 0.9, 0.9, 1], [98, 17, 0.9, 0.9, 1], [87, 21, 1.1, 0.8, 1], [78, 20, 1.2, 0.8, 1], [110, 33, 1, 0.8, 1]]) claw(p, x, y, t, s, d);
  // The boat on the right, climbing out of the trough with its rowers down flat.
  const boat = (hull, men) => { const b = p.layer(); b.blob(hull, wood[4]); b.each((c, x, y) => (b.has(x, y + 2) ? c : wood[2])); b.each((c, x, y) => (b.has(x, y - 2) ? c : wood[5])); b.outline(line); const m = p.layer(); for (const [x, y] of men) { m.oval(x, y, 3.2, 2.2, sea[2], -0.4); } m.outline(line); p.put(m); p.put(b); for (const [x, y] of men) p.dots([[x + 2, y - 2], [x + 3, y - 2]], '#f0c8a0').dots([[x + 2, y - 3], [x + 3, y - 3]], line); };
  boat([[182, 108], [196, 104], [210, 98], [224, 88], [234, 76], [239, 70], [236, 80], [226, 92], [212, 102], [198, 109], [186, 112]], [[196, 101], [203, 98], [210, 94], [217, 89], [223, 83]]);
  boat([[143, 100], [150, 104], [160, 108], [172, 110], [184, 110], [176, 114], [162, 114], [150, 109]], []);

  // The sea on the right, rising again, with foam along its top.
  const right = p.layer();
  right.blob([[136, 124], [150, 113], [170, 113], [190, 111], [208, 104], [222, 93], [236, 76], [248, 60], [266, 46], [270, 124]], foam);
  right.outline(line);
  p.put(right);
  const swell = p.layer();
  swell.blob([[186, 116], [206, 109], [222, 101], [236, 92], [250, 84], [264, 76], [264, 92], [250, 97], [236, 104], [220, 110], [204, 118]], navy[3]);
  swell.blob([[226, 122], [240, 110], [252, 104], [266, 98], [266, 122]], navy[3]);
  for (const c of [[[196, 114], [214, 107], [232, 97], [250, 89], [264, 82]], [[214, 112], [232, 104], [248, 94], [264, 87]], [[236, 118], [248, 110], [264, 104]]]) { swell.curve(c, sea[3], 2.4); swell.curve(c.map(([x, y]) => [x, y - 1]), sea[5], 1); }
  p.put(swell, 0, 0, { only: (x, y) => right.has(x, y) });
  for (const [x, y, t, z] of [[260, 74, 2.3, 1], [250, 80, 2.3, 1], [240, 88, 2.3, 1], [230, 95, 2.4, 0.9], [220, 101, 2.4, 0.8], [210, 106, 2.5, 0.7], [257, 98, 2.3, 0.9], [246, 104, 2.3, 0.9], [236, 111, 2.4, 0.8]]) claw(p, x, y, t, z, -1);

  // The wave in front, which comes to a point like a second Fuji.
  const front = p.layer();
  front.blob([[-8, 124], [6, 112], [26, 110], [46, 108], [62, 100], [74, 90], [84, 79], [89, 77], [95, 81], [104, 86], [112, 96], [122, 104], [134, 109], [148, 116], [150, 126]], foam);
  front.outline(line);
  p.put(front);
  const fall = p.layer();
  fall.blob([[106, 92], [112, 97], [122, 106], [134, 110], [148, 117], [120, 118], [112, 108]], navy[3]);
  fall.curve([[108, 96], [116, 106], [130, 114]], sea[3], 2);
  fall.outline(line);
  p.put(fall, 0, 0, { only: (x, y) => front.has(x, y) });
  for (const c of [[[88, 82], [84, 92], [76, 100]], [[92, 85], [92, 95], [86, 104]], [[97, 88], [100, 98], [98, 108]]]) p.curve(c, mint, 1);
  for (const [x, y, t, z] of [[76, 112, 2.6, 1], [88, 109, 2.5, 0.9], [100, 112, 2.6, 0.9], [62, 113, 2.6, 0.8]]) claw(p, x, y, t, z, -1);

  // The boat on the left, half under the foam, with straw matting over its load.
  const left = p.layer(), straw = shades('#e2c987');
  left.blob([[6, 64], [12, 74], [20, 83], [32, 90], [46, 95], [62, 97], [56, 104], [40, 107], [26, 103], [14, 92], [7, 78]], straw[4]);
  left.each((c, x, y) => ((x * 2 - y * 3 + 600) % 9 < 2 ? straw[2] : c));
  left.curve([[6, 65], [12, 78], [22, 90], [34, 98], [48, 102]], wood[3], 2.4);
  left.outline(line);
  p.put(left);
  const hump = p.layer();
  hump.blob([[2, 97], [10, 92], [20, 95], [28, 103], [36, 110], [24, 114], [10, 112], [3, 105]], navy[3]);
  hump.curve([[8, 97], [16, 104], [28, 110]], sea[3], 2.4); hump.curve([[9, 96], [17, 103], [29, 109]], sea[5], 1);
  hump.outline(line);
  p.put(hump);
  for (const [x, y, t, z] of [[8, 88, 0.8, 1], [18, 90, 0.8, 0.9], [2, 97, 1, 0.8]]) claw(p, x, y, t, z, 1);
  // Drops thrown off it.
  p.dots([[156, 44], [160, 36], [153, 52], [148, 60], [158, 58], [131, 58], [126, 52], [165, 48], [150, 68], [140, 66], [128, 66], [162, 66], [118, 80], [122, 86], [134, 82], [145, 80], [170, 74], [128, 92], [138, 94]], foam);
  return p;
};
