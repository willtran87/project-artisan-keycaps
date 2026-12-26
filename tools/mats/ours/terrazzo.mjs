// Our own: the terrazzo is the floor of a cafe, and a dog has the best place on it.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dachshund asleep on the speckled floor of a corner cafe, with a dropped keycap by its nose.';

const base = '#efedf0', lilac = shades('#8d7291'), orange = shades('#e09a50'), teal = shades('#5d8fa3'), pink = shades('#d98a8a'), rust = shades('#b4583a'), ink = '#33263d', white = '#fbfafc', grey = '#d5d0da', fur = ['#7c3f36', '#a4553c', '#c26a44', '#d98a58'];

export default (w, h) => {
  const p = new Pic(w, h, '#e6dbe6'), F = 47;
  // The wall, with a panel along its foot.
  p.rect(0, 36, w, 11, teal[4]).rect(0, 36, w, 1, teal[6]).rect(0, 46, w, 1, teal[1]);
  for (let x = 4; x < w; x += 13) p.rect(x, 39, 9, 5, teal[3]).rect(x, 44, 9, 1, teal[5]);

  // The window, and the street in the morning behind it.
  part(p, (l) => {
    l.rect(10, 5, 112, 33, '#f6dcd2').rect(10, 5, 112, 9, '#f3e3e2');
    for (const [x, y, n, c] of [[10, 17, 20, '#dcb6c0'], [30, 21, 16, '#cfc0d6'], [46, 12, 24, '#e3c3bd'], [70, 19, 18, '#cfc0d6'], [88, 14, 22, '#dcb6c0'], [110, 20, 12, '#e3c3bd']]) { l.rect(x, y, n, 38 - y, c); for (let j = y + 4; j < 33; j += 6) for (let i = x + 3; i < x + n - 3; i += 5) l.rect(i, j, 2, 3, '#f3e3e2'); }
    l.rect(10, 34, 112, 4, '#b9a5c0');
  }, ink);
  for (const x of [46, 84]) p.rect(x, 5, 2, 33, ink);
  p.rect(8, 38, 116, 2, white).rect(8, 40, 116, 1, ink);
  for (let x = 8; x < 124; x += 8) part(p, (l) => l.rect(x, 3, 8, 8, (x / 8) % 2 ? white : orange[4]).rect(x + 1, 11, 6, 2, (x / 8) % 2 ? grey : orange[3]), ink);

  // Shelves with cups and jars, a clock, and two lamps.
  for (const y of [14, 25]) { p.rect(176, y, 78, 2, orange[2]).rect(176, y, 78, 1, orange[4]); for (let x = 179, i = 0; x < 250; x += 8, i++) { if (x > 194 && x < 218) continue; const c = [pink, teal, orange, lilac][(i + y) % 4]; i % 3 === 1 ? p.rect(x, y - 7, 5, 7, c[4]).rect(x + 3, y - 7, 2, 7, c[3]).rect(x, y - 9, 5, 2, ink) : p.rect(x, y - 4, 5, 4, white).rect(x + 3, y - 4, 2, 4, grey).dot(x + 5, y - 3, grey).rect(x, y - 2, 5, 1, c[4]); } }
  part(p, (l) => l.oval(148, 14, 8, 8, white).line([[148, 14], [148, 9]], ink).line([[148, 14], [152, 16]], ink), ink);
  p.dots([[148, 7], [148, 21], [141, 14], [155, 14]], lilac[4]);

  // The floor. Chips far off are small, and those at your feet are as big as a biscuit.
  p.rect(0, F, w, h, base);
  const chips = [lilac, pink, orange, rust, teal, shades('#6f86bd'), lilac];
  for (let y = F + 2, r = 0; y < h + 6; r++) {
    const s = 1.1 + (y - F) * 0.085, wide = s * 3.1;
    for (let x = -wide, i = 0; x < w + wide; x += wide, i++) {
      const cx = x + hash(i, r, 1, 1) * wide * 0.7, cy = y + (hash(i, r, 2, 1) - 0.5) * s, big = s * (0.65 + hash(i, r, 3, 1) * 0.65), c = chips[Math.floor(hash(i, r, 4, 1) * 7)], n = 4 + Math.floor(hash(i, r, 5, 1) * 3), turn = hash(i, r, 6, 1) * 6;
      const pts = Array.from({ length: n }, (_, k) => { const a = turn + (k / n) * 6.283, d = big * (0.75 + 0.5 * hash(i, r, 7 + k, 1)); return [cx + d * 1.15 * Math.cos(a), cy + d * 0.55 * Math.sin(a)]; });
      if (s < 1.9) p.rect(cx, cy, 1 + (i % 3 > 0), 1, c[5]); else { p.poly(pts, c[4]); if (s > 4) p.line([pts[0], pts[1]], c[5]); }
    }
    y += s * 1.35;
  }
  const shadow = (x, y, a, b) => p.oval(x, y, a, b, (u, v) => { const c = p.get(u, v), t = v > F && chips.find((k) => k[4] === c || k[5] === c); return v > F ? (t ? t[3] : c === base ? '#c3bccd' : null) : null; });

  // The counter, a coffee machine on it, a glass bell with cakes, and somebody drying a cup.
  part(p, (l) => l.rect(203, 15, 9, 8, '#e8b79c').rect(202, 12, 11, 4, rust[2]).rect(201, 14, 2, 6, rust[2]).rect(211, 14, 2, 4, rust[2]).rect(199, 23, 17, 16, white).rect(203, 27, 9, 12, teal[3]).rect(203, 23, 2, 5, teal[3]).rect(210, 23, 2, 5, teal[3]).line([[200, 27], [204, 34], [210, 33]], '#e8b79c', 3).rect(208, 29, 5, 5, pink[4]), ink);
  p.dots([[205, 18], [209, 18]], ink).rect(206, 21, 3, 1, rust[3]);
  shadow(208, 63, 58, 3);
  part(p, (l) => { l.rect(158, 40, 102, 22, lilac[4]).rect(158, 58, 102, 4, lilac[2]); for (let x = 163; x < 256; x += 16) l.rect(x, 43, 12, 12, lilac[5]).rect(x + 1, 44, 11, 11, lilac[3]); l.rect(155, 36, 105, 4, orange[4]).rect(155, 36, 105, 1, orange[6]).rect(155, 39, 105, 1, orange[2]); }, ink);
  part(p, (l) => l.rect(224, 18, 28, 18, teal[4]).rect(224, 18, 28, 3, teal[6]).rect(224, 21, 3, 15, teal[5]).rect(249, 21, 3, 15, teal[2]).rect(229, 27, 18, 7, ink).rect(231, 25, 3, 3, grey).rect(241, 25, 3, 3, grey).rect(231, 31, 4, 3, white).rect(241, 31, 4, 3, white).rect(231, 23, 3, 1, white).rect(237, 23, 2, 1, orange[4]).rect(242, 23, 5, 1, ink), ink);
  part(p, (l) => l.blob([[163, 34], [164, 25], [171, 21], [178, 25], [179, 34]], '#dbe7ee').rect(161, 34, 21, 2, white).rect(170, 19, 3, 2, white).rect(165, 30, 6, 4, pink[4]).rect(165, 30, 6, 1, white).rect(173, 31, 5, 3, rust[4]).rect(173, 31, 5, 1, orange[5]), ink);
  p.line([[167, 25], [166, 29]], white);

  // Chairs of bent wood and round tables. `k` is their size.
  const chair = (x, y, k, tone, side = 1) => { shadow(x + 2, y, 13 * k, 3 * k); part(p, (l) => {
    const W = Math.max(1.6, 2.2 * k), at = (a, b) => [x + side * a * k, y - b * k];
    l.line([at(-7, 21), at(-9, 3)], tone[2], W).line([at(6, 21), at(8, 3)], tone[2], W);
    l.curve([at(-8, 20), at(-11, 36), at(-7, 45), at(1, 45), at(5, 36), at(6, 21)], tone[4], W).curve([at(-4, 21), at(-6, 34), at(-3, 40), at(0, 38), at(1, 21)], tone[3], W * 0.8);
    l.line([at(-10, 20), at(-12, 0)], tone[4], W).line([at(8, 20), at(11, 0)], tone[3], W).line([at(-11, 9), at(10, 9)], tone[3], W * 0.7);
    l.oval(x, y - 20.5 * k, 11 * k, 3.4 * k, tone[3]).oval(x, y - 21.5 * k, 10 * k, 2.6 * k, tone[5]);
  }, ink); };
  const table = (x, y, k) => { shadow(x + 3, y, 19 * k, 4 * k); part(p, (l) => {
    l.rect(x - k, y - 38 * k, 3 * k, 36 * k, '#6b5570').rect(x - k, y - 38 * k, k, 36 * k, lilac[5]);
    l.curve([[x, y - 8 * k], [x - 7 * k, y - 4 * k], [x - 13 * k, y]], '#6b5570', 2.6 * k).curve([[x, y - 8 * k], [x + 7 * k, y - 4 * k], [x + 13 * k, y]], '#6b5570', 2.6 * k);
    l.oval(x, y - 38 * k, 23 * k, 4 * k, grey).oval(x, y - 39.5 * k, 23 * k, 4 * k, white);
  }, ink); };
  chair(82, 72, 0.7, pink); table(106, 74, 0.7); chair(131, 73, 0.7, pink, -1);
  part(p, (l) => l.rect(97, 41, 6, 5, pink[4]).rect(101, 41, 2, 5, pink[2]).rect(109, 42, 5, 4, teal[4]), ink);
  chair(176, 107, 1.15, orange); chair(244, 105, 1.15, orange, -1); table(210, 109, 1.15);
  part(p, (l) => l.rect(193, 56, 9, 6, white).rect(199, 56, 3, 6, grey).ring(203, 58, 2, 2, white).rect(191, 62, 14, 1, white).rect(194, 56, 7, 1, rust[2]), ink);
  part(p, (l) => l.oval(220, 62, 9, 1, white).blob([[213, 61], [215, 57], [220, 55], [225, 57], [227, 61]], orange[4]).line([[217, 57], [218, 61]], orange[2]).line([[222, 56], [222, 61]], orange[2]), ink);
  p.dots([[196, 53], [197, 52], [197, 51], [196, 50], [195, 49], [196, 48]], white);

  // The dog. It is not in the way, you are.
  shadow(52, 106, 44, 5);
  const dog = part(p, (l) => {
    l.curve([[86, 98], [96, 100], [102, 94], [104, 88]], fur[1], [6, 3, 2]);
    l.blob([[28, 98], [32, 86], [44, 82], [66, 82], [82, 81], [92, 91], [90, 105], [60, 107], [32, 107]], fur[2]);
  }, ink);
  dog.each((c, x, y) => (c !== fur[2] ? c : y > 101 + 2 * Math.sin(x / 11) ? fur[1] : y < 86 + 1.5 * Math.sin(x / 9) && x < 88 ? fur[3] : c)); p.put(dog);
  p.oval(82, 97, 9, 9, (x, y) => (y < 92 && x < 86 ? fur[3] : x > 87 || y > 102 ? fur[1] : fur[2]));
  p.curve([[72, 103], [72, 95], [77, 89], [84, 88]], ink);
  for (const [x, a] of [[70, 9], [27, 9]]) part(p, (l) => l.oval(x, 106, a, 2, orange[4]).rect(x - a, 108, a * 2, 1, orange[3]), ink);
  const head = part(p, (l) => l.blob([[9, 101], [13, 95], [22, 92], [28, 84], [38, 83], [44, 90], [42, 101], [32, 106], [14, 107]], fur[2]).poly([[8, 101], [20, 100], [24, 106], [10, 107]], orange[4]).rect(8, 98, 4, 4, ink), ink);
  head.each((c, x, y) => (c === fur[2] && y < 87 + (30 - x) * 0.5 ? fur[3] : c)); p.put(head);
  part(p, (l) => l.blob([[33, 86], [40, 84], [48, 90], [50, 101], [45, 107], [37, 103], [34, 94]], (x, y) => (x > 45 || y > 101 ? '#5e2f33' : fur[0])), ink).curve([[36, 88], [36, 94], [39, 101]], fur[1]);
  p.curve([[21, 97], [24, 98], [28, 96]], ink).rect(13, 104, 9, 1, fur[1]);
  // Its keycap now.
  shadow(126, 109, 12, 3);
  part(p, (l) => l.poly([[118, 94], [132, 94], [136, 109], [114, 109]], teal[2]).poly([[118, 103], [132, 103], [136, 109], [114, 109]], teal[3]).rect(118, 94, 15, 9, teal[5]).rect(119, 95, 13, 7, teal[4]).rect(121, 97, 3, 1, white).rect(121, 99, 5, 1, white), ink);
  return p;
};
