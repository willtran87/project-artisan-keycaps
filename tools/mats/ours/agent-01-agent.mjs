// Our own: a hotel room that a secret agent has just left, by the window.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An open case of spy tools in a dark hotel room, and somebody sliding down a wire over the city.';

const n = ['#05060a', '#0a1122', '#0f1c36', '#15294c', '#223c68', '#34527f', '#4c6894', '#7d97ba', '#b9cbdf'], rose = shades('#c96f8a'), lamp = '#f3c9a6', ink = n[0];

/** A tower block with some of its windows lit. */
function tower(p, x, top, wide, foot, tone, lit, seed) {
  p.rect(x, top, wide, foot - top, tone[0]).rect(x, top, 1, foot - top, tone[1]).rect(x, top, wide, 1, tone[1]);
  for (let j = top + 4; j < foot - 3; j += 5) for (let i = x + 3; i < x + wide - 3; i += 5) { const k = hash(i, j, seed, 1); p.rect(i, j, 3, 2, k < 0.24 ? lit : k < 0.5 ? tone[1] : tone[2]); }
}

export default (w, h) => {
  const p = new Pic(w, h, n[2]);
  // The sign outside shines through the blind and leaves bars on the wall.
  for (let k = 0; k < 9; k++) p.poly([[-1, 7 + k * 9], [101, 1 + k * 9], [101, 5 + k * 9], [-1, 11 + k * 9]], k % 4 === 3 ? n[3] : mix(n[3], rose[3], 0.28));
  // The window, and the city in it.
  p.rect(108, 0, 142, 82, bands([n[1], n[2], n[3], n[4], mix(n[4], rose[3], 0.4)], (x, y) => y / 74, { soft: 0.6 }));
  for (const [x, t, b] of [[104, 46, 19], [126, 37, 16], [160, 42, 22], [186, 30, 15], [206, 40, 18], [228, 26, 14]]) p.rect(x, t, b, 60, n[4]).rect(x + 4, t - 4, b - 8, 4, n[4]);
  p.rect(193, 18, 1, 12, n[4]).rect(192, 17, 3, 2, rose[4]);
  tower(p, 110, 54, 20, 82, [n[3], n[5], n[2]], n[7], 1);
  tower(p, 144, 58, 26, 82, [n[3], n[5], n[2]], n[7], 2);
  tower(p, 180, 50, 17, 82, [n[3], n[5], n[2]], lamp, 3);
  // The nearest block, with a water tank and the bar sign on its roof.
  part(p, (l) => tower(l, 210, 58, 42, 90, [n[2], n[5], n[1]], lamp, 6), ink);
  part(p, (l) => l.rect(239, 45, 9, 9, n[5]).rect(239, 45, 4, 9, n[6]).poly([[238, 45], [243.5, 40], [249, 45]], n[4]).rect(240, 54, 1, 4, n[4]).rect(246, 54, 1, 4, n[4]), ink);
  p.oval(222, 41, 14, 14, (x, y) => ((x + y) % 2 ? mix(n[4], rose[3], 0.45) : null)).oval(222, 41, 10, 11, mix(n[3], rose[2], 0.55));
  p.line([[215, 33], [229, 33], [222, 42], [215, 33]], rose[5]).line([[222, 42], [222, 51]], rose[5]).line([[218, 52], [226, 52]], rose[5]).line([[221, 38], [227, 29]], '#f6d9dc').rect(219, 36, 7, 1, rose[6]);
  p.rect(216, 54, 2, 4, ink).rect(226, 54, 2, 4, ink);

  // The wire, and whoever is on it, with a coat hanger.
  p.line([[111, 24], [212, 57]], n[8]);
  const at = 180, up = 47;
  part(p, (l) => {
    l.poly([[at - 4, up + 16], [at - 11, up + 14], [at - 18, up + 18], [at - 13, up + 20], [at - 14, up + 24], [at - 3, up + 23]], n[6]);
    l.line([[at - 2, up + 21], [at - 5, up + 27], [at - 12, up + 27]], n[4], 3).line([[at, up + 22], [at + 1, up + 28], [at - 4, up + 32]], n[5], 3).line([[at - 14, up + 26], [at - 14, up + 29]], n[0], 2).line([[at - 6, up + 32], [at - 5, up + 35]], n[0], 2);
    l.poly([[at - 4, up + 11], [at + 3, up + 11], [at + 3, up + 23], [at - 5, up + 23]], n[7]).rect(at + 1, up + 12, 2, 11, n[6]).rect(at - 4, up + 17, 7, 1, n[4]);
    l.line([[at - 7, up + 5], [at - 3, up + 12]], n[7], 2).line([[at + 6, up + 5], [at + 3, up + 12]], n[6], 2).rect(at - 8, up + 3, 2, 2, '#e3b7a4').rect(at + 6, up + 3, 2, 2, '#e3b7a4');
    l.rect(at - 2, up + 6, 5, 5, '#e3b7a4').rect(at - 5, up + 5, 11, 1, n[8]).rect(at - 2, up + 2, 6, 3, n[8]).rect(at - 2, up + 4, 6, 1, rose[4]).rect(at - 2, up + 6, 1, 4, n[1]).dot(at + 1, up + 7, n[0]).dot(at + 3, up + 8, '#e3b7a4').rect(at - 3, up + 11, 6, 1, rose[4]);
  }, ink);
  p.line([[at - 7, up + 2], [at, up - 1], [at + 7, up + 2]], n[8]).dot(at, up - 2, n[8]);
  p.rect(109, 22, 3, 4, n[8]).rect(109, 26, 2, 5, n[8]);

  // Frame, sill, blind and curtain.
  p.rect(104, 0, 4, 84, n[0]).rect(105, 0, 1, 82, n[5]).rect(250, 0, 3, 84, n[0]).rect(150, 0, 3, 82, n[0]).rect(150, 0, 1, 82, n[4]).rect(102, 80, 153, 5, n[0]).rect(102, 81, 153, 2, n[4]).rect(102, 81, 153, 1, n[6]);
  for (let k = 0; k < 5; k++) p.rect(108, k * 3, 142, 2, n[5]).rect(108, k * 3 + 1, 142, 1, n[3]).rect(108, k * 3 + 2, 142, 1, n[0]);
  p.rect(241, 12, 1, 18, n[7]).rect(240, 30, 3, 3, rose[5]);
  part(p, (l) => { l.blob([[262, -4], [249, -4], [246, 24], [238, 52], [243, 74], [236, 90], [264, 92]], rose[1]); for (const [a, b, c] of [[251, 243, 246], [256, 250, 254]]) l.curve([[a, 0], [a - 2, 26], [b, 54], [c, 72], [b - 1, 88]], rose[2], 2); l.curve([[249, 0], [246, 24], [239, 52]], rose[3]); }, ink);

  // The desk.
  p.rect(0, 88, w, h, bands([n[4], n[3], n[3], n[2]], (x, y) => (y - 88) / 27, { soft: 0.5 })).rect(0, 87, w, 1, n[0]).rect(0, 88, w, 1, n[6]);
  for (const [x, y, b] of [[140, 93, 30], [186, 97, 22], [222, 108, 30], [150, 111, 40], [2, 111, 16]]) p.rect(x, y, b, 1, n[5]);

  // The case: its lid with passports in the pocket, its tray cut out to fit.
  p.rect(6, 109, 118, 3, n[0]);
  part(p, (l) => {
    l.poly([[20, 24], [106, 24], [111, 72], [15, 72]], n[3]).poly([[20, 24], [106, 24], [107, 27], [20, 27]], n[6]).poly([[24, 29], [102, 29], [106, 72], [20, 72]], rose[1]);
    for (let x = 32; x < 104; x += 10) l.line([[x, 30], [x + (x - 63) * 0.05, 52]], rose[2]);
    for (const [x, y, c] of [[31, 40, '#2f7480'], [44, 37, rose[3]], [57, 41, n[6]]]) { l.rect(x, y, 11, 18, c).rect(x, y, 1, 18, mix(c, '#ffffff', 0.4)).oval(x + 5.5, y + 6, 2, 2, lamp).rect(x + 3, y + 10, 6, 1, lamp); }
    l.rect(76, 38, 3, 20, n[7]).rect(76, 38, 1, 20, n[8]).rect(76, 36, 3, 3, n[0]).rect(82, 38, 3, 20, n[5]).rect(82, 38, 1, 20, n[7]).rect(82, 34, 3, 5, lamp).rect(89, 41, 8, 16, '#e8ddd0').rect(90, 43, 6, 1, n[5]).rect(90, 45, 5, 1, n[5]).rect(90, 47, 6, 1, n[5]);
    l.poly([[22, 52], [104, 52], [106, 72], [20, 72]], rose[2]).poly([[22, 52], [104, 52], [104, 54], [22, 54]], rose[4]);
    // Its flap has loops with picks and small screwdrivers in them.
    for (let k = 0; k < 8; k++) { const x = 30 + k * 9, c = [n[7], lamp, n[7], n[8]][k % 4]; l.rect(x, 57 - (k % 3), 2, 13, c).rect(x, 57 - (k % 3), 1, 13, n[8]).rect(x - 1, 63, 4, 8, k % 2 ? n[4] : '#2f7480'); }
    l.rect(23, 62, 81, 2, rose[4]).rect(23, 64, 81, 1, rose[1]);
  }, ink);
  part(p, (l) => l.poly([[13, 72], [113, 72], [122, 98], [4, 98]], n[6]).poly([[16, 74], [110, 74], [117, 96], [9, 96]], n[1]).rect(4, 98, 118, 11, n[3]).rect(4, 98, 118, 1, n[7]).rect(4, 107, 118, 2, n[2]), ink);
  for (const x of [24, 94]) part(p, (l) => l.rect(x, 96, 9, 6, lamp).rect(x, 100, 9, 2, '#b8876f').rect(x + 4, 98, 1, 2, ink), ink);
  part(p, (l) => l.rect(50, 101, 26, 3, n[5]).rect(50, 101, 26, 1, n[7]).rect(50, 104, 3, 3, n[5]).rect(73, 104, 3, 3, n[4]), ink);
  // In the tray: a small camera, a watch, a compass, a torch, keys.
  p.rect(18, 77, 23, 16, n[0]).rect(20, 80, 19, 11, n[6]).rect(20, 80, 19, 2, n[8]).rect(24, 78, 6, 2, n[7]).rect(35, 78, 3, 2, rose[4]).oval(29, 86, 4, 4, n[0]).oval(29, 86, 3, 3, n[4]).dots([[28, 84], [27, 85]], n[8]).rect(36, 83, 2, 2, lamp);
  p.oval(52, 85, 7, 8, n[0]).rect(50, 77, 5, 16, rose[3]).rect(50, 77, 1, 16, rose[5]).oval(52, 85, 5, 5, lamp).oval(52, 85, 4, 4, '#f4ece2').line([[52, 82], [52, 85], [55, 86]], n[0]);
  p.oval(71, 85, 7, 7, n[0]).oval(71, 85, 5, 5, n[7]).oval(71, 85, 4, 4, n[2]).line([[71, 85], [73, 82]], rose[5]).line([[71, 85], [69, 88]], n[8]);
  p.rect(82, 78, 28, 6, n[0]).rect(84, 79, 18, 4, n[5]).rect(84, 79, 18, 1, n[7]).rect(102, 78, 5, 6, n[7]).rect(107, 79, 2, 4, lamp);
  p.rect(83, 87, 29, 7, n[0]).ring(88, 90, 2, 2, lamp).rect(91, 90, 8, 1, lamp).dots([[97, 91], [95, 91]], lamp).ring(103, 90, 2, 2, n[7]).rect(106, 90, 5, 1, n[7]).dot(109, 91, n[7]);

  // A hat that was one too many, a drink that was not finished, and a map.
  part(p, (l) => l.poly([[134, 94], [182, 92], [190, 108], [128, 110]], '#cfd3d6').poly([[150, 93], [166, 93], [167, 109], [148, 109]], '#e8e4df'), ink);
  p.curve([[137, 105], [146, 99], [156, 104], [166, 97], [178, 99]], n[6]).dots([[137, 105], [138, 105], [137, 104], [138, 104]], rose[3]).line([[176, 97], [180, 101]], rose[3]).line([[180, 97], [176, 101]], rose[3]).line([[143, 95], [149, 108]], n[7]).line([[170, 94], [173, 107]], n[7]);
  part(p, (l) => l.poly([[196, 80], [208, 80], [202, 89]], n[7]).poly([[198, 83], [206, 83], [202, 88]], rose[4]).rect(202, 89, 1, 9, n[8]).rect(199, 98, 7, 1, n[8]).rect(196, 80, 12, 1, n[8]).oval(203, 84, 1, 1, '#9dbf7c'), ink);
  p.oval(236, 107, 26, 3, n[1]);
  part(p, (l) => l.blob([[222, 100], [223, 86], [230, 82], [236, 85], [243, 82], [249, 87], [250, 100]], (x, y) => (x < 228 ? n[6] : x > 243 ? n[4] : n[5])).rect(222, 95, 29, 5, rose[3]).rect(222, 95, 6, 5, rose[4]).blob([[208, 101], [222, 99], [250, 99], [262, 101], [256, 107], [236, 108], [214, 107]], n[5]).line([[212, 101], [228, 100], [252, 100]], n[7]), ink);
  return p;
};
