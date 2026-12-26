// Our own: the bench of somebody who took up leatherwork, late in the evening, with every colour of thread.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A leatherworker stitching at a bench by lamplight, with a saddle, a row of tools and spools of thread.';

const L = ['#121016', '#1d1b20', '#29272d', '#37363c', '#47474c', '#5d5c66', '#777585', '#8f8ca0', '#b1aec0', '#d8d5e0'], ink = '#0b0a0e', tan = shades('#b3764a'), wood = shades('#6d5a5a'), warm = '#ffe2a6', skin = '#dba07c', thread = ['#d9574f', '#e8a33f', '#f0d264', '#6fae7c', '#4f9bb8', '#8c74c0', '#d884a8', '#ece7dc'].map((c) => shades(c)), steel = ['#5d6472', '#9aa3b2', '#d4dae2'];

export default (w, h) => {
  const p = new Pic(w, h, L[3]), B = 82;
  // A wall of boards, lighter where the lamp reaches it.
  const near = (x, y) => Math.hypot((x - 150) * 0.72, (y - 40) * 1.1), tone = (c, x, y) => { const d = near(x, y); return L[Math.min(9, L.indexOf(c) + (d < 34 ? 2 : d < 54 ? 1 : 0))]; };
  p.all((x, y) => tone(y % 14 === 13 ? L[2] : (x + Math.floor(y / 14) * 47) % 90 === 0 ? L[2] : L[3], x, y));

  // A window with the night and one other window that is lit.
  part(p, (l) => l.rect(8, 7, 40, 40, L[6]).rect(11, 10, 34, 34, bands(['#171a2c', '#1f243b', '#2b3150'], (x, y) => (y - 10) / 34, { soft: 0.5 })).oval(20, 19, 4, 4, L[9]).oval(22, 18, 3.4, 3.4, '#171a2c').poly([[11, 44], [11, 33], [20, 27], [29, 33], [29, 44]], L[1]).rect(29, 36, 16, 8, L[1]).rect(17, 35, 5, 5, warm).rect(19, 35, 1, 5, L[1]).rect(27, 10, 2, 34, L[6]).rect(11, 26, 34, 2, L[6]).rect(5, 47, 46, 3, L[7]).rect(5, 49, 46, 1, L[5]), ink);
  // Tools in a leather strap, each in its loop: knives, awls, a punch, shears, a mallet.
  const handle = (l, x, y, n, c) => l.blob([[x - 2, y], [x + 2, y], [x + 1.6, y + n * 0.5], [x + 2.4, y + n], [x - 2.4, y + n], [x - 1.6, y + n * 0.5]], c[4]).rect(x + 1, y + 2, 1, n - 3, c[2]);
  part(p, (l) => { for (const [x, n, c] of [[64, 11, tan], [73, 9, thread[0]], [82, 12, tan], [91, 8, thread[4]]]) { l.rect(x - 1, 32, 2, 12, steel[1]).dot(x - 1, 44, steel[2]); handle(l, x, 19, n + 1, c); } l.poly([[61, 34], [67, 34], [67, 43], [61, 39]], steel[1]).line([[61, 39], [67, 43]], steel[2]); l.rect(80, 32, 4, 13, steel[1]).rect(80, 32, 1, 13, steel[2]); }, ink);
  part(p, (l) => l.ring(102, 21, 3, 4, thread[0][2], 0, 2).ring(110, 21, 3, 4, thread[0][4], 0, 2).line([[103, 25], [109, 44]], steel[1], 2).line([[109, 25], [103, 44]], steel[2], 2).oval(106, 34, 1, 1, L[4]), ink);
  part(p, (l) => { l.rect(57, 29, 58, 5, tan[2]).rect(57, 29, 58, 1, tan[4]); for (let x = 59; x < 114; x += 4) l.rect(x, 31, 2, 1, tan[5]); for (const x of [69, 77, 87, 97]) l.rect(x, 29, 1, 5, tan[0]); }, ink);

  // A shelf of thread, because buyers choose the colour.
  part(p, (l) => l.rect(176, 32, 78, 3, wood[4]).rect(176, 32, 78, 1, wood[6]).rect(182, 35, 3, 5, wood[2]).rect(245, 35, 3, 5, wood[2]), ink);
  thread.forEach((c, i) => { const x = 178 + i * 9.4; part(p, (l) => { l.rect(x, 18, 7, 2, wood[5]).rect(x, 30, 7, 2, wood[3]).rect(x + 1, 20, 5, 10, c[4]).rect(x + 5, 20, 1, 10, c[2]); for (let y = 22; y < 30; y += 3) l.rect(x + 2, y, 4, 1, c[2]); }, ink); });
  part(p, (l) => { l.rect(176, 9, 78, 2, wood[4]); for (const [x, n, c] of [[178, 14, L[5]], [194, 18, tan[3]], [214, 12, L[6]], [228, 16, L[4]]]) l.oval(x + 2, 6, 3, 3, c).rect(x + 2, 3, n - 2, 6, c).rect(x + 2, 3, n - 2, 1, L[8]).oval(x + 2, 6, 1, 1, ink); }, ink);

  // The lamp.
  p.line([[150, 0], [150, 8]], ink); part(p, (l) => l.poly([[145, 8], [155, 8], [166, 20], [134, 20]], thread[3][2]).poly([[145, 8], [149, 8], [142, 20], [134, 20]], thread[3][4]).rect(136, 20, 28, 2, warm), ink);

  // The maker, bent over the work: hair tied up, glasses, an apron.
  part(p, (l) => l.blob([[126, 84], [127, 62], [136, 52], [158, 51], [170, 60], [174, 84]], thread[5][3]).poly([[160, 52], [170, 60], [174, 84], [164, 84]], thread[5][2]).poly([[138, 58], [158, 57], [160, 84], [136, 84]], tan[3]).line([[139, 58], [143, 51]], tan[2], 2).line([[157, 57], [153, 51]], tan[2], 2), ink);
  part(p, (l) => l.rect(145, 47, 7, 6, tan[4]).blob([[139, 36], [146, 31], [155, 34], [157, 43], [151, 50], [143, 49], [138, 43]], skin).blob([[138, 38], [139, 30], [148, 26], [158, 30], [160, 42], [156, 44], [154, 36], [144, 35]], '#4a3038').oval(159, 28, 4, 4, '#4a3038').curve([[141, 31], [147, 28], [152, 29]], wood[4]), ink);
  p.ring(143, 42, 2, 2, ink).ring(150, 42, 2, 2, ink).rect(146, 41, 1, 1, ink).rect(142, 43, 3, 1, L[9]).rect(149, 43, 3, 1, L[9]).rect(145, 47, 4, 1, tan[3]);

  // The bench.
  p.rect(0, B, w, h, wood[4]).rect(0, B, w, 1, wood[6]).each((c, x, y) => (y <= B ? c : near(x, 60) < 46 && y < 106 ? wood[5] : c));
  for (const [y, s] of [[88, 20], [95, 90], [104, 50]]) p.rect(0, y, w, 1, wood[3]); for (const [x, y, n] of [[14, 92, 26], [70, 99, 30], [200, 91, 22], [226, 100, 20], [180, 99, 14]]) p.rect(x, y, n, 1, wood[3]);
  part(p, (l) => l.rect(-2, 108, w + 4, 10, wood[2]).rect(-2, 108, w + 4, 1, wood[4]), ink);

  // The mat they are making: grey felt with a black edge, half sewn. The thread is still orange up to here.
  p.poly([[74, 105], [90, 86], [212, 86], [230, 105]], wood[2]);
  part(p, (l) => l.poly([[72, 103], [88, 84], [208, 84], [226, 103]], L[2]).poly([[78, 101], [91, 86], [205, 86], [219, 101]], L[5]).rect(72, 103, 155, 2, L[1]), ink);
  for (let i = 0; i < 34; i++) { const y = 88 + Math.floor(hash(i, 1, 6, 6) * 12), x = 92 + hash(i, 2, 6, 6) * 108; p.line([[x, y], [x + 3, y - 1]], i % 2 ? L[6] : L[4]); }
  for (let x = 74; x < 224; x += 5) p.rect(x, 102, 3, 1, x < 150 ? thread[1][4] : L[4]); for (let i = 0; i < 5; i++) p.line([[77 + i * 3, 98 - i * 3], [78 + i * 3, 97 - i * 3]], thread[1][4]);
  // Arms and hands, a needle in one of them, and the thread that goes up from it.
  part(p, (l) => l.line([[131, 62], [122, 80], [139, 94]], thread[5][4], 7).line([[169, 64], [178, 82], [160, 95]], thread[5][2], 7), ink);
  part(p, (l) => l.blob([[137, 92], [143, 91], [149, 97], [146, 101], [139, 99]], skin).blob([[163, 92], [157, 92], [152, 97], [154, 101], [161, 99]], skin), ink);
  p.line([[152, 95], [149, 88]], steel[2]).curve([[149, 88], [140, 70], [132, 84], [120, 97], [110, 102]], thread[1][4]);

  // A saddle on its stand at the left: panel, seat, flap, then the strap with its iron.
  part(p, (l) => l.line([[22, 70], [13, 107]], wood[3], 3).line([[50, 70], [59, 107]], wood[3], 3).rect(15, 96, 43, 2, wood[3]), ink);
  part(p, (l) => l.blob([[16, 60], [32, 64], [52, 60], [58, 68], [50, 76], [24, 74]], L[8]).each((c, x, y) => ((x + y) % 6 === 0 ? L[6] : c)), ink);
  const flap = part(p, (l) => l.blob([[22, 62], [36, 64], [48, 62], [54, 76], [51, 90], [38, 94], [25, 88], [20, 74]], tan[3]), ink);
  flap.each((c, x, y) => (c === ink ? c : x > 45 + Math.sin(y / 9) * 2 || y > 88 ? tan[2] : c)); p.put(flap);
  p.curve([[24, 70], [23, 78], [28, 87], [38, 91], [47, 88]], tan[5]);
  part(p, (l) => l.blob([[8, 57], [12, 51], [18, 52], [26, 58], [38, 59], [50, 51], [58, 48], [61, 53], [55, 63], [40, 67], [24, 66], [12, 63]], tan[4]).each((c, x, y) => (y > 62 || (x > 54 && y > 56) ? tan[3] : c)), ink);
  p.curve([[13, 53], [25, 60], [38, 61], [50, 54], [57, 50]], tan[6]);
  part(p, (l) => l.line([[36, 68], [37, 92]], tan[2], 3).ring(37, 97, 5, 5, steel[1], 0, 2).rect(32, 101, 11, 2, steel[2]).rect(35, 78, 4, 3, steel[1]), ink);
  // Leather offcuts, a mug of awls and a mallet at the right, and the box it will travel in.
  part(p, (l) => l.rect(231, 84, 27, 22, '#b08a5e').rect(231, 84, 27, 2, '#d0aa78').rect(243, 84, 4, 22, '#d0aa78').rect(234, 96, 7, 5, L[9]), ink);
  part(p, (l) => l.poly([[233, 84], [238, 76], [262, 76], [258, 84]], tan[3]).poly([[231, 84], [224, 78], [250, 77], [256, 84]], '#d0aa78'), ink);
  part(p, (l) => l.line([[66, 109], [84, 111]], tan[5], 3).rect(56, 103, 12, 10, tan[4]).rect(56, 103, 12, 2, tan[6]).rect(65, 105, 3, 8, tan[2]), ink);
  thread.slice(0, 1).forEach((c) => part(p, (l) => l.rect(194, 105, 6, 8, c[4]).rect(192, 104, 2, 10, wood[5]).rect(200, 104, 2, 10, wood[3]), ink));
  p.curve([[200, 112], [208, 113], [214, 109], [220, 112]], thread[0][4]);
  return p;
};
