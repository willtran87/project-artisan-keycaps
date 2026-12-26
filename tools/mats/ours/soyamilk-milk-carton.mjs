// Our own: a soya farm whose houses are drink cartons, and a cow trying the competition.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A soya farm whose houses are drink cartons with straws for chimneys, and a cow taking a sip.';

const { floor, round, sin } = Math;
const cream = '#e8e0cf', milk = '#fbf6e9', ink = '#2f2036', lamp = '#ffe09a', blush = '#e0a090', blue = shades('#5b7fd6'), rust = shades('#b4603a'), green = shades('#63a845'), plum = shades('#6d4a6e'), soil = shades('#a98760'), sand = '#d2c4a4';

/** A soya pod with three beans in it, `n` dots long, hanging at a slant. */
const pod = (p, x, y, n, turn, tone = green) => part(p, (l) => {
  const c = Math.cos(turn), s = sin(turn), r = n / 6.2, at = (k, m = 0) => [x + c * k * r * 1.9 - s * m, y + s * k * r * 1.9 + c * m];
  l.line([at(-1.9), at(1.9)], tone[5], [1, r * 1.5, r * 1.7, r * 1.5, 1]);
  for (const k of [-1, 0, 1]) l.oval(...at(k), r, r, tone[5]);
  for (const k of [-1, 0, 1]) { const [a, b] = at(k); l.oval(a + 0.6, b + 0.6, r * 0.6, r * 0.6, tone[4]).dot(a - 1, b - 1, tone[6]); }
}, ink);

/** A leaf of three, the way soya grows them. */
const leaf = (p, x, y, r, c, vein) => part(p, (l) => { for (const [a, b, t] of [[-r * 0.95, r * 0.35, 0.5], [r * 0.95, r * 0.35, -0.5], [0, -r * 0.55, 1.57]]) { l.oval(x + a, y + b, r * 0.95, r * 0.62, c, t); l.line([[x + a * 0.3, y + b * 0.3], [x + a * 1.5, y + b * 1.5]], vein); } }, ink);

/** A house: a drink carton with its front, its right side and its lid, a door, windows, and a bent straw. */
function carton(p, x, y, w, h, d, tone, art, bend = 1) {
  const top = y - h;
  // The straw, and the smoke that comes out of it.
  const sx = x + round(w * 0.62) + d / 2, up = top - round(h * 0.26);
  part(p, (l) => { l.rect(sx, up, 3, top - up, milk).line([[sx + 1, up + 1], [sx + 1 + bend * 7, up - 5]], milk, 3); for (let j = up + 2; j < top; j += 4) l.rect(sx, j, 3, 2, tone[4]); }, ink);
  part(p, (l) => {
    l.poly([[x + w, top], [x + w + d, top - d / 2], [x + w + d, y - d / 2], [x + w, y]], tone[2]).poly([[x, top], [x + d, top - d / 2], [x + w + d, top - d / 2], [x + w, top]], tone[6]);
    l.rect(x, top, w, h, tone[4]).rect(x, top, 2, h, tone[5]).rect(x, top, w, 1, tone[5]);
    // The band at its foot goes round the corner.
    const wave = round(h * 0.42);
    for (let i = 0; i < w; i++) l.rect(x + i, y - wave + round(2 * sin(i / (w / 7))), 1, wave + 3, cream);
    for (let i = 0; i < w; i++) for (let j = y; j < y + 9; j++) l.px[j * l.w + x + i] = null;
    l.poly([[x + w, y - wave], [x + w + d, y - wave - d / 2], [x + w + d, y - d / 2], [x + w, y]], sand);
    art(l, x, top, w, h);
    // A door with a step, and a window with a box of leaves.
    const dx = x + round(w * 0.16), dw = round(w * 0.27), dh = round(h * 0.27);
    l.rect(dx - 1, y - dh - 1, dw + 2, dh + 1, tone[1]).rect(dx, y - dh, dw, dh, tone[3]).rect(dx, y - dh, 1, dh, tone[5]).rect(dx + dw - 2, y - round(dh / 2), 1, 1, lamp);
    const vx = x + round(w * 0.58), vw = round(w * 0.3), vh = round(h * 0.15), vy = y - round(h * 0.3);
    l.rect(vx - 1, vy - 1, vw + 2, vh + 2, tone[1]).rect(vx, vy, vw, vh, lamp).rect(vx + floor(vw / 2), vy, 1, vh, tone[1]).rect(vx - 1, vy + vh + 1, vw + 2, 2, green[3]);
    l.rect(x + w + 3, y - round(h * 0.33), Math.max(2, d - 6), vh, tone[1]);
  }, ink);
}
/** Two beans on a pale disc, or a pod, for the front of a carton. */
const beans = (k, c = soil) => (l, x, top, w, h) => { const cx = x + w / 2, cy = top + h * 0.28, r = w * 0.34; l.oval(cx, cy, r, r * 0.95, milk).oval(cx - r * 0.35, cy + 1, r * 0.42, r * 0.34, c[5], 0.5).oval(cx + r * 0.38, cy - r * 0.2, r * 0.42, r * 0.34, c[4], -0.4).dot(cx - r * 0.5, cy, milk).dot(cx + r * 0.2, cy - r * 0.35, milk); };
const drop = (l, x, top, w, h) => { const cx = x + w / 2, cy = top + h * 0.32; l.poly([[cx, cy - w * 0.42], [cx + w * 0.26, cy + 2], [cx - w * 0.26, cy + 2]], milk).oval(cx, cy + 2, w * 0.26, w * 0.24, milk).line([[cx - w * 0.12, cy + 1], [cx - w * 0.05, cy + w * 0.14]], sand); };

export default (w, h) => {
  const p = new Pic(w, h, bands([mix(blue[6], cream, 0.45), mix(blue[6], cream, 0.7), cream, '#f3ebd9', milk], (x, y) => y / 66, { soft: 0.5 }));
  p.oval(150, 26, 11, 11, milk);
  for (const [x, y, k] of [[118, 20, 1.3], [92, 42, 0.8], [184, 17, 1]]) p.rect(x - 14 * k, y, 28 * k, 2, milk).oval(x - 6 * k, y - 2 * k, 6 * k, 4 * k, milk).oval(x + 4 * k, y - 4 * k, 7 * k, 6 * k, milk).rect(x - 10 * k, y + 2, 26 * k, 1, sand);
  hills(p, 54, 9, 40, mix(green[4], cream, 0.62), 5);
  hills(p, 62, 6, 30, mix(green[4], cream, 0.38), 8);

  // Rows of soya that run to one point, with a grass lane down the middle.
  for (let y = 68; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x - 128) / (y - 55), f = u * 3.2 - floor(u * 3.2);
    p.dot(x, y, Math.abs(u) < 0.62 ? (y > 96 ? green[4] : green[5]) : y < 75 || Math.abs(u) > (y - 55) * 0.13 ? (y % 3 ? green[4] : green[3]) : f < 0.18 ? soil[5] : f < 0.3 ? soil[3] : f < 0.72 ? green[4] : green[3]);
  }
  for (let y = 72; y < h; y += 5) for (let k = -14; k < 14; k++) { const x = 128 + ((k + 0.62) / 3.2) * (y - 55); if (Math.abs((x - 128) / (y - 55)) > 0.7) p.line([[x - 2, y], [x, y - 2], [x + 2, y]], green[5]); }
  for (let i = 0; i < 16; i++) { const y = 82 + floor(hash(i, 1, 2, 3) * 30), x = 128 + (hash(i, 2, 2, 3) - 0.5) * (y - 55) * 1.1; p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], green[2]); }

  // The village.
  for (const [x, y, n] of [[82, 81, 13], [178, 83, 14], [36, 89, 28], [224, 91, 28]]) p.oval(x, y, n, 3, green[2]);
  carton(p, 70, 80, 20, 32, 7, green, drop, -1);
  carton(p, 164, 82, 21, 36, 7, rust, beans(1), 1);
  carton(p, 15, 88, 35, 58, 11, blue, beans(1), 1);
  carton(p, 204, 90, 34, 62, 11, plum, drop, -1);
  for (const [x, y, r] of [[54, 11, 3], [60, 8, 4], [67, 6, 3], [208, 7, 3], [202, 4, 4], [72, 34, 2], [68, 31, 3], [194, 32, 2], [199, 29, 3]]) p.oval(x, y, r, r * 0.7, milk);

  // The cow, a crate, and what she is having.
  p.oval(133, 101, 25, 2, green[2]);
  part(p, (l) => l.line([[153, 75], [158, 80], [157, 90]], milk, 1).rect(156, 89, 3, 4, plum[2]), ink);
  part(p, (l) => {
    for (const x of [121, 145]) l.rect(x + 4, 88, 3, 12, sand).rect(x + 4, 98, 3, 2, plum[1]);
    for (const x of [119, 143]) l.rect(x, 88, 4, 13, milk).rect(x, 99, 4, 2, plum[1]);
    l.oval(138, 91, 4, 3, blush).blob([[116, 75], [124, 71], [142, 71], [152, 73], [154, 82], [150, 90], [128, 91], [118, 87]], (x, y) => (y > 87 ? sand : milk));
    l.blob([[128, 72], [137, 71], [139, 77], [134, 82], [127, 79]], plum[3]).blob([[145, 78], [153, 74], [154, 84], [149, 88], [144, 84]], plum[3]).blob([[119, 82], [124, 81], [125, 87], [120, 87]], plum[3]);
  }, ink);
  part(p, (l) => {
    l.poly([[102, 68], [97, 66], [98, 70], [102, 72]], plum[3]).poly([[115, 68], [121, 66], [120, 70], [115, 72]], plum[3]).rect(104, 63, 2, 4, soil[5]).rect(112, 63, 2, 4, soil[5]);
    l.blob([[101, 70], [104, 66], [113, 66], [116, 70], [115, 78], [113, 85], [104, 85], [102, 78]], milk).blob([[109, 66], [115, 67], [116, 74], [111, 75]], plum[3]).oval(108.5, 84, 6, 3.4, blush);
  }, ink);
  p.rect(104, 74, 2, 2, ink).rect(112, 73, 2, 2, ink).rect(103, 73, 3, 1, ink).rect(112, 72, 3, 1, plum[1]).dot(106, 83, plum[2]).dot(111, 83, plum[2]);
  part(p, (l) => l.rect(84, 101, 17, 8, soil[4]).rect(84, 101, 17, 1, soil[6]).rect(84, 105, 17, 1, soil[2]).rect(84, 101, 1, 8, soil[5]), ink);
  part(p, (l) => l.line([[93, 90], [94, 85], [103, 83]], milk, 2), ink);
  part(p, (l) => l.poly([[87, 91], [90, 88], [99, 88], [96, 91]], blue[6]).rect(87, 91, 9, 10, blue[4]).rect(87, 97, 9, 4, cream).poly([[96, 91], [99, 88], [99, 98], [96, 101]], blue[2]).oval(91, 94, 2, 1.6, milk), ink);

  // Soya plants close by, in both corners.
  for (const [a, dir] of [[0, 1], [259, -1]]) {
    const X = (x) => a + dir * x;
    for (const [x, y, n] of [[8, 90, 1], [27, 98, 1], [46, 106, 1]]) p.curve([[X(x - 5), 118], [X(x - 2), y + 12], [X(x), y]], green[1], 2);
    leaf(p, X(9), 93, 6, green[3], green[1]); leaf(p, X(30), 101, 6, green[4], green[2]); leaf(p, X(52), 110, 5, green[3], green[1]);
    pod(p, X(17), 105, 21, 1.57 - dir * 0.5); pod(p, X(4), 107, 19, 1.57 - dir * 0.2); pod(p, X(40), 110, 17, 1.57 - dir * 0.7);
  }
  return p;
};
