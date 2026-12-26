// After William Morris's Strawberry Thief.
import { Pic, hash, shades, smooth } from './kit.mjs';

const blue = shades('#2f5f80'), green = shades('#9aa35c'), moss = shades('#6f8a52'), pale = shades('#d8d6bd'), pink = shades('#d8655f'), berry = shades('#c9343a'), gold = shades('#e8b85a'), cream = shades('#f2dfb2'), rust = shades('#b5713a');
const ground = blue[2], line = blue[0];
const { cos, sin, PI, atan2 } = Math;

/** Draw something on its own layer, with a dark line round it. */
const on = (p, draw, edge = line) => { const l = p.layer(); draw(l); if (edge) l.outline(edge); p.put(l); };
/** A plain pointed leaf from (x, y) towards `turn`: lit on its upper half, with a dark middle. */
function leaf(p, x, y, turn, long, wide, c = moss, vein = true) {
  const at = (a, b) => [x + a * cos(turn) - b * sin(turn), y + a * sin(turn) + b * cos(turn)], up = cos(turn) >= 0 ? -1 : 1;
  on(p, (l) => { l.blob([at(0, 0), at(long * 0.4, -wide / 2), at(long, 0), at(long * 0.4, wide / 2)], c[3]); l.blob([at(0, 0), at(long * 0.4, (up * wide) / 2), at(long, 0), at(long * 0.45, 0)], c[4]); if (vein) l.line([at(1, 0), at(long * 0.75, 0)], c[1]); });
}
/** A leaf cut into lobes, the kind Morris filled every gap with. `lobes` are their lengths from foot to tip. */
function frond(p, spine, lobes, c = pale, vein = blue[3], fat = 6) {
  const path = smooth(spine), n = lobes.length, at = (t) => { const i = Math.min(path.length - 2, Math.floor(t * (path.length - 1))), [a, b] = [path[i], path[i + 1]]; return [...b, atan2(b[1] - a[1], b[0] - a[0])]; };
  const l = p.layer(), veins = [];
  lobes.forEach((long, i) => { for (const side of [1, -1]) { const [x, y, d] = at((i + 0.35) / n), t = d + side, go = (k) => [x + long * k * cos(t) + 2 * k * cos(d), y + long * k * sin(t) + 2 * k * sin(d)]; l.line([go(0), go(0.6), go(1)], c[4], [3, fat, fat * 0.5]); veins.push([go(0), go(0.7)]); } });
  const [x, y, d] = at(1);
  l.line([at(0.7), [x + 3 * cos(d), y + 3 * sin(d)]], c[4], [fat, 1.4]);
  l.rim(() => c[5], () => c[3]); l.outline(line);
  for (const v of veins) l.line(v, vein);
  l.line(path, vein);
  p.put(l);
}

const tint = { p: pink[4], P: pink[5], d: pink[2], C: cream[4], c: rust[4], k: blue[1], y: gold[4], w: pale[5], s: pale[3], r: berry[4], R: berry[5], D: berry[2], g: green[4] };
/** Several little pictures typed side by side, with a space between them. */
const cut = (art) => { const rows = art.trim().split('\n').map((r) => r.trim().split(' ')); return rows[0].map((_, i) => rows.map((r) => r[i]).join('\n')); };
const [TULIP, BOWL, ROSE, BERRY, STAR, BUD] = cut(`
  ......p...... ..ppp...ppp.. ....ppp.... ..g.g.g.. .ww.ww. .pp.gg
  .p...ppp...p. .pPPPpkpPPPp. .ppdpPpdpp. .ggggggg. wwwkwww pPpgg.
  ppp.pPPPp.ppp .pPPpkykpPPp. pPPpdCdpPPp .RRggrrD. wwkykww pppggg
  pPpdpPPPpdpPp ppPpkykykpPpp pPCCkkkCCPp RrryrryrD .kyyyk. pPpgg.
  pPpdPPCPPdpPp pPpCCkykCCpPp pppdkykdppp RryrryrrD wwkykww .pp.gg
  pPdPPCCCPPdPp pPpCCCCCCCpPp .dddkkkddd. .rrryrrD. sswkwss ......
  pPdPCCCCCPdPp pPppCCCCCppPp ..pCCdCCp.. .DryrryD. .ss.ss. ......
  pPdPCCcCCPdPp .ppdpppppdpp. ..pPCdCPp.. ..Drrr... ....... ......
  ppdCCcCcCCdpp .ppPdddddPpp. ..ppp.ppp.. ...DD.... ....... ......
  .pdCCCcCCCdp. ..ppPPPPPpp.. ........... ......... ....... ......
  .ppdCCCCCdpp. ....ppppp.... ........... ......... ....... ......
  ..ppdCCCdpp.. ............. ........... ......... ....... ......
  ....ddddd.... ............. ........... ......... ....... ......`);
const set = (p, x, y, art) => on(p, (l) => l.stamp(x, y, art, tint));
const speckle = (x, y) => y % 2 === 0 && (x + y) % 4 === 0;

/** The thrush, facing left with its throat up. */
function thrush(p, x, y) {
  const o = (list) => list.map(([a, b]) => [x + a, y + b]);
  on(p, (l) => l.line(o([[14, 23], [9, 26], [2, 26]]), pink[4]).line(o([[19, 23], [14, 29], [7, 29]]), pink[4]).line(o([[14, 29], [16, 32]]), pink[4]));
  on(p, (l) => l.poly(o([[23, 15], [28, 20], [34, 28], [32, 31], [30, 30], [21, 22]]), rust[4]).line(o([[26, 20], [32, 28]]), gold[4]).line(o([[23, 21], [30, 29]]), rust[2]));
  const body = p.layer();
  body.blob(o([[2, 1], [5, -1], [9, 0], [11, 5], [17, 9], [25, 17], [28, 21], [23, 24], [15, 24.5], [7, 21], [1, 15], [-1, 9], [0.5, 4]]), cream[4]);
  body.each((c, i, j) => (j - y > 4 && speckle(i, j) ? rust[3] : c));
  body.rim(null, () => gold[3]);
  body.curve(o([[5, -1], [9, 0], [10.5, 4], [12, 8]]), pink[4], 2.6);
  body.stamp(x - 4, y, '.yyyyy\nyyyyy.\n..yyy.', tint);
  body.outline(line);
  p.put(body);
  on(p, (l) => { l.blob(o([[9, 9], [12, 8], [18, 10.5], [26, 17], [31, 23], [21, 20.5], [14, 18], [10, 14]]), pink[3]); l.blob(o([[12, 9.5], [17, 11], [21, 15], [16, 15], [13, 12.5]]), gold[4]); l.rim((c) => (c === gold[4] ? gold[5] : pink[4]), () => pink[2]); for (const [a, b] of [[14, 16], [18, 16], [21, 18]]) l.line(o([[a, b], [a + 5, b + 2]]), pink[1]); }, pink[0]);
  p.dots(o([[-2, 1], [-1, 1], [-3, 1]]), gold[2]).dots(o([[4, 2], [5, 2], [4, 3], [5, 3]]), line).dots(o([[4, 2]]), cream[6]);
}

/** Half a repeat of the cloth, from the big flower (x = 56) to the urn (x = 115). The other half is its mirror image. */
function half(w, h) {
  const p = new Pic(w, h, ground);
  // Small leaves in the dark, only a little lighter than the ground.
  for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const t = hash(i, j, 0, 7) * 6, x = 54 + i * 8 + (j % 2) * 4, y = 3 + j * 10; p.curve([[x, y], [x + 3 + cos(t) * 2, y + sin(t) * 2], [x + cos(t) * 6, y + sin(t) * 6]], blue[3], [1, 2.4, 1]); }

  // Pale lobed leaves.
  frond(p, [[112, 12], [108, 6], [104, -4]], [5, 6]);
  frond(p, [[72, 29], [80, 25], [90, 22], [99, 21]], [3, 5, 6, 4]);
  frond(p, [[94, 78], [86, 82], [78, 85], [73, 87]], [4, 5, 5]);
  frond(p, [[95, 82], [101, 88], [105, 98]], [6, 7, 5]);
  frond(p, [[53, 80], [60, 76], [69, 69]], [5, 6, 4]);
  on(p, (l) => l.blob([[115, 65], [119, 69], [119, 74], [115, 80], [111, 74], [111, 69]], pale[4]).rim(() => pale[5], () => pale[3]).line([[115, 68], [115, 79]], blue[3]).line([[115, 76], [118, 72]], blue[3]).line([[115, 72], [117, 69]], blue[3]));
  // Green ones.
  frond(p, [[104, 41], [104, 33], [104, 25]], [6, 7, 5], green, green[1], 4.4);
  frond(p, [[115, 65], [115, 55], [115, 45], [115, 33]], [7, 10, 9, 7, 5], green, green[1], 4.4);
  for (const [x, y, t, l, d] of [[60, 28, -0.4, 15, 6], [61, 25, 0.2, 15, 6], [66, 15, -0.2, 16, 7], [70, 36, -0.4, 11, 7], [70, 38, 0.6, 11, 7], [84, 42, 1.2, 7, 4], [92, 46, -1.9, 9, 4], [92, 48, 1.4, 9, 4], [68, 66, 0.3, 9, 4], [71, 75, -0.6, 9, 4], [106, 15, -0.6, 8, 4], [106, 21, 2.8, 8, 4], [97, 56, 0.2, 9, 4], [97, 57, 1.0, 9, 4]]) leaf(p, x, y, t, l, d);
  // The green stem under the big flower.
  leaf(p, 57, 98, -0.95, 27, 7); leaf(p, 57, 114, -0.6, 16, 7); leaf(p, 92, 81, 1.5, 17, 5); leaf(p, 56, 112, -PI / 2, 24, 5);

  // Red and yellow tendrils.
  for (const c of [[[72, 45], [78, 43], [85, 46]], [[74, 54], [77, 49], [84, 48]], [[88, 48], [90, 54], [87, 58]], [[102, 71], [101, 65], [97, 61]], [[104, 71], [105, 67], [109, 65]], [[82, 17], [80, 23], [71, 27]], [[83, 15], [85, 11], [91, 10]], [[60, 13], [62, 18], [59, 25]]]) on(p, (l) => l.curve(c, pink[4], 1.8));
  for (const [x, y, t] of [[82, 105, 2.7], [79, 110, 0.2], [88, 106, -0.5], [92, 110, 2.7], [94, 110, -1.1], [99, 110, 0.7], [102, 109, -1.1], [85, 91, 2.2], [88, 92, 1.9]]) leaf(p, x, y, t, 7, 3, pale, false);
  for (const c of [[[93, 97], [88, 101], [80, 102]], [[84, 102], [80, 108], [78, 116]], [[86, 102], [90, 108], [97, 111], [106, 108]], [[92, 92], [84, 91]]]) on(p, (l) => l.curve(c, gold[4]));

  // The big flower.
  on(p, (l) => { for (const [a, b, c, d] of [[62, 66, 57, 60], [68, 63, 60, 58]]) l.line([[c, d], [a, b]], pink[4], [2, 5, 1]).line([[c + 1, d + 1], [a - 1, b - 1]], cream[4], [1, 2, 1]); });
  on(p, (l) => { l.blob([[59, 57], [62, 49], [66, 46], [73, 46], [69, 52], [65, 57]], pink[4]); l.curve([[61, 56], [65, 50], [71, 47]], cream[4], [1, 2.4, 1]); l.curve([[63, 56], [67, 52], [71, 48]], pink[2]); });
  on(p, (l) => { l.blob([[50, 56], [49, 44], [52, 45], [54, 42], [56, 40], [58, 42], [60, 45], [63, 44], [62, 56], [56, 60]], pink[4]); l.rim(() => pink[5], () => pink[2]); l.line([[60, 46], [59, 49]], pink[2]); l.blob([[52, 57], [53, 51], [56, 47], [59, 51], [60, 57], [56, 59]], gold[4]); l.blob([[53, 57], [54, 53], [56, 50], [58, 53], [59, 57], [56, 58]], cream[4]); l.line([[56, 51], [56, 55]], pink[1]); l.dots([[58, 54], [58, 55]], pink[2]); });
  on(p, (l) => l.line([[57, 40], [59, 30]], pale[4], [1, 3]).line([[60, 41], [67, 32]], pale[4], [1, 3]).rim(() => pale[5], () => pale[3]));
  // The sunflowers under the birds.
  on(p, (l) => { for (let i = 0; i < 11; i++) { const t = (i * 2 * PI) / 11; l.line([[71 + 3 * cos(t), 96 + 3 * sin(t)], [71 + 9 * cos(t), 96 + 8.6 * sin(t)]], pink[4], [2, 4, 1]); } l.rim(() => pink[5], () => pink[2]); l.oval(71, 96, 5.6, 5.4, cream[4]); for (let i = 0; i < 11; i++) { const t = ((i + 0.5) * 2 * PI) / 11; l.line([[71 + 5 * cos(t), 96 + 5 * sin(t)], [71 + 7 * cos(t), 96 + 7 * sin(t)]], pink[2]); } l.oval(71, 96, 3.6, 3.4, blue[3]); l.each((c, x, y) => (c === blue[3] && (x + y) % 2 === 0 ? gold[4] : c)); });
  // The striped tulip, and the brown flower with its curls.
  on(p, (l) => { for (const [x, y] of [[94, 9], [98, 8], [102, 9], [105, 12]]) l.line([[99, 19], [x, y]], gold[4], [3, 4.4, 1]); for (const [x, y] of [[95, 13], [98, 12], [102, 13]]) l.line([[99, 19], [x, y]], pink[4], [2, 1.6]); l.rim(() => gold[5]); });
  on(p, (l) => l.curve([[56, 18], [60, 16], [64, 20]], gold[4])); 
  for (const x of [62, 56]) on(p, (l) => l.line([[56, 27], [x === 56 ? 56 : 60, 24], [x, 18]], rust[4], [3, 5, 1]).line([[56, 27], [x === 56 ? 56 : 59, 23]], cream[4], [3, 1]));
  // The other flowers.
  set(p, 86, 28, ROSE); set(p, 94, 43, ROSE); set(p, 63, 34, STAR); set(p, 83, 35, STAR); set(p, 70, 53, STAR); set(p, 91, 57, BUD); set(p, 71, 65, BUD); set(p, 102, 60, BUD); set(p, 95, 100, BUD); set(p, 108, 105, BUD); set(p, 72, 107, BUD);
  set(p, 109, 18, BOWL); set(p, 109, 90, TULIP); set(p, 93, -1, BERRY); set(p, 58, 5, BERRY);
  on(p, (l) => l.rect(111, 84, 9, 2, gold[4]).rect(112, 86, 7, 1, gold[3]).rect(114, 87, 3, 1, gold[4]).line([[115, 83], [115, 80]], pink[4]));
  on(p, (l) => l.oval(56, 82, 3, 2.6, gold[4]).oval(56, 82, 1, 1, blue[2]));

  // The birds: one whole, and the belly and feet of the one above.
  thrush(p, 79, 52);
  on(p, (l) => l.line([[68, 9], [72, 17], [79, 20]], gold[4]).line([[72, 17], [79, 18]], gold[4]).line([[81, 12], [84, 16], [92, 17]], gold[4]).line([[84, 16], [91, 15]], gold[4]));
  on(p, (l) => { l.blob([[62, -6], [66, 6], [72, 10], [80, 11.5], [87, 9], [92, 3], [95, -8]], cream[4]); l.each((c, x, y) => (speckle(x, y) ? rust[3] : c)); l.rim(null, () => gold[3]); const wing = l.layer(); wing.blob([[66, -9], [68, 1], [74, 5], [84, 6], [87, -9]], blue[4]); for (const x of [64, 69, 74, 79]) wing.line([[x, -3], [x + 9, 6]], pale[4], 1.8); wing.outline(line); l.put(wing); });
  return p;
}

export default (w, h) => {
  const tile = half(w, h), p = new Pic(w, h, ground);
  return p.all((x, y) => { const d = (((x - 56) % 118) + 118) % 118; return tile.get(56 + Math.min(d, 118 - d), y); });
};
