// Our own: a plate from an orchard keeper's notebook, who measured cherries as if they were machine parts.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old plate on brown paper: a cherry bough, one cherry cut open and measured, and three stones left over.';

const { PI, cos, hypot, round, sin } = Math;
const paper = shades('#ab8e66'), brown = shades('#734c34'), grey = shades('#50463a'), navy = '#1f3440', blue = shades('#3d5f70'), red = shades('#a8323a'), leaf = shades('#6f7a4a'), flesh = shades('#d0705f'), stone = shades('#d3b283'), pale = '#ecdcba', blossom = shades('#e6cdb8');

/** A cherry with its dimple at the top; (x, y) is its middle. Pen strokes on the dark side. */
function cherry(p, x, y, r) {
  const l = part(p, (l) => l.blob([[x, y - r * 0.8], [x + r * 0.5, y - r * 0.98], [x + r, y - r * 0.4], [x + r * 0.92, y + r * 0.4], [x + r * 0.4, y + r * 0.92], [x - r * 0.4, y + r * 0.92], [x - r * 0.92, y + r * 0.4], [x - r, y - r * 0.4], [x - r * 0.5, y - r * 0.98]], red[4]), navy);
  l.each((c, i, j) => { if (c === navy) return c; const d = hypot(i - x + r * 0.35, j - y + r * 0.35) / r; return d < 0.42 ? red[5] : d > 1.12 ? (i + j) % 3 ? red[2] : red[1] : d > 0.86 ? red[3] : c; });
  p.put(l).oval(x - r * 0.45, y - r * 0.42, r * 0.17, r * 0.24, pale, 0.5).curve([[x - r * 0.4, y - r * 0.66], [x, y - r * 0.5], [x + r * 0.4, y - r * 0.66]], red[1]);
}
/** A cherry leaf from its stalk at (x, y), `n` long, turned by `turn`; saw edge and ribs. */
function leafOn(p, x, y, n, turn, c = leaf) {
  const at = (a, b) => [x + a * cos(turn) - b * sin(turn), y + a * sin(turn) + b * cos(turn)], side = (s) => Array.from({ length: 13 }, (_, i) => { const t = i / 12; return at(t * n, s * n * 0.27 * sin(PI * t ** 0.85) * (i % 2 ? 1 : 0.9)); });
  part(p, (l) => { l.poly([...side(-1), ...side(1).reverse()], c[4]).each((k, i, j) => ((j - y) * cos(turn) - (i - x) * sin(turn) > 0 ? c[3] : k)); for (let t = 0.18; t < 0.85; t += 0.15) for (const s of [-1, 1]) l.line([at(t * n, 0), at(t * n + n * 0.1, s * n * 0.17 * sin(PI * t))], s < 0 ? c[5] : c[2]); l.line([at(0, 0), at(n * 0.96, 0)], c[6]); }, navy);
}
/** A measured length between two points, with an arrow at both ends. */
function size(p, [x0, y0], [x1, y1]) { p.line([[x0, y0], [x1, y1]], navy); const flat = y0 === y1; for (const [x, y, s] of [[x0, y0, 1], [x1, y1, -1]]) p.dots(flat ? [[x + s, y - 1], [x + s, y + 1], [x + 2 * s, y - 1], [x + 2 * s, y + 1], [x + 2 * s, y - 2], [x + 2 * s, y + 2]] : [[x - 1, y + s], [x + 1, y + s], [x - 1, y + 2 * s], [x + 1, y + 2 * s], [x - 2, y + 2 * s], [x + 2, y + 2 * s]], navy); }
/** Handwriting that says nothing. */
const note = (p, x, y, n, rows, c = grey[3]) => { for (let j = 0; j < rows; j++) for (let i = 0, at = x; at < x + n - (j === rows - 1 ? n * 0.4 : 0); i++) { const long = 3 + round(hash(i, j, x, 4) * 5); p.rect(at, y + j * 4, long, 1, c); if (i % 2) p.dot(at + 1, y + j * 4 - 1, c); at += long + 2; } };
/** A flower from the front. */
const flower = (p, x, y, r) => part(p, (l) => { for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 1.2566; l.oval(x + r * 0.62 * cos(a), y + r * 0.62 * sin(a), r * 0.42, r * 0.42, blossom[i % 2 ? 5 : 6]).line([[x, y], [x + r * 0.6 * cos(a), y + r * 0.6 * sin(a)]], blossom[3]); } for (let i = 0; i < 8; i++) l.dot(x + r * 0.38 * cos(i * 0.785 + 0.3), y + r * 0.38 * sin(i * 0.785 + 0.3), red[4]); l.oval(x, y, 1, 1, leaf[4]); }, navy);

export default (w, h) => {
  // Brown paper: darker at the edges, two folds down and one across.
  const p = new Pic(w, h, bands([paper[5], paper[4], paper[4], paper[3], brown[4]], (x, y) => (Math.max(Math.abs(x - 130) / 130, Math.abs(y - 57) / 58)) ** 5 * 0.72 + 0.12 + 0.07 * sin(x / 23 + y / 17), { soft: 0.7 }));
  const rule = mix(paper[4], paper[3], 0.45);
  for (let x = 10; x < w - 8; x += 10) p.rect(x, 7, 1, h - 14, rule); for (let y = 7; y < h - 6; y += 10) p.rect(8, y, w - 16, 1, rule);
  for (const x of [87, 173]) p.rect(x, 0, 1, h, paper[3]).rect(x + 1, 0, 1, h, paper[6]); p.rect(0, 57, w, 1, paper[3]).rect(0, 58, w, 1, paper[6]);
  // Somebody put a mug on it.
  for (const [r, c] of [[17, brown[5]], [16, brown[4]], [15, brown[5]]]) p.ring(140, 91, r, r * 0.96, (x, y) => (Math.atan2(y - 91, x - 140) > -2.3 && Math.atan2(y - 91, x - 140) < 2.5 ? c : null));
  p.oval(165, 107, 2, 1, brown[5]).oval(119, 77, 1, 1, brown[5]);
  // A double frame in ink.
  for (const [k, c] of [[4, navy], [6, grey[4]]]) p.rect(k, k, w - 2 * k, 1, c).rect(k, h - 1 - k, w - 2 * k, 1, c).rect(k, k, 1, h - 2 * k, c).rect(w - 1 - k, k, 1, h - 2 * k, c);

  // The bough, from the left edge to the middle.
  part(p, (l) => l.line(smooth([[7, 24], [34, 18], [62, 21], [92, 14], [122, 17], [150, 11]]), brown[4], [9, 7, 6, 5, 3, 2]).line(smooth([[92, 14], [104, 24], [118, 28]]), brown[4], [4, 3, 2]).rect(0, 14, 7, 20, null), navy);
  p.line(smooth([[8, 21], [34, 15], [62, 19], [92, 13], [122, 16]]), brown[6]).line(smooth([[8, 27], [34, 21], [62, 23], [92, 16]]), brown[2]);
  for (const x of [20, 46, 74, 100]) p.rect(x, 17, 1, 4, brown[2]).rect(x + 2, 18, 1, 3, brown[2]);
  leafOn(p, 58, 19, 34, -0.02 + 0.55); leafOn(p, 30, 17, 25, 2.35, leaf); leafOn(p, 120, 27, 26, 0.5); 
  // Two pairs of cherries on long stalks.
  for (const [a, b, c] of [[[46, 22], [42, 40], [29, 60]], [[46, 22], [51, 42], [61, 66]], [[98, 18], [97, 34], [92, 49]], [[98, 18], [103, 36], [110, 54]]]) part(p, (l) => l.curve([a, b, c], leaf[4], 2), navy);
  cherry(p, 28, 74, 17); cherry(p, 62, 81, 18); cherry(p, 91, 58, 10); cherry(p, 111, 63, 10);
  flower(p, 146, 13, 11); flower(p, 128, 14, 8);
  part(p, (l) => l.curve([[150, 14], [158, 24], [157, 31]], leaf[4], 2).oval(157, 35, 4, 5, blossom[5]).rect(154, 30, 7, 3, leaf[3]).line([[155, 34], [155, 38]], blossom[6]), navy);

  // The cut cherry: skin, flesh, the stone in its bed, and half a kernel.
  const [cx, cy] = [209, 60];
  part(p, (l) => l.line([[210, 40], [214, 26], [223, 15]], leaf[4], 3).rect(219, 13, 8, 3, leaf[3]), navy);
  part(p, (l) => l.blob([[cx, cy - 22], [cx + 14, cy - 27], [cx + 27, cy - 13], [cx + 26, cy + 10], [cx + 12, cy + 25], [cx - 12, cy + 25], [cx - 26, cy + 10], [cx - 27, cy - 13], [cx - 14, cy - 27]], red[3]), navy);
  part(p, (l) => l.blob([[cx, cy - 18], [cx + 13, cy - 23], [cx + 23, cy - 11], [cx + 22, cy + 9], [cx + 10, cy + 21], [cx - 10, cy + 21], [cx - 22, cy + 9], [cx - 23, cy - 11], [cx - 13, cy - 23]], (x, y) => { const d = hypot(x - cx, (y - cy) * 0.98); return d > 19 ? flesh[3] : d < 16 && d > 14.4 && (x * 3 + y * 5) % 7 < 4 ? flesh[6] : (x - cx + y - cy) < -12 ? flesh[5] : flesh[4]; }), null);
  for (let i = 0; i < 18; i++) { const a = i * PI / 9 + 0.1; p.line([[cx + 14 * cos(a), cy + 15 * sin(a)], [cx + 19 * cos(a), cy + 19 * sin(a)]], i % 2 ? flesh[2] : flesh[6]); }
  part(p, (l) => l.blob([[cx, cy - 15], [cx + 9, cy - 8], [cx + 10, cy + 4], [cx, cy + 14], [cx - 10, cy + 4], [cx - 9, cy - 8]], stone[3]).blob([[cx, cy - 11], [cx + 6, cy - 6], [cx + 7, cy + 3], [cx, cy + 10], [cx - 7, cy + 3], [cx - 6, cy - 6]], pale).curve([[cx - 1, cy - 8], [cx + 2, cy], [cx - 1, cy + 7]], stone[4]), brown[1]);

  // Its measurements, taken with some care.
  p.rect(181, 76, 1, 19, navy).rect(237, 76, 1, 19, navy); size(p, [182, 92], [236, 92]);
  p.rect(238, 33, 12, 1, navy).rect(224, 86, 26, 1, navy); size(p, [246, 34], [246, 85]);
  p.line([[191, 48], [181, 34], [176, 34]], navy).dot(191, 49, navy); note(p, 163, 47, 14, 3); p.rect(176, 34, 1, 11, navy);
  note(p, 200, 96, 20, 1, navy); note(p, 181, 13, 30, 4); note(p, 232, 16, 16, 3);
  // The two near ones were measured too.
  p.rect(10, 94, 1, 9, navy).rect(45, 94, 1, 7, navy); size(p, [11, 99], [44, 99]); note(p, 18, 103, 24, 1); note(p, 84, 80, 26, 5);

  // The rest of the sample: three stones and a stalk, on their own shadow.
  for (const [x, y, t] of [[182, 104, 0.3], [193, 105, -0.4], [171, 98, 0.9]]) { p.oval(x + 2, y + 2, 5, 3, brown[4], t); part(p, (l) => l.oval(x, y, 5, 3.4, stone[4], t).each((c, i, j) => (i + j < x + y - 3 ? stone[6] : i + j > x + y + 3 ? stone[2] : c)).line([[x - 3 * cos(t), y - 3 * sin(t)], [x + 3 * cos(t), y + 3 * sin(t)]], stone[2]), navy); }
  // Tape on two corners.
  for (const [a, b, c, d] of [[[-2, 12], [14, -4], [22, 3], [5, 20]], [[262, 98], [245, 118], [238, 110], [254, 92]]]) part(p, (l) => l.poly([a, b, c, d], blossom[4]).each((k, x, y) => ((x + y) % 9 === 0 ? blossom[5] : k)), blossom[2]);
  return p;
};
