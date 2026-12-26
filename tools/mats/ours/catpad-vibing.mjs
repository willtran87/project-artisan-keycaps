// Our own: a cat on a roof with its music on, and the whole row of cats that came for it.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A black cat in headphones stretched out on a roof at night, with a tape player and three swaying friends.';

const blue = shades('#00419c'), night = ['#0a1030', '#0b1a4c', '#0a2a70', '#00419c'], ink = '#121117', coal = '#2a2a3f', coal2 = '#4b5075', white = '#e6e5e8', ash = '#b2b2b4', dusk = '#8389a6', moon = '#ecd98a', moon2 = '#d9bf6c', pale = '#f8efc0', rose = '#6a5a7c';
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** A sitting cat from the front, `lean` dots to one side, eyes shut. */
function sitter(p, x, foot, k, lean, [body, side, mark], tail) {
  const at = (a, b) => [x + a * k + (lean * b) / 30, foot - b * k];
  p.line(smooth([at(tail * 8, 2), at(tail * 15, 3), at(tail * 17, 11), at(tail * 12, 17), at(tail * 14, 22)]), ink, [6, 5, 5, 4]).line(smooth([at(tail * 8, 2), at(tail * 15, 3), at(tail * 17, 11), at(tail * 12, 17), at(tail * 14, 22)]), side, [4, 3, 3, 2]);
  part(p, (l) => { l.blob([at(-9, 0), at(-10, 7), at(-7, 17), at(-5, 23), at(5, 23), at(7, 17), at(10, 7), at(9, 0)], body); on(l, (t) => t.blob([at(4, -2), at(5, 14), at(3, 24), at(14, 22), at(14, -2)], side)); }, ink);
  p.line([at(0, 0), at(0, 8)], ink).line([at(-4, 1), at(-4, 2)], ink).line([at(4, 1), at(4, 2)], ink);
  part(p, (l) => {
    l.poly([at(-10, 28), at(-10, 41), at(-3, 35)], body).poly([at(3, 35), at(10, 41), at(10, 28)], side).blob([at(-11, 28), at(-8, 35), at(0, 37), at(8, 35), at(11, 28), at(7, 21), at(0, 20), at(-7, 21)], body);
    on(l, (t) => t.blob([at(7, 38), at(9, 30), at(6, 18), at(14, 18), at(14, 38)], side)); if (mark) on(l, (t) => t.blob([at(-14, 24), at(-13, 44), at(-2, 42), at(-3, 31), at(-8, 26)], mark));
  }, ink);
  for (const s of [-1, 1]) p.curve([at(s * 7, 28), at(s * 5, 26.4), at(s * 2.6, 28)], ink);
  p.rect(at(0, 25)[0] - 1, at(0, 25)[1], 2, 1, ink).line([at(-2, 23), at(0, 22), at(2, 23)], ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(night, (x, y) => y / 84, { soft: 0.6 }));
  stars(p, 60, [white, pale, dusk], 5, (x, y) => y < 60 && Math.hypot(x - 168, y - 40) > 40);
  // The moon, low and large.
  p.oval(168, 42, 38, 38, (x, y) => ((x + y) % 2 ? night[3] : null)).oval(168, 42, 35, 35, night[3]).oval(168, 42, 31, 31, moon);
  for (const [x, y, a, b] of [[156, 30, 7, 5], [180, 50, 8, 6], [160, 56, 5, 3], [184, 27, 4, 3]]) p.oval(x, y, a, b, moon2).oval(x + 1, y + 1, a - 1, b - 1, mix(moon, moon2, 0.5));
  p.each((c, x, y) => (c === moon && Math.hypot(x - 162, y - 36) > 34 ? moon2 : c));
  // The town far below.
  for (let i = 0; i < 24; i++) { const x = i * 12 - 4, top = 66 + Math.floor(hash(i, 1, 1, 3) * 16); p.rect(x, top, 12, 50, i % 2 ? night[1] : '#0a164a'); if (i % 4 === 1) p.rect(x + 3, top - 7, 1, 7, night[1]); for (let j = 0; j < 4; j++) if (hash(i, j, 4, 3) > 0.5) p.rect(x + 2 + (j % 2) * 5, top + 4 + (j >> 1) * 6, 2, 3, moon); }

  // The roof: a ridge, and rows of round tiles below it.
  const ridge = (x) => 90 + Math.round(0.00016 * (x - 133) ** 2);
  for (let x = 0; x < w; x++) for (let y = ridge(x); y < h; y++) { const d = y - ridge(x), row = Math.floor((d - 6) / 7), u = (x + (row & 1) * 5 + 500) % 10, v = (d - 6 + 70) % 7; p.dot(x, y, d < 1 ? ink : d < 6 ? (d < 2 ? blue[6] : x % 22 === 0 ? ink : blue[5]) : d === 6 ? ink : v > 5.4 - Math.abs(u - 4.5) * 0.7 + 1 || u === 9 ? night[0] : v === 0 || u === 1 ? blue[4] : blue[3]); }

  // A chimney on the left with its smoke, and an aerial on the right.
  p.curve([[30, 34], [36, 24], [28, 14], [38, 4], [34, -4]], mix(night[1], dusk, 0.35), [3, 6, 8, 10, 12]);
  part(p, (l) => { l.rect(18, 40, 22, 58, blue[3]).rect(18, 40, 6, 58, blue[5]).rect(34, 40, 6, 58, night[1]); for (let y = 46; y < 96; y += 6) l.rect(18, y, 22, 1, night[1]).rect(y % 12 ? 25 : 31, y, 1, 6, night[1]); l.rect(15, 36, 28, 6, ash).rect(15, 36, 28, 1, white).rect(36, 37, 7, 5, dusk); }, ink);
  p.rect(250, 30, 2, 64, ink).line([[236, 36], [264, 30]], ink).line([[239, 44], [264, 39]], ink); for (const x of [238, 244, 256, 262]) p.line([[x, 30], [x, 42]], ink);

  // Three who came for the music.
  sitter(p, 176, 92, 1, -5, [white, ash, null], -1);
  sitter(p, 204, 92, 0.9, 5, [ash, dusk, white], 1);
  sitter(p, 231, 93, 0.72, -4, [moon, moon2, white], 1);

  // The tape player, handle up.
  part(p, (l) => { l.rect(120, 70, 36, 21, ash).rect(120, 70, 36, 2, white).rect(120, 88, 36, 3, dusk).rect(152, 72, 4, 19, dusk); l.line([[124, 70], [124, 64], [152, 64], [152, 70]], ash, 2); for (const x of [128, 147]) l.oval(x, 82, 5, 5, ink).oval(x, 82, 3, 3, coal2).rect(x, 82, 1, 1, white); l.rect(134, 77, 8, 6, ink).rect(135, 79, 2, 2, moon).rect(139, 79, 2, 2, moon).rect(126, 73, 24, 2, ink).rect(127, 73, 9, 1, moon).rect(134, 86, 8, 1, ink); }, ink);
  // What comes out of it.
  const note = (x, y, two) => part(p, (l) => { l.oval(x, y, 2, 1.4, moon).rect(x + 2, y - 9, 1, 9, moon); if (two) l.oval(x + 8, y - 2, 2, 1.4, moon).rect(x + 10, y - 11, 1, 9, moon).poly([[x + 2, y - 9], [x + 11, y - 11], [x + 11, y - 8], [x + 2, y - 6]], moon); else l.line([[x + 3, y - 9], [x + 6, y - 6]], moon); }, ink);
  note(119, 52, true); note(108, 34, false); note(88, 22, true); note(66, 30, false);

  // The black cat on its back against the chimney, one leg over the other.
  part(p, (l) => l.line(smooth([[56, 90], [48, 96], [42, 104], [50, 109], [58, 104]]), coal, [7, 6, 5, 4]).rim(() => coal2), ink);
  part(p, (l) => {
    l.blob([[42, 90], [40, 78], [50, 68], [68, 68], [84, 73], [95, 80], [98, 91], [70, 93]], coal);
    l.rim(() => coal2);
    on(l, (t) => t.blob([[50, 66], [66, 66], [74, 70], [70, 78], [58, 80], [48, 76]], white));
  }, ink);
  // Its legs: the near one crossed over the knee of the far one.
  part(p, (l) => l.line(smooth([[88, 86], [98, 70], [104, 68], [110, 88]]), coal, [11, 8, 6, 6]).rim(() => coal2).oval(112, 89, 4, 2.4, white), ink);
  part(p, (l) => l.line(smooth([[84, 86], [92, 72], [104, 64], [115, 66]]), coal, [13, 10, 7, 6]).rim(() => coal2).oval(117, 63, 3, 5, white, 0.3), ink);
  p.dots([[118, 60], [119, 63]], ink);
  // A paw on the belly.
  part(p, (l) => l.line(smooth([[54, 82], [64, 88], [76, 80]]), coal, [9, 7, 6]).rim(() => coal2).oval(78, 78, 3.6, 2.8, white), ink);
  part(p, (l) => {
    l.blob([[34, 64], [38, 53], [46, 48], [58, 48], [67, 53], [71, 64], [66, 73], [57, 77], [47, 77], [38, 73]], coal);
    on(l, (t) => t.blob([[46, 74], [45, 69], [50, 66], [53, 64], [56, 66], [61, 69], [60, 74], [53, 79]], white));
    
  }, ink);
  p.curve([[42, 60], [45, 62], [48, 60]], moon).curve([[58, 60], [61, 62], [64, 60]], moon);
  p.rect(52, 67, 3, 2, ink).line([[53, 68], [53, 70]], ink).curve([[49, 71], [51, 73], [53, 71], [55, 73], [57, 71]], ink);
  // Headphones, the band behind the ears.
  part(p, (l) => l.line(smooth([[36, 56], [41, 45], [47, 42], [58, 42], [64, 45], [69, 56]]), white, 3), ink);
  part(p, (l) => l.poly([[38, 52], [34, 35], [47, 47]], coal).poly([[58, 47], [71, 35], [67, 52]], coal), ink);
  p.poly([[39, 51], [37, 41], [44, 48]], rose).poly([[61, 48], [68, 41], [66, 51]], rose).poly([[39, 53], [48, 49], [57, 49], [66, 53], [60, 56], [44, 56]], coal);
  for (const [x, c] of [[34, white], [71, ash]]) part(p, (l) => l.oval(x, 63, 4, 7, blue[5]).rect(x - 1, 57, 3, 13, c), ink);
  return p;
};
