// After Gérôme's Pollice Verso.
import { Pic, bands, hash, shades } from './kit.mjs';

const line = '#1d1220', stone = shades('#77706a'), sand = shades('#c39468'), red = shades('#c8382c'), gold = shades('#e8a634'), skin = shades('#e2a57a'), wan = shades('#f0c8a0'), bronze = shades('#cc7440'), hide = shades('#8a4a2a'), teal = shades('#2f7a70'), rose = shades('#b83a5c'), cream = '#f8eed8', pale = '#d3c3b0', fold = '#9c8b8c', night = '#26203a', hair = '#3a2323', glow = '#ffe07a', ember = '#ff8a3c', haze = ['#f6cfa0', '#f0b888', '#d99a78', '#a86a58'], violet = shades('#8f86a8');
const { floor, sign } = Math;

export default (w, h) => {
  const p = new Pic(w, h, stone[1]);
  /** A shape on its own layer with a dark line round it. */
  const solid = (draw, c = line) => { const l = p.layer(); draw(l); p.put(c ? l.outline(c) : l); };
  /** Light down the left and top of a layer, shade down the right and bottom. */
  const model = (l, t, n = 2, k = 4) => { const was = p.layer().put(l); return l.each((c, x, y) => (!was.has(x - 1, y - 1) ? t[k + 1] : !was.has(x + n, y + 1) ? t[k - 1 - (k > 3 ? 1 : 0)] : c)); };
  const limb = (points, t, wide, k = 4) => solid((l) => model(l.curve(points, t[k], wide), t, 2, k));
  /** A strip of wall between two slanting lines. */
  const strip = (x0, x1, a0, a1, b0, b1, c) => p.poly([[x0, a0], [x1, a1], [x1, b1], [x0, b0]], c);

  // The far tiers in the sun, and the crowd: three rows, bigger and darker towards the front.
  p.rect(0, 0, 120, 30, haze[1]).rect(0, 0, 60, 3, haze[0]).rect(0, 4, 60, 1, haze[2]).rect(0, 7, 60, 1, haze[2]);
  for (let i = 0; i < 12; i++) p.rect(i * 5 - 1, 1, 3, 2, [cream, red[5], teal[5], gold[5]][i % 4]).rect(i * 5, 0, 1, 1, haze[3]);
  for (let i = 0; i < 12; i++) { const x = i * 5 - (i % 2), y = 9 + (i % 3 === 1 ? 1 : 0); p.rect(x - 1, y + 3, 5, 6, [haze[0], haze[2], violet[5], cream, haze[2]][i % 5]).rect(x, y, 3, 3, skin[4]).rect(x, y - 1, 3, 1, haze[3]).dot(x + 3, y, haze[3]); }
  for (let i = 0; i < 10; i++) { const x = i * 6 - 2, y = 14 + (i % 2); p.rect(x - 1, y + 3, 7, 8, [pale, red[5], violet[4], gold[5], pale, teal[5], bronze[4]][i % 7]).rect(x + 1, y, 4, 4, skin[4]).rect(x, y - 1, 5, 2, hide[3]).rect(x + 4, y, 1, 3, hide[3]).dot(x + 2, y + 2, line); }
  const arm = (x, y, u, v) => solid((l) => l.line([[x, y], [u, v]], skin[4], 2.2).rect(u - 1, v - 1, 3, 3, skin[4]).rect(u, v + 2, 1, 2, skin[4]));
  for (let i = 0; i < 6; i++) solid((l) => { const x = i * 7 - 1, y = 19 + ((i * 2) % 3); l.blob([[x + 1, y + 4], [x + 5, y + 4], [x + 8, y + 9], [x + 7, 32], [x - 2, 32], [x - 2, y + 8]], [teal[3], cream, gold[3], red[4], cream, teal[3]][i]).rect(x + 1, y, 4, 5, skin[4]).rect(x, y - 1, 5, 2, hair).rect(x + 4, y, 2, 3, hair).dot(x + 2, y + 2, line); });
  arm(10, 27, 14, 29); arm(24, 27, 28, 29);

  // The wall: the low part at the left, the emperor's box, and the long side running away to the right.
  p.rect(0, 29, 38, 55, stone[2]).rect(0, 29, 38, 2, stone[4]).rect(0, 38, 38, 2, stone[3]).rect(0, 41, 38, 6, stone[1]).rect(0, 47, 38, 17, red[1]).rect(0, 53, 38, 11, red[2]).rect(0, 47, 38, 1, line).rect(0, 64, 38, 1, stone[4]).rect(0, 71, 38, 1, stone[4]).rect(0, 72, 38, 1, line);
  strip(118, w, 21, 6, 90, 104, stone[2]); strip(118, w, 21, 6, 23, 8, stone[4]); strip(118, w, 30, 18, 32, 20, stone[4]); strip(118, w, 32, 20, 40, 34, stone[1]);
  solid((l) => l.blob([[120, 21], [126, 19], [131, 12], [138, 5], [152, 1], [152, 17], [136, 19]], stone[2]).curve([[122, 20], [127, 17], [132, 11], [139, 5], [152, 2]], stone[4], 2));
  strip(121, w, 41, 36, 64, 67, line); strip(122, w, 42, 37, 63, 66, red[2]); strip(122, w, 52, 50, 63, 66, red[3]);
  for (const [x, y, n] of [[127, 53, 6], [133, 56, 5], [138, 48, 4], [156, 54, 8], [163, 52, 5], [172, 55, 7], [178, 52, 4], [222, 52, 6], [229, 56, 8], [236, 50, 5], [248, 52, 7], [255, 49, 5], [260, 55, 8]]) p.rect(x, y, 2, n, red[y > 51 ? 2 : 3]).rect(x + 3, y + 2, 1, n - 3, red[4]);
  for (const [a, b, c] of [[65, 68, 4], [67, 70, 1], [71, 76, 4], [73, 78, 3], [74, 80, 0]]) strip(118, w, a, b, a + 1, b + 1, stone[c]);
  strip(36, 119, 22, 20, 85, 85, stone[2]);
  p.rect(37, 22, 82, 2, stone[4]).rect(37, 29, 82, 1, stone[1]).rect(35, 30, 85, 3, stone[4]).rect(35, 33, 85, 2, stone[3]).rect(37, 35, 81, 4, stone[0]);
  for (const x of [43, 84, 104]) { p.rect(x, 24, 11, 5, line); for (let i = 0; i < 11; i++) { const k = i % 4 < 2 ? i % 4 : 4 - (i % 4); p.dot(x + i, 24 + k, stone[3]).dot(x + i, 28 - k, stone[3]); } }
  p.rect(38, 42, 18, 21, stone[1]).rect(101, 41, 14, 24, stone[1]).rect(38, 42, 18, 1, line).rect(38, 42, 1, 21, line).rect(101, 41, 14, 1, line).rect(101, 41, 1, 24, line);
  p.rect(36, 66, 83, 1, stone[4]).rect(36, 67, 83, 2, stone[1]).rect(36, 69, 83, 2, stone[4]).rect(36, 71, 83, 1, stone[0]);
  // Old blocks in the footing of it.
  for (const [x, y, n] of [[9, 73, 10], [25, 73, 10], [50, 72, 12], [66, 72, 12], [82, 72, 12], [100, 72, 12], [128, 78, 7], [146, 80, 8], [163, 81, 9], [182, 83, 9], [200, 84, 10], [219, 86, 10], [238, 87, 11], [254, 89, 11]]) p.rect(x, y, 1, n, stone[1]).rect(x - 9, y + 5, 9, 1, stone[1]).rect(x + 2, y + 1, 6, 1, stone[3]);
  // Carved on it: a wreath under a garland, and a bull's head.
  p.curve([[40, 44], [43, 47], [50, 47], [54, 44]], stone[4], 2).ring(47, 54, 5, 5, stone[4], 0, 2).line([[45, 60], [43, 62]], stone[4]).line([[49, 60], [51, 62]], stone[4]);
  for (const [x, y] of [[42, 53], [44, 50], [47, 49], [50, 50], [47, 47]]) p.dot(x, y, stone[5]).dot(x + 1, y, stone[5]);
  p.stamp(103, 46, '\nb.......b\nbb.....bb\n.bbaaabb.\n...aaa...\n..babab..\n...aaa...\n...aba...\n....a....', { a: stone[4], b: stone[3] }).curve([[103, 57], [106, 60], [110, 60], [113, 57]], stone[3], 2);

  // Sand, in long flat strokes, with bars of sun across it.
  p.poly([[0, 83], [40, 84], [119, 85], [w, 101], [w, h], [0, h]], bands([sand[2], sand[3], sand[3], sand[4]], (x, y) => (y - 80 - (x > 119 ? (x - 119) * 0.08 : 0)) / 46));
  for (let i = 0; i < 46; i++) { const x = hash(i, 1, 0, 7) * 268 - 8, y = 89 + floor(hash(i, 2, 0, 7) * 36), n = 5 + floor(hash(i, 3, 0, 7) * 12); if (y > 87 + (x > 100 ? (x - 100) * 0.12 : 0)) p.rect(floor(x), y, n, 1, sand[(y > 106 ? 3 : 2) + (i % 3 ? 0 : 2)]); }
  for (const [x, y, n] of [[2, 87, 9], [36, 88, 16], [44, 95, 26], [120, 95, 12], [146, 96, 9], [160, 100, 44], [206, 102, 36], [172, 109, 26], [222, 111, 16], [170, 118, 20], [192, 119, 26], [220, 120, 40], [4, 98, 10], [20, 99, 16]]) p.rect(x, y, n, 1, glow);
  for (const [a, b, c] of [[[21, 44], [24, 72], ember], [[146, 42], [148, 62], ember], [[240, 44], [242, 66], ember], [[242, 68], [243, 102], glow], [[180, 80], [181, 94], glow], [[46, 74], [47, 84], glow]]) p.line([a, b], c, 1.6);

  // Behind the rail of the box: columns, the throne and the emperor, urns and guests.
  p.rect(58, 0, 62, 20, teal[1]).rect(58, 12, 62, 9, hide[1]);
  const guest = (x, y, robe, top = hair) => solid((l) => { model(l.blob([[x, y + 6], [x + 6, y + 6], [x + 9, y + 10], [x + 9, 21], [x - 3, 21], [x - 3, y + 10]], robe[4]), robe); l.rect(x + 1, y, 5, 6, skin[4]).rect(x, y - 1, 6, 2, top).rect(x + 5, y, 2, 4, top).dot(x + 2, y + 3, line).dot(x + 2, y + 5, skin[2]); });
  guest(59, 7, violet); guest(103, 3, stone); guest(110, 6, gold); guest(119, 4, teal, bronze[2]); guest(88, 6, red);
  solid((l) => model(l.blob([[67, 8], [73, 5], [79, 4], [86, 6], [90, 6], [90, 22], [65, 22], [67, 16]], gold[4]), gold).rect(71, 9, 15, 1, gold[2]).rect(82, 12, 6, 1, gold[2]));
  solid((l) => l.blob([[69, 14], [75, 14], [79, 18], [79, 23], [65, 23], [67, 18]], rose[2]).rect(69, 9, 5, 6, skin[4]).rect(69, 8, 6, 1, glow).rect(73, 9, 2, 3, stone[5]).dot(70, 11, line).poly([[68, 15], [71, 15], [68, 20]], cream));
  for (const x of [52, 80]) solid((l) => { l.rect(x, 0, 6, 19, red[4]); for (const [i, c] of [[0, red[6]], [2, red[2]], [4, red[2]], [5, red[2]]]) l.rect(x + i, 0, 1, 19, c); l.rect(x - 1, 18, 8, 5, gold[4]).rect(x - 1, 18, 8, 1, gold[6]).rect(x - 1, 21, 8, 1, gold[2]); });
  for (const [x, y] of [[41, 9], [98, 3]]) solid((l) => l.rect(x - 1, y, 3, 2, stone[3]).rect(x - 3, y + 2, 7, 4, stone[2]).rect(x - 5, y + 7, 11, 2, stone[3]).rect(x - 4, y + 9, 9, 5, stone[1]).rect(x - 5, y + 14, 11, 2, red[3]));

  // The emperor's red cloth with its sun and black eagle.
  solid((l) => { l.poly([[57, 22], [78, 21], [76, 57], [55, 57]], teal[1]); for (let y = 24; y < 57; y += 4) l.dot(57, y, rose[4]).dot(76, y, rose[4]); l.poly([[59, 22], [75, 22], [73, 53], [57, 53]], red[4]).poly([[71, 22], [75, 22], [73, 53], [69, 53]], red[3]).oval(61, 26, 2, 2, gold[5]); for (const r of [[[65, 25], [69, 24]], [[65, 28], [68, 30]], [[61, 30], [60, 33]]]) l.line(r, gold[5]);
    l.stamp(60, 32, '\n..kkk...\n.kkkkk..\nkk.kkkk.\n...kkkkk\n..kkkkkk\n..kkkkkk\n..kkkkkk\n..kkkkkk\n...kkkkk\n....kkkk\n....kkk.\n...k.kkk\n......kk', { k: line }); });

  // Carpets over the side, and the great gold cloth between them.
  const rug = (points, inner) => solid((l) => l.poly(points, rose[3]).poly(inner, night));
  rug([[151, 15], [190, 15], [190, 41], [151, 48]], [[156, 15], [190, 15], [190, 36], [156, 42]]);
  rug([[214, 15], [261, 15], [260, 34], [214, 43]], [[214, 15], [255, 15], [254, 29], [214, 37]]);
  p.line([[151, 47], [190, 40]], gold[3]).line([[214, 42], [260, 33]], gold[3]);
  for (const [x, y] of [[153, 19], [153, 26], [153, 33], [153, 40], [161, 43], [168, 42], [175, 41], [182, 39], [222, 38], [230, 37], [238, 35], [246, 33], [254, 32], [258, 25], [258, 18]]) p.oval(x, y, 1, 1, gold[5]).dot(x, y, teal[2]);
  for (const [x, y] of [[162, 25], [172, 30], [180, 24], [163, 35], [181, 34], [225, 21], [236, 26], [247, 22], [224, 32]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], rose[4]).dot(x, y, gold[5]).dots([[x - 3, y + 1], [x - 2, y + 2], [x + 3, y - 1], [x + 2, y - 2]], teal[4]);
  solid((l) => { l.poly([[187, 15], [218, 15], [218, 55], [186, 57]], teal[3]); for (let y = 17; y < 55; y += 5) l.rect(188, y, 1, 2, rose[5]).rect(216, y, 1, 2, rose[5]); for (let x = 192; x < 215; x += 5) l.rect(x, 52, 2, 1, rose[5]); l.poly([[191, 15], [214, 15], [214, 47], [190, 49]], gold[4]).poly([[210, 15], [214, 15], [214, 47], [209, 47]], gold[3]); });
  for (let x = 187; x < 218; x += 3) p.rect(x, 57, 1, 4, x % 2 ? red[4] : teal[4]);
  p.line([[202, 28], [202, 47]], teal[1], 2).curve([[201, 44], [196, 40], [194, 34]], teal[2], [1, 3, 1]).curve([[202, 43], [207, 39], [209, 32]], teal[2], [1, 3, 1]);
  solid((l) => { l.blob([[202, 17], [207, 20], [209, 25], [205, 28], [199, 28], [195, 25], [197, 20]], teal[4]); for (const r of [[[202, 18], [202, 26]], [[198, 21], [200, 26]], [[206, 21], [204, 26]]]) l.line(r, teal[2]); l.rect(200, 28, 5, 3, red[4]); }, teal[1]);
  for (const x of [195, 208]) p.rect(x - 1, 32, 3, 3, red[3]).rect(x, 31, 1, 1, red[4]);

  // Ladies in white leaning over it with their thumbs down. `look` is where they look, -1 for left.
  const lady = (x, y, look, hands, robe = cream, shade = pale) => {
    solid((l) => { l.blob([[x - 4, y + 9], [x + 4, y + 8], [x + 9, y + 12], [x + 10, 15], [x - 9, 15], [x - 8, y + 12]], robe).blob([[x - 4, y + 1], [x, y - 2], [x + 5, y], [x + 6, y + 6], [x + 5, y + 11], [x - 4, y + 11], [x - 5, y + 5]], robe).curve([[x + 5, y + 5], [x + 4, y + 11], [x + 6, 15]], shade).curve([[x - 4, y + 7], [x - 2, y + 10], [x - 3, 15]], shade).curve([[x - 2, y + 9], [x, y + 10], [x + 3, y + 8]], shade); l.rect(x - 2, y + 1, 5, 7, skin[4]).rect(x - 2, y + 1, 5, 1, hair).dot(x - (look < 0 ? 2 : -2), y + 2, hair).dots([[x + look - 1, y + 3], [x + look + 1, y + 3]], line).dot(x + look, y + 6, red[2]).rect(x + (look < 0 ? 2 : -2), y + 3, 1, 5, skin[3]); });
    for (const [u, v] of hands) { const s = sign(u - x), e = [x + s * 5, y + 11]; solid((l) => l.line([e, [u, v]], skin[4], 3)); solid((l) => l.rect(u - 2, v - 2, 5, 4, skin[4]).rect(u - 2, v + 1, 5, 1, skin[3]).rect(u, v + 2, 2, 3, skin[4]).rect(u - 2, v - 2, 5, 1, skin[5])); }
  };
  lady(158, 0, 0, [[150, 17]], teal[4], teal[2]); lady(248, -1, -1, [[259, 13]]); lady(176, 2, -1, [[166, 18], [185, 19]]); lady(230, 1, -1, [[220, 17], [240, 17]]); lady(202, 0, -1, [[192, 16]]);
  // Shadows on the sand, the net, and the trident he has lost.
  for (const [x, y, a, b] of [[20, 95, 20, 1], [104, 117, 28, 3], [60, 123, 32, 2], [136, 111, 18, 1]]) p.oval(x, y, a, b, sand[2]);
  const net = p.layer().blob([[106, 103], [113, 96], [120, 100], [127, 98], [135, 102], [146, 101], [153, 107], [147, 110], [140, 109], [133, 112], [124, 109], [112, 111]], sand[2]);
  p.put(net.each((c, x, y) => ((x + y) % 5 === 0 || (x - y + 400) % 5 === 0 ? sand[0] : c)).outline(sand[0], { inside: true })).curve([[152, 108], [157, 112], [162, 110], [165, 113]], sand[0]);
  solid((l) => { l.line([[134, 120], [152, 120]], hide[4], 2); for (const r of [[[152, 116], [152, 124]], [[152, 116], [165, 117]], [[152, 120], [167, 121]], [[152, 124], [165, 125]]]) l.line(r, stone[5], 1.4); });

  // One fallen fighter far off at the left.
  limb([[-2, 88], [6, 90]], skin, 4, 3); limb([[24, 91], [33, 89], [35, 85]], skin, 4, 3);
  solid((l) => l.blob([[8, 86], [18, 83], [26, 86], [27, 93], [16, 94]], cream).line([[16, 85], [18, 93]], pale).rect(21, 84, 7, 9, red[2]).rect(21, 84, 7, 2, red[3]));
  solid((l) => model(l.oval(11, 89, 5, 4, bronze[4]), bronze).poly([[5, 86], [13, 96], [16, 95], [8, 84]], bronze[2]).dots([[12, 86], [13, 87]], bronze[6]));
  limb([[16, 93], [24, 95], [32, 95]], bronze, 3, 3);

  // The beaten man on his back: his knee, body and white cloth, and the arm held up to the ladies.
  limb([[88, 105], [71, 97], [62, 106]], wan, [10, 8, 5]); limb([[62, 106], [55, 104]], wan, 4); p.line([[60, 102], [64, 105]], gold[5], 2);
  limb([[106, 108], [118, 106], [126, 97], [129, 89]], wan, [9, 8, 6, 4]);
  solid((l) => l.rect(127, 85, 5, 5, wan[4]).line([[127, 86], [125, 83]], wan[4], 2).line([[129, 84], [130, 81]], wan[5]).line([[131, 85], [133, 81]], wan[4]).line([[132, 87], [135, 84]], wan[4]).dots([[131, 89], [130, 88]], wan[2]));
  limb([[104, 115], [116, 119]], wan, 6, 3);
  solid((l) => model(l.blob([[90, 102], [100, 101], [108, 105], [111, 112], [107, 118], [98, 117], [89, 112]], wan[4]), wan, 3));
  solid((l) => l.blob([[78, 99], [88, 97], [97, 100], [100, 105], [97, 113], [84, 113], [78, 107]], cream).curve([[82, 100], [83, 105], [81, 110]], pale).curve([[89, 99], [90, 106], [89, 112]], pale).curve([[96, 101], [95, 106], [97, 111]], pale));
  // His face, seen from the side, with the chin at the left.
  solid((l) => l.stamp(112, 113, `
.......SS..........
......sSSs..SSS....
.SSs..sSss.sssssH..
ssssrsssssSssssshh.
sssrrssssseesssshhh
ssssssssssssssshhhhh
dsssssssssdssshhhhhh
.dsssssddsssshhhhhh.
..dddddd..dhhhhhhh..`, { s: wan[4], S: wan[5], d: wan[2], r: red[2], e: line, h: hair, H: hide[2] }));
  limb([[100, 118], [92, 120], [84, 121]], gold, [7, 6]); for (const x of [87, 91, 95, 99]) p.line([[x, 118], [x + 1, 123]], gold[2]); solid((l) => l.rect(79, 119, 5, 4, wan[4]).rect(78, 122, 4, 1, wan[3]));

  // The fighter in the bronze helmet, face down near by.
  solid((l) => model(l.blob([[54, 108], [64, 106], [73, 110], [74, 122], [56, 123]], wan[4]), wan).curve([[57, 108], [63, 114], [67, 122]], hide[3], 2));
  solid((l) => l.blob([[69, 108], [76, 109], [79, 116], [77, 123], [69, 123], [66, 115]], teal[2]).curve([[71, 109], [73, 115], [72, 122]], teal[4]).curve([[75, 111], [76, 117], [75, 122]], teal[1]));
  solid((l) => model(l.oval(53, 113, 6, 7, bronze[4]), bronze).curve([[53, 107], [56, 112], [55, 118]], bronze[2]));
  limb([[62, 115], [65, 121], [55, 122], [47, 121]], wan, 6); limb([[30, 121], [39, 117]], gold, 5);
  solid((l) => l.blob([[41, 98], [38, 100], [37, 104], [38, 109], [41, 109], [42, 104]], teal[2]).dots([[39, 101], [38, 104], [39, 107]], teal[4]));
  solid((l) => l.poly([[37, 108], [46, 101], [49, 103], [52, 113], [41, 113]], bronze[3]).line([[38, 108], [46, 102], [49, 104]], bronze[6]));
  solid((l) => l.poly([[39, 116], [50, 114], [51, 123], [38, 123]], bronze[3]).line([[39, 117], [38, 123]], bronze[5]).line([[42, 119], [48, 119]], line).line([[42, 121], [48, 121]], line));
  solid((l) => model(l.oval(46, 111, 6, 5, bronze[4]), bronze).oval(44, 109, 1.4, 1, bronze[6]).line([[40, 115], [52, 115]], gold[5]));

  // The victor. The far leg, then the near one with its foot on the man's chest.
  limb([[87, 79], [84, 94]], skin, [9, 7], 3);
  solid((l) => l.blob([[76, 112], [81, 109], [87, 113], [89, 115], [76, 115]], skin[3]).rect(79, 110, 2, 5, hide[2]));
  solid((l) => { model(l.blob([[79, 95], [83, 91], [88, 94], [87, 102], [84, 111], [78, 111], [78, 102]], bronze[4]), bronze); l.curve([[79, 94], [83, 96], [88, 94]], bronze[6]).line([[82, 98], [81, 108]], bronze[5]).rect(77, 102, 11, 1, hide[1]).rect(77, 108, 10, 1, hide[1]); });
  limb([[92, 78], [96, 86], [98, 95]], skin, [11, 10, 8]);
  solid((l) => l.blob([[95, 108], [102, 106], [109, 110], [112, 112], [111, 114], [95, 114]], skin[4]).rect(98, 106, 2, 8, hide[2]).rect(103, 108, 2, 6, hide[2]).dots([[107, 113], [109, 113]], skin[2]));
  solid((l) => l.poly([[93, 95], [96, 92], [101, 92], [104, 95], [103, 102], [100, 110], [96, 110], [93, 102]], night).curve([[93, 95], [98, 97], [103, 95]], gold[4], 2).line([[96, 100], [97, 107]], violet[3], 2).line([[96, 99], [96, 103]], cream).rect(94, 109, 8, 1, gold[4]));
  // White cloth, belt, and the body turned to the ladies.
  solid((l) => { l.blob([[84, 71], [99, 71], [100, 78], [99, 86], [95, 85], [92, 79], [87, 84], [82, 81]], cream); for (const x of [85, 88]) l.line([[x, 73], [x - 1, 82]], fold); l.curve([[96, 74], [96, 79], [97, 85]], pale, 2).curve([[92, 76], [88, 79], [84, 83]], hide[3], 2); });
  solid((l) => { model(l.blob([[78, 58], [83, 54], [92, 52], [99, 53], [104, 58], [101, 67], [84, 67], [83, 62]], skin[4]), skin, 3).curve([[86, 60], [89, 61], [92, 59], [96, 61], [99, 59]], skin[2]).line([[92, 60], [92, 65]], skin[3]).line([[89, 63], [96, 63]], skin[3]).curve([[82, 57], [90, 57], [99, 55]], hide[2]); });
  solid((l) => { l.rect(84, 70, 16, 5, night).rect(83, 65, 18, 5, hide[2]).rect(83, 65, 18, 1, hide[4]); for (const x of [85, 90, 95]) l.rect(x, 66, 4, 3, gold[4]).dot(x, 66, gold[6]).rect(x + 1, 67, 2, 1, hide[1]); });
  // Shield, with the arm across it, then the short sword and the arm in gold scales.
  solid((l) => { l.oval(109, 71, 7, 15, stone[4], -0.2); l.oval(109, 71, 5.6, 13.6, night, -0.2); l.curve([[106, 64], [105, 72], [108, 81]], violet[2], 2).dots([[109, 79], [110, 80], [110, 81]], cream); });
  limb([[102, 57], [105, 64], [110, 70]], skin, [7, 5, 4]); solid((l) => l.line([[107, 67], [110, 66]], hide[4], 3)); solid((l) => l.rect(109, 70, 5, 4, skin[4]).rect(109, 73, 5, 1, skin[2]).dots([[111, 71], [111, 72]], skin[3]));
  solid((l) => l.poly([[66, 77], [70, 77], [74, 85], [75, 93], [69, 87]], stone[4]).line([[70, 78], [74, 86], [74, 91]], cream));
  solid((l) => model(l.curve([[80, 58], [74, 64], [69, 73]], gold[4], [10, 9, 7]), gold).each((c, x, y) => (y % 3 === 0 && (x + (y % 2) * 2) % 4 < 2 ? gold[2] : y % 3 === 1 && (x + ((y - 1) % 2) * 2) % 4 === 0 ? gold[6] : c)));
  solid((l) => l.blob([[65, 70], [71, 71], [71, 78], [65, 79], [62, 75]], gold[4]).oval(67, 75, 1.4, 2, gold[2]).line([[65, 71], [70, 72]], gold[6]));
  // His helmet: the crest behind, the grille over his face, the dome, the wide brim, and the silver fish on top.
  solid((l) => l.poly([[76, 28], [85, 40], [82, 51], [78, 51], [69, 42]], gold[3]).line([[76, 28], [69, 42]], gold[6], 2).line([[70, 43], [79, 51]], gold[5]).dots([[75, 36], [75, 37], [74, 41], [75, 41], [77, 43], [78, 43]], gold[1]));
  solid((l) => l.blob([[86, 45], [96, 42], [98, 47], [95, 53], [88, 54], [85, 50]], gold[3]).each((c, x, y) => (x % 2 && y % 2 && x < 97 && y < 53 ? gold[0] : c)).line([[97, 45], [97, 49], [94, 53]], gold[5]));
  solid((l) => model(l.blob([[78, 45], [79, 38], [85, 35], [92, 36], [95, 42], [90, 46], [80, 50]], gold[4]), gold).oval(83, 39, 1.6, 1, gold[6]).curve([[87, 36], [90, 40], [90, 45]], gold[2]).curve([[88, 36], [91, 40], [91, 45]], gold[6]));
  solid((l) => l.curve([[76, 54], [81, 52], [88, 47], [101, 41]], gold[4], [4, 5, 4, 2]).curve([[76, 53], [81, 50], [88, 45], [100, 40]], gold[6]).curve([[77, 55], [83, 53], [90, 48], [99, 43]], gold[2]));
  solid((l) => l.stamp(80, 28, `
s.....sss...
ss..ssssssd.
.ssssssssesd
ss.dsssssssd
s...ddddddd.
......s.....`, { s: '#e4e4ea', d: violet[4], e: line }));
  // Shades that nearly match share one colour, to keep the list short.
  const same = [[gold[0], sand[0]], [gold[1], gold[2]], [wan[3], skin[3]], [wan[2], skin[3]], [fold, stone[5]], [violet[3], violet[2]], [violet[5], violet[4]], [hide[1], sand[0]], [hide[2], sand[0]], [hide[4], sand[2]], [red[5], bronze[5]], [red[6], gold[6]], [bronze[6], wan[4]], [skin[5], wan[4]], [teal[5], teal[4]], [teal[2], teal[1]], [rose[2], red[1]], [rose[4], rose[5]], [haze[0], wan[5]], [haze[1], wan[4]], [haze[2], skin[4]], [haze[3], skin[2]], [sand[5], skin[4]]], to = Object.fromEntries(same);
  return p.each((c) => to[c]);
};
