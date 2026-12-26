// After Kuniyoshi's Takiyasha the Witch and the Skeleton Spectre.
import { Pic, hash, shades, smooth } from './kit.mjs';

const ink = '#1b141c', bone = '#f6e9c4', bone2 = '#d3c2a4', bone3 = '#948693', deep = '#4a3f4c';
const straw = shades('#c4b27c'), blue = shades('#2f74ab'), sky = shades('#78b2d6'), red = shades('#e2502a'), robe = shades('#f0cba6'), grey = shades('#91867f'), skin = '#fbeedb', flesh = '#eebb9c', hair = '#30252f', gold = '#e0b95c';

/** One bone on its own layer: a thick line, or a shape, with its shadow along the lower side and a dark edge. */
function part(p, draw, lower = bone2) { const l = p.layer(); draw(l); if (lower) l.rim(null, (c) => (c === bone ? lower : c)); l.outline(ink); p.put(l); }
const rib = (p, points, wide, c = bone, lower = bone2) => part(p, (l) => l.curve(points, c, wide), lower);
/** A shape with a dark edge. */
function shape(p, points, c, more) { const l = p.layer(); l.blob(points, c); more?.(l, (x, y) => l.has(x, y)); l.outline(ink); p.put(l); }
/** The top of the print is inked darker, in steps. */
const dusk = (l) => l.each((c, x, y) => { const at = [bone, bone2, bone3, deep], k = y < 2 || (y < 4 && (x + y) & 1) ? 2 : y < 7 || (y < 9 && (x + y) & 1) ? 1 : 0; return c === ink ? c : at[Math.min(3, at.indexOf(c) + k)]; });
/** Torn blind: bundles of straw between two curved edges. */
function blind(p, top, low, n) {
  const at = (line, t) => { const k = t * (line.length - 1), i = Math.min(line.length - 2, Math.floor(k)); return [0, 1].map((j) => line[i][j] + (line[i + 1][j] - line[i][j]) * (k - i)); };
  const strand = (s) => Array.from({ length: 13 }, (_, k) => { const [a, b] = [at(top, k / 12), at(low, k / 12)]; return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; });
  p.poly([...strand(0), ...strand(1).reverse()], straw[3]);
  for (let i = 0; i <= n; i++) p.line(strand(i / n), [straw[2], straw[4], straw[3], straw[5], straw[1], straw[4], straw[3]][i % 7]);
}
/** A blue ribbon of brocade on the blind, with dark flowers. */
const ribbon = (p, points, flowers) => shape(p, points, blue[3], (l, on) => { for (const [x, y] of flowers) { l.oval(x, y, 2.4, 2, (u, v) => (on(u, v) ? blue[1] : null)); l.dot(x, y, blue[4]); } });

export default (w, h) => {
  const p = new Pic(w, h, ink);
  // The floor: grey boards in the dark, running down to the right, and one long sill going up.
  p.poly([[0, 90], [60, 92], [w, 104], [w, h], [0, h]], '#2c232b');
  for (let i = -4; i < 12; i++) { const y = 82 + i * 8; p.line([[0, y], [w, y + 42]], (x, v) => (v > (x < 60 ? 92 : 97) ? grey[2] : null), 2); p.line([[0, y + 4], [w, y + 46]], (x, v) => (v > (x < 60 ? 92 : 97) ? grey[1] : null)); }
  p.poly([[0, 100], [66, 92], [92, 92], [0, 114]], '#2c232b');
  for (const k of [0, 5, 9]) p.line([[0, 100 + k], [84, 90 + k * 0.4]], k === 5 ? grey[1] : grey[2], k ? 1 : 2);

  // The room at the left: a grey wall, and the black lattice with its torn lower edge.
  p.rect(0, 0, 58, 66, grey[4]);
  p.poly([[0, 61], [58, 61], [58, 92], [0, 92]], ink);
  // The curtain of brocade behind the princess.
  shape(p, [[23, 34], [30, 24], [40, 20], [50, 20], [55, 34], [58, 56], [58, 72], [40, 74], [24, 60]], red[4]);
  p.poly([[41, 20], [48, 20], [48, 31], [41, 31]], blue[3]).poly([[30, 24], [39, 20], [39, 32], [30, 32]], robe[3]);
  p.poly([[52, 42], [58, 40], [58, 66], [52, 64]], sky[4]);
  for (const [x, y] of [[26, 33], [47, 36], [50, 41], [47, 47], [50, 53], [34, 27]]) p.dots([[x, y], [x + 1, y - 1], [x + 2, y], [x + 1, y + 1]], gold);
  for (const [x, y] of [[55, 47], [55, 57]]) { p.oval(x, y, 2, 2, blue[1]); p.dot(x, y, red[4]); }
  for (let x = 0; x < 58; x++) for (let y = 0; y < 44; y++) { const edge = (x < 17 ? 41 : x < 24 ? 35 : x < 30 ? 30 : x < 42 ? 21 : x < 50 ? 19 : 41) + Math.round(hash(x >> 1, 7, 0, 3) * 4 - 2); if (y < edge && !(x % 4 > 1 && y % 4 > 1)) p.dot(x, y, ink); else if (y < edge) p.dot(x, y, x > 41 && y > 18 ? p.get(x, y) : grey[y < 8 ? 2 : 4]); }

  // The post in the middle, and the blind that hangs torn on both sides of it.
  p.rect(58, 0, 32, 97, ink);
  for (const [x, c] of [[61, grey[1]], [64, grey[2]], [66, grey[2]], [70, grey[1]], [74, grey[2]], [78, grey[1]], [81, grey[2]], [84, grey[2]]]) p.line([[x, 0], [x, 97]], c);
  blind(p, [[50, -2], [60, 14], [68, 28], [70, 42], [66, 62], [58, 86]], [[88, -2], [84, 14], [81, 28], [81, 42], [86, 64], [90, 92]], 15);
  p.poly([[70, 97], [77, 62], [80, 97]], ink).poly([[60, 97], [66, 80], [68, 97]], ink);
  ribbon(p, [[64, -2], [71, -2], [69, 10], [68, 20], [64, 25], [62, 18], [64, 8]], [[67, 3], [65, 17]]);
  ribbon(p, [[80, 10], [85, 6], [86, 18], [82, 24], [79, 30], [77, 20]], [[82, 15]]);

  // The skeleton, from the back to the front: hips, spine, ribs, neck, arm.
  const s = p.layer();
  part(s, (l) => { l.blob([[166, 98], [172, 92], [182, 91], [190, 95], [204, 93], [212, 91], [222, 88], [232, 91], [240, 98], [250, 108], [180, 108]], bone); l.oval(209, 99, 5, 3, bone3); l.curve([[220, 95], [223, 99], [229, 101]], bone3, 2.4); });
  for (const [x, y] of [[247, 75], [251, 82], [255, 89], [259, 96]]) part(s, (l) => l.blob([[x - 3, y - 3], [x + 4, y - 4], [x + 7, y], [x + 3, y + 3], [x - 2, y + 4]], bone));
  for (const [x, y, k] of [[246, 101, 9], [243, 94, 9], [240, 87, 8.6], [237, 80, 8.4], [233, 73, 8], [229, 66, 7.6], [225, 60, 7]]) part(s, (l) => { l.oval(x, y, k, 3.4, bone, 0.1 - 0.35); l.oval(x + 1, y + 1.6, k * 0.5, 1, bone2, -0.25); });
  // The far halves of the right-hand ribs, in shadow, then the near halves, the upper ones in front.
  const far = [[[238, 34], [246, 31], [254, 31]], [[228, 29], [238, 24], [246, 22]], [[214, 26], [226, 18], [238, 14]], [[202, 25], [214, 14], [226, 8]], [[246, 44], [254, 41], [262, 42]], [[196, 16], [204, 7], [210, -2]], [[190, 14], [195, 5], [201, -2]], [[238, 57], [252, 52], [264, 51]], [[246, 64], [256, 60], [264, 60]]];
  for (const r of far) rib(s, r, 3, bone2, bone3);
  const near = [
    [[250, 70], [258, 71], [268, 70]], [[240, 63], [252, 64], [270, 59]], [[232, 56], [248, 57], [262, 53], [267, 45], [262, 40]], [[214, 50], [234, 50], [250, 46], [258, 38], [255, 31], [249, 29]],
    [[210, 44], [230, 42], [244, 37], [251, 28], [248, 22], [242, 21]], [[204, 38], [222, 35], [236, 29], [244, 20], [241, 14], [235, 14]], [[202, 32], [218, 28], [230, 21], [236, 12], [231, 7], [224, 8]],
    [[198, 27], [212, 23], [221, 14], [225, 4], [222, -4]], [[194, 21], [204, 15], [211, 6], [214, -4]], [[190, 15], [198, 8], [203, -3]],
  ];
  for (const r of near) rib(s, r, r === near[0] || r === near[1] ? 4 : [4, 5, 5.4, 5.4, 4]);
  rib(s, [[211, 54], [222, 54], [232, 59], [241, 66], [248, 74], [256, 79], [268, 81]], 3.4);
  // The ribs of his other side, hanging down like the staves of a cage.
  for (const r of [[[209, 72], [206, 80], [199, 86]], [[205, 62], [202, 74], [194, 80]], [[199, 60], [195, 72], [197, 84], [204, 92]], [[194, 60], [189, 71], [190, 80], [195, 86]], [[188, 56], [184, 66], [184, 73], [189, 81]], [[183, 55], [181, 64], [174, 69]], [[178, 50], [175, 59], [166, 63]], [[172, 48], [167, 56], [157, 57]], [[163, 48], [155, 52], [147, 47]]]) rib(s, r, [3.4, 5, 5, 4]);
  // Gristle between the ribs and the breastbone.
  for (const [x, y] of [[196, 24], [200, 30], [204, 36], [208, 43]]) part(s, (l) => l.oval(x, y, 4, 2.2, bone3, -0.3), null);
  for (const [x, y] of [[172, 46], [178, 48], [184, 51], [191, 54]]) part(s, (l) => l.oval(x, y, 1.8, 3.6, bone3, 0.2), null);
  part(s, (l) => { l.blob([[176, 28], [184, 32], [194, 42], [203, 54], [206, 60], [196, 57], [186, 48], [174, 42], [164, 41], [166, 32]], bone); l.blob([[180, 34], [188, 41], [198, 53], [188, 46], [178, 40]], bone2); });
  // The shoulder blade.
  part(s, (l) => { l.blob([[154, 10], [157, -4], [184, -4], [186, 14], [184, 28], [172, 32], [156, 30], [151, 20]], bone); l.blob([[156, 15], [166, 20], [171, 27], [158, 28], [154, 22]], bone2); l.curve([[156, 6], [160, 13], [168, 18], [172, 22], [170, 28]], ink); l.curve([[163, -2], [164, 6], [169, 11], [174, 13]], ink); });
  // The neck: seven bones, each with a spike.
  for (const [x, y] of [[142, 26], [149, 25], [156, 24]]) part(s, (l) => l.poly([[x, y - 5], [x + 4, y + 1], [x + 4, y + 7], [x - 2, y + 7]], bone));
  for (let i = 6; i >= 0; i--) { const x = 137 + i * 5; part(s, (l) => { l.blob([[x - 2, 31 - (i > 3)], [x + 3, 30], [x + 4, 35], [x + 5, 41], [x, 42], [x - 1, 36]], bone); l.line([[x + 2, 34], [x + 3, 39]], bone2, 2); }); }
  // The arm he leans on, behind the fighters.
  part(s, (l) => { l.blob([[140, 46], [145, 43], [151, 47], [152, 58], [152, 70], [154, 86], [147, 86], [146, 70], [143, 56]], bone); l.blob([[142, 47], [147, 48], [150, 57], [147, 60], [144, 54]], bone2); l.line([[147, 62], [148, 84]], bone2, 2); });
  // The near arm: from the shoulder to the elbow, and down behind the blind.
  part(s, (l) => l.curve([[215, 74], [207, 86], [192, 98]], bone, [6, 4, 4])); part(s, (l) => l.curve([[219, 74], [212, 88], [200, 102]], bone, [7, 4.4, 4]));
  part(s, (l) => { l.poly([[168, -3], [180, -3], [192, 21], [202, 37], [206, 48], [213, 59], [220, 66], [226, 70], [225, 75], [218, 78], [210, 74], [207, 62], [202, 50], [192, 37], [180, 22], [172, 16]], bone); l.curve([[204, 42], [208, 54], [214, 64]], bone2, 2); l.oval(212, 73, 2.4, 2, bone2); });
  dusk(s);
  p.put(s);

  // The rest of the blind: torn off the post, under his hand and away to the right.
  blind(p, [[86, 40], [100, 52], [116, 66], [134, 78], [152, 86], [180, 95], [220, 102], [266, 103]], [[86, 78], [100, 84], [120, 92], [140, 98], [156, 104], [184, 114], [220, 124], [266, 128]], 26);
  ribbon(p, [[84, 38], [90, 42], [94, 52], [92, 64], [90, 78], [84, 80]], [[89, 49], [88, 64]]);
  ribbon(p, [[112, 63], [118, 66], [124, 74], [122, 80], [116, 74]], [[118, 71]]);
  ribbon(p, [[178, 97], [190, 99], [186, 106], [182, 111], [174, 112], [178, 104]], [[182, 102]]);
  ribbon(p, [[212, 103], [224, 104], [218, 111], [214, 119], [204, 121], [210, 113]], [[215, 108], [211, 116]]);
  ribbon(p, [[242, 105], [250, 106], [247, 113], [250, 121], [248, 128], [241, 126], [243, 117], [240, 111]], [[245, 109], [246, 121]]);

  // His fingers, hooked over the edge of the blind.
  for (const f of [[[111, 54], [109, 58], [111, 64]], [[104, 49], [102, 56], [104, 63]], [[98, 45], [95, 54], [98, 63]], [[92, 43], [89, 51], [92, 60]]]) part(p, (l) => { l.line(f, bone, 2); for (const [x, y] of f.slice(0, 2)) l.oval(x, y, 1.5, 1.2, bone); l.dot(f[2][0], f[2][1] + 1, bone); });
  // A blue sleeve on the floor by the post.
  shape(p, [[72, 101], [80, 97], [90, 97], [90, 107], [80, 108], [73, 105]], sky[4], (l) => l.curve([[77, 105], [81, 102], [87, 101]], blue[4]));
  skull(p); princess(p);
  // Straw swept across her train.
  blind(p, [[70, 58], [60, 72], [46, 88], [24, 101]], [[70, 78], [62, 87], [48, 95], [24, 103]], 6);
  fighter(p); crouching(p);
  return p;
};

function skull(p) {
  part(p, (l) => {
    l.poly(smooth([[120, -1], [126, 1], [130, 4], [133, 9], [134, 14], [135, 20], [137, 26], [136, 32], [140, 38], [140, 42], [136, 46], [135, 52], [136, 58], [135, 63], [131, 68], [126, 68], [124, 66], [119, 65], [117, 61], [115, 52], [112, 48], [108, 50], [104, 49], [102, 45], [100, 41], [99, 37], [96, 33], [94, 28], [94, 23], [96, 16], [100, 10], [106, 5], [113, 1]], true), bone);
    // The hollow of the temple, and the arch of bone that runs back over the ear.
    l.poly([[116, 14], [119, 17], [124, 19], [127, 18], [131, 11], [129, 19], [128, 25], [125, 29], [122, 26], [116, 27], [113, 24], [114, 19]], bone2);
    l.line([[113, 24], [116, 27], [122, 26], [125, 29], [128, 25], [128, 19]], bone3, 1.6); l.curve([[132, 10], [129, 18], [128, 25], [125, 29], [122, 26]], ink);
    l.curve([[131, 23], [129, 28], [131, 34]], ink, [1, 3, 2]); l.curve([[134, 27], [133, 33], [135, 37]], bone3, 1.6);
    // Eyes: deep round holes with something pale still in them.
    for (const [x, y, a, b, r] of [[118.5, 34, 7, 5.6, 0], [106, 42.5, 5, 5.6, -0.3]]) { l.oval(x, y, a, b, ink, r); l.oval(x - 1, y + 0.6, a - 2, b - 1.6, bone3, r); l.oval(x - 2, y + 1.4, a - 4.2, b - 3.2, bone, r); }
    l.curve([[109, 34], [111, 29], [116, 26]], bone3); l.curve([[100, 38], [103, 35], [108, 35]], bone3);
    // The nose, the cheek and the gap behind it.
    l.poly([[112, 44], [115, 47], [116, 51], [113, 48]], ink).poly([[116, 42], [119, 45], [120, 49], [117, 47]], ink);
    l.curve([[121, 43], [127, 41], [133, 37]], bone3); l.poly([[131, 42], [134, 44], [134, 50], [130, 48], [127, 50], [128, 46]], ink);
    // The open mouth with its two rows of teeth.
    l.poly([[115, 55], [124, 53], [131, 48], [134, 52], [129, 58], [122, 61], [116, 61]], ink);
    const teeth = (line, high) => { const row = p.layer(); row.curve(line, bone, high); row.each((c, x, y) => (x % 3 === 0 ? bone3 : c)); l.put(row); };
    teeth([[116, 53], [120, 54.4], [125, 53], [131, 48.6]], [3, 4, 3.4, 2]); teeth([[119, 61.4], [123, 61], [128, 58.4], [133, 53]], [3, 3, 3, 2]);
    l.oval(130, 64, 1, 1, bone3); dusk(l);
  });
}

/** Takiyasha, reading the spell from her scroll. */
function princess(p) {
  // Her train on the floor at both sides, and the red trousers.
  shape(p, [[-4, 64], [8, 61], [16, 60], [15, 76], [6, 84], [-4, 90]], robe[3], (l) => { l.poly([[-4, 78], [10, 72], [16, 72], [6, 86], [-4, 92]], blue[1]); for (const [x, y] of [[7, 67], [0, 82], [7, 78]]) { l.oval(x, y, 2.4, 2.4, blue[3]); l.dot(x, y, gold); } l.line([[-4, 78], [10, 72]], red[4]); });
  shape(p, [[38, 84], [52, 84], [60, 88], [63, 94], [56, 97], [44, 97]], blue[1], (l) => { l.line([[46, 88], [60, 89]], red[4], 2); l.line([[44, 93], [62, 93]], blue[3]); });
  shape(p, [[26, 56], [36, 58], [37, 78], [43, 93], [36, 97], [28, 92], [20, 93], [14, 89], [5, 91], [4, 85], [14, 74]], red[4], (l) => { for (const c of [[[27, 66], [22, 78], [13, 88]], [[30, 66], [27, 80], [26, 91]], [[34, 66], [34, 82], [38, 95]]]) l.curve(c, red[2]); });
  // The pale robe with its two long sleeves.
  shape(p, [[34, 36], [44, 38], [49, 46], [50, 54], [47, 62], [50, 76], [48, 87], [42, 89], [37, 84], [37, 70], [38, 58], [30, 56], [24, 56], [21, 68], [19, 79], [14, 80], [11, 74], [14, 62], [19, 53], [19, 44], [24, 39]], robe[5], (l) => {
    l.poly([[38, 66], [42, 64], [42, 86], [38, 82]], grey[5]).poly([[13, 64], [17, 58], [17, 79], [12, 76]], grey[5]);
    for (const c of [[[44, 48], [43, 62], [45, 84]], [[24, 42], [31, 44], [36, 52]], [[21, 56], [18, 68], [19, 76]], [[42, 64], [42, 86]], [[17, 58], [17, 78]]]) l.curve(c, robe[3]);
    l.poly([[29, 38], [33, 37], [38, 45], [35, 46]], blue[1]).line([[29, 38], [34, 46]], red[4]);
  });
  for (const c of [[[27, 50], [31, 52], [27, 68], [22, 78], [20, 74], [24, 62]], [[31, 52], [36, 54], [37, 74], [34, 78], [30, 70]]]) shape(p, c, sky[4], (l) => l.curve([[c[1][0] - 1, 56], [(c[2][0] + c[4][0]) / 2, 72]], blue[4]));
  // The scroll in both hands.
  shape(p, [[25, 45], [38, 48], [38, 52], [27, 51]], blue[1]);
  { const l = p.layer(); l.poly([[13, 45], [20, 43], [29, 50], [38, 54], [32, 59], [24, 57], [18, 52]], bone); l.poly([[13, 45], [20, 43], [27, 49], [20, 53]], gold); for (const [x, y] of [[25, 53], [28, 52], [27, 55], [30, 54], [30, 57], [33, 55]]) l.rect(x, y, 2, 1, grey[2]); l.outline(ink); p.put(l); }
  p.rect(18, 41, 3, 3, skin).rect(37, 53, 4, 3, skin).rect(21, 40, 1, 4, red[4]).rect(41, 52, 1, 5, red[4]);
  const l = p.layer();
  l.stamp(32, 27, `
.......kkkkkkk....
.....kkkkkkkkkkk..
....kkkkkkkkkkkkk.
.kkkkkkwwwwwkkkkk.
kkkkkkwwwwwwwwkkk.
kkkkkkwwwwwwwwwkk.
kkkkkkweewwweewkk.
.kkkkwwwwwwwwwwk..
..kkkwwwwwwwwwk...
...kk.wwwrrwwwk...
...kk..wwwwww.kk..
....k...wwww..kk..`, { k: hair, w: skin, e: ink, r: red[2] });
  l.outline(ink); p.put(l); p.line([[36, 27], [42, 25]], gold); p.line([[44, 39], [44, 46]], hair, 2);
}

/** Mitsukuni, half kneeling, with one hand on his sword. */
function fighter(p) {
  const crest = (l, on, x, y, r) => { const c = (k) => (u, v) => (on(u, v) ? k : null); l.oval(x, y, r, r, c(gold)); l.oval(x, y, r - 1.4, r - 1.4, c(grey[2])); l.dots([[x, y - 1], [x, y + 1], [x - 1, y], [x + 1, y]], c(sky[6])); };
  shape(p, [[89, 92], [100, 88], [122, 88], [128, 95], [132, 104], [128, 110], [114, 111], [110, 106], [102, 107], [98, 111], [90, 109], [87, 102]], blue[4], (l, on) => { for (const c of [[[104, 92], [100, 101], [90, 100]], [[110, 92], [112, 100], [110, 105]], [[118, 94], [124, 102], [126, 109]]]) l.curve(c, blue[1]); for (const [x, y, r] of [[93, 105, 4], [105, 99, 3.6], [118, 97, 4.2], [119, 107, 4.2], [129, 102, 3.4]]) crest(l, on, x, y, r); });
  shape(p, [[99, 103], [108, 101], [109, 105], [100, 107]], deep); shape(p, [[109, 102], [112, 103], [115, 108], [110, 107]], sky[4]);
  shape(p, [[88, 93], [96, 87], [108, 86], [120, 86], [126, 91], [125, 95], [118, 95], [108, 91], [99, 94], [92, 97]], grey[5], (l, on) => { for (const y of [89, 92]) l.curve([[88, y + 3], [98, y], [108, y - 1], [126, y + 2]], (u, v) => (on(u, v) ? grey[2] : null)); });
  shape(p, [[100, 73], [109, 72], [118, 73], [124, 77], [127, 83], [120, 86], [104, 87], [99, 86], [94, 89], [91, 84], [94, 77]], grey[4], (l) => { l.curve([[96, 78], [100, 82], [99, 87]], grey[1]); l.curve([[111, 75], [110, 81], [111, 86]], grey[2]); l.curve([[119, 77], [117, 82]], grey[2]); l.oval(114, 77, 1.4, 1.4, grey[5]); l.poly([[101, 75], [109, 75], [105, 83]], red[4]); l.poly([[103, 75], [108, 75], [105, 79]], skin); l.line([[100, 74], [105, 84], [110, 75]], blue[3]); });
  shape(p, [[95, 82], [101, 80], [104, 83], [100, 86], [96, 87]], deep); shape(p, [[120, 77], [125, 79], [128, 84], [124, 86], [119, 82]], deep);
  p.line([[94, 82], [96, 88]], red[4]).line([[119, 77], [118, 83]], red[4]);
  // The two swords, the long one in its red scabbard.
  { const l = p.layer(); l.line([[104, 82], [117, 85]], gold, 2); l.line([[118, 86], [160, 89]], red[4], 2); l.rect(117, 83, 2, 5, gold); l.line([[101, 97], [109, 90]], gold, 2); l.outline(ink); p.put(l); for (const [x, y] of [[108, 83], [111, 84], [114, 84]]) p.dot(x, y, deep); }
  shape(p, [[103, 81], [106, 81], [107, 84], [104, 85]], skin); shape(p, [[126, 84], [130, 84], [130, 88], [126, 88]], skin);
  const l = p.layer();
  l.stamp(95, 65, `
.......kkkkkkk....
..kk.kkkkkkkkkk...
.kkkwkkkkkwwwwkk..
.kkkwkkkkwwwwwww..
..kk.kkkkwkkwwkkw.
.....kkkkwwekwewk.
.....kkkwwwwwwwww.
......kkwwwwwwwwww
......kwwwwwwwwww.
.......wwwwrrrw...
.......wwwwwwwr...
........wwwwww....`, { k: hair, w: skin, e: ink, r: red[2] });
  l.outline(ink); p.put(l);
}

/** The other man, down on his hands with the scabbard across his back. */
function crouching(p) {
  shape(p, [[166, 108], [171, 107], [171, 119], [167, 119]], deep); shape(p, [[166, 118], [171, 117], [177, 124], [174, 128], [168, 124]], flesh);
  shape(p, [[150, 98], [160, 97], [168, 93], [173, 98], [175, 107], [168, 111], [162, 113], [154, 109]], sky[6], (l, on) => { for (let k = 0; k < 7; k++) { l.line([[146 + k * 6, 92], [152 + k * 6, 114]], (u, v) => (on(u, v) ? blue[3] : null), 2); l.line([[148, 96 + k * 6], [178, 88 + k * 6]], (u, v) => (on(u, v) ? blue[3] : null), 1); } });
  shape(p, [[129, 88], [134, 84], [144, 82], [154, 83], [163, 86], [169, 92], [168, 96], [160, 99], [154, 103], [148, 100], [136, 96]], robe[5], (l, on) => { for (const [x, y] of [[150, 86], [156, 92], [162, 90], [152, 96], [148, 92], [158, 97], [132, 88]]) l.dots([[x, y], [x + 1, y + 1], [x + 2, y]], robe[3]); });
  { const l = p.layer(); l.line([[130, 87], [160, 89]], red[4], 2); l.outline(ink); p.put(l); }
  shape(p, [[131, 90], [144, 89], [151, 92], [151, 100], [146, 105], [140, 100], [134, 103], [129, 99]], red[4], (l) => { for (const [x, y] of [[133, 96], [147, 95]]) { l.oval(x, y, 2.4, 2.4, blue[3]); l.dots([[x, y], [x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]], bone); } l.curve([[141, 98], [144, 102]], red[2]); });
  shape(p, [[132, 101], [137, 101], [139, 107], [135, 109]], deep); shape(p, [[142, 102], [146, 104], [143, 108], [139, 108]], deep);
  shape(p, [[132, 108], [137, 107], [144, 107], [144, 111], [133, 112]], flesh, (l) => l.line([[138, 107], [138, 112]], ink));
  const l = p.layer();
  l.stamp(133, 81, `
......kkkkkk...
.....kkkkkkkk..
......kkkkkk...
.....kkkkkkkk..
...kkkkkkkkkkk.
..kkkkkkkkkkkk.
..kkfffkkkkkkk.
.kkfffffffkkkk.
.kfeeffeeffkkk.
.kffeffefffkk..
..ffffffffffk..
..ffffffffff...
..frrrrfffff...
...ffffffff....
....fffff......`, { k: hair, f: flesh, e: ink, r: ink });
  l.outline(ink); p.put(l);
  { const s = p.layer(); s.line([[136, 124], [166, 118]], red[4], 2); s.line([[130, 125], [135, 124]], blue[4], 3); s.outline(ink); p.put(s); }
}
