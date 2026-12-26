// Our own: carbon is coal here. A black engine is stoked up at the pit, in front of an orange sky.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black steam engine being stoked at a coal pit at dusk, and somebody with a lamp who has lost something.';

const K = ['#040404', '#100f0f', '#1c1b1b', '#282727', '#343434', '#4b4947', '#6e6a66', '#a19b94'], O = ['#2a130a', '#4c1d0a', '#7c2f08', '#b34805', '#ec6404', '#ff8f34', '#ffbe70', '#ffe6ba'], skin = '#c98a62';

export default (w, h) => {
  const p = new Pic(w, h, bands([K[1], K[2], K[2], O[0], O[1], O[2], O[3], O[4]], (x, y) => y / 90 + 0.0004 * Math.abs(x - 90), { soft: 0.5 }));
  // The pit: a wheel on a tower, heaps, chimneys, and lit windows.
  p.poly([[176, 92], [214, 58], [230, 60], [262, 86], [262, 92]], O[0]).poly([[-4, 92], [-4, 70], [12, 64], [34, 92]], O[0]).poly([[20, 92], [52, 76], [84, 92]], O[0]);
  p.line([[221, 40], [210, 90]], K[1], 3).line([[227, 40], [240, 90]], K[1], 3).line([[224, 38], [196, 90]], K[1], 2).ring(224, 37, 8, 8, K[1], 0, 2); for (const a of [0, 0.785, 1.571, 2.356]) p.line([[224 - 7 * Math.cos(a), 37 - 7 * Math.sin(a)], [224 + 7 * Math.cos(a), 37 + 7 * Math.sin(a)]], K[1]);
  for (const [x, y, a, b] of [[236, 74, 26, 18], [4, 78, 18, 14], [8, 52, 4, 30]]) p.rect(x, y, a, b, K[2]); for (const [x, y] of [[240, 78], [246, 78], [252, 78], [7, 82], [13, 82]]) p.rect(x, y, 3, 3, O[6]);

  // The ground, with the fire's light on it, and the rails.
  p.rect(0, 90, w, h, bands([K[4], K[3], K[2], K[2]], (x, y) => (y - 90) / 26, { soft: 0.5 }));
  p.oval(172, 107, 48, 6, (x, y) => (y > 90 ? O[1] : null)).oval(172, 107, 32, 4, O[2]).oval(172, 107, 16, 2, O[3]);
  for (let x = 2; x < w; x += 9) p.rect(x, 105, 6, 3, K[1]).rect(x, 105, 6, 1, K[3]); p.rect(0, 103, w, 2, K[6]).rect(0, 103, w, 1, O[5]).rect(0, 105, w, 1, K[0]);
  for (let i = 0; i < 44; i++) { const x = Math.floor(hash(i, 1, 1, 6) * w), y = 109 + Math.floor(hash(i, 2, 1, 6) * 5); p.rect(x, y, 2 + (i % 2), 1, K[i % 3 ? 4 : 1]); }

  // Smoke rolling back over the engine, lit from below.
  const smoke = p.layer();
  for (let i = 0; i < 34; i++) { const t = i / 33, x = 42 + 224 * t ** 1.15, r = 5 + 11 * Math.sin(Math.min(1, t * 1.5) * 1.57) * (0.7 + 0.5 * hash(i, 1, 7, 1)); smoke.oval(x, 15 - 5 * t + 9 * (hash(i, 2, 7, 1) - 0.5) - 3 * Math.sin(t * 5), r, r * 0.72, K[4]); }
  const was = p.layer().put(smoke);
  smoke.each((c, x, y) => { const lump = Math.sin(x * 0.27 + y * 0.12) * 2.2, up = (n) => !was.has(x, y + n); return up(2 + (lump > 1)) ? O[4] : up(5 + Math.round(lump)) ? O[3] : up(9 + Math.round(lump * 1.4)) ? O[2] : !was.has(x, y - 4 + Math.round(lump)) ? K[5] : c; });
  smoke.each((c, x, y) => (x > 150 && c === O[4] ? O[3] : x > 150 && c === O[3] ? O[2] : x > 205 && c === O[2] ? O[1] : c)); p.put(smoke);
  for (const [x, y, r] of [[78, 12, 7], [112, 8, 9], [152, 9, 8], [196, 7, 9]]) p.curve([[x - r, y + 2], [x - r * 0.5, y - r * 0.6], [x + r * 0.4, y - r * 0.6], [x + r, y + 1]], K[5]);
  for (const [x, y] of [[36, 4], [47, 26], [54, 30], [62, 28], [69, 33], [29, 9], [84, 32], [25, 3]]) p.rect(x, y, 1, 1, O[6]).dot(x + 1, y + 1, O[4]);

  // The tender, heaped with coal. Each lump has a lit face.
  part(p, (l) => { for (let i = 0; i < 46; i++) { const x = 199 + hash(i, 1, 3, 3) * 54, y = 60 - 13 * Math.sin(((x - 194) / 64) * Math.PI) * hash(i, 2, 3, 3) + 2; l.poly([[x - 4, y + 2], [x - 2, y - 3], [x + 3, y - 3], [x + 5, y + 2], [x + 1, y + 4]], K[1]).line([[x - 3, y], [x - 2, y - 3], [x + 2, y - 3]], x < 224 ? O[3] : K[6]).line([[x + 1, y], [x + 4, y + 1]], K[4]); } }, K[0]);
  part(p, (l) => l.rect(196, 61, 60, 29, K[3]).rect(196, 61, 60, 2, K[6]).rect(196, 61, 3, 29, O[3]).rect(199, 66, 54, 1, O[4]).rect(199, 83, 54, 1, O[4]).rect(199, 66, 1, 18, O[4]).rect(252, 66, 1, 18, O[4]).rect(192, 90, 66, 4, K[2]).rect(192, 90, 66, 1, K[5]), K[0]);
  const wheel = (x, y, r, spokes) => { part(p, (l) => l.oval(x, y, r, r, K[5]).oval(x, y, r - 2, r - 2, K[1]), K[0]); for (let i = 0; i < spokes; i++) { const a = (i / spokes) * 6.283 + 0.25; p.line([[x, y], [x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a)]], O[3]); } p.ring(x, y, r - 1, r - 1, O[4]).oval(x, y, 2, 2, K[6]); };
  for (const x of [208, 226, 244]) wheel(x, 96, 7, 6);

  // The cab, open at the side. The fire door is open too.
  part(p, (l) => { l.rect(150, 32, 43, 58, K[2]).rect(157, 42, 33, 30, O[2]).rect(157, 42, 14, 46, O[4]).rect(171, 42, 8, 46, O[3]).rect(179, 42, 11, 46, O[2]).rect(153, 34, 1, 54, K[5]).blob([[144, 33], [152, 27], [172, 25], [192, 27], [199, 33]], K[4]).line([[146, 32], [153, 27], [172, 25], [190, 27]], K[6]).rect(144, 33, 56, 2, K[1]); }, K[0]);
  part(p, (l) => l.rect(156, 58, 7, 18, K[2]).rect(156, 60, 5, 14, O[7]).rect(156, 58, 7, 2, K[4]), O[1]);
  p.rect(150, 88, 46, 5, K[2]).rect(150, 88, 46, 1, O[4]).line([[158, 44], [166, 50], [164, 55]], K[0]).ring(172, 48, 2, 2, K[0]);
  // Somebody with a shovel, black against the fire.
  part(p, (l) => l.line([[181, 76], [178, 87]], K[1], 4).line([[186, 76], [189, 87]], K[1], 4).poly([[178, 60], [186, 57], [190, 63], [189, 78], [179, 78]], K[2]).line([[180, 63], [173, 70]], K[2], 3).line([[186, 63], [180, 73]], K[2], 3).oval(180, 54, 3, 3.6, skin).poly([[176, 52], [177, 49], [184, 49], [185, 55], [183, 55], [182, 52]], K[1]).line([[187, 77], [168, 66]], O[2], 1).poly([[162, 63], [169, 62], [170, 68], [163, 67]], K[4]), K[0]);
  p.line([[177, 61], [179, 77]], O[5]).rect(163, 61, 4, 2, K[0]);

  // The boiler with its bands, chimney, domes and pipe, then the round front with a lamp.
  part(p, (l) => l.poly([[37, 42], [39, 27], [36, 22], [36, 20], [50, 20], [50, 22], [47, 27], [49, 42]], K[3]).rect(36, 20, 15, 2, K[6]).rect(39, 27, 2, 15, K[5]).rect(46, 24, 2, 18, O[3]).blob([[76, 44], [77, 34], [84, 31], [91, 34], [92, 44]], K[3]).curve([[78, 39], [79, 35], [84, 32]], K[6]).blob([[110, 44], [111, 37], [117, 34], [123, 37], [124, 44]], O[3]).curve([[112, 39], [114, 36], [118, 35]], O[6]).rect(138, 34, 3, 9, O[4]).rect(136, 33, 7, 2, O[6]), K[0]);
  part(p, (l) => l.rect(30, 42, 122, 33, bands([K[6], K[4], K[3], K[3], K[2], K[2], K[1], O[1]], (x, y) => (y - 42) / 33, { soft: 0 })), K[0]);
  for (const x of [54, 80, 106, 132]) p.rect(x, 42, 2, 33, K[1]).rect(x + 1, 42, 1, 33, O[3]); p.rect(54, 48, 97, 1, K[6]).rect(54, 49, 97, 1, K[1]);
  part(p, (l) => l.rect(26, 41, 7, 35, K[4]).rect(26, 41, 2, 35, K[6]).rect(23, 45, 4, 27, K[3]).rect(21, 52, 3, 12, K[5]).rect(20, 57, 2, 2, O[4]), K[0]);
  part(p, (l) => l.rect(20, 32, 8, 9, K[4]).rect(18, 33, 3, 7, O[7]).rect(22, 30, 4, 2, K[6]).rect(27, 40, 4, 2, K[2]), K[0]);

  // The footplate, the cylinder, wheels and rods, and the fender in front.
  part(p, (l) => l.rect(22, 76, 130, 4, K[3]).rect(22, 76, 130, 1, O[4]).rect(14, 80, 10, 10, O[3]).rect(14, 80, 10, 2, O[5]).rect(11, 82, 4, 6, K[5]), K[0]);
  part(p, (l) => l.poly([[24, 91], [32, 91], [34, 102], [12, 102]], K[3]).line([[25, 92], [14, 101]], K[6]).line([[29, 92], [22, 101]], K[6]), K[0]);
  for (const x of [48, 64]) wheel(x, 95, 8, 6); for (const x of [90, 118, 146]) wheel(x, 90, 13, 10);
  part(p, (l) => l.rect(40, 78, 26, 11, K[3]).rect(40, 78, 26, 2, K[6]).rect(40, 82, 26, 1, O[4]).rect(40, 86, 26, 1, O[4]), K[0]);
  part(p, (l) => l.line([[66, 84], [92, 86], [118, 95]], K[7], 2).rect(86, 95, 64, 2, K[7]).oval(90, 95.5, 2, 2, O[4]).oval(118, 95.5, 2, 2, O[4]).oval(146, 95.5, 2, 2, O[4]), K[0]);
  // Steam from the cylinder.
  for (const [x, y, a] of [[36, 97, 6], [30, 100, 5], [41, 101, 6], [23, 102, 4]]) p.oval(x, y, a, a * 0.55, K[7]).oval(x + 1, y + 1, a - 1.5, a * 0.35, K[6]);

  // The one with the lamp. What they are looking for is behind them.
  p.oval(222, 110, 18, 4, O[2]).oval(222, 110, 10, 2, O[3]);
  part(p, (l) => l.line([[204, 100], [201, 111]], K[4], 4).line([[208, 100], [211, 111]], K[3], 4).poly([[200, 98], [204, 86], [212, 82], [217, 88], [211, 101]], K[5]).line([[204, 87], [212, 82]], K[6]).line([[213, 87], [221, 95]], K[6], 3).oval(218, 81, 3.4, 3.4, skin).poly([[213, 80], [215, 76], [221, 77], [223, 80]], O[4]), K[0]);
  p.line([[222, 96], [222, 99]], K[7]); part(p, (l) => l.rect(219, 100, 6, 7, O[7]).rect(219, 100, 6, 1, K[6]).rect(219, 107, 6, 1, K[6]), K[0]); p.dot(220, 81, K[0]);
  part(p, (l) => l.poly([[162, 104], [170, 104], [172, 112], [160, 112]], O[3]).poly([[162, 108], [170, 108], [172, 112], [160, 112]], O[4]).rect(162, 104, 9, 4, O[6]).rect(163, 105, 7, 2, O[5]), K[0]);
  return p;
};
