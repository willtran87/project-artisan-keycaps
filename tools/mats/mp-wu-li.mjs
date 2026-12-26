// After Wu Li's Whiling Away the Summer.
import { Pic, hash, smooth } from './kit.mjs';

const { floor, max, min, round } = Math;
// Ink on paper: the bare paper, four washes of grey, and the full black.
const paper = '#efe7d2', tint = '#e0d7c0', pale = '#c9c0ae', grey = '#a29a90', mid = '#777173', deep = '#4d4955', line = '#292633';

export default (w, h) => {
  const p = new Pic(w, h, paper);
  const mix2 = (A, B, t) => A.map((a, i) => [a[0] + (B[i][0] - a[0]) * t, a[1] + (B[i][1] - a[1]) * t]);
  const within = (l) => ({ only: (x, y) => l.has(x, y) });
  /** The strokes that give a rock its roundness: lines between two guides, each broken in a different place. */
  const fibres = (l, A, B, n, c) => { const m = p.layer(); for (let i = 0; i < n; i++) { const path = smooth(mix2(A, B, (i + 0.5) / n)), k = path.length, s = [0.04, 0.3, 0.14, 0.42][i % 4], cuts = [[s, s + 0.42], [s + 0.5, s + 0.62]]; for (const [a, b] of cuts) m.line(path.slice(floor(a * k), floor(min(0.98, b) * k)), c); } l.put(m, 0, 0, within(l)); };
  /** A rock: paper inside, a wash along its shaded side, strokes, and an ink line round it. */
  const rock = (points, guides = [], { fill = paper, wash = tint, stroke = grey, edge = line, deepness = 5, creases = [] } = {}) => {
    const l = p.layer().blob(points, fill), was = p.layer().put(l);
    l.each((c, x, y) => (y + deepness < h && (!was.has(x + deepness, y + 1) || !was.has(x + 1, y + deepness - 1)) ? wash : c));
    for (const [A, B, n, c = stroke] of guides) fibres(l, A, B, n, c);
    const m = p.layer(); for (const [c, k = line] of creases) m.curve(c, k); l.put(m, 0, 0, within(l));
    p.put(l.outline(edge));
  };
  /** Moss: a row of short black dabs along a ridge. */
  const moss = (points, gap = 3) => smooth(points).forEach(([x, y], i) => { if (i % gap === 0) p.rect(round(x), round(y) - 1, 1, 2, line); });
  const marks = { leaf: [[0, 1], [1, 0], [2, 0]], needle: [[0, 0], [1, 0], [2, 0]], dab: [[0, 0], [1, 0], [0, 1], [1, 1]], fall: [[0, 0], [0, 1], [0, 2]], slant: [[2, 0], [1, 1], [0, 2]] };
  /** Bamboo: sprigs of thin leaves, spreading down or up by turns. */
  const bamboo = (list, c) => list.forEach(([x, y], i) => p.stamp(x - 3, y - 2, i % 3 === 1 ? 'x..x..x\n.x.x.x.\n..xxx..\n...x...' : i % 3 ? '..x....\n.xx.xx.\nx.xx..x\n..x.x..' : '...x...\n..xxx..\n.x.x.x.\nx..x..x', { x: c }));
  /** Repeated marks in staggered rows, kept inside a layer. */
  const fill = (l, kind, c, dx, dy) => { const m = p.layer(); for (let j = 0, y = -2; y < h; j++, y += dy) for (let x = -2 + (j % 2) * (dx / 2); x < w; x += dx) { const at = marks[kind].map(([a, b]) => [round(x) + a, y + b]); if (at.every(([a, b]) => l.has(a, b))) m.dots(at, c); } return l.put(m); };
  /** The head of a leafy tree: puffs of wash, each with its shaded side, its own rows of leaf marks and a dark lower edge. */
  const crown = (puffs, { wash = tint, shade = pale, c = mid, kind = 'leaf', edge = mid, dx = 5, dy = 3 } = {}) => {
    const all = p.layer();
    for (const [x, y, a, b] of puffs) { const l = p.layer().oval(x, y, a, b, shade), lit = p.layer().oval(x - 1.4, y - 1.2, a - 0.8, b - 0.8, wash); l.put(lit, 0, 0, within(l)); fill(l, kind, c, dx, dy); all.put(p.layer().put(l).outline(edge), 0, 0, { only: (u, v) => all.has(u, v) }).put(l); }
    p.put(all.outline(edge));
  };
  /** A fir, in steps that widen downwards. */
  const fir = (x, y, tall, c, trunk = null) => { for (let i = 0; i < tall; i++) { const r = min(1 + floor(i / 4) + (i % 4), 2 + tall / 3); p.rect(x - round(r / 1.4), y + i, round(r / 1.4) * 2 + 1, 1, c); } if (trunk) p.rect(x, y + 3, 1, tall, trunk); };

  // Mist, drawn as thin curling lines, and hills so far off that they have no edge.
  for (const c of [[[2, 6], [8, 5], [13, 9], [20, 8]], [[4, 14], [12, 13], [17, 16], [24, 15]], [[0, 22], [10, 20], [16, 23], [27, 21]], [[6, 29], [14, 27], [24, 29]], [[62, 25], [70, 23], [76, 26], [88, 24]], [[60, 32], [66, 31], [70, 33]], [[74, 29], [82, 28], [90, 31]]]) p.curve(c, pale);
  for (const [points, d] of [[[[146, 24], [150, 18], [156, 16], [160, 10], [164, 8], [170, 11], [178, 14], [190, 15], [178, 17], [166, 18], [172, 23], [160, 25]], pale], [[[36, 10], [44, 2], [56, -2], [104, -4], [116, 6], [106, 26], [96, 23], [84, 16], [70, 12], [54, 8]], pale],
    [[[60, 17], [66, 14], [74, 17], [84, 20], [92, 27], [84, 26], [74, 22], [64, 21]], grey], [[[0, 16], [10, 20], [20, 25], [12, 27], [-2, 24]], pale]]) p.put(fill(p.layer().blob(points, tint), 'fall', d, 4, 4));

  // The wood on the hill in the middle: grey firs behind, leafy trees before them.
  for (const [x, y, t] of [[64, 4, 10], [72, 6, 11], [80, 8, 12], [88, 10, 13], [96, 13, 13], [101, 6, 18], [109, 1, 22], [117, 2, 20]]) fir(x, y, t, pale);
  for (const [x, y, t, c = grey, d] of [[132, 13, 16], [139, 10, 22], [146, 17, 16], [152, 22, 16], [157, 24, 16, pale, mid], [163, 28, 14, pale, mid], [171, 35, 10, pale, mid], [178, 40, 9], [182, 42, 8], [187, 43, 8]]) fir(x, y, t, c, d);
  crown([[78, 36, 7, 5], [96, 36, 7, 6], [86, 39, 8, 6]], { wash: tint, c: grey, kind: 'needle', dx: 6, dy: 3, edge: grey }); fir(87, 26, 14, mid, deep);
  const trunk = (points, wide = 2) => p.curve(points, deep, wide);
  crown([[106, 24, 6, 6], [104, 32, 6, 6], [110, 34, 5, 4]], { c: deep }); trunk([[106, 22], [106, 32], [107, 43]]);
  crown([[134, 31, 9, 6], [144, 30, 8, 6], [150, 34, 5, 6]], { c: mid }); trunk([[136, 32], [134, 36], [137, 40]]); trunk([[146, 30], [144, 35], [147, 40]]);
  crown([[122, 14, 7, 6], [116, 20, 6, 5], [127, 21, 7, 5], [120, 26, 8, 5]], { c: deep }); trunk([[122, 14], [123, 24], [123, 37]]); trunk([[116, 21], [118, 28], [119, 37]]);
  // The bare yard, with a wattle fence round the back of it.
  const fence = p.layer().poly([[97, 57], [108, 46], [116, 38], [132, 36], [136, 39], [119, 42], [110, 50], [100, 61]], tint); fence.each((c, x, y) => ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0 ? grey : c)); p.put(fence.outline(mid));
  for (const [x, y, n] of [[112, 56, 10], [106, 63, 14], [118, 68, 8], [114, 74, 12], [128, 78, 9], [120, 81, 10]]) p.rect(x, y, n, 1, pale);

  /** A thatched roof, from its four corners: ridge left, ridge right, eaves right, eaves left. Straw lines run down it. */
  const roof = ([a, b, c, d], every = 4) => {
    const l = p.layer().poly([a, b, c, d], tint), n = round(max(b[0] - a[0], c[0] - d[0]) / every), to = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
    for (let i = 1; i < n; i++) { const from = to(a, b, i / n), till = to(d, c, i / n); l.line([to(from, till, i % 2 ? 0 : 0.3), to(from, till, i % 2 ? 0.7 : 1)], grey); }
    l.each((v, x, y) => (!l.has(x, y + 1) ? mid : v)); p.put(l.outline(line));
  };
  const posts = (list) => { for (const [x, y, n, wide = 1] of list) p.rect(x, y, wide, n, deep); };
  // Two open halls behind, and the gatehouse by the rocks.
  p.poly([[119, 48], [150, 47], [150, 58], [119, 58]], paper); posts([[120, 48, 10], [126, 48, 10], [134, 49, 8], [146, 47, 8]]); p.line([[119, 58], [128, 58]], mid).rect(121, 54, 5, 1, mid);
  roof([[129, 38], [148, 41], [140, 48], [117, 47]]); roof([[147, 41], [149, 41], [154, 46], [141, 48]]);
  p.poly([[127, 58], [152, 60], [152, 75], [127, 69]], paper); posts([[127, 59, 11], [134, 60, 11], [145, 61, 13]]); p.line([[127, 70], [152, 75]], deep).line([[128, 66], [145, 70]], mid).rect(136, 62, 8, 1, mid);
  roof([[138, 50], [156, 53], [152, 61], [125, 58]]);
  p.poly([[72, 59], [86, 53], [98, 58], [98, 69], [84, 66]], paper).line([[70, 60], [84, 59]], deep).line([[98, 58], [98, 69]], deep).line([[84, 59], [84, 66]], deep).rect(90, 60, 4, 8, mid).rect(91, 60, 2, 8, grey);
  p.line([[78, 58], [86, 53], [89, 60]], deep); roof([[86, 52], [94, 49], [102, 58], [90, 60]], 3);

  // The rocks. The great leaning one on the left comes first, in three folds.
  for (const [x, y, t] of [[44, 0, 9], [50, -3, 12], [57, 2, 14], [63, 8, 16]]) fir(x, y, t, pale);
  p.put(fill(p.layer().blob([[-4, 32], [8, 31], [17, 35], [22, 38], [14, 48], [8, 58], [8, 72], [-4, 74]], tint), 'slant', pale, 8, 6));
  bamboo([[3, 40], [9, 43], [2, 47], [7, 49], [3, 55], [1, 62]], deep);
  rock([[8, 66], [7, 58], [10, 51], [13, 45], [19, 41], [21, 34], [26, 29], [31, 26], [33, 20], [38, 17], [40, 11], [45, 8], [51, 9], [56, 12], [58, 18], [63, 22], [65, 28], [70, 33], [71, 41], [67, 48], [62, 54], [57, 58], [51, 63], [46, 69], [43, 76], [38, 83], [32, 89], [24, 88], [17, 84], [15, 79], [17, 73], [12, 71]], [
    [[[41, 13], [36, 22], [31, 31], [22, 43], [13, 54], [14, 68]], [[50, 14], [42, 24], [37, 34], [29, 45], [22, 58], [19, 78]], 4],
    [[[54, 17], [46, 26], [41, 38], [33, 50], [29, 64], [27, 80]], [[60, 25], [52, 30], [47, 40], [40, 52], [36, 66], [32, 82]], 3],
    [[[62, 28], [53, 36], [49, 46], [43, 58], [38, 74]], [[69, 36], [60, 41], [56, 50], [50, 60], [42, 72]], 4],
  ], { wash: pale, deepness: 5, creases: [[[[57, 14], [49, 17], [42, 25], [37, 35], [29, 46], [23, 58], [20, 70], [22, 84]]], [[[64, 27], [56, 28], [49, 34], [45, 43], [39, 53], [35, 66], [33, 82]]], [[[70, 39], [62, 42], [56, 49], [52, 58], [45, 66]], mid]] });
  moss([[20, 38], [24, 30], [30, 26]]); moss([[33, 20], [38, 16], [41, 10]]); moss([[51, 16], [45, 21], [41, 27]], 4); moss([[59, 19], [65, 26], [70, 33]]); moss([[58, 28], [51, 31], [47, 38]], 4);
  // Bushes in the gully beside it, and the dark tree at its foot.
  crown([[80, 53, 8, 5], [73, 56, 6, 4]], { wash: grey, shade: mid, c: deep, kind: 'dab', dx: 5, dy: 4, edge: deep }); crown([[68, 47, 5, 5], [64, 54, 5, 5]], { c: line, wash: pale, shade: grey, edge: deep, kind: 'slant', dx: 4, dy: 4 });
  crown([[50, 67, 5, 4], [45, 75, 6, 5], [44, 84, 7, 6], [49, 92, 6, 7]], { c: mid });
  // The broad round boulder, the heap behind it, and the pointed one in front of the yard.
  rock([[78, 72], [80, 63], [88, 62], [97, 68], [99, 76], [90, 82], [80, 80]], [[[[80, 66], [84, 70], [94, 72]], [[80, 74], [86, 78], [96, 78]], 4, deep]], { fill: grey, wash: mid });
  rock([[90, 80], [96, 75], [104, 79], [109, 88], [105, 99], [96, 97], [91, 90]], [[[[94, 78], [92, 88], [96, 96]], [[104, 80], [107, 88], [104, 97]], 4]], { wash: pale });
  rock([[79, 94], [80, 82], [86, 77], [92, 82], [94, 92], [89, 101], [82, 102]], [[[[82, 81], [81, 92], [84, 100]], [[90, 80], [92, 90], [88, 100]], 4]], { wash: pale });
  rock([[98, 102], [103, 93], [105, 84], [103, 77], [101, 72], [107, 69], [112, 71], [116, 76], [119, 84], [124, 91], [129, 96], [138, 102], [126, 107], [114, 110], [104, 110]], [[[[110, 73], [112, 84], [108, 96], [104, 106]], [[116, 80], [122, 92], [124, 100], [130, 104]], 5]], { deepness: 4, creases: [[[[106, 70], [109, 79], [107, 89], [101, 99]]]] });
  rock([[82, 108], [86, 97], [94, 91], [101, 97], [103, 108], [94, 114], [84, 114]], [[[[89, 94], [86, 102], [87, 112]], [[98, 94], [101, 102], [98, 112]], 4]], { wash: pale });
  rock([[48, 88], [49, 80], [52, 75], [53, 69], [58, 66], [60, 61], [65, 58], [70, 60], [75, 60], [79, 65], [80, 72], [83, 79], [82, 87], [87, 95], [88, 105], [82, 112], [70, 113], [58, 112], [52, 106], [53, 97], [52, 90]],
    [[[[67, 62], [65, 71], [67, 80], [73, 89]], [[77, 65], [79, 76], [77, 84], [80, 92]], 4], [[[53, 74], [54, 90], [55, 106]], [[60, 84], [67, 95], [78, 108]], 4]], { wash: pale, creases: [[[[67, 59], [61, 66], [58, 74], [61, 82], [68, 89], [77, 95], [85, 102]]]] });
  moss([[60, 62], [66, 57], [72, 59]], 4); moss([[93, 74], [98, 71], [103, 70]], 3); moss([[84, 63], [90, 62], [96, 66]], 4);
  // Water at the left, left bare, with a stone in it, then bamboo along the bank.
  for (const [x, y, n] of [[2, 84, 12], [0, 86, 8], [20, 92, 10]]) p.rect(x, y, n, 1, pale);
  rock([[4, 95], [7, 92], [12, 93], [14, 96], [4, 97]], [], { fill: tint, wash: pale, edge: mid });
  // The low banks in front, with a dark clump of moss at every joint.
  rock([[-6, 114], [8, 107], [24, 103], [40, 104], [54, 110], [64, 120], [66, 132], [-6, 132]], [[[[0, 113], [16, 107], [34, 107], [52, 114]], [[0, 124], [18, 118], [36, 120], [50, 124]], 5]], { wash: tint });
  p.put(p.layer().blob([[-2, 106], [4, 100], [12, 97], [20, 98], [28, 96], [34, 91], [42, 86], [45, 93], [40, 101], [30, 103], [20, 107], [8, 110], [-2, 112]], tint));
  bamboo([[3, 100], [11, 98], [19, 97], [27, 95], [34, 90], [40, 86], [0, 106], [7, 103], [15, 102], [23, 101], [31, 99], [37, 95], [43, 91], [4, 109], [12, 107], [20, 105], [28, 102], [36, 101], [42, 97]], line);
  rock([[92, 112], [96, 105], [104, 105], [111, 110], [108, 115], [96, 116]], [[[[96, 107], [102, 109], [108, 112]], [[95, 112], [101, 113], [106, 114]], 2, deep]], { fill: grey, wash: mid });
  rock([[56, 122], [60, 112], [72, 109], [84, 113], [96, 118], [102, 132], [54, 132]], [[[[62, 113], [60, 122], [62, 128]], [[84, 114], [94, 120], [98, 128]], 6, mid]], { fill: pale, wash: grey });
  rock([[28, 124], [30, 116], [36, 113], [43, 117], [49, 124], [49, 132], [28, 132]], [[[[32, 116], [31, 124], [33, 128]], [[40, 116], [45, 122], [46, 128]], 3]], { wash: pale });
  moss([[31, 115], [36, 112], [43, 116]], 3); moss([[58, 114], [62, 110], [70, 108]], 3); moss([[82, 112], [90, 115], [97, 120]], 3); moss([[50, 104], [53, 99], [53, 93]], 3); moss([[94, 108], [97, 104], [102, 103]], 3);

  // The brick path, and the field of round leaves below it.
  const pads = p.layer(), field = p.layer().poly([[112, 112], [130, 106], [140, 100], [128, 95], [150, 82], [160, 76], [158, 90], [182, 95], [178, 101], [196, 108], [186, 118], [176, 125], [104, 125]], paper);
  for (let j = 0; j < 11; j++) for (let i = 0; i < 14; i++) { const x = round(104 + i * 7 + (j % 2) * 3.5 + hash(i, j, 0, 4)), y = 77 + j * 5 - (i % 2), c = hash(i, j, 1, 4) > 0.65 ? grey : pale; if (field.has(x, y) && field.has(x + 3, y + 2) && field.has(x + 3, y) && field.has(x, y + 2)) pads.rect(x + 1, y, 2, 3, c).rect(x, y + 1, 4, 1, c); }
  p.put(pads);
  const path = p.layer().poly([[122, 87], [136, 83], [146, 76], [156, 66], [161, 68], [152, 79], [141, 88], [125, 93]], tint); path.each((c, x, y) => ((x + y) % 5 === 0 ? pale : c)); p.put(path.outline(mid)); p.line([[124, 90], [138, 85], [148, 78], [158, 67]], grey);

  // The far right: the round pavilion, the gabled house, and pale trees going off into the mist.
  for (const s of [[[226, 32, 6, 4], [231, 36, 5, 4], [223, 38, 6, 3]], [[240, 37, 6, 5], [246, 40, 5, 4]], [[250, 30, 8, 4], [246, 28, 5, 3]], [[262, 34, 6, 5]], [[254, 46, 6, 4]]]) crown(s, { wash: paper, shade: tint, c: pale, edge: pale });
  p.rect(191, 48, 24, 10, paper); posts([[191, 48, 7], [196, 49, 7], [207, 49, 7]]); p.rect(191, 52, 17, 1, deep).rect(191, 55, 17, 1, deep); posts([[199, 53, 2], [203, 53, 2], [198, 56, 3], [202, 56, 3], [206, 56, 3]]);
  const cone = p.layer().poly([[199, 36], [203, 39], [209, 42], [218, 45], [213, 48], [200, 49], [187, 47], [192, 43]], tint), ribs = p.layer(); for (const x of [190, 194, 198, 202, 206, 210, 214]) ribs.line([[199, 37], [x, 49]], grey); p.put(cone.put(ribs, 0, 0, within(cone)).outline(line));
  p.rect(207, 50, 18, 11, paper); for (let x = 208; x < 225; x += 3) p.rect(x, 50, 1, 10, grey); p.rect(207, 57, 18, 1, mid).rect(213, 52, 6, 5, paper); posts([[206, 50, 11], [225, 50, 9]]);
  roof([[216, 39], [227, 37], [233, 46], [222, 48]]); p.put(p.layer().poly([[216, 40], [209, 47], [223, 47]], paper).line([[216, 42], [216, 47]], mid).line([[212, 45], [220, 45]], mid).outline(line)); roof([[207, 47], [224, 47], [228, 51], [203, 51]]);

  // The long hall and the front hall, open to the breeze, with a scholar in his chair.
  p.poly([[163, 77], [192, 77], [192, 89], [163, 89]], paper); for (const y of [80, 84]) p.rect(163, y, 30, 1, mid); for (let x = 167; x < 192; x += 5) p.rect(x, 80, 1, 4, mid); p.rect(162, 88, 30, 2, pale).rect(162, 90, 30, 1, mid); posts([[163, 77, 12, 2], [172, 77, 11]]); roof([[169, 67], [198, 67], [192, 77], [159, 77]]);
  p.poly([[192, 81], [230, 81], [230, 89], [220, 97], [190, 97]], paper); for (let x = 201; x < 228; x += 3) p.rect(x, 81, 1, 5, pale); p.rect(200, 86, 28, 1, grey); p.rect(189, 96, 32, 2, pale).rect(189, 98, 32, 1, mid);
  p.rect(195, 91, 8, 1, mid).rect(198, 91, 1, 5, mid);
  p.put(p.layer().stamp(208, 83, `
....kkk.....
...kkkkk....
...kwwww....
...wwkwk..b.
...wwwww..b.
....www...b.
..ggggggg.b.
.ggggggggdb.
ggdggggwwdb.
gggdddgwwdb.
ggggggggggb.
bbbbbbbbbbb.
.b.......b..`, { k: line, w: paper, g: grey, d: mid, b: deep }).outline(deep));
  posts([[193, 81, 15, 2], [203, 81, 15, 2], [229, 78, 12, 2]]);
  roof([[205, 66], [236, 66], [232, 76], [194, 76]]); const tiles = p.layer().poly([[194, 77], [232, 77], [229, 81], [188, 81]], pale); tiles.each((c, x, y) => ((x + (y % 2)) % 3 === 0 ? mid : c)); p.put(tiles.outline(line));

  // The big shade trees between the halls, with pale trunks.
  const stem = (points, wide) => { const l = p.layer().curve(points, paper, wide); l.each((c, x, y) => (l.has(x + 1, y) ? c : pale)); p.put(l.outline(deep)); };
  stem([[176, 58], [177, 72], [176, 90]], 3); stem([[187, 60], [186, 74], [188, 90]], 3); stem([[157, 58], [155, 66], [156, 76]], 2.4);
  crown([[158, 48, 8, 7], [168, 46, 9, 7], [154, 58, 8, 7], [166, 58, 9, 8], [178, 55, 8, 7], [188, 60, 8, 6]], { c: deep }); p.curve([[165, 64], [163, 55], [167, 48]], paper, 2).curve([[167, 49], [172, 47]], paper);
  crown([[232, 52, 8, 7], [241, 55, 8, 7], [226, 57, 6, 5], [251, 57, 8, 6], [262, 56, 7, 7]], { c: mid });
  // The dark fence of the zigzag walk.
  const rail = (list) => { list.slice(1).forEach(([x, y], i) => { const [u, v] = list[i]; p.line([[u, v + 1], [x, y + 1]], line).line([[u, v + 3], [x, y + 3]], deep); }); for (const [x, y] of list) p.rect(x - 1, y - 1, 2, 6, line); };
  rail([[156, 88], [164, 90], [172, 91], [180, 93], [186, 95]]); rail([[182, 98], [177, 101], [185, 102], [193, 103]]);
  // The canal: its stone edge, the water left bare, and the far rail.
  const bank = p.layer().poly([[196, 110], [212, 103], [223, 97], [227, 94], [227, 90], [240, 85], [248, 88], [240, 100], [230, 106], [212, 112]], tint); p.put(fill(bank, 'fall', pale, 4, 5)); p.line([[194, 109], [212, 101], [223, 95], [226, 92], [226, 89], [238, 84]], line).line([[196, 111], [213, 103], [225, 96], [228, 93], [228, 90], [240, 85]], mid);
  p.put(p.layer().blob([[240, 126], [248, 114], [258, 106], [268, 100], [268, 110], [258, 113], [252, 120], [250, 128]], pale).outline(mid)); rail([[242, 110], [250, 106], [258, 102], [266, 98]]);
  for (const c of [[[252, 121], [257, 117], [263, 118]], [[254, 124], [260, 121], [266, 122]]]) p.curve(c, grey);
  // The willow leaning over from the right: lobes of pale wash, with strands of small leaves hanging through them.
  const lobe = (x, y, wide, tall, c = mid, wash = tint) => {
    const l = p.layer(); for (let i = 0; i < wide; i++) { const t = (i + 0.5) / wide - 0.5; l.rect(x + i, round(y + 18 * t * t), 1, round(tall * (1 - 1.2 * t * t)) - [0, 3, 1, 5, 2][i % 5], wash); } p.put(l);
    for (let i = 1; i < wide; i += 4) { const from = l.px.findIndex((v, k) => v && k % w === x + i); for (let y0 = floor(from / w) + 1, j = 0; l.has(x + i, y0 + j); j++) { if (j % 9 !== 8) p.dot(x + i, y0 + j, c); if (j % 6 === 2) p.dots([[x + i - 1, y0 + j + 1], [x + i - 1, y0 + j + 2]], c); if (j % 6 === 5) p.dots([[x + i + 1, y0 + j + 1], [x + i + 1, y0 + j + 2]], c); } }
  };
  lobe(228, 67, 10, 19, grey); lobe(252, 56, 14, 40, grey, pale); lobe(239, 61, 11, 20, mid); lobe(202, 65, 7, 13, grey); lobe(208, 62, 10, 16, mid); lobe(218, 64, 7, 12, grey);
  p.curve([[247, 90], [242, 82], [237, 75], [231, 70], [222, 65], [213, 64], [205, 67]], line, [3.4, 3, 2.4, 1.6, 1]); p.curve([[236, 74], [239, 67], [243, 61], [250, 59], [258, 61]], line, [2, 1.4, 1]);
  lobe(248, 62, 11, 39, deep); lobe(257, 66, 10, 33, deep);
  // Bushes along the bottom right, and one bare tree.
  crown([[180, 118, 8, 6], [190, 113, 7, 6], [186, 124, 12, 5]], { wash: pale, c: deep, edge: mid }); crown([[204, 112, 8, 6], [214, 116, 9, 7], [204, 122, 10, 6]], { wash: grey, shade: mid, c: line, edge: deep, kind: 'slant', dx: 6, dy: 4 }); crown([[228, 112, 8, 7], [236, 117, 8, 7], [226, 122, 9, 6]], { wash: tint, c: mid });
  crown([[156, 119, 6, 4], [150, 122, 6, 4]], { wash: grey, shade: mid, c: line, edge: deep });
  p.curve([[222, 120], [224, 112], [220, 105], [218, 97]], line, [2.6, 2, 1]); p.curve([[221, 106], [224, 102], [223, 99]], line); p.curve([[224, 112], [230, 108], [233, 103]], line); p.curve([[219, 102], [216, 100]], line);
  return p;
};
