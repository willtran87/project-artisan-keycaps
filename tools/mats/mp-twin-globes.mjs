// After Alessandro Allori's ceiling with the two globes, in the first corridor of the Uffizi.
import { Pic, hash, shades } from './kit.mjs';

const line = '#2c2234', white = '#f6f0e3', wall = '#ebe1d0', stone = '#c6bab0', mauve = '#a08d9c', navy = '#2f3352', rust = '#7a4148', leaf = shades('#5f8a5c');
const red = shades('#d0573a'), blue = shades('#6c97d6'), gold = shades('#dfa23a'), green = shades('#5fa287'), skin = shades('#dc9d74');
const { cos, sin, PI, round, floor, max } = Math;
// One tone lighter or darker, for the light from the top left.
const near = new Map(); for (const s of [red, blue, gold, green, skin]) s.forEach((c, i) => near.set(c, [s[Math.min(5, i + 1)], s[max(2, i - 1)]]));
const lit = (c) => near.get(c)?.[0] ?? c, dim = (c) => near.get(c)?.[1] ?? c;
const cloth = [red, blue, gold, red, green, blue, gold], four = ['', 'x', 'y', 'xy'];
// What the letters of the little pictures mean.
const K = { o: line, s: skin[4], S: skin[3], t: rust, g: gold[4], G: gold[2], y: gold[5], w: white, W: stone, m: mauve, b: blue[4], B: blue[2], l: blue[5], r: red[4], R: red[2], n: green[4], N: green[3], e: leaf[3], E: leaf[1] };

/** Something on its own layer, lit and outlined, then laid down in each of its places: '' as it is, 'x' mirrored left to right, 'y' upside down, 'xy' both. */
function piece(p, sides, draw, edge = line) { for (const s of sides) { const l = p.layer(); draw(l, s); if (edge) l.rim(lit, dim).outline(edge); p.put(l, 0, 0, { flip: s.includes('x'), over: s.includes('y') }); } }
/** The same for a thing whose right half is its left half mirrored. */
const whole = (p, sides, draw, edge = line) => piece(p, sides, (l, s) => { const t = l.layer(); draw(t, s); l.put(t).put(t, 0, 0, { flip: true }); }, edge);
/** An eight-sided field, its corners cut off by the same number of steps. */
function eight(l, x0, y0, x1, y1, cut, c) { for (let y = y0; y <= y1; y++) { const i = max(0, cut - (y - y0), cut - (y1 - y)); l.rect(x0 + i, y, x1 - x0 + 1 - 2 * i, 1, c); } }

/** The little figures are typed, side by side, one letter to a dot. */
const sheet = (rows) => rows.trim().split('\n').map((r) => r.split(' ')).reduce((all, r) => r.map((part, i) => [...(all[i] ?? []), part]), []).map((r) => r.join('\n'));
const [GOATHERD, URN, TRUMPETER, FACE, BIRD, SPRIG, EAGLE] = sheet(`
.o..o............ttt..... .yyyyy. .oooo.............................. ..tttt... .....ooo.. .ee.ee. .e...yyy....
..o.o...........ttsst.... ..ogo.. osssSoooo...ooooo.................. .tssstt.. ....obbbo. ..EeE.. .ee.yyyyy.e.
.oooooooo.......tsosS.... yoygGoy .ooossssoooNnnnnnoo................ tsssostt. ....obobyy ee.E.ee .eeE.yyy.ee.
oWoWWWWWWoo.....ossso.... goygGog .oooosssssoNnnnnnnnoo..oooo........ tsssssstt .ooobbbbo. ..eEe.. ..eeE..Eeee.
oWWWWWWWWWWo..oossslo.... .oygGo. osssSoSSsSonnyynnnnnsootttto....... trRSSsstt obwwwbbbo. ...E... ...eeEeeeE..
.ooWWWWWWWWoSSsoossssbbo. ..ogo.. .oossssssssonnnyynnnsssttsssto..... tsssssstt .owwbbbo.. ....... ....eeeeo...
..oWWWWWWWo.oossssssSbBo. ..ygG.. ...oooossSonnNnnyynnssssttsoso..... tsssostt. ..ooooo... ....... ..mm.ee.mmm.
..oWoooWWo....ossssSbbBo. .oyggGo ....ooooooonNNnnnnnoSsssstsssso.... .tssstt.. .......... ....... mmmmmmmmmmmm
..oWo..oWo.oossssssSbbo.. ....... ..........ommNNNnnoosssSoosssoo.... ..tttt... .......... ....... ...mmmmmm...
..oWo..oWoossSSoooSSSbBo. ....... ..........oommmmmmo.ossssoooosSogg. ......... .......... ....... ............
..oo...oo.ooo....oooooo.. ....... ............oooooo...oosssssssogyyg ......... .......... ....... ............
......................... ....... .......................ooooooo.oggo ......... .......... ....... ............`);
const [LADY, QUEEN, ANGEL, PORTER, SITTER] = sheet(`
....mm.......mm..................... .........tttt......... .ooo..........................oooo........... .....ooo......... .....ooooo............
....mmmo.yy.ommm.................... ........ttsstt........ oyygooo......ooooo...........oGGGGo.......... ....oGGGo.....oo. ....ottttto...........
.....ommyyggmmo..................... ..oo....tsssst........ .ooyyyyooooooyyyygooo.......oGGyyyGo......... ....GyyyGo...oyyo ...otttsssso..........
......oygggggo...................... .osso...tosost..rrr... ...ooggyyyyyyyggggyygooooooooGyyoygo......... ....Gyoyoo..oyygo ...ottsossso..........
......ygsssssgo..................... .osSo...ossSSo.rrrrr.. .ooooooggggggggoogyyyyyyyygyyyyyyGyo......... ....Gyyygo.oyygo. ...ottsssSSo..........
......ygosssogo..................... .osSo....osSo.rrrrrrr. oyyygooooooooooGGoyyyggyyyyggyyyygo.......... ..oooGyGGooyggo.. ....ottssSo...........
......ygsssssgo..................... ..osso.owwsswwo.rrrrr. .oogyyyyyyyyggGGooyyggggyyyyGgyyyyooooo...... .oyyggGgyyyggo... ....ooossSooo.........
....oogygsrsSo...................... ..osSoowwwwwwwwoRrrrrr ...ooooggggggggo..ogGggggyggGooyyyyyyygo..... .oyygyggggggo.... ...ossssssssSoo.......
..ommmoysssSooooo................... ...oSwwwwwwwwWwwoRrrrr .......oooooooo....ooGGggggGoyyooooogyyo..... oyygGyyggggo..... ..osssssssSssSSo......
.ommmosssssssssso................... ....owwwwWwwwWwwoRrrr. .....................oooGGooyggygyooooo...... oyygGgyyggGo..... ..ossSsssssSoosSo.....
.ommosssosssossSso.................. .....owwwWwwwWwwSoRrr. ........................oooGyygyggygyyoo..... oyyggGgyygGo..... ..osSosssssSo.osSo....
.omosssoSSsSSsoSso.................. .....owwwWwwWwwosoRrr. ..........................oGGyggyggygyygyo... oyyygGGgygGo..... ..osSosssssSo..osSo...
.omossowwwwwwwoosso................. .....oggyyyggyyosSoR.. ...........................ooGGyggGygggyggo.. .oyyggGGygGo..... ..ossoosssSSoooosSo...
.oossolwwwwwwlboSsobbbbbboo......... ....oyggGggggGggGoso.. .............................oooGGoGGgoGggo.. .oyyyggGGyGo..... ...ossoossSosssssSoo..
.osso.llwwlllbbosSobbbbbbbbbboo..... ....oyggGggggGggGgo... ............................................. .ogyyyggGGGo..... ...osssoooosssssssssSo
osso.olllllllbbbossbbBbbbbbbbbbbbosS ...oyggGgggggGgggGo... ............................................. ..ogyyyggGo...... ....ossssSsssSSooossSo
ssoo.olllBlllBbbbobbbBBBbbbbbBBBBoss ...oyggGggggGggggGgo.. ............................................. ..oggyyggGo...... .....ooossssSSo..osSo.
.................................... ..oyggGgggggGggggGggo. ............................................. ...ogyygGo....... ..NnnoosssssSo...osSo.
.................................... ...................... ............................................. ...oggyGo........ .NnnnnnoooooNnn..osSo.
.................................... ...................... ............................................. ....oyyGo........ NnnnnnnnnnnnnnnN.ossSo
.................................... ...................... ............................................. .....oyGo........ NNnnnNNnnnnnNNNN.ooooo
.................................... ...................... ............................................. .....oyGo........ ......................
.................................... ...................... ............................................. .ooo.oyGo........ ......................
.................................... ...................... ............................................. oyyGooyGo........ ......................
.................................... ...................... ............................................. oyooyygGo........ ......................
.................................... ...................... ............................................. .oyggGGo......... ......................`);

/** A quarter of the painted architecture: two striped awnings, two garlands, and the vine between them. */
function quarter(p) {
  // The lunettes at the ends and the walls at the sides are a little darker than the vine's own field.
  p.poly([[-1, 6], [90, 50], [90, 63], [-1, 63]], wall).poly([[43, -1], [100, 34], [116, 45], [132, 45], [132, -1]], wall);
  // The narrow awning, rolls of cloth seen from the side, and a string of beads.
  for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) { const s = cloth[(i + 2) % 7], x = round(43 + 4.75 * i) + j, wide = round(12 - i * 0.35); p.rect(x, i * 3 - 1 + j, wide, 1, s[5 - j]).dot(x + wide, i * 3 - 1 + j, line).dot(x, i * 3 - 1 + j, s[2]); if (j === 2) p.rect(x, i * 3 + 1, wide, 1, s[2]); }
  for (let i = 0; i < 8; i++) { const x = 62 + i * 5, y = round(i * 3.1); if (i % 2) p.rect(x, y, 2, 2, red[4]).dot(x, y, gold[5]); else p.dots([[x - 1, y - 1], [x, y], [x + 1, y], [x + 2, y + 1]], leaf[3]); }
  // The wide awning, hanging folds with a trimmed hem and a bell at every seam.
  for (let x = 0; x < 86; x++) {
    const i = floor(x / 5), k = x % 5, s = cloth[i % 7], top = round(6.4 + i * 2.32) + (k > 1 ? 1 : 0), foot = round(17 + i * 2.02) + [0, 1, 1, 1, 0][k];
    p.rect(x, top, 1, foot - top + 1, s[[4, 5, 4, 3, 2][k]]).dot(x, top - 1, s[2]).dot(x, foot - 1, s[2]).dot(x, foot + 1, line);
    if (k === 4) p.dot(x, foot + 3, line).dot(x, foot + 4, blue[3]);
  }
  // The vine and its leaves.
  p.line([[18, 0], [90, 38]], leaf[1]);
  for (const [x, y, flip] of [[29, 1, 0], [23, 5, 1], [38, 5, 0], [47, 18, 1], [57, 14, 0], [66, 28, 1], [75, 24, 0], [80, 36, 1]]) p.stamp(x, y, SPRIG, { ...K, e: (u) => (u % 4 ? leaf[3] : gold[3]) }, { flip: !!flip });
  // The garlands on both sides of it.
  for (const [[x0, y0], [x1, y1]] of [[[0, 2], [88, 44]], [[37, -1], [94, 34]]]) for (let i = 0, n = x1 - x0; i <= n; i++) { const x = x0 + i, y = round(y0 + ((y1 - y0) * i) / n); p.rect(x, y, 1, 2, leaf[i % 3 ? 3 : 4]).dot(x, y - 1, i % 3 ? leaf[1] : null).dot(x, y + 2, i % 4 ? leaf[1] : null); if (i % 9 === 4) p.rect(x, y, 2, 1, gold[4]); }
}

/** A canopy with somebody enthroned under it, as it stands at the bottom. The one at the top hangs the other way up. */
function canopy(p, s) {
  const up = s === 'y', put = (x, y, art, key = K) => whole(p, [s], (l) => l.stamp(x, y, art, key), null);
  whole(p, [s], (l) => l.line([[93, 126], [93, 122], [99, 122], [99, 121], [106, 121]], navy, 1).rect(99, 120, 8, 2, navy), null);
  put(77, 104, SITTER, up ? { ...K, n: leaf[4], N: leaf[3] } : K); put(90, 98, EAGLE);
  whole(p, [s], (l) => { l.poly([[119, 97], [132, 97], [132, 126], [114, 126]], blue[4]); });
  whole(p, [s], (l) => l.poly([[119, 97], [125, 101], [132, 96], [132, 105], [125, 104]], gold[5]).line([[128, 100], [124, 103]], gold[3]).line([[131, 98], [129, 104]], gold[3]));
  whole(p, [s], (l) => l.poly([[118, 98], [120, 105], [118, 118], [113, 117], [116, 108]], gold[5]).line([[118, 102], [116, 116]], gold[3]));
  // The wall it hangs from.
  whole(p, [s], (l) => { l.rect(119, 93, 13, 4, green[4]).poly([[126, 97], [132, 97], [132, 101], [130, 100]], green[4]); });
  whole(p, [s], (l) => { l.rect(106, 93, 13, 5, rust).rect(105, 93, 14, 1, mauve).rect(109, 95, 2, 2, blue[4]).rect(118, 94, 2, 2, gold[5]); });
  piece(p, [s], (l) => l.stamp(123, 94, '.ww...w.w...ww.\nw..w...w...w..w\n...w..www..w...\n......w.w......', K), null);
  // The oval and the figure in it.
  piece(p, [s], (l) => { l.oval(131.5, 123, 13, 17, (x, y) => (round(Math.atan2((y - 122) * 0.8, x - 131.5) * 6) % 2 ? gold[5] : gold[3])); l.oval(131.5, 123, 11, 15, up ? green[2] : green[3]); });
  piece(p, [s], (l) => l.stamp(121, 107, QUEEN, up ? { ...K, t: stone, w: green[5], W: green[4], r: mauve, R: navy, y: blue[4], g: blue[3], G: navy } : K), null);
  put(101, 96, PORTER);
  // The ledge above: two people with goats, and an urn.
  whole(p, [s], (l) => { l.line([[109, 87], [115, 82]], gold[4], 2).rect(115, 81, 17, 2, gold[4]); }, null);
  put(105, 82, GOATHERD, up ? { ...K, W: green[4], b: leaf[4], B: leaf[1], l: leaf[4] } : K);
  piece(p, [s], (l) => l.stamp(128, 84, URN, K), null);
}

/** A giant lying along the middle line with a globe in his arms. */
function giant(p, side, c, cape, globe) {
  const put = (f, edge) => piece(p, [side], f, edge);
  put((l) => l.curve([[26, 60], [21, 55], [26, 52], [35, 53], [42, 57]], cape, [2, 3.4, 3, 2]));
  put((l) => l.curve([[30, 65], [21, 67.5], [13, 66.5], [8, 68]], c[3], [6, 4.4, 2.6, 2]));
  put((l) => { l.curve([[30, 61], [20, 60], [11, 61.5], [6, 60]], c[4], [7, 5, 3, 2]); l.blob([[26, 58], [33, 57.5], [39, 55], [42, 58], [42, 66], [39, 69], [34, 67], [26, 66]], c[4]); });
  put((l) => l.stamp(41, 58, FACE, { ...K, s: c[4], S: c[3], t: rust }));
  put((l) => { const g = l.layer(), ball = l.layer().oval(59, 62, 11, 11, line); globe(g); l.put(g, 0, 0, { only: (x, y) => ball.has(x, y) }); });
  put((l) => { l.curve([[39, 57], [44, 51], [53, 51.5]], c[4], [4.4, 3.4, 2.4]).curve([[39, 67], [45, 73.5], [54, 72.5]], c[3], [4.4, 3.4, 2.4]); });
  put((l) => l.curve([[30, 59], [36, 60], [38, 63]], c[2]).curve([[28, 63.5], [22, 64], [16, 64]], c[1]), null);
}
const sky = (l) => { l.oval(59, 62, 11, 11, white).oval(61, 65, 8, 8, wall).oval(58, 60, 8, 8, white); l.curve([[50, 70], [57, 66], [63, 59], [66, 52]], gold[4], 3).curve([[49, 56], [56, 58], [63, 65], [66, 71]], gold[4], 3); for (const [x, y] of [[52, 68], [56, 65], [64, 57], [66, 54], [52, 57], [55, 59], [64, 66], [65, 69]]) l.dot(x, y, gold[2]); l.oval(59.5, 62, 4, 4, white).stamp(55, 58, '....b....\n.b..b..b.\n..blblb..\n..lbbbl..\nbbbbybbbb\n..lbbbl..\n..blblb..\n.b..b..b.\n....b....', { b: blue[2], l: blue[4], y: gold[5] }).dots([[59, 53], [52, 62], [67, 62], [59, 71]], blue[2]); };
const earth = (l) => { l.oval(59, 62, 11, 11, blue[2]).oval(61, 60, 9.4, 9.4, blue[3]).oval(63, 58, 6, 6, blue[4]).blob([[53, 54], [59, 53], [63, 56], [60, 59], [58, 61], [58, 65], [54, 62]], leaf[4]).blob([[62, 63], [67, 61], [66, 67], [62, 70]], leaf[4]).blob([[52, 66], [56, 67], [58, 70], [55, 71]], leaf[3]).dots([[60, 60], [61, 62]], leaf[4]); };

export default (w, h) => {
  const p = new Pic(w, h, white), q = p.layer(); quarter(q);
  for (const s of four) p.put(q, 0, 0, { flip: s.includes('x'), over: s.includes('y') });
  // Birds in the vine, no two neighbours the same colour.
  four.forEach((s, n) => [[11, 1], [34, 15], [46, 6], [55, 25], [66, 16], [73, 32]].forEach(([x, y], i) => { const c = [blue, gold, skin, green, red][(i + n * 2) % 5]; p.stamp(s.includes('x') ? 254 - x : x, s.includes('y') ? 118 - y : y, BIRD, { o: line, b: c[4], w: c[2], y: gold[4] }, { flip: hash(i, n, 3, 1) > 0.5 }); }));
  canopy(p, ''); canopy(p, 'y');

  // The upright rolls of the awning at the two ends of the frame.
  piece(p, ['', 'x'], (l) => { for (let y = 48; y < 77; y++) { const k = (y - 48) % 4; l.rect(84, y, 6, 1, cloth[(floor((y - 48) / 4) + 1) % 7][[5, 4, 3, 2][k]]).dot(83, y, line); } l.rect(90, 47, 2, 31, gold[4]).rect(92, 57, 1, 11, gold[4]).rect(92, 47, 1, 10, gold[2]).rect(92, 68, 1, 10, gold[2]); }, null);

  // The blue frame in the shape of an X, with a winged child on every arm.
  piece(p, four, (l) => l.curve([[99, 34], [90, 35], [86, 43], [91, 51]], (x, y) => leaf[(x + y) % 3 ? 3 : 1], 3), null);
  const frame = p.layer(), arm = p.layer().line([[113, 51], [95, 42]], blue[4], 11).rect(105, 47, 28, 16, blue[4]);
  for (const s of four) frame.put(arm, 0, 0, { flip: s.includes('x'), over: s.includes('y') });
  p.put(frame.outline(blue[5]).outline(navy));
  piece(p, four, (l) => l.curve([[101, 44], [106, 42.6], [111, 47]], gold[4], [2, 3, 1.4]).curve([[98, 47], [101, 51], [107, 53]], gold[4], [2, 3, 1.4]).curve([[92, 41], [96, 42], [101, 45.5]], skin[4], [2.4, 3.4, 3.4]).oval(104, 47.5, 1.6, 1.6, skin[5]).dots([[104, 46], [105, 46], [106, 47]], rust).rect(90, 39, 2, 3, white), navy);
  piece(p, four, (l) => l.stamp(97, 36, '.yy.\ny..y\ny.gy\n.g..', K).stamp(90, 46, '.yy.\ny..y\nyg.y\n..g.', K), null);

  // The middle: a woman with wings in her hair, lying at her ease in a gold frame.
  const mid = p.layer(); eight(mid, 110, 50, 153, 74, 7, white); eight(mid, 111, 51, 152, 73, 6, gold[4]); eight(mid, 113, 53, 150, 71, 5, gold[2]); eight(mid, 114, 54, 149, 70, 5, (x, y) => (y < 61 && x + y > 194 ? wall : stone));
  const field = p.layer(); eight(field, 114, 54, 149, 70, 5, white);
  p.put(mid.outline(navy)).put(p.layer().stamp(114, 54, LADY, K), 0, 0, { only: (x, y) => field.has(x, y) });
  // Jewels and leaves on the blue.
  piece(p, ['', 'y'], (l) => l.stamp(127, 46, '..yyyyyy..\nyyrrllrryy\n..GGGGGG..', { ...K, l: red[5] }), null);
  piece(p, four, (l) => l.stamp(115, 46, '...e..e..e\n.eeEeeEeeE\n...e..e..e', K).stamp(106, 54, 'r.r\n.R.\n.R.\n.e.', K), null);
  piece(p, ['', 'x'], (l) => l.stamp(105, 60, 'n.s.n\n.sss.\n.oso.\n.sss.\nn.s.n', K), null);
  // A medallion at each end of it.
  piece(p, ['', 'x'], (l) => l.oval(98, 62, 5, 5, blue[4]), white);
  piece(p, ['', 'x'], (l, s) => l.oval(98, 62, 3.6, 3.6, s ? rust : navy).stamp(95, 59, '.w...w.\n.ww.ww.\nww.w.w.\n.wwwww.\n.w.w.w.\nww.w.ww', { w: s ? gold[5] : stone }), null);
  piece(p, four, (l) => l.poly([[93, 51], [97, 53], [94, 57], [93, 57]], red[3]).stamp(97, 54, 'e.r\n.e.', K), null);

  // The two ends: green scrolls, plinths, and the people round each globe.
  piece(p, four, (l) => l.oval(1, 37, 8.4, 8.4, green[4]).ring(1, 37, 5, 5, white, 0, 1.6).oval(1, 37, 1.8, 1.8, red[4])); piece(p, four, (l) => l.stamp(9, 43, 'r.rr.\n.r..r\n..r.r', K), null);
  piece(p, four, (l) => { l.poly([[53, 47], [63, 46], [62, 56], [55, 57]], white).rect(53, 44, 11, 2, stone).line([[60, 47], [59, 55]], stone); });
  // Golden people with wings, and others with trumpets, dressed on the left and hardly on the right.
  piece(p, four, (l) => l.stamp(9, 39, ANGEL, K), null);
  piece(p, four, (l, s) => l.stamp(8, 28, TRUMPETER, s.includes('x') ? { ...K, n: skin[4], N: skin[3], m: green[4] } : s ? { ...K, n: blue[4], N: blue[2], m: gold[4] } : { ...K, m: blue[2] }), null);
  // The masks on the middle line, laurel, and then the two giants with their globes.
  piece(p, ['', 'x'], (l) => { l.poly([[82, 51], [79, 58], [74, 62], [79, 66], [82, 73]], green[4]).oval(78.5, 62, 2, 2.6, skin[4]); });
  piece(p, ['', 'x'], (l) => { l.stamp(76, 59, '.ttt.\ntsss.\ntosss\ntssRs\ntosss\ntsss.\n.ttt.', K); for (let a = -60; a <= 60; a += 10) { const t = (a * PI) / 180, x = 58 + 14.6 * cos(t), y = 62 + 14.6 * sin(t); l.dots([[x, y], [x + 1, y]], leaf[3]).dot(x, y + (a < 0 ? 1 : -1), leaf[1]); if (a % 20) l.dot(x - 1, y, gold[3]); } }, null);
  piece(p, ['', 'x'], (l) => l.blob([[-2, 57], [3, 57], [6, 62], [3, 67], [-2, 67]], gold[3])); piece(p, ['', 'x'], (l) => l.stamp(0, 59, '.GGGG.\nGyyyyG\nyyoyyg\nyyyyRR\nyyoyyg\nGyyyyG\n.GGGG.', K), null);
  piece(p, four, (l) => l.poly([[0, 56], [1, 51], [4, 54], [8, 51], [6, 56]], green[3]));
  giant(p, '', skin, blue[4], sky); giant(p, 'x', skin.map((_, i) => skin[max(1, i - 1)]), mauve, earth);
  return p;
};
