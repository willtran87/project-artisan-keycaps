// Our own: a ladybird on a black laptop, who has found the red dot and has the wrong idea about it.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A ladybird crosses the keys of a black laptop to say hello to the small red knob between them.';

const black = '#0b0b0b', coal = '#141416', soot = '#1f1f1f', slate = '#2a2a2d', ash = '#38383c', smoke = '#505057', fog = '#77777f', pale = '#b9b6b4', white = '#f0ece8', red = shades('#bd212b'), crumb = shades('#c99a5f');

export default (w, h) => {
  const p = new Pic(w, h, black);
  // The screen along the top: a page of plain bars, late at night.
  p.rect(0, 0, w, 27, bands([slate, slate, soot], (x, y) => Math.hypot((x - 120) / 150, (y - 4) / 40), { soft: 0.5 }));
  p.rect(0, 0, 46, 27, coal).rect(46, 0, 1, 27, ash);
  for (const [y, n] of [[2, 22], [7, 28], [12, 17], [17, 25]]) p.rect(8, y, n, 2, y === 7 ? red[4] : ash).rect(3, y, 2, 2, y === 7 ? red[5] : ash);
  for (const [y, list] of [[1, [22, 30, 14, 26]], [6, [34, 12, 28]], [11, [18, 26, 20, 16, 22]], [16, [26, 10]]]) { let x = 56; for (const n of list) { p.rect(x, y, n, 2, smoke); x += n + 4; } }
  p.rect(204, 3, 44, 16, coal).rect(204, 3, 44, 1, ash).poly([[206, 18], [218, 8], [226, 14], [234, 6], [246, 18]], ash).rect(209, 6, 3, 3, smoke);
  p.rect(97, 15, 1, 4, white).rect(0, 22, w, 5, coal).rect(0, 22, w, 1, ash);
  for (const [x, n] of [[4, 5], [12, 5], [20, 5], [226, 9], [239, 6], [249, 8]]) p.rect(x, 24, n, 2, smoke);
  // Its edge, the hinges, and the far side of the case.
  p.rect(0, 27, w, 7, coal).rect(0, 27, w, 1, black).rect(0, 33, w, 1, black).rect(0, 34, w, 6, soot).rect(0, 34, w, 1, ash);
  for (const x of [30, 194]) part(p, (l) => l.rect(x, 29, 36, 8, slate).rect(x, 29, 36, 1, fog).rect(x, 31, 36, 1, ash).rect(x, 35, 36, 2, coal).rect(x + 10, 29, 1, 8, coal).rect(x + 25, 29, 1, 8, coal), black);
  for (let x = 92; x < 170; x += 3) p.rect(x, 36, 1, 3, black);
  p.rect(178, 37, 3, 1, red[5]).rect(184, 37, 3, 1, smoke);

  // The keys, row by row, each row nearer and larger. A key is a front, a top, and a lit rim.
  const X = 130, rows = [[42, 50, 3, 29, 0.65, 0.93], [56, 68, 5, 38, 0.2, 0.92], [76, 94, 7, 50, 0.19, 0.92], [104, 128, 8, 66, 0.55, 0.9]];
  for (const [top, foot, front, pitch, shift, narrow] of rows) for (let i = -6; i < 6; i++) {
    const a = X + (i + shift) * pitch, b = a + pitch * 0.9, at = (x, k) => X + (x - X) * k, k0 = narrow, near = top > 70;
    if (b < -20 || a > w + 20) continue;
    part(p, (l) => {
      const A = at(a, k0) + 1, B = at(b, k0) - 1;
      l.poly([[a, foot], [b, foot], [b + 0.5, foot + front], [a - 0.5, foot + front]], coal);
      l.poly([[A + 2, top], [B - 2, top], [B, top + 1], [b, foot], [a, foot], [A, top + 1]], slate);
      l.line([[A + 2, top], [B - 2, top]], top < 45 ? fog : smoke).line([[A, top + 1], [a, foot]], ash).line([[a, foot], [b, foot]], ash);
      // The dip in the middle of the top.
      const m = foot - top; l.poly([[A + 5, top + 2], [B - 5, top + 2], [b - 7, foot - 2 - m * 0.12], [a + 7, foot - 2 - m * 0.12]], soot).line([[a + 7, Math.round(foot - 2 - m * 0.12)], [b - 7, Math.round(foot - 2 - m * 0.12)]], near ? smoke : ash);
    }, black);
  }

  // The red knob where three keys meet. It lends the edges round it some of its colour.
  const kx = 62, ky = 60;
  p.each((c, x, y) => { const d = Math.hypot((x - kx) / 1.5, y - ky - 6); return y > 40 && d < 27 ? (c === smoke || c === fog ? (d < 20 ? red[3] : red[2]) : c === ash ? red[1] : c) : c; });
  p.oval(kx, 72, 19, 7, black);
  part(p, (l) => l.poly([[kx - 7, 64], [kx + 7, 64], [kx + 10, 74], [kx - 10, 74]], red[1]).rect(kx - 10, 73, 21, 2, red[0]), black);
  part(p, (l) => { l.oval(kx, ky, 15, 10, red[4]); l.each((c, x, y) => { const d = Math.hypot((x - kx + 4) / 15, (y - ky + 4) / 10); return d > 1.12 ? red[1] : d > 0.82 ? red[3] : c; }); }, black);
  for (let j = -3; j <= 2; j++) for (let i = -4; i <= 4; i++) { const x = kx + i * 3 + (j & 1), y = ky + j * 3; if (Math.hypot((x - kx) / 12, (y - ky) / 8) < 1) p.dot(x, y, x < kx + 4 && y < ky + 3 ? red[6] : red[1]); }

  // The ladybird, on her best behaviour.
  p.oval(212, 90, 24, 3, black);
  part(p, (l) => l.line([[199, 78], [193, 84], [194, 91]], smoke, 2).line([[211, 80], [207, 86], [209, 92]], smoke, 2).line([[224, 79], [230, 84], [229, 91]], smoke, 2), black);
  const her = p.layer();
  part(her, (l) => l.line([[187, 66], [182, 59], [177, 58]], fog).line([[191, 64], [189, 56], [185, 53]], fog).rect(176, 57, 2, 2, pale).rect(184, 52, 2, 2, pale), black);
  part(her, (l) => l.blob([[180, 76], [182, 68], [190, 64], [198, 66], [198, 84], [186, 84]], ash).oval(194, 66, 3, 3, pale).oval(187, 73, 3.4, 4, white).rect(184, 73, 3, 4, black).rect(184, 73, 1, 1, white).line([[182, 81], [186, 82]], pale), black);
  part(her, (l) => { l.blob([[193, 82], [194, 68], [202, 57], [214, 53], [226, 58], [234, 70], [236, 83], [214, 86]], red[4]); l.each((c, x, y) => { const d = Math.hypot((x - 208) / 26, (y - 64) / 21); return y > 81 ? red[1] : d > 0.98 ? red[2] : d > 0.78 ? red[3] : d < 0.26 ? red[5] : c; }); }, black);
  her.curve([[199, 60], [210, 64], [222, 72], [235, 84]], black, 2);
  for (const [x, y, r] of [[202, 73, 4], [214, 78, 4.4], [217, 58, 3.4], [229, 68, 3.4], [208, 59, 1.6]]) her.oval(x, y, r, r * 0.9, black);
  her.line([[203, 63], [206, 60]], red[6]).line([[200, 67], [201, 65]], red[6]);
  p.put(her, 0, -3);

  // Lunch, or what the keys have kept of it.
  for (const [x, y, r] of [[118, 81, 4], [128, 85, 2.4], [112, 87, 1.6], [150, 106, 3.4], [160, 111, 2], [20, 107, 3], [12, 112, 1.6]]) { p.oval(x + 1, y + r, r + 1, 1, black); part(p, (l) => l.oval(x, y, r, r * 0.75, crumb[4]).each((c, i, j) => (i > x + r * 0.3 || j > y + r * 0.3 ? crumb[2] : c)).dot(x - 1, y - 1, crumb[6]), black); }
  return p;
};
