// Our own: cloth dolls hung up for fine weather, and one that somebody hung up wrong.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Four cloth dolls hung out for fine weather over a sea of cloud, and one upside down in its own rain.';

const white = '#fbfcfb', off = '#f0f1f1', pale = '#d3d5d6', grey = '#b4b8bb', dark = '#8b8b8b', deep = '#6a6e73', ink = '#454b52', blue = ['#4f93b3', '#7fbcd6', '#abd9eb', '#c6e5f0', '#dceff5'], cane = shades('#b9a88a');

/** A heap of cloud out of round puffs [x, y, r], flat at `foot`. `tone` is [light, half shade, shade]. */
function heap(p, puffs, foot, tone, edge) {
  part(p, (l) => {
    for (const [x, y, r] of puffs) l.oval(x, y, r, r, tone[2]);
    const all = l.layer().put(l), lay = (dx, dy, k, c) => { for (const [x, y, r] of puffs) l.oval(x - dx * r, y - dy * r, r * k, r * k, (u, v) => (all.has(u, v) ? c : null)); };
    lay(0.1, 0.16, 0.86, tone[1]); lay(0.2, 0.3, 0.68, tone[0]);
    for (let y = foot; y < l.h; y++) for (let x = 0; x < l.w; x++) l.px[y * l.w + x] = null;
  }, edge);
}

const SHAPE = [[-27, -7, 8], [-14, -15, 11], [2, -20, 14], [17, -11, 10], [27, -6, 7], [-6, -6, 9], [9, -5, 9]];
/** One cloud of the sea: `s` is its size, a minus size for one the other way round. */
const billow = (p, x, foot, s, tone, edge) => heap(p, SHAPE.map(([a, b, r]) => [x + a * s, foot + b * Math.abs(s), r * Math.abs(s)]), Math.round(foot), tone, edge);

/** A doll on a string: a ball in a cloth, tied at the neck. `mood` is 1 for a smile and -1 for hanging on its head. */
function doll(p, x, top, y, r, mood, tie, lean = 0) {
  const d = mood, yy = (v) => y + d * v, body = p.layer();
  p.line([[x - lean, top], [x, d > 0 ? y - r : y - r * 3.1]], ink);
  body.blob([[x - r * 0.45, yy(r * 0.7)], [x - r * 0.8, yy(r * 1.7)], [x - r * 1.35, yy(r * 3)], [x - r * 0.7, yy(r * 2.8)], [x - r * 0.2, yy(r * 3.15)], [x + r * 0.4, yy(r * 2.8)], [x + r * 1.35, yy(r * 3.05)], [x + r * 0.85, yy(r * 1.7)], [x + r * 0.45, yy(r * 0.7)]], (u) => (u > x + r * 0.45 ? pale : u > x - r * 0.1 && u < x + r * 0.12 ? pale : white));
  p.put(body.outline(ink));
  part(p, (l) => l.oval(x, y, r, r, pale).oval(x - r * 0.14, y - r * 0.16, r * 0.84, r * 0.84, white), ink);
  part(p, (l) => l.rect(Math.round(x - r * 0.55), Math.round(yy(r * 1.12)) - 1, Math.round(r * 1.1) + 1, 3, tie[0]).line([[x + r * 0.5, yy(r * 1.2)], [x + r * 1.1, yy(r * 1.75)]], tie[1], 2).line([[x + r * 0.5, yy(r * 1.1)], [x + r * 1.25, yy(r * 1.1)]], tie[1], 2), ink);
  const e = Math.round(r * 0.42), ey = Math.round(yy(r * 0.05));
  p.rect(x - e - 1, ey, 2, 2, ink).rect(x + e - 1, ey, 2, 2, ink);
  p.line([[x - 2, yy(r * 0.42)], [x - 1, yy(r * 0.42) + 1], [x + 1, yy(r * 0.42) + 1], [x + 2, yy(r * 0.42)]], ink);
  p.rect(x - e - 3, Math.round(yy(r * 0.38)), 2, 1, '#e6b7b4').rect(x + e + 1, Math.round(yy(r * 0.38)), 2, 1, '#e6b7b4');
}

export default (w, h) => {
  const p = new Pic(w, h, bands([blue[2], blue[2], blue[3], blue[4], off], (x, y) => y / 88, { soft: 0.6 }));
  // Long thin clouds far away, and peaks that come out of the sea of cloud.
  for (const [x, y, n] of [[30, 30, 50], [52, 34, 34], [120, 22, 44], [146, 26, 30], [84, 52, 40], [170, 48, 34]]) p.rect(x, y, n, 2, off).rect(x + 5, y - 1, n - 14, 1, off).rect(x + 6, y + 2, n - 8, 1, blue[4]);
  for (const [x, y, n, c, s] of [[118, 50, 34, blue[1], blue[0]], [84, 62, 26, blue[1], blue[0]], [152, 60, 24, blue[1], blue[0]]]) { p.poly([[x, y], [x + n * 0.3, y + 10], [x + n, y + 40], [x - n, y + 40], [x - n * 0.4, y + 13]], c).poly([[x, y], [x + n * 0.3, y + 10], [x + n, y + 40], [x + 3, y + 40], [x + 5, y + 18], [x - 1, y + 9]], s); p.poly([[x, y], [x + n * 0.3, y + 10], [x + 3, y + 8], [x, y + 13], [x - 4, y + 8], [x - n * 0.4, y + 13]], white); }
  p.rect(0, 82, w, 33, off);
  for (const [x, foot, s] of [[98, 86, -0.55], [150, 86, 0.6], [252, 84, 0.8], [44, 86, 1.05], [196, 86, -1]]) billow(p, x, foot, s, [white, off, pale], grey);
  p.rect(0, 86, w, 29, off);
  for (const [x, foot, s] of [[120, 101, 0.7], [6, 102, 0.95], [76, 102, -0.8], [166, 102, 0.85], [224, 102, -0.9], [264, 102, 0.6]]) billow(p, x, foot, s, [white, off, pale], dark);
  p.rect(0, 102, w, 13, pale);
  for (const [x, foot, s] of [[124, 121, 0.6], [100, 118, 0.7], [148, 118, -0.65], [246, 118, 0.85], [42, 118, -0.8], [196, 118, 0.75], [-4, 118, 0.6]]) billow(p, x, foot, s, [off, pale, grey], deep);

  // The small dark cloud, and its rain.
  for (let i = 0; i < 15; i++) { const x = 204 + i * 3 + (i % 2), y = 58 + ((i * 7) % 11); for (let j = 0; j < 4; j++) p.line([[x - j * 3, y + j * 12], [x - j * 3 - 1.4, y + j * 12 + 5]], blue[0]); }
  heap(p, [[204, 52, 7], [216, 45, 10], [230, 42, 12], [244, 48, 9], [252, 53, 6], [224, 53, 8], [238, 54, 7]], 58, [grey, dark, deep], ink);

  // The cane they hang from.
  part(p, (l) => { l.rect(-2, 4, w + 4, 5, (x, y) => cane[y < 6 ? 6 : y > 7 ? 3 : 5]); for (const x of [18, 71, 118, 176, 243]) l.rect(x, 3, 2, 7, cane[3]).rect(x, 4, 1, 4, cane[6]); }, ink);
  for (const x of [24, 62, 98, 160, 228]) part(p, (l) => l.rect(x - 1, 3, 3, 7, white), ink);
  doll(p, 24, 9, 42, 11, 1, [blue[0], blue[1]], 1);
  doll(p, 62, 9, 30, 9, 1, [dark, grey], -1);
  doll(p, 98, 9, 45, 10, 1, [blue[1], blue[2]]);
  doll(p, 160, 9, 34, 9, 1, [dark, grey], 1);
  doll(p, 228, 9, 74, 11, -1, [blue[0], blue[1]], 1);
  return p;
};
