// After Rubens's The Fall of Phaeton.
import { Pic, bands, shades } from './kit.mjs';

// Three tones each: shade, body, light.
const line = '#1c1424', skin = ['#c4755a', '#eab088', '#fddac0'], white = ['#a9a3b4', '#e4dfda', '#fdf8e8'], cream = ['#c09a6c', '#ecd9ae', '#fdf3d2'], blond = ['#a2702c', '#dca448', '#fbd59a'], robe = ['#612d17', '#a2702c', '#dca448'], hair = ['#4b1507', '#7c3d20', '#a2702c'];
const red = ['#7d0c31', '#c03040', '#e8706a'], blue = ['#11497a', '#2b6293', '#5c97be'], dusk = ['#3e3650', '#6c6580', '#a9a3b4'], dark = ['#200f19', '#3e2d34', '#6f5a58'], olive = ['#3b3320', '#6b5f35', '#978a60'];
const slate = shades('#6f7c92'), grey = [slate[2], slate[4], slate[6]], sky = [slate[1], slate[2], slate[3], slate[4], slate[5], '#ab9a94', '#e3b472', '#fbd59a', '#fdf3d2'];
const { cos, hypot, max, min, PI, sin } = Math;

/** Heads look to the right; flip them for the left. h hair, H lit hair, s skin, S lit skin, r blush, e eye, C cap. */
const heads = {
  level: `
...HHHH...
.HHhhhhh..
.HhhhhSSs.
hhhhhsses.
hhhhhssess
.hhhrsssss
.hhhhsss..
..hh.sss..`,
  up: `
....hhSS..
..HhhsSes.
.HhhhsssSs
Hhhhsssss.
hhhhrssss.
.hhhhsss..
..hhsss...`,
  front: `
..CCCCC...
.CCCCCCc..
.CsssssCc.
.hsesesc..
.hsssssh..
.hrssrsh..
..hsssh...
...sss....`,
  falling: `
..sss....
.sssshh..
.srsshhh.
sssshhhhh
.essshhhh
.SsshhhhH
..hhhhhH.
..hHhhH..`,
};
const horseFace = `
.D.........D.
.LD.......DL.
.LLD.hhh.DLL.
.DLLhhHhhLLD.
..LLhHhhhLB..
..LLBhhhBBBD.
.LLLBBhBBBBD.
.LeeBBBBBeeD.
.LeeBLBBBeeD.
.LLBBLBBBBDD.
..LBBLBBBBD..
..LBBLBBBBD..
..LLBLBBBDD..
...LBLBBBD...
...LBLBBBD...
...LBLBBBD...
..LLBBBBBDD..
..LeBBBBeBD..
..LeeBBeeBD..
..LLBBBBBDD..
...LDDDDDD...
....DDDDD....`;

export default (w, h) => {
  // The sky: a burst of light at the top, slate storm round it.
  const p = new Pic(w, h, bands(sky.slice(1).reverse(), (x, y) => hypot((x - 146) / (x > 146 ? 84 : 150), (y + 4 + 3 * sin(x / 11)) / 104), { soft: 0.4 }));
  /** One piece of a figure: flat, light along its upper left, shade along its lower right, a dark line round it. */
  const piece = (t, draw, { folds = [], glints = [], deep = 2 } = {}) => {
    const l = p.layer(); draw(l, t[1]); const was = p.layer().put(l), only = (x, y) => was.has(x, y);
    l.each((c, x, y) => (c !== t[1] ? c : !was.has(x - 1, y - 1) ? t[2] : !was.has(x + deep, y + deep) ? t[0] : c));
    for (const f of folds) l.put(p.layer().curve(f, t[0]), 0, 0, { only });
    for (const f of glints) l.put(p.layer().curve(f, t[2]), 0, 0, { only });
    p.put(l.outline(line)); return was;
  };
  const cloth = (t, points, folds = [], glints = [], deep = 2) => piece(t, (l, c) => l.blob(points, c), { folds, glints, deep });
  const limb = (t, points, wide) => piece(t, (l, c) => l.curve(points, c, wide), { deep: 1 });
  /** Hair or a mane: locks that part only at their tips. */
  const locks = (t, list, wide) => { const l = p.layer(); for (const s of list) l.curve(s, t[1], wide); for (const s of list) l.curve(s.map(([x, y]) => [x, y + wide[0] / 3]), t[0]).curve(s.map(([x, y]) => [x + 1, y - 1]), t[2]); p.put(l.outline(line)); };
  const head = (x, y, kind, t, flip) => p.put(p.layer().stamp(x, y, heads[kind], { h: t[0], H: t[2], s: skin[1], S: skin[2], r: skin[0], e: line, C: red[1], c: red[0] }, { flip }).outline(line));
  const hoof = (points) => piece(dark, (l, c) => l.poly(points, c));
  /** Billowing cloud: round puffs, light along their tops. */
  const cloud = (puffs, t) => { const l = p.layer(); for (const [x, y, r] of puffs) l.oval(x, y, r * 1.3, r, t[0]); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(max(0, x - 1), y - 2) ? t[2] : !was.has(max(0, x - 2), y - 6) ? t[1] : c)); p.put(l); };
  /** A butterfly's wing: a dark edge, veins from its root, and round eyes. */
  const wing = (t, points, root, eyes) => { const was = piece(t, (l, c) => l.blob(points, c)); for (const q of points.filter((q, i) => i % 2)) p.line([root, q], t[0]); p.each((c, x, y) => (was.has(x, y) && !(was.has(x - 2, y) && was.has(x + 2, y) && was.has(x, y - 2)) ? hair[1] : c)); for (const [x, y] of eyes) p.oval(x, y, 1.6, 1.6, line).rect(x, y - 1, 2, 2, red[2]); };

  p.blob([[156, -4], [204, -4], [200, 12], [186, 24], [168, 20], [158, 8]], '#8db8d2');
  for (const [x, y, a] of [[168, 4, 9], [180, 8, 8], [162, 9, 5]]) p.oval(x, y, a, 1, slate[6]);
  // Dark weather on the right, and long flat cloud on the left.
  p.blob([[204, -6], [270, -6], [270, 130], [196, 130], [204, 96], [208, 60], [208, 30], [206, 14]], dark[2]);
  for (const s of [[[256, -2], [264, -2], [264, 12], [220, 74], [208, 74], [214, 58]], [[264, 22], [264, 48], [236, 90], [214, 90]], [[264, 60], [264, 70], [246, 98], [238, 98]]]) p.poly(s, dark[1]);
  for (const [x, y, a, b, c] of [[10, 5, 34, 4, 1], [46, 12, 22, 2, 1], [24, 60, 26, 3, 1], [70, 56, 14, 2, 2], [6, 72, 18, 3, 1], [74, 24, 14, 2, 3]]) p.oval(x, y, a, b, sky[c]);
  // The beam and two weaker rays: every colour of the sky a step or two lighter.
  const ray = p.layer().poly([[132, -2], [154, -2], [64, 126], [22, 126]], line), core = p.layer().poly([[139, -2], [148, -2], [54, 126], [38, 126]], line), thin = p.layer().poly([[40, 8], [48, 10], [-2, 46], [-2, 34]], line).poly([[96, -2], [104, -2], [8, 100], [-2, 100]], line);
  p.each((c, x, y) => { const k = sky.indexOf(c); return k < 0 ? c : sky[min(8, k + (core.has(x, y) ? 2 : ray.has(x, y) || thin.has(x, y) ? 1 : 0))]; });
  cloud([[104, 92, 9], [116, 86, 10], [128, 78, 10], [140, 74, 9], [152, 76, 9], [164, 84, 9], [112, 108, 14], [158, 104, 14], [176, 114, 12]], [slate[3], slate[4], slate[6]]);
  cloud([[74, 92, 7], [84, 89, 8], [95, 93, 7], [68, 102, 9], [82, 106, 12]], [slate[3], slate[4], slate[6]]);
  cloud([[226, 96, 6], [236, 94, 7], [247, 98, 8], [259, 92, 9], [252, 106, 9]], [dusk[0], dusk[1], white[1]]);
  cloud([[212, 102, 9], [186, 122, 11], [204, 112, 9], [222, 110, 8], [236, 112, 7], [250, 115, 7], [262, 111, 8], [226, 120, 14], [252, 124, 14]], [dark[0], dark[1], dark[2]]);
  cloud([[0, 108, 8], [8, 119, 10], [40, 124, 9], [54, 120, 8], [68, 121, 8], [80, 126, 7]], [slate[1], slate[2], slate[5]]);

  // The hour with dark wings, running before the light.
  piece(dusk, (l, c) => l.blob([[117, 46], [106, 45], [98, 41], [95, 32], [97, 23], [103, 17], [111, 20], [109, 28], [115, 36]], c).curve([[106, 42], [95, 40], [87, 34], [84, 26], [90, 21]], c, [9, 9, 7, 5, 2]), { folds: [[[100, 38], [92, 35], [87, 28]], [[97, 36], [99, 27], [104, 20]]] }); p.blob([[101, 39], [100, 31], [104, 23], [107, 24], [105, 32], [112, 42]], dusk[0]);
  cloth(dark, [[116, 40], [114, 28], [115, 17], [118, 8], [122, 16], [124, 27], [123, 40]], [], [[[118, 12], [118, 38]], [[121, 20], [121, 38]]]);
  cloth(dark, [[109, 44], [100, 37], [90, 34], [80, 32], [73, 34], [80, 38], [77, 41], [85, 43], [83, 47], [93, 48], [100, 51], [108, 50]], [], [[[78, 35], [90, 38], [104, 45]], [[82, 41], [94, 43], [104, 47]], [[88, 46], [100, 48]]]);
  limb(skin, [[119, 46], [126, 44], [130, 36]], [5, 4, 3, 3, 4]);
  limb(skin, [[103, 80], [102, 88], [97, 90]], [4, 3, 3]); limb(skin, [[122, 76], [122, 83], [127, 85]], [4, 3, 3]);
  cloth(robe, [[108, 43], [120, 42], [123, 50], [121, 56], [127, 64], [134, 74], [126, 78], [116, 80], [106, 84], [98, 83], [98, 75], [102, 65], [107, 56], [106, 50]], [[[107, 56], [114, 58], [121, 56]], [[109, 59], [104, 70], [102, 82]], [[112, 60], [110, 72], [109, 82]], [[116, 60], [118, 70], [119, 80]], [[119, 59], [125, 68], [128, 77]], [[112, 45], [111, 55]]]);
  limb(skin, [[109, 46], [98, 52], [87, 57]], [5, 4, 3, 3, 4]);
  p.line([[108, 57], [114, 59], [120, 57]], robe[2]);
  locks(hair, [[[111, 35], [104, 33], [98, 35]], [[111, 38], [105, 38], [100, 41]]], [5, 3, 1]); head(109, 34, 'level', hair);

  // The one with butterfly wings and the blue cloak.
  wing(cream, [[149, 44], [148, 30], [152, 19], [159, 12], [164, 15], [161, 20], [163, 26], [159, 31], [156, 40]], [150, 42], [[157, 19], [156, 27]]);
  wing(cream, [[143, 43], [138, 30], [131, 20], [124, 15], [121, 19], [125, 23], [123, 29], [128, 33], [133, 40]], [142, 41], [[128, 21], [129, 28]]);
  cloth(blue, [[147, 45], [139, 44], [129, 46], [122, 52], [127, 54], [122, 61], [132, 61], [140, 65], [149, 61]], [[[143, 48], [134, 50], [127, 54]], [[144, 53], [136, 56], [128, 60]]]);
  limb(skin, [[143, 47], [137, 40], [133, 27]], [5, 4, 3, 3, 4]); limb(skin, [[154, 64], [157, 70], [154, 74]], [5, 4, 3]);
  cloth(white, [[142, 44], [151, 44], [152, 51], [157, 56], [161, 65], [154, 69], [145, 67], [140, 61], [144, 52]], [[[147, 54], [146, 66]], [[151, 54], [155, 67]]]); p.line([[145, 52], [152, 51]], red[1]);
  limb(skin, [[151, 47], [157, 49], [162, 42]], [5, 4, 3, 4]);
  locks(hair, [[[146, 36], [139, 34], [134, 36]], [[146, 39], [140, 39], [136, 43]]], [5, 3, 1]); head(143, 35, 'up', hair);

  // The horse behind, cream and gold, throwing up its head.
  cloth(cream, [[181, 8], [190, 14], [194, 40], [192, 62], [182, 74], [170, 70], [164, 56], [167, 42], [173, 30], [172, 20]], [[[168, 58], [176, 64], [186, 62]]]);
  locks(blond, [[[186, 7], [194, 3], [203, 4]], [[187, 11], [195, 8], [205, 10]], [[188, 15], [196, 13], [204, 17]], [[189, 20], [195, 19], [202, 24]]], [6, 5, 1]);
  piece(cream, (l, c) => l.poly([[183, 9], [184, 2], [188, 8]], c).blob([[186, 9], [178, 7], [170, 11], [161, 17], [159, 22], [163, 25], [169, 24], [176, 26], [184, 24], [188, 17]], c));
  p.rect(174, 13, 2, 2, line).dot(162, 20, line).line([[161, 23], [165, 23]], cream[0]).line([[170, 12], [171, 24]], red[1]).curve([[179, 24], [177, 20], [179, 15]], cream[0]);

  // The white horse rearing up in front, its black mane blown out behind.
  locks([line, dark[0], dark[2]], [[[212, 10], [222, 2], [238, 4]], [[214, 13], [227, 8], [246, 11]], [[218, 17], [232, 14], [249, 19]], [[222, 22], [234, 21], [246, 28]], [[226, 28], [234, 29], [241, 37]]], [9, 8, 1]);
  limb(grey, [[194, 50], [177, 43], [170, 55]], [11, 7, 4]); hoof([[167, 54], [173, 55], [173, 60], [165, 59]]);
  const star = p.layer().blob([[211, 10], [221, 13], [229, 24], [234, 42], [232, 70], [226, 94], [206, 94], [199, 66], [189, 59], [183, 49], [183, 38], [188, 30], [198, 24]], white[1]).curve([[200, 42], [188, 34], [172, 27], [164, 41]], white[1], [14, 11, 7, 4]), all = p.layer().put(star);
  star.each((c, x, y) => (!all.has(x - 1, y - 1) ? white[2] : (!all.has(x + 2, y + 2) && x < 200) || (y < 34 && x < 178 && x + y > 203) ? grey[1] : x < 190 ? c : y > 78 ? dusk[0] : y > 66 + ((x + y) & 1) ? dusk[1] : hypot(x - 203, y - 48) > 21 ? white[0] : c));
  star.curve([[209, 34], [200, 44], [190, 47]], white[0], 2).curve([[214, 38], [208, 52], [212, 66]], white[0], 2);
  p.put(star.outline(line)); hoof([[161, 40], [167, 42], [166, 47], [158, 45]]);
  piece(white, (l, c) => l.poly([[207, 12], [208, 3], [213, 10]], c).poly([[212, 12], [217, 5], [218, 14]], c).blob([[208, 10], [202, 13], [196, 20], [190, 27], [186, 32], [187, 36], [191, 38], [196, 37], [200, 34], [206, 34], [212, 31], [215, 25], [215, 17], [213, 11]], c), { deep: 2, folds: [[[203, 33], [200, 28], [203, 22]]] });
  p.rect(202, 18, 4, 2, line).dot(203, 18, white[2]).line([[201, 16], [205, 16]], white[0]).rect(189, 32, 2, 2, line).line([[189, 36], [194, 34]], grey[1]);
  p.line([[194, 24], [200, 34]], red[1]).line([[206, 12], [212, 30]], red[1]).line([[197, 28], [209, 22]], red[1]);

  cloud([[204, 100, 8], [214, 95, 7], [226, 99, 7]], [dark[0], dark[1], dark[2]]);

  // The hour at the right in a dark cloak, who hangs on to its bridle.
  wing(dark, [[228, 54], [227, 40], [233, 28], [238, 23], [240, 34], [236, 48]], [230, 52], [[234, 34], [232, 43]]); wing(dark, [[234, 56], [242, 42], [252, 33], [261, 28], [259, 40], [250, 50], [240, 57]], [237, 54], [[252, 38], [246, 46]]);
  limb(skin, [[224, 74], [222, 88], [225, 94]], [6, 4, 3]); limb(skin, [[232, 80], [235, 93], [231, 99]], [6, 4, 3]);
  cloth(olive, [[220, 60], [232, 56], [244, 52], [254, 57], [252, 63], [263, 66], [260, 74], [252, 78], [254, 85], [242, 86], [232, 88], [222, 80], [218, 70]], [[[226, 62], [240, 60], [252, 63]], [[224, 67], [238, 70], [252, 78]], [[222, 72], [230, 78], [240, 85]]], [[[234, 58], [246, 55]], [[230, 66], [242, 67], [254, 70]]]);
  limb(skin, [[232, 50], [244, 53], [254, 49]], [5, 4, 3]);
  cloth(blond, [[218, 49], [226, 47], [233, 49], [231, 57], [232, 64], [220, 65], [219, 57]], [[[219, 58], [231, 58]], [[222, 51], [223, 57]], [[228, 50], [227, 57]]]);
  limb(skin, [[220, 52], [212, 52], [205, 46]], [5, 4, 3]);
  locks(hair, [[[226, 41], [232, 38], [236, 41]], [[226, 44], [232, 44], [235, 47]]], [5, 3, 1]); head(218, 40, 'level', hair, true);

  // The broken wheel, spinning away.
  const rim = Array.from({ length: 41 }, (_, i) => { const a = -0.25 + (i / 40) * 5.3; return [212 + 17 * cos(a) + 1.4 * sin(a), 112 - 2.5 * cos(a) + 9.5 * sin(a)]; }), spokes = [[200, 110], [207, 105], [225, 108], [219, 119], [204, 118]];
  for (const s of spokes) p.line([[212, 112], s], line, 4); for (const s of spokes) p.line([[212, 112], s], blond[1], 2);
  p.line(rim, line, 5.4).line(rim, red[1], 3).line(rim.map(([x, y]) => [x, y - 1]), red[2]).oval(212, 112, 3, 2, line).oval(212, 112, 2, 1, blond[2]);
  p.line([[230, 101], [237, 105]], line, 5.4).line([[230, 101], [237, 105]], red[1], 3).line([[236, 114], [241, 117]], line, 4).line([[236, 114], [241, 117]], blond[1], 2);

  // The chariot of the sun, tipping over, and its gilded pole.
  piece(blond, (l, c) => l.oval(193, 87, 16, 27, c, 0.25), { deep: 3 }); p.oval(194, 88, 12, 23, line, 0.25).oval(195, 89, 11, 22, dark[1], 0.25);
  for (let i = 0; i < 12; i++) { const a = (i * PI) / 6; p.line([[198 + 3 * cos(a), 80 + 5 * sin(a)], [198 + 7 * cos(a), 80 + 13 * sin(a)]], robe[1]); } p.oval(198, 80, 2, 4, blond[1]);
  const pole = p.layer(); pole.line([[178, 50], [176, 66], [160, 91]], blond[1], 6); pole.each((c, x, y) => (!pole.has(x - 2, y - 1) ? blond[2] : (x * 2 - y * 3 + 900) % 21 < 3 ? blond[0] : c)); p.put(pole.outline(line));
  p.curve([[180, 52], [192, 52], [204, 44]], line, 4).curve([[180, 52], [192, 52], [204, 44]], red[1], 2);

  // The lady who hides her face, huddled on a cloud.
  
  locks(hair, [[[78, 67], [71, 63], [64, 65]], [[78, 70], [71, 69], [65, 72]]], [6, 5, 1]);
  cloth(white, [[78, 68], [84, 63], [91, 67], [96, 76], [96, 86], [86, 88], [76, 87], [77, 79]], [[[86, 70], [90, 76], [90, 86]], [[82, 74], [84, 86]]]);
  limb(skin, [[84, 80], [74, 77], [78, 87], [73, 89]], [6, 5, 4, 3]); head(74, 65, 'level', hair, true); limb(skin, [[86, 69], [80, 61], [73, 64]], [5, 4, 3, 4]);

  // The horse that dives away under them.
  locks(blond, [[[145, 86], [136, 78], [138, 68], [131, 60], [124, 62]], [[147, 86], [141, 77], [143, 67], [137, 58], [131, 55]], [[149, 86], [146, 76], [148, 66], [144, 57], [138, 51]]], [5, 6, 6, 4, 1]);
  limb(cream, [[146, 100], [157, 100], [157, 92]], [12, 6, 4]); hoof([[154, 92], [153, 86], [159, 85], [160, 91]]);
  cloth(cream, [[147, 81], [138, 80], [127, 86], [117, 95], [108, 101], [97, 104], [92, 109], [100, 119], [108, 121], [126, 118], [140, 111], [150, 104], [156, 94], [153, 85]], [[[140, 90], [135, 98], [139, 109]], [[112, 104], [108, 112], [112, 120]]], [], 6);
  p.line([[124, 88], [131, 98], [130, 117]], line, 5).line([[124, 88], [131, 98], [130, 117]], red[1], 3);
  limb(cream, [[112, 112], [121, 113], [116, 124]], [9, 6, 4]);
  locks(blond, [[[112, 101], [106, 95], [98, 94]], [[106, 104], [98, 98], [90, 98]], [[100, 106], [93, 103], [84, 104]]], [6, 5, 1]);
  piece(cream, (l, c) => l.poly([[93, 108], [92, 101], [97, 106]], c).blob([[97, 106], [91, 108], [87, 115], [82, 121], [83, 126], [89, 127], [94, 122], [101, 119], [103, 112]], c));
  p.rect(92, 112, 2, 2, line).dot(85, 122, line).line([[86, 115], [93, 122]], red[1]);

  // Phaeton falls out head first, his red cloth streaming after him.
  limb(skin, [[174, 98], [184, 112], [193, 106]], [8, 6, 4]); limb(skin, [[174, 92], [184, 80], [190, 66]], [9, 6, 4]);
  piece(skin, (l, c) => l.blob([[151, 105], [157, 100], [164, 94], [171, 84], [181, 89], [182, 94], [172, 102], [166, 111], [162, 117], [155, 116]], c), { deep: 2, folds: [[[158, 108], [168, 97]], [[157, 103], [162, 105], [164, 110]]] });
  piece(red, (l, c) => l.blob([[168, 90], [175, 83], [184, 90], [181, 98], [174, 101], [170, 97]], c).curve([[177, 91], [188, 96], [197, 88], [209, 92]], c, [10, 8, 6, 1]), { folds: [[[171, 90], [179, 96]], [[176, 86], [188, 93], [198, 86]]] });
  limb(skin, [[160, 112], [164, 119], [160, 128]], [6, 5, 4]); limb(skin, [[154, 109], [143, 109], [140, 120]], [6, 5, 3, 4]);
  p.put(p.layer().stamp(145, 112, heads.falling, { h: hair[1], H: hair[2], s: skin[1], S: skin[2], r: skin[0], e: line }).outline(line));

  // The two on the falling horse at the left, one with great dark butterfly wings.
  wing(dark, [[34, 68], [27, 56], [28, 41], [36, 45], [44, 55], [42, 68]], [37, 66], [[33, 48], [37, 56]]); wing(dark, [[42, 68], [47, 53], [55, 44], [61, 47], [59, 58], [52, 68]], [46, 66], [[55, 50]]);
  locks(hair, [[[32, 60], [20, 53], [6, 55]], [[32, 63], [18, 59], [8, 63]], [[33, 57], [22, 48], [12, 47]]], [6, 6, 1]);
  limb(skin, [[34, 72], [18, 71], [6, 62]], [5, 4, 3]);
  cloth(red, [[30, 74], [20, 78], [12, 86], [4, 98], [16, 98], [28, 94], [38, 88], [38, 78]], [[[28, 80], [18, 88], [10, 96]]]);
  cloth(red, [[34, 68], [42, 67], [50, 74], [56, 84], [46, 92], [34, 90], [31, 78]], [[[38, 72], [44, 86]], [[43, 72], [50, 84]]]); limb(skin, [[40, 71], [31, 79], [24, 73]], [5, 4, 3]);
  head(29, 57, 'up', hair);
  limb(skin, [[56, 70], [63, 61], [55, 55]], [5, 4, 3]); cloth(white, [[48, 68], [56, 67], [63, 74], [70, 84], [66, 92], [54, 90], [47, 78]], [[[54, 70], [60, 86]], [[50, 72], [53, 86]]]); head(46, 58, 'front', hair);

  // Their horse, plunging down with its face to us.
  locks(blond, [[[58, 88], [61, 78], [70, 76]], [[60, 90], [66, 82], [74, 83]], [[61, 93], [68, 88], [76, 91]]], [7, 6, 1]);
  limb(cream, [[54, 104], [64, 106], [70, 98]], [9, 6, 4]); hoof([[68, 99], [69, 94], [73, 96], [72, 101]]); limb(cream, [[44, 108], [44, 119], [54, 121]], [9, 6, 4]); hoof([[54, 119], [58, 120], [58, 124], [54, 123]]);
  cloth(cream, [[34, 92], [46, 86], [58, 87], [65, 96], [60, 108], [48, 113], [36, 118], [28, 116], [20, 106], [22, 97]], [[[52, 94], [50, 102], [56, 110]]], [], 5);
  locks(blond, [[[36, 92], [28, 84], [16, 80]], [[32, 95], [22, 88], [10, 89]], [[28, 98], [18, 95], [6, 100]], [[24, 102], [14, 102], [6, 109]]], [7, 6, 1]);
  p.curve([[38, 93], [42, 104], [58, 106]], line, 5).curve([[38, 93], [42, 104], [58, 106]], red[1], 3);
  p.put(p.layer().stamp(18, 101, horseFace, { L: cream[2], B: cream[1], D: cream[0], e: line, h: blond[1], H: blond[2] }).outline(line));
  return p;
};
