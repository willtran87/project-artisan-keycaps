// Our own: a keyboard taken apart in the air, in thin lines, with a camera watching.
import { Pic } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A keyboard drawn in thin lines and taken apart in the air, with a camera, a big lamp and a tortoise.';

const white = '#fbfbfa', line = '#1c1c1c', red = '#b2262b', blush = '#e3a3a5', grey = '#b2b2b2', pale = '#ececea', mist = '#f3f3f1', soft = '#d6d6d4', mid = '#7b7b7a';

const ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]];
/** Slanting strokes, for shade. */
const hatch = (a, b, n = 3) => (x, y) => ((x + y) % n === 0 ? a : b);

export default (w, h) => {
  const p = new Pic(w, h, pale);
  // A roll of paper hangs behind it all and runs out over the table. The lamp makes a bright patch on it.
  p.rect(40, 0, 180, 92, mist).oval(130, 44, 92, 50, white).rect(39, 0, 1, 92, grey).rect(220, 0, 1, 92, grey);
  p.rect(0, 92, w, h, white).rect(0, 92, w, 1, line);
  for (const [a, b, y] of [[0, 34, 96], [226, 260, 96], [0, 18, 101], [240, 260, 101]]) p.rect(a, y, b - a, 1, soft);
  p.rect(0, 111, w, 4, hatch(grey, white)).rect(0, 110, w, 1, line);

  // From the foot up: the case, the board, the plate, the switches, the caps.
  const X = 74, W = 112;
  p.oval(130, 107, 66, 3, hatch(grey, white, 2));
  for (const x of [X + 3, X + W - 4]) for (let y = 12; y < 92; y += 4) p.rect(x, y, 1, 2, red);
  part(p, (l) => {
    l.poly([[X - 3, 88], [X + W + 3, 88], [X + W + 7, 101], [X + W + 7, 107], [X - 7, 107], [X - 7, 101]], white).poly([[X + 1, 90], [X + W - 1, 90], [X + W + 2, 99], [X - 2, 99]], hatch(grey, white));
    l.line([[X - 7, 101], [X + W + 7, 101]], line).line([[X + 1, 90], [X + W - 1, 90], [X + W + 2, 99], [X - 2, 99], [X + 1, 90]], line).rect(X + 92, 101, 15, 6, hatch(mid, white, 2));
    for (const x of [X + 12, X + 55, X + 98]) l.oval(x, 95, 2, 1, white).ring(x, 95, 2, 1, line);
  }, line);
  part(p, (l) => l.poly([[X + 1, 71], [X + W - 1, 71], [X + W + 3, 82], [X - 3, 82]], soft).rect(X - 3, 82, W + 6, 2, white), line);
  p.line([[X - 3, 82], [X + W + 2, 82]], line);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 14; i++) { const x = X + 4 + i * 7.6 + (i - 6.5) * j * 0.12, y = 73 + j * 3; p.rect(x, y, 3, 1, line).dot(x + 4, y, white).dot(x + 4, y + 1, white); }
  part(p, (l) => l.rect(X + 100, 67, 9, 4, white).rect(X + 102, 68, 5, 2, line), line);
  part(p, (l) => l.poly([[X + 1, 53], [X + W - 1, 53], [X + W + 3, 65], [X - 3, 65]], white), line);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 14; i++) p.rect(X + 4 + i * 7.6 + (i - 6.5) * j * 0.12, 55 + j * 3, 4, 2, line);
  // Nine switches, one of them red.
  for (let i = 0; i < 9; i++) { const x = X + 3 + i * 12.1, c = i === 6 ? red : white; part(p, (l) => l.poly([[x + 2, 42], [x + 7, 42], [x + 9, 46], [x, 46]], white).rect(x, 46, 10, 4, soft).rect(x + 3, 38, 4, 4, c).rect(x + 2, 50, 1, 2, grey).rect(x + 6, 50, 1, 2, grey), line); p.line([[x, 46], [x + 9, 46]], line).rect(x + 5, 38, 1, 4, i === 6 ? line : grey); }
  // The caps, five rows of them, floating a little apart.
  ROWS.forEach((row, j) => { let at = 0; const k = 7.35 + j * 0.13, x0 = 130 - k * 7.5, y = 3 + j * 6.4; row.forEach((u, i) => { const a = Math.round(x0 + at * k), b = Math.round(x0 + (at + u) * k), esc = (j === 0 && i === 0) || (j === 2 && i === row.length - 1), t = Math.round(y); p.rect(a, t, b - a + 1, 7, line).rect(a + 1, t + 1, b - a - 1, 5, esc ? red : white).rect(a + 1, t + 4, b - a - 1, 2, esc ? '#8a1b20' : u > 1 ? soft : pale); if (!esc && u < 6) p.rect(a + 2, t + 2, 2, 1, mid); at += u; }); });

  // The lamp on the left: a big soft box on a stand.
  p.line([[26, 58], [26, 96]], line, 3).line([[26, 82], [12, 108]], line).line([[26, 82], [40, 108]], line).line([[26, 82], [27, 108]], line);
  part(p, (l) => l.poly([[10, 17], [42, 8], [54, 48], [22, 60]], white).poly([[10, 17], [22, 60], [15, 48], [4, 28]], hatch(mid, pale, 2)), line);
  p.line([[10, 17], [22, 60]], line).line([[14, 20], [40, 12], [50, 46], [25, 55], [14, 20]], grey).line([[27, 16], [38, 51]], soft).line([[19, 37], [46, 29]], soft);
  part(p, (l) => l.rect(22, 60, 9, 5, white).rect(20, 62, 3, 2, line), line);

  // The camera on the right, on legs, with its red light on.
  p.line([[230, 62], [220, 101]], line, 2).line([[230, 62], [244, 101]], line, 2).line([[231, 62], [232, 98]], line).line([[224, 84], [239, 84]], line);
  part(p, (l) => l.rect(224, 55, 14, 6, white).rect(224, 58, 14, 3, soft).line([[238, 58], [252, 66]], white, 3), line);
  part(p, (l) => l.rect(216, 28, 34, 27, white).rect(216, 47, 34, 8, hatch(mid, white)).rect(222, 22, 14, 6, white).rect(240, 25, 6, 3, soft).rect(200, 31, 16, 20, white).rect(195, 29, 6, 24, white).rect(200, 45, 16, 6, hatch(mid, white)).rect(195, 47, 6, 6, hatch(mid, white)), line);
  for (const x of [201, 205, 211, 216]) p.rect(x, 31, 1, 20, line);
  p.rect(216, 46, 34, 1, line).oval(244, 33, 2, 2, red).dot(243, 32, blush).rect(220, 32, 14, 9, soft).rect(220, 32, 14, 1, line).rect(220, 41, 14, 1, line).rect(220, 32, 1, 10, line).rect(234, 32, 1, 10, line).rect(222, 35, 10, 1, mid).rect(223, 37, 8, 1, mid).rect(239, 38, 8, 1, grey).rect(239, 40, 8, 1, grey).rect(239, 42, 5, 1, grey);
  part(p, (l) => l.rect(250, 32, 5, 9, soft), line);
  // A microphone comes in from above. It is for the sound, after all.
  p.line([[262, 4], [212, 13]], line, 2); part(p, (l) => l.line([[211, 14], [197, 17]], white, 7), line); for (const x of [199, 202, 205, 208]) p.line([[x, 13], [x + 1, 19]], grey);
  p.curve([[238, 9], [243, 15], [250, 9], [256, 14], [262, 10]], grey);

  // On the table: grease and a brush, a screwdriver, a tray of screws, and a tortoise that keeps its own pace.
  part(p, (l) => l.rect(43, 97, 10, 9, white).rect(42, 95, 12, 3, soft).rect(44, 101, 8, 3, red), line); p.line([[56, 107], [64, 97]], line, 2).dots([[55, 108], [55, 109], [54, 109]], mid);
  part(p, (l) => l.rect(201, 97, 9, 3, red).rect(193, 98, 8, 1, white), line);
  part(p, (l) => l.line([[239, 107], [240, 103]], white, 3).line([[224, 107], [224, 103]], white, 3).blob([[242, 102], [246, 95], [250, 95], [252, 98], [250, 101], [245, 105]], white).blob([[219, 104], [221, 95], [231, 90], [240, 95], [243, 104]], soft), line);
  p.line([[226, 93], [229, 98], [226, 104]], line).line([[236, 93], [234, 98], [237, 104]], line).line([[229, 98], [234, 98]], line).line([[221, 99], [226, 98]], line).line([[237, 98], [241, 100]], line).dot(249, 97, line).line([[219, 104], [217, 105]], line).line([[249, 100], [251, 100]], line);
  return p;
};
