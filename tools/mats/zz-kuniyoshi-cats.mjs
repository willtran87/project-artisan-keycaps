// After Utagawa Kuniyoshi's Cats Suggested as the Fifty-three Stations of the Tokaido.
import { Pic, shades } from './kit.mjs';

const cream = shades('#fbf0df'), ginger = shades('#eeb05c'), tan = shades('#c79a68'), soot = shades('#4a4258'), red = shades('#dc4a3c'), blue = shades('#4a78b0'), straw = shades('#e0b45a');
const ground = '#f3cbbb', glow = '#f6d5c5', line = '#33222e', pink = '#e8958a';

// The coats: body, its shadow, two kinds of patch, and the eyes.
const white = { w: cream[4], s: cream[2], a: cream[4], b: cream[4] }, black = { w: soot[2], s: soot[1], a: soot[2], b: soot[2], e: ginger[5], lit: soot[4] };
const pied = { ...white, a: soot[1], b: soot[1] }, calico = { ...white, a: soot[1], b: ginger[4] }, peach = { ...white, a: ginger[5], b: ginger[5] };
const orange = { w: ginger[4], s: ginger[3], a: ginger[3], b: ginger[5] }, tabby = { w: tan[4], s: tan[3], a: tan[2], b: straw[5] };

// Heads, dot by dot. # line, w coat, a and b patches, e eye, k dark, p ear, n nose.
const FRONT = `
.#.......#.
#a#.....#b#
#pa#####bp#
#aaawwwwbb#
#aawwwwwwb#
#wekwwwkew#
#wwwwnwwww#
.#wwkwkww#.
..#######..`;
const ASLEEP = FRONT.replace('ekwwwke', 'wwwwwww').replace('#wwwwnwwww#', '#wkkwnwkkw#');
const SIDE = `
...#....#..
..#a#..#b#.
..#aa##bb#.
.#waaaabbb#
.#wekwwwbb#
#wwwwwwwww#
#nwwwwwwww#
.#kkwwwww#.
..#######..`;
const DOWN = `
.#......#.
#a#....#b#
#ap####pb#
#aawwwwbb#
#aawwwwwb#
.#kkwwkk#.
.#wwwwww#.
..#wnnw#..
...####...`;

const MOUSE = `
..##.##
.#pm#p#
#mmmmm#
#m#mmm##
#pmmmmmm#
.########`;

/** Every pose stands on the line y = 32 and looks to the left. \`add\` puts on one part of the cat with a line round it, and patches as [kind, x, y, rx, ry]. */
const POSES = {
  sit(add, head) {
    add((l, c) => l.curve([[27, 30], [33, 30], [35, 26], [33, 23]], c.a, 3.2));
    add((l, c) => l.blob([[18, 17], [22, 16], [26, 17], [29, 23], [30, 29], [28, 32], [16, 32], [14, 29], [15, 23]], c.w), [['a', 28, 22, 3, 4], ['b', 15, 27, 3, 3]], [[[20, 26], [20, 31]], [[24, 26], [24, 31]], [[22, 28], [22, 31]]]);
    head(FRONT, 17, 9);
  },
  back(add, head, c, pic) {
    add((l) => l.curve([[17, 30], [12, 32], [8, 30], [8, 26]], c.a, 3.2));
    add((l) => { l.blob([[17, 12], [22, 10], [27, 12], [28, 17], [31, 24], [31, 30], [28, 32], [16, 32], [13, 30], [13, 24], [16, 17]], c.w); l.poly([[17, 13], [17, 8], [21, 11]], c.a); l.poly([[27, 13], [27, 8], [23, 11]], c.b); }, [['a', 25, 24, 4, 4], ['b', 18, 13, 2, 2]]);
    pic.curve([[17, 18], [22, 19.6], [27, 18]], red[4], 2);
  },
  side(add, head) {
    add((l, c) => l.curve([[28, 30], [34, 31], [38, 28], [37, 23]], c.a, 3.2));
    add((l, c) => l.blob([[15, 18], [20, 14], [25, 17], [30, 23], [31, 29], [29, 32], [14, 32], [15, 27], [14, 22]], c.w), [['a', 26, 20, 3, 4], ['b', 19, 24, 2.4, 2.4], ['a', 29, 30, 2, 2]], [[[20, 32], [20, 28], [23, 25], [27, 26]], [[17, 28], [17, 31]]]);
    head(SIDE, 10, 8);
  },
  loaf(add, head) {
    add((l, c) => l.blob([[13, 24], [17, 20], [24, 18], [31, 20], [35, 25], [35, 30], [31, 32], [16, 32], [12, 30]], c.w), [['a', 28, 20, 4, 3], ['b', 33, 27, 2.6, 3], ['b', 20, 21, 2, 2]], [[[25, 32], [24, 28], [27, 25], [31, 26]]]);
    add((l, c) => l.curve([[35, 29], [32, 31.6], [24, 31.6]], c.a, 2.6));
    head(ASLEEP, 7, 21);
  },
  curl(add, head) {
    add((l, c) => l.oval(22, 24, 12, 8, c.w), [['a', 27, 18, 4, 3], ['b', 14, 21, 3, 3], ['a', 32, 26, 2, 3]], [[[20, 24], [22, 20], [27, 20], [30, 24]]]);
    add((l, c) => l.curve([[33, 26], [31, 30], [25, 31.4], [18, 31]], c.a, 3));
    head(ASLEEP, 11, 21);
  },
  walk(add, head) {
    add((l, c) => l.curve([[32, 20], [37, 17], [37, 11], [40, 9]], c.a, 3));
    add((l, c) => { l.line([[16, 25], [13, 32]], c.s, 3); l.line([[31, 25], [35, 32]], c.s, 3); });
    add((l, c) => { l.blob([[13, 20], [20, 18], [27, 18], [33, 19], [35, 23], [32, 27], [18, 27], [12, 25]], c.w); l.line([[18, 25], [19, 32]], c.w, 3.4); l.line([[31, 24], [29, 32]], c.w, 3.4); }, [['a', 25, 19, 4, 3], ['b', 32, 23, 3, 3], ['b', 17, 25, 2, 2]]);
    head(SIDE, 6, 11);
  },
  eat(add, head, c, pic, food = blue) {
    add((l) => l.curve([[33, 30], [38, 31], [40, 27]], c.a, 3));
    add((l) => l.blob([[13, 23], [19, 18], [27, 16], [33, 20], [35, 27], [34, 32], [26, 32], [16, 32], [13, 29]], c.w), [['a', 28, 17, 4, 4], ['b', 19, 21, 3, 2.6], ['a', 34, 26, 2, 3]], [[[25, 32], [24, 27], [28, 24], [32, 26]], [[17, 28], [17, 31]]]);
    add((l) => { l.poly([[2, 28], [15, 28], [13, 32], [4, 32]], food[4]); l.rect(3, 28, 12, 1, cream[4]); });
    head(DOWN, 4, 19);
  },
  scratch(add, head) {
    add((l, c) => l.curve([[28, 30], [34, 31], [38, 29], [41, 31]], c.a, 3));
    add((l, c) => l.blob([[15, 19], [21, 15], [27, 18], [31, 24], [31, 30], [29, 32], [15, 32], [16, 27], [14, 23]], c.w), [['a', 28, 21, 3, 4], ['b', 19, 29, 2.4, 2.4]], [[[17, 28], [17, 31]]]);
    head(SIDE, 9, 9);
    add((l, c) => { l.oval(26, 27, 4, 3.6, c.w); l.curve([[25, 27], [19, 25], [18, 18]], c.w, [4.4, 3.4, 3]); }, [['a', 28, 28, 2, 2]]);
  },
  stretch(add, head) {
    add((l, c) => l.curve([[33, 18], [38, 15], [37, 9], [34, 7]], c.a, 3));
    add((l, c) => l.line([[31, 22], [35, 32]], c.s, 3.4));
    add((l, c) => { l.blob([[10, 27], [17, 25], [23, 20], [29, 16], [35, 18], [36, 23], [32, 26], [24, 28], [16, 32], [3, 32], [4, 29.6]], c.w); l.line([[31, 22], [30, 32]], c.w, 4); }, [['a', 30, 17, 4, 3], ['b', 22, 24, 3, 3]]);
    head(SIDE, 6, 18);
  },
  hunt(add, head, c, pic) {
    add((l) => l.curve([[35, 24], [40, 20], [38, 14], [40, 11]], c.a, 3));
    add((l) => l.blob([[13, 25], [19, 21], [26, 21], [33, 19], [38, 24], [37, 31], [34, 32], [9, 32], [9, 30], [13, 29]], c.w), [['a', 33, 20, 4, 3], ['b', 22, 22, 3, 2]], [[[28, 32], [28, 27], [32, 24], [35, 26]]]);
    head(SIDE, 6, 17);
    pic.stamp(0, 26, MOUSE, { '#': line, m: soot[4], p: pink });
  },
  roll(add, head, c, pic) {
    add((l) => l.curve([[34, 29], [39, 29], [41, 25]], c.a, 3));
    add((l) => { l.blob([[13, 26], [20, 23], [29, 23], [35, 26], [35, 30], [30, 32], [18, 32]], c.w); for (const s of [[[18, 25], [15, 19]], [[22, 25], [23, 18]], [[30, 25], [27, 19]], [[33, 27], [37, 20]]]) l.line(s, c.w, 3.4); }, [['b', 25, 27, 7, 2.6], ['a', 35, 28, 2, 3]]);
    pic.dots([[15, 19], [23, 18], [27, 19], [37, 20]], pink);
    head(FRONT, 5, 22);
  },
  arch(add, head) {
    add((l, c) => l.curve([[32, 18], [37, 14], [36, 7], [38, 5]], c.a, 3.4));
    add((l, c) => { l.line([[16, 22], [13, 32]], c.s, 3); l.line([[31, 22], [34, 32]], c.s, 3); });
    add((l, c) => { l.curve([[14, 21], [18, 15], [24, 13], [30, 16], [32, 21]], c.w, [7, 7.6, 7.6, 7.6, 7]); l.line([[17, 21], [18, 32]], c.w, 3.4); l.line([[31, 21], [29, 32]], c.w, 3.4); }, [['a', 25, 12, 4, 3]]);
    head(SIDE, 5, 13);
  },
  basket(add, head, c, pic) {
    add((l) => l.blob([[13, 22], [22, 20], [31, 22], [32, 28], [30, 32], [14, 32], [12, 28]], (x, y) => ((x + (y >> 1) * 2) % 4 < 2 ? straw[y & 1 ? 4 : 5] : straw[y & 1 ? 2 : 4])));
    add((l) => l.curve([[30, 23], [35, 25], [36, 30]], c.a, 3));
    add((l) => l.blob([[15, 22], [17, 17], [27, 17], [30, 22]], c.w), [['a', 27, 19, 3, 3]]);
    head(FRONT, 14, 9);
    add((l) => { l.oval(17, 22, 1.6, 2, c.w); l.oval(24, 22, 1.6, 2, c.w); });
  },
  robe(add, head) {
    add((l) => { l.blob([[15, 18], [22, 16], [30, 18], [33, 23], [40, 27], [40, 31], [33, 32], [24, 30], [12, 32], [3, 30], [3, 27], [11, 24]], soot[2]); l.each((k, x, y) => (y % 3 === 0 && (x + (y % 2) * 2) % 4 === 0 ? cream[2] : k)); }, [], [[[20, 22], [18, 29]], [[27, 22], [30, 29]]]);
    add((l) => l.curve([[18, 17], [22.5, 18.6], [27, 17]], red[4], 2.4));
    head(FRONT, 17, 7);
  },
};

function cat(p, pose, x, y, c, flip = false, extra) {
  const pic = new Pic(44, 34), add = (draw, patches = [], folds = []) => {
    const l = pic.layer(); draw(l, c);
    const on = l.layer().put(l), spots = l.layer(); for (const [k, u, v, rx, ry] of patches) spots.oval(u, v, rx, ry, c[k]);
    l.put(spots, 0, 0, { only: (u, v) => on.has(u, v) });
    l.each((k, u, v) => (k === c.w && !on.has(u, v + 1) ? c.s : k));
    if (c.lit) l.each((k, u, v) => (k === c.w && !on.has(u, v - 1) ? c.lit : k));
    for (const f of folds) l.curve(f, c.lit ?? line);
    l.outline(line); pic.put(l);
  };
  const head = (art, u, v) => pic.stamp(u, v, art, { '#': line, w: c.w, a: c.a, b: c.b, e: c.e ?? ginger[4], k: c.lit ?? line, p: pink, n: pink });
  POSES[pose](add, head, c, pic, extra);
  p.put(pic, flip ? x - 21 : x - 22, y - 32, { flip });
}

export default (w, h) => {
  const p = new Pic(w, h, ground);
  // The paper, with a lighter bloom in places.
  for (const [x, y, a, b] of [[40, 20, 46, 10], [150, 60, 60, 12], [60, 92, 50, 9], [206, 100, 40, 8]]) p.oval(x, y, a, b, glow);

  // Things that lie about: the red crests in blue, dried fish on a plate, a butterfly, a blue strip and the tall title board.
  for (const [x, y] of [[31, 6], [195, 6]]) { const l = p.layer(); l.oval(x - 3, y - 1, 3, 3, red[4]); l.oval(x + 3, y - 1, 3, 3, red[4]); l.oval(x, y + 1, 4.4, 2.6, red[4]); l.outline(blue[4]); l.outline(line); l.line([[x, y - 2], [x, y + 2]], red[2]); l.line([[x - 5, y - 2], [x - 3, y - 3]], red[5]); p.put(l); }
  { const l = p.layer(); l.oval(127, 79, 12, 4, blue[2]); l.oval(127, 78, 9, 2, blue[1]); l.outline(line); p.put(l); const b = p.layer(); b.blob([[119, 78], [120, 69], [124, 66], [131, 66], [135, 69], [135, 78], [127, 80]], (x, y) => ((x + (y >> 1) * 3) % 6 < 2 && y & 1 ? tan[2] : tan[4])); b.rim(() => straw[5], () => tan[2]); b.outline(line); p.put(b); }
  p.rect(0, 87, 7, 26, line).rect(0, 88, 6, 24, blue[4]); for (let y = 91; y < 110; y += 5) p.rect(1, y, 3, 2, blue[2]);
  p.rect(218, 6, 13, 47, line).rect(219, 7, 12, 45, straw[4]).rect(219, 7, 1, 45, straw[5]);
  for (let y = 12; y < 48; y += 9) { p.oval(225, y + 3, 1.6, 1, soot[2]); p.dots([[222, y + 1], [224, y], [226, y], [228, y + 1]], soot[2]); }
  for (const [y, k] of [[0, 1], [50, -1]]) { p.rect(217, y, 14, 7, line); p.rect(218, y + 1, 13, 5, soot[2]); p.rect(219, y + 2, 12, 1, soot[4]); }

  // The cats, row by row.
  const ROWS = [
    ['curl', 13, 27, pied], ['basket', 52, 27, pied], ['sit', 80, 26, white], ['walk', 109, 27, pied], ['curl', 140, 25, orange, 1], ['back', 168, 27, pied], ['hunt', 196, 27, peach],
    ['side', 15, 56, calico], ['loaf', 49, 54, pied], ['back', 79, 55, peach], ['sit', 103, 56, orange], ['curl', 133, 53, pied, 1], ['stretch', 165, 55, orange], ['scratch', 199, 55, pied],
    ['eat', 21, 83, white], ['roll', 57, 82, tabby], ['robe', 98, 84, white], ['arch', 158, 84, black], ['walk', 192, 83, peach, 1], ['sit', 220, 85, calico, 1],
    ['hunt', 31, 111, tabby], ['scratch', 65, 112, calico], ['sit', 95, 111, pied], ['basket', 119, 113, pied, 1], ['eat', 152, 112, pied], ['side', 183, 112, white, 1], ['curl', 212, 111, peach],
  ];
  for (const [pose, x, y, coat, flip] of ROWS) cat(p, pose, x, y, coat, !!flip);

  // A small red label by every cat, with a few dots in it.
  for (const [x, y] of [[10, 1], [31, 17], [64, 3], [88, 1], [110, 1], [152, 2], [178, 1], [36, 31], [62, 32], [90, 31], [113, 31], [146, 31], [183, 46], [211, 34], [4, 59], [38, 60], [81, 60], [111, 60], [135, 56], [184, 56], [9, 90], [31, 87], [78, 91], [104, 88], [134, 87], [167, 89], [198, 87], [226, 90]]) {
    p.rect(x, y, 5, 9, red[2]).rect(x, y, 4, 8, red[4]).rect(x, y, 1, 8, red[5]);
    p.dots([[x + 1, y + 1], [x + 2, y + 1], [x + 2, y + 2], [x + 1, y + 4], [x + 2, y + 5], [x + 1, y + 6]], line);
  }
  return p;
};
