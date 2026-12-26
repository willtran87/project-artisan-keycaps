// Our own: the sword is on offer, and the kingfisher saw it first.
import { Pic, bands, checks, hash, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A hand lifts a sword out of a violet lake at dusk, near two people in a boat and old standing stones.';

const lilac = shades('#9688b1'), slate = shades('#756d99'), clay = shades('#d8916a'), cream = '#f0ebe4', ink = '#2b2442', dusk = '#c9a6b6', glow = '#f3c9a4', steel = shades('#b9bdd6'), leaf = shades('#7d8a7c'), gold = '#f2b661', bark = shades('#6d4a5c');

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[3], slate[4], lilac[4], '#b096b4', dusk, '#e3b3a4', glow], (x, y) => y / 57, { soft: 0.5 }));
  // Long thin clouds, lit from underneath.
  for (const [x, y, n] of [[96, 9, 60], [118, 12, 74], [104, 15, 34], [176, 24, 72], [196, 27, 70], [2, 30, 40], [96, 33, 36], [106, 36, 46], [214, 41, 50], [150, 45, 40]]) p.rect(x, y, n, 1, y < 20 ? lilac[4] : dusk).rect(x + 5, y + 1, n - 14, 1, y < 20 ? dusk : glow).rect(x + 3, y - 1, n - 20, 1, y < 20 ? lilac[4] : dusk);
  // Hills that are still warm on top.
  hills(p, 50, 9, 40, '#c48f96', 4); hills(p, 56, 8, 30, (x, y, t) => (y < t + 2 ? clay[5] : '#c07f78'), 7);
  hills(p, 61, 3, 22, (x, y, t) => (y === t ? clay[4] : bark[4]), 3);

  // The lake, with the sky upside down in it.
  p.rect(0, 64, w, h, bands([glow, '#e3b3a4', dusk, '#b096b4', lilac[4], slate[4], slate[3]], (x, y) => (y - 64) / 50 + 0.02, { soft: 0.7 })).rect(0, 63, w, 1, bark[2]);
  for (let i = 0; i < 74; i++) { const y = 66 + Math.floor(hash(i, 1, 6, 6) * 47), x = Math.floor(hash(i, 2, 6, 6) * w), n = 4 + Math.floor((y - 60) * 0.25 * hash(i, 3, 6, 6)); p.rect(x, y, n, 1, y < 78 ? cream : i % 3 ? lilac[5] : slate[2]); }
  // Mist lying on it, far out.
  for (const [x, y, n] of [[-6, 66, 70], [20, 68, 74], [120, 65, 90], [150, 67, 60], [204, 69, 60]]) p.rect(x, y, n, 2, cream).rect(x + 6, y + 2, n - 18, 1, checks(cream, null));

  // The hill of stones on the right.
  const mound = part(p, (l) => l.blob([[186, 72], [198, 63], [214, 56], [236, 52], [272, 50], [276, 84], [230, 82], [204, 78]], clay[4]), ink);
  mound.each((c, x, y) => (c === ink ? c : y > 72 + 2 * Math.sin(x / 6) ? clay[2] : y > 63 + 2 * Math.sin(x / 9) ? clay[3] : c)); p.put(mound);
  const stone = (x, y, a, b, lean = 0) => { const l = part(p, (q) => q.poly([[x - a / 2, y], [x - a / 2 + lean, y - b + 2], [x + lean, y - b], [x + a / 2 + lean, y - b + 3], [x + a / 2, y]], lilac[4]), ink); l.each((c, u, v) => (c === ink ? c : u < x - a / 4 + lean * ((y - v) / b) ? cream : u > x + a / 5 ? slate[2] : (v * 3 + u) % 11 === 0 ? slate[4] : c)); p.put(l); };
  stone(208, 61, 5, 14, 1); stone(256, 54, 7, 20, -1);
  stone(221, 64, 8, 25); stone(238, 64, 8, 24, 1); part(p, (l) => l.poly([[214, 40], [216, 35], [244, 35], [245, 41]], lilac[4]).rect(216, 35, 28, 1, cream).rect(216, 39, 29, 1, slate[3]), ink);
  stone(252, 71, 9, 30, -2);
  for (let i = 0; i < 24; i++) { const x = 200 + ((i * 23) % 58), y = 66 + ((i * 7) % 13); if (mound.has(x, y) && mound.has(x + 2, y - 2)) p.dots([[x, y], [x + 1, y - 1]], i % 2 ? lilac[4] : glow); }

  // The boat. One is standing up, which one should not do in a boat.
  p.oval(166, 101, 38, 2, slate[2]);
  part(p, (l) => l.line([[139, 80], [124, 100]], bark[5], 2).poly([[126, 95], [129, 97], [122, 107], [119, 104]], bark[5]), ink);
  part(p, (l) => l.blob([[138, 88], [137, 78], [143, 70], [150, 72], [155, 82], [155, 92]], lilac[2]).blob([[140, 70], [141, 62], [147, 60], [151, 65], [150, 72], [145, 74]], lilac[2]).oval(148, 67, 2, 3, glow).line([[150, 80], [143, 82]], lilac[2], 3), ink); p.dot(149, 66, ink).line([[141, 86], [142, 74]], lilac[4]);
  const man = part(p, (l) => l.blob([[168, 94], [167, 72], [171, 62], [180, 61], [186, 68], [189, 94]], clay[3]), ink); man.each((c, x) => (c === ink ? c : x > 182 ? clay[1] : x < 172 ? clay[5] : c)); p.put(man);
  part(p, (l) => l.line([[173, 67], [161, 63], [150, 54]], clay[4], 4).oval(148, 52, 2, 1.6, glow).line([[147, 51], [144, 49]], glow, 1), ink); p.rect(167, 82, 21, 2, gold);
  part(p, (l) => l.oval(175, 54, 5, 6, glow).blob([[172, 49], [177, 46], [183, 50], [184, 60], [179, 62], [180, 54]], bark[3]).rect(170, 48, 12, 2, gold), ink); p.rect(172, 53, 1, 2, ink).dot(171, 57, bark[4]);
  const boat = part(p, (l) => l.blob([[128, 82], [134, 88], [152, 91], [182, 91], [200, 87], [207, 79], [205, 92], [196, 100], [174, 102], [148, 101], [133, 95]], slate[3]), ink); boat.each((c, x, y) => (c === ink ? c : y > 97 ? slate[1] : (y + Math.round(((x - 167) / 20) ** 2 * 0.8)) % 4 === 0 ? slate[1] : x < 150 ? slate[4] : c)); p.put(boat);
  p.curve([[129, 83], [135, 89], [152, 92], [182, 92], [200, 88], [206, 81]], cream);
  part(p, (l) => l.rect(199, 70, 6, 8, gold).rect(200, 68, 4, 2, bark[2]).rect(200, 78, 4, 2, bark[2]), ink); p.rect(201, 72, 2, 4, cream).line([[202, 81], [203, 86]], ink);

  // The hand and the sword, and the rings it sends over the water.
  const cx = 84, foot = 97;
  for (const [a, b, c] of [[44, 9, lilac[5]], [32, 6.5, cream], [20, 4, cream]]) p.ring(cx, foot, a, b, c).ring(cx, foot + 1, a, b, slate[3], 0, 1).ring(cx, foot, a, b, c);
  for (let y = foot + 6; y < h; y += 2) p.rect(cx - 3 + (y % 4 ? 1 : -1), y, 7, 1, y % 4 ? cream : steel[5]);
  const sleeve = part(p, (l) => l.blob([[69, 98], [72, 88], [77, 76], [78, 68], [90, 68], [92, 78], [97, 89], [100, 98], [84, 102]], cream), ink);
  sleeve.each((c, x, y) => (c === ink ? c : x > 90 + (y - 80) * 0.25 ? steel[3] : Math.abs(x - (80 - (y - 70) * 0.18)) < 0.7 || Math.abs(x - (86 + (y - 72) * 0.1)) < 0.7 ? steel[4] : c)); p.put(sleeve).rect(78, 69, 13, 2, gold);
  part(p, (l) => l.poly([[80, 8], [84, 2], [88, 8], [88, 50], [80, 50]], cream).poly([[84, 2], [88, 8], [88, 50], [84, 50]], steel[4]), ink); p.rect(84, 12, 1, 38, steel[2]).rect(82, 9, 1, 36, '#ffffff');
  part(p, (l) => l.rect(68, 49, 33, 3, gold).rect(66, 47, 4, 5, gold).rect(99, 47, 4, 5, gold).rect(82, 52, 5, 18, bark[3]).oval(84, 71, 3, 3, gold), ink); p.rect(68, 49, 33, 1, cream).oval(84, 50, 2, 2, clay[2]);
  part(p, (l) => l.blob([[76, 57], [79, 53], [89, 53], [92, 58], [92, 66], [88, 69], [79, 69], [76, 65]], glow), ink); for (const y of [57, 61, 65]) p.line([[82, y], [91, y]], clay[2]).line([[82, y + 1], [90, y + 1]], clay[4]); p.line([[78, 58], [78, 66]], cream).line(smooth([[77, 60], [82, 57], [87, 54]]), clay[2]);
  // Drops off the sleeve, and the kingfisher.
  for (const [x, y] of [[66, 88], [103, 86], [62, 82], [106, 79], [72, 83], [98, 81]]) p.rect(x, y, 1, 2, cream);
  part(p, (l) => l.blob([[93, 46], [92, 39], [96, 34], [101, 36], [103, 42], [99, 47]], clay[4]).blob([[97, 47], [99, 38], [104, 39], [106, 47], [108, 52], [104, 50]], slate[2]).oval(96, 33, 4, 4, slate[2]).line([[93, 34], [84, 36]], ink, 2), ink); p.dot(95, 32, cream).rect(97, 34, 2, 2, cream).dots([[101, 41], [103, 44], [97, 30], [99, 32]], steel[5]);

  // The apple tree leans in at the left; they say the island is called after it.
  const bank = part(p, (l) => l.blob([[-10, 92], [14, 90], [34, 96], [44, 105], [40, 120], [-10, 122]], clay[3]), ink); bank.each((c, x, y) => (c === ink ? c : y < 97 + 2 * Math.sin(x / 5) ? clay[5] : y > 107 ? clay[2] : c)); p.put(bank);
  part(p, (l) => l.line(smooth([[12, 104], [16, 82], [10, 62], [18, 42], [34, 28]]), bark[3], [11, 7, 6, 5, 3]).line(smooth([[14, 56], [4, 42], [-4, 36]]), bark[3], [5, 3]).line(smooth([[18, 44], [34, 42], [46, 36]]), bark[3], [4, 2]), ink); p.curve([[11, 100], [14, 82], [8, 62], [16, 43]], bark[5]);
  const crown = p.layer(), lumps = [[4, 10, 15], [26, 8, 16], [48, 14, 13], [6, 30, 12], [30, 24, 13], [52, 30, 9], [16, 20, 14]];
  for (const [i, [x, y, r]] of lumps.entries()) { const l = p.layer(); for (let a = 0; a < 6.2; a += 0.6) l.oval(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.6, r * 0.34 + hash(i, a * 7, 1, 1) * 2, r * 0.3, leaf[3]); l.oval(x, y, r, r * 0.7, leaf[3]).each((c, a, b) => { const t = (b - y) / r + (a - x) / r / 3 + 0.2 * Math.sin(a * 1.1 + i) + 0.16 * Math.sin(b * 1.3 + a * 0.5); return t > 0.4 ? leaf[1] : t > 0.05 ? leaf[2] : t < -0.5 ? leaf[5] : c; }); crown.put(l); }
  p.put(crown.outline(ink));
  for (const [x, y] of [[10, 12], [28, 16], [44, 10], [54, 21], [20, 30], [4, 34], [36, 30], [50, 34], [14, 1]]) part(p, (l) => l.oval(x, y, 2.4, 2.4, clay[4]).rect(x - 1, y - 2, 1, 2, glow), ink);
  for (const [x, y] of [[30, 101], [20, 108]]) part(p, (l) => l.oval(x, y, 2.4, 2.4, clay[5]), ink);
  // Reeds in the near corner on the right.
  for (let i = 0; i < 15; i++) { const x = 212 + ((i * 11) % 48), y = 117 - (i % 3), n = 12 + ((i * 7) % 13); p.curve([[x, y], [x + 1, y - n * 0.6], [x + 3 - (i % 3) * 2, y - n]], i % 2 ? bark[2] : clay[3]); if (i % 3 === 0) part(p, (l) => l.rect(x + 2 - (i % 3), y - n - 5, 2, 6, bark[2]), ink); }
  return p;
};
