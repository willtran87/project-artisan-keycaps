// Our own: a lake so still that there are two skies, and somebody fishing in the lower one.
import { Pic, bands, hash, mix, noise, shades } from '../kit.mjs';
import { hills, part, pine } from '../bits.mjs';

export const shows = 'A night lake that doubles the constellations, and somebody in a rowing boat lifting out a star with a net.';

const blue = shades('#363c5c'), steel = shades('#6f86b0'), pale = '#dfe6f2', white = '#fbfcff', ink = '#12152a', warm = '#f6dca0', amber = '#d9a45c', skyTones = ['#23273f', '#2a2f4b', '#363c5c', '#424b70', '#526089', steel[4]];
const MID = 57;

/** Signs of our own: dots to join, and which ones to join. */
const SIGNS = [
  // A whale with its spout.
  [[16, 30], [24, 20], [40, 16], [56, 22], [68, 30], [80, 24], [88, 15], [92, 27], [74, 38], [52, 40], [32, 40], [30, 9], [22, 5], [38, 4]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 7], [4, 8], [8, 9], [9, 10], [10, 0], [2, 11], [11, 12], [11, 13]],
  // A kettle.
  [[126, 36], [122, 25], [130, 17], [144, 17], [152, 25], [148, 36], [110, 17], [117, 30], [137, 13], [124, 8], [137, 3], [150, 8]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [6, 7], [7, 0], [2, 8], [8, 3], [2, 9], [9, 10], [10, 11], [11, 3]],
  // A bird that flies the other way.
  [[176, 12], [190, 18], [204, 22], [218, 26], [234, 24], [212, 8], [222, 3], [204, 36], [214, 42], [246, 30], [248, 18]], [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [2, 7], [7, 8], [4, 9], [4, 10]],
];

export default (w, h) => {
  // The upper half: sky, the pale river in it, stars, signs, hills and firs. No line stands between the halves.
  const s = new Pic(w, h, bands(skyTones, (x, y) => (y / MID) * 0.72 + 0.34 * Math.max(0, 1 - Math.abs(y - 8 - (260 - x) * 0.34 + 10 * noise(x / 22, 3, 5)) / 17) * (0.6 + 0.6 * noise(x / 9, y / 6, 8)), { soft: 0.5 }));
  for (let i = 0; i < 230; i++) { const x = Math.floor(hash(i, 1, 6, 6) * w), y = Math.floor(hash(i, 2, 6, 6) * 50); s.dot(x, y, i % 4 ? steel[i % 3 ? 4 : 5] : pale); }
  for (let i = 0; i < SIGNS.length; i += 2) {
    for (const [a, b] of SIGNS[i + 1]) s.line([SIGNS[i][a], SIGNS[i][b]], steel[5]);
    SIGNS[i].forEach(([x, y], k) => { if (k % 3 === 0) s.dots([[x - 2, y], [x + 2, y], [x, y - 2], [x, y + 2]], steel[6]).oval(x, y, 1, 1, white); else s.rect(x, y, 2, 2, white); });
  }
  hills(s, 48, 9, 60, (x, y, top) => (y === top ? steel[3] : '#3d4568'), 5);
  hills(s, 54, 6, 40, (x, y, top) => (y === top ? '#424b70' : '#2a2f4b'), 13);
  for (let i = 0; i < 40; i++) { const x = i < 22 ? i * 3.6 - 4 : 262 - (i - 22) * 3.1, far = i < 22 ? i / 22 : (i - 22) / 18; pine(s, Math.round(x), MID, Math.round((26 - far * 19) * (0.75 + 0.5 * hash(i, 9, 1, 1))), [ink, ink, '#1a1e35', '#23273f', '#2a2f4b']); }
  // A boathouse with a light on.
  part(s, (l) => l.rect(88, 47, 18, 11, '#2a2f4b').rect(100, 47, 6, 11, '#1a1e35').poly([[85, 48], [90, 41], [105, 41], [109, 48]], (x) => (x > 100 ? blue[4] : steel[3])).rect(92, 50, 5, 4, warm).rect(94, 50, 1, 4, ink), ink);

  // The lower half is the upper one on its head, a shade darker, and broken where the water moves.
  const p = new Pic(w, h, '#23273f'), wet = new Map(), dull = (c) => { if (!wet.has(c)) wet.set(c, mix(c, '#1d2743', 0.22)); return wet.get(c); };
  p.put(s, 0, 0, { only: (x, y) => y <= MID });
  for (let y = MID + 1; y < h; y++) { const slip = y % 5 === 0 ? Math.round(Math.sin(y * 1.7) * (1 + (y - MID) / 22)) : 0; for (let x = 0; x < w; x++) p.dot(x, y, dull(s.get(Math.max(0, Math.min(w - 1, x + slip)), Math.max(0, 2 * MID - y)))); }
  p.rect(0, MID, w, 1, (x) => ((x >> 2) % 3 ? steel[3] : null));

  // The boat, and first of all its own picture in the water.
  const boat = p.layer(), hull = [[150, 76], [156, 82], [172, 85], [194, 85], [210, 82], [217, 75], [214, 87], [206, 93], [162, 93], [154, 87]];
  part(boat, (l) => l.poly(hull, (x, y) => (y > 90 ? steel[2] : y > 87 ? steel[3] : steel[4])).line([[151, 77], [157, 82], [172, 85], [194, 85], [210, 82], [216, 76]], white), ink);
  for (let y = 94; y < h; y++) for (let x = 146; x < 222; x++) { const c = boat.get(x + (y % 3 === 0 ? 1 : 0), 187 - y); if (c) p.dot(x, y, c === white ? steel[3] : c === ink ? ink : blue[2]); }
  // Whoever is out there: a woolly hat, a coat, and both hands on the pole.
  part(p, (l) => l.rect(186, 74, 12, 12, '#2a2f4b').rect(184, 63, 11, 14, pale).rect(191, 63, 4, 14, steel[4]).rect(184, 53, 9, 9, '#e9c3a0').rect(184, 50, 10, 5, amber).rect(184, 54, 10, 1, warm).oval(189, 48, 1.4, 1.4, warm).rect(190, 55, 4, 6, blue[3]).rect(185, 57, 1, 2, ink), ink);
  p.put(boat, 0, 0, { only: (x, y) => y > 74 });
  // The lamp at the bow, and a jar with what has been caught so far.
  part(p, (l) => l.rect(210, 62, 1, 14, steel[3]).rect(205, 62, 6, 1, steel[3]).rect(203, 64, 5, 7, warm).rect(202, 63, 7, 1, steel[2]).rect(202, 71, 7, 1, steel[2]).rect(205, 66, 1, 3, white), ink);
  part(p, (l) => l.rect(168, 73, 10, 12, steel[5]).rect(169, 71, 8, 2, amber).rect(169, 74, 2, 10, pale).dots([[173, 77], [172, 78], [173, 78], [174, 78], [173, 79], [175, 82], [174, 81], [175, 81], [176, 81], [175, 80]], white), ink);
  // The net comes up out of the lower sky with a star in it.
  part(p, (l) => l.line([[196, 62], [184, 69], [138, 88]], amber, 2), ink);
  part(p, (l) => l.rect(182, 67, 4, 4, '#e9c3a0').line([[193, 66], [184, 69]], pale, 3), ink);
  for (const [a, b, c] of [[23, 5, steel[3]], [17, 3.4, steel[4]]]) p.ring(127, 103, a, b, c);
  part(p, (l) => l.poly([[117, 90], [139, 87], [136, 99], [130, 105], [124, 104], [119, 99]], (x, y) => ((x + y) % 5 === 0 || (x - y + 200) % 5 === 0 ? steel[5] : '#2a2f4b')), ink);
  part(p, (l) => l.ring(128, 88, 11, 4, amber, -0.15, 2), ink);
  part(p, (l) => l.poly([[127, 82], [129, 88], [135, 89], [130, 93], [131, 99], [127, 96], [122, 99], [123, 93], [118, 89], [125, 88]], (x) => (x > 128 ? warm : white)), ink);
  for (const [x, y] of [[121, 106], [133, 105], [127, 108]]) p.rect(x, y, 1, 2, pale);
  return p;
};
