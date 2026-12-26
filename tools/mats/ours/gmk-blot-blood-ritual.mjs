// Our own: a longship coming home to a winter feast, with the goat at the prow.
import { Pic, bands, hash, noise, shades, smooth } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A longship under a red striped sail coming into a snowy fjord, past a painted stone and a curious seal.';

const snow = '#e6e2e0', white = '#f6f3f1', grey = '#aea9a8', mid = '#8b8385', ink = '#241b20', dark = '#34282e', plum = '#54404a', red = '#6c383a', lit = '#91494a', deep = '#4c262b', wood = shades('#7d6158'), fire = '#e08a4c', glow = '#f6d49a', skin = '#d8b3a0';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#bdb7b7', '#c9c4c3', '#d6d1cf', snow], (x, y) => y / 62, { soft: 0.7 }));
  p.oval(196, 26, 12, 12, white);
  // Walls of the fjord, far to near, with snow on every ledge.
  const wall = (points, rock, side, seed) => {
    const l = p.layer().poly(points, rock);
    l.each((c, x, y) => { const n = noise(x / 9 + y / 14, y / 5, seed); return n > 0.63 ? snow : n < 0.34 ? side : c; });
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (l.has(x, y)) { const n = 2 + Math.round(noise(x / 4, seed, 1) * 5); for (let k = 0; k < n; k++) if (l.has(x, y + k)) l.dot(x, y + k, white); break; }
    p.put(l);
  };
  wall([[60, 78], [84, 52], [98, 58], [120, 36], [138, 50], [150, 46], [172, 66], [190, 78]], '#c3bdbd', '#b5afaf', 3);
  wall([[-2, 80], [-2, 14], [14, 8], [26, 20], [40, 22], [52, 40], [66, 46], [80, 64], [100, 80]], grey, '#99928f', 5);
  wall([[176, 80], [194, 58], [206, 54], [216, 34], [230, 30], [240, 16], [252, 20], [262, 10], [262, 80]], grey, '#99928f', 8);

  // Water, and ice on it.
  p.rect(0, 78, w, h, bands([mid, mid, '#73696d', '#615459', plum, '#46363e'], (x, y) => (y - 78) / 37, { soft: 0.6 })).rect(0, 78, w, 1, '#d6d1cf');
  glints(p, 80, 113, [grey, '#73696d', plum], 5, { n: 70, x0: 40 });
  for (const [x, y, r] of [[196, 82, 9], [230, 85, 13], [64, 82, 8], [122, 108, 12], [180, 111, 9]]) p.oval(x, y + 1, r, 1.6, plum).oval(x, y, r, 1.6, snow);

  // The far oars and the ship.
  p.oval(150, 100, 66, 4, dark);
  p.rect(151, 14, 3, 70, wood[2]).rect(151, 14, 1, 70, wood[4]);
  const sail = part(p, (l) => l.blob([[108, 22], [152, 23], [196, 22], [202, 44], [195, 68], [152, 74], [110, 68], [102, 44]], snow), ink);
  sail.each((c, x, y) => { if (c === ink) return c; const bend = 1 + 0.09 * Math.sin(((y - 22) / 48) * Math.PI), s = (x - 152) / bend, k = Math.floor((s + 49.5) / 11), f = (s + 49.5) / 11 - k; return k % 2 ? (f > 0.72 ? '#c9c2c0' : f < 0.2 ? white : snow) : f > 0.7 ? deep : f < 0.22 ? lit : red; });
  p.put(sail).curve([[106, 54], [152, 58], [198, 54]], ink);
  for (let x = 112; x < 196; x += 11) p.rect(x, 55 + Math.round(3 * Math.sin(((x - 106) / 92) * Math.PI)), 1, 4, ink);
  part(p, (l) => l.line([[104, 21], [200, 21]], wood[3], 3), ink);
  for (let x = 104; x < 200; x++) if (noise(x / 5, 3, 2) > 0.36) p.dot(x, 19, white).dot(x, 18, noise(x / 5, 3, 2) > 0.5 ? white : null);
  p.line([[152, 14], [90, 74]], ink).line([[153, 14], [214, 72]], ink);
  part(p, (l) => l.poly([[154, 7], [172, 9], [166, 11], [173, 14], [154, 13]], lit), ink);

  // The crew: round helmets, beards, cloaks.
  for (const [i, x] of [112, 124, 136, 166, 178, 190].entries()) part(p, (l) => l.blob([[x - 5, 86], [x - 4, 77], [x, 75], [x + 4, 77], [x + 5, 86]], [plum, mid, red][i % 3]).rect(x - 2, 69, 5, 5, skin).rect(x - 3, 72, 6, 5, [fire, wood[4], snow][i % 3]).rect(x - 3, 67, 7, 3, grey).rect(x - 2, 65, 5, 2, grey).rect(x - 2, 65, 2, 2, white).dot(x - 1, 70, ink), ink);
  // The goat, guest of honour, in a wreath of rowan.
  part(p, (l) => l.blob([[93, 70], [106, 69], [108, 82], [94, 82]], white).rect(94, 80, 3, 6, snow).rect(103, 80, 3, 6, snow).poly([[92, 72], [89, 60], [96, 60], [100, 72]], white).blob([[83, 63], [88, 58], [96, 57], [96, 64], [88, 67]], white).line([[87, 67], [87, 70]], snow, 2).line([[91, 57], [94, 50], [99, 49]], wood[3], [2, 1]).line([[95, 57], [98, 52], [102, 52]], wood[2], [2, 1]).poly([[96, 60], [101, 61], [97, 63]], grey), ink);
  p.dot(89, 61, ink).dot(83, 64, ink);
  for (const [i, [x, y]] of [[89, 69], [91, 70], [94, 70], [97, 69], [99, 68]].entries()) p.oval(x, y, 1, 1, i % 2 ? wood[3] : lit);

  // The hull: planks, a prow that looks at you and a tail.
  const hull = part(p, (l) => {
    l.line(smooth([[98, 90], [82, 82], [73, 68], [72, 54], [78, 46]]), wood[3], [14, 10, 7, 5, 5]).line(smooth([[204, 90], [220, 80], [228, 66], [227, 53], [219, 49], [215, 55], [220, 58]]), wood[3], [14, 9, 6, 4, 3, 3, 2]);
    l.blob([[80, 74], [100, 81], [150, 85], [202, 81], [222, 73], [216, 90], [198, 99], [150, 101], [104, 99], [86, 90]], wood[3]);
    l.blob([[80, 41], [88, 44], [80, 50], [66, 52], [62, 49], [67, 46], [72, 41]], wood[3]).poly([[78, 42], [86, 36], [83, 44]], wood[3]).poly([[66, 53], [74, 51], [74, 54], [67, 55]], wood[3]);
  }, ink);
  const keel = (x) => { let y = 105; while (y > 0 && !hull.has(x, y)) y--; return y; };
  hull.each((c, x, y) => { if (c === ink) return c; const up = keel(x) - y, k = Math.min(1, (x - 78) / 18, (226 - x) / 18); return up < 5 * k ? wood[1] : up < 10 * k ? wood[2] : hull.get(x - 2, y) === ink || hull.get(x - 1, y) === ink || hull.get(x, y - 1) === ink ? wood[5] : c; });
  p.put(hull);
  for (const [k, a] of [[89, 0], [94, 6]]) p.curve([[88 + a, k - 8 + a / 2], [110, k], [150, k + 3], [192, k], [214 - a, k - 8 + a / 2]], wood[1]);
  p.rect(74, 44, 2, 2, glow).dot(74, 45, ink).dots([[68, 53], [71, 52]], white).dots([[64, 49]], ink);
  for (let i = 0; i < 5; i++) p.line([[79 - i * 0.6, 52 + i * 5], [75 - i * 0.4, 53 + i * 5]], wood[1]);
  // Shields and oars.
  for (let i = 0; i < 9; i++) { const x = 110 + i * 10, y = 87 - 0.0022 * (x - 150) ** 2; part(p, (l) => l.oval(x, y, 4.4, 4.4, [red, snow, plum][i % 3]).each((c, u, v) => (i % 3 === 1 ? ((u > x) !== (v > y) ? lit : c) : u - x + v - y > 3 ? [deep, 0, dark][i % 3] : c)).oval(x, y, 1, 1, grey), ink); }
  for (const x of [112, 126, 140, 164, 178, 192]) p.line([[x, 94], [x - 14, 109]], ink, 3).line([[x, 94], [x - 14, 109]], wood[5]).line([[x - 12, 106], [x - 15, 110]], wood[5], 2);
  for (const x of [98, 112, 126, 150, 164, 178]) p.rect(x - 4, 111, 8, 1, snow);
  p.curve([[78, 92], [86, 99], [104, 104]], snow).curve([[72, 94], [80, 101], [94, 105]], grey);

  // The home shore, with the painted stone.
  part(p, (l) => l.blob([[-10, 92], [20, 88], [44, 90], [62, 97], [76, 106], [84, 120], [-10, 124]], bands([white, snow, snow, '#cdc7c6'], (x, y) => (y - 88 + x * 0.1) / 30, { soft: 0.6 })), ink);
  part(p, (l) => l.blob([[8, 100], [6, 70], [8, 46], [18, 36], [30, 38], [38, 50], [39, 76], [37, 101], [22, 104]], mid), ink);
  p.each((c, x, y) => (c === mid && x > 6 && x < 40 && y > 36 && y < 104 ? (x > 31 + noise(y / 8, 2, 2) * 4 || y > 99 ? '#6b6064' : x < 11 || y < 41 ? grey : c) : c));
  const worm = smooth([[17, 91], [13, 78], [14, 58], [22, 48], [31, 56], [28, 68], [18, 74], [17, 84], [25, 90], [31, 84], [28, 74], [18, 66], [18, 60], [23, 58]]);
  p.line(worm, deep, 4).line(worm, lit, 2).oval(24, 59, 3, 2, lit).dot(24, 58, white).line([[16, 92], [14, 96]], lit);
  p.blob([[9, 45], [18, 35], [30, 36], [37, 46], [30, 41], [18, 40]], white).oval(22, 104, 20, 2, '#cdc7c6');
  // Two who heard the horn, and their fire.
  for (const [x, y, c, d] of [[47, 99, red, deep], [57, 104, plum, dark]]) part(p, (l) => l.blob([[x - 5, y], [x - 4, y - 14], [x, y - 18], [x + 4, y - 14], [x + 5, y]], (u) => (u > x + 1 ? d : c)).oval(x, y - 19, 3, 3.4, c).rect(x, y - 20, 3, 4, skin).dot(x + 2, y - 19, ink), ink);
  p.line([[60, 93], [64, 81]], ink, 3).line([[60, 93], [64, 81]], wood[4]);
  part(p, (l) => l.blob([[61, 80], [61, 74], [64, 68], [67, 75], [67, 80]], fire).rect(63, 75, 3, 4, glow), deep);

  // The seal, who was not invited.
  part(p, (l) => l.blob([[222, 106], [240, 103], [258, 106], [252, 111], [230, 112]], white), plum);
  part(p, (l) => l.blob([[232, 106], [233, 96], [238, 89], [244, 90], [246, 97], [251, 103], [260, 101], [259, 106], [246, 108]], mid).each((c, x, y) => (x + y > 346 ? '#6b6064' : x < 236 ? grey : c)).line([[238, 101], [234, 107]], '#6b6064', 2), ink);
  p.dot(236, 93, ink).dot(241, 93, ink).rect(238, 95, 2, 1, ink).line([[233, 97], [229, 98]], snow).line([[243, 97], [247, 97]], snow);
  // Snow.
  for (let i = 0; i < 90; i++) { const x = Math.floor(hash(i, 1, 6, 1) * w), y = Math.floor(hash(i, 2, 6, 1) * h); p.dot(x, y, white); if (i % 4 === 0) p.dot(x + 1, y, white).dot(x, y + 1, white).dot(x + 1, y + 1, white); }
  return p;
};
