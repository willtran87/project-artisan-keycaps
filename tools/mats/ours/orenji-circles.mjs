// Our own: a desk from above, where the new gadgets that dress as old ones are made of oranges.
import { Pic, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A record player with a slice of orange on it, headphones made of two halves, and peel for a cable.';

const ink = '#5a4438', orange = shades('#f27d28'), soft = '#eb975c', peach = '#dcb497', cream = '#fbeedd', pith = '#f6dcc0', grey = shades('#c8c9c6'), light = '#e4e4e2', ground = '#d8d8d8', shadow = '#bcbdba', leaf = shades('#7f9a5c'), white = '#f6f6f3', charcoal = '#77706b';
const { PI, cos, sin, hypot, atan2, floor, round, abs } = Math;

/** A cut orange from above: rind, pith, and `n` segments with pulp in them. `grooves` makes a record of it. */
function slice(l, cx, cy, R, n, turn = 0, grooves = false) {
  const rind = R > 24 ? 2 : 1.4, white_ = R > 24 ? 5 : 2;
  for (let y = floor(cy - R); y <= cy + R; y++) for (let x = floor(cx - R); x <= cx + R; x++) {
    const r = hypot(x - cx, y - cy); if (r > R + 0.3) continue;
    const a = ((atan2(y - cy, x - cx) + turn + 4 * PI) / (2 * PI)) * n, f = a - floor(a), side = Math.min(f, 1 - f) * (2 * PI * r) / n, k = floor(a) % n, seg = R - rind - white_;
    const round_ = side < 3 && r > seg - (3 - side) * (R > 24 ? 1.2 : 0.8), pulp = R > 24 ? floor(f * 6) % 2 === 1 && r > seg * 0.76 && r < seg - 2 : floor(f * 4) === 2 && r > seg * 0.6 && r < seg - 1.5;
    const lit = (cos((k + 0.5) / n * 2 * PI - turn) + sin((k + 0.5) / n * 2 * PI - turn)) < 0;
    l.dot(x, y, r > R - rind ? orange[x + y < cx + cy ? 4 : 3] : r > seg || round_ || side < (R > 24 ? 0.85 : 0.6) || r < R * 0.1 ? (r > seg + white_ - 1.5 ? pith : cream) : grooves && (abs(r - R * 0.3) < 0.5 || abs(r - R * 0.42) < 0.5 || abs(r - R * 0.54) < 0.5) ? (lit ? orange[4] : orange[3]) : pulp ? (lit ? orange[6] : orange[5]) : lit ? orange[5] : orange[4]);
  }
}
/** A box with round corners. */
const box = (l, x, y, w, h, r, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = Math.max(r - i, i - (w - 1 - r), 0), b = Math.max(r - j, j - (h - 1 - r), 0); if (hypot(a, b) <= r + 0.3) l.dot(x + i, y + j, c); } return l; };

export default (w, h) => {
  const p = new Pic(w, h, ground);
  // Light through a blind, falling across the desk.
  for (let i = 0; i < 9; i++) { const x = -40 + i * 40; p.poly([[x, h], [x + 18, h], [x + 88, 0], [x + 70, 0]], light); }

  // Shadows first, all to the lower right.
  const s = p.layer(); box(s, 12, 13, 122, 96, 7, shadow); box(s, 145, 43, 36, 66, 4, shadow); s.oval(163, 23, 15, 13, shadow).oval(204, 79, 19, 19, shadow).oval(243, 79, 19, 19, shadow).curve([[204, 70], [205, 36], [224, 17], [242, 36], [243, 70]], shadow, 8).line(smooth([[206, 96], [207, 108], [200, 114], [190, 110], [190, 98]]), shadow, 5).oval(231, 109, 13, 4, shadow); p.put(s);

  // The record player.
  part(p, (l) => { box(l, 7, 8, 122, 96, 7, white); box(l, 9, 10, 118, 92, 6, grey[4]); box(l, 9, 10, 117, 90, 6, light); }, ink);
  part(p, (l) => l.oval(54, 56, 41, 41, charcoal).oval(54, 56, 39, 39, grey[3]), ink);
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 2 * PI; p.dot(54 + 39.4 * cos(a), 56 + 39.4 * sin(a), i % 2 ? white : charcoal); }
  part(p, (l) => slice(l, 54, 56, 36, 11, 0.2, true), ink);
  part(p, (l) => l.oval(54, 56, 2, 2, grey[4]).dot(53, 55, white), ink);
  // Its arm, its slider, its knobs and the holes of its speaker.
  part(p, (l) => l.oval(112, 26, 9, 9, grey[3]).oval(112, 26, 6, 6, grey[5]), ink);
  part(p, (l) => l.line(smooth([[112, 17], [112, 40], [107, 54], [86, 68]]), white, 3).line(smooth([[113, 17], [113, 40], [108, 54], [87, 69]]), grey[3]), ink);
  part(p, (l) => l.poly([[87, 63], [91, 69], [81, 77], [77, 71]], grey[2]).line([[86, 64], [78, 70]], grey[5]).line([[80, 76], [77, 78]], ink), ink);
  part(p, (l) => l.rect(109, 11, 7, 7, charcoal).rect(109, 11, 7, 1, grey[3]), ink);
  p.rect(111, 62, 3, 32, ink).rect(112, 63, 1, 30, charcoal); for (let i = 0; i < 9; i++) p.rect(106, 63 + i * 3.7, i % 4 ? 2 : 3, 1, charcoal);
  part(p, (l) => l.rect(108, 72, 9, 6, orange[4]).rect(108, 72, 9, 1, orange[6]).rect(108, 75, 9, 1, orange[2]), ink);
  for (const [x, c] of [[16, orange], [120, grey]]) part(p, (l) => l.oval(x, 95, 3, 3, c[4]).dot(x - 1, 94, c[6]), ink);

  // A pocket player: speaker holes on top, a scale, a wheel and two switches.
  part(p, (l) => { box(l, 141, 38, 36, 68, 4, orange[4]); box(l, 143, 40, 34, 66, 3, orange[3]); box(l, 143, 40, 32, 64, 3, soft); }, ink);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) if (!((j === 0 || j === 4) && (i === 0 || i === 6))) p.rect(146 + i * 4, 43 + j * 4, 2, 2, ink);
  part(p, (l) => { l.rect(146, 65, 26, 9, cream); for (let i = 0; i < 12; i++) l.rect(147 + i * 2, 66, 1, i % 4 ? 2 : 4, charcoal); l.rect(161, 65, 1, 9, orange[2]); }, ink);
  part(p, (l) => l.oval(153, 88, 9, 9, white).oval(153, 88, 7, 7, light).oval(153, 88, 3, 3, orange[4]).ring(153, 88, 9, 9, grey[3]), ink);
  for (const [y, up] of [[80, 1], [91, 0]]) part(p, (l) => l.rect(167, y, 5, 8, charcoal).rect(167, y + (up ? 0 : 4), 5, 4, white), ink);
  p.rect(146, 101, 18, 1, orange[2]).rect(146, 41, 26, 1, peach);

  // A whole one with its leaf, and a segment that nobody has eaten yet.
  part(p, (l) => l.oval(160, 19, 14, 13, orange[4]).each((c, x, y) => { const d = hypot(x - 156, y - 15); return d > 14.5 ? orange[2] : d > 11 ? orange[3] : d < 4 ? orange[5] : c; }), ink);
  for (const [x, y] of [[152, 22], [158, 27], [165, 25], [168, 18], [150, 16], [163, 21]]) p.dot(x, y, orange[2]);
  part(p, (l) => l.poly(smooth([[161, 12], [166, 5], [176, 3], [183, 6], [176, 12], [168, 14]], true), leaf[4]).line([[163, 12], [172, 8], [181, 6]], leaf[2]).line([[167, 6], [175, 4]], leaf[6]), ink);
  p.oval(160, 12, 2, 1.4, leaf[2]);

  // The headphones, and the peel that runs from them to the player.
  const peel = smooth([[202, 92], [203, 104], [196, 110], [187, 106], [186, 95], [179, 92]], false, 14);
  part(p, (l) => l.line(peel, orange[4], 5), ink);
  peel.forEach(([x, y], i) => { if (i % 6 < 2) p.line([[x - 1, y - 2], [x + 1, y + 2]], cream); });
  part(p, (l) => l.rect(176, 89, 4, 6, charcoal).rect(176, 89, 4, 1, grey[4]), ink);
  part(p, (l) => l.curve([[200, 66], [201, 32], [220, 13.4], [238, 32], [239, 66]], white, 8).curve([[202, 66], [203, 33], [220, 16], [236, 33], [237, 66]], grey[4], 3).curve([[209, 18], [220, 13.4], [230, 18]], soft, 8).curve([[209, 16], [220, 11], [230, 16]], cream), ink);
  for (const x of [200, 239]) { part(p, (l) => l.rect(x - 3, 48, 7, 12, charcoal).rect(x - 3, 48, 2, 12, grey[3]), ink); part(p, (l) => slice(l, x, 75, 18, 8, x === 200 ? 0.5 : 0.1), ink); }
  part(p, (l) => l.poly(smooth([[214, 104], [219, 110], [229, 111], [238, 106], [240, 100], [228, 102]], true), orange[5]).curve([[213, 104], [219, 111], [229, 112], [239, 106]], orange[3], 2).line([[219, 105], [222, 108]], orange[6]).line([[226, 105], [227, 109]], orange[6]).line([[233, 104], [233, 107]], orange[6]), ink);
  return p;
};
