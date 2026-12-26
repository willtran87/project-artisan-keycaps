// After Seurat's A Sunday on La Grande Jatte.
import { Pic, checks } from './kit.mjs';

// Cloth colours come as shade, colour, light.
const line = '#1d1830', C = ['#30213d', '#4c3a55', '#75607a'], K = [line, C[0], C[1]], V = ['#3d356c', '#5a5192', '#7f76b2'], G = [V[1], V[2], '#aaa3cc'], O = ['#96452f', '#d8713a', '#ee9c5f'], R = ['#7d2838', '#b0443a', '#cf6b55'], P = ['#b67c80', '#dba5ab', '#efcdc4'], bark = ['#8d5f5c', '#cf9f82', '#e8c4a2'];
const cream = '#f6eed8', sand = '#ecdcae', straw = '#ecca72', skin = '#e8b395', blush = P[0], blue = '#7fa3d2', pale = '#a3c4e4';
const dark = '#1f5848', wood = '#2f6e50', leaf = '#4f8a55', sun = '#a3b54a';
/** Seurat's dots: every fourth dot of a flat colour is a close one, in even rows. */
const dabs = (a, b) => (x, y) => ((x + 2 * (y & 1)) & 3 ? a : b);
const lawn = dabs('#d0cc68', '#bebc53'), shadow = dabs('#2f7350', '#43855a'), thick = dabs(dark, wood), lit = checks(leaf, sun);

export default (w, h) => {
  const p = new Pic(w, h, lawn);
  /** One flat shape with light along its left, shade along its right, folds in the shade colour and a dark line round it. */
  const form = (points, t, folds = [], { edge = line, straight = false } = {}) => { const l = p.layer(); l[straight ? 'poly' : 'blob'](points, t[1]); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 2, y - 1) ? t[2] : !was.has(x + 2, y + 1) ? t[0] : c)); for (const f of folds) l.curve(f, t[0]); if (edge) l.outline(edge); p.put(l); };
  const stamp = (x, y, art, key, edge = line) => { const l = p.layer().stamp(x, y, art, { s: skin, S: blush, e: line, w: cream, y: straw, k: K[1], K: K[2], c: C[1], C: C[2], v: V[1], V: V[2], o: O[1], h: O[0], r: R[1], R: R[0], p: P[1], b: blue, g: dark, l: leaf, ...key }); if (edge) l.outline(edge); p.put(l); };
  const far = (x, y, art, key) => stamp(x, y, art, { c: C[0], v: V[0], V: V[1], o: O[0], O: O[1], ...key }, null);

  // Sky, the far bank with its pale wall, and the river.
  p.rect(0, 0, w, 24, '#dfe6e2').rect(5, 2, 4, 10, leaf).rect(6, 1, 2, 2, leaf);
  p.blob([[-4, 12], [6, 9], [16, 10], [26, 8], [40, 10], [60, 12], [110, 10], [160, 12], [160, 22], [-4, 22]], '#6d9a97');
  for (const [x, y, n, m] of [[0, 13, 4, 5], [29, 13, 3, 5], [71, 13, 5, 5], [97, 13, 3, 5], [102, 14, 4, 4]]) p.rect(x, y, n, m, sand).rect(x, y, n, 1, O[2]);
  p.rect(0, 18, 160, 5, sand).rect(0, 22, 160, 1, bark[1]);
  p.poly([[0, 23], [160, 23], [150, 26], [110, 33], [84, 37], [60, 43], [40, 50], [31, 58], [27, 68], [20, 78], [0, 90]], (x, y) => ((x + (y % 3) * 4) % 9 < 5 && y & 1 ? pale : blue));
  // Green reflections, light on the water under the sails, and reeds.
  for (const [x, y, n] of [[8, 51, 18], [5, 53, 25], [10, 55, 20], [0, 42, 8], [2, 45, 9], [0, 48, 7], [36, 25, 22], [38, 27, 14]]) p.rect(x, y, n, 1, '#6d9a97');
  for (const [x, y, n] of [[10, 30, 10], [12, 32, 6], [0, 79, 9], [2, 82, 6], [33, 42, 6], [34, 44, 4], [62, 28, 6]]) p.rect(x, y, n, 1, cream);
  for (const x of [0, 2, 4, 6]) p.line([[x, 64 + (x & 2)], [x, 74]], wood);
  // The bank: a strip of white sand.
  p.curve([[-2, 88], [10, 82], [22, 74], [27, 66], [31, 57], [40, 50], [60, 43], [84, 37], [110, 33], [150, 26]], cream, [5, 4, 4, 2, 2, 2.4, 1.6]);
  p.blob([[42, 55], [50, 51], [62, 50], [58, 54], [50, 56], [44, 57]], cream);

  // Shade on the lawn: the long strips behind, and the wide one in front.
  for (const s of [[[152, 29], [186, 28], [186, 30], [152, 31]], [[122, 36], [186, 34], [186, 37], [124, 38]], [[130, 42], [188, 41], [188, 42], [130, 43]], [[122, 49], [150, 47], [190, 45], [190, 48], [152, 50]], [[160, 68], [176, 64], [178, 70], [168, 71]], [[200, 63], [231, 61], [231, 69], [200, 70]], [[196, 42], [231, 41], [231, 45], [212, 46], [200, 48]]]) p.poly(s, shadow);
  p.blob([[78, 102], [92, 96], [112, 94], [134, 92], [160, 90], [186, 86], [234, 85], [236, 120], [70, 120]], shadow);
  p.blob([[14, 118], [24, 110], [42, 108], [60, 118]], shadow);

  // The wood along the top: a frayed edge, dark inside, with sunlit clumps, and trunks in front of it.
  p.rect(150, 16, 48, 5, V[1]).rect(150, 21, 36, 1, sand);
  const edge = [[27, -4], [31, 6], [30, 14], [36, 20], [44, 24], [54, 23], [66, 18], [76, 12], [90, 11], [104, 12], [118, 9], [130, 12], [140, 18], [156, 17], [172, 15], [184, 17], [196, 14], [234, 14], [234, -4]];
  p.blob(edge.map(([x, y]) => [x - (x < 32 ? 2 : 0), y > 0 ? y + 2 : y]), (x, y) => ((x + y) & 1 ? wood : null)); p.blob(edge, thick);
  p.rect(196, 10, 40, 32, thick);
  for (const [x, y, a, b] of [[48, 8, 13, 4], [55, 12, 8, 3], [41, 12, 5, 2], [38, 16, 4, 2], [78, 4, 9, 3], [72, 7, 6, 2], [99, 4, 7, 2], [95, 7, 5, 2], [135, 13, 6, 3], [139, 9, 5, 3], [178, 4, 11, 3], [172, 8, 8, 3], [181, 8, 6, 2], [159, 6, 5, 2], [163, 9, 4, 2]]) p.oval(x, y + 1, a, b, leaf);
  for (const [x, y, a, b] of [[47, 7, 10, 2], [55, 11, 6, 1.4], [79, 3, 6, 1.4], [98, 4, 4, 1], [136, 12, 4, 1.6], [178, 3, 8, 1.6], [172, 7, 6, 1.6], [160, 6, 3, 1]]) p.oval(x, y, a, b, lit);
  for (const [x, a] of [[192, 4], [199, 4], [208, 3], [217, 4], [223, 4], [229, 3]]) p.rect(x, 0, a, 43, bark[1]).rect(x, 0, 1, 43, bark[2]).rect(x + a - 1, 0, 1, 43, bark[0]);
  for (const [x, y] of [[164, 14], [172, 14]]) p.line([[x, y], [x + 2, y + 15]], bark[1], 2);
  const trunk = (points, wide) => { const l = p.layer(); l.curve(points, bark[1], wide); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 1, y) ? bark[2] : !was.has(x + 2, y) ? bark[0] : c)); p.put(l.outline(C[0])); };
  p.line([[107, 17], [110, 37]], V[0], 3).line([[121, 16], [126, 36]], V[0], 3);
  trunk([[118, -2], [128, 9], [138, 18], [146, 26]], [2, 3, 4]); trunk([[146, -2], [147, 14], [147, 26], [148, 38], [150, 48]], [5, 6, 7, 8]);
  trunk([[57, 20], [56, 34], [55, 48], [52, 62], [47, 75]], [4, 4, 4, 4, 5]);
  p.rect(49, 17, 16, 5, thick);

  // On the river: sails, the steamer, the rowing eight, a tug, a boat with a pink sail.
  p.poly([[14, 13], [10, 27], [15, 27]], cream).poly([[15, 14], [17, 20], [19, 27], [15, 27]], G[2]).rect(10, 28, 9, 1, V[0]).poly([[66, 14], [64, 25], [67, 25]], cream);
  p.poly([[80, 19], [90, 21], [96, 22], [93, 24], [82, 24]], V[1]).rect(81, 23, 13, 1, O[1]).rect(86, 14, 1, 7, O[1]).rect(87, 12, 4, 1, cream).rect(89, 11, 5, 1, cream);
  p.rect(37, 34, 40, 1, O[0]); for (const x of [43, 50, 66]) far(x, 30, '..O.\n.ww.\nwww.\n.www');
  far(32, 35, '...O...\n..ww...\n..ww...\n.wwww..\nvvvvvvv\n.vvvvv.'); far(0, 26, 'pppp....\npppppp..\nVVVpppp.\nvvvvvvvvvvv\n.vvvvvvvvv.');

  // Far figures, flat and without a line.
  far(61, 27, '.vv.\n.SS.\n.vv.\nvvvv\nvvvv\nvvvv\nvvvv\nvvvv\n.vv.\n.vv.\n.vv.\n.vv.\n.vv.');
  far(43, 34, '...SSSS...\n.SSSSSSoo.\nSSSSSSSooo\nS...v....o\n....SS....\n....vv....\n...vvv....\n...vvv....\n....vv....\n....SSS...\n...SSSSS..\n...SSSSSS.\n...SSSSSS.\n...SSSSSS.\n...SSSSSS.\n....vv....\n....vv....\n....vv....');
  far(88, 22, '..rr..ww..\n..rr..ww..\n..ss..ss..\nrggg..gggr\nglgggggglg\nglgggggglg\nglgggggglg\ngggggggggg\n.ggg..ggg.\n.ggg..ggg.\n.rrr..rrr.\n.rrR..rrR.\n.rrR..rrR.\n.rrR..rrR.\n.rrR..rrR.\n.rrR..rrR.\n.ccc..ccc.');
  far(152, 20, '...cc...cc..\n...SS..wSS..\n..oooSSwww..\n..oooo.www..\n..ooo..www..\n..ooo..www..\n..oooo.www..\n.ooooo.ccc..\n.ooooo.ccc..\n.oooooocccc.\nooooooocccc.\noooooooc.cc.\nooooooocc.c.\nooooooocc.c.\nooooooocc.c.\nooooooocc.c.\noooooo.cc.c.');
  far(163, 32, '......ww...\n.OO..wwww..\nOOOOOsww...\n..OOOssw...\n.....OOO...\n....OOOOs..\n...sOOO.ss.\n..s.OOO...s\n.ww.OOOO...\n...OOOOOO..\n..OOOOOOO..\n.OOOOOOOO..\n....s..s...\n....s......\n....s......\n....c......');
  far(167, 18, '.www.\nwwwww\n..v..\n..v..\n..v..\n..v..'); far(175, 20, '.cc.\n.SS.\noooo\noooo\noooo\n.oo.\n.oo.\n.oo.\n.oo.\n.oo.\n.oo.');
  far(132, 28, '.....cc.\n.....oo.\n....ooo.\n.oo.ooo.\nooooooo.'); far(127, 37, '..cc..\n..cS..\n..cc..\n.cccc.\n.cccc.\n.cccc.\n.ccccc\n.ccccc\n.ccccc\ncccccc'); far(136, 37, '......cc.\n......Sc.\n......ccc\n.....cccc\n....ccccc\n...cccccc\n..cc.cccc\nccccccccc');
  p.oval(123, 45, 4, 3, cream).rect(120, 48, 6, 1, G[2]); far(139, 33, '....w\n...ww\nwwww.\nw..w.');

  // Shadows that the nearer people throw on the grass.
  for (const s of [[[60, 63], [78, 55], [80, 57], [62, 65]], [[78, 64], [100, 57], [101, 60], [78, 68]], [[77, 71], [86, 67], [88, 68], [78, 73]], [[84, 53], [102, 49], [104, 51], [86, 55]], [[26, 81], [42, 76], [46, 77], [26, 84]], [[107, 81], [132, 76], [146, 76], [146, 78], [128, 80], [108, 84]], [[84, 58], [90, 55], [92, 56], [85, 59]]]) p.poly(s, shadow);

  // The two girls on the grass, and the man with the horn.
  stamp(83, 40, '....ccc...........\n....cSS........cc.\n....SSS........cS.\n.....S........ccc.\n....vvv.......ccc.\n...vvvvv......cccc\n...vVvvv..cccccccc\n...vVvv..ccCCccccc\n..vvvvvvccCCcccccc\n..vVvvvvcccccccccc\n.vvvvvvvvccccccccc\nvvvvvvvvvv........', { v: V[0], V: V[1], c: C[1] });
  form([[78, 39], [84, 39], [84, 50], [86, 58], [83, 58], [81, 48], [81, 58], [78, 58]], [C[0], O[0], O[0]], [], { straight: true });
  form([[77, 30], [80, 28], [83, 30], [84, 35], [84, 41], [77, 41], [76, 35]], O); p.put(p.layer().line([[80, 33], [84, 32], [85, 29]], O[2], 2).outline(line)); p.line([[80, 33], [83, 32]], O[2], 2).rect(84, 27, 2, 2, skin);
  stamp(75, 21, '..vvvvv......\n.vvvvvvv.....\nvvvvvss.....y\nvvvvssss...yy\n.vvcsssyyyyyy\n...csss....yy\n....ss.......', { v: V[1] });

  // The nurse from behind, a cream bell with a red ribbon; and the old woman under her parasol.
  form([[55, 63], [63, 62], [67, 68], [69, 77], [60, 78], [51, 76], [52, 69]], [G[2], sand, cream]);
  p.put(p.layer().poly([[58, 60], [61, 60], [63, 78], [57, 78]], R[1]).oval(59, 58, 3, 3, R[1]).outline(line)); p.oval(59, 58, 1.4, 1.4, cream).line([[58, 63], [58, 77]], R[2]);
  form([[71, 55], [75, 55], [78, 61], [78, 72], [70, 73], [69, 64]], C, [[[74, 59], [75, 71]]]); stamp(68, 52, '.Skkkk.\nSSkkkk.\n.SSkkk.', {}); p.rect(68, 65, 2, 3, cream);
  p.put(p.layer().blob([[60, 53], [63, 49], [69, 46], [75, 48], [79, 53], [74, 52], [70, 53], [65, 52]], R[1]).curve([[62, 51], [65, 48], [69, 47]], R[2]).poly([[70, 46], [75, 48], [79, 54], [73, 52]], R[0]).outline(line));

  // At the water's edge: the lady fishing, and her friend with the orange bodice.
  p.line([[0, 62], [13, 57]], bark[0]);
  form([[25, 77], [33, 74], [42, 73], [42, 78], [34, 79], [26, 80]], C); form([[35, 60], [39, 60], [42, 65], [42, 74], [37, 75], [32, 74], [32, 66]], O, [[[34, 66], [34, 72]], [[40, 66], [40, 72]]]); p.rect(33, 74, 3, 1, skin).rect(38, 74, 3, 1, skin);
  stamp(32, 51, '..oooo...\n.oooocc..\n.ooocccc.\ncccccccc.\n.cccccccc\n..ssshcc.\n..ssshh..\n..sssS...\n...sS....', {});
  form([[15, 58], [20, 57], [24, 64], [26, 76], [26, 85], [14, 85], [14, 70]], O, [[[18, 62], [18, 84]], [[22, 63], [23, 84]]]);
  form([[15, 44], [18, 43], [20, 48], [20, 59], [15, 59], [14, 51]], R); p.dots([[13, 56], [12, 56], [11, 57], [12, 57]], skin).line([[14, 55], [16, 56], [18, 52]], R[2]).line([[14, 57], [17, 58]], R[0]);
  stamp(11, 35, '...yyyy..\n..yyyyyy.\n.pyyyyyyy\nppyyyyyhh\nyyyyyshhh\n..ssssshh\n..sssssh.\n...sssS..\n...wwS...', {});

  // The lady in the middle with the red parasol, and the little girl in white.
  form([[111, 49], [121, 49], [123, 60], [125, 77], [118, 79], [111, 79], [111, 64]], P, [[[115, 53], [115, 77]], [[119, 53], [121, 76]]]);
  form([[113, 30], [119, 30], [122, 34], [122, 43], [120, 43], [121, 50], [111, 50], [112, 43], [110, 43], [110, 34]], R, [[[113, 36], [113, 44]], [[119, 36], [118, 44]]]); p.rect(113, 33, 6, 2, O[1]);
  stamp(111, 16, '..VVVVV..\n..VVVVv..\n..VVVVv..\n..VVVVv..\n.VVVVVvv.\nvvvvvvvvv\n..ssssS..\n..essee..\n..ssssS..\n...ssS...\n...ssS...\n..bbbbb..\n.bbbbbbb.\nbbbbbbbbb', {});
  p.line([[116, 16], [120, 40]], line);
  p.put(p.layer().blob([[101, 19], [105, 14], [111, 11], [118, 10], [124, 12], [128, 15], [122, 14], [116, 16], [110, 16], [105, 17]], O[1]).poly([[117, 10], [124, 12], [128, 15], [121, 14], [117, 15]], R[1]).line([[104, 15], [111, 11], [117, 10]], O[2]).line([[111, 12], [110, 16]], O[0]).outline(line));
  stamp(99, 51, '....www....\n...wwwww...\n.bbbbbbbbb.\nBBBBBBBBBBB\n.BBssssBBB.\n...eseSB...\n...sssS....\n....sS.....\n..wwwwww...\n.swwwwwws..\n.swwwwWws..\n.swwwwWwsss\n.swwwwWw...\n..wwwwWw...\n..wwwwWw...\n..wwwwWw...\n..pppppp...\n..wwwwWw...\n.wwwwwwWw..\n.wwwwwwWw..\nwwwwwwwWWw.\n....s.s....\n....s.s....\n....w.w....\n....w.w....\n....r.r....', { W: G[2], b: pale, B: blue });

  // The two sitting in front of her: one under a dark blue parasol, one with a posy.
  form([[114, 95], [124, 89], [134, 86], [146, 87], [150, 92], [142, 96], [126, 97]], G);
  form([[135, 68], [139, 68], [142, 73], [143, 79], [141, 88], [134, 89], [135, 84], [132, 79], [133, 73]], [R[0], R[0], R[1]]);
  stamp(130, 56, '...rrrrr...\n..rrrrrrR..\n.RrrrrrrRR.\n.RrrrrrrRR.\nRRRrrrrRRRR\n.RRRRRRRRRR\n..scccccc..\n..sssccSc..\n..sssssSc..\n.ssssssS...\n..ssssS....\n....sS.....\n...wwww....', {});
  p.line([[132, 60], [131, 82]], line);
  p.put(p.layer().blob([[123, 57], [126, 53], [131, 50], [136, 48], [142, 50], [147, 54], [150, 59], [145, 56], [141, 58], [136, 56], [131, 58], [127, 55]], V[1]).blob([[125, 54], [131, 50], [136, 49], [134, 53], [128, 55]], V[2]).outline(line)); p.line([[136, 49], [136, 56]], V[0]).line([[136, 49], [143, 57]], V[0]);
  form([[144, 91], [152, 87], [162, 86], [167, 90], [162, 94], [150, 94]], [O[0], bark[1], bark[2]]);
  form([[155, 69], [160, 69], [163, 76], [164, 87], [153, 88], [154, 84], [150, 80], [152, 74]], C, [[[158, 74], [157, 80], [152, 80]]]);
  stamp(148, 58, '....hhhhh...\n..hhhhhhhh..\n.hhhhhhhhhh.\n.hhhhhhhhhh.\n.hhhhhhhhhh.\n..sshhsShhh.\n..eshssShhhh\n..sssssshhhh\n...sssss.hhh\n...sssS..hh.\n....ssS..h..\n.....www....', {});
  stamp(145, 71, '..ww.p.\n.wywwpp\n.lwwlpl\nlwllwwl\n.lllwl.\n..lll..\n..sss..\n..ssss.\n..l.sss', {});
  stamp(151, 91, '...wwwww....\n..wwwowwppp.\n.wwwoooppppp\nwwwwwowpprpp\n.wwwwwwprppp\n...wwwwppp..', {});

  // Seated at the far right.
  form([[205, 57], [210, 56], [212, 60], [211, 64], [203, 64]], V); form([[206, 49], [209, 49], [211, 53], [210, 59], [205, 59], [204, 53]], O, [[[208, 52], [208, 57]]]);
  form([[213, 49], [218, 48], [221, 54], [222, 64], [207, 64], [211, 57]], G); form([[223, 45], [226, 45], [228, 50], [229, 57], [234, 59], [234, 65], [218, 65], [222, 58], [221, 50]], V);
  stamp(211, 40, '..rrr..\n.rrrrr.\nrrrrrrr\nsrrrrrr\nssrrrrr\nssrrrr.\n.ssss..\n..ww...', {}); stamp(215, 36, '...bbyy....\n..bbbyyyy..\n..bbbyyyyyy\n.yyyyyyyyy.\nyyyyssccc..\n...sssscc..\n...ssssSc..\n....sssS...\n......ww...', {});
  p.put(p.layer().poly([[222, 84], [231, 79], [231, 84]], O[1]).outline(line)); far(88, 86, 'O.OO\nOOOO\nO..O');

  // The strolling couple. He is behind: grey-blue coat, a flower in it, a top hat, a cigar in his hand.
  stamp(171, 57, '..hhh.\nhhhhh.\n.hhhhh\nhh.hhh', {});
  form([[184, 30], [190, 29], [192, 44], [188, 62], [186, 95], [174, 96], [172, 86], [174, 66], [177, 54], [178, 42], [180, 35]], G, [[[182, 58], [180, 92]]]);
  stamp(170, 48, '.....hhhh\n....hhhhh\nkk.hhhhhh\nkkkhhhhhh\n.....hhh.', {}); stamp(181, 44, '.yy...\nyyyy..\nyyyyy.\nhyyyyy\n.hyyyy\n..hyyy\n...hyy', {}, null);
  stamp(184, 34, '.rrr.\nrrrrr\n.rrr.\nggg..\n..gg.', { r: R[2] }, null);
  stamp(178, 18, '..SSSSSSS\n..SSeSSSS\n.SSSSSSSS\nSSSSSSSSS\n..SSSSSSS\n.hhhhSSSS\n..hSSSSSS\n..SSSSSSS\n...SSSSSS\n....wwwww\n....wwwww', {});
  stamp(178, 7, '...Kkkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n...KKkkkkkkkkk\n..kkkkkkkkkkkk\nKKKkkkkkkkkkk.', {});
  // She: the great bustle, a tight black jacket, hat with a flower, dark parasol behind her.
  p.line([[197, 31], [208, 17]], line, 2);
  p.put(p.layer().blob([[190, 5], [200, 4], [209, 7], [216, 14], [220, 24], [219, 32], [217, 35], [216, 28], [211, 22], [205, 17], [202, 11], [197, 8]], K[1]).curve([[196, 6], [206, 9], [213, 16], [217, 26]], C[1]).curve([[194, 5], [203, 6], [212, 12], [217, 20]], C[2]).curve([[202, 11], [208, 16], [214, 23]], C[1]).outline(line));
  form([[188, 58], [200, 59], [210, 61], [218, 70], [222, 84], [225, 102], [226, 120], [186, 120], [187, 90], [186, 70]], V, [[[204, 63], [212, 73], [217, 92], [218, 114]], [[200, 65], [207, 82], [209, 114]], [[196, 88], [199, 114]]]);
  for (const f of [[[207, 63], [215, 73], [219, 90], [221, 113]], [[201, 65], [208, 82], [210, 114]], [[197, 88], [200, 114]]]) p.curve(f, V[2]);
  form([[192, 31], [198, 30], [202, 38], [203, 47], [201, 60], [187, 61], [187, 52], [184, 44], [187, 38]], K, [[[193, 41], [192, 50], [193, 60]]]);
  p.line([[202, 41], [223, 33]], line, 3).line([[202, 41], [223, 33]], bark[0]);
  p.put(p.layer().line([[197, 43], [198, 62]], K[2], 5).line([[196, 64], [193, 82]], bark[1], 4).line([[193, 83], [192, 88]], bark[2], 4).outline(line)); p.line([[196, 43], [196, 61]], C[2]).line([[198, 65], [195, 82]], bark[0]);
  stamp(184, 11, '.....KKKKKKKk....\n..rrrrkkkkkkkk...\n.rrPPrrkkkkkkk...\n.rPPrrrkkkkkkk...\n.rrrrrrkkkkkkk...\n.rrrrrRkkkkkkk...\n..rrrRkkkkkkkk...\n...kkkkkkkkkkkk..\nKKKKKKKkkkkkkkkkk\n..cccccccccccck..\n..scccccccccccck.\n..ssscccccssccck.\n.sessscccsSsccc..\n.sssssssssSsccc..\nssssssssssssSc...\n.sssssssssssS....\n.rrsssssssSS.....\n..ssssssSSS......\n...ssssSSSw......\n....wwwwww.......', { c: V[0], P: P[1] });

  // Down in front: the man with the top hat and cane, the man in a cap, the lady in mauve, and a black dog.
  p.line([[29, 107], [36, 83], [36, 81], [38, 81], [38, 83]], C[0]);
  form([[20, 111], [30, 107], [38, 98], [46, 97], [54, 110], [56, 120], [48, 118], [40, 105], [32, 113], [22, 114]], C);
  form([[47, 87], [52, 86], [57, 91], [59, 100], [58, 114], [48, 112], [44, 101], [35, 99], [35, 95], [41, 94]], C, [[[48, 92], [45, 98], [38, 98]]]);
  stamp(31, 94, '.sss\nssss\nssss\n.SS.', {});
  stamp(42, 73, '.KKkkkkkk..\n.KKkkkkkk..\n.KKkkkkkk..\n.KKkkkkkk..\n.KKkkkkkk..\n.KKkkkkkk..\nKKkkkkkkkkk\n..sssccSc..\n..sescSSc..\n.sssssSS...\n.ccsssSc...\n..ssssS....\n..ssSSS....\n....wwww...', {});
  form([[74, 90], [78, 91], [82, 97], [82, 107], [88, 112], [88, 120], [70, 120], [72, 107], [69, 99]], C, [[[77, 96], [76, 108]]]);
  stamp(63, 76, '......CCCCCC....\n....CCCCpppPp...\n...CCCpppppppp..\n...CCpppppppCC..\n..CpppppppCCCC..\n.CppppppCCCCC...\nCCppCCCCCCCcc...\n.CCCCCccccccc...\n....ssccScccc...\n....sessSccc....\n...ssssssS......\n....ssssSS......\n.....ssSSw......\n......wwww......', { P: P[2] });
  form([[52, 116], [57, 111], [64, 111], [69, 105], [71, 120], [50, 120]], [V[2], blue, pale]);
  stamp(47, 98, '......VVVvvvv...\n....VVVvvvvvvv..\n...VVvvvvvvvvvv.\n..VVvvvvvvvvvvv.\n.VVvvvvvvvvvvvv.\nBBBBBBBBBvvvvvv.\n....sssshhhhhB..\n....ssshhsShh...\n....sesssssShh.\n...sssssssSh....\n....hhsssSS.....\n....sssssSS.....\n.....ssssSS.....\n......ssSS......\n......sSSS......\n......sSSS......', { B: V[0] });
  form([[88, 120], [90, 109], [96, 104], [102, 102], [108, 102], [112, 107], [111, 120], [106, 120], [105, 112], [99, 110], [96, 120]], K); p.curve([[108, 105], [111, 101], [117, 100], [123, 103], [127, 102]], line, [4, 2.4, 2, 1.6]);
  return p;
};
