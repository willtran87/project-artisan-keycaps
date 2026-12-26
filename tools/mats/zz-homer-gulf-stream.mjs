// After Winslow Homer's The Gulf Stream.
import { Pic, bands, checks, mix, shades, smooth } from './kit.mjs';

const deep = shades('#1f5a66'), green = shades('#3f978f'), foam = '#dfe9dc', sky = shades('#c9bd9a'), wood = shades('#b5713c'), hull = shades('#8fa7a4'), shark = shades('#5f7480'), skin = shades('#8a4f33'), cloth = shades('#d9d2bd'), ink = '#0c1a26';
const { sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, sky[4]);
  // Sky, with a long low cloud, a far ship on the left and a waterspout on the right.
  p.all(bands([sky[5], sky[4], sky[3]], (x, y) => y / 12 + sin(x / 17) * 0.12, { soft: 0.5 }));
  p.blob([[176, -4], [184, 1], [189, 6], [191, 12], [196, 12], [197, 6], [203, 1], [214, -4]], mix(shark[3], sky[3], 0.3));
  p.line([[20, 4], [20, 10]], shark[2]).line([[24, 5], [24, 10]], shark[2]).poly([[17, 5], [20, 4], [20, 9], [16, 9]], sky[6]).poly([[24, 5], [28, 9], [24, 9]], sky[6]).line([[16, 11], [28, 11]], ink);
  // The far sea, in long swells one behind the other.
  const swell = (y0, high, long, shift, c, lit, low) => p.all((x, y) => { const at = y0 - high * Math.abs(sin((x + shift) / long)) - (high / 3) * sin((x + shift) / (long * 0.37)); return y < at ? null : y < at + 1 ? lit : y < at + 4 ? c : low; });
  swell(13, 2, 13, 0, deep[4], green[5], deep[3]);
  swell(20, 4, 21, 9, green[3], green[5], deep[4]);
  // A breaking crest behind the boat.
  const crest = p.layer();
  for (const [x, y, r] of [[76, 22, 4], [82, 18, 5], [90, 16, 5], [98, 13, 5], [106, 15, 5], [114, 12, 5], [122, 14, 5], [130, 17, 4], [88, 23, 5], [98, 20, 6], [108, 20, 5], [118, 18, 5]]) crest.oval(x, y, r, r * 0.8, foam);
  crest.each((c, x, y) => (crest.has(x, y + 2) ? c : mix(green[5], foam, 0.35)));
  for (const c of [[[78, 21], [82, 18], [87, 19]], [[88, 23], [94, 17], [101, 18]], [[104, 21], [109, 16], [115, 17]], [[119, 18], [123, 14], [128, 16]]]) crest.curve(c, green[5]);
  p.put(crest);
  swell(34, 5, 26, 30, green[2], green[4], deep[3]);
  swell(47, 5, 31, 4, green[3], green[5], green[2]);
  swell(62, 6, 37, 20, deep[3], green[4], deep[2]);
  // Short bright marks along the backs of the swells.
  for (const [x, y, l] of [[8, 30, 9], [22, 27, 7], [30, 33, 11], [6, 52, 12], [26, 46, 9], [48, 56, 10], [40, 40, 8], [166, 30, 12], [186, 26, 9], [206, 33, 11], [172, 42, 9], [196, 47, 13], [216, 44, 8], [164, 56, 10], [184, 61, 12], [212, 58, 10], [174, 70, 9], [200, 73, 8], [150, 25, 8], [54, 22, 9], [18, 19, 7], [218, 20, 8]]) { p.line([[x, y], [x + l, y]], green[5]); p.line([[x + 3, y + 1], [x + l + 2, y + 1]], green[4]); }

  // The boat, leaning towards us on its side. First the hull we see from outside.
  const boat = p.layer();
  boat.poly([[74, 46], [66, 42], [64, 40], [72, 41], [80, 44], [154, 44], [160, 48], [156, 58], [148, 68], [136, 76], [126, 78], [96, 74], [82, 70], [76, 60]], hull[4]);
  boat.poly([[128, 78], [132, 66], [146, 54], [160, 48], [156, 58], [148, 68], [138, 76]], hull[2]);
  boat.poly([[82, 70], [96, 74], [126, 78], [130, 70], [104, 70], [86, 66]], '#e9e6da');
  boat.poly([[118, 77], [126, 78], [128, 75], [122, 75]], '#c8452f');
  // The deck.
  boat.poly([[76, 47], [92, 42], [152, 44], [156, 47], [144, 54], [132, 64], [126, 70], [104, 69], [88, 66], [80, 58]], wood[4]);
  for (const [a, b] of [[[98, 45], [90, 65]], [[126, 45], [112, 68]], [[138, 46], [122, 68]], [[150, 47], [130, 62]]]) boat.line([a, b], wood[3]);
  boat.line([[156, 48], [145, 55], [133, 65], [127, 71], [104, 71], [88, 68]], ink).line([[155, 47], [144, 54], [132, 64], [126, 70], [104, 70], [88, 67]], wood[5]);
  // The cabin hatch, and the stump of the mast with a sail heaped behind it.
  boat.poly([[84, 57], [92, 46], [116, 43], [120, 48], [106, 62], [98, 66], [88, 64]], wood[2]);
  boat.poly([[84, 57], [92, 46], [114, 43], [102, 56], [96, 64]], '#a4523a').poly([[86, 56], [92, 48], [98, 47], [92, 57]], '#5d2a2c').poly([[95, 55], [100, 47], [106, 46], [99, 56]], '#5d2a2c');
  boat.poly([[100, 60], [106, 52], [116, 47], [118, 50], [108, 62], [101, 66]], ink);
  boat.blob([[84, 44], [92, 38], [104, 36], [112, 39], [108, 43], [94, 45]], cloth[5]).curve([[88, 43], [96, 39], [106, 39]], cloth[3]).curve([[94, 44], [102, 41], [109, 41]], cloth[3]);
  boat.outline(ink);
  p.put(boat);
  p.line([[62, 39], [80, 46]], ink, 4).line([[62, 39], [80, 46]], wood[4], 2.4);
  // Rope over the side, and stalks of sugar cane loose on the deck.
  p.curve([[78, 58], [70, 66], [58, 71], [48, 70]], ink).curve([[80, 50], [76, 58], [82, 64], [88, 60]], cloth[4]);
  for (const c of [[[112, 66], [116, 56], [124, 50]], [[108, 66], [111, 57], [110, 50]], [[116, 67], [122, 60], [130, 57]], [[104, 68], [112, 64], [120, 64]]]) p.curve(c, '#6fa04a').dots([c[2]], '#b9d873');

  // The man, propped on one arm, looking away over his shoulder.
  const man = p.layer();
  man.blob([[118, 53], [122, 48], [128, 45], [136, 45], [138, 50], [134, 57], [128, 58], [122, 57]], cloth[4]);           // trousers, pale and worn
  man.line([[118, 55], [113, 59], [110, 54]], skin[4], 3).line([[128, 58], [126, 61], [130, 62]], skin[4], 3);               // bare feet
  man.poly([[133, 38], [137, 36], [142, 36], [146, 39], [145, 44], [144, 49], [136, 49], [135, 44]], skin[4]);
  man.line([[134, 38], [130, 42], [124, 47]], skin[4], 3).line([[145, 39], [146, 44], [143, 49]], skin[4], 2.6);
  man.oval(141, 32.5, 2.7, 3.4, skin[4]).rect(140, 35, 3, 2, skin[4]);
  man.outline(ink);
  man.poly([[141, 40], [146, 40], [144, 49], [140, 49]], skin[3]).curve([[137, 40], [140, 42], [143, 40]], skin[3]).curve([[138, 45], [141, 46]], skin[2]).line([[131, 43], [126, 47]], skin[3]);
  man.rect(139, 29, 4, 1, ink).rect(138, 30, 3, 2, ink).rect(138, 32, 1, 2, ink).dot(142, 32, ink).rect(140, 35, 2, 1, skin[2]);
  man.dots([[134, 37], [135, 37], [133, 38], [137, 38], [138, 38], [144, 37], [142, 34], [143, 33]], skin[6]);
  for (const c of [[[121, 55], [126, 48]], [[126, 57], [131, 47]], [[131, 57], [136, 48]]]) man.line(c, cloth[2]);
  p.put(man);

  // The near sea, black-green and steep, closing in from both sides.
  const near = (points, c, lit) => { const l = p.layer(); l.poly([...smooth(points), [points.at(-1)[0], 130], [points[0][0], 130]], c); p.put(l); p.curve(points, lit); };
  near([[-6, 68], [8, 64], [22, 60], [34, 63], [44, 72], [58, 77], [76, 76], [96, 80], [120, 82], [142, 80], [156, 84], [170, 86], [184, 80], [198, 86], [214, 84], [236, 78]], deep[1], deep[4]);
  // White water where the hull and the sharks cut it.
  p.curve([[66, 76], [76, 72], [88, 74], [100, 76], [112, 79]], foam, [1, 3, 3, 1]).curve([[150, 74], [156, 70], [164, 72], [170, 76]], foam, [1, 3, 1]).curve([[36, 78], [44, 76], [52, 78]], green[5], 2);

  // Sharks. One rolls towards us with its mouth open.
  const big = p.layer();
  big.blob([[88, 84], [98, 80], [112, 79], [126, 84], [138, 92], [128, 97], [114, 98], [100, 94], [92, 89]], shark[4]);
  big.blob([[96, 88], [106, 88], [118, 94], [128, 97], [112, 99], [100, 95]], shark[6]);
  big.poly([[112, 80], [118, 73], [122, 83]], shark[3]).poly([[134, 90], [146, 84], [142, 93], [148, 100], [134, 95]], shark[3]);
  big.outline(ink);
  big.blob([[93, 88], [102, 87], [111, 91], [104, 95], [97, 93]], '#7c1f2b').line([[94, 88], [102, 87], [110, 90]], '#ffffff').dots([[97, 93], [99, 94], [101, 94], [103, 94]], '#ffffff').rect(105, 83, 2, 2, ink);
  p.put(big);
  const fin = (points, lit) => { const l = p.layer(); l.poly(points, shark[3]).poly(lit, shark[5]); l.outline(ink); p.put(l); };
  fin([[40, 74], [42, 64], [47, 55], [49, 64], [54, 74]], [[42, 72], [44, 63], [47, 57], [46, 66], [46, 74]]);
  fin([[56, 90], [57, 80], [62, 86], [66, 92]], [[57, 90], [58, 82], [60, 86], [60, 90]]);
  fin([[143, 86], [148, 74], [152, 80], [153, 87]], [[145, 86], [148, 77], [149, 82], [148, 86]]);
  // Another turns away on the right, and only its long tail stands out of the water.
  const tail = p.layer();
  tail.poly(smooth([[213, 66], [214, 76], [213, 86], [211, 93], [216, 98], [221, 103], [212, 101], [205, 97], [196, 98], [184, 102], [193, 95], [203, 91], [208, 84], [211, 75]], true), shark[4]);
  tail.each((c, x, y) => (tail.has(x + 2, y) && !tail.has(x - 2, y) ? shark[6] : c));
  tail.outline(ink); p.put(tail);

  // The front wave, with long curved marks and the red weed Homer put in the water.
  near([[-6, 88], [14, 84], [30, 88], [48, 96], [70, 100], [94, 103], [122, 104], [150, 98], [172, 96], [190, 104], [212, 108], [236, 100]], deep[0], deep[3]);
  p.all((x, y) => (p.get(x, y) === deep[0] && y > 104 + 4 * sin(x / 23) ? checks(ink, deep[0])(x, y) : null)); p.all((x, y) => (p.get(x, y) === deep[0] && y > 108 + 3 * sin(x / 19) ? ink : null));
  for (const [x, y, l] of [[4, 94, 14], [24, 97, 12], [50, 104, 15], [80, 108, 14], [126, 109, 16], [156, 103, 12], [180, 109, 12], [218, 107, 10], [8, 74, 10], [22, 70, 9], [164, 91, 11], [70, 86, 9]]) { p.curve([[x, y + 1], [x + l * 0.4, y - 1], [x + l, y]], deep[4]); p.line([[x + 4, y + 2], [x + l + 3, y + 2]], deep[2]); }
  for (const [x, y, l] of [[40, 100, 8], [66, 105, 9], [172, 100, 8], [14, 79, 7], [214, 90, 0], [148, 106, 7], [200, 111, 8]]) if (l) p.curve([[x, y], [x + l / 2, y - 1], [x + l, y]], '#b0482c');
  return p;
};
