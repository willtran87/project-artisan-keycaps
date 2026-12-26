// After Bierstadt's Among the Sierra Nevada, California.
import { Pic, bands, shades, smooth } from './kit.mjs';

const { floor, hypot, round } = Math;
const glow = ['#fff7da', '#fcebb8', '#f5d797', '#e6bc7c', '#cf9f68', '#b0805c'], snow = '#fffaea', cloud = shades('#b09aa8'), foam = snow;
const night = '#1b1624', dusk = '#2a2030', rock = ['#33273a', '#4a3640', '#5c4342', '#70524a', '#856355', '#9c7762', '#c09267', '#d9ae7c', '#f5d797'];
const lake = [rock[0], rock[1], '#69535f', '#877079', '#a88f92', '#cdb3a8', '#f0dcc4'], leaf = ['#141d1b', '#22301f', '#364726', '#546234', '#838443', '#b9a855'], wood = ['#2b1a1a', '#533022', '#7d4f30', '#cc9352'];

/** Strips side by side, from one curve through others to the last one. */
function strips(p, keys, colours) {
  const n = colours.length, at = (t) => { const s = t * (keys.length - 1), k = Math.min(keys.length - 2, floor(s)), f = s - k; return smooth(keys[k].map(([x, y], i) => [x + (keys[k + 1][i][0] - x) * f, y + (keys[k + 1][i][1] - y) * f])); };
  colours.forEach((c, i) => p.poly([...at(i / n), ...at((i + 1) / n).reverse()], c));
}
/** A mountain with a lit side and a shaded one, and a crooked ridge between them. */
function mount(p, [x, y], left, right, foot, [lit, dark], bend = 3) {
  const n = Math.ceil((foot - y) / 5), crest = Array.from({ length: n + 1 }, (_, i) => [x + (i ? (i % 2 ? bend : -bend * 0.4) + i * 0.8 : 0), y + ((foot - y) * i) / n]);
  p.poly([[x, y], ...left, ...crest.slice(1).reverse()], lit).poly([[x, y], ...right, ...crest.slice(1).reverse()], dark);
}
/** A ledge of rock that catches the sun, in broken steps, each with its shadow under it. */
function ledge(p, points, light, shade, run = 9, gap = 2) {
  smooth(points, false, 12).reduce((s, [x, y], i, all) => { if (i) s += hypot(x - all[i - 1][0], y - all[i - 1][1]); if (s % (run + gap) < run) { const up = [0, 1, 0, 2, 1][floor(s / (run + gap)) % 5]; p.dot(x, y + up + 1, shade).dot(x, y + up, light); } return s; }, 0);
}
/** A fir: tiers of drooping branches, lit on the left. */
function fir(p, x, y, tiers, wide, [dark, mid, lit]) {
  p.rect(x, y - 2, 1, 3, dark);
  for (let t = 0; t < tiers; t++) { const r = 1 + (wide * t) / tiers; [0.4, 0.75, 1.05].forEach((k, j) => { const e = round(r * k); p.rect(x - e, y + t * 3 + j, e * 2 + 1, 1, dark); if (j < 2) p.rect(x - e, y + t * 3 + j, Math.max(1, round(e * 0.7)), 1, j ? mid : dark); }); if (lit) p.dot(x - round(r * 0.75), y + t * 3 + 1, lit); }
}
/** Tufts of leaves in three sizes, and the crown of a tree made of them. Each is [x, y, size, how much light it gets]. */
const TUFTS = ['..aaa..\naabbbba\nbbccbcc\n.dcdd.d', '...aab.aa..\n.aabbbabba.\nabbcbbbccba\ncbccdbccdcc\n.ddcdccd.d.', '....aaa..aa...\n..aabbbaabba..\n.abbcbbbbbcba.\nabbccbccbbcccb\nbcccdcccdcccdc\n.dcd.ddcd.dd.d'];
const crown = (p, tufts) => { for (const [x, y, s] of tufts) p.oval(x, y + 2, [3, 5, 6][s], [2, 3, 4][s], leaf[0]); for (const [x, y, s, k = 0] of tufts) p.stamp(x - [3, 5, 7][s], y - [2, 2, 3][s], TUFTS[s], { a: leaf[3 + k], b: leaf[2 + k], c: leaf[1 + (k > 1 ? 1 : 0)], d: leaf[0] }, { flip: x % 2 }); };

export default (w, h) => {
  // The sky: light pouring through a gap in the storm.
  const p = new Pic(w, h, bands(glow, (x, y) => hypot((x - 122) / 1.55, y - 40) / 74, { soft: 0.4 }));
  p.blob([[24, -4], [76, -4], [68, 2], [58, 3], [50, 7], [34, 6]], rock[5]).blob([[86, -4], [128, -4], [120, 2], [106, 2], [96, 4]], glow[3]);
  for (const [x, y, a, b, c] of [[222, 6, 62, 15, 4], [196, 18, 16, 5, 5], [218, 20, 22, 5, 5], [222, 2, 60, 11, 3], [204, 6, 24, 9, 2], [240, 1, 26, 5, 2], [222, 14, 9, 5, 5], [231, 10, 10, 6, 5], [240, 14, 10, 5, 5], [221, 12, 7, 3, 6], [230, 7, 8, 4, 6], [239, 12, 6, 3, 6]]) p.oval(x, y, a, b, cloud[c]);
  for (const [x, y, a, b, c] of [[138, 6, 13, 5, 2], [150, 3, 12, 5, 2], [136, 5, 9, 3, 1], [148, 1, 9, 4, 0], [156, 9, 8, 4, 1]]) p.oval(x, y, a, b, glow[c]);

  // The far snowy peaks.
  const stone = ['#e8c79a', '#c79c78'], ice = [snow, cloud[5]];
  mount(p, [260, 9], [[250, 24]], [[270, 20], [270, 24]], 24, ice, 2); mount(p, [247, 3], [[240, 9], [235, 14], [224, 26]], [[251, 8], [256, 16], [262, 26]], 26, ice, 3);
  mount(p, [202, 12], [[197, 19], [188, 24], [180, 42]], [[207, 19], [212, 27], [222, 42]], 42, stone, 3);
  p.poly([[202, 11], [197, 18], [193, 21], [198, 21], [201, 18], [203, 21], [207, 21], [205, 16]], snow);
  mount(p, [174, -8], [[168, 4], [160, 14], [150, 27], [142, 42]], [[180, 6], [188, 14], [196, 20], [204, 42]], 42, stone, 4);
  p.poly([[174, -8], [168, 4], [160, 14], [153, 24], [160, 19], [165, 12], [168, 15], [171, 9], [174, 14], [178, 9], [181, 16], [185, 14], [191, 19], [196, 20], [188, 14], [181, 6]], snow).poly([[176, -2], [180, 6], [181, 14], [178, 8], [175, 11], [177, 4]], cloud[5]);
  mount(p, [163, 9], [[160, 17], [154, 27], [150, 42]], [[167, 15], [172, 28], [176, 42]], 42, stone); mount(p, [182, 14], [[177, 20], [172, 32], [168, 42]], [[187, 20], [194, 31], [202, 42]], 42, stone);
  mount(p, [143, 15], [[140, 17], [138, 28], [132, 42]], [[146, 18], [150, 28], [160, 42]], 42, stone, 2);
  // Mist lying at their feet, in rounded heaps.
  for (const [x, y, a, b, c] of [[134, 39, 8, 5, 1], [145, 42, 12, 7, 1], [154, 35, 8, 6, 1], [161, 38, 7, 5, 1], [168, 42, 10, 5, 1], [178, 36, 8, 6, 1], [185, 39, 6, 5, 1], [192, 40, 8, 4, 1], [198, 33, 7, 6, 2], [206, 37, 10, 7, 2], [214, 30, 12, 7, 2], [236, 30, 26, 8, 2], [250, 26, 16, 4, 1], [222, 27, 12, 4, 1], [136, 44, 12, 6, 0], [148, 44, 10, 6, 0], [162, 45, 12, 5, 0], [178, 46, 22, 7, 1], [200, 44, 20, 8, 2]]) p.oval(x, y, a, b, glow[c]);

  // The mountains on both sides of the valley.
  const mid = [rock[7], rock[6]], low = [rock[6], '#a67753'];
  mount(p, [150, 41], [[143, 50], [134, 57], [126, 68], [112, 80]], [[156, 43], [162, 50], [174, 53], [200, 52], [200, 96]], 96, low, 4);
  p.poly([[176, 50], [200, 50], [200, 96], [170, 96], [166, 78], [170, 62]], cloud[2]);
  p.poly([[62, 50], [76, 42], [81, 37], [85, 35], [88, 36], [93, 33], [97, 35], [101, 34], [105, 31], [110, 37], [113, 45], [117, 53], [123, 56], [128, 64], [134, 71], [134, 96], [66, 96]], mid[0]);
  p.poly([[105, 31], [110, 37], [113, 45], [117, 53], [123, 56], [128, 64], [134, 71], [122, 70], [116, 62], [112, 58], [111, 50], [107, 46], [108, 40]], mid[1]);
  for (const s of [[[86, 40], [92, 44], [90, 50], [97, 53], [100, 60], [92, 56], [87, 49]], [[96, 36], [101, 41], [100, 47], [106, 53], [108, 60], [102, 55], [97, 45]], [[76, 48], [82, 52], [88, 60], [80, 57]]]) p.poly(s, mid[1]);
  for (const s of [[[154, 48], [158, 56], [154, 64], [156, 72], [150, 66], [153, 57]], [[164, 55], [168, 64], [162, 74], [160, 66]]]) p.poly(s, rock[4]);
  for (const s of [[[78, 45], [88, 53], [102, 61], [118, 70]], [[90, 38], [100, 47], [112, 58]], [[148, 52], [140, 60], [130, 70]], [[150, 62], [142, 69], [134, 74]]]) ledge(p, s, glow[2], low[1], 11, 4);

  // The near ledges of the valley, lit gold on top, with a small fall between them.
  p.poly([[74, 56], [90, 62], [100, 70], [109, 72], [120, 82], [130, 79], [142, 71], [152, 64], [166, 72], [172, 96], [74, 96]], low[1]);
  p.poly([[78, 57], [92, 62], [102, 70], [112, 74], [120, 82], [114, 82], [111, 78], [106, 79], [102, 76], [98, 80], [94, 74], [89, 75], [84, 67]], glow[3]).poly([[121, 83], [130, 79], [140, 72], [150, 65], [148, 74], [140, 84], [128, 96], [122, 94], [130, 86]], glow[3]);
  p.poly([[104, 78], [109, 73], [112, 77], [115, 85], [119, 90], [120, 96], [102, 96], [105, 86]], rock[4]).poly([[109, 73], [104, 78], [105, 86], [102, 96], [98, 96], [101, 86], [100, 79]], glow[2]);
  p.poly([[122, 87], [126, 83], [129, 87], [128, 96], [119, 96]], rock[4]).poly([[132, 82], [136, 79], [139, 82], [135, 88]], rock[4]).poly([[141, 76], [145, 73], [146, 78], [142, 82]], rock[4]);
  for (const s of [[[80, 59], [92, 64], [102, 71], [110, 74], [119, 82]], [[86, 68], [92, 76], [96, 88]], [[122, 83], [130, 80], [140, 73], [149, 66]], [[126, 95], [138, 85], [147, 76]]]) ledge(p, s, glow[0], glow[4], 12, 2);
  strips(p, [[[151, 70], [146, 82], [142, 97]], [[158, 68], [156, 82], [154, 97]], [[168, 74], [168, 86], [168, 97]]], [glow[5], '#875643', low[1], wood[2], '#875643', rock[2]]);
  p.rect(120, 83, 3, 13, foam).rect(120, 88, 1, 8, lake[5]).rect(119, 94, 5, 2, lake[6]);

  // Sunbeams: everything far away is one step lighter in them.
  const up = new Map([...glow.slice(1).map((c, i) => [c, glow[i]]), [mid[0], stone[0]], [mid[1], mid[0]], [low[1], low[0]], [stone[1], stone[0]], [rock[5], rock[6]]]);
  for (const [a, b, c, d] of [[84, 89, 70, 84], [96, 98, 92, 99], [104, 110, 112, 126], [118, 121, 140, 150]]) { const beam = p.layer().poly([[a, -1], [b, -1], [d, 68], [c, 68]], glow[0]); p.each((c0, x, y) => (beam.has(x, y) ? up.get(c0) : c0)); }

  // The great cliffs at the left, fluted from top to bottom and hazier towards the light.
  strips(p, [[[14, -4], [20, 24], [22, 48], [26, 70], [36, 97]], [[42, 11], [47, 32], [50, 52], [50, 74], [52, 97]], [[56, 9], [59, 28], [62, 48], [66, 68], [72, 97]], [[66, 11], [69, 30], [75, 48], [83, 66], [93, 97]]],
    [0, 0, 1, 0, 2, 1, 2, 1, 3, 2, 3, 2, 3, 4, 3, 5, 4, 5, 4, 3].map((i) => rock[i]));
  p.poly([[42, 15], [46, 10], [50, 9], [62, 9], [66, 11], [68, 18], [64, 17], [61, 20], [58, 17], [52, 18]], rock[6]).line([[48, 10], [62, 10]], rock[8]).line([[52, 13], [64, 13]], rock[7]).line([[56, 16], [62, 15]], rock[5]);
  for (const s of [[[67, 12], [70, 31], [75, 47], [83, 65], [92, 94]], [[59, 19], [61, 36], [64, 50]], [[70, 40], [73, 54], [78, 72], [86, 92]]]) ledge(p, s, rock[6], rock[3], 14, 4);
  for (const s of [[[34, 18], [36, 34], [39, 48]], [[42, 20], [44, 32], [45, 42]], [[48, 24], [49, 44], [50, 56]]]) ledge(p, s, rock[4], rock[1], 9, 5);
  // Rock falls that catch the sun, stepping down to the foot of the wall, and the dark face under them.
  p.poly([[41, 97], [41, 78], [47, 74], [58, 78], [66, 74], [72, 80], [78, 97]], rock[1]);
  for (const x of [46, 51, 56, 69]) p.line([[x, 80 + (x % 3)], [x + 1, 95]], rock[2], [1, 3]);
  for (const q of [[[23, 44], [30, 51], [40, 58], [50, 65], [60, 71], [57, 74], [48, 71], [40, 68], [36, 63], [30, 58]], [[32, 60], [38, 67], [42, 77], [43, 92], [39, 95], [36, 78]], [[62, 50], [66, 59], [71, 69], [77, 82], [82, 96], [77, 96], [71, 83], [65, 71], [63, 62]]]) p.poly(q, rock[4]);
  for (const q of [[[31, 58], [40, 65], [50, 70]], [[36, 66], [39, 78], [42, 92]], [[67, 72], [73, 85], [79, 95]], [[49, 76], [57, 77]], [[66, 75], [72, 78]]]) ledge(p, q, rock[6], rock[3], 6, 2);
  for (const q of [[[24, 45], [30, 51], [40, 58], [50, 65], [60, 71]], [[33, 60], [38, 67], [42, 76]], [[62, 50], [66, 59], [71, 69], [77, 82], [82, 95]]]) ledge(p, q, rock[8], rock[6]);
  // The high waterfall and the two below it.
  p.curve([[46, 15], [52, 16], [54, 22], [55, 36], [57, 52], [59, 69]], lake[4], [1, 2, 3, 4]).curve([[46, 15], [52, 16], [54, 22], [55, 36], [56, 48]], foam, [1, 1.8, 1.8, 1]);
  p.line([[60, 72], [59, 78], [59, 92]], lake[4], 3).line([[62, 75], [64, 80], [65, 92]], lake[4], [2, 4]).line([[60, 71], [59, 77], [59, 88]], foam).line([[62, 76], [64, 81], [64, 86]], foam);

  // The dark shoulder in front of the cliffs, with small firs along its edge.
  p.poly([[-1, -1], [21, -1], [24, 12], [28, 26], [26, 42], [30, 56], [35, 74], [41, 92], [41, 97], [-1, 97]], dusk).poly([[-1, 30], [8, 40], [13, 54], [21, 60], [26, 74], [34, 84], [38, 97], [-1, 97]], night);
  for (const s of [[[6, 2], [9, 18], [10, 32]], [[14, 4], [18, 20], [20, 36]], [[17, 48], [22, 58], [27, 70]], [[3, 10], [4, 26]]]) ledge(p, s, rock[1], rock[0], 8, 4);
  for (const [x, y] of [[22, 0], [26, 1], [30, 5], [33, 7], [37, 9], [40, 11], [44, 13]]) fir(p, x, y, 2, 2, [dusk, dusk]);

  // The lake, still as glass, with what stands above it turned over.
  p.rect(0, 96, w, 30, (x, y) => lake[y < 112 ? 3 : 4]);
  p.poly([[-1, 96], [92, 96], [84, 103], [86, 108], [74, 113], [76, 118], [60, 126], [-1, 126]], lake[2]).poly([[-1, 96], [64, 96], [58, 104], [60, 110], [50, 116], [50, 126], [-1, 126]], lake[1]).poly([[-1, 96], [40, 96], [34, 106], [36, 114], [28, 126], [-1, 126]], lake[0]);
  p.poly([[96, 97], [106, 97], [105, 103], [101, 108], [99, 103]], rock[6]).poly([[128, 97], [146, 97], [140, 103], [144, 110], [137, 106], [134, 101]], rock[7]).poly([[146, 97], [200, 97], [196, 112], [150, 112], [153, 104]], '#7a5a5e').poly([[172, 97], [200, 97], [200, 112], [176, 112]], lake[1]);
  p.rect(120, 97, 3, 11, lake[5]).rect(121, 97, 1, 9, foam);
  const calm = new Map([...lake.slice(0, -1).map((c, i) => [c, lake[i + 1]]), [rock[6], rock[7]], [rock[7], rock[8]], ['#7a5a5e', lake[3]], [foam, foam]]);
  for (let y = 99; y < 125; y += 3) for (let x = (y * 7) % 23 - 14; x < 200; x += 23) for (let i = 0; i < 8 + ((x + y) % 5); i++) if (p.get(x + i, y)) p.dot(x + i, y, calm.get(p.get(x + i, y)));
  p.rect(84, 95, 82, 1, foam).rect(76, 96, 80, 1, lake[5]);
  // Trees along the far shore.
  for (let x = 0; x < 56; x += 5) fir(p, x, 87 + ((x * 3) % 4), 3, 3, [night, night]);
  for (const [x, r] of [[60, 4], [67, 4], [76, 4], [82, 3], [87, 2]]) p.oval(x, 92, r, r * 0.7, night).oval(x - 1, 91, r * 0.5, 1, dusk).rect(x, 93, 1, 4, night);
  p.rect(0, 95, 80, 2, night);

  // The wood on the right: its brown shade, the firs, then the great oaks.
  p.poly([[158, 98], [160, 84], [170, 74], [178, 60], [196, 48], [214, 44], [240, 44], [266, 40], [266, 104], [158, 100]], leaf[0]).poly([[204, 74], [222, 68], [266, 62], [266, 94], [204, 100]], wood[0]);
  const hazy = [leaf[2], leaf[3], leaf[4]], near = [leaf[0], leaf[2], leaf[4]];
  for (const [x, y, z, a, c] of [[241, 34, 11, 6, hazy], [235, 40, 9, 6, hazy], [209, 30, 13, 7, hazy], [215, 25, 15, 8, hazy], [262, 22, 17, 8, near], [246, 24, 16, 8, near], [254, 16, 20, 10, near]]) fir(p, x, y, z, a, c);
  for (const [x, y, n] of [[209, 70, 28], [213, 66, 30], [223, 70, 26], [241, 66, 30], [257, 76, 16], [262, 72, 16]]) p.rect(x, y, 2, n, wood[1]).rect(x, y, 1, n, wood[2]);
  p.line([[248, 44], [248, 88]], wood[3]).line([[249, 50], [249, 88]], wood[1]);
  for (const [x, y] of [[242, 56], [241, 64], [243, 72]]) p.line([[x, y + 2], [248, y]], wood[2]).line([[249, y + 3], [254, y + 4]], wood[2]);

  // Land under the trees: grass, and a sandy path down to the water.
  const bank = p.layer();
  bank.poly([[142, 98], [160, 97], [180, 98], [196, 96], [220, 95], [240, 92], [266, 86], [266, 126], [96, 126], [104, 121], [122, 118], [140, 115], [152, 114], [168, 110], [182, 106], [194, 101], [180, 100], [160, 100]], leaf[1]);
  bank.poly([[150, 126], [170, 118], [200, 113], [240, 110], [266, 104], [266, 126]], leaf[0]);
  bank.poly([[196, 98], [212, 98], [206, 102], [198, 104], [190, 107], [174, 110], [184, 105], [192, 102]], wood[2]).line([[196, 99], [208, 99]], wood[3]).line([[186, 105], [196, 102]], wood[3]);
  p.put(bank);
  const blades = [[158, 113], [168, 111], [178, 111], [188, 109], [198, 107], [208, 105], [218, 102], [240, 97], [250, 94], [260, 91], [146, 117], [156, 118], [166, 116], [176, 115], [186, 114], [196, 112], [206, 110], [242, 102], [254, 99], [122, 121], [132, 119], [112, 123]];
  for (const [x, y] of blades) p.stamp(x - 4, y - 1, '..a...a..\nab.aab.ab\n.bbbbbbb.', { a: leaf[y > 113 || x > 236 ? 3 : 4], b: leaf[2] });
  for (const [x, y] of [[162, 122], [178, 120], [194, 118], [232, 118], [248, 112], [260, 108], [252, 121], [142, 123]]) p.stamp(x - 4, y - 1, '..a...a..\nab.aab.ab', { a: leaf[2], b: leaf[1] });

  // The oaks and the tall pine.
  const trunk = (s, z) => { const l = p.layer(); l.curve(s, wood[1], z); l.rim(null, () => wood[0]); l.curve(s.map(([x, y], i) => [x - z[i] / 2 + 1, y]), wood[3]); p.put(l); const [x, y] = s.at(-1), r = z.at(-1) / 2; p.poly([[x - r, y - 4], [x + r, y - 4], [x + r + 3, y + 1], [x + 1, y], [x - r - 2, y + 1]], wood[1]).line([[x - r, y - 3], [x - r - 2, y + 1]], wood[3]).stamp(x - 4, y, '..a...a..\nab.aab.ab', { a: leaf[3], b: leaf[2] }); };
  crown(p, [[180, 76, 2, -1], [170, 80, 1], [188, 82, 2, -1], [164, 86, 1], [176, 86, 2], [186, 92, 2, -1], [166, 92, 2], [178, 94, 1, -1]]);
  p.line([[167, 72], [168, 82]], wood[1], 2);
  p.oval(166, 71, 5, 7, wood[1]);
  for (const [x, y, s] of [[166, 64, 0], [163, 70, 0], [169, 71, 0], [166, 75, 0]]) p.stamp(x - 3, y - 2, TUFTS[s], { a: wood[3], b: '#a8683a', c: wood[2], d: wood[1] });
  trunk([[190, 72], [192, 86], [198, 100]], [3, 4, 5]); trunk([[203, 62], [203, 82], [207, 102]], [5, 5, 8]); trunk([[216, 70], [220, 82], [226, 97]], [2, 3, 4]); trunk([[230, 26], [229, 50], [231, 76], [237, 105]], [2, 3, 5, 7]);
  p.line([[229, 48], [223, 43], [219, 40]], wood[1], 2).line([[230, 42], [236, 38]], wood[1], 2);
  crown(p, [[198, 39, 2, 1], [206, 42, 2], [192, 45, 1, 1], [201, 47, 2, 1], [211, 48, 1], [186, 53, 2, 1], [197, 54, 2, 1], [208, 55, 2], [181, 60, 1, 1], [191, 61, 2, 1], [203, 62, 2], [178, 66, 1, 1], [186, 68, 2], [198, 69, 2], [210, 68, 2, -1], [183, 74, 1], [194, 76, 1]]);
  crown(p, [[231, 19, 1, 1], [225, 24, 1, 2], [235, 24, 1, 1], [230, 29, 2, 1], [221, 29, 0, 2], [236, 33, 1], [227, 35, 1, 1], [219, 41, 1, 1], [238, 38, 0], [223, 52, 1], [235, 56, 1], [226, 63, 1], [236, 66, 0]]);

  // An old stump and its fallen log, reeds, ducks, and a rock in the water.
  p.poly([[210, 124], [214, 116], [215, 109], [217, 112], [219, 105], [222, 111], [225, 108], [226, 117], [229, 124]], wood[1]).line([[215, 110], [214, 117], [211, 123]], wood[3]).line([[219, 106], [218, 112]], wood[3]).line([[221, 114], [220, 121]], wood[0], 3).line([[226, 115], [246, 109]], wood[1], 3.4).line([[227, 113], [245, 108]], wood[3]);
  p.blob([[28, 126], [32, 120], [38, 121], [45, 126]], rock[2]).line([[32, 120], [37, 120], [43, 124]], rock[7]);
  for (const [x, y, n] of [[97, 119, 5], [106, 116, 6], [115, 114, 5], [124, 114, 4]]) for (let i = 0; i < n; i++) p.line([[x + i * 2, 125], [x + i * 2 + (i < n / 2 ? -1 : 1), y + ((i * 2) % 3)]], leaf[i % 2 ? 3 : 2]);
  for (const [x, y] of [[236, 119], [250, 117], [260, 120], [204, 121], [243, 123]]) p.stamp(x - 5, y - 3, '.a...a...a.\n..a..a..a..\na..a.a.a..a\n.aa.aaa.aa.\n...aabaa...', { a: leaf[3], b: leaf[2] });
  for (const [x, y] of [[64, 115], [74, 119], [84, 116]]) p.stamp(x, y, 'k...k\nkk.kk\n.kkkl\n..k..', { k: night, l: rock[7] });

  // The deer at the water's edge, the stag among them.
  const deer = (x, y, art, flip) => p.stamp(x, y, art, { k: wood[0], b: wood[1], l: wood[3] }, { flip });
  const doe = 'k.k.........\n.kk.........\nkbl.........\nkkbl........\n..kbllllll..\n..kbbbbbbbk.\n..kbbbbbbbk.\n...kkkkkkbk.\n...k.k..k.k.\n...k.k..k.k.\n...k.k..k.k.', graze = '...llllll..\n..kbbbbbbk.\n.kbbbbbbbk.\n.kbkkkkkbk.\nkbk.k..k.k.\nkk..k..k.k.\n....k..k.k.';
  deer(122, 104, doe); deer(135, 107, graze); deer(165, 101, doe); deer(178, 103, graze, true);
  deer(147, 102, 'k..k..k........\n.k.k.k..k......\n.kk..k.k.......\n..kkkkk........\n..kbl..........\n.kbbl..........\nkkbbbl.........\n..kbbllllllll..\n...kbbbbbbbbbk.\n...kbbbbbbbbbk.\n....kbbbbbbbbk.\n....kkkkkkkkbk.\n....kk.k..k.kk.\n....k..k..k..k.\n....k..k..k..k.\n....k..k..k..k.');
  return p;
};
