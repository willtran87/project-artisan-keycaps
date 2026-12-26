// Our own: an iceberg with a hole in it, a ship that goes through, and penguins who judge the dives.
import { Pic, bands, shades } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A small red ship passing through an arch in an iceberg, and penguins lining up to dive off a floe.';

const ice = ['#1d4f75', '#2a6a93', '#5289ab', '#76a3bd', '#9ab2c3', '#bccdd8', '#d5dde2', '#ecf2f4', '#ffffff'], ink = '#12324c', glow = '#7cc4cf', red = shades('#cf5a43'), coat = '#1c2b3d', beak = '#eda24b';
const { sin } = Math;

const STAND = `
....iiii....
...icccci...
..icccccci..
..ibccccbi..
..iwbccbwi..
..iwwoowwi..
..icwwwwci..
.iccwwwwcci.
.icwwwwwwci.
icciwwwwicci
icciwwwwicci
.iiiwwwwiii.
...iwwwwi...
...iwwwwi...
...iooooi...
....iiii....`;
const TURN = `
...iiii.....
..icccci....
.icccccci...
oocbccccci..
.iiwwcccci..
..iwwwccci..
..iwwwwccci.
.iwwwwwccci.
.iwwwwciicci
.iwwwwcicci.
.iwwwwwcii..
.iwwwwwci...
..iwwwcci...
..iwwwcii...
..iooiooi...
...ii.ii....`;
const DIVE = `
.......iiii.......
.iiiiiiccccii.....
icccccccccccciiii.
iicccccccccccccccio
..iiccwwwwwwwwcwbio
....iiwwwwwwwwwwii.
..oiiiiiccciiiii...
...ii..iccci.......
.........ii........`;

export default (w, h) => {
  const sea = 78, p = new Pic(w, h, bands([ice[4], ice[5], ice[6], ice[7]], (x, y) => y / 74, { soft: 0.6 }));
  // Cold, quiet cloud, and bergs far off.
  for (const [x, y, n] of [[8, 12, 60], [22, 15, 66], [2, 24, 38], [92, 10, 36], [236, 40, 30], [30, 38, 44], [44, 41, 40]]) p.rect(x, y, n, 2, ice[7]).rect(x + 8, y + 2, n - 18, 1, ice[7]);
  for (const pts of [[[-4, 78], [2, 62], [14, 57], [22, 64], [34, 66], [40, 78]], [[40, 78], [46, 70], [60, 68], [66, 73], [76, 78]], [[238, 78], [246, 64], [262, 58], [262, 78]]]) p.poly(pts, ice[5]);
  p.poly([[14, 57], [22, 64], [34, 66], [40, 78], [20, 78]], ice[4]).poly([[60, 68], [66, 73], [76, 78], [60, 78]], ice[4]);
  p.rect(0, sea, w, h, bands([ice[3], ice[2], ice[1], ice[1], ice[0]], (x, y) => (y - sea) / 38, { soft: 0.6 }));

  // What is seen through the arch, with the ship just coming.
  p.poly([[134, 78], [140, 66], [152, 62], [164, 68], [172, 78]], ice[5]);

  // The berg: one outline with a hole, then its faces.
  const berg = p.layer(), F = (pts, c) => berg.poly(pts, (x, y) => (berg.has(x, y) ? c : null));
  berg.poly([[66, 80], [71, 63], [84, 55], [90, 40], [103, 33], [116, 24], [134, 21], [150, 23], [165, 14], [182, 10], [197, 3], [211, 11], [224, 10], [235, 28], [239, 44], [251, 58], [256, 80]], ice[7]);
  F([[84, 55], [90, 40], [103, 33], [100, 52], [92, 66], [96, 80], [66, 80], [71, 63]], ice[8]);
  F([[103, 33], [116, 24], [112, 44], [118, 60], [114, 80], [96, 80], [92, 66], [100, 52]], ice[6]);
  F([[116, 24], [134, 21], [130, 36], [122, 48], [118, 60], [112, 44]], ice[7]);
  F([[134, 21], [150, 23], [158, 34], [146, 40], [130, 36]], ice[6]);
  F([[150, 23], [165, 14], [170, 30], [168, 48], [158, 34]], ice[5]);
  F([[165, 14], [182, 10], [186, 26], [178, 44], [168, 48], [170, 30]], ice[8]);
  F([[182, 10], [197, 3], [200, 22], [194, 40], [186, 58], [178, 44], [186, 26]], ice[7]);
  F([[197, 3], [211, 11], [214, 30], [206, 46], [210, 62], [200, 80], [186, 58], [194, 40], [200, 22]], ice[5]);
  F([[211, 11], [224, 10], [235, 28], [226, 38], [214, 30]], ice[4]);
  F([[214, 30], [226, 38], [235, 28], [239, 44], [228, 58], [210, 62], [206, 46]], ice[3]);
  F([[228, 58], [239, 44], [251, 58], [256, 80], [232, 80]], ice[2]);
  F([[210, 62], [228, 58], [232, 80], [200, 80]], ice[4]);
  F([[168, 48], [178, 44], [186, 58], [200, 80], [172, 80], [170, 60]], ice[6]);
  // The thick of the arch, seen from inside.
  F([[118, 80], [120, 60], [128, 46], [146, 39], [162, 45], [172, 58], [178, 80]], ice[2]);
  F([[118, 80], [120, 60], [128, 46], [146, 39], [148, 44], [134, 50], [128, 62], [126, 80]], ice[3]);
  F([[162, 45], [172, 58], [178, 80], [168, 80], [165, 62], [156, 50]], ice[4]);
  const hole = p.layer().poly([[126, 82], [128, 62], [135, 50], [147, 45], [157, 50], [165, 62], [168, 82]], ice[0]);
  for (let i = 0; i < berg.px.length; i++) if (hole.px[i]) berg.px[i] = null;
  // Old layers in the ice, and cracks.
  for (const [pts, c] of [[[[84, 56], [100, 47], [113, 42], [126, 40]], ice[4]], [[[84, 58], [100, 49], [113, 44], [126, 42]], ice[5]], [[[178, 30], [190, 27], [202, 28], [215, 33], [234, 38]], ice[3]], [[[178, 32], [190, 29], [202, 30], [215, 35], [234, 40]], ice[4]], [[[72, 66], [84, 68], [96, 65]], ice[5]], [[[181, 64], [192, 66], [206, 62], [226, 60]], ice[4]]]) { const l = p.layer().curve(pts, c); berg.put(l, 0, 0, { only: (x, y) => berg.has(x, y) }); }
  berg.line([[190, 12], [188, 20], [192, 26], [189, 34]], ice[4]).line([[106, 58], [103, 66], [107, 72]], ice[4]).line([[216, 66], [213, 71], [217, 76]], ice[2]).line([[88, 64], [86, 72]], ice[5]);
  for (let x = 60; x < w; x++) for (let y = 75; y <= 80; y++) if (berg.has(x, y)) berg.dot(x, y, y > 76 ? ice[3] : ice[4]);
  berg.outline(ink); berg.each((c, x, y) => (y > 79 ? glow : c)); p.put(berg);
  // Green light where it goes under, and its picture in the swell.
  for (const [x, y, n] of [[64, 81, 56], [172, 81, 84], [70, 83, 44], [182, 83, 70], [80, 85, 26], [194, 85, 40]]) p.rect(x, y, n, 1, glow);
  for (let i = 0; i < 17; i++) { const y = 87 + (i * 5) % 20, x = 72 + (i * 47) % 168; p.rect(x, y, 14 - i % 5, 1, i % 3 ? ice[3] : ice[6]); }
  glints(p, 82, 113, [ice[4], ice[0], glow], 5, { n: 70 });

  // The ship.
  part(p, (l) => {
    l.poly([[134, 71], [162, 71], [159, 79], [137, 79]], red[4]).poly([[152, 71], [162, 71], [159, 79], [152, 79]], red[3]).rect(134, 71, 28, 1, red[5]);
    l.rect(139, 64, 15, 7, ice[8]).rect(150, 64, 4, 7, ice[5]).rect(141, 60, 9, 4, ice[8]).rect(142, 61, 7, 1, coat).rect(151, 58, 4, 6, beak).rect(151, 60, 4, 1, coat);
    for (const x of [141, 145, 149]) l.rect(x, 67, 2, 2, coat);
  }, ink);
  p.rect(145, 52, 1, 8, ink).rect(146, 52, 4, 3, red[4]).rect(130, 80, 36, 1, ice[8]).rect(124, 82, 24, 1, ice[7]).rect(152, 82, 20, 1, ice[7]).dots([[156, 55], [157, 54], [158, 54], [159, 53], [160, 53]], ice[4]);

  // The floe, with a board of ice at its end.
  part(p, (l) => l.poly([[-3, 96], [8, 92], [60, 91], [92, 93], [96, 96], [78, 99], [74, 109], [52, 113], [22, 110], [-3, 114]], ice[8]).each((c, x, y) => (y > 98 + 1.6 * sin(x / 6) ? (x % 17 < 9 ? ice[3] : ice[4]) : y > 95 + 1.2 * sin(x / 9) ? ice[6] : c)), ink);
  p.rect(0, 114, 60, 1, glow).rect(62, 112, 20, 1, glow);
  const key = { i: ink, c: coat, w: ice[8], b: '#f6d27a', o: beak };
  for (const [x, y] of [[8, 94], [28, 97], [47, 94], [65, 96]]) p.rect(x - 4, y, 13, 2, ice[5]);
  p.stamp(2, 79, STAND, key).stamp(21, 82, TURN, key, { flip: true }).stamp(41, 79, STAND, key).stamp(59, 81, TURN, key, { flip: true });
  p.stamp(88, 70, DIVE, key); p.curve([[72, 80], [78, 71], [85, 70]], ice[8]);
  part(p, (l) => l.poly([[76, 91], [92, 90], [92, 93], [76, 94]], ice[8]), ink);

  // A seal on a floe of its own, who has seen better.
  part(p, (l) => l.poly([[176, 104], [190, 100], [240, 100], [254, 104], [246, 112], [186, 113]], ice[8]).each((c, x, y) => (y > 106 ? ice[4] : y > 104 ? ice[6] : c)), ink);
  part(p, (l) => l.blob([[188, 102], [186, 92], [190, 85], [198, 83], [206, 87], [212, 93], [228, 94], [239, 99], [246, 95], [249, 99], [242, 104], [222, 105], [198, 105]], ice[3]).each((c, x, y) => (y > 100 ? ice[2] : c)).oval(195, 95, 6, 4, ice[6]).poly([[206, 98], [214, 105], [204, 107]], ice[1]), ink);
  p.rect(190, 89, 2, 2, ink).rect(199, 89, 2, 2, ink).rect(194, 92, 3, 2, ink).rect(195, 94, 1, 2, ink).rect(192, 96, 3, 1, ink).rect(196, 96, 3, 1, ink).dot(190, 89, ice[8]).dot(199, 89, ice[8]);
  for (const [x, y] of [[216, 97], [222, 99], [228, 98]]) p.rect(x, y, 3, 1, ice[2]);
  return p;
};
