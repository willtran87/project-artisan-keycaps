// After Bierstadt's The Last of the Buffalo.
import { Pic, bands, hash } from './kit.mjs';

// Hides come as shade, colour, light.
const line = '#20141d', HIDE = ['#5b3022', '#8a4e2a', '#b8713a'], MANE = ['#2f1c22', '#452a28', '#6a4030'], DUSK = ['#6b4f38', '#84663f', '#a5824f'], FAR = [MANE[1], DUSK[0], DUSK[1]], HORSE = ['#b9a08c', '#f3e8cf', '#fffaea'], SKIN = ['#8a3f2b', '#bd6440', '#df8f5f'];
const gold = '#dda741', sunlit = '#f0c662', rust = '#b77c3a', earth = '#8b5c31', olive = '#8c7638', dim = '#6b5c33', deep = '#514628', tan = '#cfae74', bone = HORSE[1], horn = '#d3bd92', red = '#cf4a35', water = '#86b8c6', leaf = '#39412a', sage = '#7f8743';
const peak = '#bcb9a9', hill = '#a9ab9f', bluff = '#a4988a', mesa = '#baa47e', slope = '#ab936d', dust = '#c5b08b', field = '#ae9156';
const sky = ['#86b7c4', '#9fc6c3', '#bcd2ba', '#d6d9b0', '#ebdca6', '#f3dfa8'], { round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands(sky, (x, y) => (y + (x > 150 ? (150 - x) / 14 : 0)) / 34, { soft: 0.5 }));
  /** One flat shape with light along its top and left, shade along its right, and a dark line round it. */
  const form = (points, t, { edge = line, fur = null, straight = false } = {}) => {
    const l = p.layer(); l[straight ? 'poly' : 'blob'](points, t[1]); const own = p.layer().put(l), was = { has: (x, y) => own.has(Math.max(0, Math.min(w - 1, x)), Math.max(0, Math.min(h - 1, y))) };
    if (fur) for (let y = 0, j = 0; y < h; y += 4, j++) for (let x = (j & 1) * 3; x < w; x += 6) if (was.has(x, y) && was.has(x + 1, y + 1)) l.line([[x, y], [x + 1, y + 1]], fur);
    l.each((c, x, y) => (!was.has(x - 1, y - 2) ? t[2] : !was.has(x + 2, y + 1) ? t[0] : c)); if (edge) l.outline(edge); p.put(l);
  };
  const limb = (points, t, wide, edge = line) => { const l = p.layer(); l.line(points, t[1], wide); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x + 1, y) ? t[0] : c)); if (edge) l.outline(edge); p.put(l); };
  const stamp = (x, y, art, key, { edge = line, flip } = {}) => { const l = p.layer().stamp(x, y, art, key, { flip }); if (edge) l.outline(edge); p.put(l); };
  const curl = (points, c = horn, wide = [2, 2, 1]) => p.put(p.layer().curve(points, c, wide).outline(line));

  // Long soft clouds, and dust blowing in from the right.
  for (const [x, y, a, b, c] of [[158, 4, 30, 2, 3], [176, 7, 24, 1.4, 3], [120, 9, 26, 1.4, 3], [40, 5, 34, 1.4, 2], [72, 8, 22, 1, 2], [226, 12, 30, 2, 3], [246, 16, 26, 2.4, 4], [214, 18, 26, 1.4, 4], [18, 14, 24, 1.2, 4], [92, 15, 20, 1, 4]]) p.oval(x, y, a, b, sky[c]);
  p.dots([[82, 3], [83, 4], [84, 3], [88, 5], [89, 6], [90, 5], [101, 6], [102, 7], [103, 6]], DUSK[0]);
  // Far mountains: snow peaks, blue hills, a dark bluff at the left and a long mesa at the right.
  p.poly([[34, 42], [36, 28], [42, 25], [47, 28], [54, 24], [62, 29], [68, 27], [76, 26], [85, 21], [92, 26], [97, 26], [104, 30], [108, 33], [108, 42]], peak);
  p.poly([[36, 28], [42, 25], [45, 28], [41, 30]], bone).poly([[48, 27], [54, 24], [60, 29], [55, 31], [52, 29]], bone).poly([[70, 27], [76, 26], [85, 21], [92, 27], [88, 29], [85, 26], [81, 30], [76, 28]], bone).poly([[94, 27], [97, 26], [103, 30], [98, 30]], bone);
  p.poly([[46, 42], [60, 36], [76, 34], [96, 37], [110, 40], [110, 44], [46, 44]], hill);
  p.poly([[-1, 21], [8, 22], [14, 27], [20, 22], [25, 20], [31, 21], [35, 27], [44, 31], [54, 36], [66, 41], [66, 44], [-1, 44]], bluff).poly([[-1, 32], [28, 32], [34, 36], [46, 39], [58, 42], [58, 44], [-1, 44]], mesa);
  p.poly([[14, 27], [20, 22], [25, 20], [24, 26], [18, 31]], dust).poly([[-1, 21], [6, 22], [6, 27], [-1, 30]], dust);
  p.poly([[100, 44], [104, 39], [107, 37], [107, 33], [110, 32], [111, 36], [118, 33], [148, 31], [151, 28], [214, 27], [222, 24], [230, 22], [265, 22], [265, 60], [100, 46]], mesa);
  p.poly([[108, 44], [122, 38], [140, 36], [152, 33], [186, 34], [220, 30], [265, 30], [265, 60], [108, 46]], slope);
  for (const [x, y, n] of [[112, 35, 24], [152, 30, 60], [160, 32, 40], [222, 26, 40]]) p.rect(x, y, n, 1, tan);
  for (const s of [[[190, 40], [214, 34], [240, 26], [265, 20], [265, 26], [240, 33], [214, 40]], [[206, 47], [236, 39], [265, 34], [265, 38], [238, 44], [212, 49]]]) p.poly(s, dust);

  // The plain in long level strips, going from haze to brown, with the herd all over it.
  for (const [y, n, c] of [[43, 5, tan], [46, 3, field], [49, 4, olive], [52, 6, dim], [57, 40, deep]]) p.rect(0, y, 200, n, c);
  p.rect(186, 47, 78, 16, DUSK[2]).rect(196, 52, 68, 12, DUSK[1]).rect(186, 50, 40, 1, olive);
  for (const [x, y, n] of [[60, 47, 26], [92, 45, 40], [30, 48, 20], [118, 48, 30], [100, 51, 44], [30, 51, 30], [120, 54, 20], [96, 55, 24], [26, 56, 14], [116, 58, 16], [140, 50, 22]]) p.rect(x, y, n, 1, y < 50 ? sunlit : y < 53 ? field : olive);
  p.blob([[56, 47], [58, 46], [64, 46], [69, 48], [68, 50], [56, 50]], sage).blob([[91, 47], [95, 46], [98, 49], [91, 49]], sage);
  // The river, winding from the hills, with the herd wading over.
  p.blob([[33, 54], [44, 53], [56, 54], [64, 56], [78, 58], [80, 60], [66, 58], [52, 57], [40, 56]], water).blob([[84, 60], [100, 59], [114, 60], [118, 62], [112, 66], [96, 70], [78, 73], [54, 74], [46, 71], [56, 67], [72, 65], [84, 63]], water);
  p.blob([[46, 66], [60, 62], [74, 60], [84, 61], [80, 64], [66, 66], [52, 68]], DUSK[2]);
  for (const [x, y, n] of [[40, 54, 10], [54, 56, 10], [86, 62, 14], [80, 66, 16], [62, 69, 12], [98, 64, 12], [70, 72, 9]]) p.rect(x, y, n, 1, sky[2]);
  for (const [x, y] of [[26, 54], [36, 59], [44, 60], [52, 60], [62, 59], [70, 61], [88, 58], [96, 57], [104, 57], [112, 56], [124, 56], [84, 54], [92, 53], [106, 53], [118, 52], [128, 52], [40, 50], [50, 50], [76, 53], [90, 61], [104, 61], [54, 64], [62, 63], [30, 62]]) p.stamp(x, y, '.mm...\nmmmmmm\nm.m..m', { m: MANE[1] });
  p.line([[74, 58], [74, 49]], MANE[0]).line([[74, 53], [71, 50]], MANE[0]).line([[74, 52], [77, 49]], MANE[0]);

  // Ground: the slope in shade, a wide band of sun, and the rusty foreground with a path through it.
  p.blob([[-6, 76], [20, 76], [44, 75], [70, 74], [96, 72], [122, 69], [160, 66], [200, 60], [230, 57], [270, 56], [270, 130], [-6, 130]], olive);
  p.blob([[-6, 93], [28, 90], [58, 86], [84, 81], [112, 77], [150, 72], [196, 64], [236, 60], [270, 59], [270, 130], [-6, 130]], gold);
  p.blob([[-6, 101], [30, 98], [60, 101], [100, 99], [140, 100], [190, 97], [230, 98], [270, 92], [270, 130], [-6, 130]], rust).blob([[-6, 118], [30, 121], [70, 118], [120, 119], [180, 112], [230, 112], [270, 106], [270, 130], [-6, 130]], earth);
  p.curve([[56, 94], [66, 100], [74, 108], [80, 116], [90, 128]], tan, [2, 4, 6, 8, 10]);
  for (const [x, y, n] of [[40, 92, 20], [70, 87, 22], [100, 82, 20], [146, 78, 10], [198, 70, 18], [204, 76, 14], [60, 96, 10], [12, 95, 14], [176, 88, 14], [108, 94, 18], [214, 65, 8], [190, 81, 9]]) p.rect(x, y, n, 1, sunlit).rect(x + 3, y + 1, n >> 1, 1, sunlit);
  // Tufts of grass in loose rows.
  for (let i = 0; i < 150; i++) { const x = round(hash(i, 1, 0, 3) * w), y = 78 + round(hash(i, 2, 0, 3) ** 0.8 * 46), on = p.get(x, y); if ([gold, rust, earth, olive].includes(on)) p.stamp(x - 2, y - 2, i % 3 ? 'g.g\n.gg' : 'g.g.g\n.ggg.', { g: on === gold ? (i % 4 ? rust : sage) : on === rust ? (i % 2 ? sage : gold) : on === earth ? (i % 2 ? rust : MANE[2]) : dim }); }

  // Dark trees at the left, and the near herd in their shade.
  for (const [x, y, a, b] of [[2, 52, 8, 7], [9, 56, 6, 6], [4, 60, 9, 5], [19, 52, 5, 5], [20, 58, 5, 4]]) p.oval(x, y, a, b, leaf);
  for (const [x, y, a] of [[1, 47, 4], [8, 52, 3], [18, 49, 3], [2, 56, 4], [19, 55, 2]]) p.oval(x, y, a, 1, sage);
  p.rect(3, 62, 2, 14, MANE[0]).rect(10, 60, 1, 14, MANE[0]).rect(20, 60, 2, 14, MANE[0]);
  /** A buffalo seen from the side, some way off, looking left. */
  const grazer = (x, y, t, flip) => stamp(x, y, '......lllll........\n....llmmmmmmlll....\n..ddmmmmmmmmmmmmm..\n.ddddmmmmmmmmmmmmm.\nhddddmmmmmmmmmmmmmt\ndddddmmmmmmmmmmmm.t\nddddddmmmmmmmmmmm.t\n.dddd.mm.mmmm.mmm..\n..dd..m.m....m.m...\n......m.m....m.m...', { l: t[2], m: t[1], d: t[0], h: horn, t: t[0] }, { edge: null, flip });
  grazer(48, 66, FAR); grazer(66, 66, FAR); grazer(4, 68, [MANE[0], MANE[1], FAR[1]]); grazer(20, 67, FAR); grazer(94, 65, FAR); grazer(114, 61, FAR, true); grazer(82, 70, [MANE[0], FAR[1], DUSK[2]]);
  p.stamp(83, 58, 'b.b...b.b\n.b.b.b.b.\n..bb.bb..\n...bbb...\n..bbb....\n.bbbb....\n...bbb...', { b: MANE[2] });
  p.stamp(76, 81, 'b.......\nbbb....b\n.bbbbbb.\n.bbbbb..\n.b...b..', { b: DUSK[0] });

  // Riders far off in the dust.
  const rider = (x, y, coat, mane) => stamp(x, y, '.........kk.f..\n.........skkff.\n........sssk...\n..cc..ssssss...\n.cccc.ss.sss...\ncccccm...ssscc.\ncc.ccmcccoosccct\n...cccccccsscccct\n....ccccccscccc.t\n....cc.c...ccc..\n...cc..c....cc..\n..cc....c....cc.', { c: coat, m: mane, k: MANE[1], s: SKIN[1], o: gold, f: bone, t: mane }, { edge: null });
  rider(212, 48, HORSE[0], DUSK[0]); rider(233, 46, DUSK[2], MANE[2]); rider(249, 44, dust, MANE[1]);

  // Buffalo resting at the right edge, still in the dust.
  form([[230, 70], [234, 62], [242, 58], [256, 57], [268, 58], [270, 84], [240, 80], [232, 78]], DUSK, { fur: DUSK[0] });
  form([[222, 70], [225, 65], [231, 64], [236, 69], [236, 76], [231, 80], [225, 79], [222, 75]], [MANE[0], MANE[2], DUSK[0]]); curl([[229, 69], [230, 66], [228, 63]]); p.dot(225, 72, line);
  form([[236, 92], [240, 82], [250, 77], [260, 72], [270, 68], [270, 98], [246, 98]], [HIDE[0], DUSK[0], DUSK[2]], { fur: HIDE[0] });

  // Old skulls in the grass, some upright and some on their side, and the ribs of one that lay there longest.
  const skull = (x, y) => stamp(x, y, 'h.............h\nhh...wwwww...hh\n.hhhwwwwwwwhhh.\n...wwwwwwwww...\n...wddwwwddw...\n...wddwwwddW...\n....wwwwwwW....\n.....wwwwW.....\n.....wwwwW.....\n.....dwwdW.....\n......wwW......', { w: bone, W: HORSE[0], d: MANE[1], h: horn });
  const fallen = (x, y, flip) => stamp(x, y, '.h............h..\nhh...........hh..\nhh...wwwww...hh..\n.hhwwwwwwwwwhh...\n..hwwwwwwwwwh....\n..wddwwwwddwW....\n..wddwwwwddWW....\n.wwwwwwwwwwW.....\n.wwwwwwwwWW......\nwwwwwwwwW........\nwdwwdwWW.........\n.wwwwW...........', { w: bone, W: HORSE[0], d: MANE[1], h: horn }, { flip });
  skull(8, 98); fallen(43, 93, true); fallen(64, 85); skull(97, 80);
  const bones = p.layer(); bones.curve([[24, 109], [34, 106], [46, 107], [54, 110]], bone, 2); for (const [x, y, n] of [[27, 109, 7], [32, 108, 10], [37, 107, 11], [42, 108, 10], [47, 109, 7]]) bones.curve([[x, y], [x - 4, y + n * 0.4], [x - 3, y + n]], bone);
  p.put(p.layer().put(bones, 1, 1).each(() => MANE[2])).put(bones);
  for (const [a, b] of [[[6, 115], [15, 118]], [[86, 92], [94, 91]], [[180, 93], [187, 94]], [[60, 118], [68, 116]]]) p.put(p.layer().line([a, b], bone, 2).dots([a, [a[0], a[1] + 2], b, [b[0] + 1, b[1] + 2]], bone).outline(MANE[2]));

  // The buffalo standing at the left, facing us.
  p.blob([[30, 94], [40, 92], [60, 90], [66, 92], [50, 95]], earth);
  limb([[45, 80], [47, 86], [49, 92]], HIDE, 3); limb([[34, 84], [33, 93]], MANE, 4); limb([[41, 84], [42, 93]], MANE, 4);
  form([[37, 61], [33, 65], [31, 72], [31, 82], [34, 88], [41, 88], [46, 83], [47, 75], [44, 68], [40, 62]], HIDE, { fur: HIDE[0] });
  form([[34, 71], [38, 68], [43, 69], [46, 73], [45, 80], [42, 86], [40, 91], [37, 87], [34, 81], [33, 75]], MANE);
  curl([[34, 74], [31, 72], [31, 68]]); curl([[45, 74], [48, 72], [48, 68]]); p.dots([[37, 76], [42, 76]], horn).rect(38, 81, 4, 2, HIDE[0]).dots([[38, 82], [41, 82]], line);

  // The charge. The buffalo first: tail up, head down, all its weight behind the horns.
  p.blob([[116, 85], [140, 82], [170, 81], [200, 85], [190, 89], [150, 88], [122, 88]], earth);
  p.put(p.layer().curve([[131, 63], [130, 58], [133, 55], [137, 57]], MANE[1], 2).outline(line));
  limb([[137, 70], [141, 76], [143, 84]], [MANE[0], HIDE[0], HIDE[0]], 4); limb([[163, 78], [164, 84]], MANE, 4); limb([[169, 78], [172, 84]], MANE, 4);
  form([[131, 62], [136, 57], [144, 54], [153, 51], [161, 52], [168, 58], [172, 68], [168, 78], [156, 79], [146, 75], [138, 74], [131, 72], [130, 67]], HIDE, { fur: HIDE[0] });
  limb([[133, 68], [126, 73], [124, 79], [121, 85]], HIDE, [7, 5, 4, 3]); p.blob([[131, 64], [137, 64], [138, 71], [132, 71]], HIDE[1]);
  form([[154, 61], [162, 59], [168, 64], [169, 74], [167, 82], [162, 89], [157, 85], [153, 77], [151, 68]], MANE, { fur: MANE[0] });
  form([[162, 70], [168, 71], [173, 75], [177, 81], [177, 86], [172, 87], [166, 84], [161, 80], [160, 74]], [MANE[0], HIDE[0], MANE[2]]);
  curl([[158, 75], [156, 71], [159, 67]], horn, [3, 3, 1]); p.dots([[165, 75], [166, 75]], horn).dot(166, 76, line).rect(173, 81, 4, 4, MANE[2]).rect(175, 82, 1, 2, line).line([[169, 85], [174, 86]], line);

  // The white horse, rearing. Tail and far legs, then the body, the near legs and the head.
  p.put(p.layer().curve([[187, 65], [193, 67], [197, 73], [201, 82]], MANE[1], [3, 5, 5, 2]).curve([[189, 65], [194, 69], [198, 77]], MANE[2]).outline(line));
  limb([[181, 72], [184, 78], [180, 82], [179, 87]], [HORSE[0], HORSE[0], HORSE[0]], [6, 4, 3, 3]);
  limb([[166, 60], [156, 57], [152, 61], [153, 66]], [HORSE[0], HORSE[0], HORSE[0]], [5, 3, 3, 2]);
  form([[170, 49], [180, 48], [183, 55], [183, 60], [188, 64], [191, 70], [190, 77], [183, 78], [176, 74], [170, 71], [164, 65], [161, 58], [165, 53]], HORSE);
  limb([[187, 72], [193, 78], [194, 83], [197, 88]], HORSE, [8, 5, 3, 3]); p.oval(186, 71, 4, 5, HORSE[1]);
  limb([[167, 65], [159, 62], [153, 64], [148, 68]], HORSE, [7, 4, 3, 3]); p.oval(169, 64, 4, 3, HORSE[1]);
  for (const [x, y] of [[178, 88], [196, 89], [147, 68], [152, 67]]) p.rect(x, y, 3, 2, line);
  p.curve([[165, 57], [168, 58], [170, 62]], HORSE[0]).curve([[168, 69], [175, 72], [182, 76]], HORSE[0], 2);
  stamp(162, 37, '..............w.m...\n............wwwwmm...\n..........wwwwwwmmm..\n.......wwwwwwwwwmmm..\n.....wwwwwewwwwwmmmm.\n...wwwwwwwwwwwwwwmmm.\n.wwwwwwwwwwwwWwwwmmmm\nwwwwwwwwwwwwwWwwwwmmm\nwdwwwwwwwwwwWWwwwwmmm\nwwwwwWWwwwwWWwwwwwwmm\n.rr...wwWWWWwwwwwwwmm\n.wwwwww..WWwwwwwwwwmm\n..WWWW...Wwwwwwwwwwmm\n.........wwwwwwwwwwmm\n........wwwwwwwwwwwmm', { w: HORSE[1], W: HORSE[0], m: MANE[1], e: line, d: MANE[0], r: red });
  p.rect(171, 51, 8, 2, HORSE[1]).curve([[181, 47], [182, 53], [179, 60]], MANE[1], [4, 4, 1]).line([[166, 50], [174, 53], [180, 57]], SKIN[0]);

  // The rider: lance high behind him, black hair and feathers flying.
  const lance = p.layer().line([[192, 48], [214, 33]], SKIN[0], 2); for (const [x, y] of [[201, 43], [206, 40], [211, 36]]) lance.stamp(x, y, 'ww...\nwwww.\n.wwkk\n...kk', { w: bone, k: MANE[1] }); p.put(lance.outline(line));
  limb([[188, 53], [194, 50], [199, 43]], SKIN, [4, 3, 3]);
  form([[182, 50], [189, 50], [190, 55], [187, 62], [181, 62], [181, 56]], [SKIN[0], SKIN[1], SKIN[1]]);
  limb([[183, 63], [179, 65], [179, 71], [183, 77]], SKIN, [5, 5, 4, 3]); p.rect(180, 77, 4, 2, gold).rect(182, 59, 6, 2, gold).rect(182, 61, 3, 4, red);
  limb([[184, 53], [181, 58], [177, 57]], SKIN, [3, 3, 2]);
  p.put(p.layer().curve([[187, 45], [190, 50], [190, 56], [193, 62]], MANE[1], [4, 5, 4, 1]).curve([[188, 46], [191, 51]], MANE[2]).outline(line));
  stamp(180, 38, '.......f...f.\n..rrr..ff.ff.\n.rrrrr.fffk..\nrrrrrrkkffff.\n.sskkkkkkkffk\n.essskkkkk...\nsssssskkkk...\n.sSssskkk....\n..ssskkkk....', { r: red, k: MANE[1], s: SKIN[2], S: SKIN[0], e: line, f: bone });

  // In front: three dark buffalo lying in the grass.
  form([[98, 108], [104, 100], [114, 96], [126, 97], [136, 104], [134, 118], [112, 119], [100, 116]], [MANE[0], HIDE[0], HIDE[1]], { fur: MANE[1] });
  form([[84, 108], [89, 104], [96, 104], [102, 108], [102, 115], [97, 120], [90, 121], [85, 116]], MANE, { fur: MANE[0] }); curl([[96, 107], [97, 103], [93, 101]]); p.dots([[90, 110], [91, 110]], horn).rect(87, 116, 4, 2, HIDE[0]).dot(88, 117, line);
  form([[214, 84], [220, 78], [228, 79], [238, 86], [247, 93], [253, 101], [253, 110], [240, 113], [224, 112], [214, 108]], HIDE, { fur: HIDE[0] });
  form([[229, 98], [238, 97], [244, 104], [246, 112], [234, 114], [226, 110]], [MANE[0], HIDE[0], HIDE[1]]);
  form([[201, 92], [206, 84], [213, 82], [219, 86], [221, 96], [217, 104], [211, 112], [206, 106], [201, 101]], MANE, { fur: MANE[0] }); curl([[213, 93], [216, 88], [213, 83]], horn, [3, 2, 1]); p.dots([[206, 94], [207, 94]], horn).dots([[203, 101], [204, 101]], HIDE[2]);
  form([[139, 84], [134, 90], [130, 100], [125, 107], [125, 118], [134, 123], [160, 123], [171, 116], [174, 106], [170, 98], [161, 94], [152, 90], [145, 85]], HIDE, { fur: HIDE[0] });
  form([[137, 102], [146, 98], [155, 102], [159, 109], [156, 118], [151, 126], [142, 126], [137, 118], [134, 109]], MANE, { fur: MANE[0] });
  curl([[137, 108], [132, 105], [133, 98]], horn, [3, 3, 1]); curl([[157, 108], [162, 105], [161, 98]], horn, [3, 3, 1]); p.rect(140, 110, 3, 1, horn).rect(151, 110, 3, 1, horn).rect(141, 111, 2, 1, line).rect(151, 111, 2, 1, line).oval(147, 120, 4, 2, HIDE[0]).dots([[145, 120], [149, 120]], line);
  // Tall grass in front of them.
  for (const [x, y] of [[78, 124], [94, 124], [108, 121], [121, 123], [168, 123], [176, 116], [198, 112], [216, 115], [232, 117], [252, 114], [190, 105], [2, 124], [64, 124], [260, 118], [206, 122], [40, 124]]) p.stamp(x - 4, y - 7, '...s...g.\n.g.s..g..\n..gs..g.g\ng.gss.gg.\n.ggsg.gg.\n..gsgggg.\n..ggrggr.', { g: gold, s: sunlit, r: rust });
  return p;
};
