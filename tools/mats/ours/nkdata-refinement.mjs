// Our own: a refinery for numbers. Rough ones come in by barge, tidy ones leave on a belt.
import { Pic, bands, shades } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A refinery by night: rough numbers arrive by barge, and neat rows of small ones leave on a belt.';

const sea = shades('#124c7c'), steel = shades('#0a6296'), slate = shades('#2b3560'), pale = shades('#a9dcf2'), ink = '#0a1230', warm = '#ffdc94', white = '#eefaff';
const FONT = ['111101101101111', '010110010010111', '111001111100111', '111001011001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111', '111101111001111'];

export default (w, h) => {
  const p = new Pic(w, h, bands(['#11244c', '#123462', sea[3], sea[4], steel[4], '#2f7fae'], (x, y) => y / 96, { soft: 0.5 }));
  /** A number: `k` is how many dots to one of its strokes, `turn` lays it on its side. */
  const digit = (l, x, y, n, c, k = 1, turn = 0, lit = null) => { const up = []; [...FONT[n]].forEach((v, i) => { if (v !== '1') return; const a = i % 3, b = Math.floor(i / 3), [u, t] = turn === 1 ? [4 - b, a] : turn === 2 ? [b, 2 - a] : [a, b]; l.rect(x + u * k, y + t * k, k, k, c); if (lit) up.push([x + u * k, y + t * k]); }); for (const [a, b] of up) if (!l.has(a, b - 1)) l.rect(a, b, k, 1, lit); return l; };

  // Smoke first: it drifts to the left, and it is made of the numbers that were left over.
  const plume = [[200, 13, 7], [189, 11, 9], [175, 14, 10], [159, 11, 12], [140, 14, 11], [122, 10, 13], [101, 12, 10], [84, 9, 9], [70, 12, 5]];
  for (const [c, k] of [[sea[4], 1], [steel[4], 0.72]]) for (const [x, y, r] of plume) p.oval(x + (1 - k) * -5, y - (1 - k) * 8, r * k * 1.15, r * k * 0.8, c);
  for (let i = 0; i < 24; i++) { const t = i / 24; digit(p, Math.round(203 - t * 132), Math.round(9 + 5 * Math.sin(i * 2.4)), (i * 7 + 3) % 10, t < 0.35 ? white : t < 0.7 ? pale[4] : pale[2]); }

  // The far bank, with other works on it.
  for (const [x, y, n] of [[0, 72, 20], [14, 64, 6], [24, 76, 26], [54, 70, 8], [62, 78, 40], [100, 66, 6], [186, 74, 30], [250, 70, 10]]) p.rect(x, y, n, 30, sea[3]).rect(x, y, n, 1, steel[5]);
  for (let i = 0; i < 16; i++) p.rect(4 + ((i * 37) % 250), 80 + (i % 3) * 4, 1, 1, i % 2 ? warm : pale[4]);

  // Water and quay.
  p.rect(0, 94, w, h, bands([sea[3], sea[2], '#0f2650'], (x, y) => (y - 94) / 22, { soft: 0.6 })).rect(0, 94, w, 1, sea[5]);
  part(p, (l) => l.rect(66, 90, 200, 10, slate[3]).rect(66, 90, 200, 2, slate[5]), ink);
  for (let x = 74; x < 260; x += 18) p.rect(x, 93, 5, 7, slate[1]).rect(x, 93, 1, 7, slate[4]);
  glints(p, 102, 113, [sea[4], sea[5], sea[4], pale[3]], 4, { n: 46 });

  /** A round tower with stages, lamps and a ladder. */
  const tower = (x, y, n, foot, tone, stages) => {
    part(p, (l) => l.rect(x, y + 3, n, foot - y - 3, tone[3]).oval(x + n / 2 - 0.5, y + 3, n / 2 - 0.5, 3, tone[4]).rect(x + 1, y + 3, Math.max(2, Math.round(n * 0.2)), foot - y - 3, tone[5]).rect(x + Math.round(n * 0.7), y + 3, n - Math.round(n * 0.7), foot - y - 3, tone[2]), ink);
    for (const s of stages) { part(p, (l) => l.rect(x - 3, s, n + 6, 2, slate[5]), ink); for (let i = x - 3; i <= x + n + 2; i += 4) p.rect(i, s - 4, 1, 3, slate[5]); p.rect(x - 3, s - 5, n + 6, 1, slate[5]).rect(x + n + 1, s - 7, 2, 2, warm); }
  };
  /** A pipe, thick enough to have a light side. */
  const pipe = (pts, tone = steel) => { const l = p.layer(); l.line(pts, tone[3], 5); l.outline(ink); p.put(l); p.line(pts.map(([x, y]) => [x - 1, y - 1]), tone[5]); };
  /** A window in a pipe, with numbers going by. */
  const glass = (x, y, n, from) => part(p, (l) => { l.rect(x - 2, y - 1, 2, 11, slate[5]).rect(x + n, y - 1, 2, 11, slate[5]).rect(x, y, n, 9, '#0f2650').rect(x, y, n, 1, pale[3]); for (let i = 0; i * 5 < n - 3; i++) digit(l, x + 1 + i * 5, y + 2, (from + i * 3) % 10, i % 3 ? pale[4] : white); }, ink);

  // The works, from the back forwards.
  pipe([[92, 74], [112, 74]]); pipe([[128, 34], [150, 34], [150, 56]]); pipe([[178, 44], [160, 44], [160, 56]], slate); pipe([[178, 66], [204, 66]]);
  tower(196, 20, 8, 90, slate, []); tower(208, 28, 8, 90, slate, []);
  p.rect(196, 27, 8, 3, pale[5]).rect(196, 34, 8, 3, pale[5]).rect(208, 35, 8, 3, pale[5]).rect(208, 42, 8, 3, pale[5]);
  tower(110, 16, 17, 90, steel, [34, 58]);
  tower(174, 34, 12, 90, steel, [52, 72]);
  // The great round tank, with a counter on it.
  for (const x of [138, 150, 166]) part(p, (l) => l.rect(x, 80, 3, 10, slate[4]), ink);
  part(p, (l) => { l.oval(153, 70, 18, 16, steel[3]); l.each((c, x, y) => { const d = Math.hypot((x - 147) / 18, (y - 64) / 16); return d < 0.42 ? steel[5] : d < 0.85 ? steel[4] : d > 1.22 ? steel[1] : c; }); }, ink);
  part(p, (l) => l.rect(142, 66, 23, 9, '#0f2650'), slate[5]);
  [2, 7, 0, 6].forEach((n, i) => digit(p, 144 + i * 5, 68, n, white));
  p.rect(141, 57, 6, 1, white).rect(139, 58, 3, 1, white);

  // The funnel where the rough ones go in, and the first window.
  part(p, (l) => l.poly([[72, 48], [104, 48], [95, 64], [81, 64]], slate[4]).poly([[92, 48], [104, 48], [95, 64], [90, 64]], slate[2]).rect(70, 46, 36, 3, slate[6]).rect(82, 64, 12, 16, slate[3]).rect(82, 64, 3, 16, slate[5]), ink);
  part(p, (l) => l.rect(76, 80, 24, 10, slate[3]).rect(76, 80, 24, 1, slate[5]).rect(80, 83, 4, 4, warm).rect(87, 83, 4, 4, warm), ink);
  part(p, (l) => { digit(l, 75, 31, 2, pale[3], 3, 0, pale[5]); digit(l, 88, 37, 6, pale[4], 3, 1, white); }, ink);
  glass(97, 70, 11, 5);

  // The hall at the end, and its belt.
  part(p, (l) => l.rect(222, 44, 42, 46, slate[3]).poly([[222, 44], [232, 36], [232, 44], [242, 36], [242, 44], [252, 36], [252, 44], [262, 36], [262, 44]], slate[4]).rect(222, 44, 42, 1, slate[5]).rect(222, 44, 1, 46, slate[5]), ink);
  for (let i = 0; i < 4; i++) p.rect(227 + i * 9, 50, 6, 8, i === 2 ? slate[1] : warm).rect(227 + i * 9, 54, 6, 1, slate[2]);
  part(p, (l) => l.rect(228, 65, 40, 18, '#0f2650').rect(228, 65, 40, 2, slate[5]), ink);
  part(p, (l) => { l.rect(190, 83, 74, 4, slate[5]).rect(190, 85, 74, 2, slate[2]); for (let x = 192; x < 262; x += 6) l.rect(x, 85, 2, 2, pale[4]); }, ink);
  for (let i = 0; i < 13; i++) digit(p, 194 + i * 5, 76, (i + 1) % 10, white);
  part(p, (l) => l.rect(186, 72, 6, 18, slate[4]).rect(186, 72, 2, 18, slate[6]), ink);

  // The crane that unloads, with an 8 that did not want to come.
  part(p, (l) => { l.line([[72, 90], [66, 40]], steel[4], 2).line([[80, 90], [68, 40]], steel[3], 2); for (let y = 48; y < 90; y += 8) l.line([[67 + (y - 40) * 0.1, y], [68 + (y - 40) * 0.22, y + 6]], steel[5]); }, ink);
  part(p, (l) => l.line([[78, 34], [22, 12]], steel[4], 3).line([[70, 30], [22, 12]], steel[6]).rect(60, 32, 14, 12, steel[4]).rect(60, 32, 14, 2, steel[6]).rect(62, 36, 6, 5, warm), ink);
  p.line([[24, 13], [24, 32]], pale[3]);
  part(p, (l) => l.rect(21, 30, 7, 3, slate[5]).line([[21, 33], [16, 39], [18, 48]], slate[5], 2).line([[27, 33], [32, 39], [30, 48]], slate[5], 2), ink);
  part(p, (l) => digit(l, 20, 36, 8, pale[4], 3, 0, white), ink);

  // The barge and its load.
  for (const [x, y, n, turn, c] of [[9, 61, 2, 1, 1], [37, 61, 6, 1, 2], [-4, 65, 7, 1, 2], [53, 60, 9, 0, 1], [25, 60, 0, 0, 0], [12, 70, 4, 1, 0], [37, 70, 5, 1, 0], [1, 75, 6, 0, 1], [11, 80, 8, 1, 2], [27, 75, 3, 0, 1], [37, 80, 4, 1, 1], [53, 75, 2, 0, 0]]) part(p, (l) => digit(l, x, y, n, [pale[4], pale[3], steel[5]][c], 3, turn, [white, pale[4], pale[3]][c]), ink);
  p.rect(0, 105, 72, 2, '#0f2650');
  part(p, (l) => l.poly([[-4, 90], [66, 90], [60, 105], [-4, 105]], slate[3]).rect(-4, 90, 70, 2, slate[6]).poly([[-4, 101], [62, 101], [60, 105], [-4, 105]], slate[1]).rect(4, 95, 40, 1, slate[4]).oval(52, 96, 2, 2, ink), ink);

  // The night shift, not sure about this 7.
  const worker = (x, y, coat) => part(p, (l) => l.rect(x + 1, y + 11, 2, 6, ink).rect(x + 5, y + 11, 2, 6, ink).rect(x, y + 5, 8, 7, coat[4]).rect(x, y + 5, 2, 7, coat[5]).rect(x + 6, y + 5, 2, 7, coat[2]).rect(x + 1, y + 1, 6, 4, '#e6bfa4').rect(x, y - 2, 8, 3, warm).rect(x + 5, y + 2, 1, 1, ink), ink);
  worker(121, 73, pale); part(p, (l) => l.line([[128, 80], [133, 76]], pale[5], 2), ink); part(p, (l) => digit(l, 131, 61, 7, white, 3), ink);
  return p;
};
