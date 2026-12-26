// Our own: the baker at work, seen across the counter, with the oven lit behind.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A baker piping cream on a tall strawberry cake, with a mixer, a tower of cream puffs and a lit oven.';

const { floor, round, sin, cos, PI } = Math;
const pink = shades('#e7b9b1'), pale = '#f0d5cc', coral = shades('#e27c6a'), cream = shades('#eae6be'), blue = shades('#b5d7db'), ink = '#5b2c35', white = '#fdf8ef', gold = shades('#dc9f5e'), berry = shades('#cf4550'), leaf = '#8fae7c', glow = '#ffd98c', skin = shades('#eab595'), hair = '#7a4540';

/** A strawberry standing on its shoulders, point up. */
const straw = (p, x, y, r = 3) => part(p, (l) => l.poly([[x - r, y], [x - r * 0.9, y - r * 0.9], [x, y - r * 2.1], [x + r * 0.9, y - r * 0.9], [x + r, y]], berry[4]).rect(x + r - 1, y - r, 1, r, berry[3]).dot(x - 1, y - r, berry[6]).dot(x + 1, y - 1, cream[4]), ink);
/** A rosette of cream. */
const rose = (l, x, y, r = 2.6) => l.oval(x, y, r, r * 0.8, white).line([[x - r + 1, y + 1], [x + r - 1, y]], pale).dot(x, y - round(r * 0.8), white);
/** A cream puff. */
const puff = (p, x, y, r) => part(p, (l) => l.oval(x, y, r, r * 0.88, gold[4]).oval(x - r * 0.2, y - r * 0.25, r * 0.65, r * 0.5, gold[5]).rect(x - r * 0.5, y - r * 0.55, 2, 1, white).each((c, i, j) => (j > y + r * 0.45 ? gold[3] : c)), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([pale, pale, pink[5], pink[5]], (x, y) => y / 70, { soft: 0.5 }));
  // Tiles over the counter.
  for (let y = 48; y < 90; y++) for (let x = 0; x < w; x++) p.dot(x, y, (y - 48) % 9 === 0 ? pink[4] : (x + (floor((y - 48) / 9) % 2) * 7) % 14 === 0 ? pink[4] : pink[6]);
  p.rect(0, 46, w, 2, pink[4]).rect(0, 46, w, 1, white);

  // The window: morning over the roofs, under a striped blind.
  part(p, (l) => { l.rect(90, 6, 62, 46, white).rect(94, 10, 54, 38, blue[5]); l.rect(94, 10, 54, 10, blue[4]).oval(134, 22, 5, 5, cream[5]).oval(108, 26, 8, 3, white).oval(114, 24, 5, 3, white); for (const [x, y, n] of [[94, 38, 14], [106, 34, 16], [120, 39, 13], [131, 35, 17]]) l.rect(x, y, n, 48 - y, blue[3]).poly([[x - 1, y], [x + n * 0.3, y - 5], [x + n * 0.7, y - 5], [x + n, y]], coral[3]).rect(x + 3, y + 3, 2, 3, glow); l.rect(148, 10, 4, 38, white).rect(120, 10, 2, 38, white).rect(94, 28, 54, 2, white); }, ink);
  part(p, (l) => { for (let i = 0; i < 11; i++) l.rect(88 + i * 6, 4, 6, 10, i % 2 ? white : coral[4]).oval(90.5 + i * 6, 14, 2.6, 2, i % 2 ? white : coral[4]); l.rect(88, 4, 66, 2, coral[3]); }, ink);

  // Copper pans on a rail.
  p.rect(4, 7, 74, 2, ink).rect(4, 7, 74, 1, gold[5]);
  for (const [x, r] of [[14, 8], [33, 7], [50, 6], [65, 5]]) { part(p, (l) => l.rect(x - 1, 9, 3, 12, gold[3]).rect(x - 1, 9, 1, 12, gold[5]).oval(x, 21 + r, r, r, gold[3]).oval(x - 1, 20 + r, r - 2, r - 2, gold[4]).curve([[x - r * 0.6, 22 + r], [x - r * 0.5, 18 + r], [x, 15 + r]], gold[6]), ink); }
  // A shelf of jars.
  part(p, (l) => l.rect(164, 32, 96, 3, white).rect(164, 34, 96, 1, pink[4]), ink);
  for (const [x, n, c, top] of [[168, 14, cream, coral], [182, 18, coral, cream], [195, 12, blue, coral], [208, 17, cream, blue], [222, 13, pink, coral], [236, 18, blue, cream], [249, 14, coral, blue]]) part(p, (l) => l.rect(x, 32 - n, 10, n, c[4]).rect(x, 32 - n, 2, n, c[6]).rect(x + 8, 32 - n, 2, n, c[3]).rect(x + 1, 29 - n, 8, 3, top[4]).rect(x + 3, 32 - round(n * 0.65), 5, 4, white), ink);

  // The oven, with croissants in it.
  part(p, (l) => l.rect(204, 42, 52, 48, blue[4]).rect(204, 42, 52, 2, blue[6]).rect(204, 44, 2, 44, blue[6]).rect(253, 44, 3, 44, blue[3]).rect(204, 51, 52, 1, blue[2]), ink);
  for (const x of [212, 222, 238, 248]) p.oval(x, 47, 1.6, 1.6, ink).dot(x - 1, 46, coral[4]); p.rect(228, 46, 6, 3, ink).rect(229, 47, 4, 1, glow);
  part(p, (l) => l.rect(209, 56, 42, 28, bands([gold[2], gold[3], gold[4]], (x, y) => (y - 54) / 32, { soft: 0.6 })).rect(209, 66, 42, 1, ink).rect(209, 78, 42, 1, ink), ink);
  p.rect(211, 53, 38, 1, white);
  for (const [x, y] of [[215, 65], [230, 65], [245, 65], [222, 77], [238, 77]]) p.stamp(x - 6, y - 6, '....iii....\n..iigGgii..\n.igGdgGdgi.\nigGdgGdggdi\nigdii.iigdi\n.ii.....ii.', { i: ink, g: gold[5], G: glow, d: gold[2] });

  // The counter: marble on top, drawers in front.
  p.rect(0, 87, w, 30, cream[6]).rect(0, 86, w, 1, ink).rect(0, 93, w, 1, cream[3]).rect(0, 94, w, 1, ink).rect(0, 95, w, 22, coral[4]).rect(0, 95, w, 2, coral[2]);
  for (const [x, n] of [[12, 34], [70, 22], [120, 40], [186, 28], [232, 18]]) p.line([[x, 90], [x + n, 90]], cream[4]).line([[x + n + 3, 91], [x + n + 9, 91]], cream[4]);
  for (let x = -14; x < w; x += 48) { p.rect(x, 100, 44, 20, coral[5]).rect(x, 100, 44, 1, coral[6]).rect(x + 43, 100, 1, 20, coral[3]).rect(x, 100, 1, 20, coral[6]).rect(x + 45, 97, 1, 20, coral[3]); part(p, (l) => l.rect(x + 16, 106, 12, 2, gold[5]), ink); }

  // The baker: jacket, scarf, face, and a hat that has risen well.
  part(p, (l) => l.line([[84, 58], [77, 72], [84, 84]], cream[6], [8, 8, 6]).oval(86, 84, 3, 2.4, skin[4]), ink);
  part(p, (l) => l.blob([[82, 86], [81, 62], [87, 52], [97, 50], [107, 52], [112, 60], [112, 86]], (x) => (x > 105 ? cream[4] : white)), ink);
  for (const y of [62, 69, 76, 83]) p.dot(93, y, coral[3]).dot(101, y, coral[3]);
  p.line([[89, 57], [89, 86]], cream[4]);
  part(p, (l) => l.poly([[88, 50], [107, 50], [103, 57], [98, 59], [92, 56]], coral[4]).poly([[98, 58], [104, 57], [104, 64], [99, 62]], coral[3]), ink);
  part(p, (l) => l.oval(98, 41, 9, 9.5, skin[4]).rect(88, 33, 5, 10, hair).rect(87, 42, 4, 4, hair).oval(89, 43, 1.6, 2, skin[4]).oval(108, 43, 1.6, 1.4, skin[4]), ink);
  p.rect(100, 40, 1, 3, ink).rect(105, 40, 1, 3, ink).rect(97, 45, 3, 1, coral[5]).rect(105, 45, 2, 1, coral[5]).line([[100, 47], [102, 48], [104, 47]], berry[3]).line([[99, 37], [101, 37]], hair).line([[104, 37], [106, 37]], hair);
  part(p, (l) => { l.oval(90, 20, 7, 7, white).oval(99, 16, 8, 8, white).oval(107, 21, 6.5, 6.5, white).rect(88, 22, 20, 12, white).each((c, x, y) => (x > 104 && y > 18 ? cream[4] : c)); l.rect(88, 29, 21, 6, white).rect(88, 29, 21, 1, cream[3]).line([[94, 22], [95, 28]], cream[4]).line([[101, 21], [101, 28]], cream[4]); }, ink);

  // The cake: three tiers with coral icing that runs, cream, and strawberries.
  part(p, (l) => l.rect(146, 82, 8, 5, blue[4]).oval(150, 87, 11, 2, blue[3]).rect(124, 80, 52, 3, blue[5]).rect(124, 82, 52, 1, blue[3]), ink);
  for (const [x, y, n, high] of [[128, 65, 44, 15], [134, 52, 32, 13], [140, 40, 20, 12]]) {
    part(p, (l) => { l.rect(x, y, n, high, (i) => (i > x + n * 0.76 ? cream[3] : i < x + n * 0.14 ? white : cream[5])).rect(x, y + high - 4, n, 1, pink[4]); for (let i = 0; i < n; i++) { const d = 3 + round(1.7 * sin(i * 0.95 + x) + 1.3 * sin(i * 0.41 + y)); l.rect(x + i, y, 1, d, i > n * 0.76 ? coral[3] : coral[4]); } l.rect(x + 1, y, n - 2, 1, coral[6]); }, ink);
    part(p, (l) => { for (let i = 0; i <= n / 5; i++) rose(l, x + 1 + i * ((n - 2) / floor(n / 5)), y + high - 1, 2); }, null);
  }
  for (const x of [131, 169]) straw(p, x, 64, 2.6); for (const x of [137, 163]) straw(p, x, 51, 2.4);
  part(p, (l) => { for (let i = 0; i < 4; i++) rose(l, 142.5 + i * 5, 39, 2.8); }, ink);
  straw(p, 145, 37, 3); straw(p, 155, 37, 3); straw(p, 150, 36, 4);
  // The arm with the piping bag, over the middle tier.
  part(p, (l) => l.poly([[114, 46], [122, 43], [133, 56], [131, 58]], blue[5]).poly([[131, 58], [133, 56], [136, 60], [134, 61]], gold[4]).line([[115, 47], [121, 44]], blue[3]), ink);
  part(p, (l) => l.line([[107, 58], [112, 68], [118, 56]], white, [9, 7, 6]).line([[111, 69], [116, 62]], cream[4], 2), ink);
  part(p, (l) => l.oval(120, 51, 4, 3.6, skin[4]).line([[120, 49], [123, 49]], skin[3]).line([[120, 52], [123, 52]], skin[3]), ink);

  // A tower of cream puffs, held together by sugar.
  part(p, (l) => l.rect(169, 84, 38, 2, blue[5]).rect(176, 86, 24, 1, blue[3]), ink);
  for (let j = 0; j < 6; j++) { const n = [4, 4, 3, 3, 2, 1][j]; for (let i = 0; i < n; i++) puff(p, 188 + (i - (n - 1) / 2) * 8.4, 79 - j * 7, 4.5); }
  for (const [x, y] of [[178, 70], [190, 64], [184, 55], [195, 73], [189, 46]]) p.line([[x - 5, y + 2], [x, y], [x + 6, y + 3]], glow);
  straw(p, 188, 39, 2.6);

  // The mixer, with its bowl.
  part(p, (l) => { l.rect(6, 82, 40, 5, blue[3]).rect(6, 82, 40, 1, blue[5]).blob([[6, 82], [7, 62], [16, 60], [19, 68], [19, 82]], blue[4]).blob([[4, 60], [6, 50], [16, 46], [40, 48], [48, 54], [44, 61], [22, 63], [8, 64]], bands([blue[6], blue[4], blue[3]], (x, y) => (y - 46) / 18, { soft: 0 })).rect(36, 62, 4, 6, white); }, ink);
  p.oval(15, 55, 2.4, 2.4, ink).oval(15, 55, 1.4, 1.4, coral[4]).line([[24, 55], [36, 55]], white);
  part(p, (l) => l.poly([[25, 68], [51, 68], [48, 79], [43, 83], [33, 83], [28, 79]], (x) => (x > 43 ? pink[3] : x < 30 ? white : pink[5])).rect(24, 67, 28, 2, white), ink);
  // Flour, and a bowl of strawberries.
  part(p, (l) => l.blob([[55, 86], [54, 70], [57, 64], [68, 64], [71, 70], [71, 86]], (x) => (x > 66 ? cream[3] : cream[4])).rect(57, 73, 10, 6, white).line([[59, 75], [65, 75]], coral[4]).line([[60, 77], [64, 77]], coral[4]).rect(56, 62, 13, 3, white), ink);

  // Tarts on a tray in front of the oven.
  part(p, (l) => l.rect(208, 85, 50, 2, gold[3]).rect(208, 85, 50, 1, gold[5]), ink);
  for (const x of [215, 227, 239, 251]) { part(p, (l) => l.poly([[x - 5, 80], [x + 5, 80], [x + 3.6, 85], [x - 3.6, 85]], gold[4]).rect(x - 5, 79, 11, 1, gold[6]).rect(x - 1, 81, 1, 3, gold[2]).rect(x + 2, 81, 1, 3, gold[2]).rect(x - 3, 77, 7, 2, white), ink); straw(p, x, 77, 2.6); }
  return p;
};
