// After Agnolo Gori's ceiling of mathematics, in the third corridor of the Uffizi.
import { Pic, shades } from './kit.mjs';

const line = '#33222c', cream = '#f7eedd', shade = '#dccdb8', navy = '#2c3a66', niche = '#4f645d', rust = '#7d3f35', dusk = ['#5d566f', '#8d8499', '#b9afbd', '#dcd2d2'];
const red = shades('#cc5b3e'), gold = shades('#e2ab40'), sage = shades('#9aac90'), lilac = shades('#8d9ccf'), skin = shades('#e2a27c');
const { max, round } = Math, four = ['', 'x', 'y', 'xy'], ends = ['', 'x'];
// One tone lighter or darker, for the light from the top left.
const near = new Map(); for (const s of [red, gold, sage, lilac, skin]) s.forEach((c, i) => near.set(c, [s[Math.min(5, i + 1)], s[max(2, i - 1)]]));
const lit = (c) => near.get(c)?.[0] ?? c, dim = (c) => near.get(c)?.[1] ?? c;
// What the letters of the little pictures mean.
const K = { o: line, s: skin[4], S: skin[3], t: rust, g: gold[4], G: gold[2], y: gold[5], w: cream, W: shade, l: lilac[4], L: lilac[2], r: red[4], R: red[2], n: navy, e: sage[2], d: dusk[0], D: dusk[1], b: lilac[4], B: lilac[2], a: shade };

/** Something on its own layer, lit and outlined, then laid down in each of its places: '' as it is, 'x' mirrored left to right, 'y' upside down, 'xy' both. */
function piece(p, sides, draw, edge = line) { for (const s of sides) { const l = p.layer(); draw(l, s); if (edge) l.rim(lit, dim).outline(edge); p.put(l, 0, 0, { flip: s.includes('x'), over: s.includes('y') }); } }
/** The same for a thing whose right half is its left half mirrored. */
const whole = (p, sides, draw, edge = line) => piece(p, sides, (l, s) => { const t = l.layer(); draw(t, s); l.put(t).put(t, 0, 0, { flip: true }); }, edge);
/** An eight-sided field, its corners cut off by the same number of steps. */
function eight(l, x0, y0, x1, y1, cut, c) { for (let y = y0; y <= y1; y++) { const i = max(0, cut - (y - y0), cut - (y1 - y)); l.rect(x0 + i, y, x1 - x0 + 1 - 2 * i, 1, c); } }
/** A typed picture turned on its side, with its top to the right. */
const turned = (art) => { const rows = art.split('\n'); return [...rows[0]].map((_, c) => rows.map((r) => r[c]).reverse().join('')).join('\n'); };
/** A round column in four tones, with a gilded foot and head. */
function column(p, a, b) { piece(p, [''], (l) => [5, 4, 3, 2].forEach((t, k) => l.line([[a[0], a[1] + k], [b[0], b[1] + k]], lilac[t]))); piece(p, [''], (l) => { for (const [x, y] of [a, b]) l.rect(round(x) - 1, round(y) - 1, 3, 6, gold[4]); }); }
/** The little figures are typed, side by side, one letter to a dot. */
const sheet = (rows) => rows.trim().split('\n').map((r) => r.split(' ')).reduce((all, r) => r.map((part, i) => [...(all[i] ?? []), part]), []).map((r) => r.join('\n'));

const [SEATED, BENT, LADIES, MASK, GALILEO, CREATURE, CHILD] = sheet(`
......ttttt......... .....ttttt.......... .................gggg......... ........oyyy .......oooo......... rrrrroooo........ ..ooo.........oooo......
.....ttttttt........ ....ttttttt......... .......ddd......ggsssg........ .......oyggg ......ottttoo....... RrrrrrrrrRoo..... .osssoooooo..ottttoooo..
....ttssstttt....... ....tttssst......... ......ddddd....ggsosssg....... .oooooooyggg .....ottsssto....... ooRRRrrrrrrRo.... .oSssssssssoootssoyggGo.
....tsossttt........ ...wwtssosso........ .....ddsdddd..gggssssg........ oyyyyyyyyggg .....otsosoto....... ..ooooRRrrrrRo... ..ooossssssssssosoygGgo.
....ssssstt......... ..wwwtsssss......... .....ddsdddd..gggwssgg........ oggggggggggg .....osssssto....... sssso.ooRRrrrRo.. .ossssSsssSsssssoSgGggo.
.....tttttwwo....... .owwwwttttso........ .....dddddddoggwwwwssoo....... .oGGGGGGGGGG ...ssowwswwwo....... ssssssooooRRrrro. .oSSoooSSSSoosssssoooo..
....ottttwwwwoo..... owwwWwwttssso....... ....ddddddddoogwwwwwssssoo.... .ooooygggggg ...osswwwwwwoo...... SssssssssooooRro. ..oo...oooo..ooooo......
G..oooWwwwwwwwwo.... owwwWwwwossoo....... ...dddddwwwddowwwwwwossssso... oyyyoygggttt ...osssGwwwondoo.... oSSsssssssttttoo. ........................
.GG.owwWwwwwwwwwo... owwwwWwwwossswo..... ..ddddwwwwWwwwowwwwwyoosssso.. ogGyooggtttt ....ossownnndddooo.. .ooSSssssttssstt. ........................
..ssoowwWwwwaaaawo.. owwwwWwwwwwwwwbbo... .dddwwwwwWwwwwwowwyyyyGoosssn. oyggyogtttss ....oddoonnnddddddo. ...oossssttsossto ........................
.G.ssssoowWaaaaaWwo. oWwwwwWWwwwwbbbbbo.. oddwwwwwWwwwwWwwoyyyGyyyGossnn .oooolotsoss ...oddddonnndddddddo ....osssSotssssto ........................
.G...oossswaaaaWwwo. owwwwwwwWWWbbbbbbo.. .oowwwwwWwwwWwwwwoyyGyyGnnnnno ...olllotsss ...oddndddddddnddddo ....oSsssoosrsst. ........................
G.......oowwwwWwwwwo owwwWwwwwwobbbbBbo.. .WWwwwwWwwwwWwwwWwoyynnnnnnoso ....olllotsr ....ooddndddddnddddo ...osSSssso.ssst. ........................
......oossswwWwwwwwo oWwwWwwwwobbbbBobo.. .WWwwwwWwwwWwwwwWwwonnnnnoSsso .....oolloss .....oddndddddnddddo ..ossSoSssso.ooo. ........................
.....osssSswwWwwwWwo owwwwWwwobbbbBoobbo. ..WWwwWwwwwWwwwWwwwoonnoossSSo ......oolllo ....odddndddddndddno .osSSo.oSsSso.... ........................
....osssSowwWwwwWwwo owwwwWwwobbbBo.obbo. ...oWwWwwwWwwwwWwwosssSSsssSSo ......oygloo ...odddnddddddnddndo osSSo...oooo..... ........................
...osssSowwWwwwWwwwo oWwwwwWwobbBo..obbo. ....oWWwwwWwwwWwwossssssssSSo. ......oygggl ..oddddndddddndddndo sSSo............. ........................
..osssSoowWwwwWwwwWo owwwwwWwoobbo...osso ....oWWwwWwwwwWwoosssSSoosssSo .......oyggg .odddndddddddnddndoo SSo.............. ........................
.ossSoo.oWwwwWwwwWwo .oWwwwwWwobbbo..osSo .....oWWwWwwwWwoosssSoo.osSSoo ........oogg .oddndddddddnddddno. So............... ........................
osssoo..oooooooooooo ..oooooooobsssoo.ooo .....osooooosssoo......osssso. ..........oo ..oooooooooooooooo.. o................ ........................`);
// The signs of the zodiac, in the points of the star.
const ZODIAC = [[128, 43, '..ss..\n.wssw.\nwwwwww\n.wwww.\n..ww..'], [117, 45, 'yy...\n.y..yy\n..yy..\nyy..y.'], [139, 44, 'GG....G\nGgGGG.G\n.GGGGGG\n.G.G.G.'], [112, 52, '.ddd.....\nd...d....\nd..d.d.d.\n.ddddddd.\n..dddddd.\n.d.d.d.dd'], [143, 52, 'tt.....tt\nt..ttt..t\n.tttttt..\n..ttttt..\n.t.t.t.t.'], [108, 59, 'ss...\nsst..\n.Stt.\n.tttt\n.t..t'], [151, 59, 's..s\nss.ss\n.sss.\nssss.\ns.s.s'],
  [111, 67, 'dd.....d\n..d..ddd\n.dd..ddd\n.dddddd.\n..dddd..\n..d..d..'], [144, 67, '.d..d...\n.dddd...\ndddd....\n..dddddd\n..dddddd\n..d.d..d'], [118, 76, '...ss.\n.sSss.\nssSS..\nS..ll.\n....ll'], [128, 76, 'w.wwww..\nwwwwwdw.\nw.wwww..\n..wwww.w\n.wdwwwww\n..wwww.w'], [140, 76, '.www...\nwdwwwww\n.wWWWWw\n..w...w']];

/** A quarter of the painted architecture. */
function quarter(p) {
  // The niche in the corner: a stone frame, a dark wall, and a shell with pearls at the round end.
  piece(p, [''], (l) => l.line([[24, 6], [66, 28]], sage[4], 25));
  p.line([[30, 9], [66, 28]], sage[2], 21).line([[30, 9], [66, 28]], cream, 19.4).line([[30, 9], [66, 28]], niche, 17);
  p.oval(66, 28, 7.6, 7.6, lilac[3]); for (const [x, y] of [[63, 20], [67, 19], [71, 21], [74, 25], [74, 30], [72, 34], [68, 36]]) p.line([[65, 28], [x, y]], lilac[2]).dot(x, y, gold[5]).dot(x + 1, y, gold[3]);
  // Pairs of blue columns above and below it, between blocks of stone.
  column(p, [50, -3], [73, 14]); column(p, [67, -4], [84, 10]); column(p, [27, 29], [56, 38]); column(p, [27, 41], [54, 46]);
  piece(p, [''], (l) => l.poly([[71, 19], [87, 13], [89, 18], [74, 24]], sage[4])); piece(p, [''], (l) => l.poly([[57, 36], [62, 37], [60, 51], [55, 51]], sage[4]));
  piece(p, [''], (l) => l.poly([[16, 18], [25, 22], [25, 47], [16, 44]], sage[4]).line([[19, 20], [19, 44]], sage[2]).line([[22, 22], [22, 45]], sage[5]));
  // The stone star round the middle, with a gilded field in each arm and a child in it.
  piece(p, [''], (l) => l.blob([[76, 22], [87, 20], [90, 28], [103, 36], [97, 48], [84, 45], [72, 46], [62, 48], [62, 40], [73, 37]], sage[4]));
  p.curve([[79, 25], [86, 23], [88, 30], [97, 37], [93, 44], [84, 42], [73, 43], [65, 45], [65, 42], [75, 39], [80, 32], [79, 25]], gold[4]);
  piece(p, [''], (l) => l.poly([[82, 27], [86, 33], [91, 38], [87, 41], [77, 40], [82, 35]], gold[5]), cream);
  p.stamp(81, 33, '..rr..\n.rrRr.\nr.rrrr\n..r.Rr\n.r...r', K);
  // Children between the columns, one with a sphere.
  p.stamp(25, 34, CHILD, K);
  piece(p, [''], (l) => l.curve([[60, 0], [64, 2], [67, 6]], skin[4], [4, 4, 3]).oval(67, 6, 1.8, 1.8, skin[5])); p.dots([[66, 4], [67, 4], [68, 5], [68, 6]], rust).dot(66, 7, line);
}

/** Somebody lying in a niche, with bare limbs and a cloak, and the thing that tells you who it is. */
function lounger(p, side, body, cape, thing) {
  piece(p, [side], (l) => {
    l.curve([[52, 21], [44, 24], [37, 21], [32, 22]], cape, [6, 5, 3.4, 2]); l.curve([[50, 20], [42, 16], [36, 9]], skin[4], [5, 4, 2.4]); l.curve([[50, 22], [41, 19], [31, 16]], skin[3], [5, 4, 2.4]);
    l.curve([[50, 21], [55, 23], [60, 26]], body, [7, 7.4, 6]); l.curve([[58, 23], [58, 17], [54, 13]], skin[4], [3, 2.8, 2.2]); l.curve([[57, 28], [53, 30], [49, 28]], skin[4], [3, 2.6, 2.2]); l.curve([[48, 18], [53, 24], [59, 29]], cape, [3, 2.6, 2.6]);
  });
  piece(p, [side], (l) => { l.stamp(61, 24, '.ttt.\ntsstt\nsosst\nsssst\nsosst\ntsstt\n.ttt.', K); thing?.(l); }, null);
}

/** A white field with red scrolls and a ribbon, for the scholar who sits in it, as it stands at the bottom left. */
function cartouche(p, sides) {
  piece(p, sides, (l) => { l.curve([[101, 91], [92, 92], [88, 99], [90, 106], [98, 109], [103, 106]], red[4], [1.6, 3, 4, 5, 4, 2.4]); });
  piece(p, sides, (l) => { l.curve([[88, 96], [91, 98], [90, 101]], skin[5], 1).curve([[92, 106], [96, 107], [99, 106]], skin[5], 1).stamp(94, 96, '..W.W.W..\n.WWWWWWW.\n..WSWSW..\n...WSW...\n....S....', K); }, null);
  piece(p, sides, (l) => l.curve([[99, 108], [106, 110.5], [114, 110.5], [122, 107]], cream, 4)); piece(p, sides, (l) => l.curve([[121, 106], [126, 108], [124, 111]], red[3], [4, 3, 2]));
}

export default (w, h) => {
  const p = new Pic(w, h, cream), q = p.layer(); quarter(q);
  for (const s of four) p.put(q, 0, 0, { flip: s.includes('x'), over: s.includes('y') });
  // The Sun, the Moon, a stargazer and a torch bearer, one in each corner.
  lounger(p, '', skin[4], red[4], (l) => l.line([[66, 23], [68, 20]], gold[5]).line([[68, 25], [71, 23]], gold[5]).line([[68, 27], [72, 27]], gold[5]).line([[68, 29], [71, 31]], gold[5]).line([[66, 31], [68, 34]], gold[5]).curve([[45, 24], [48, 28], [47, 32]], line)); lounger(p, 'x', skin[5], red[4], (l) => l.curve([[67, 22], [71, 26], [70, 31], [66, 34]], cream, [1, 2, 2, 1]));
  lounger(p, 'y', shade, gold[4], (l) => l.ring(53, 12, 2, 2, gold[5])); lounger(p, 'xy', cream, red[4], (l) => l.stamp(50, 10, '.r..\nryr.\n.ryg\n...g', K));

  // Corners: a view in a beaded ring, among red scrolls, and a dark blue panel with gilded instruments.
  piece(p, four, (l) => l.poly([[1, 14], [16, 14], [16, 32], [8, 30], [1, 32]], navy), cream);
  piece(p, four, (l, s) => l.stamp(4, 24, { '': '....gg...\n...gg.g..\n..g.g.g..\n.gggggg..\n.g..g..g.\ng...g...g', x: 'g...g...g\ng...g...g\ngg..g..gg\ng...g...g\ng...g...g\n.g..g..g.', y: '..ggggg..\n.g..g..g.\ngggggggg.\n.g..g..g.\n..ggggg..\n....g....', xy: '....g....\n...g.g...\n..g...g..\n.ggggggg.\ng.......g' }[s], K).line([[3, 30], [14, 30]], gold[2]).line([[14, 24], [14, 30]], gold[2]).line([[3, 24], [3, 30]], gold[2]), null);
  piece(p, four, (l) => { l.blob([[27, 15], [28, 8], [32, 4], [36, 8], [34, 14], [29, 18]], gold[4]); });
  piece(p, four, (l) => { l.curve([[22, 6], [28, 8], [30, 13], [25, 16], [22, 13]], red[4], [7, 6, 4.4, 3, 2]); l.curve([[14, 11], [19, 14], [19, 19], [15, 21], [13, 18]], red[4], [7, 6, 4, 3, 2]); l.curve([[1, 10], [6, 13], [7, 16], [3, 18]], red[4], [7, 5, 3, 2]); l.oval(10, 1, 16, 12, red[4]); l.curve([[27, -2], [31, 1], [31, 5]], red[4], [5, 4, 2]); });
  piece(p, four, (l) => { l.curve([[23, 8], [27, 10], [28, 13]], skin[5]).curve([[17, 13], [18, 16], [17, 19]], skin[5]).curve([[2, 13], [5, 14], [5, 16]], skin[5]).curve([[24, 0], [23, 6], [17, 11], [6, 12]], red[2]); l.oval(10, 1, 11.6, 8.6, (x, y) => ((x + y) % 2 ? gold[5] : gold[3])).oval(10, 1, 10, 7, (x, y) => (y > 4 + Math.sin(x / 2.4) * 1.3 ? sage[2] : dusk[2])).rect(5, 1, 3, 3, shade).rect(13, 2, 2, 2, sage[3]); }, null);
  // A winged creature under every panel, and a branch of laurel.
  piece(p, four, (l) => { l.stamp(0, 33, CREATURE, K).line([[18, 48], [5, 59]], sage[2]); for (let i = 0; i < 4; i++) l.dots([[17 - i * 3, 47 + i * 2.6], [16 - i * 3, 46 + i * 2.6], [16 - i * 3, 51 + i * 2.6], [15 - i * 3, 52 + i * 2.6]], sage[3]); }, null);
  piece(p, ends, (l) => l.oval(1, 60, 1.8, 1.8, red[4]).oval(1, 65, 1.8, 1.8, gold[4]).oval(4, 62, 1.4, 1.4, red[5]));

  // Two eight-sided views in red rings: a dark hall with an arch of light, and a sunset.
  piece(p, ends, (l) => l.oval(30, 62, 21, 17.4, red[3])); piece(p, ends, (l) => { for (let i = 0; i < 24; i++) { const t = (i / 24) * 2 * Math.PI; l.dot(30 + 19.4 * Math.cos(t), 62 + 15.8 * Math.sin(t), skin[5]); } }, null);
  piece(p, ends, (l) => { eight(l, 14, 49, 46, 75, 8, gold[4]); }); piece(p, ends, (l, s) => {
    eight(l, 16, 51, 44, 73, 7, dusk[1]); const in8 = l.layer(); eight(in8, 16, 51, 44, 73, 7, line);
    const v = l.layer(); if (s) v.oval(33, 63, 9, 8, skin[5]).oval(34, 64, 5, 5, gold[5]).rect(16, 69, 30, 6, dusk[0]); else v.oval(39, 60, 10, 9, dusk[2]).oval(41, 61, 7, 7, dusk[3]).rect(16, 68, 30, 6, dusk[0]);
    v.stamp(20, 57, '..oo....oo..\n.osso..osso.\n.osso..osso.\n.nnnn.orrrro\nnnnnnnorrrrr\nnnnnnnorrRrr\nnnlnnnorrRrr\nnnlnnnorRrrr\n.nllnnorRrro\n.nnnn..rrrr.', K); l.put(v, 0, 0, { only: (x, y) => in8.has(x, y) });
  }, null);
  piece(p, four, (l) => l.blob([[53, 52], [56, 55], [54, 60], [54, 63], [52, 63], [51, 56]], gold[4]));

  // Four pictures in gold frames along the edges, with people in them.
  piece(p, four, (l) => { eight(l, 86, -20, 121, 14, 5, gold[4]); }); piece(p, four, (l) => { eight(l, 88, -20, 119, 12, 4, cream); eight(l, 89, -20, 118, 11, 4, dusk[1]); }, null);
  piece(p, four, (l, s) => { l.rect(98, 0, 14, 8, dusk[2]).rect(101, 0, 2, 8, shade).rect(107, 0, 2, 8, shade); [90, 94, 99, 105, 110, 114].forEach((x, i) => { const c = [navy, rust, red[4], shade, niche, gold[3], dusk[0]][(i * 3 + s.length + (s === 'y' ? 2 : 0)) % 7]; l.stamp(x, i % 2, i % 3 ? 'cccc\ncccc\ncccc\n.cc.\n.ss.\n.ss.\n.tt.' : 'cccc\ncccc\ncccc\n.cc.\n.ss.\n.ss.\noooo\n.oo.', { ...K, c }); }); }, null);

  // Red cloth hung over the oval, with pink swags, gold fringe and tassels.
  whole(p, ['', 'y'], (l) => l.blob([[133, 80], [133, 94], [124, 95], [114, 94], [107, 91], [104, 84], [98, 78], [112, 78]], red[4]));
  whole(p, ['', 'y'], (l) => { for (const [x, y, u, v] of [[108, 84, 110, 91], [113, 85, 116, 93], [119, 88, 121, 94], [126, 88, 125, 94]]) l.line([[x, y], [u, v]], red[2], 2).line([[x + 2, y], [u + 2, v]], red[5]); for (let x = 107; x < 131; x += 2) l.dot(x, x < 114 ? round(91 + (x - 107) * 0.45) : 95, gold[5]); }, null);
  piece(p, four, (l) => { l.rect(105, 93, 2, 3, gold[4]).rect(101, 90, 2, 3, gold[4]); }); piece(p, four, (l) => l.curve([[97, 78], [104, 83], [113, 84]], skin[5], [3, 5, 3]));
  piece(p, ends, (l) => { l.blob([[96, 45], [86, 47], [81, 54], [80, 62], [81, 70], [86, 77], [96, 79]], red[4]); }); piece(p, four, (l) => l.line([[84, 53], [94, 56]], red[2], 2).line([[84, 51], [94, 54]], red[5]).line([[83, 59], [94, 60]], red[2], 2).dots([[80, 54], [79, 57], [79, 60], [83, 49]], gold[5]), null);

  cartouche(p, four);
  // Two scholars at the bottom, and two at the top, who sit the other way up.
  const robe = (a, b, c, d) => ({ ...K, w: a, W: b, a: c, ...d });
  piece(p, [''], (l) => { l.stamp(103, 90, SEATED, robe(sage[4], sage[2], skin[5])); l.stamp(142, 90, BENT, robe(shade, skin[3], shade, { b: lilac[3], B: lilac[2] })); }, null);
  piece(p, ['y'], (l) => { l.stamp(103, 90, SEATED, robe(cream, shade, shade, { t: line })); l.stamp(142, 90, BENT, robe(lilac[3], lilac[2], shade, { b: dusk[1], B: dusk[0] })); }, null);
  // Galileo at the left with his telescope, and Paolo the reckoner at the right with a sphere.
  piece(p, four, (l) => { l.curve([[73, 46], [64, 47], [58, 50], [57, 57], [60, 61]], red[4], [1.6, 4, 5, 4, 2]); l.curve([[74, 46], [78, 49], [75, 51]], red[4], [2, 2, 1.4]); });
  piece(p, ends, (l) => l.curve([[67, 50], [63, 56], [62, 62], [63, 68], [67, 74]], cream, 4));
  piece(p, [''], (l) => l.stamp(66, 52, turned(GALILEO), { ...K, t: dusk[1] }), null);
  piece(p, [''], (l) => l.line([[71, 47], [79, 55]], gold[3], 3).line([[70, 47], [73, 50]], gold[5]).rect(79, 55, 2, 2, skin[4]));
  piece(p, ['x'], (l) => l.stamp(65, 52, turned(SEATED), robe(lilac[3], lilac[2], gold[4])).oval(76, 52, 3.4, 3.4, gold[4]).ring(76, 52, 3.4, 1.4, line).line([[76, 48], [76, 56]], line), null);

  // The gold brackets with a child's face, and vases of flowers.
  whole(p, ['', 'y'], (l) => l.stamp(120, 91, MASK, K), null);
  whole(p, ['', 'y'], (l) => l.stamp(124, 111, '....e..e\n..e..ere\n.e.e.rrr\ne.ryeRrr\n.erRe.ey\ne.re.rrR\n.e.eerr.\n..e.oooo\n...osSss\n....osSS\n.....oss\n......oS\n....osss', K), null);

  // The oval in the middle, gold sky to the left and grey to the right.
  const oval = (l, k, c) => l.oval(112, 62, 19.5 - k, 21.5 - k, c).oval(151, 62, 19.5 - k, 21.5 - k, c).rect(112, 41 + k, 40, 43 - 2 * k, c);
  piece(p, [''], (l) => oval(l, 0, cream)); oval(p, 1, (x, y) => ((x + 2 * y) % 5 ? gold[4] : lilac[4])); oval(p, 3, (x, y) => ((x + 2 * y) % 5 ? gold[5] : lilac[5])); oval(p, 4, cream); oval(p, 5, (x) => (x < 104 ? gold[5] : x < 120 ? gold[4] : x < 158 ? dusk[2] : dusk[3]));
  p.oval(101, 62, 3, 3, cream);
  whole(p, ['', 'y'], (l) => l.curve([[115, 83], [120, 86], [126, 86], [132, 89]], lilac[5], [2, 4, 4, 4]));
  // The star of two triangles, with the signs of the zodiac.
  const T = [131.5, 38], B = [131.5, 86], [UL, UR, LR, LL] = [[106, 50], [157, 50], [157, 74], [106, 74]];
  piece(p, [''], (l) => l.poly([T, UR, LR, B, LL, UL], dusk[1]).poly([T, LR, LL], dusk[2]).poly([B, UL, UR], dusk[2]), red[3]);
  p.poly([[119, 51], [144, 51], [150, 62], [144, 73], [119, 73], [113, 62]], dusk[3]).oval(124, 55, 7, 3, skin[5]).oval(139, 53, 6, 2, skin[5]);
  for (const [a, b] of [[T, LL], [T, LR], [LL, LR], [B, UL], [B, UR], [UL, UR]]) { const flat = a[1] === b[1]; p.line([[a[0] + (flat ? 0 : 1), a[1] + (flat ? 1 : 0)], [b[0] + (flat ? 0 : 1), b[1] + (flat ? 1 : 0)]], gold[3]).line([a, b], gold[5]); }
  for (const [x, y, art] of ZODIAC) p.stamp(x, y, art, K);
  p.stamp(117, 53, LADIES, K);
  return p;
};
