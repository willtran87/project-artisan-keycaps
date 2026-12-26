// Our own: the hi-fi at home, and the one who likes it for the warmth.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A home hi-fi with needle meters, a tape deck and turning reels, and a cat asleep on the warm top of it.';

const ink = '#0b0d15', body = shades('#3a4056'), blue = shades('#1956cb'), cyan = '#7ad0e0', pink = '#f51199', rose = '#8e1662', gold = '#e8e48c', amber = '#b9ad5a', wall = ['#262a38', '#212432', '#1b1e2b'], fur = shades('#7d86a3'), LED = [blue[4], blue[4], blue[5], cyan, cyan, cyan, gold, gold, pink, pink], OFF = '#1d2233';

/** A box with a front plate, lit along its top edge. */
const box = (p, x, y, w, h, more) => part(p, (l) => { l.rect(x, y, w, h, body[2]).rect(x, y, w, 1, body[5]).rect(x, y + h - 1, w, 1, body[1]).rect(x, y, 1, h, body[3]); more(l); }, ink);
const knob = (l, x, y, r, a) => l.oval(x, y, r, r, ink).oval(x, y, r - 1, r - 1, body[4]).line([[x, y], [x + (r - 1) * Math.cos(a), y + (r - 1) * Math.sin(a)]], gold);

export default (w, h) => {
  const p = new Pic(w, h, bands(wall, (x, y) => Math.hypot((x - 130) / 1.7, y - 70) / 100, { soft: 0.6 }));
  // Wallpaper: a slow row of arches.
  for (let y = 6; y < 96; y += 18) for (let x = (y % 36 ? 13 : 0); x < w + 13; x += 26) for (const r of [11, 7, 3]) p.ring(x, y + 9, r, r, (u, v) => (v < y + 10 ? body[1] : null));

  // The sideboard, with records in it.
  p.rect(0, 95, w, 20, ink).rect(0, 95, w, 3, body[3]).rect(0, 95, w, 1, body[5]);
  for (let x = 2, i = 0; x < w; i++) { const n = 3 + Math.floor(hash(i, 1, 2, 5) * 3), c = [blue[3], blue[2], '#3f8493', rose, body[3], amber, body[2], blue[4]][Math.floor(hash(i, 2, 2, 5) * 8)], top = 101 + Math.floor(hash(i, 3, 2, 5) * 2); if (x % 65 > 58) { p.rect(x, 98, 3, 17, body[2]).rect(x, 98, 1, 17, body[3]); x += 4; continue; } p.rect(x, top, n, h - top, c).rect(x + n - 1, top, 1, h - top, ink).rect(x, 105, n - 1, i % 3 ? 1 : 2, i % 2 ? gold : cyan); x += n; }

  // Two speakers.
  for (const x of [5, 211]) {
    box(p, x, 20, 44, 75, (l) => {
      l.rect(x + 3, 24, 38, 67, body[1]);
      l.oval(x + 22, 33, 6, 6, ink).oval(x + 22, 33, 4, 4, body[4]).oval(x + 22, 33, 1, 1, cyan);
      l.oval(x + 22, 67, 19, 19, ink).ring(x + 22, 67, 18, 18, body[4]).oval(x + 22, 67, 15, 15, (u, v) => ((u - x - 22) + (v - 67) < -8 ? gold : (u - x - 22) + (v - 67) < 12 ? '#cfc873' : amber)).ring(x + 22, 67, 10, 10, amber).oval(x + 22, 67, 5, 5, body[1]).oval(x + 21, 66, 2, 2, body[4]);
      for (const [a, b] of [[4, 25], [38, 25], [4, 89], [38, 89]]) l.rect(x + a, b, 2, 1, body[5]);
    });
  }
  // A plant on the left one, looking for the floor. Headphones on the right one.
  part(p, (l) => l.poly([[18, 11], [32, 11], [30, 20], [20, 20]], pink).rect(17, 10, 16, 2, pink).rect(28, 12, 3, 7, rose), ink);
  for (const pts of [[[22, 11], [14, 6], [6, 12], [4, 28], [7, 42]], [[27, 11], [36, 5], [45, 12], [48, 26], [45, 36]], [[24, 10], [24, 4], [29, 1]]]) { p.curve(pts, blue[3]); pts.slice(1).forEach(([x, y], i) => part(p, (l) => { for (const [a, b] of [[-3, 1], [3, 3], [0, -3]]) l.oval(x + a, y + b + i, 2, 1.4, i % 2 ? '#3f8493' : cyan); }, ink)); }
  part(p, (l) => l.curve([[225, 26], [224, 15], [233, 9], [242, 15], [241, 26]], cyan, 2).rect(221, 20, 6, 10, '#3f8493').rect(239, 20, 6, 10, '#3f8493').rect(222, 21, 2, 8, cyan).rect(240, 21, 2, 8, cyan), ink);
  p.curve([[224, 31], [220, 44], [208, 50], [205, 62], [207, 94]], ink);

  // The amplifier: two needles, one of them nervous.
  box(p, 56, 62, 84, 33, (l) => {
    for (const [x, a] of [[60, -1.9], [92, -0.95]]) {
      l.rect(x, 66, 29, 19, ink).rect(x + 1, 67, 27, 17, bands([gold, gold, '#cfc873'], (u, v) => (v - 67) / 17, { soft: 0.6 }));
      for (let k = 0; k < 7; k++) { const t = -2.35 + k * 0.26; l.dot(x + 14 + 14 * Math.cos(t), 84 + 13 * Math.sin(t), ink); }
      l.line(Array.from({ length: 9 }, (_, k) => [x + 14 + 11 * Math.cos(-2.35 + k * 0.19), 84 + 10 * Math.sin(-2.35 + k * 0.19)]), body[2]).line(Array.from({ length: 5 }, (_, k) => [x + 14 + 11 * Math.cos(-0.82 + k * 0.05 - 0.2), 84 + 10 * Math.sin(-0.82 + k * 0.05 - 0.2)]), pink, 2);
      l.line([[x + 14, 84], [x + 14 + 13 * Math.cos(a), 84 + 13 * Math.sin(a)]], ink).rect(x + 12, 82, 5, 2, ink);
    }
    knob(l, 131, 76, 7, -0.8);
    for (let i = 0; i < 6; i++) l.rect(61 + i * 10, 88, 6, 3, body[4]).rect(61 + i * 10, 88, 6, 1, body[6]); l.rect(127, 88, 8, 3, pink);
  });
  // The tape deck, with its two rows of lights.
  box(p, 56, 36, 84, 25, (l) => {
    l.rect(60, 40, 32, 17, ink).rect(62, 42, 28, 13, blue[3]).rect(62, 42, 28, 2, blue[5]).rect(66, 45, 20, 6, body[1]); for (const x of [70, 81]) l.oval(x, 48, 2, 2, gold).dot(x, 48, ink); l.rect(74, 47, 4, 2, rose).rect(68, 53, 16, 2, blue[2]);
    for (const [y, n] of [[41, 9], [46, 7]]) { l.rect(96, y - 1, 41, 5, ink); LED.forEach((c, i) => l.rect(97 + i * 4, y, 3, 3, i < n ? c : OFF)); }
    for (let i = 0; i < 5; i++) l.rect(97 + i * 8, 53, 7, 4, i === 1 ? gold : body[4]).rect(97 + i * 8, 53, 7, 1, body[6]);
  });

  // The cat. Its tail hangs in front of the lights, as tails do.
  part(p, (l) => l.blob([[74, 35], [72, 25], [80, 17], [96, 14], [114, 16], [124, 24], [125, 35]], fur[4]).each((c, x, y) => (y > 29 + Math.sin(x / 6) * 2 ? fur[2] : y < 19 ? fur[5] : c)).each((c, x, y) => (y < 25 && ((x > 95 && x < 98) || (x > 104 && x < 107) || (x > 113 && x < 116)) ? fur[2] : c)), ink);
  part(p, (l) => l.curve([[121, 32], [130, 33], [133, 42], [131, 52], [135, 57]], fur[4], [5, 4, 3]).line([[131, 45], [134, 45]], fur[2], 2).line([[133, 55], [135, 57]], fur[2], 2), ink);
  part(p, (l) => l.poly([[65, 24], [66, 13], [73, 19]], fur[4]).poly([[79, 19], [86, 13], [87, 24]], fur[4]).blob([[64, 27], [68, 19], [76, 17], [84, 19], [88, 27], [84, 34], [76, 36], [68, 34]], fur[4]).each((c, x, y) => (y > 32 ? fur[2] : y > 28 && x > 70 && x < 82 ? fur[6] : c)).line([[74, 18], [74, 21]], fur[2]).line([[77, 18], [77, 21]], fur[2]).line([[80, 18], [80, 21]], fur[2]).line([[67, 16], [68, 20]], pink).line([[85, 16], [84, 20]], pink), ink);
  p.curve([[67, 26], [70, 28], [73, 26]], ink).curve([[79, 26], [82, 28], [85, 26]], ink).rect(75, 28, 3, 2, pink).line([[76, 30], [76, 31]], ink).line([[60, 28], [65, 29]], fur[6]).line([[87, 29], [92, 28]], fur[6]);

  // The reels, and the sliders under them.
  box(p, 146, 22, 60, 50, (l) => {
    l.rect(149, 25, 54, 44, body[1]);
    for (const [x, fat, a] of [[162, 8, 0.2], [190, 10, 0.9]]) { l.oval(x, 39, 13, 13, ink).ring(x, 39, 12, 12, cyan).oval(x, 39, fat, fat, rose); for (let k = 0; k < 3; k++) { const t = a + k * 2.094; l.line([[x, 39], [x + 11 * Math.cos(t), 39 + 11 * Math.sin(t)]], cyan, 3); } l.oval(x, 39, 3, 3, gold).oval(x, 39, 1, 1, ink); }
    l.line([[151, 45], [155, 57], [168, 60]], rose).line([[184, 60], [198, 57], [201, 45]], rose).rect(167, 55, 18, 8, body[4]).rect(167, 55, 18, 1, body[6]).rect(171, 58, 10, 2, ink);
    for (let i = 0; i < 4; i++) l.rect(152 + i * 4, 65, 3, 3, [pink, gold, cyan, body[4]][i]); l.rect(188, 64, 12, 4, ink).rect(190, 65, 2, 2, gold).rect(193, 65, 2, 2, gold).rect(196, 65, 2, 2, gold);
  });
  box(p, 146, 73, 60, 22, (l) => { const up = [9, 6, 3, 2, 5, 8, 10, 7, 4]; up.forEach((k, i) => { const x = 151 + i * 6; l.rect(x, 77, 1, 14, ink).rect(x - 1, 76 + k, 4, 3, LED[9 - Math.floor(k * 0.9)]).rect(x - 1, 79 + k, 4, 1, ink); }); });

  // What the lights do to the polish.
  for (const [x, n, c] of [[60, 28, amber], [92, 28, amber], [128, 7, rose], [150, 50, blue[3]]]) p.rect(x, 96, n, 1, c);
  return p;
};
