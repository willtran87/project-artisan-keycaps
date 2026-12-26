// Our own: a limbo contest in an old cartoon. The keycap is the favourite, being low profile.
import { Pic } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A keycap with bendy legs bends back under a limbo pole, while a gramophone sings and a cup holds on.';

const { abs, atan2, cos, floor, PI, round, sin } = Math;
const beige = '#f5ebc9', ray = '#eadbb1', sand = '#d6c193', tan = '#ac9670', mid = '#8f744c', brown = '#664317', dark = '#472c0d', ink = '#271604', white = '#fefaea';

const limb = (p, pts, wide = 2.6) => p.curve(pts, ink, wide);
/** A white glove: a palm, three fingers and a thumb. `a` is where it points. */
function glove(p, x, y, a, grip = false) {
  part(p, (l) => { l.oval(x, y, 3.6, 3.4, white); if (!grip) for (const d of [-0.75, 0, 0.75]) l.line([[x, y], [x + 7 * cos(a + d), y + 7 * sin(a + d)]], white, 3); l.line([[x, y], [x + 5 * cos(a + (cos(a) < 0 ? 1.7 : -1.7)), y + 5 * sin(a + (cos(a) < 0 ? 1.7 : -1.7))]], white, 3); }, ink);
  if (grip) p.line([[x - 1, y - 2], [x - 1, y + 2]], ink).line([[x + 1, y - 2], [x + 1, y + 2]], ink); else p.dot(x, y - 1, ink).dot(x, y + 1, ink);
}
/** A big round shoe that points along `s`. */
const shoe = (p, x, y, s) => { part(p, (l) => l.oval(x + s * 3, y, 7, 3.6, brown).oval(x + s * 6, y + 0.4, 4.4, 3.4, brown).rect(round(x - 6 + s * 3), y + 3, 14, 1, dark), ink); p.line([[x + s * 4, y - 2], [x + s * 7, y - 2]], tan).oval(x - s * 2, y - 4, 2.6, 1.4, white); };
/** An eye with a slice out of it, turned by `a`, looking towards `b`. */
const eye = (p, x, y, rx, ry, a = 0, b = 0) => { part(p, (l) => l.oval(x, y, rx, ry, white, a), ink); const u = x + 1.2 * cos(b), v = y + 1.6 * sin(b); p.oval(u, v, rx * 0.62, ry * 0.62, ink, a).dot(u + cos(b) * 1.6 - 1, v - 1, white).dot(u + cos(b) * 2.4 - 1, v - 2, white); };

export default (w, h) => {
  // Rays behind everything, and round hills.
  const p = new Pic(w, h, (x, y) => (floor(((atan2(y - 76, x - 78) + PI) / PI) * 13 + 0.5) & 1 ? ray : beige));
  for (const [x, y, rx, ry, c] of [[30, 112, 70, 32, sand], [196, 114, 96, 34, sand], [112, 118, 72, 28, '#c5ae7f'], [262, 116, 52, 30, '#c5ae7f']]) p.oval(x, y, rx, ry, c);
  // Palms, drawn as easily as they come.
  for (const [x, y, lean, top] of [[150, 98, 12, 34], [252, 96, -8, 30], [6, 96, 6, 30]]) {
    part(p, (l) => l.curve([[x, y], [x + lean * 0.2, (y + top) / 2], [x + lean, top]], tan, [6, 4, 3]), mid);
    for (let j = 1; j < 9; j++) { const t = j / 9, u = x + lean * t * t * 0.9, v = y + (top - y) * t; p.line([[u - 2, v], [u + 2, v + 1]], mid); }
    for (const [a, b] of [[-19, 7], [-14, -8], [0, -13], [14, -8], [19, 7]]) part(p, (l) => l.blob([[x + lean, top], [x + lean + a * 0.5, top + b * 0.5 - 6], [x + lean + a, top + b], [x + lean + a * 0.55, top + b * 0.5 - 1]], tan), mid);
    p.oval(x + lean - 2, top + 3, 2, 2, mid).oval(x + lean + 2, top + 4, 2, 2, mid);
  }
  // The floor, in boards.
  p.rect(0, 100, w, 15, tan).rect(0, 100, w, 1, brown).rect(0, 101, w, 1, sand); for (let x = -40; x < 300; x += 19) p.line([[x, 102], [130 + (x - 130) * 1.25, 115]], mid);
  for (const [x, n] of [[22, 13], [86, 34], [138, 13], [218, 34]]) p.oval(x, 108, n, 2, mid);

  // The cup, who holds one end.
  limb(p, [[16, 72], [12, 84], [17, 94], [13, 102]]); limb(p, [[28, 72], [32, 84], [27, 94], [30, 102]]);
  shoe(p, 13, 104, -1); shoe(p, 30, 104, 1);
  part(p, (l) => l.ring(6, 56, 5, 6, beige, 0, 3), ink);
  part(p, (l) => l.poly([[7, 42], [38, 42], [35, 68], [30, 74], [15, 74], [10, 68]], beige).each((c, x) => (x > 32 ? sand : x < 12 ? white : c)).oval(22.5, 42, 15.5, 3.6, white).oval(22.5, 42, 12.5, 2, brown), ink);
  for (const [x, s] of [[16, 1], [27, -1]]) p.curve([[x, 36], [x + 3 * s, 31], [x - 2 * s, 26], [x + 2 * s, 20]], mid);
  eye(p, 18, 53, 3.4, 5, 0, 0.4); eye(p, 27, 53, 3.4, 5, 0, 0.4);
  p.oval(23, 60, 2, 1.4, ink); part(p, (l) => l.poly([[14, 63], [32, 63], [28, 69], [18, 69]], dark).rect(19, 67, 8, 2, tan).rect(16, 63, 14, 2, white), ink);

  // The light bulb, who holds the other.
  limb(p, [[133, 80], [129, 90], [134, 102]]); limb(p, [[142, 80], [147, 90], [143, 102]]);
  shoe(p, 133, 104, -1); shoe(p, 144, 104, 1);
  part(p, (l) => { l.rect(130, 68, 15, 13, tan); for (let y = 70; y < 81; y += 3) l.rect(130, y, 15, 1, brown); l.rect(142, 68, 3, 13, mid); }, ink);
  part(p, (l) => l.blob([[131, 70], [128, 62], [122, 54], [122, 43], [129, 35], [138, 33], [147, 35], [154, 43], [154, 54], [147, 62], [144, 70]], beige).each((c, x, y) => (x > 149 || (x > 143 && y > 60) ? sand : c)).curve([[126, 50], [127, 43], [132, 39]], white, 2), ink);
  for (let a = -2.7; a < -0.3; a += 0.4) p.line([[138 + 21 * cos(a), 47 + 19 * sin(a)], [138 + 26 * cos(a), 47 + 24 * sin(a)]], brown);
  eye(p, 133, 48, 3.4, 5, 0, 2.6); eye(p, 142, 48, 3.4, 5, 0, 2.6);
  p.oval(137, 55, 2, 1.4, ink).curve([[130, 57], [134, 62], [141, 62], [146, 57]], ink, 2);

  // The dancer. A point on the cap goes through `at`: it lies back by a good two thirds of a right angle.
  const lie = -1.12, at = (a, b) => [69 + a * cos(lie) - b * sin(lie), 81 + a * sin(lie) + b * cos(lie)];
  limb(p, [at(-9, 12), [92, 80], [104, 79], [99, 92], [92, 102]], 3); limb(p, [at(6, 12), [96, 67], [114, 71], [111, 88], [109, 102]], 3);
  shoe(p, 92, 104, 1); shoe(p, 109, 104, 1);
  limb(p, [at(-15, -2), [66, 100], [54, 100], [46, 94]]); 
  part(p, (l) => l.poly([at(-12, -10), at(12, -10), at(16.5, 13), at(-16.5, 13)], tan).poly([at(-12, -10), at(-8, -10), at(-11.5, 13), at(-16.5, 13)], mid).poly([at(-12, -11), at(12, -11), at(10, -19), at(-10, -19)], white).poly([at(-9, -12.4), at(9, -12.4), at(7.6, -17.4), at(-7.6, -17.4)], beige), ink);
  p.line([at(-12, -10.4), at(12, -10.4)], ink);
  for (const a of [-5, 5]) eye(p, ...at(a, -2), 3, 5, lie, -1.3);
  p.oval(...at(0, 3), 1.6, 1.6, ink); part(p, (l) => l.poly([at(-8, 5), at(8, 5), at(5, 10.6), at(-5, 10.6)], dark).poly([at(-7, 5), at(7, 5), at(6.6, 7), at(-6.6, 7)], white), ink);
  limb(p, [at(13, -4), [68, 62], [59, 61], [54, 66]]);
  glove(p, 45, 93, 3.4); glove(p, 51, 68, 2.6);
  for (const [a, b, c, d] of [[88, 66, 91, 62], [92, 69, 96, 66], [40, 82, 36, 80], [41, 78, 38, 74]]) p.line([[a, b], [c, d]], ink);

  // The pole goes in front of him, and the hands that hold it.
  part(p, (l) => { l.rect(36, 54, 96, 3, white); for (let x = 40; x < 130; x += 12) l.poly([[x, 54], [x + 5, 54], [x + 3, 57], [x - 2, 57]], brown); }, ink);
  limb(p, [[36, 64], [44, 68], [44, 58]]); limb(p, [[124, 60], [116, 66], [122, 58]]);
  glove(p, 44, 55, 0, true); glove(p, 121, 55, PI, true);

  // The gramophone: a box on legs, a record, and a horn that is all mouth.
  limb(p, [[206, 90], [200, 96], [205, 102]], 3); limb(p, [[232, 90], [238, 96], [233, 102]], 3);
  shoe(p, 204, 104, -1); shoe(p, 234, 104, 1);
  part(p, (l) => l.curve([[226, 70], [240, 62], [240, 46], [226, 38], [214, 38]], mid, [5, 8, 12, 18, 26]), ink);
  part(p, (l) => l.oval(220, 71, 17, 2.6, dark).oval(220, 70.4, 5, 1, tan), ink);
  part(p, (l) => l.rect(197, 73, 46, 18, brown).rect(197, 73, 46, 2, tan).rect(237, 75, 6, 16, dark).rect(202, 79, 31, 8, dark).rect(203, 80, 29, 6, mid), ink); for (let x = 206; x < 232; x += 5) p.rect(x, 80, 2, 6, dark);
  part(p, (l) => l.line([[243, 82], [250, 82], [250, 77]], tan, 2).oval(250, 75, 2, 2, beige), ink);
  part(p, (l) => { const petals = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * PI, r = 1 + 0.06 * abs(cos(a * 4)); return [198 + 19 * r * cos(a) * 0.92, 38 + 25 * r * sin(a)]; }); l.poly(petals, tan).oval(199, 38, 14, 21, beige).each((c, x, y) => (c === tan && x + y < 222 ? sand : c === beige && (x - 199) * 0.8 + (y - 38) * 0.4 > 7 ? sand : c)); }, ink);
  eye(p, 193, 29, 3.6, 5.6, 0, 2.9); eye(p, 204, 29, 3.6, 5.6, 0, 2.9);
  p.line([[188, 21], [194, 19]], ink, 2).line([[202, 19], [208, 21]], ink, 2);
  part(p, (l) => l.blob([[190, 43], [198, 40], [207, 43], [207, 52], [199, 58], [191, 52]], dark).oval(199, 54, 5, 3, tan), ink); p.rect(194, 42, 10, 2, white);
  limb(p, [[197, 84], [184, 86], [178, 76]]); limb(p, [[243, 88], [252, 90], [254, 100]]);
  glove(p, 177, 72, -1.9); glove(p, 254, 102, 1.5);
  // Notes come out of it.
  for (const [x, y, two] of [[166, 58, 1], [158, 20, 0], [174, 32, 0], [172, 10, 1]]) { p.oval(x, y, 2.4, 1.8, ink, -0.4).rect(x + 2, y - 9, 1, 9, ink); if (two) p.oval(x + 8, y - 2, 2.4, 1.8, ink, -0.4).rect(x + 10, y - 11, 1, 9, ink).line([[x + 2, y - 9], [x + 10, y - 11]], ink, 2); else p.line([[x + 3, y - 9], [x + 6, y - 6]], ink, 2); }

  // The round corners of an old film.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = abs((x - 129.5) / 135) ** 5 + abs((y - 57) / 63) ** 5; if (d > 1.16) p.dot(x, y, dark); else if (d > 1.07) p.dot(x, y, brown); }
  return p;
};
