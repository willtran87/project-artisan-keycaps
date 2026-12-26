// Our own: an anglerfish with its lamp out, and the only sunshine for three miles down put to use.
import { Pic, bands, hash, mix, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An anglerfish waiting behind its lamp in the deep, and a crab who has put up a deck chair in the light.';

const ink = '#060d12', night = '#0e1a22', dark = '#12252f', deep = '#17303d', blue = '#1c4354', steel = '#1f5a6d', teal = '#24748a', sea = '#2b91a0', bright = '#31adb4', mint = '#89cbcc', pale = '#d3ece6', sun = '#ffe49a', gold = '#f0b858', coral = '#d9695f', rust = '#9c4350';
const { PI, abs, cos, floor, hypot, round, sin } = Math;

export default (w, h) => {
  const LX = 98, LY = 27, p = new Pic(w, h, bands([deep, dark, dark, night], (x, y) => y / 100, { soft: 0.6 }));
  // The light of the lamp, in rings that get weaker.
  p.all(bands([mix(sea, sun, 0.25), teal, steel, blue, deep, null], (x, y) => hypot(x - LX, (y - LY) * 1.05) / 82, { soft: 0.5 }));
  for (let i = 0; i < 70; i++) { const x = floor(hash(i, 1, 4, 1) * w), y = floor(hash(i, 2, 4, 1) * 92); p.dot(x, y, hypot(x - LX, y - LY) < 60 ? mint : i % 3 ? blue : teal); }
  // Smoke from a chimney on the sea floor, and the chimney.
  for (let i = 0; i < 16; i++) { const t = i / 15, x = 24 + 9 * sin(t * 5) - t * 10, y = 56 - t * 62, r = 6 + t * 11; p.oval(x, y, r, r * 0.8, i % 2 ? '#0a141b' : ink); }
  for (let i = 0; i < 16; i++) { const t = i / 15, x = 24 + 9 * sin(t * 5) - t * 10, y = 56 - t * 62, r = 6 + t * 11; p.curve([[x + r * 0.2, y - r * 0.7], [x + r * 0.8, y - r * 0.35], [x + r * 0.9, y + r * 0.2]], t < 0.6 ? steel : blue); }
  part(p, (l) => l.poly(smooth([[18, 56], [24, 53], [31, 56], [32, 68], [37, 78], [38, 92], [46, 104], [50, 118], [-4, 118], [2, 100], [8, 92], [10, 76], [16, 68]], true, 4), (x, y) => (x > 29 + (y - 56) * 0.12 ? steel : x > 22 ? blue : deep)).each((c, x, y) => (noise(x / 4, y / 5, 2, 1) > 0.64 ? dark : c)), ink);

  // The floor.
  const ground = (x) => 97 + 2.5 * sin(x / 17) + 1.5 * sin(x / 6.5 + 1);
  for (let x = 0; x < w; x++) for (let y = round(ground(x)); y < h; y++) p.dot(x, y, y === round(ground(x)) ? (abs(x - LX) < 46 ? mint : abs(x - LX) < 80 ? sea : blue) : bands([bright, sea, teal, steel, blue, deep, dark], (a, b) => (hypot(a - LX, (b - LY) * 0.9) + (b - 97) * 1.4 - 60) / 82, { soft: 0.5 })(x, y));
  for (const [x, y, r] of [[56, 106, 7], [150, 109, 9], [176, 106, 6], [240, 105, 11], [222, 111, 7]]) part(p, (l) => l.oval(x, y, r, r * 0.55, abs(x - LX) < 60 ? teal : deep).rim(() => (abs(x - LX) < 60 ? bright : steel), null), ink);

  // Tube worms by the chimney.
  for (const [x, y, n, k] of [[42, 104, 22, 2], [48, 106, 15, 3], [54, 103, 25, 1], [60, 107, 13, 4], [7, 106, 20, -1], [14, 109, 14, 1]]) { part(p, (l) => l.curve([[x, y], [x + 1, y - n * 0.5], [x + k, y - n]], pale, 3), ink); part(p, (l) => l.oval(x + k, y - n - 3, 2.4, 3.6, coral).line([[x + k, y - n - 5], [x + k, y - n]], rust), ink); }

  // The fish: tail, fins, body.
  const rays = (l, from, tips, c) => { for (const t of tips) l.line([from, t], c); };
  part(p, (l) => { l.blob([[222, 52], [240, 40], [254, 34], [251, 50], [257, 62], [250, 74], [253, 90], [238, 80], [222, 72]], steel); rays(l, [226, 62], [[250, 39], [249, 52], [254, 62], [248, 74], [249, 86]], deep); }, ink);
  part(p, (l) => { l.blob([[196, 26], [208, 10], [222, 8], [232, 20], [232, 40], [214, 40]], steel); rays(l, [208, 36], [[208, 13], [216, 10], [224, 12], [230, 22]], deep); }, ink);
  const fish = part(p, (l) => l.blob([[133, 47], [142, 33], [160, 23], [184, 19], [208, 27], [224, 44], [230, 60], [224, 78], [206, 94], [180, 102], [154, 101], [134, 95], [122, 84], [118, 72], [126, 70], [140, 76], [150, 66], [146, 54]], bands([bright, sea, teal, teal, steel, steel, blue, deep], (x, y) => (hypot(x - 118, (y - 34) * 1.1) - 16) / 104, { soft: 0.5 })), ink);
  // Its mouth, with room for more.
  part(p, (l) => l.blob([[131, 50], [146, 50], [162, 56], [170, 68], [164, 80], [148, 86], [130, 82], [119, 72], [128, 68]], ink).blob([[146, 74], [160, 70], [164, 77], [150, 83], [136, 81]], rust), ink);
  for (const [x, y, n, k] of [[134, 49, 11, -1], [140, 49, 7, 0], [146, 50, 14, 0], [152, 52, 8, 1], [158, 55, 11, 1], [164, 60, 7, 1]]) part(p, (l) => l.poly([[x - 2, y], [x + 2, y], [x + k, y + n]], pale), ink);
  for (const [x, y, n, k] of [[122, 75, 13, -2], [128, 80, 8, 0], [134, 84, 16, -1], [141, 86, 8, 1], [148, 87, 12, 1], [156, 85, 7, 1]]) part(p, (l) => l.poly([[x - 2, y], [x + 2.5, y], [x + k, y - n]], pale), ink);
  p.curve([[118, 74], [128, 84], [144, 90], [162, 88], [172, 76], [173, 64], [166, 54], [152, 47], [134, 46]], sea);
  // Eye, side fin, warts, and the row of little lights along its side.
  part(p, (l) => l.oval(164, 38, 6.4, 6.4, pale).oval(162, 39, 3.4, 3.4, gold).oval(161.5, 39.5, 1.6, 1.8, ink), ink); p.poly([[156, 34], [160, 30], [170, 30], [172, 37]], teal).line([[156, 35], [172, 38]], ink);
  part(p, (l) => { l.blob([[186, 66], [198, 60], [214, 60], [218, 70], [212, 82], [198, 84], [188, 76]], teal); rays(l, [189, 71], [[212, 63], [215, 71], [210, 80], [200, 82]], deep); }, ink);
  for (const [x, y] of [[180, 28], [190, 36], [202, 38], [178, 46], [196, 50], [212, 50], [180, 58], [176, 92], [192, 92]]) p.rect(x, y, 2, 2, deep).dot(x, y, sea);
  for (let i = 0; i < 8; i++) p.rect(170 + i * 7, round(96 - i * i * 0.52), 2, 2, mint);

  // The rod and the lamp.
  part(p, (l) => l.curve([[158, 25], [152, 10], [134, 3], [112, 6], [100, 18]], steel, [5, 3, 2, 2]), ink);
  p.curve([[156, 20], [150, 8], [134, 2], [113, 5]], bright);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; p.line([[LX + 11 * cos(a), LY + 11 * sin(a)], [LX + (i % 2 ? 14 : 17) * cos(a), LY + (i % 2 ? 14 : 17) * sin(a)]], sun); }
  part(p, (l) => l.oval(LX, LY, 6.5, 6.5, gold).oval(LX - 0.6, LY - 0.6, 5, 5, sun).oval(LX - 2, LY - 2, 1.6, 1.6, '#fffbe6').rect(LX, LY - 9, 3, 4, teal), ink);

  // The crab in its chair, a drink beside it.
  p.oval(92, 105, 20, 2, blue);
  part(p, (l) => l.line([[78, 104], [100, 90]], gold, 2).line([[84, 90], [104, 104]], gold, 2), ink);
  part(p, (l) => l.poly([[72, 80], [76, 78], [88, 95], [106, 92], [107, 96], [86, 99]], (x, y) => ((x + y) % 7 < 3 ? coral : pale)), ink);
  part(p, (l) => { for (const [a, b] of [[96, 97], [101, 96], [105, 97]]) l.line([[91, 90], [a, b - 8], [a + 3, b - 3]], rust); l.line([[82, 88], [76, 94]], rust, 2).oval(75, 96, 2.6, 2, coral).line([[92, 86], [99, 80]], rust, 2).oval(101, 78, 3, 2.6, coral).poly([[101, 78], [105, 74], [105, 78]], null); l.oval(87, 87, 7.5, 5.4, coral).rect(82, 77, 2, 6, coral).rect(88, 76, 2, 6, coral); }, ink);
  part(p, (l) => l.rect(80, 74, 5, 4, gold).rect(86, 73, 5, 4, gold).rect(81, 75, 3, 2, ink).rect(87, 74, 3, 2, ink).rect(85, 74, 1, 1, gold), ink);
  p.line([[85, 89], [87, 90], [89, 89]], ink).line([[82, 85], [84, 84]], '#f0a08c');
  part(p, (l) => l.rect(113, 96, 6, 7, mint).rect(113, 98, 6, 5, gold).line([[117, 96], [120, 91]], pale), ink);
  return p;
};
