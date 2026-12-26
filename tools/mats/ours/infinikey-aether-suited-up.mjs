// Our own: the room before the hatch, where one gets dressed for outside.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A changing room on a space station, with suits on their hooks and a round hatch onto a red cloud of stars.';

const ink = '#120f14', black = '#181517', v = ['#1c1430', '#261947', '#2e2160', '#372976', '#4a3f92', '#6965aa', '#8f8ccb', '#bdb9e6', '#e9e6fa'], red = ['#4a1f3c', '#7a2d4a', '#b7485a', '#e0736e', '#f7b08c'], skin = '#d79a86';

/** A helmet from the front. */
const helmet = (p, x, y, r, face = v[1]) => { part(p, (l) => l.oval(x, y, r, r, v[7]).each((c, a, b) => (a + b > x + y + r * 0.8 ? v[5] : c)).rect(x - r * 0.7, y + r - 1, r * 1.4 + 1, 2, red[2]), ink); part(p, (l) => l.oval(x, y - 0.5, r * 0.68, r * 0.6, face), ink); p.rect(x - r * 0.4, y - r * 0.4, 2, 1, v[8]).rect(x - r * 0.4 - 1, y - r * 0.4 + 1, 1, 2, v[8]); };
/** An empty suit on its hook. */
function hanging(p, x, y, stripe) {
  part(p, (l) => l.poly([[x - 5, y + 42], [x, y + 42], [x - 1, y + 62], [x - 9, y + 62]], v[6]).poly([[x, y + 42], [x + 5, y + 42], [x + 9, y + 62], [x + 1, y + 62]], v[5]), ink);
  part(p, (l) => l.line([[x - 8, y + 9], [x - 11, y + 22], [x - 11, y + 36]], v[6], [7, 6, 5]).line([[x + 8, y + 9], [x + 11, y + 22], [x + 11, y + 36]], v[4], [7, 6, 5]).rect(x - 14, y + 25, 6, 2, stripe).rect(x + 9, y + 25, 6, 2, stripe).oval(x - 11, y + 39, 3, 3, v[3]).oval(x + 11, y + 39, 3, 3, v[3]), ink);
  part(p, (l) => l.blob([[x - 8, y + 6], [x, y + 3], [x + 8, y + 6], [x + 8, y + 24], [x + 7, y + 46], [x, y + 47], [x - 7, y + 46], [x - 8, y + 24]], v[6]).each((c, a) => (a > x + 4 ? v[5] : a < x - 5 ? v[7] : c)).rect(x - 7, y + 31, 15, 2, v[3]), ink);
  part(p, (l) => l.oval(x, y + 5, 5, 2.4, v[4]).oval(x, y + 5, 3, 1.2, v[0]), ink);
  p.rect(x - 4, y + 15, 9, 7, v[3]).rect(x - 3, y + 16, 3, 2, red[3]).rect(x + 1, y + 16, 3, 1, v[7]).rect(x + 1, y + 18, 3, 1, v[7]).rect(x - 3, y + 20, 7, 1, v[5]).line([[x + 4, y + 22], [x + 6, y + 30]], stripe).rect(x - 6, y + 53, 4, 2, stripe).rect(x + 3, y + 53, 4, 2, stripe);
}

export default (w, h) => {
  // The wall and its panels.
  const p = new Pic(w, h, bands([v[1], v[2], v[2], v[1]], (x, y) => y / 100, { soft: 0.5 }));
  for (const x of [112, 154, 252]) p.rect(x, 12, 1, 86, v[0]).rect(x + 1, 12, 1, 86, v[3]);
  p.rect(108, 40, 60, 1, v[0]).rect(108, 41, 60, 1, v[3]);
  // Pipes and lamps along the ceiling.
  p.rect(0, 0, w, 13, black);
  for (const [y, c, d] of [[2, v[4], v[2]], [7, v[3], v[1]]]) { p.rect(0, y, w, 2, c).rect(0, y + 2, w, 1, d); for (let x = 9 + y * 5; x < w; x += 46) p.rect(x, y - 1, 4, 5, v[5]).rect(x + 3, y - 1, 1, 5, v[2]); }
  for (const x of [20, 54, 88, 132]) part(p, (l) => l.rect(x - 10, 11, 20, 2, v[8]), ink);

  // The floor, lit red from the window.
  p.rect(0, 98, w, h, bands([v[1], v[0], black], (x, y) => (y - 98) / 16, { soft: 0.6 })).rect(0, 98, w, 1, v[4]);
  p.poly([[176, 99], [238, 99], [254, 115], [140, 115]], (x, y) => (y < 105 || (x + y) % 2 ? red[0] : null)).poly([[188, 99], [226, 99], [236, 115], [164, 115]], (x, y) => (y < 103 ? red[1] : (x + y) % 2 ? red[1] : null));
  for (let i = -24; i < 25; i++) p.line([[130 + i * 12, 99], [130 + i * 15, 115]], (x, y) => ([red[0], red[1]].includes(p.get(x, y)) ? v[0] : v[2]));
  for (const y of [103, 109]) p.rect(0, y, w, 1, (x) => ([red[0], red[1]].includes(p.get(x, y)) ? red[0] : v[2]));

  // The lockers: two suits, and one hook with only an umbrella on it.
  for (const [i, x] of [20, 54, 88].entries()) {
    part(p, (l) => l.rect(x - 16, 14, 32, 86, v[4]).rect(x - 14, 16, 28, 82, black).rect(x - 14, 16, 28, 1, v[7]).rect(x + 14, 14, 2, 86, v[2]).rect(x - 14, 33, 28, 2, v[4]).rect(x - 14, 35, 28, 1, v[0]), ink);
    p.poly([[x - 9, 17], [x + 8, 17], [x + 13, 32], [x - 14, 32]], v[1]).poly([[x - 6, 36], [x + 5, 36], [x + 13, 97], [x - 14, 97]], v[0]);
    if (i < 2) helmet(p, x, 25, 6.6);
    if (i < 2) hanging(p, x, 34, red[2 + i * 2]);
    p.rect(x, 34, 1, 5, v[6]);
    if (i < 2) for (const d of [-6, 5]) part(p, (l) => l.rect(x + d - 4, 91, 7, 6, v[4]).rect(x + d - 4, 91, 7, 1, v[6]).rect(x + d - 5, 95, 9, 2, red[1]), ink);
  }
  part(p, (l) => l.curve([[84, 44], [84, 40], [88, 38], [91, 41], [90, 52]], red[4], 2).poly([[82, 54], [85, 51], [94, 51], [97, 54], [92, 76], [90, 86], [88, 76]], red[2]).line([[86, 53], [89, 80]], red[3], 2).line([[93, 53], [91, 80]], red[1], 2).rect(89, 86, 2, 5, v[7]).rect(84, 63, 11, 2, red[1]).rect(84, 63, 3, 2, red[4]), ink);
  part(p, (l) => l.rect(80, 26, 12, 6, red[1]).rect(80, 26, 12, 1, red[3]).rect(84, 24, 4, 2, v[5]), ink);

  // The hatch, and what is behind it.
  const cx = 206, cy = 55;
  part(p, (l) => l.oval(cx, cy, 43, 43, v[4]).each((c, x, y) => { const d = (x - cx) + (y - cy); return d < -34 ? v[6] : d < 12 ? v[5] : d < 40 ? v[4] : v[3]; }), ink);
  part(p, (l) => l.oval(cx, cy, 36, 36, v[2]).each((c, x, y) => ((x - cx) + (y - cy) < 0 ? v[1] : v[3])), ink);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI + 0.2, x = cx + 39.5 * Math.cos(a), y = cy + 39.5 * Math.sin(a); p.rect(x - 1, y - 1, 3, 3, ink).rect(x - 1, y - 1, 2, 2, v[7]); }
  const pane = part(p, (l) => l.oval(cx, cy, 30, 30, black), ink);
  pane.each((c, x, y) => { if (c === ink) return c; const s = noise(x / 13, y / 9, 4) * 0.62 + noise(x / 5, y / 4, 9) * 0.26, d = 1 - Math.abs(y - cy + (x - cx) * 0.5 - 2) / 24; return bands([black, v[0], v[2], red[0], red[1], red[2], red[3], red[4]], () => s * 0.72 + d * 0.62 - 0.22, { soft: 0.4 })(x, y); });
  for (let i = 0; i < 40; i++) { const x = Math.round(cx - 28 + hash(i, 1, 7, 7) * 56), y = Math.round(cy - 28 + hash(i, 2, 7, 7) * 56); if (Math.hypot(x - cx, y - cy) < 28) { pane.dot(x, y, v[8]); if (i % 8 === 0) pane.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], red[4]); } }
  p.put(pane);
  p.curve([[182, 48], [186, 39], [194, 32]], v[8], 2).curve([[187, 52], [190, 44]], v[8]);
  // Its hinge, its lever, and two lamps: red for wait.
  part(p, (l) => l.rect(244, 40, 9, 8, v[5]).rect(244, 62, 9, 8, v[4]).rect(244, 40, 9, 1, v[7]).rect(244, 62, 9, 1, v[6]), ink);
  part(p, (l) => l.rect(156, 20, 12, 8, black).rect(156, 20, 12, 1, v[4]), ink);
  p.rect(158, 22, 3, 4, red[3]).rect(163, 22, 3, 4, v[2]);

  // The bench, and somebody with one glove still to go.
  part(p, (l) => l.rect(108, 86, 46, 4, v[5]).rect(108, 86, 46, 1, v[7]).rect(112, 90, 3, 10, v[3]).rect(147, 90, 3, 10, v[3]), ink);
  helmet(p, 146, 78, 7);
  part(p, (l) => l.rect(110, 81, 4, 5, red[2]).rect(110, 81, 4, 1, red[4]).rect(114, 82, 2, 3, red[2]), ink);
  part(p, (l) => l.line([[121, 84], [116, 88], [114, 96]], v[5], [6, 5, 4]).line([[137, 84], [141, 90], [142, 97]], v[4], [6, 5, 4]), ink);
  part(p, (l) => l.line([[126, 85], [122, 93], [121, 103]], v[6], [11, 9, 8]).line([[133, 85], [137, 93], [137, 103]], v[5], [11, 9, 8]).rect(117, 95, 9, 2, red[2]).rect(133, 95, 9, 2, red[2]), ink);
  for (const x of [115, 133]) part(p, (l) => l.blob([[x, 109], [x, 104], [x + 5, 102], [x + 10, 104], [x + 11, 109]], v[3]).rect(x, 108, 11, 2, red[1]).rect(x + 2, 104, 6, 1, v[5]), ink);
  part(p, (l) => l.blob([[122, 68], [129, 64], [137, 68], [136, 84], [123, 84]], v[7]).each((c, x) => (x > 132 ? v[5] : c)).rect(120, 82, 19, 5, v[6]).rect(120, 82, 19, 1, v[8]), ink);
  p.line([[127, 68], [126, 80]], red[2]).line([[131, 68], [132, 80]], red[2]).rect(126, 74, 7, 1, red[2]);
  part(p, (l) => l.line([[136, 70], [141, 77], [131, 78]], v[5], 4).line([[123, 70], [117, 78], [126, 79]], v[7], 4).oval(129, 78, 3, 2.4, v[3]).rect(126, 76, 2, 5, red[2]), ink);
  part(p, (l) => l.rect(127, 61, 5, 5, '#a8685e').oval(129, 56, 5, 6, skin).blob([[122, 56], [123, 49], [129, 46], [135, 49], [136, 56], [133, 52], [126, 53]], v[0]).oval(129, 46, 3, 2.6, v[0]), ink);
  p.rect(127, 56, 1, 2, ink).rect(131, 56, 1, 2, ink).rect(129, 60, 2, 1, red[1]).dot(134, 57, red[4]);

  // The other one is ready, and has been for a while.
  p.oval(172, 111, 17, 2, black);
  part(p, (l) => l.line([[167, 80], [165, 93], [165, 104]], v[4], [11, 10, 9]).line([[177, 80], [179, 93], [179, 104]], v[4], [11, 10, 9]).each((c, x) => (x > 180 || (x > 167 && x < 171) ? red[2] : x < 163 ? v[5] : c)), ink);
  for (const x of [159, 174]) part(p, (l) => l.rect(x, 104, 11, 7, v[2]).rect(x, 109, 11, 2, red[1]).rect(x, 104, 11, 1, v[4]), ink);
  part(p, (l) => l.line([[161, 60], [155, 72], [156, 84]], v[5], [8, 7, 6]).oval(156, 88, 3.4, 3.4, v[2]), ink);
  part(p, (l) => l.blob([[160, 56], [172, 52], [184, 56], [185, 68], [183, 84], [161, 84], [159, 68]], v[4]).each((c, x) => (x > 181 ? red[3] : x < 163 ? v[6] : c)), ink);
  part(p, (l) => l.rect(163, 56, 18, 25, v[3]).rect(163, 56, 18, 2, v[5]).rect(179, 58, 2, 23, red[1]).rect(166, 61, 11, 7, v[2]).rect(167, 62, 9, 1, v[4]).rect(166, 72, 4, 4, red[2]).rect(172, 72, 5, 1, v[6]).rect(172, 74, 5, 1, v[6]), ink);
  part(p, (l) => l.line([[183, 60], [191, 70], [187, 80]], v[4], [8, 7, 6]).each((c, x, y) => (x - y > 121 ? red[3] : c)), ink);
  helmet(p, 188, 87, 8, red[1]);
  part(p, (l) => l.oval(172, 43, 7, 8, v[1]).each((c, x) => (x > 176 ? red[1] : c)).rect(169, 49, 7, 4, '#a8685e').rect(165, 51, 15, 3, v[5]), ink);
  p.rect(167, 47, 10, 1, v[3]).rect(179, 44, 1, 3, skin);
  return p;
};
