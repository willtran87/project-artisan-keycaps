// Our own: a tape on hold in the living room, watched by its star.
import { Pic, bands, mix, noise, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dog looking at itself on a paused television, stuck in mid leap, next to an empty armchair.';

const ink = '#0b0d16', night = shades('#2b3046'), grey = shades('#545767'), blue = shades('#4a5bc0'), light = '#d5d6dc', white = '#f4f4f2', wine = shades('#5a3444'), wood = shades('#4b3a44'), snow = '#a9b4dc', gold = '#d9b56a';

export default (w, h) => {
  const p = new Pic(w, h, bands([night[1], night[2], night[1]], (x) => x / w, { soft: 0.6 }));
  // Striped wallpaper and a skirting board, both nearly lost in the dark.
  for (let x = 4; x < w; x += 14) p.rect(x, 0, 2, 86, (u) => (u < 130 ? night[3] : night[2]));
  p.rect(0, 86, w, 29, bands([wood[2], wood[1], wood[1], wood[0]], (x, y) => (y - 86) / 29 + Math.abs(x - 120) / 420, { soft: 0.6 })).rect(0, 82, w, 4, grey[1]).rect(0, 82, w, 1, grey[2]).rect(0, 86, w, 1, ink);
  for (const y of [93, 101, 110]) p.rect(0, y, w, 1, ink);

  // The window: a street lamp's worth of moon, and the houses opposite.
  part(p, (l) => { l.rect(140, 8, 52, 46, grey[3]).rect(143, 11, 46, 40, bands([mix(blue[2], ink, 0.55), mix(blue[2], ink, 0.3), blue[2]], (x, y) => (y - 11) / 40, { soft: 0.6 })); l.oval(178, 20, 5, 5, light).rect(175, 18, 2, 2, snow).rect(179, 22, 2, 1, snow); l.poly([[143, 42], [150, 35], [158, 42], [158, 51], [143, 51]], ink).poly([[158, 45], [168, 37], [179, 45], [179, 51], [158, 51]], night[1]).rect(180, 41, 9, 10, ink).rect(149, 43, 3, 3, gold).rect(167, 45, 3, 3, night[3]); l.rect(165, 11, 2, 40, grey[3]).rect(143, 30, 46, 2, grey[3]).rect(138, 53, 56, 3, grey[4]); }, ink);
  part(p, (l) => l.poly([[132, 5], [147, 5], [145, 30], [139, 58], [131, 62]], wine[3]).line([[137, 8], [135, 56]], wine[1], 2).line([[143, 8], [140, 40]], wine[5]).poly([[185, 5], [200, 5], [201, 62], [193, 58], [187, 30]], wine[3]).line([[195, 8], [197, 56]], wine[1], 2).line([[189, 8], [192, 40]], wine[5]).rect(128, 3, 76, 3, gold), ink);

  // What the screen throws on the floor.
  p.poly([[30, 104], [110, 90], [190, 104], [170, 115], [20, 115]], (x, y) => { const c = p.get(x, y); return c === ink ? night[2] : (x + y) % 2 || Math.abs(x - 100) < 46 ? mix(c, blue[4], 0.4) : null; });

  // The cabinet with the recorder and a row of tapes, and the set on top.
  part(p, (l) => l.rect(8, 80, 108, 26, wood[4]).rect(8, 80, 108, 1, wood[6]).rect(12, 84, 100, 18, ink).rect(12, 106, 6, 4, wood[2]).rect(106, 106, 6, 4, wood[2]), ink);
  p.rect(14, 88, 66, 14, grey[2]).rect(14, 88, 66, 1, grey[5]).rect(18, 91, 30, 5, ink).rect(19, 92, 28, 1, grey[1]).rect(52, 91, 24, 8, ink);
  for (const [x, on] of [[54, '0010010'], [59, '1011101'], [66, '1110111'], [71, '1110111']]) { const s = [[0, 0, 3, 1], [0, 0, 1, 3], [2, 0, 1, 3], [0, 2, 3, 1], [0, 2, 1, 3], [2, 2, 1, 3], [0, 4, 3, 1]]; [...on].forEach((v, i) => { if (v === '1') p.rect(x + s[i][0], 92 + s[i][1], s[i][2], s[i][3], snow); }); }
  p.rect(64, 93, 1, 1, snow).rect(64, 95, 1, 1, snow); for (let i = 0; i < 5; i++) p.rect(18 + i * 6, 98, 4, 2, i === 3 ? wine[6] : grey[4]);
  for (let i = 0; i < 9; i++) p.rect(83 + i * 3, 87 + (i === 6 ? 3 : 0), 2, i === 6 ? 12 : 15, [grey[4], wine[4], blue[3], grey[3], light, wine[5], blue[2], grey[4], wine[3]][i]).rect(83 + i * 3, 91, 2, 2, white);
  part(p, (l) => l.line([[52, 8], [38, 0]], grey[5]).line([[60, 8], [78, 0]], grey[5]).rect(50, 6, 14, 3, grey[2]), ink);
  part(p, (l) => l.rect(10, 9, 104, 70, wood[3]).rect(10, 9, 104, 2, wood[5]).rect(10, 9, 2, 70, wood[5]).rect(96, 14, 14, 60, grey[1]).rect(14, 13, 80, 62, ink), ink);
  for (const y of [22, 36]) p.oval(103, y, 4, 4, grey[4]).oval(103, y, 3, 3, grey[2]).line([[103, y], [105, y - 2]], light); for (let y = 46; y < 70; y += 3) p.rect(98, y, 10, 1, ink);

  // The picture on it: a garden, a hedge, a dog, a ball. Then the damage done by holding a tape still.
  const film = new Pic(76, 58, bands([snow, snow, '#8f9cd0', blue[5]], (x, y) => y / 34, { soft: 0.6 })), slide = (y) => (y > 44 && y < 50 ? 9 - (y % 3) * 4 : y > 1 && y < 4 ? -5 : 0);
  film.oval(34, 6, 9, 2, light);
  for (let x = 0; x < 80; x += 7) film.oval(x, 34, 6, 6 + (x % 3), blue[3]); film.rect(0, 36, 76, 22, blue[4]).rect(0, 36, 76, 1, blue[2]);
  for (let x = 2; x < 76; x += 9) film.dots([[x, 52], [x + 1, 51], [x + 5, 45], [x + 6, 44]], blue[2]);
  film.oval(36, 54, 20, 2, blue[2]);
  part(film, (l) => l.curve([[24, 37], [14, 41], [7, 47]], light, [6, 3]).curve([[50, 32], [58, 35], [66, 32]], light, [5, 3]).curve([[19, 33], [11, 31], [8, 25]], white, [4, 2]), ink);
  part(film, (l) => l.blob([[17, 35], [22, 29], [36, 28], [47, 23], [54, 27], [51, 34], [38, 38], [24, 42]], white).each((c, x, y) => (y > 36 - (x - 24) * 0.12 ? snow : c)).oval(28, 31, 6, 3, wine[4]), ink);
  part(film, (l) => l.curve([[23, 39], [17, 45], [10, 52]], white, [6, 3]).curve([[48, 31], [57, 30], [64, 26]], white, [5, 3]), ink);
  part(film, (l) => l.blob([[46, 20], [49, 13], [56, 12], [61, 16], [67, 17], [68, 21], [61, 24], [52, 26]], white).each((c, x, y) => (y > 22 ? snow : c)), ink);
  part(film, (l) => l.blob([[52, 13], [45, 9], [37, 11], [40, 16], [49, 18]], wine[4]), ink);
  film.rect(57, 16, 2, 2, ink).rect(67, 17, 2, 3, ink); part(film, (l) => l.oval(67, 9, 3, 3, gold).line([[65, 8], [68, 10]], white), ink);
  for (let y = 0; y < 58; y++) for (let x = 0; x < 76; x++) { const u = x - 37.5, v = y - 28.5; if ((u / 40) ** 6 + (v / 31) ** 6 > 0.72) continue; let c = film.get((x + slide(y) + 76) % 76, y); if (y % 3 === 2) c = mix(c, ink, 0.18); p.dot(16 + x, 15 + y, c); }
  for (const [y, n, k] of [[17, 2, 0.62], [60, 5, 0.52], [69, 2, 0.6]]) for (let v = y; v < y + n; v++) for (let x = 18; x < 90; x++) { const s = noise(x / 5, v * 3.7, 4); if (s > k) p.dot(x, v, v % 2 ? white : light); else if (s < 0.3) p.dot(x, v, ink); }
  p.rect(22, 25, 4, 11, white).rect(29, 25, 4, 11, white).rect(26, 26, 1, 11, ink).rect(33, 26, 1, 11, ink).rect(23, 36, 4, 1, ink).rect(30, 36, 4, 1, ink);

  // The star of the tape.
  p.oval(147, 108, 22, 2, ink);
  part(p, (l) => l.curve([[160, 103], [170, 104], [176, 98], [174, 92]], light, [5, 3]), ink);
  part(p, (l) => l.blob([[138, 74], [148, 72], [158, 82], [165, 96], [163, 107], [140, 107], [134, 94]], light).each((c, x, y) => (x < 139 + (y - 74) * 0.05 ? white : x > 154 ? grey[5] : c)).oval(153, 83, 5, 6, wine[4]), ink);
  part(p, (l) => l.line([[139, 86], [137, 104]], light, 6).rect(131, 104, 9, 4, white).line([[136, 88], [134, 103]], white, 1).blob([[150, 98], [160, 94], [164, 102], [160, 108], [146, 108], [146, 104]], light).rect(143, 105, 8, 3, white), ink);
  part(p, (l) => l.blob([[122, 65], [131, 62], [136, 54], [146, 53], [152, 60], [151, 70], [144, 77], [134, 74], [124, 72]], light).each((c, x, y) => (y > 71 ? grey[5] : x < 135 || y < 57 ? white : c)), ink);
  part(p, (l) => l.blob([[144, 55], [152, 55], [157, 64], [156, 74], [150, 75], [147, 66]], wine[4]).line([[151, 58], [154, 68]], wine[5]), ink);
  p.rect(120, 64, 4, 4, ink).rect(135, 61, 2, 3, ink).dot(135, 61, white).line([[126, 71], [133, 71]], ink).line([[136, 58], [138, 58]], grey[4]); part(p, (l) => l.line([[136, 76], [150, 78]], blue[4], 3), ink); p.rect(138, 78, 3, 4, gold);

  // The chair somebody will be back in any minute.
  p.oval(222, 109, 38, 3, ink);
  part(p, (l) => l.blob([[230, 102], [228, 60], [232, 42], [246, 36], [258, 42], [262, 66], [260, 104]], wine[4]).each((c, x, y) => (x < 233 + (y - 40) * 0.02 ? wine[6] : x > 250 ? wine[2] : c)), ink);
  part(p, (l) => l.poly([[242, 34], [262, 36], [262, 74], [256, 78], [250, 74], [244, 78], [240, 62]], blue[3]).line([[246, 36], [248, 75]], snow, 2).line([[255, 37], [256, 77]], snow, 2).line([[241, 50], [262, 52]], blue[5], 2).line([[242, 64], [262, 66]], blue[5], 2), ink);
  part(p, (l) => l.rect(192, 82, 50, 23, wine[3]).rect(196, 105, 5, 5, wood[4]).rect(244, 105, 5, 5, wood[4]), ink);
  part(p, (l) => l.blob([[190, 74], [198, 70], [236, 70], [244, 74], [244, 104], [198, 104], [198, 86], [190, 84]], wine[4]).each((c, x, y) => (y < 74 ? wine[6] : y > 98 ? wine[2] : c)).oval(196, 78, 7, 7, wine[5]).ring(196, 78, 4, 4, wine[3]).dot(196, 78, wine[3]), ink);
  // Popcorn and the remote, exactly where they were put down.
  part(p, (l) => { for (const [x, y] of [[210, 60], [214, 58], [218, 59], [222, 57], [226, 60], [212, 62], [217, 62], [223, 62]]) l.oval(x, y, 2, 2, (x + y) % 3 ? white : gold); l.poly([[207, 62], [229, 62], [226, 70], [210, 70]], light).poly([[213, 62], [217, 62], [216, 70], [213, 70]], wine[6]).poly([[222, 62], [226, 62], [223, 70], [220, 70]], wine[6]); }, ink);
  part(p, (l) => l.rect(180, 100, 14, 5, grey[2]).rect(180, 100, 14, 1, grey[5]).rect(182, 102, 1, 1, wine[6]).rect(185, 102, 1, 1, white).rect(188, 102, 1, 1, white), ink);
  return p;
};
