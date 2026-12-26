// After the drawings of US patent 4,948,281 of 1990: a keyboard in layers, put together, cut through, and in its desk.
import { arrow, ink, mid, paper, part, say, sheet, tint } from './patent.mjs';

const white = '#f3f8fa';
/** A flat sheet lying at an angle. a goes along it from 0 to 1, b from the back to the front, and it sags a little in the middle. */
const lie = (x, y, U, V, sag) => (a, b) => [x + U[0] * a + V[0] * b, y + U[1] * a + V[1] * b + sag * Math.sin(Math.PI * b)];
const plate = (p, at, [a0, b0, a1, b1], fill, line = ink) => { const e = []; for (let i = 0; i <= 8; i++) e.push(at(a0, b0 + ((b1 - b0) * i) / 8)); for (let i = 8; i >= 0; i--) e.push(at(a1, b0 + ((b1 - b0) * i) / 8)); return part(p, e, fill, line); };

// Where the keys are, each as from, to and row: the letters, the block of six, the arrows and the row at the back.
const KEYS = [];
for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) KEYS.push([0.05 + i * 0.047 + r * 0.004, r]);
KEYS.push([0.05, 4], [0.1, 4], [0.52, 4], [0.58, 4]);
for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) KEYS.push([0.76 + i * 0.055, r]);
KEYS.push([0.82, 3], [0.77, 4], [0.825, 4], [0.88, 4]);

/** The small keyboard at the left: a light dot with a dark one under it for each key. */
function keys(p, at) {
  const cap = (a, b) => { const [x, y] = at(a, b).map(Math.round); p.dots([[x, y - 1], [x + 1, y - 1]], white); p.dots([[x, y], [x + 1, y]], ink); };
  for (let i = 0; i < 17; i++) if (i % 5 !== 1) cap(0.05 + i * 0.05, 0.02);
  for (const [a, r] of KEYS) cap(a, 0.27 + r * 0.155);
}

/** The big one: keys three dots apart and four deep on a dark bed, each with a light top and a shaded front. */
function bigKeys(p, [x0, y0]) {
  const cap = (i, r, wide = 1) => { const x = x0 + i * 3 + r * 4, y = Math.round(y0 - i * 1.64 + r * 2.17); for (let n = 0; n < wide * 3 - 1; n++) { const up = Math.round(n * 0.55); p.rect(x + n, y - up, 1, 2, white); p.dot(x + n, y + 2 - up, tint); } };
  const bed = (i, r, i1, r1) => { const at = (a, b, dy) => [x0 + a * 3 + b * 4, y0 - a * 1.64 + b * 2.17 + dy]; p.poly([at(i, r, -1), at(i1, r, -1), at(i1, r1, -1), at(i1, r1, 1), at(i, r1, 1), at(i, r, 1)], ink); };
  bed(-0.4, -0.3, 13.2, 4.7); bed(14.4, -0.2, 17.4, 1.7); bed(14.4, 3, 17.4, 4.7); bed(-0.4, -2.1, 19, -1.2);
  for (let i = 0; i < 19; i++) if (i % 5 !== 1) cap(i, -2);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) cap(i, r);
  cap(0, 4); cap(1, 4); cap(2, 4, 8); cap(10, 4); cap(11, 4); cap(12, 4);
  for (let i = 15; i < 18; i++) { cap(i - 0.33 * 0, 0); cap(i, 1); cap(i, 4); } cap(16, 3);
}

export default (w, h) => {
  const p = sheet(w, h);
  // Left: the four layers, one over the other. A cover with holes, a tray, a seal and the keyboard.
  const U = [42, -23], V = [15, 7.5], at = (i) => lie(5, 28 + i * 24, U, V, 1);
  const one = at(0), two = at(1), three = at(2), four = at(3);
  plate(p, four, [0, -0.12, 1, 1.05], tint); keys(p, four); p.line([four(0, 1.2), four(1, 1.2)], ink);
  plate(p, three, [0, 0, 1, 1], white); plate(p, three, [0.05, 0.14, 0.95, 0.86], paper);
  plate(p, two, [0, -0.2, 1, 1], tint); plate(p, two, [0.04, 0.16, 0.96, 0.88], paper); for (const a of [0.06, 0.32, 0.58, 0.8]) p.line([two(a, -0.02), two(a + 0.14, -0.02)], ink); p.line([two(0, 1.16), two(1, 1.16)], ink);
  plate(p, one, [0, 0, 1, 1], tint); for (const [a, r] of KEYS) { const [x, y] = one(a, 0.16 + r * 0.17).map(Math.round); p.dot(x, y, paper); p.dot(x + 1, y, paper); } p.line([one(0.17, 0.86), one(0.47, 0.86)], paper); plate(p, one, [0.76, 0.12, 0.92, 0.46], paper, mid);
  ['1A', '1B', '1C', '1D'].forEach((n, i) => say(p, n, 57, 24 + i * 24));

  // Middle: all of it together, with the cable cover behind and the cable at the side.
  const top = lie(83, 44, [66, -36], [24, 13], 2), under = lie(83, 49, [66, -36], [24, 13], 2);
  part(p, [[92, 30], [92, 26], [96, 23], [107, 17], [112, 17], [114, 20], [114, 26], [97, 36]], tint); p.curve([[97, 36], [96, 31], [92, 28]], ink);
  plate(p, under, [0, -0.2, 1, 1.12], tint); plate(p, top, [0, -0.26, 1, 0.02], paper); plate(p, top, [0, 0, 1, 1], white);
  bigKeys(p, [90, 43]);
  for (const a of [0.17, 0.42, 0.88]) { const [x, y] = top(a, 1.2).map(Math.round); p.rect(x, y, 3, 3, ink); p.dot(x + 1, y + 1, white); }
  for (const [a, b] of [[0.06, 0.02], [0.5, 0.02], [0.93, 0.02], [0.08, 0.95], [0.55, 0.95], [0.95, 0.95]]) { const [x, y] = top(a, b).map(Math.round); p.dot(x, y, ink); }
  part(p, [[86, 57], [91, 53], [94, 56], [88, 60]], white);
  arrow(p, [132, 66], [132, 58]); say(p, 'FIG. 2', 144, 52);

  // Under it: the same thing cut through from the side. Everything lies on one shallow curve.
  const bow = (x) => 95 + 5 * (1 - ((x - 126) / 46) ** 2), lid = (x) => 87 + 3 * (1 - ((x - 134) / 34) ** 2) - Math.max(0, x - 150) * 0.12;
  const run = (from, to, f) => Array.from({ length: to - from + 1 }, (_, i) => [from + i, f(from + i)]);
  part(p, [...run(82, 170, bow), ...run(82, 170, (x) => bow(x) - 2).reverse()], tint);
  for (const x of [109, 118, 128, 138, 148, 158]) { for (let y = Math.round(lid(x)); y < bow(x) - 3; y += 2) p.dot(x, y, mid); }
  [95, 113, 123, 133, 143, 153].forEach((x, i) => { const y = Math.round(i ? lid(x) : 91) - 1; part(p, [[x - 3, y - 5], [x + 2, y - 5 + (i > 2 ? -1 : 0)], [x + 4, y + 1], [x - 4, y + 1]], white); p.line([[x, y - 9], [x, y - 7]], mid); });
  p.line(run(105, 168, lid), ink); p.line([[105, lid(105)], [105, bow(105) - 2]], ink); p.line([[168, lid(168)], [170, bow(170)]], ink); p.line([[95, 92], [95, bow(95) - 2]], ink);
  p.oval(123, 95, 2.6, 2.6, white); p.ring(123, 95, 2.6, 2.6, ink); say(p, 'FIG. 3', 116, 106);

  // Right: the desk that it is made for, in a bank or a station, with a wavy line where the drawing leaves some out.
  const K = 0.2, k = (list) => list.map(([x, y]) => [183 + (x - 104) * K, 6 + (y - 72) * K]);
  part(p, k([[268, 72], [447, 178], [448, 453], [285, 550], [104, 448], [104, 172]]), white);
  part(p, k([[113, 178], [290, 268], [285, 333], [285, 550], [104, 448], [104, 172]]), tint);
  part(p, k([[297, 268], [440, 180], [440, 222], [297, 307]]), paper);
  part(p, k([[190, 200], [335, 112], [440, 182], [297, 270]]), paper);
  p.poly(k([[268, 80], [335, 114], [190, 202], [126, 168]]), (x, y) => ((x + y * 2) % 4 < 2 ? ink : mid)); p.line(k([[190, 204], [342, 110]]), ink);
  part(p, k([[202, 208], [250, 176], [300, 206], [256, 238]]), mid); p.poly(k([[222, 208], [250, 190], [280, 207], [256, 224]]), white);
  part(p, k([[300, 146], [334, 124], [366, 182], [330, 204]]), white); p.line(k([[322, 150], [334, 143]]), ink); p.line(k([[330, 172], [344, 164]]), ink);
  part(p, k([[345, 206], [380, 190], [412, 214], [374, 236]]), tint); for (const [x, y] of [[366, 214], [378, 208], [390, 214], [378, 222]]) p.dots(k([[x, y]]).map(([a, b]) => [Math.round(a), Math.round(b)]), ink);
  part(p, k([[284, 260], [328, 234], [370, 242], [298, 288]]), ink); p.line(k([[296, 260], [330, 241]]), white); p.line(k([[304, 270], [350, 245]]), white);
  p.line(k([[113, 236], [285, 333], [448, 238]]), ink); p.line(k([[277, 333], [277, 545]]), mid);
  for (const down of [0, 14]) p.curve(k([[104, 350 + down], [170, 380 + down], [230, 398 + down], [285, 436 + down], [350, 412 + down], [400, 384 + down], [448, 368 + down]]), ink);
  p.dots(k([[427, 352]]).map(([a, b]) => [Math.round(a), Math.round(b)]), ink); say(p, 'FIG. 4', 230, 104);
  return p;
};
