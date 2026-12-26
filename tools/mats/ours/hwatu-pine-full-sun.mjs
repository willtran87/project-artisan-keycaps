// Our own: a crane at home in an old pine, on the first morning of January.
import { Pic, bands, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A crane feeding two chicks in an old pine over the sea, and a red sun rising behind a fishing boat.';

const cream = '#f4ecd8', tan = '#e7d9b2', sandy = '#d3c08a', olive = '#a9994a', moss = '#7d7738', dark = '#3a3a30', ink = '#23231d', red = '#d52232', deep = '#a3182a', coral = '#e8604f', white = '#fffdf6', grey = '#cfc8b4', bark = ['#3a2a24', '#5a3b2f', '#7d5440', '#a27555'];

export default (w, h) => {
  const p = new Pic(w, h, bands([tan, cream, cream, cream, '#f7e3c4', '#f3cfa8'], (x, y) => y / 78, { soft: 0.5 }));
  // Bands of cloud with round ends, as on the cards.
  const band = (x, y, n, r, c, edge) => { p.rect(x, y - r, n, r * 2 + 1, c).oval(x, y, r, r, c).oval(x + n, y, r, r, c); if (edge) p.rect(x, y + r, n, 1, edge).rect(x, y - r, n, 1, edge); };
  band(6, 14, 58, 3, tan, sandy); band(30, 20, 60, 3, tan, sandy); band(98, 34, 40, 2, tan, sandy); band(-10, 40, 26, 2, tan, sandy);

  // The sun, and a cloud that has got in front of it.
  p.oval(58, 53, 25, 25, red);
  p.oval(58, 53, 25, 25, (x, y) => (Math.hypot(x - 54, y - 49) > 25 ? deep : null));
  band(44, 60, 56, 3, cream, sandy); band(12, 67, 40, 2, cream, sandy);
  // Islands and the sea.
  for (const [a, n, high, c] of [[128, 60, 12, sandy], [100, 44, 7, '#dcca98'], [-6, 34, 9, sandy]]) for (let x = a; x < a + n; x++) { const t = (x - a) / n, y = Math.round(79 - high * Math.sin(Math.PI * t) ** 0.7 - 1.5 * Math.abs(Math.sin(x / 4))); p.rect(x, y, 1, 80 - y, c); }
  p.rect(0, 79, w, h, bands(['#dccf9e', sandy, '#bfae6a', olive], (x, y) => (y - 79) / 36, { soft: 0.6 })).rect(0, 79, w, 1, olive);
  for (let y = 80; y < 115; y += 2) { const n = 25 - (y - 80) * 0.35 + 5 * Math.sin(y * 1.7); p.rect(Math.round(58 - n + 3 * Math.sin(y * 0.9)), y, Math.round(n * 2), 1, y % 3 ? red : coral); }
  // Waves in little arches.
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const x = 4 + i * 26 + (j % 2) * 13, y = 86 + j * 8, r = 3 + j; if (Math.abs(x - 58) > 26 - j * 3 && x < 190) p.curve([[x - r * 1.6, y + 1], [x - r * 0.6, y - r * 0.4], [x + r * 0.6, y - r * 0.4], [x + r * 1.6, y + 1]], j < 2 ? olive : moss); }
  // The boat, out early.
  part(p, (l) => l.poly([[42, 87], [47, 91], [66, 91], [73, 85], [69, 95], [47, 95]], dark).rect(56, 70, 1, 21, dark).poly([[57, 71], [70, 74], [68, 86], [57, 86]], cream).line([[58, 76], [69, 78]], sandy).line([[58, 81], [68, 82]], sandy).oval(48, 86, 2, 2, dark).rect(46, 88, 4, 3, dark).poly([[44, 85], [48, 82], [52, 85]], olive), ink);

  // The cliff on the right.
  part(p, (l) => l.poly([[178, 116], [184, 107], [196, 103], [206, 97], [226, 94], [262, 90], [262, 116]], moss).poly([[196, 103], [206, 97], [226, 94], [262, 90], [262, 95], [228, 99], [210, 103]], olive).poly([[212, 116], [220, 103], [236, 108], [246, 100], [262, 104], [262, 116]], dark), ink);

  // The pine: one trunk with a bend in it, and boughs that reach out over the water.
  const trunk = part(p, (l) => {
    l.line(smooth([[252, 118], [246, 104], [236, 88], [224, 74], [226, 56], [240, 40], [238, 22], [226, 8], [230, -4]]), bark[2], [26, 19, 15, 14, 13, 11, 9, 7, 5]);
    l.line(smooth([[226, 72], [206, 70], [188, 73], [166, 67], [142, 70], [122, 64]]), bark[2], [11, 9, 8, 6, 4, 2]).line(smooth([[238, 36], [250, 32], [264, 36]]), bark[2], [7, 5, 4]).line(smooth([[234, 16], [214, 14], [196, 15], [174, 14]]), bark[2], [6, 5, 4, 2]);
  }, ink);
  const wood = trunk.layer().put(trunk);
  trunk.each((c, x, y) => (c === ink ? c : !wood.has(x + 3, y) || wood.get(x + 3, y) === ink || wood.get(x, y + 2) === ink ? bark[1] : wood.get(x - 2, y) === ink || wood.get(x, y - 2) === ink ? bark[3] : c)); p.put(trunk);
  for (const [x, y] of [[240, 96], [234, 88], [241, 90], [227, 79], [224, 70], [229, 64], [227, 57], [235, 50], [238, 42], [237, 33], [236, 26], [214, 70], [199, 72], [180, 70], [160, 68], [246, 102]]) p.curve([[x - 3, y + 1], [x, y - 1], [x + 2, y + 2]], bark[0]);

  // Needles, in fans that sit side by side on a bough.
  const fan = (x, y, r, c) => { part(p, (l) => { l.poly([[x - r, y], ...Array.from({ length: 13 }, (_, i) => [x - r * Math.cos((i / 12) * Math.PI), y - r * 0.9 * Math.sin((i / 12) * Math.PI)]), [x + r, y]], c[1]); for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; l.line([[x, y], [x - r * Math.cos(a), y - r * 0.9 * Math.sin(a)]], c[i < 5 ? 2 : 0]); } l.rect(x - 1, y - 1, 3, 2, red); }, ink); };
  const green = [dark, moss, olive], back = [dark, '#5d5a34', moss];
  const bough = (list) => { for (const [x, y, r] of list) fan(x, y - r * 0.45, r * 0.8, back); for (const [x, y, r] of list) { fan(x - r * 0.75, y + 1, r * 0.8, green); fan(x + r * 0.75, y + 2, r * 0.75, green); } };
  bough([[172, 15, 10], [198, 13, 11], [218, 10, 11], [240, 8, 12], [254, 34, 11]]);
  bough([[122, 64, 9], [144, 69, 9]]);

  // The nest.
  part(p, (l) => l.blob([[160, 62], [166, 72], [182, 75], [198, 72], [204, 62], [182, 65]], bark[2]), ink);
  for (let i = 0; i < 17; i++) { const x = 160 + i * 2.6, y = 64 + 4 * Math.sin((i / 16) * Math.PI); p.line([[x - 3, y + (i % 3)], [x + 4, y + 3 - (i % 4)]], [bark[3], sandy, bark[1]][i % 3]); }
  for (const [x, y, n] of [[163, 60, 0], [175, 61, 1]]) { part(p, (l) => l.oval(x, y + 4, 6, 5, sandy).oval(x + 1, y - 3, 4, 3.6, tan).poly([[x + 3, y - 6], [x + 6, y - 10 + n], [x + 9, y - 6 + n], [x + 4, y - 3]], olive).line([[x + 4, y - 4], [x + 7, y - 8 + n]], red, 2), ink); p.rect(x + 1, y - 4, 1, 2, ink).rect(x - 4, y + 2, 3, 1, tan).rect(x - 3, y + 6, 6, 1, olive); }

  // The crane, bending down to them with a fish.
  for (const [a, b, c] of [[212, 211, 208], [219, 221, 218]]) p.line([[a, 46], [b, 58], [c, 68]], ink, 3).line([[a, 46], [b, 58], [c, 68]], moss).line([[c - 4, 69], [c + 3, 69]], ink, 2);
  part(p, (l) => l.blob([[222, 33], [233, 33], [242, 42], [245, 55], [238, 51], [235, 56], [230, 50], [224, 48]], dark), ink); p.line([[231, 39], [240, 50]], olive).line([[228, 42], [235, 51]], olive);
  const body = part(p, (l) => l.line(smooth([[211, 38], [204, 29], [198, 24], [191, 26], [189, 34]]), white, [13, 8, 6, 5, 5]).oval(188.5, 37, 4, 4, white).blob([[203, 36], [209, 29], [221, 28], [232, 34], [234, 42], [223, 47], [210, 46]], white), ink);
  body.each((c, x, y) => { if (c === ink) return c; const under = y > 24.5 + Math.abs(x - 197) * 0.42 + (x < 193 ? 1.5 : 0); return x < 205 && y < 35 && under ? dark : y > 42 || (x > 227 && y > 37) ? grey : c; }); p.put(body);
  p.rect(186, 32, 4, 2, red).rect(185, 34, 3, 1, red).rect(185, 35, 2, 1, red).rect(188, 36, 2, 2, ink);
  part(p, (l) => l.poly([[185, 38], [188, 41], [181, 49]], olive), ink);
  part(p, (l) => l.oval(180, 49, 4, 1.4, grey).poly([[184, 49], [187, 46], [187, 52]], grey).line([[177, 50], [182, 50]], white), ink); p.dot(177, 48, ink);
  for (const [a, b] of [[[211, 34], [221, 40]], [[215, 31], [226, 38]], [[220, 30], [230, 36]]]) p.curve([a, [(a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2 - 1], b], grey);
  // Grass over the roots.
  part(p, (l) => l.poly([[222, 116], [230, 109], [244, 106], [262, 107], [262, 116]], moss).line([[230, 109], [244, 106], [262, 107]], olive, 2), ink);
  return p;
};
