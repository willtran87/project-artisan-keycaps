// After Robert Havell's print of the Long-billed Curlew, from John James Audubon's Birds of America.
import { Pic, bands, shades, smooth } from './kit.mjs';

const pink = shades('#e8c6b0'), buff = shades('#e6b273'), brown = shades('#8f6847'), green = shades('#5f8f45'), water = shades('#a3c0c4'), straw = shades('#c9ac5c');
const line = '#2a1a28', slate = '#4a4152', cream = '#fbe6c0', rust = '#cf7a48', bill = '#dd8f84', leg = '#c3cfd0', cloud = '#eef0e6', dusk = '#c9a59b', root = '#b0683c', olive = '#a5a05a', deep = '#23403c', pine = '#35604a';

/** A blade of grass, wide at its foot and thin at its tip. */
const blade = (p, points, c, wide = 3) => p.curve(points, c, [wide, wide, wide * 0.7, 1]);
/** Rows of short dashes along a line, for feathers. */
const dashes = (l, points, c, on = 4, off = 3, from = 0, wide = 1) => { const all = smooth(points, false, 24), path = []; for (const [x, y] of all) { const d = [Math.round(x), Math.round(y)], q = path.at(-1); if (!q || q[0] !== d[0]) path.push(d); } path.forEach(([x, y], i) => { if ((i + from) % (on + off) < on) for (let k = 0; k < wide; k++) l.has(x, y + k) && l.dot(x, y + k, c); }); };

export default (w, h) => {
  const p = new Pic(w, h, bands([pink[4], pink[4], pink[5], '#f6d2ab'], (x, y) => y / 84, { soft: 0.3 }));
  // Clouds with ragged edges, and thin bars of evening light over the horizon.
  const sky = p.layer();
  sky.poly([[-1, -1], [54, -1], [58, 3], [64, 5], [70, 9], [66, 12], [58, 13], [56, 16], [48, 17], [44, 21], [36, 22], [32, 19], [24, 17], [16, 19], [8, 18], [-1, 20]], cloud);
  sky.poly([[-1, 38], [6, 38], [12, 41], [22, 42], [32, 41], [40, 39], [50, 41], [55, 45], [46, 47], [34, 46], [30, 50], [18, 48], [8, 50], [-1, 48]], cloud);
  sky.poly([[92, -1], [118, -1], [110, 4], [100, 4]], cloud);
  for (const c of [[[4, 6], [14, 9], [26, 7]], [[30, 12], [40, 10], [50, 6]], [[12, 14], [22, 12]], [[10, 44], [20, 45], [30, 44]]]) sky.curve(c, water[5], [1, 2, 1]);
  const was = p.layer().put(sky);
  sky.each((c, x, y) => (!was.has(x, y + 2) && y < 60 ? water[5] : c));
  p.put(sky);
  for (const [x, y, n] of [[48, 65, 30], [58, 68, 40], [30, 71, 34], [8, 75, 30], [44, 74, 46], [70, 77, 40]]) p.rect(x, y, n, 1, '#f9ddb4').rect(x + 5, y + 1, n - 14, 1, '#f3b78f');

  // The town on the far shore, no more than roofs and spires.
  p.rect(0, 82, 150, 4, dusk);
  for (let x = 0; x < 140; x += 6) p.rect(x, 81 - ((x / 6) % 3 === 1 ? 1 : 0), 4, 2, dusk);
  for (let x = 1; x < 150; x += 4) p.rect(x, 83, 1, 1, brown[3]);
  for (const [x, y] of [[27, 76], [56, 78], [62, 78], [79, 78]]) p.rect(x, y, 1, 6, brown[3]).rect(x - 1, y + 3, 3, 3, brown[3]);
  p.rect(5, 81, 26, 5, brown[3]).rect(5, 81, 26, 1, brown[4]).rect(42, 83, 5, 3, brown[3]); for (let x = 7; x < 30; x += 4) p.dot(x, 83, brown[1]);
  // The water, with the town upside down in it, and the meadow beyond.
  p.rect(0, 86, 150, 2, straw[4]).rect(0, 88, 150, 28, water[4]);
  p.rect(5, 88, 26, 2, water[2]).rect(42, 88, 5, 2, water[2]);
  for (const [x, y, n] of [[0, 91, 24], [30, 92, 34], [8, 95, 40], [62, 90, 26], [80, 93, 24], [52, 97, 20], [92, 96, 20]]) p.rect(x, y, n, 1, cloud);
  p.blob([[100, 92], [116, 89], [140, 88], [140, 96], [116, 96]], straw[4]);
  p.blob([[58, 106], [70, 101], [86, 98], [104, 96], [140, 94], [140, 116], [58, 116]], olive);
  p.curve([[72, 103], [90, 100], [116, 98]], straw[4], 2);

  // The tall grass on the right: a dark mass, then blades standing up in it.
  p.blob([[128, -6], [240, -6], [240, 92], [150, 92], [142, 60], [136, 40], [134, 16]], deep);
  const tones = [green[3], pine, green[4], pine, green[3], green[5], pine];
  for (let i = 0; i < 52; i++) { const x = 137 + ((i * 11) % 52) * 1.9, lean = ((i * 5) % 7) - 3; blade(p, [[x, 80], [x + lean * 0.4, 50], [x + lean * 1.2, 22], [x + lean * 2.6, -8]], tones[i % 7], 2 + (i % 3) * 0.5); }
  for (let i = 0; i < 15; i++) { const y = 92 - i * 1.5, x = 178 + i * 4; blade(p, [[x, y], [x + 12, y - 18], [x + 28, y - 32], [x + 48, y - 42]], i % 3 ? tones[(i * 3) % 7] : deep, 3); }
  // Blades arching out to the left, over the sky.
  for (const [c, wide, ...b] of [
    [pine, 3, [136, 56], [126, 30], [112, 8], [98, -4]], [pine, 3, [138, 40], [132, 18], [122, 4], [116, -6]], [green[3], 3, [134, 52], [122, 26], [104, 14], [92, 26]], [pine, 3, [132, 60], [120, 38], [104, 28], [88, 28], [72, 38]],
    [green[4], 2.4, [130, 62], [122, 46], [114, 34], [106, 44], [104, 64]], [green[3], 3, [136, 44], [124, 22], [108, 17], [96, 24], [90, 34]], [green[5], 2, [132, 24], [126, 12], [114, 10], [100, 16], [92, 32]], [pine, 3, [128, 64], [118, 54], [106, 50], [92, 58]],
    [green[4], 2.4, [126, 66], [114, 58], [104, 58], [94, 64]], [green[3], 2, [124, 38], [106, 34], [90, 40], [74, 48]], [pine, 2, [118, 24], [100, 18], [84, 15], [71, 15]], [green[3], 3, [142, 24], [136, 8], [128, -4]], [green[3], 2, [104, 8], [90, 2], [80, 6], [72, 13]], [green[4], 2, [130, 72], [112, 74], [96, 71], [84, 73]],
  ]) blade(p, b, c, wide);

  /** A curlew's bill: dark above, pink below, bending down at the tip. */
  const beak = (points, wide) => { const l = p.layer(); l.curve(points, bill, wide); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x, y - 1) || (points[0][0] - x) / (points[0][0] - points.at(-1)[0]) > 0.62 ? '#6b4350' : c)); l.outline(line); return l; };
  /** Speckles: short streaks in staggered rows. */
  const speckle = (l, inside) => l.each((c, x, y) => (inside(x, y) && y % 4 < 2 && (x + ((y >> 2) % 2) * 2) % 4 === 0 ? brown[2] : c));

  // The bird behind: its body first, sitting low behind the bank.
  const rear = p.layer();
  rear.blob([[130, 72], [138, 63], [152, 67], [166, 66], [178, 76], [184, 86], [170, 92], [146, 94], [138, 82]], cream);
  rear.poly([[146, 74], [154, 78], [168, 90], [148, 92]], rust);
  for (const c of [[[151, 79], [150, 90]], [[156, 82], [157, 90]], [[161, 85], [163, 90]]]) rear.line(c, brown[3]);
  rear.curve([[141, 68], [143, 80], [147, 92]], buff[4], 2);
  const fold = p.layer();
  fold.blob([[138, 64], [146, 64], [154, 68], [166, 67], [178, 77], [186, 86], [168, 88], [152, 77]], brown[2]);
  for (const c of [[[143, 66], [154, 73], [166, 80], [178, 86]], [[148, 67], [160, 73], [172, 80], [182, 85]], [[156, 69], [168, 73], [178, 81]]]) dashes(fold, c, brown[5], 4, 2);
  fold.outline(line);
  rear.put(fold); rear.outline(line);
  p.put(rear);
  // Its long neck, and its head turned back over the grass.
  p.put(beak([[149, 15], [162, 14], [178, 13], [191, 15], [203, 21]], [4.4, 3, 2.4, 2, 1]));
  const neck = p.layer();
  neck.blob([[135, 19], [137, 13], [143, 11], [149, 13], [152, 16], [148, 19], [144, 25], [143, 34], [143, 46], [136, 58], [128, 68], [125, 62], [126, 52], [130, 42], [134, 32]], buff[4]);
  neck.curve([[146, 20], [142, 26], [139, 38], [131, 52], [128, 62]], buff[5], 3);
  neck.curve([[142, 30], [142, 40], [139, 48]], buff[3], 3);
  speckle(neck, (x, y) => y > 15 && x < 143 - (y - 12) * 0.2);
  neck.curve([[136, 15], [139, 12], [144, 11], [149, 13]], brown[2], 2);
  neck.outline(line);
  p.put(neck);
  p.rect(142, 14, 4, 4, buff[6]).rect(143, 14, 2, 3, line).dot(143, 14, '#ffffff');

  // Grass in front of it.
  for (const [c, ...b] of [[deep, [138, 96], [132, 86], [126, 78], [114, 82]], [pine, [142, 95], [136, 84], [128, 76], [112, 78]], [green[4], [140, 95], [136, 86], [131, 78], [124, 74]], [deep, [144, 94], [141, 84], [134, 76], [130, 73]], [green[3], [134, 96], [128, 88], [120, 86], [110, 89]], [green[5], [144, 95], [139, 86], [136, 80]], [pine, [130, 96], [122, 92], [112, 94]]]) blade(p, b, c);

  // The bank: trodden earth on top, and dark hollows under it with roots hanging out.
  const bank = p.layer();
  bank.blob([[-8, 104], [4, 99], [14, 97], [26, 100], [38, 98], [50, 103], [62, 107], [78, 108], [96, 109], [110, 103], [122, 98], [138, 92], [156, 89], [176, 86], [196, 82], [214, 80], [240, 74], [240, 124], [-8, 124]], brown[4]);
  bank.outline(line);
  for (const c of [[[128, 98], [150, 93], [172, 91]], [[140, 100], [152, 98]], [[178, 90], [200, 86], [224, 82]], [[196, 92], [212, 88], [228, 86]], [[6, 101], [14, 100], [24, 103]], [[34, 101], [44, 103]], [[66, 110], [82, 111]]]) bank.curve(c, brown[5], [1, 2, 1]);
  for (const c of [[[150, 96], [166, 94]], [[180, 94], [192, 91]], [[204, 91], [222, 90]], [[10, 105], [22, 106]]]) bank.curve(c, brown[3], [1, 2, 1]);
  for (const b of [[[108, 112], [116, 106], [128, 103], [142, 105], [156, 107], [168, 104], [180, 105], [192, 100], [206, 97], [218, 95], [240, 90], [240, 122], [104, 122]], [[-6, 112], [6, 107], [18, 108], [30, 110], [42, 108], [54, 112], [60, 120], [-6, 122]], [[70, 116], [82, 113], [96, 114], [100, 120], [70, 120]]]) bank.blob(b, slate);
  for (const c of [[[112, 109], [126, 107], [136, 110], [150, 111], [164, 109]], [[136, 110], [130, 114]], [[150, 111], [156, 116]], [[126, 107], [122, 112], [118, 114]], [[176, 114], [186, 107], [198, 102], [206, 107], [218, 109], [230, 104]], [[198, 102], [192, 98]], [[206, 107], [202, 115]], [[218, 109], [222, 115]], [[204, 100], [214, 94], [230, 88]], [[186, 107], [180, 107]], [[20, 116], [28, 109], [36, 112], [50, 111]], [[28, 109], [24, 102]], [[30, 108], [35, 101]], [[36, 112], [40, 104]]]) bank.curve(c, root);
  p.put(bank);
  // Tufts on the bank at the left.
  for (const [c, ...b] of [[pine, [49, 106], [46, 98], [38, 92]], [green[3], [52, 107], [50, 99], [51, 93]], [deep, [58, 109], [56, 101], [55, 95]], [green[4], [60, 109], [62, 100], [69, 93]], [pine, [62, 110], [65, 103], [73, 101]], [green[3], [46, 105], [42, 102], [37, 103]]]) blade(p, b, c);

  // The bird in front: legs, then body, then wing and tail, then its neck and head stretched down to the water.
  const legs = p.layer();
  legs.line([[196, 69], [195, 84], [192, 96]], leg, 2).line([[184, 65], [196, 69]], leg, 2);
  legs.line([[192, 97], [180, 98]], leg, 2).line([[192, 96], [198, 99]], leg, 2);
  legs.line([[172, 72], [179, 84]], leg, 3).line([[179, 84], [168, 94], [159, 102]], leg, 2);
  legs.line([[159, 102], [149, 103]], leg, 2).line([[159, 102], [156, 107]], leg, 2).line([[159, 101], [167, 102]], leg, 2);
  legs.outline(line);
  p.put(legs);
  p.put(beak([[114, 73], [102, 77], [90, 83], [79, 90], [71, 97], [67, 103]], [4.4, 3.4, 3, 2.4, 2, 1]));
  const front = p.layer();
  front.blob([[112, 73], [116, 67], [122, 64], [128, 63], [131, 55], [138, 46], [150, 40], [172, 38], [196, 42], [206, 48], [211, 52], [200, 53], [190, 55], [187, 62], [178, 67], [174, 74], [169, 71], [164, 69], [152, 70], [144, 66], [139, 62], [134, 69], [127, 74], [118, 76]], buff[4]);
  front.curve([[143, 58], [150, 66], [164, 67], [180, 63]], cream, 5);
  front.curve([[116, 74], [124, 73], [131, 68]], cream, 2);
  front.curve([[137, 52], [136, 60]], '#e39a62', 5);
  speckle(front, (x, y) => x > 113 && x < 143 - Math.max(0, y - 56) * 0.6 && y < 72 && !(x < 122 && y > 67));
  front.curve([[116, 67], [122, 64], [128, 63], [132, 54], [139, 45]], brown[2], 2);
  front.poly([[192, 48], [200, 46], [211, 52], [198, 52]], rust);
  front.outline(line);
  p.put(front);
  p.rect(117, 68, 4, 4, buff[6]).rect(118, 68, 2, 3, line).dot(118, 68, '#ffffff');
  const wing = p.layer();
  wing.blob([[143, 56], [146, 49], [141, 46], [150, 41], [166, 38], [186, 36], [206, 37], [200, 44], [190, 52], [178, 60], [164, 64], [152, 63]], brown[3]);
  wing.blob([[180, 37], [206, 37], [200, 44], [188, 53], [178, 60], [170, 62], [184, 50]], slate);
  for (const [c, on, off, k, faint] of [[[[150, 44], [166, 41], [180, 39]], 4, 3, 0], [[[148, 48], [164, 45], [180, 42]], 5, 3, 4], [[[150, 52], [166, 49], [180, 45]], 4, 3, 1], [[[149, 56], [164, 53], [179, 49]], 5, 3, 5], [[[152, 60], [164, 57], [178, 53]], 4, 3, 2], [[[147, 46], [164, 43], [180, 40.6]], 3, 4, 3, 1], [[[149, 50], [166, 47], [180, 43.6]], 3, 4, 0, 1], [[[147, 54], [166, 51], [180, 47]], 3, 4, 2, 1], [[[150, 58], [164, 55], [180, 51]], 3, 4, 6, 1]]) { dashes(wing, c, faint ? brown[4] : buff[4], on, off, k); if (!faint) dashes(wing, c.map(([x, y]) => [x, y + 1]), brown[1], on, off, k); }
  for (const c of [[[186, 40], [203, 39]], [[186, 44], [199, 42]], [[183, 49], [194, 46]], [[178, 55], [188, 50]]]) wing.line(c, '#83748a');
  wing.outline(line);
  p.put(wing);
  return p;
};
