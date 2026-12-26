// After Frederik de Wit's Planisphaerium Coeleste, a map of the sky.
import { Pic, shades } from './kit.mjs';

const paper = shades('#f1e4c3'), navy = shades('#2d5078'), gold = shades('#ecc04a'), red = shades('#d63c30'), green = shades('#569b4e'), tan = shades('#cf9a5e'), grey = shades('#93938c'), teal = shades('#2f8583'), rose = shades('#dd8f9c');
const line = navy[0], white = '#fdf8ec';
const { cos, sin, PI } = Math;

const tint = { r: red[4], R: red[5], d: red[2], g: green[4], G: green[5], e: green[2], y: gold[4], Y: gold[5], o: gold[2], t: tan[4], T: tan[5], b: tan[2], w: white, s: grey[4], S: grey[5], z: grey[2], k: line, a: teal[4], p: rose[4], q: rose[2], f: '#f2cba0' };
/** Several little pictures typed side by side, with a space between them. */
const cut = (art) => { const rows = art.trim().split('\n').map((r) => r.trim().split(' ')); return rows[0].map((_, i) => rows.map((r) => r[i]).join('\n')); };
// 1, 2 and 3 are the light, the middle and the dark of a person's cloak.
const [PERSON, CRAB, EAGLE, HARE, CROW] = cut(`
  ...bbb...... ..RR.......RR.. RR.........RR .tt........... ...ss.........
  ..bfff....f. .Rr.r.....r.rR. rRRr.fff.rRRr tT.tt......... .zskss........
  ..bfkf...ff. .rr.rr...rr.rr. rrRRrfkfrRRrr .tTtt..TTTT... zz.ssss.......
  ...fff..ff.. .rrrrr...rrrrr. .rrrrryrrrrr. .TkTttTttttt.. ...sssssss....
  ..1122fff... ..rrr.RRR.rrr.. ..rrrrrrrrr.. ttttttttttttbw ...zssSSSSss..
  .112222..... ...rrRrrrrrr... ...drrrrrd... .bttttttttttb. ....zsssssssss
  ff12222..... .rr.Rkrrrkrd.rr ....drrrd.... ....tttttbtttb .....zzzzsszzs
  f.12223..... r..rRrrrrrdr..r ....ddrdd.... ..ttb....b..tt .....y..y...zz
  f.112223.... ..r.Rrdrdrd.r.. ...dd.r.dd... .tb.........bt ....yy.yy.....
  ..122223.... .r.rrrrrrrdr.r. ............. .............. ..............
  .1122223.... .r..rrrrrrd..r. ............. .............. ..............
  .12222233... ...r.ddddd.r... ............. .............. ..............
  .122222233.. ..r.........r.. ............. .............. ..............
  ..ff..ff.... ............... ............. .............. ..............
  ..ff...ff... ............... ............. .............. ..............`);
const [FISH, LYRE, CUP, SCALES, SUN] = cut(`
  ....ggGg...... yy...yy yYyyyyyyo ......y...... ....y....
  ..GGGGggg...gg yYyyyyy .yyyyyoo. .yyyyyYyyyyy. .y..y..y.
  .GGgggGggg.gge .y.w.y. ywYyyyooy .y....y....y. ..yYYYo..
  Gkggegggegggg. .y.w.y. yyYyyyo.y y.y...y...y.y ..YYYYo..
  ggggggegggggg. yy.w.yo .yYyyyoy. y.y...y...y.y yyYkYkoyy
  .eegggggge.gge yy.w.yo ..yyyoo.. yyyo..y..yyyo ..YYYYo..
  ...eeeeee...gg yyyyyoo ....o.... .oo...o...oo. ..oYooo..
  .............. .yyyoo. ..yyyoo.. ............. .y..y..y.
  .............. ....... ......... ............. ....y....`);

export default (w, h) => {
  const p = new Pic(w, h, navy[2]);
  const on = (draw, ramp, dx = 0, dy = 0) => { const l = p.layer(); draw(l, ramp); if (ramp) l.rim(() => ramp[5], () => ramp[2]); l.outline(line); p.put(l, dx, dy); };
  const set = (x, y, art, how = {}, key = tint) => { const l = p.layer(); l.stamp(x, y, art, key, how); l.outline(line); p.put(l); };
  const person = (x, y, c, how) => set(x, y, PERSON, how, { ...tint, 1: c[5], 2: c[4], 3: c[2] });

  // Night clouds in the corners between the maps.
  for (const [x, y] of [[2, 26], [9, 36], [-1, 46], [1, 72], [7, 84], [-1, 92], [36, 3], [84, 3], [40, 112], [82, 110], [111, 28], [120, 34], [115, 80], [108, 88], [122, 90], [145, 3], [196, 3], [150, 112], [194, 111], [229, 26], [222, 36], [231, 46], [229, 72], [223, 84], [231, 92]]) on((l) => l.oval(x, y, 7, 4, navy[4]).oval(x - 5, y + 2, 5, 3, navy[4]).oval(x + 5, y + 2, 5, 3, navy[4]).rim(() => navy[5]));
  // The six small charts at the edge, each with a ribbon round it and a sun or a moon in it.
  for (const [x, y, r] of [[16, -7, 20], [115, 1, 20], [215, -7, 20], [16, 121, 20], [115, 113, 20], [215, 121, 20]]) {
    p.oval(x, y, r + 3, r + 3, line); p.oval(x, y, r + 2, r + 2, rose[4]); p.oval(x, y, r, r, line); p.oval(x, y, r - 1, r - 1, paper[5]);
    for (let i = 0; i < 24; i++) { const t = (i * PI) / 12; p.dot(x + (r + 1.4) * cos(t), y + (r + 1.4) * sin(t), rose[2]); }
    for (const k of [16, 12, 8]) p.ring(x, y, k, k, k === 12 ? rose[4] : paper[2]);
    set(x - 4, y < 0 ? 0 : y > 114 ? 105 : y < 9 ? 1 : 104, SUN);
  }

  // The two maps: a gold rim, a scale inside it, and thin rings and lines.
  const maps = [[59, 57], [172, 57]];
  for (const [x, y] of maps) { p.oval(x, y, 57.4, 57.4, line); p.oval(x, y, 56.4, 56.4, gold[4]); p.ring(x, y, 56, 56, gold[5]); p.oval(x, y, 53.6, 53.6, line); p.oval(x, y, 52.6, 52.6, paper[4]); }
  for (const [x, y] of maps) {
    for (let i = 0; i < 120; i++) { const t = (i * PI) / 60; if (i % 2) p.dot(x + 51 * cos(t), y + 51 * sin(t), paper[2]); }
    for (let i = 0; i < 6; i++) { const t = (i * PI) / 6 + PI / 12; p.line([[x + 49 * cos(t), y + 49 * sin(t)], [x - 49 * cos(t), y - 49 * sin(t)]], paper[3]); }
    p.ring(x, y, 49, 49, paper[3]); p.ring(x, y, 34, 34, paper[3]); p.ring(x, y, 17, 17, paper[3]); p.ring(x + 9, y, 40, 40, paper[2]);
  }

  // LEFT. Two fishes on one red ribbon.
  p.curve([[48, 16], [49, 12], [44, 11], [47, 8], [51, 11], [55, 8]], red[4], 1.8);
  set(55, 6, FISH, { flip: true }); set(34, 13, FISH);
  // The winged horse.
  on((l, c) => { l.blob([[60, 21], [66, 19], [74, 20], [77, 24], [74, 28], [66, 28], [60, 26]], c[4]); l.line([[62, 23], [58, 17], [56, 15]], c[4], [6, 5, 4]).line([[57, 15], [52, 18]], c[4], [4, 2.6]); for (const s of [[[62, 26], [58, 29], [54, 28]], [[65, 27], [62, 32], [58, 34]], [[73, 27], [73, 32], [77, 34]], [[75, 25], [79, 29], [82, 29]]]) l.line(s, c[4], [3.4, 2, 1.6]); l.curve([[76, 22], [81, 21], [83, 25]], c[4], [2, 3, 1]); }, rose);
  on((l) => { for (const [x, y, c] of [[84, 13, red[4]], [81, 9, gold[4]], [76, 7, teal[4]], [71, 7, red[4]]]) l.line([[66, 22], [x, y]], c, [2, 3.4, 1.4]); });
  p.dot(55, 16, line);
  // A goat with a fish's tail.
  on((l, c) => l.curve([[92, 27], [98, 28], [102, 32], [98, 36]], c[4], [6, 6, 4, 1.6]).line([[98, 36], [94, 35]], c[4], [1.6, 3]).line([[98, 36], [97, 40]], c[4], [1.6, 3]), green);
  on((l, c) => { l.blob([[86, 26], [89, 22], [94, 23], [96, 27], [93, 30], [87, 30]], c[4]); l.line([[89, 25], [88, 20]], c[4], [5, 4]).line([[88, 20], [84, 22]], c[4], [4, 2]).line([[85, 23], [85, 25]], c[2]); l.line([[88, 28], [86, 34]], c[4], 2).line([[93, 28], [92, 34]], c[4], 2); }, tan);
  p.curve([[89, 18], [91, 15], [94, 17]], line, 1.8).dot(87, 20, line);
  // A gold triangle, the charioteer, a lady, a king and the twins.
  on((l) => l.poly([[30, 27], [35, 20], [38, 28]], gold[4]).poly([[33, 26], [35, 23], [36, 26]], paper[4]));
  person(40, 23, red); person(21, 27, green, { flip: true }); person(43, 41, teal); person(10, 60, gold);
  // The bull.
  on((l, c) => { l.blob([[17, 46], [23, 43], [32, 44], [36, 48], [34, 53], [25, 54], [18, 52]], c[4]); l.oval(14, 48, 4, 4, c[4]).line([[13, 50], [11, 52]], c[4], 4); for (const [a, b, d] of [[19, 52, 17], [23, 53, 23], [31, 53, 30], [34, 50, 36]]) l.line([[a, b], [d, 59]], c[4], [3.4, 2]); l.curve([[36, 47], [39, 50], [38, 55]], c[4], 1.6); }, red);
  on((l) => l.curve([[12, 45], [8, 44], [8, 40]], white, [2, 1]).curve([[16, 44], [19, 42], [18, 38]], white, [2, 1])); p.dot(13, 47, line);
  // The dragon round the pole.
  on((l, c) => { l.curve([[62, 38], [57, 42], [60, 47], [68, 46], [73, 50], [71, 56], [63, 55], [59, 59], [64, 64]], c[4], [1, 2.4, 3.4, 3.4, 3.4, 3.4, 4]); l.oval(65, 64, 2.6, 2, c[4]); }, green); p.dot(65, 64, gold[5]);
  // The swan and the eagle.
  on((l) => { l.line([[84, 46], [92, 51], [98, 56]], white, [7, 4, 2]).line([[86, 47], [78, 45]], white, [5, 2]); l.line([[86, 47], [83, 38], [76, 36]], white, [5, 4, 1]).line([[87, 47], [94, 41], [99, 41]], white, [5, 4, 1]); l.each((c, x, y) => (l.has(x, y + 1) && l.has(x + 1, y) ? c : grey[5])); l.line([[98, 56], [101, 58]], red[4], 1.6); });
  set(97, 44, EAGLE);
  set(77, 58, LYRE);
  // The great bear, up on its hind legs, with the long tail that it only has in the sky.
  on((l, c) => l.curve([[51, 76], [57, 74], [62, 77]], c[3], [3, 3, 2]).line([[49, 79], [51, 86], [47, 87]], c[3], [6, 4, 3]).line([[43, 71], [35, 71], [30, 69]], c[3], [4, 3.6, 3]), grey);
  on((l, c) => l.blob([[39, 67], [44, 64], [49, 67], [53, 74], [52, 81], [46, 83], [41, 80], [39, 74]], c[4]).line([[44, 80], [42, 86], [38, 87]], c[4], [7, 4.4, 3]).line([[43, 75], [35, 77], [30, 76]], c[4], [5, 4, 3.4]).line([[46, 69], [49, 74]], c[5]).line([[45, 68], [47, 71]], c[5]), grey);
  on((l, c) => l.oval(35, 60, 1.7, 1.7, c[4]).oval(41, 60, 1.7, 1.7, c[4]).oval(38, 64, 4.6, 4.2, c[4]).oval(33, 66, 2.6, 1.8, c[5]), grey);
  p.dots([[36, 63], [30, 65], [31, 65], [32, 67], [33, 67], [28, 69], [28, 71], [28, 76], [28, 78]], line).dots([[35, 60], [41, 60]], rose[4]);
  set(16, 75, CRAB);
  // The herdsman, the serpent and the scales.
  person(67, 69, rose);
  on((l, c) => { l.curve([[82, 72], [86, 78], [93, 80], [97, 74], [95, 67], [100, 62], [106, 65], [105, 72]], c[4], [1.6, 3, 3.4, 3.4, 3.4, 3.4, 3]); l.oval(105, 73, 2.4, 2, c[4]); }, green); p.dot(105, 73, gold[5]).line([[106, 76], [107, 78]], red[4]);
  set(88, 84, SCALES);
  // The lion.
  on((l, c) => { l.blob([[38, 91], [48, 90], [57, 90], [61, 93], [59, 99], [50, 100], [41, 100]], c[4]); for (const [a, b] of [[44, 43], [49, 49], [55, 54], [59, 60]]) l.line([[a, 97], [b, 103]], c[4], [4.4, 3]); l.curve([[60, 93], [65, 92], [66, 88]], c[4], 1.8).oval(66, 87, 1.6, 1.6, c[2]); }, tan);
  on((l, c) => { l.oval(36, 95, 6.6, 6.6, c[2]); }, gold); p.oval(35, 95, 3.6, 3.8, gold[5]).dots([[33, 94], [37, 94], [34, 97], [35, 97], [36, 97], [35, 98]], line);
  // The maiden, lying down in a red dress, with striped wings.
  on((l) => { for (const [x, y, c] of [[84, 88, teal[4]], [82, 85, gold[4]], [78, 84, red[4]]]) l.line([[73, 96], [x, y]], c, [2, 3, 1.4]); });
  on((l, c) => l.poly([[74, 94], [90, 91], [92, 96], [87, 101], [74, 100]], c[4]).line([[78, 97], [89, 95]], c[2]).line([[78, 99], [86, 99]], c[2]), red);
  on((l) => l.oval(69, 97, 2.4, 2.4, tint.f).rect(71, 95, 4, 5, teal[4]).line([[67, 95], [70, 94]], tan[2], 1.8)); p.dot(68, 97, line);

  // RIGHT. The southern fish, drinking the water that runs down from above.
  p.curve([[147, 14], [151, 18], [147, 22], [149, 27]], teal[5], 3).curve([[147, 14], [151, 18], [147, 22], [149, 27]], white);
  set(133, 24, FISH, { flip: true });
  // The sea monster: a green tail, red fins and a beast's front half.
  on((l, c) => { l.curve([[190, 20], [178, 23], [168, 24], [163, 19], [166, 14], [170, 17]], c[4], [16, 15, 11, 8, 6, 4]); l.line([[167, 15], [167, 9]], c[4], 3); for (const x of [172, 177, 182]) l.curve([[x, 17], [x + 2, 22], [x, 28]], c[2]); }, green, -6, 4);
  on((l, c) => l.line([[167, 10], [162, 5]], c[4], [2, 3.4]).line([[167, 10], [172, 5]], c[4], [2, 3.4]).line([[173, 15], [180, 12]], c[4], [2, 3]).line([[180, 15], [187, 12]], c[4], [2, 3]), red, -6, 4);
  on((l, c) => { l.blob([[183, 15], [190, 13], [198, 11], [201, 16], [196, 21], [193, 28], [186, 29], [182, 23]], c[4]); l.line([[198, 14], [206, 15]], c[4], [6, 3]).line([[198, 18], [204, 20]], c[4], [4, 2]); l.line([[186, 27], [181, 35], [178, 36]], c[4], [5, 3]).line([[191, 27], [191, 35], [188, 36]], c[4], [5, 3]).line([[196, 12], [194, 7]], c[4], [4, 1]); }, tan, -6, 4);
  p.dots([[193, 18], [200, 18]], line).line([[196, 21], [201, 21]], red[4]);
  // The river.
  p.curve([[192, 28], [196, 36], [206, 40], [204, 48], [196, 47], [190, 43], [184, 46], [177, 47], [171, 45], [167, 48], [169, 53], [163, 56]], line, 4.6).curve([[192, 28], [196, 36], [206, 40], [204, 48], [196, 47], [190, 43], [184, 46], [177, 47], [171, 45], [167, 48], [169, 53], [163, 56]], teal[5], 2.8);
  // The hare, the hunter and his dog.
  set(200, 27, HARE); person(209, 38, rose); person(203, 53, gold, { flip: true });
  // The crane, and the firebird.
  on((l, c) => { l.blob([[126, 42], [132, 40], [138, 43], [142, 49], [134, 48], [128, 47]], c[4]); l.curve([[128, 44], [125, 40], [128, 36], [126, 33]], c[4], [4, 2, 2, 2.6]); }, grey);
  p.line([[132, 43], [139, 46]], grey[2]).line([[126, 33], [122, 35]], red[4], 1.6).dot(126, 33, line).line([[132, 48], [131, 56], [128, 56]], line).line([[135, 48], [136, 56], [133, 56]], line);
  on((l) => { for (const [x, y, c] of [[150, 28, red[4]], [148, 33, gold[4]], [149, 38, teal[4]], [166, 28, red[4]], [168, 33, gold[4]], [167, 38, teal[4]]]) l.line([[158, 37], [x, y]], c, [2, 4, 1.4]); l.line([[158, 31], [158, 41]], gold[4], [3, 5, 2]).oval(158, 30, 1.8, 1.8, red[4]).line([[158, 41], [155, 46]], red[4], 2).line([[158, 41], [161, 46]], red[4], 2).dot(157, 30, line); }, null, -3, 7);
  // The scorpion.
  on((l, c) => { l.blob([[131, 75], [136, 71], [141, 73], [141, 81], [137, 87], [132, 85]], c[4]); l.curve([[139, 73], [144, 69], [143, 63], [137, 62], [135, 66]], c[4], [4, 3, 3, 2.4, 1.4]); for (const y of [75, 78, 81]) l.line([[132, y], [128, y - 2], [126, y + 1]], c[4]).line([[140, y], [144, y - 1], [146, y + 2]], c[4]); l.line([[133, 85], [131, 88], [134, 91]], c[4], [2, 2.6, 1.4]).line([[137, 86], [142, 88], [140, 92]], c[4], [2, 2.6, 1.4]); for (const y of [76, 79, 82]) l.line([[133, y], [139, y]], c[2]); }, green);
  // The centaur with his spear.
  on((l, c) => { l.blob([[152, 71], [160, 70], [167, 72], [168, 76], [162, 78], [153, 78]], c[4]); for (const [a, b] of [[153, 149], [156, 156], [164, 163], [167, 170]]) l.line([[a, 76], [b, 84]], c[4], [3.4, 2]); l.curve([[167, 73], [171, 75]], c[4], [2, 2.6, 1]); }, grey);
  on((l) => l.line([[154, 73], [153, 65]], tint.f, [5, 5]).line([[156, 67], [156, 73]], tan[4]).line([[152, 70], [156, 65]], red[4], 1.8).oval(153, 61, 2.2, 2.2, tint.f).line([[153, 66], [147, 69]], tint.f, 2).line([[151, 59], [155, 59]], tan[2], 1.8)); p.dot(152, 61, line).line([[145, 71], [158, 63]], line);
  // The ship.
  on((l, c) => { l.blob([[174, 70], [180, 73], [192, 73], [200, 67], [200, 72], [195, 80], [180, 80], [175, 76]], c[4]); l.line([[177, 75], [198, 74]], c[2]).line([[179, 78], [195, 78]], c[2]); }, tan);
  on((l) => { l.line([[183, 72], [183, 55]], tan[2]).line([[192, 72], [192, 57]], tan[2]); l.poly([[177, 58], [184, 57], [186, 63], [185, 69], [177, 69], [179, 63]], white).poly([[188, 60], [195, 59], [197, 64], [196, 69], [188, 69], [190, 64]], white); for (const y of [60, 64, 68]) l.line([[178, y], [185, y]], green[4]).line([[189, y], [196, y]], green[4]); l.line([[183, 54], [178, 53]], red[4], 2).line([[192, 56], [188, 55]], red[4], 2); });
  // The water snake, with the cup and the raven under it.
  on((l, c) => { l.curve([[146, 95], [154, 98], [162, 96], [165, 89], [172, 88], [178, 93], [184, 91], [188, 86], [194, 87], [198, 92], [203, 91]], c[4], [1, 2.6, 3.4, 3.8, 3.8, 3.8, 3.8, 3.8, 3.8, 3.4]); l.oval(204, 90, 3, 2.2, c[4]); }, green); p.dot(205, 90, gold[5]).line([[207, 91], [209, 92]], red[4]);
  set(178, 97, CUP); set(158, 99, CROW); set(203, 71, CRAB);

  // Stars.
  for (const [x, y] of [[54, 38], [36, 40], [90, 61], [28, 90], [80, 68], [26, 64], [106, 36], [103, 80], [140, 20], [126, 60], [146, 62], [172, 63], [204, 67], [182, 9], [212, 34], [190, 98], [149, 90], [154, 104], [188, 105], [221, 64]]) p.dots([[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], gold[2]).dot(x, y, gold[5]);
  return p;
};
