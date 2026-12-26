// Our own: the night before the tournament, and the knight of the hedgehog rides out to practise.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A knight on a horse in golden cloth with a hedgehog on it, striped tents, and a real hedgehog watching.';

const ink = '#141014', grey = shades('#3a393c'), gold = shades('#f6b454'), pale = '#fde08a', white = '#f4f1ea', steel = shades('#9a979b'), amber = '#b9772f', bark = shades('#6b4a30');

const HOG = `
......w.w.w.w.......
....wwkwkwkwkww.....
...wkkkkkkkkkkkww...
..wkkwkkwkkwkkkkkw..
.wkkkkkkkkkkkkkkkkw.
.wkkwkkwkkwkkkkkkkkw
wkkkkkkkkkkkkkwwkkkkw
wkkwkkwkkwkkkwwwwkwkkw
wkkkkkkkkkkkkwwwwwwwwkw
.wkkkkkkkkkkkwwwwwwwww.
..wwkkkkkkkkkkwwwwww...
....wkkwwwwwkkwww......
....wwww...wwww........`;

export default (w, h) => {
  const p = new Pic(w, h, bands(['#201c21', '#29272b', '#323135', grey[4], '#4a474a'], (x, y) => y / 74, { soft: 0.5 }));
  stars(p, 70, [steel[4], white, steel[3]], 3, (x, y) => y < 40 && Math.hypot(x - 132, y - 40) > 42);
  // A harvest moon behind him.
  p.oval(132, 40, 40, 40, '#4a4238').oval(132, 40, 35, 35, gold[4]).oval(131, 39, 32, 32, pale);
  for (const [x, y, a] of [[112, 26, 6], [150, 54, 5], [106, 50, 4], [140, 14, 4]]) p.oval(x, y, a, a * 0.6, '#f9d179');
  // The castle, asleep apart from three windows.
  const keep = (x, y, n, c) => { p.rect(x, y, n, 90 - y, c); for (let i = 0; i < n; i += 4) p.rect(x + i, y - 3, 2, 3, c); };
  keep(168, 40, 60, '#29272b'); keep(176, 24, 14, '#29272b'); keep(204, 30, 18, '#29272b'); keep(240, 34, 24, '#29272b'); p.poly([[174, 21], [183, 6], [192, 21]], '#201c21').poly([[238, 31], [252, 14], [266, 31]], '#201c21');
  for (const [x, y] of [[182, 32], [211, 38], [250, 44]]) p.rect(x, y, 2, 4, gold[4]);
  keep(-4, 46, 90, '#29272b');

  // Tents on the left, one of them with somebody still up.
  const tent = (x, y, r, c, lit) => {
    const l = part(p, (q) => q.poly([[x, y - r * 1.75], [x + r * 0.35, y - r * 1.3], [x + r, y - r * 0.85], [x + r * 0.9, y], [x - r * 0.9, y], [x - r, y - r * 0.85], [x - r * 0.35, y - r * 1.3]], c[0]), ink);
    l.each((q, a, b) => { if (q === ink) return q; const t = (a - x) / Math.max(3, b < y - r * 0.85 ? (b - y + r * 1.75) * 1.1 : r), k = Math.floor(t * 3.5 + 10); return b === Math.round(y - r * 0.85) || b === Math.round(y - r * 0.85) + 1 ? c[3] : k % 2 ? c[1] : t > 0.45 ? c[2] : c[0]; }); p.put(l);
    if (lit) p.poly([[x - 5, y], [x, y - r * 0.75], [x + 6, y]], gold[4]).poly([[x - 2, y], [x + 1, y - r * 0.6], [x + 4, y]], pale);
    p.line([[x, y - r * 1.75], [x, y - r * 2.15]], ink).poly([[x, y - r * 2.2], [x - 9, y - r * 2.05], [x, y - r * 1.9]], c[3]);
  };
  tent(62, 80, 15, [grey[5], '#323135', grey[4], amber]); tent(24, 86, 25, [steel[2], grey[3], grey[5], gold[4]], true);

  // The stand on the right, full although it is only practice.
  part(p, (l) => l.rect(196, 58, 66, 26, '#29272b').rect(196, 52, 3, 34, bark[2]).rect(226, 52, 3, 34, bark[2]).rect(255, 52, 3, 34, bark[2]), ink);
  part(p, (l) => { l.poly([[192, 52], [200, 42], [264, 42], [264, 52]], gold[4]); for (let x = 192; x < 264; x += 8) l.oval(x + 4, 52, 3.6, 3.4, (x >> 3) % 2 ? white : gold[4]); l.each((c, x, y) => (y < 52 && Math.floor((x + (y - 47) * ((228 - x) / 90)) / 8) % 2 ? white : c)); }, ink);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const x = 201 + i * 7 + k * 3, y = 65 + k * 8 + Math.round(hash(i, k, 2, 2) * 2), c = [grey[5], amber, steel[3], bark[4], gold[3], steel[5]][Math.floor(hash(i, k, 5, 2) * 6)]; p.rect(x - 2, y + 3, 6, 6, ink).rect(x - 1, y + 3, 4, 6, c).rect(x - 1, y - 1, 4, 4, i % 3 ? '#e6b78c' : '#a8734a').rect(x - 1, y - 2, 4, 2, [ink, white, amber, steel[2]][(i + k) % 4]).dot(x, y + 1, ink).dot(x + 2, y + 1, ink); }

  // The ground, and the fence between the two lanes.
  p.rect(0, 84, w, h, bands(['#4a474a', grey[4], '#323135'], (x, y) => (y - 84) / 30, { soft: 0.6 }));
  part(p, (l) => l.rect(-2, 76, 264, 13, white).each((c, x, y) => (Math.floor((x + y) / 11) % 2 ? grey[2] : y > 85 ? steel[5] : c)).rect(-2, 75, 264, 2, amber), ink);
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 1, 4, 4) * w), y = 93 + Math.floor(hash(i, 2, 4, 4) * 20); p.line([[x, y], [x + 3 + (i % 4), y]], i % 2 ? '#29272b' : '#5a5659'); }
  for (const [x, y] of [[10, 106], [24, 109], [40, 106], [54, 110]]) p.dots([[x, y], [x + 1, y - 1], [x + 2, y - 1], [x + 3, y], [x, y + 1], [x + 3, y + 1]], ink);

  // The horse: legs first, then its tail, its nose, and all that cloth.
  p.oval(124, 109, 58, 4, '#201c21');
  const leg = (pts, c) => part(p, (l) => { l.line(pts, c, [6, 4, 4]); const [x, y] = pts.at(-1); l.poly([[x - 2, y], [x + 2, y], [x + 4, y + 4], [x - 3, y + 4]], bark[2]); }, ink);
  leg([[92, 88], [98, 97], [94, 105]], steel[4]); leg([[146, 88], [158, 90], [160, 99]], steel[4]);
  leg([[86, 88], [79, 97], [80, 105]], white); leg([[134, 88], [135, 98], [134, 105]], white);
  part(p, (l) => l.blob([[82, 60], [74, 60], [66, 70], [64, 86], [68, 96], [73, 88], [76, 76], [84, 68]], white), ink); p.curve([[76, 64], [70, 74], [68, 88]], steel[5]);
  part(p, (l) => l.blob([[164, 30], [172, 36], [180, 46], [181, 52], [176, 55], [168, 50], [160, 46]], white), ink); p.rect(177, 48, 2, 1, ink).line([[172, 53], [177, 52]], ink);
  part(p, (l) => l.poly([[148, 28], [146, 13], [156, 21]], gold[3]), ink); part(p, (l) => l.poly([[153, 22], [157, 9], [163, 23]], gold[4]), ink);
  const cloth = part(p, (l) => l.blob([[84, 56], [100, 54], [120, 57], [118, 76], [118, 93], [104, 95], [90, 93], [73, 96], [76, 78], [79, 64]], gold[4]).blob([[118, 58], [132, 52], [142, 40], [149, 25], [157, 19], [166, 24], [173, 35], [172, 43], [165, 44], [159, 48], [158, 60], [161, 76], [160, 94], [146, 92], [134, 94], [120, 93]], gold[4]), ink);
  cloth.each((c, x, y) => { if (c === ink) return c; const under = (d) => !cloth.has(x, y + d) || cloth.get(x, y + d) === ink; if (y > 80 && (under(1) || under(2))) return white; if (y > 80 && (under(3) || under(4))) return ink; const fold = Math.sin(x * 0.42 + y * 0.05); return y > 66 && fold > 0.72 ? gold[2] : y > 62 && fold < -0.8 ? gold[5] : y < 58 && x < 116 ? gold[5] : x > 150 && y > 46 && y < 66 ? gold[3] : c; }); p.put(cloth);
  p.stamp(82, 65, HOG, { w: white, k: ink });
  for (const [x, y] of [[128, 66], [150, 60], [138, 80], [148, 46]]) p.poly([[x, y - 5], [x + 4, y], [x, y + 5], [x - 4, y]], white).poly([[x, y - 3], [x + 2.5, y], [x, y + 3], [x - 2.5, y]], ink);
  p.oval(163, 32, 3, 2, ink).dot(163, 31, white);
  p.curve([[170, 46], [152, 54], [128, 54]], ink); p.curve([[170, 45], [152, 53], [128, 53]], white);

  // The knight. Shield on the far side, lance on this one.
  part(p, (l) => l.poly([[122, 34], [138, 36], [138, 48], [132, 58], [124, 54]], gold[4]).poly([[126, 37], [135, 38], [135, 47], [131, 54], [126, 51]], ink), ink);
  part(p, (l) => l.blob([[98, 52], [102, 48], [126, 48], [130, 53], [126, 59], [102, 59]], bark[3]).rect(97, 46, 4, 10, bark[4]), ink);
  part(p, (l) => l.line([[114, 56], [124, 66], [122, 82]], steel[5], [9, 7, 5]).poly([[118, 81], [126, 81], [132, 86], [118, 87]], steel[4]).oval(124, 66, 4, 4, white), ink); p.line([[116, 88], [130, 88]], gold[5]).line([[120, 58], [119, 78]], ink);
  const coat = part(p, (l) => l.blob([[104, 56], [103, 40], [108, 33], [120, 33], [125, 40], [123, 54], [128, 62], [116, 66], [102, 64]], grey[3]), ink);
  coat.each((c, x, y) => (c === ink ? c : x < 107 ? grey[5] : x > 121 ? grey[1] : c)); p.put(coat).rect(104, 51, 20, 3, gold[4]).rect(112, 50, 4, 5, pale).line([[103, 62], [116, 65], [127, 61]], gold[4]);
  part(p, (l) => l.line([[136, 2], [131, 76]], bark[4], 3), ink); p.line([[135, 4], [130, 75]], bark[5]);
  part(p, (l) => l.poly([[134, 2], [133, 12], [118, 10], [109, 12], [113, 7], [107, 2], [118, 3]], white).poly([[134, 5], [133, 8], [115, 7]], ink), ink); part(p, (l) => l.poly([[134, 2], [136, -5], [139, 2]], steel[5]), ink);
  part(p, (l) => l.line([[108, 38], [113, 50], [130, 48]], steel[5], [8, 6, 5]).oval(108, 37, 5, 5, white).oval(113, 50, 3, 3, white).rect(129, 45, 6, 6, steel[4]), ink); p.rect(105, 34, 4, 1, '#ffffff');
  part(p, (l) => l.line(smooth([[113, 15], [105, 13], [97, 17], [91, 26]]), gold[4], [5, 7, 5, 2]).line(smooth([[112, 18], [104, 20], [98, 28]]), gold[3], [4, 5, 2]), ink);
  part(p, (l) => l.poly([[106, 16], [122, 16], [124, 25], [122, 35], [108, 35], [105, 25]], white).poly([[106, 16], [110, 16], [110, 35], [108, 35], [105, 25]], steel[5]).rect(108, 14, 13, 2, steel[5]), ink);
  p.rect(113, 22, 11, 2, ink).rect(111, 20, 13, 1, gold[4]).rect(111, 25, 13, 1, gold[4]).dots([[120, 28], [122, 28], [120, 31], [122, 31], [121, 30]], ink);

  // Two torches, and the hedgehog, who thinks it a fair likeness.
  for (const x of [190, 48]) { part(p, (l) => l.line([[x, 74], [x, 100]], bark[3], 2).rect(x - 3, 70, 6, 4, grey[2]), ink); part(p, (l) => l.blob([[x - 4, 70], [x - 3, 63], [x, 56], [x + 3, 63], [x + 4, 70]], gold[3]).blob([[x - 2, 70], [x, 62], [x + 2, 70]], pale), ink); }
  p.oval(225, 109, 15, 2, '#201c21');
  const hog = part(p, (l) => l.blob([[212, 104], [215, 97], [222, 93], [231, 95], [237, 102], [236, 108], [214, 108]], bark[3]).blob([[216, 107], [209, 106], [207, 104], [212, 101], [217, 99], [220, 107]], '#e6b78c').rect(215, 108, 3, 2, '#e6b78c').rect(231, 108, 3, 2, '#e6b78c'), ink);
  for (let y = 95; y < 107; y += 2) for (let x = 218 + (y % 4 ? 2 : 0); x < 237; x += 4) if (hog.get(x, y) === bark[3] && hog.get(x + 1, y - 1) === bark[3]) p.dot(x, y, bark[5]).dot(x + 1, y - 1, white);
  p.dot(213, 103, ink).rect(206, 104, 2, 2, ink).oval(217, 100, 1, 1, bark[4]);
  return p;
};
