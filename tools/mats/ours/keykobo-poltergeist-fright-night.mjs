// Our own: the noise in the study, and who is making it.
import { Pic, bands, hash, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A ghost banging a saucepan in a dark study while keycaps, books and the tea fly about the room.';

const ink = '#020102', night = '#0b0418', deep = '#13062a', plum = '#1d0b53', violet = '#33207a', lilac = '#5b46a6', haze = '#8d7fc4', cream = '#c7c6a8', white = '#ecebd2', gold = '#ba7600', amber = '#e6a52c', glow = '#ffdc7d', wood = ['#160b1c', '#2a1522', '#43222a', '#5e3430', '#7d4a38'], pot = ['#3a3550', '#5d5777', '#8a84a0'], wine = '#7b2a4a';

/** A keycap turning in the air. */
function cap(p, x, y, r, turn, tone) {
  const c = Math.cos(turn), s = Math.sin(turn), at = (a, b) => [x + (a * c - b * s) * r, y + (a * s + b * c) * r];
  part(p, (l) => l.poly([at(-0.7, -0.8), at(0.7, -0.8), at(1, 0.8), at(-1, 0.8)], tone[0]).poly([at(-0.62, -0.8), at(0.62, -0.8), at(0.6, 0.3), at(-0.6, 0.3)], tone[1]).line([at(-0.6, -0.8), at(0.6, -0.8)], tone[2]), ink);
}
const CREAM = ['#85826f', cream, white], GOLD = ['#7a4a08', gold, amber], LILAC = [violet, lilac, haze];

/** A book, open or shut, in the air. */
const book = (p, x, y, turn, c, open) => part(p, (l) => {
  const k = Math.cos(turn), s = Math.sin(turn), at = (a, b) => [x + a * k - b * s, y + a * s + b * k];
  if (open) l.poly([at(-12, -5), at(0, 0), at(12, -5), at(12, 5), at(0, 10), at(-12, 5)], c).poly([at(-10, -6), at(0, -2), at(0, 7), at(-10, 3)], white).poly([at(10, -6), at(0, -2), at(0, 7), at(10, 3)], cream).line([at(-8, -2), at(-2, 1)], lilac).line([at(-8, 1), at(-2, 4)], lilac).line([at(8, -2), at(2, 1)], lilac);
  else l.poly([at(-9, -6), at(9, -6), at(9, 6), at(-9, 6)], c).poly([at(-9, 3), at(8, 3), at(8, 6), at(-9, 6)], cream).line([at(-6, -6), at(-6, 2)], amber).line([at(-1, -2), at(5, -2)], amber);
}, ink);

export default (w, h) => {
  const lamp = (x, y) => Math.hypot(x - 204, (y - 58) * 1.1) / 150;
  const p = new Pic(w, h, bands([lilac, violet, violet, plum, plum, deep, deep, night], lamp, { soft: 0.7 }));
  // Panels on the wall, and a picture that has turned round to look.
  for (let x = 6; x < w; x += 42) { p.rect(x, 0, 1, 84, night).rect(x + 1, 0, 1, 84, lamp(x, 40) < 0.4 ? haze : lamp(x, 40) < 0.7 ? violet : plum); }
  p.rect(0, 84, w, 4, wood[1]).rect(0, 84, w, 1, wood[3]).rect(0, 88, w, 1, ink);
  for (let y = 89; y < h; y++) for (let x = 0; x < w; x++) p.dot(x, y, bands([wood[4], wood[3], wood[2], wood[1], wood[1], wood[0]], (a, b) => Math.hypot(a - 196, (b - 96) * 2) / 190, { soft: 0.7 })(x, y));
  for (const y of [94, 101, 110]) p.rect(0, y, w, 1, wood[0]);
  for (let i = 0; i < 18; i++) { const j = i % 3; p.rect((i * 61) % w, [89, 95, 102][j], 1, [5, 6, 8][j], wood[0]); }

  // The window, with rain on it.
  part(p, (l) => l.rect(12, 8, 44, 54, wood[3]).rect(12, 8, 44, 1, wood[4]).rect(9, 62, 50, 4, wood[3]).rect(9, 62, 50, 1, wood[4]), ink);
  p.rect(16, 12, 36, 46, bands([deep, plum, violet, violet], (x, y) => (y - 12) / 46, { soft: 0.7 }));
  for (let x = 16; x < 52; x++) for (let y = Math.round(52 - 8 * noise(x / 6, 3, 3)); y < 58; y++) p.dot(x, y, night);
  p.line([[43, 12], [38, 22], [42, 23], [35, 34], [39, 35], [33, 46]], white);
  for (let i = 0; i < 16; i++) { const x = 17 + hash(i, 1, 1, 9) * 32, y = 13 + hash(i, 2, 1, 9) * 40; p.line([[x, y], [x - 1, y + 3]], haze); }
  part(p, (l) => l.rect(32, 10, 3, 50, wood[3]).rect(14, 33, 40, 3, wood[3]), ink);
  // Curtains that move, though the window is shut.
  for (const [x, s] of [[10, -1], [58, 1]]) { const l = part(p, (q) => q.blob([[x - 6, 4], [x + 6, 4], [x + 5, 30], [x + s * 14 + 6, 60], [x + s * 20, 76], [x + s * 10 - 4, 74], [x - 5, 34]], wine), ink); l.each((c, u, v) => (c === ink ? c : (Math.floor((u - s * Math.max(0, v - 30) * 0.4 + 80) / 3) % 2 ? '#571c3a' : c))); p.put(l); }
  part(p, (l) => l.rect(-2, 3, 78, 2, gold).oval(76, 4, 2.4, 2.4, amber), ink);

  // Shelves on the right, mostly empty by now.
  part(p, (l) => l.rect(226, 6, 40, 82, wood[2]).rect(230, 10, 34, 20, night).rect(230, 34, 34, 22, night).rect(230, 60, 34, 24, night).rect(226, 6, 40, 1, wood[4]), ink);
  for (const [x, y, a, c] of [[232, 16, 14, wine], [236, 13, 17, violet], [241, 18, 12, gold], [248, 14, 16, lilac], [254, 17, 13, wine], [234, 40, 16, gold], [252, 42, 14, violet], [257, 38, 18, wine], [240, 66, 18, lilac], [246, 70, 14, wine], [251, 64, 20, violet]]) p.rect(x, y, 4, a, c).rect(x, y, 1, a, haze).rect(x, y + 2, 4, 1, amber);
  p.line([[241, 50], [246, 41]], cream, 3);

  // The desk, the lamp that will not stand still, and the board without its caps.
  part(p, (l) => l.rect(92, 76, 126, 5, wood[4]).rect(92, 80, 126, 1, wood[2]).rect(98, 82, 26, 26, wood[3]).rect(186, 82, 26, 26, wood[3]), ink);
  for (const x of [101, 189]) for (const y of [84, 96]) part(p, (l) => l.rect(x, y, 20, 9, wood[2]).rect(x, y, 20, 1, wood[4]).rect(x + 8, y + 4, 4, 2, amber), ink);
  p.rect(126, 82, 59, 24, night);
  part(p, (l) => l.poly([[112, 70], [176, 70], [180, 76], [108, 76]], pot[1]).rect(108, 76, 73, 2, pot[0]).line([[112, 70], [176, 70]], pot[2]), ink);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) { const x = 114 + i * 5 - j; if (!(j === 1 && (i === 3 || i === 9)) && !(j === 0 && i === 10)) p.rect(x, 71 + j * 3, 3, 2, ink).dot(x + 1, 71 + j * 3, amber); else p.rect(x, 70 + j * 3, 4, 3, cream); }
  part(p, (l) => l.oval(204, 74, 7, 2, gold).line([[204, 73], [212, 60], [203, 50]], gold, 2), ink);
  part(p, (l) => l.poly([[196, 44], [208, 42], [214, 54], [193, 57]], amber).line([[196, 44], [193, 57]], glow, 2), ink); p.line([[195, 58], [213, 55]], white, 2);

  // The ghost, having the night of its life.
  const g = part(p, (l) => l.line(smooth([[142, 44], [160, 60], [176, 58], [184, 66], [196, 62]]), white, [20, 15, 9, 5, 1]).blob([[112, 32], [116, 18], [128, 11], [142, 14], [150, 26], [152, 42], [146, 54], [128, 52], [115, 46]], white), ink);
  g.each((c, x, y) => (c === ink ? c : (x - 126) * 0.5 + (y - 26) > 21 || x > 160 ? haze : (x - 126) * 0.5 + (y - 26) > 13 ? cream : c)); p.put(g);
  part(p, (l) => l.line(smooth([[116, 38], [104, 40], [96, 34]]), white, [8, 6, 5]), ink); part(p, (l) => l.line(smooth([[142, 36], [156, 32], [163, 22]]), white, [8, 6, 5]), ink);
  p.line([[118, 35], [118, 41]], white, 3).line([[141, 33], [141, 39]], white, 3);
  p.oval(123, 26, 2.4, 3.6, ink).oval(136, 26, 2.4, 3.6, ink).rect(122, 24, 1, 2, white).rect(135, 24, 1, 2, white).line([[119, 19], [124, 21]], ink).line([[135, 21], [140, 19]], ink);
  part(p, (l) => l.blob([[122, 34], [129, 36], [137, 34], [135, 42], [129, 45], [124, 42]], ink)); p.oval(130, 42, 3, 1.6, wine);
  part(p, (l) => l.oval(83, 32, 5, 11, pot[1], 0.15).oval(81.5, 32, 3.4, 9, pot[0], 0.15).line([[88, 31], [101, 35]], pot[2], 2), ink); p.curve([[86, 23], [88, 31], [86, 41]], pot[2]);
  part(p, (l) => l.line([[160, 24], [176, 12]], wood[4], 2).oval(179, 10, 4, 3, wood[4], -0.6), ink);
  for (const [a, b, c, d] of [[73, 20, 67, 15], [70, 28, 62, 27], [70, 37, 63, 40], [74, 46, 69, 51]]) p.line([[a, b], [c, d]], amber, 2);

  // What it has put in the air: caps in a ring, two books, the tea.
  for (const [i, [x, y, r, t]] of [[72, 62, 5, 0.4], [92, 58, 5, -0.5], [100, 10, 4.6, 0.8], [116, 4, 4, -0.3], [152, 6, 4.6, 0.5], [172, 34, 5, -0.7], [186, 24, 4.6, 0.3], [202, 30, 5, 1], [166, 46, 4, 0.2], [84, 74, 4.6, 0.9], [206, 9, 4.4, -0.5]].entries()) cap(p, x, y, r, t, [CREAM, CREAM, GOLD, CREAM, LILAC][i % 5]);
  book(p, 84, 11, -0.35, wine, true); book(p, 218, 34, 0.5, lilac, false); book(p, 232, 100, 0, wine, true);
  part(p, (l) => l.poly([[186, 38], [195, 34], [198, 41], [190, 45]], white).ring(199, 36, 2, 2, white), ink); part(p, (l) => l.blob([[185, 36], [179, 41], [180, 49], [184, 47], [187, 41]], wood[4]), ink);

  // The cat, who would like it noted that this was not the cat.
  p.oval(46, 107, 24, 3, wood[0]);
  part(p, (l) => l.line(smooth([[62, 90], [68, 78], [64, 66], [69, 60]]), night, [6, 8, 8, 4]).blob([[30, 98], [32, 86], [44, 78], [58, 82], [65, 94], [64, 98]], night).rect(31, 94, 4, 13, night).rect(38, 95, 4, 12, night).rect(55, 95, 4, 12, night).rect(62, 94, 4, 13, night).oval(29, 86, 8, 7, night).poly([[22, 82], [21, 72], [28, 79]], night).poly([[30, 79], [36, 72], [37, 83]], night), lilac);
  for (let i = 0; i < 7; i++) p.line([[34 + i * 5, 84 - 5 * Math.sin((i + 1) / 2.6)], [35 + i * 5, 79 - 6 * Math.sin((i + 1) / 2.6)]], lilac);
  for (const x of [25, 32]) p.oval(x, 86, 2, 2, amber).dot(x, 86, ink).dot(x, 85, ink); p.rect(28, 90, 2, 1, wine).line([[20, 89], [16, 88]], haze).line([[20, 91], [16, 92]], haze);
  return p;
};
