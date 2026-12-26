// Our own: the last bus home, seen from the seat across the aisle.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'The last bus home in the rain: a sleeper, a cat in a carrier, and the speckled seats everybody knows.';

const cloth = shades('#797579'), wall = shades('#8d8886'), dim = shades('#706b70'), ink = '#1f1b24', night = '#2b2833', amber = '#f0bd62', cream = '#f1e6d2', plum = shades('#8a5a68'), teal = shades('#5a8486'), skin = shades('#d3a184'), dark = shades('#9a6a52');

export default (w, h) => {
  const p = new Pic(w, h, bands([wall[5], wall[4], wall[4], wall[3]], (x, y) => y / 100, { soft: 0.4 }));

  // The street outside, on its own layer, seen only through the glass.
  const out = p.layer().all(bands(['#3a3542', '#332f3b', night], (x, y) => (y - 10) / 46, { soft: 0.6 }));
  for (const [x, y, n, c] of [[-4, 22, 26, 0], [20, 14, 30, 1], [54, 26, 24, 0], [76, 10, 22, 1], [100, 20, 34, 0], [148, 12, 26, 1], [172, 24, 30, 0], [204, 8, 24, 1], [230, 20, 34, 0]]) {
    out.rect(x, y, n, 60, c ? '#4a4450' : '#3a3542').rect(x, y, n, 1, '#5d5661');
    for (let j = y + 4; j < 40; j += 6) for (let i = x + 3; i < x + n - 3; i += 5) if (hash(i, j, 3, 1) > 0.62) out.rect(i, j, 2, 3, hash(i, j, 4, 1) > 0.4 ? '#c79a5e' : wall[3]);
  }
  // Shops with their lights on, a street lamp, a car going the other way.
  for (const [x, n, c] of [[62, 34, teal], [112, 30, plum], [160, 40, teal], [214, 34, plum]]) { out.rect(x, 38, n, 20, '#d9a95c').rect(x, 38, n, 3, c[2]).rect(x, 41, n, 2, c[4]); for (let i = x + 1; i < x + n; i += 4) out.rect(i, 41, 2, 2, cream); for (let i = x + 9; i < x + n - 2; i += 10) out.rect(i, 43, 1, 15, '#8a6237'); }
  for (const x of [102, 206]) { out.rect(x, 18, 1, 40, ink).rect(x, 18, 7, 1, ink).rect(x + 5, 19, 5, 2, cream); out.poly([[x + 5, 21], [x + 10, 21], [x + 18, 44], [x - 3, 44]], (i, j) => ((i + j) % 2 ? '#7d6650' : null)); }
  // By the doors, a stop with nobody at it: a lit wall, a bench, the kerb.
  out.rect(0, 76, 47, 30, '#4a4450').rect(0, 90, 47, 2, '#7f7a88').rect(0, 92, 47, 12, night).rect(0, 42, 47, 34, '#5d5661').rect(3, 46, 13, 26, '#d9a95c').rect(4, 47, 11, 24, cream).rect(6, 50, 7, 9, teal[4]).rect(6, 62, 7, 1, dim[3]).rect(6, 65, 5, 1, dim[3]).rect(0, 38, 47, 3, teal[2]).rect(0, 41, 47, 1, teal[4]).rect(28, 73, 14, 2, amber).rect(29, 75, 1, 10, ink).rect(39, 75, 1, 10, ink).rect(20, 41, 1, 48, ink);
  for (const [x, y, n] of [[5, 95, 12], [28, 97, 11], [10, 99, 6]]) out.rect(x, y, n, 1, '#8a6237');
  for (let i = 0; i < 70; i++) { const x = hash(i, 1, 9, 1) * w, y = 10 + hash(i, 2, 9, 1) * (x < 48 ? 80 : 40), n = 3 + hash(i, 3, 9, 1) * 4; out.line([[x, y], [x - n * 0.5, y + n]], i % 3 ? '#7f7a88' : '#b3adb6'); }

  // The ceiling: two long lamps and a rail to hold.
  p.rect(0, 0, w, 9, wall[2]).rect(0, 8, w, 1, ink);
  for (const [x, n] of [[8, 74], [94, 74], [180, 74]]) p.rect(x, 2, n, 4, cream).rect(x, 6, n, 1, wall[4]).rect(x - 1, 2, 1, 4, ink).rect(x + n, 2, 1, 4, ink);

  // Windows with round corners, and the doors on the left.
  const glass = (x, y, n, m) => { part(p, (l) => l.rect(x, y, n, m, ink).dots([[x, y], [x + n - 1, y], [x, y + m - 1], [x + n - 1, y + m - 1]], wall[4]), wall[2]); p.put(out, 0, 0, { only: (i, j) => i > x + 1 && i < x + n - 2 && j > y + 1 && j < y + m - 2 && !((i < x + 4 || i > x + n - 5) && (j < y + 3 || j > y + m - 4)) }); };
  glass(58, 13, 92, 45);
  glass(154, 13, 100, 45);
  p.rect(0, 9, 47, 106, dim[2]).rect(46, 9, 1, 106, ink);
  for (const x of [1, 23]) { glass(x, 13, 21, 88); p.rect(x + (x < 9 ? 17 : 2), 48, 2, 26, amber).rect(x + (x < 9 ? 18 : 3), 48, 1, 26, '#8a6237'); }

  // The floor, ribbed, with wet footprints on it.
  p.rect(0, 101, w, 14, dim[1]).rect(0, 101, w, 1, ink);
  for (let y = 104; y < h; y += 4) p.rect(0, y, w, 1, dim[0]);
  p.rect(0, 101, 47, 14, dim[3]).rect(0, 103, 47, 2, amber).rect(0, 101, 47, 1, ink);

  // Seven seats in the famous cloth: flecks, laid out like a weave so that nobody sees the crumbs.
  const fleck = (x, y) => { const k = (x * 3 + y * 5) % 17, m = (x * 7 + y * 2) % 23; return k === 0 || k === 3 ? cloth[5] : m === 1 || m === 8 ? cloth[2] : (x * 5 + y * 11) % 61 === 0 ? amber : (x * 4 + y * 9) % 53 === 0 ? teal[4] : cloth[4]; };
  const seat = (i) => 58 + i * 28;
  p.rect(56, 97, 199, 4, ink);
  for (let i = 0; i < 7; i++) {
    const x = seat(i);
    part(p, (l) => l.rect(x + 1, 53, 25, 34, fleck).rect(x + 3, 52, 21, 1, fleck).rect(x + 25, 55, 1, 30, cloth[2]).rect(x + 3, 52, 21, 1, cloth[6]).rect(x + 1, 54, 1, 30, cloth[6]), ink);
    part(p, (l) => l.rect(x, 83, 27, 9, fleck).rect(x, 83, 27, 1, cloth[6]).rect(x, 90, 27, 2, cloth[2]), ink);
    p.rect(x + 3, 93, 21, 5, dim[1]).rect(x + 3, 93, 21, 1, ink);
  }

  // Somebody asleep, with headphones on and the head on the window.
  const legs = (l, x, c, shoe, apart = 0) => { l.rect(x + 3 - apart, 84, 8, 7, c[4]).rect(x + 14 + apart, 84, 8, 7, c[3]).rect(x + 4 - apart, 91, 6, 12, c[3]).rect(x + 15 + apart, 91, 6, 12, c[2]).rect(x + 2 - apart, 103, 9, 4, shoe[4]).rect(x + 14 + apart, 103, 9, 4, shoe[4]).rect(x + 2 - apart, 106, 9, 1, cream).rect(x + 14 + apart, 106, 9, 1, cream); };
  part(p, (l) => legs(l, 86, dim, plum), ink);
  part(p, (l) => l.blob([[87, 86], [88, 66], [94, 60], [104, 60], [110, 66], [111, 86]], (x) => (x > 104 ? teal[2] : x < 91 ? teal[5] : teal[4])), ink);
  part(p, (l) => l.oval(94, 51, 7, 8, skin[4], -0.3).poly([[86, 50], [88, 42], [96, 41], [102, 47], [100, 50], [92, 47], [89, 51]], '#3f3139').line([[89, 53], [91, 54]], ink).line([[95, 52], [98, 52]], ink).dot(93, 56, skin[1]).dot(94, 56, skin[1]), ink);
  part(p, (l) => l.curve([[86, 50], [88, 41], [96, 39], [103, 46], [103, 50]], plum[4], 2).rect(101, 48, 4, 7, plum[4]).rect(101, 48, 1, 7, plum[5]).rect(104, 48, 1, 7, plum[2]).rect(85, 48, 2, 6, plum[2]), ink);
  part(p, (l) => l.rect(89, 77, 21, 8, amber).rect(89, 77, 21, 2, cream).rect(98, 74, 4, 3, dim[1]).rect(89, 83, 21, 2, '#8a6237'), ink);
  part(p, (l) => l.oval(91, 77, 3, 3, teal[4]).oval(108, 77, 3, 3, teal[3]), ink);

  // An old lady with a hat, and next to her the carrier with the cat, who has paid for a seat too.
  part(p, (l) => legs(l, 143, plum, dim, -1), ink);
  part(p, (l) => l.blob([[142, 90], [145, 68], [151, 62], [161, 62], [166, 68], [169, 90]], (x) => (x > 160 ? plum[2] : x < 148 ? plum[5] : plum[4])).rect(156, 66, 1, 24, plum[1]), ink);
  part(p, (l) => l.oval(156, 54, 7, 7, skin[5]).oval(150, 55, 2, 4, '#d8cbb9').oval(162, 55, 2, 4, '#d8cbb9'), ink);
  part(p, (l) => l.rect(145, 48, 23, 2, plum[3]).blob([[149, 48], [150, 42], [156, 40], [162, 42], [164, 48]], plum[4]).rect(149, 46, 15, 2, amber), ink);
  p.dots([[153, 54], [159, 54]], ink).line([[154, 58], [156, 59], [158, 58]], plum[1]).dots([[151, 57], [161, 57]], plum[5]);
  part(p, (l) => l.oval(149, 82, 3, 3, skin[4]).oval(162, 82, 3, 3, skin[4]), ink);
  part(p, (l) => l.rect(171, 65, 25, 18, cream).rect(171, 65, 25, 3, teal[4]).rect(171, 80, 25, 3, teal[4]).rect(193, 68, 3, 12, '#d8cbb9').rect(180, 61, 7, 1, ink).rect(179, 61, 1, 4, ink).rect(187, 61, 1, 4, ink), ink);
  p.rect(174, 69, 18, 11, ink);
  p.stamp(176, 71, `
..o.......o..
.obo.....obo.
.ooooooooooo.
ooobooboobooo
oggioooooggio
oggioooooggio
ooooowpwooooo
.ooowwpwwooo.
..owwwwwwwo..`, { o: amber, b: '#8a6237', g: teal[5], i: ink, w: cream, p: plum[3] });
  for (const x of [174, 191]) p.rect(x, 69, 1, 11, wall[3]);

  // A tall one behind a newspaper that says nothing new.
  part(p, (l) => legs(l, 227, dim, plum, 1), ink);
  part(p, (l) => l.blob([[226, 88], [228, 66], [234, 60], [245, 60], [251, 66], [253, 88]], dim[1]), ink);
  part(p, (l) => l.oval(239, 48, 7, 8, dark[4]).poly([[231, 48], [231, 41], [238, 37], [246, 40], [247, 47], [243, 44], [234, 45]], ink), ink);
  p.rect(233, 48, 5, 4, cream).rect(240, 48, 5, 4, cream).rect(238, 49, 2, 1, ink).dots([[235, 50], [242, 50]], ink);
  part(p, (l) => { l.poly([[222, 57], [239, 60], [239, 84], [222, 80]], cream).poly([[239, 60], [256, 57], [256, 80], [239, 84]], '#d8cbb9'); l.line([[239, 60], [239, 84]], wall[3]); for (let i = 0; i < 6; i++) l.rect(225, 66 + i * 2 + (i > 2 ? 1 : 0), i % 3 === 2 ? 7 : 11, 1, wall[3]); l.rect(225, 61, 11, 3, dim[1]).rect(243, 62, 10, 8, dim[3]).rect(243, 73, 10, 1, wall[2]).rect(243, 76, 7, 1, wall[2]); }, ink);
  part(p, (l) => l.rect(220, 69, 4, 5, dark[4]).rect(255, 69, 4, 5, dark[4]), ink);

  // A wet umbrella leaning on an empty seat, and its puddle.
  p.oval(214, 109, 9, 1, '#b3adb6');
  part(p, (l) => l.poly([[208, 68], [213, 68], [216, 104], [214, 108]], plum[3]).line([[209, 69], [214, 104]], plum[5]).line([[208, 67], [206, 58]], dark[3]).line([[206, 58], [203, 57], [202, 60]], dark[3]), ink);

  // The rail with its straps, all leaning the same way in the bend, and the pole with the button.
  p.rect(47, 11, w, 2, cream).rect(47, 13, w, 1, ink);
  for (const x of [70, 118, 134, 182, 198, 214]) { p.line([[x, 13], [x + 2, 24]], ink, 2); part(p, (l) => l.ring(x + 3, 28, 4, 3, cream, 0, 2), ink); }
  for (const x of [50]) { p.rect(x, 9, 1, 106, ink).rect(x + 1, 9, 2, 106, amber).rect(x + 3, 9, 1, 106, '#8a6237').rect(x + 4, 9, 1, 106, ink); part(p, (l) => l.rect(x - 2, 58, 9, 12, dim[1]).oval(x + 2, 64, 2, 2, '#d8574a'), ink); }
  return p;
};
