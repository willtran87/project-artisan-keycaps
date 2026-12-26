// Our own: film night, seen from the wall. The scariest thing in the room is a coat stand.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A scary tape on an old television, a coat stand with a frightening shadow, and a sofa to hide behind.';

const ink = '#0b0707', black = '#1b1313', soot = '#2c1f1e', ash = '#4a3634', dark = '#4f120d', blood = '#6e130c', red = '#8d130b', hot = '#c1281b', white = '#eceae9', grey = '#b3a5a2', wood = shades('#5a2a20'), skin = '#d9a08a';

const CAT = `
bb...bb.....
bbb.bbb.....
bbbbbbb.....
brbbbrb.....
bbbbbbb..bb.
.bbbbb....bb
.bbbbbb...bb
.bbbbbbb..bb
bbbbbbbb.bb.
bbbbbbbbbbb.
bbbbbbbbbb..
bb.bb.bbbb..
bb.bb.bbbbb.
bb.bb.bbbbb.`;

export default (w, h) => {
  const glow = (x, y) => Math.hypot((x - 62) * 0.72, y - 56) / 128;
  const p = new Pic(w, h, bands([red, blood, dark, '#3a0f0c', '#280d0b', '#1c0b0a', '#150909'], glow, { soft: 0.7 }));
  // Striped wallpaper, a rail, a crooked picture.
  for (let x = 5; x < w; x += 13) for (let y = 0; y < 82; y++) { const c = bands([hot, red, blood, dark, '#2f0d0b', '#210c0b', '#190a0a'], glow, { soft: 0 })(x, y); p.dot(x, y, c).dot(x + 2, y, c); }
  p.rect(0, 82, w, 4, soot).rect(0, 82, w, 1, ash).rect(0, 86, w, 1, ink);
  // The floor, red where the set shines on it.
  for (let y = 87; y < h; y++) for (let x = 0; x < w; x++) p.dot(x, y, bands([red, blood, dark, '#330e0b', '#220c0a', '#180a09'], (a, b) => Math.abs(a - 62 - (b - 87) * 0.8) / 170 + 0.05, { soft: 0.7 }));
  for (const y of [92, 99, 108]) p.rect(0, y, w, 1, ink);
  for (let i = 0; i < 22; i++) { const y = [87, 93, 100, 109][i % 4]; p.rect((i * 53) % w, y, 1, [5, 6, 8, 6][i % 4], ink); }

  // The shadow on the wall: a tall somebody with claws, if you ask anyone in the room.
  part(p, (l) => {
    l.poly([[166, 82], [168, 42], [173, 32], [182, 28], [188, 27], [189, 22], [177, 22], [177, 19], [188, 18], [190, 7], [206, 7], [208, 18], [219, 19], [219, 22], [206, 22], [207, 27], [214, 29], [222, 34], [226, 46], [228, 82]], ink);
    for (const [s, x] of [[-1, 168], [1, 226]]) { l.line([[x, 40], [x + s * 10, 34], [x + s * 15, 24]], ink, [6, 4, 3]); for (const [a, b] of [[-5, 13], [0, 10], [5, 13]]) l.line([[x + s * 15, 24], [x + s * 16 + a, b]], ink, [2, 1]); }
  });

  // The television on its cabinet.
  part(p, (l) => l.rect(8, 82, 112, 22, wood[3]).rect(8, 82, 112, 2, wood[5]).rect(8, 102, 112, 2, wood[1]).rect(12, 87, 50, 13, ink).rect(66, 87, 50, 13, ink).rect(14, 104, 5, 5, wood[1]).rect(109, 104, 5, 5, wood[1]), ink);
  part(p, (l) => l.line([[60, 26], [44, 5]], ash).line([[64, 26], [84, 3]], ash).rect(43, 4, 2, 2, white).rect(84, 2, 2, 2, white).oval(62, 26, 8, 4, soot), ink);
  part(p, (l) => l.rect(22, 27, 82, 53, wood[4]).rect(22, 27, 82, 2, wood[6]).rect(22, 78, 82, 2, wood[2]).rect(102, 29, 2, 49, wood[2]).rect(88, 31, 13, 45, soot).rect(28, 80, 6, 2, ink).rect(92, 80, 6, 2, ink), ink);
  for (const y of [38, 49]) p.oval(94, y, 4, 4, grey).oval(94, y, 2, 2, soot).line([[94, y], [94, y - 3]], ink);
  for (let y = 58; y < 74; y += 3) p.rect(90, y, 9, 1, ash);
  // What is on: a door, somebody small in it, and what the light makes of that.
  const tube = part(p, (l) => l.blob([[26, 32], [55, 30], [84, 32], [86, 53], [84, 75], [55, 77], [26, 75], [24, 53]], hot), ink);
  const show = tube.layer();
  show.all((x, y) => (y < 53 ? '#a81c12' : y % 3 ? hot : red)).rect(0, 53, w, 1, blood).rect(42, 35, 27, 19, blood).rect(44, 36, 23, 18, white);
  show.poly([[44, 54], [66, 54], [81, 77], [29, 77]], white);
  // The cat, and its shadow on the floor.
  show.poly([[50, 54], [61, 54], [68, 65], [63, 67], [68, 69], [70, 78], [62, 73], [49, 73], [41, 78], [43, 69], [48, 67], [43, 65]], dark).stamp(50, 40, CAT, { b: black, r: hot });
  p.put(show, 0, 0, { only: (x, y) => tube.has(x, y) && p.get(x, y) !== ink });
  p.line([[29, 36], [29, 46]], white).line([[31, 34], [36, 34]], white);

  // The recorder, still not set to the time, with a tape in its mouth.
  part(p, (l) => l.rect(14, 88, 46, 10, soot).rect(14, 88, 46, 1, ash).rect(17, 91, 22, 4, ink).rect(19, 92, 18, 2, white), ink);
  p.rect(42, 90, 17, 7, ink).stamp(43, 91, '.r.rrr...rrr.rrr\nrr...r.r.r.r.r.r\n.r.rrr...r.r.r.r\n.r.r...r.r.r.r.r\n.r.rrr...rrr.rrr', { r: hot });
  // Tapes: a row of them on the shelf, one on the floor.
  for (const [i, c] of [white, red, grey, soot, white, hot, grey, red].entries()) p.rect(68 + i * 6, 88 + (i === 5 ? 1 : 0), 5, 12 - (i === 5 ? 1 : 0), c).rect(69 + i * 6, 91, 3, 4, c === soot ? grey : black).rect(68 + i * 6, 98, 5, 1, ink);
  part(p, (l) => l.poly([[126, 96], [159, 96], [163, 110], [124, 110]], soot).line([[126, 96], [159, 96]], ash).poly([[131, 99], [155, 99], [156, 104], [130, 104]], white).rect(138, 100, 11, 3, ink), ink);
  p.oval(134, 102, 1.5, 1.2, black).oval(152, 102, 1.5, 1.2, black).line([[131, 107], [156, 107]], ash);

  // The coat stand itself, harmless.
  part(p, (l) => l.rect(143, 32, 2, 57, wood[4]).line([[144, 88], [136, 93]], wood[4], 2).line([[144, 88], [152, 93]], wood[4], 2).line([[144, 36], [136, 30]], wood[5]).line([[144, 36], [152, 30]], wood[5]), ink);
  part(p, (l) => l.blob([[136, 38], [144, 35], [151, 38], [155, 56], [156, 78], [146, 80], [133, 78], [134, 56]], ash).poly([[146, 37], [152, 38], [157, 79], [147, 80]], soot).line([[144, 40], [143, 78]], ink).dots([[146, 50], [146, 58], [146, 66]], grey).line([[138, 42], [136, 60], [136, 70]], ink).line([[152, 42], [154, 60], [154, 70]], ink).line([[136, 43], [134, 60]], grey), ink);
  part(p, (l) => l.rect(134, 32, 20, 2, ash).poly([[138, 32], [139, 25], [149, 25], [150, 32]], ash).rect(138, 30, 12, 2, red), ink);

  // The sofa, and the audience behind it.
  const face = (x, y, hair, c, long) => part(p, (l) => {
    l.oval(x, y, 9, 9, c).blob([[x - 10, y], [x - 9, y - 8], [x, y - 12], [x + 9, y - 8], [x + 10, y], [x + 6, y - 5], [x - 4, y - 6]], hair);
    if (long) l.rect(x - 10, y - 2, 3, 12, hair).rect(x + 8, y - 2, 3, 12, hair);
    for (const s of [-4, 3]) l.oval(x + s, y, 2.4, 2.6, white).rect(x + s - 2, y, 2, 2, ink);
  }, ink);
  face(192, 61, '#3a1c16', skin, true); face(218, 63, hot, '#efc3ad');
  part(p, (l) => l.blob([[236, 72], [235, 58], [239, 52], [247, 52], [251, 58], [250, 72]], white).blob([[236, 53], [231, 56], [231, 66], [235, 66]], ash).blob([[249, 53], [254, 56], [254, 66], [250, 66]], ash).rect(238, 64, 4, 3, ink).rect(239, 58, 2, 3, ink).rect(245, 58, 2, 3, ink), ink);
  part(p, (l) => l.blob([[172, 72], [178, 68], [214, 67], [250, 68], [256, 72], [257, 98], [172, 98]], (x, y) => (y < 70 ? hot : red)).rect(176, 90, 78, 15, blood).rect(176, 90, 78, 2, red).rect(214, 90, 1, 13, dark), ink);
  for (const x of [168, 249]) part(p, (l) => l.blob([[x, 84], [x + 5, 79], [x + 11, 84], [x + 11, 108], [x, 108]], x < 200 ? red : blood).oval(x + 5, 84, 3, 3, hot), ink);
  for (const [x, y] of [[190, 79], [206, 83], [222, 79], [238, 83]]) p.rect(x, y, 2, 2, dark).dot(x, y - 1, hot);
  for (const [x, y] of [[187, 68], [197, 68], [214, 69], [224, 69], [239, 69], [247, 69]]) part(p, (l) => l.rect(x, y, 4, 4, y === 68 ? skin : x > 230 ? white : '#efc3ad').rect(x + 1, y + 2, 1, 2, grey).rect(x + 3, y + 2, 1, 2, grey), ink);

  // The popcorn never had a chance.
  part(p, (l) => l.poly([[184, 101], [200, 97], [203, 109], [186, 110]], white).poly([[184, 103], [201, 101], [202, 104], [185, 106]], hot).oval(201, 103, 2, 6, dark, -0.12).rect(201, 101, 1, 5, white), ink);
  for (let i = 0; i < 16; i++) { const x = 205 + hash(i, 1, 4, 2) * 34, y = 105 + hash(i, 2, 4, 2) * 8; p.rect(x, y, 2, 2, white).dot(x + 1, y + 1, '#e2bd8c'); }
  return p;
};
