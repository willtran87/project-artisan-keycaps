// Our own: a sea made of gravel, and one of the stones in it is a cat.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A raked gravel garden at night, with dark rocks, a lit tea house, and a white cat raked around like a stone.';

const ink = '#0e0d0e', black = '#1c1b1c', coal = '#2a2829', soot = '#3a3738', ash = '#565152', grey = '#8f8886', pale = '#c4bebb', white = '#ece9e8', amber = '#e3b071', glow = '#f6d9a2', rust = '#a5713f';

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, ink, black, black], (x, y) => y / 40, { soft: 0.4 }));

  // Bamboo behind the wall, far stems first.
  for (let i = 0; i < 30; i++) { const x = 58 + i * 7 + Math.round(hash(i, 1, 2, 3) * 4), c = i % 3 ? coal : soot; p.line([[x, 34], [x + 3 + (i % 3), -2]], c, i % 3 ? 1 : 2); for (let k = 0; k < 4; k++) { const y = 2 + k * 6 + (i % 4), s = (i + k) % 2 ? 1 : -1; p.line([[x + 2, y], [x + 2 + s * 5, y + 3]], c); } }
  // The wall, with a roof of tiles on it.
  p.rect(0, 26, w, 13, ash).rect(0, 26, w, 3, soot).rect(0, 36, w, 3, soot);
  for (let x = 72; x < w; x += 38) p.rect(x, 26, 2, 13, black);
  p.rect(0, 20, w, 6, coal).rect(0, 20, w, 1, grey).rect(0, 26, w, 1, ink);
  for (let x = 1; x < w; x += 5) p.rect(x, 21, 1, 5, ink).rect(x + 1, 24, 3, 1, ash);

  // The gravel. Its lines run across like swell, and go round whatever stands in it.
  const things = [[92, 66, 25, 10], [118, 78, 11, 5], [203, 85, 23, 9], [150, 52, 7, 2.6], [30, 98, 12, 5]];
  const near = (x, y) => things.reduce((b, [a, c, rx, ry]) => { const d = (Math.hypot((x - a) / rx, (y - c) / ry) - 1) * ry; return d < b ? d : b; }, 99);
  const gravel = (x, y) => {
    const t = (y - 39) / 76, d = near(x, y), wide = 3.2 + t * 2.6;
    if (d < wide * 2.6) { const k = (((d / wide) % 1) + 1) % 1; return k < 0.36 ? white : k < 0.62 ? grey : ash; }
    const v = Math.log(1 + t * 1.6) * 25 + 0.75 * Math.sin(x / 17 + y / 26) + 0.3 * Math.sin(x / 7.5 + y / 9), k = ((v % 1) + 1) % 1;
    return k < 0.3 + t * 0.06 ? pale : k < 0.62 ? grey : ash;
  };
  p.rect(0, 39, w, h, gravel);
  // Shade under the wall, and light from the house lying on the gravel.
  p.rect(0, 39, w, 3, (x, y) => (y < 41 || (x + y) % 2 ? soot : null));
  p.poly([[0, 58], [58, 58], [84, 82], [0, 104]], (x, y) => ({ [pale]: glow, [white]: glow, [grey]: amber, [ash]: rust })[p.get(x, y)]);

  // The tea house, with paper doors and somebody still up.
  part(p, (l) => {
    l.rect(-2, 6, 58, 50, black).rect(0, 14, 54, 34, glow);
    for (const x of [0, 18, 36, 53]) l.rect(x, 14, 2, 34, ink);
    for (const x of [6, 12, 24, 30, 42, 48]) l.rect(x, 14, 1, 24, rust);
    for (const y of [20, 26, 32]) l.rect(0, y, 54, 1, rust);
    l.rect(0, 38, 54, 10, soot).rect(0, 38, 54, 1, ink).rect(-2, 48, 62, 4, ash).rect(-2, 48, 62, 1, grey).rect(-2, 52, 58, 5, ink);
    for (const x of [4, 28, 52]) l.rect(x, 52, 3, 7, coal);
    // A teapot and a head, only shadows on the paper.
    l.oval(27, 34, 4, 3, amber).oval(33, 25, 3, 3.4, amber).poly([[29, 38], [30, 30], [36, 30], [38, 38]], amber).rect(22, 33, 2, 1, amber);
    l.each((c, x, y) => (c === amber && y > 37 ? soot : c));
  }, ink);
  part(p, (l) => { l.poly([[-2, 0], [58, 0], [70, 12], [66, 14], [-2, 14]], soot).line([[-2, 13], [66, 13], [70, 11]], grey); for (let x = 2; x < 60; x += 6) l.line([[x, 0], [x + 1 + x * 0.09, 12]], black); }, ink);
  // Its paper lamp, on a cord.
  part(p, (l) => l.rect(63, 13, 1, 6, grey).oval(63, 24, 4, 5, amber).oval(62, 23, 2, 3, glow).rect(61, 18, 5, 1, ink).rect(61, 29, 5, 1, ink), ink);

  // A stone lantern by the wall.
  part(p, (l) => l.rect(148, 40, 5, 11, grey).rect(151, 40, 2, 11, ash).rect(145, 50, 11, 3, ash).rect(145, 50, 11, 1, grey).rect(146, 31, 9, 9, grey).rect(152, 31, 3, 9, ash).rect(148, 33, 5, 5, glow).poly([[141, 31], [146, 26], [155, 26], [160, 31]], grey).poly([[152, 26], [155, 26], [160, 31], [154, 31]], ash).rect(149, 23, 3, 3, grey), ink);

  // The rocks. Moonlight from the left, a little of the lamp on the big one.
  const rock = (points, lit, dark, light = pale) => part(p, (l) => { l.poly(points, soot).poly(dark, black).poly(lit, ash); l.line([lit[0], lit[1], lit[2]], light); }, ink);
  p.oval(98, 73, 27, 6, ash).oval(121, 82, 11, 3, ash).oval(33, 101, 13, 3, rust);
  rock([[68, 72], [72, 54], [82, 43], [92, 38], [100, 44], [108, 58], [116, 72], [100, 76], [80, 76]], [[72, 56], [82, 44], [91, 39], [94, 52], [84, 62]], [[92, 39], [100, 44], [108, 58], [116, 72], [98, 76], [96, 56]], amber);
  p.line([[84, 62], [80, 75]], black).line([[94, 52], [97, 58]], ink).line([[104, 60], [108, 72]], coal);
  rock([[108, 82], [110, 73], [118, 69], [126, 74], [130, 82], [120, 85]], [[110, 74], [118, 70], [120, 76], [113, 79]], [[120, 71], [126, 74], [130, 82], [120, 85], [121, 77]]);
  rock([[18, 101], [22, 91], [32, 88], [40, 94], [44, 102], [30, 105]], [[22, 92], [31, 89], [34, 95], [25, 98]], [[34, 90], [40, 94], [44, 102], [32, 105], [35, 96]], glow);

  // The cat, asleep, with its tail round its nose.
  p.oval(207, 93, 25, 5, ash);
  const cat = part(p, (l) => l.blob([[180, 88], [184, 75], [196, 68], [211, 69], [223, 77], [227, 88], [219, 95], [200, 97], [186, 95]], white), ink);
  cat.each((c, x, y) => (c === ink ? c : y > 91 || x > 219 + (88 - y) * 0.2 ? grey : y > 86 + 3 * Math.sin(x / 6) || x > 213 + (85 - y) * 0.3 ? pale : c)); p.put(cat);
  part(p, (l) => l.line(smooth([[224, 88], [217, 94], [204, 96], [193, 95], [187, 92]]), white, [7, 7, 6, 4]), ink); p.line(smooth([[223, 91], [214, 97], [201, 98]]), pale);
  part(p, (l) => l.poly([[180, 81], [180, 72], [187, 77]], white).poly([[193, 76], [199, 71], [200, 81]], white).oval(190, 84, 10, 7, white), ink);
  p.poly([[181, 79], [182, 75], [185, 78]], amber).poly([[195, 77], [198, 74], [198, 79]], amber).line([[183, 85], [185, 86], [187, 85]], ink).line([[193, 85], [195, 86], [197, 85]], ink).rect(189, 87, 2, 1, amber).line([[200, 78], [206, 73]], grey).rect(209, 72, 5, 1, pale).rect(212, 76, 4, 1, pale);

  // Where it walked in, after the raking was done.
  for (let i = 0; i < 9; i++) { const x = 257 - i * 4, y = 62 + i * 2 + (i % 2 ? 2 : -1); p.rect(x, y, 2, 1, black).dot(x, y + 1, soot); }
  // The rake, leaning on the step.
  part(p, (l) => l.line([[72, 100], [47, 47]], rust, 2).line([[72, 100], [47, 47]], amber), ink);
  part(p, (l) => { l.line([[64, 103], [80, 97]], rust, 2); for (let i = 0; i < 6; i++) l.rect(65 + i * 3, 103 - i, 1, 4, amber); }, ink);
  return p;
};
