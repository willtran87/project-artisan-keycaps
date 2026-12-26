// Our own: a dhow coming home in the evening, with dolphins for company.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A wooden dhow under a big slanted sail, dolphins beside it, and a white town below an old fort.';

const ink = '#0c1729', navy = '#152540', sea = '#2b4a6b', teal = '#518697', mist = '#5fa8af', aqua = '#7dcec9', pale = '#b7e4d8', cream = '#f4ead2', sun = '#f6c98a', wood = shades('#8a5238'), cloth = ['#a9b9b4', '#d3cdb8', cream, '#fffaf0'];

export default (w, h) => {
  const p = new Pic(w, h, bands([sea, '#3f6c84', teal, mist, aqua, pale, '#e6e6c4'], (x, y) => y / 62, { soft: 0.5 }));
  stars(p, 26, [pale, cream, aqua], 8, (x, y) => y < 18);
  // A new moon, and long thin clouds with the last sun on them.
  p.oval(28, 15, 7, 7, cream).oval(31, 13, 6.4, 6.4, (x, y) => (y < 9 ? sea : y < 18 ? '#3f6c84' : teal));
  for (const [x, y, n] of [[52, 27, 52], [66, 25, 26], [2, 37, 40], [118, 33, 30], [104, 14, 40], [112, 12, 18], [222, 30, 44]]) p.rect(x, y, n, 2, mix(p.get(x, y) ?? mist, cream, 0.4)).rect(x + 4, y + 2, n - 10, 1, sun);

  // Bare mountains, two rows of them.
  const ridge = (at, c, lit, seed) => { let was = 99; for (let x = 0; x < w; x++) { const y = Math.round(at(x) + 5 * Math.abs(Math.sin(x / 8.5 + seed)) + 2 * Math.abs(Math.sin(x / 3.7 + seed))); p.rect(x, y, 1, 66 - y, c).rect(x, y, 1, y < was ? 5 : 1, lit); was = y; } };
  ridge((x) => 42 - 11 * Math.exp(-(((x - 92) / 40) ** 2)) - 7 * Math.exp(-(((x - 235) / 34) ** 2)), '#6fb3b1', '#8fcbc0', 1);
  ridge((x) => 53 - 13 * Math.exp(-(((x - 62) / 22) ** 2)) - 5 * Math.exp(-(((x - 140) / 26) ** 2)), teal, '#6a9ca4', 5);

  // The fort on its rock.
  p.poly([[26, 66], [34, 54], [41, 50], [44, 44], [60, 42], [80, 46], [86, 53], [94, 58], [100, 66]], '#467f8c').poly([[26, 66], [34, 54], [41, 50], [44, 45], [56, 46], [50, 56], [40, 66]], teal).line([[60, 48], [64, 56]], sea).line([[72, 50], [78, 58]], sea);
  part(p, (l) => { l.rect(48, 33, 26, 12, cloth[1]); for (let x = 48; x < 74; x += 4) l.rect(x, 31, 2, 2, cloth[1]); for (const [x, y] of [[43, 28], [71, 30]]) { l.rect(x, y, 9, 18, cream).rect(x + 6, y, 3, 18, cloth[1]); for (let i = 0; i < 9; i += 4) l.rect(x + i, y - 2, 2, 2, cream); l.rect(x + 3, y + 5, 2, 3, sea); } l.rect(58, 38, 5, 7, sea).rect(47, 20, 1, 7, sea); l.poly([[48, 20], [54, 22], [48, 24]], aqua); }, sea);
  // The town along the water: flat roofs, a dome, wind towers and palms.
  const house = (x, n, high, k = 0) => { p.rect(x, 66 - high, n, high, k ? cloth[1] : cream).rect(x + n - 2, 66 - high, 2, high, cloth[0]).rect(x, 66 - high, n, 1, cloth[3]); for (let i = 2; i < n - 3; i += 4) for (let j = 4; j < high - 3; j += 5) p.rect(x + i, 66 - high + j, 2, 2, hash(i, j, x, 1) > 0.55 ? sun : sea); };
  for (const [x, n, y, k] of [[2, 12, 11, 1], [13, 9, 15, 0], [22, 14, 9, 0], [36, 10, 13, 1], [46, 15, 10, 0], [61, 9, 16, 0], [70, 13, 9, 1], [83, 10, 13, 0], [93, 15, 10, 0], [108, 9, 15, 1], [117, 14, 9, 0], [131, 9, 12, 1], [140, 12, 8, 0], [246, 14, 9, 1]]) house(x, n, y, k);
  p.oval(29, 57, 6, 5, cloth[3]).oval(31, 58, 4, 4, cloth[1]).rect(22, 58, 14, 8, cream).rect(29, 49, 1, 3, sea).rect(27, 61, 4, 5, sea);
  for (const x of [98, 119]) { p.rect(x, 47, 7, 10, cream).rect(x + 5, 47, 2, 10, cloth[0]).rect(x - 1, 46, 9, 1, cloth[3]); for (const i of [1, 3]) p.rect(x + i, 49, 1, 5, sea); }
  for (const [x, y, n] of [[19, 66, 15], [56, 66, 17], [79, 66, 14], [113, 66, 16], [154, 66, 13]]) { p.curve([[x, y], [x + 1, y - n * 0.5], [x, y - n]], wood[2]); for (const [a, b] of [[-5, 2], [-4, -2], [5, 2], [4, -2], [0, -4]]) p.curve([[x, y - n], [x + a * 0.6, y - n + b * 0.4 - 1], [x + a, y - n + b + 1]], '#27566a'); }

  // The sea, darker towards us.
  p.rect(0, 66, w, h, bands([teal, '#3f6c84', sea, '#223a5a', navy, navy], (x, y) => (y - 66) / 49, { soft: 0.6 })).rect(0, 66, w, 1, '#3f6c84');
  for (let i = 0; i < 30; i++) { const x = Math.round(hash(i, 4, 2, 2) * 150); p.rect(x, 68 + (i % 4) * 2, 3 + (i % 3) * 3, 1, i % 2 ? cloth[1] : aqua); }
  glints(p, 74, 113, [teal, mist, '#3f6c84', aqua], 5, { n: 95 });

  // Its picture in the water, then the dhow.
  for (let y = 98; y < 114; y++) { const n = 46 - (y - 98) * 1.6; for (let x = Math.round(196 - n); x < 196 + n; x++) if ((y * 5 + Math.floor(x / 9)) % 4) p.dot(x, y, y < 104 ? '#1c2036' : '#1a2c49'); }
  // The far side of the rigging, and the small sail at the back.
  p.line([[189, 80], [183, 10]], ink, 3).line([[189, 80], [183, 10]], wood[3]);
  p.line([[233, 72], [230, 32]], ink, 3).line([[233, 72], [230, 32]], wood[3]);
  const sail = (points, seams) => part(p, (l) => { l.poly(points, cloth[2]); l.each((c, x, y) => { const t = seams(x, y); return t > 0.86 ? cloth[0] : t > 0.58 ? cloth[1] : t < 0.16 ? cloth[3] : c; }); }, ink);
  sail([[210, 64], [247, 21], ...smooth([[246, 22], [254, 44], [252, 66]]), ...smooth([[252, 66], [232, 67], [211, 62]])], (x, y) => (x - 211 + (y - 62) * 0.55) / 44);
  p.line([[208, 66], [248, 19]], ink, 3).line([[208, 66], [248, 19]], wood[4]);
  sail([[133, 74], [214, 4], ...smooth([[213, 4], [226, 34], [222, 70]]), ...smooth([[222, 70], [180, 76], [135, 71]])], (x, y) => (x - 135 + (y - 71) * 0.62) / 90);
  for (const [a, b] of [[[158, 49], [166, 74]], [[176, 33], [190, 74]], [[194, 18], [208, 72]]]) p.curve([a, [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2], b], '#c0bca8');
  p.line([[130, 76], [217, 1]], ink, 4).line([[130, 76], [217, 1]], wood[4], 2);
  p.line([[222, 70], [236, 80]], ink).line([[183, 11], [142, 80]], ink);
  // Two sailors and the man at the tiller.
  for (const [x, y, c] of [[162, 77, cream], [172, 78, aqua], [240, 66, cream]]) part(p, (l) => l.rect(x, y, 5, 8, c).rect(x + 3, y, 2, 8, cloth[0]).rect(x + 1, y - 4, 3, 4, '#7d4a35').rect(x, y - 5, 5, 2, cream), ink);
  const hull = part(p, (l) => l.poly([...smooth([[120, 72], [138, 80], [170, 86], [206, 85], [232, 78], [252, 70]]), ...smooth([[252, 70], [250, 84], [240, 97]]), ...smooth([[240, 97], [196, 101], [156, 97]]), ...smooth([[156, 97], [138, 87], [120, 72]])], wood[3]), ink);
  hull.each((c, x, y) => { if (c === ink) return c; const top = x < 206 ? 72 + 14.5 * Math.sin(Math.min(1, (x - 120) / 62) * Math.PI / 2) : 85.5 - ((x - 206) / 46) ** 1.3 * 15.5, d = y - top; return d < 1 ? wood[6] : d < 3 ? wood[4] : d < 5 ? aqua : d < 6 ? cream : Math.floor(d) % 4 === 1 ? wood[1] : d > 14 ? wood[2] : c; });
  p.put(hull);
  part(p, (l) => l.line([[120, 72], [113, 66]], wood[4], 2), ink);
  for (const x of [232, 239]) p.rect(x, 85, 4, 4, ink).rect(x + 1, 86, 2, 2, sun);
  p.curve([[126, 99], [150, 101], [190, 104], [240, 101], [260, 103]], aqua).curve([[134, 97], [140, 95], [146, 98], [156, 100]], cream, [1, 3, 1]).rect(238, 99, 14, 1, cream);

  // The dolphins.
  const dolphin = (x, y, s, turn) => {
    const q = (a, b) => [x + s * (a * Math.cos(turn) - b * Math.sin(turn)), y + s * (a * Math.sin(turn) + b * Math.cos(turn))], Q = (l) => l.map(([a, b]) => q(a, b));
    const l = part(p, (d) => { d.poly(Q([[-1, -7], [5, -15], [8, -5]]), '#3f6c84').poly(Q([[-20, 4], [-30, 0], [-27, 7], [-31, 14], [-20, 9]]), '#3f6c84'); d.blob(Q([[25, 5], [17, 0], [12, -5], [0, -7], [-12, -3], [-22, 5], [-20, 8], [-8, 6], [4, 7], [14, 7], [18, 6]]), teal); d.poly(Q([[4, 5], [-2, 15], [9, 7]]), '#3f6c84'); }, ink);
    l.each((c, u, v) => { const a = ((u - x) * Math.cos(turn) + (v - y) * Math.sin(turn)) / s, b = ((v - y) * Math.cos(turn) - (u - x) * Math.sin(turn)) / s; return c !== teal ? c : b > 2.6 + a * 0.05 + (a < -6 ? (-a - 6) * 0.35 : 0) ? pale : b < -3 + (a < 0 ? -a * 0.38 : a > 8 ? (a - 8) * 0.5 : 0) ? '#3f6c84' : c; }); p.put(l);
    p.rect(...q(14, 0).map(Math.round), 1, 2, ink).line(Q([[24, 5], [17, 4]]), ink);
  };
  dolphin(40, 82, 1.05, -0.35); dolphin(88, 91, 0.85, 0.3);
  for (const [x, y, n] of [[14, 100, 15], [109, 103, 12]]) p.oval(x, y, n, 2, cream).oval(x + 1, y + 1, n * 0.7, 1, aqua).rect(x - 9, y - 6, 2, 2, cream).rect(x + 7, y - 7, 2, 2, cream).rect(x - 3, y - 8, 1, 2, cream).rect(x + 12, y - 4, 1, 1, cream);
  return p;
};
