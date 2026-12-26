// What moves at a meetup besides the people: fish, washing, steam, gulls, and pins that
// get knocked over. It is drawn over the baked picture before the people are, a few pixels
// at a time, and knows how near everything is, so whoever stands in front hides it.
// Where things are comes from venues.js, and tools/hall.mjs models them. No DOM in here.
//
// Everything follows from the time alone. At 0, which is what it stays at with animation
// off, everything is at rest.

import { mix } from '../../render/color.js';

const { sin, cos, floor, round, abs, max, min, hypot, PI } = Math;
const TAU = 2 * PI, NEAR = 0.12;                                     // how much nearer than its own background something is drawn. What is baked is saved in steps of 0.07
const chance = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const inks = new Map();
/** A colour as a canvas keeps it. */
const ink = (hex) => { if (!inks.has(hex)) inks.set(hex, (0xff000000 | (parseInt(hex.slice(5, 7), 16) << 16) | (parseInt(hex.slice(3, 5), 16) << 8) | parseInt(hex.slice(1, 3), 16)) >>> 0); return inks.get(hex); };
/** There and back again, from -1 to 1 once in every whole number. */
const sway = (t) => 1 - 4 * abs((((t % 1) + 1) % 1) - 0.5);

/** The big wheel behind the funfair: where its middle is on the back wall, how high, and how big it is. tools/hall.mjs paints it. */
export const WHEEL = [1.2, 1.6, 0.8];

const CAPS = ['#ff5d73', '#ffb13d', '#4fc08c', '#45a8ff', '#a76bff'];
// Little pictures, a letter for each pixel. A dot is nothing.
const PIN = ['.ww.', '.ww.', '.rr.', '.ww.', 'wwww', 'wwwg', 'wwwg', '.wg.'], DOWN = ['...ww.ww', 'wwwwwrww', '.ggg.gg.'];
const BALL = ['..bb..', '.bwbb.', 'bbbbbb', 'bbbbbd', '.bbdd.', '..dd..'];
const NOTE = ['.nnn', '.n.n', '.n.n', 'nn..', 'nn..'];
const FISH = {
  clown: ['..aaa..a', '.awaawaa', 'akwaawa.', '.awaawaa', '..aaa..a'], tang: ['...bbb...', '.bbbbbb.y', 'bkbddbbyy', '.bbbbbb.y', '...bbb...'], angel: ['...y....', '..yyy...', '.ykyky.y', 'ykykykyy', '.ykyky.y', '..yyy...', '...y....'], tiny: ['.ss.s', 'sksss', '.ss.s'],
  shark: ['..........gg..............', '.........ggg............g.', '...ggggggggggggg.......gg.', '.gkggggggggggggggggggggg..', 'ggggggggggggggggggggggg...', '.wwwwwwwwwgggggggg.....gg.', '...wwwwggwwwwg..........g.', '........gg................'],
};
const SCALES = { a: '#ff8a3d', w: '#fff6ea', k: '#22284a', b: '#3f6bff', d: '#1f3aa8', y: '#ffd84a', s: '#c8f4ff', g: '#4f78a6' };
const JELLY = [['..ppp..', '.pqqqp.', 'ppqqqpp', 'ppppppp', '.p.p.p.', '.p.p.p.', '..p.p..', '.p...p.'], ['.......', '..ppp..', '.pqqqp.', '.ppppp.', '..ppp..', '..p.p..', '..p.p..', '...p...']];
const RAVEN = [[
  '....kkkk.......', '...kbkkkk......', '.yyykwkkk......', '....kkkkkk.....', '....kkbkkkkk...', '.....kkbbkkkkk.', '.....kkkbbkkkkk', '......kkkkkk.kk', '.......kkkk....', '.......y..y....', '......yy.yy....',
], [
  '...............', '.......kkkkk...', '.....kkkbkkkkk.', '...kkkkbbkkkkkk', '..kkkkkkbbkk.kk', '.kwkkkkkkk.....', 'ykkk...kkk.....', 'y......y..y....', '......yy.yy....',
], [
  'kk...........kk', 'kkkk.......kkkk', '.kbkkk...kkkbk.', '..kkbkkkkkkkk..', '....kkkkkkk....', '..yykwkkkkkk...', '.....kkkkkkkk..', '............kk.',
], [
  '..yykwkkk......', '....kkkkkkk....', '..kkkkkkkkkkk..', '.kkbkkkkkkkbkk.', 'kkkk..kkkkk.kkk', 'kk.......kkk.kk', 'k............kk',
]];
const TIT = [['.bb...', 'ybwg..', '.yyggb', '.yyy..', '..k...'], ['......', '.bb...', 'ybwggb', '.yyyg.', '..k...']], CAR = ['...k....', '...k....', 'rrrrrrrr', 'rwwrrwwr', 'rwwrrwwr', 'rrrrrrrr', '.rrrrrr.'];
const FLIGHT = ['b.......', 'bw...w..', 'wwwwwwww', '...ww...', '....w...'], BEACH = ['..www..', '.rrwyy.', 'rrrwyyy', 'wwwwwww', 'bbbwggg', '.bbwgg.', '..www..'];
const RAY = ['....g....', '..ggwgg..', 'ggggggggg', '..ggggg..', '....g....', '....g....'], GULL = [['w.......w', 'gww...wwg', '..gwwwg..', '....y....'], ['.........', '..wwwww..', 'wwggwggww', '....y....']];
const HORSE = [['................gg......', '................mhh.....', '...............mhhhh....', '..............mmhhkhh...', '..............mmhhhhhh..', '.............mmhhh.hh...', '.m....rrrr...mhhhh......', 'mm...grrrrg..hhhh.......', 'mmhhhhrrrrhhhhhhh.......', 'mhhhhhhrrhhhhhhh........', 'm.hhhhhhhhhhhhhh........', '..hhhhhhhhhhhhh.........', '..hhhhhhhhhhhhhh........', '..hhh......hhhhhh.......', '.hhh.........hhhhh......', 'hhh.............hh......', 'hh..............hh......', 'kk..............kk......'], ['................gg......', '................mhh.....', '...............mhhhh....', '..............mmhhkhh...', '..............mmhhhhhh..', '.............mmhhh.hh...', '.m....rrrr...mhhhh......', 'mm...grrrrg..hhhh.......', 'mmhhhhrrrrhhhhhhh.......', 'mhhhhhhrrhhhhhhh........', 'm.hhhhhhhhhhhhhh........', '..hhhhhhhhhhhhh.........', '..hhhh....hhhh..........', '..hh.hh....hhhh.........', '...hh.hh......hh........', '....hh.kk......hh.......', '.....kk........kk.......']];
const TOMCAT = [['........d.d', 'd.......ddd', '.d......dyd', '.ddddddddd.', '..dddddddd.', '..ddddddd..', '..d.d..d.d.', '.d..d..d..d'], ['........d.d', '.d......ddd', 'd.......dyd', '.ddddddddd.', '..dddddddd.', '..ddddddd..', '...dd..dd..', '...dd..dd..']];
const PARCEL = ['..aaaaaa..', '.aaattaaa.', 'aaaattaaaa', 'abaattaacc', 'bbbbttcccc', 'bbbbttcccc', 'bbbbttcccc', '.bbbttccc.', '...bttc...'];
const WINGS = [['cc.cc', 'ccccc', '.c.c.'], ['.c...', '.cc..', '.cc..']], PIGEON = [['.pp....', 'ykpggg.', '..ggggd', '...r.r.'], ['.......', '...ggg.', '.ppgggd', 'ykpr.r.']];

/** What draws on a window of the picture: { plan, w, h, x, y, all, deep }, as hall.js has it. */
function pen({ plan, w, h, x: cx, y: cy, all, deep }) {
  const dot = (px, py, near, colour) => { if (px < 0 || py < 0 || px >= w || py >= h) return; const k = py * w + px; if (near <= deep[k] || all[k] >>> 24 === 0) return; deep[k] = near; all[k] = colour; };
  /** Where a place in the room is in the window, and how near. */
  const at = (x, y, z, lift = NEAR) => { const [px, py] = plan.project(x, y, z); return [round(px) - cx, round(py) - cy, plan.nearness(x, y, z) + lift]; };
  return {
    at, dot,
    spot: (x, y, z, hex, wide = 1, tall = wide, lift) => { const [px, py, near] = at(x, y, z, lift), c = ink(hex); for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) dot(px + i, py + j, near, c); },
    /** A little picture with its middle at a place. `clip` says which places along the back wall it may be seen at. */
    stamp(rows, colours, x, y, z, { flip = false, lift, clip } = {}) {
      const [px, py, near] = at(x, y, z, lift), wide = rows[0].length, left = px - (wide >> 1), top = py - (rows.length >> 1);
      if (left > w || top > h || left + wide < 0 || top + rows.length < 0) return;
      rows.forEach((row, j) => { for (let i = 0; i < wide; i++) { const c = colours[row[flip ? wide - 1 - i : i]]; if (c && (!clip || clip(x + (i - wide / 2) / 45))) dot(left + i, top + j, near, ink(c)); } });
    },
    /** Light on the floor, `r` metres across each way. It falls on whatever stands there too. */
    pool(x, y, r, much, hex) {
      const [px, py, near] = at(x, y, 0, 1.1), c = ink(hex), rx = round(r * 50), ry = round(r * 25);
      for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) {
        const a = px + i, b = py + j, k = b * w + a, far = (i / rx) ** 2 + (j / ry) ** 2;
        if (a < 0 || b < 0 || a >= w || b >= h || far > 1 || near <= deep[k] || deep[k] < near - 2.6 || all[k] >>> 24 === 0) continue;
        const was = all[k], some = far > 0.86 ? much * 0.5 : much, blend = (s) => min(255, round(((was >> s) & 255) * (1 + some * 0.9) + ((c >> s) & 255) * some * 0.16));
        all[k] = (0xff000000 | (blend(16) << 16) | (blend(8) << 8) | blend(0)) >>> 0;
      }
    },
    /** From one place to another, a pixel wide. */
    line(from, to, hex, wide = 1, lift = NEAR) {
      const a = at(...from, lift), b = at(...to, lift), n = max(1, abs(a[0] - b[0]), abs(a[1] - b[1])), c = ink(hex);
      for (let i = 0; i <= n; i++) for (let j = 0; j < wide; j++) dot(round(a[0] + ((b[0] - a[0]) * i) / n) + j, round(a[1] + ((b[1] - a[1]) * i) / n), a[2] + ((b[2] - a[2]) * i) / n, c);
    },
    /** A puff of something you can see through, `r` pixels wide each way. */
    puff(x, y, z, r, much, hex = '#ffffff', lift = 0.3) {
      const [px, py, near] = at(x, y, z, lift), c = ink(hex);
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const a = px + i, b = py + j, k = b * w + a;
        if (a < 0 || b < 0 || a >= w || b >= h || i * i + j * j > r * r + 1 || near <= deep[k] || all[k] >>> 24 === 0) continue;
        const was = all[k], blend = (s) => round(((was >> s) & 255) + (((c >> s) & 255) - ((was >> s) & 255)) * much);
        all[k] = (0xff000000 | (blend(16) << 16) | (blend(8) << 8) | blend(0)) >>> 0;
      }
    },
  };
}

/** Steam, or smoke: puffs that rise, spread and thin out. */
function steam(draw, t, x, y, z, { n = 3, high = 0.6, big = 4, speed = 0.45, much = 0.42, hex } = {}) {
  if (!t) return;
  for (let i = 0; i < n; i++) { const age = (t * speed + i / n + chance(x, i)) % 1; draw.puff(x + 0.05 * sin(age * 5 + i * 2 + x), y, z + age * high, 1 + round(age * big), much * min(1, (1 - age) * 1.8), hex); }
}
/** Music, on its way up. */
function notes(draw, t, x, y, z, colours) {
  if (t) for (let i = 0; i < 2; i++) { const age = (t * 0.32 + i / 2 + chance(x, i)) % 1; if (age < 0.85) draw.stamp(NOTE, { n: colours[(i + floor(t * 0.32 + i / 2 + chance(x, i))) % colours.length] }, x + 0.14 * sin(age * 7 + i), y, z + age * 0.8, { lift: 0.3 }); }
}

/** Fire, `wide` metres of it and as high as that comes to. */
function fire(draw, t, x, y, z, wide, high, lift = 0.2) {
  const n = max(3, round(wide / 0.055));
  for (let i = 0; i < n; i++) {
    const at = i - (n - 1) / 2, tall = (1 - abs(at) / (n * 0.66)) * high * (1 + 0.35 * sin(t * 7 + i * 1.9 + x) + 0.2 * sin(t * 13 + i * 4));
    for (let up = 0; up < tall; up += 0.022) draw.spot(x + at * 0.055, y, z + up, up < tall * 0.35 ? '#fff0a8' : up < tall * 0.7 ? '#ffb13d' : '#ff6a3a', up < tall * 0.6 ? 3 : 2, 1, lift);
  }
}

const GAME = 8, ROLL = 1.5;                                          // seconds between two throws on a lane, and for the ball to get there
/** The things on a venue's floor plan that move, by kind: what to draw for one of them at a time. */
const THINGS = {
  counter: (p, draw, t) => steam(draw, t, p.x + 0.75, p.y, 1.1, { n: 2, high: 0.4, big: 3 }),
  urn: (p, draw, t) => { for (const at of [-0.7, -0.38]) steam(draw, t, p.x, p.y + at, 1.0, { n: 2, high: 0.4, big: 3, much: 0.34 }); },
  piano: (p, draw, t, { kit }) => notes(draw, t, p.x + 0.2, p.y, 1.2, ['#fff1d2', kit.accent]),
  jukebox: (p, draw, t) => { notes(draw, t, p.x, p.y - 0.3, 1.45, ['#ffd84a', '#4fe0d4', '#ff7a6a']); for (let i = 0; i < 4; i++) draw.spot(p.x + (i % 2 ? 0.28 : -0.28), p.y - 0.27, 0.3 + ((i * 0.31 + t * 0.35) % 0.75), '#fffbe0', 1, 3); },
  speaker: (p, draw, t) => { if (t && t * 2 % 1 < 0.3) draw.spot(p.x, p.y - 0.25, 0.38, '#fff1d2', 2, 2, 0.15); notes(draw, t, p.x, p.y - 0.2, 1.35, ['#ffd77a', '#ff9a6a', '#7fe0d0']); },
  deck: (p, draw, t) => {
    for (const s of [-0.62, 0.3]) for (const e of [0, PI]) { const a = -t * 3.5 + e + s, r = 0.115; draw.spot(p.x + s - 0.03 + r * cos(a), p.y + r * sin(a), 0.815, e ? '#7a7690' : '#a9a6c0', 2, 1); }
    for (let i = 0; i < 4; i++) { const n = t ? 1 + floor(3 * abs(sin(t * (5 + i) + i * 2))) : 1; for (let j = 0; j < n; j++) draw.spot(p.x - 0.25 + i * 0.055, p.y - 0.12, 0.83 + j * 0.03, j > 1 ? '#ff5d73' : '#7dff9a'); }
  },
  range: (p, draw, t) => { for (let i = 0; i < 6; i++) steam(draw, t, p.x - p.w + 0.35 + i * 0.54, p.y - 0.05, 1.02, { n: 3, high: 0.62, big: 5, much: 0.36 }); },
  pressure: (p, draw, t) => { const a = 2.2 - 1.5 * (0.5 + 0.5 * sin(t * 0.5)) - 0.05 * sin(t * 23) * (t ? 1 : 0); for (let i = 0; i < 4; i++) draw.spot(p.x + cos(a) * i * 0.022, p.y - 0.05, 1.13 + sin(a) * i * 0.022, '#d8433b', 1, 1, 0.16); },
  uvbox: (p, draw, t) => { const on = 0.5 + 0.5 * sin(t * 1.3); draw.pool(p.x + 0.72, p.y, 0.5, 0.18 + 0.2 * on, '#a98aff'); for (let i = 0; i < 9; i++) draw.spot(p.x + 0.29, p.y - 0.33 + i * 0.082, 1.115, on > 0.45 ? '#efe4ff' : '#c9b0ff', 3, 1, 0.14); },
  buffer: (p, draw, t) => { for (const s of [-0.28, 0.28]) for (let i = 0; i < 3; i++) { const a = -t * 9 + (i * TAU) / 3; draw.spot(p.x + cos(a) * 0.11, p.y + s - 0.055, 0.84 + sin(a) * 0.11, s < 0 ? '#ffd3da' : '#d9d2c4', 2, 1, 0.16); } if (t) for (let i = 0; i < 5; i++) { const age = (t * 1.9 + i / 5) % 1; draw.spot(p.x - 0.14 - age * 0.24, p.y - 0.28 + 0.1 * chance(i, 2), 0.84 + 0.05 * i * age - 0.5 * age * age, '#fff1d2', 1, 1, 0.2); } },
  // Nobody has touched it. It is only that kind of floor.
  drumkit: (p, draw, t) => { for (const [x, y, z, r, s] of [[-0.68, -0.05, 1.0, 0.2, 1], [0.64, -0.08, 1.08, 0.23, 2]]) { const go = t ? sin(t * 5 + s * 2) * max(0, sin(t * 0.7 + s)) : 0, at = floor(((t * 0.4 + s * 0.4) % 1) * 7); draw.spot(p.x + x - r * 0.7 + at * r * 0.2, p.y + y - r * 0.55, z + 0.012 * go, '#fff6cf', 2, 1, 0.16); } },
  amps: (p, draw, t, { kit }) => notes(draw, t, p.x - 0.3, p.y, 1.35, ['#ffd27a', kit.accent]),
  hangmic: (p, draw, t) => { if (t % 2.4 < 1.5) draw.spot(p.x, p.y - 0.045, 1.46, '#ff5d50', 1, 1, 0.16); },
  // One after another, through the bit that reads them. It never quite catches the last one.
  belt: (p, draw, t) => {
    for (let i = 0; i < 5; i++) { const along = (t * 0.075 + i / 5) % 1, y = p.y + p.d * 0.94 * (1 - 2 * along), c = [['#d9a066', '#b98049', '#c8904f'], ['#8fc3e8', '#5f93c0', '#77abd6'], ['#e7d6b0', '#c4ae84', '#d6c398'], ['#ef8a7a', '#c45f55', '#db7568'], ['#d9a066', '#b98049', '#c8904f']][i]; draw.stamp(PARCEL, { a: c[0], b: c[1], c: c[2], t: i % 2 ? '#fff6e6' : '#c93a31' }, p.x + 0.03 * sin(i * 4), y, 0.68, { lift: 0.16 }); }
    if (t) { const on = p.d * 0.94, near = [0, 1, 2, 3, 4].some((i) => abs(on * (1 - 2 * ((t * 0.075 + i / 5) % 1)) + 0.05) < 0.16); for (let i = -5; i < 6; i++) draw.spot(p.x + i * 0.045, p.y - 0.2, 1.0, near ? '#ff5d50' : '#8f3038', 2, 1, 0.22); }
  },
  // Six of them, up and down and round, and each has a name on its neck.
  gallopers: (p, draw, t) => {
    const turn = t * 0.34 + 0.35, r = p.r * 0.72;
    for (let i = 0; i < 6; i++) {
      const a = turn + (i * TAU) / 6, x = p.x + r * cos(a), y = p.y + r * sin(a), z = 0.8 + 0.12 * sin(t * 1.7 + i * 2.1), c = ['#fff6ea', '#d9a066', '#fff6ea', '#7a5a68', '#fff6ea', '#e8b7a0'][i];
      draw.line([x, y, 0.24], [x, y, 1.86], '#ffd25a', 1, 0.1);
      draw.stamp(HORSE[sin(t * 1.7 + i * 2.1) > 0 ? 0 : 1], { h: c, m: ['#e5473f', '#2f8d9a', '#7f5fb8'][i % 3], r: CAPS[i % 5], g: '#ffd25a', k: '#2b2034' }, x, y, z, { flip: sin(a) > 0, lift: 0.16 });
    }
    // The lamps round the edge chase each other.
    for (let i = 0; i < 32; i++) { const a = -PI + ((i + 0.5) / 32) * TAU; if (sin(a) > 0.5) continue; const on = (i + floor(t * 5)) % 3 === 0; draw.spot(p.x + (p.r + 0.05) * cos(a), p.y + (p.r + 0.05) * sin(a), 1.96, on ? '#fff6cf' : '#ffb35a', on ? 2 : 1, on ? 2 : 1, 0.2); }
    if (t) draw.puff(p.x, p.y - p.r, 1.9, 12, 0.05 + 0.02 * sin(t * 5), '#ffd892', 0.4);
  },
  stall: (p, draw, t) => { for (const s of [-0.5, 0, 0.5]) steam(draw, t, p.x + (p.n % 2 ? 0.1 : 0), p.y + s, 1.02, { n: 3, high: 0.5, big: 4, much: p.n % 2 ? 0.3 : 0.42, hex: p.n % 2 ? '#d8cfe0' : undefined }); },
  loco: (p, draw, t) => steam(draw, t, p.x, p.y - p.d + 0.42, 1.98, { n: 6, high: 0.95, big: 9, speed: 0.28, much: 0.5 }),
  // Round and round.
  washer: (p, draw, t) => {
    for (const k of [0, 1]) {
      const n = p.n * 2 + k, spin = n % 5 === 3 ? 0 : (n % 2 ? 1 : -1) * (2.2 + (n % 3));
      for (let i = 0; i < 3; i++) { const a = t * spin + i * 2.1 + n, r = 0.1; draw.spot(p.x + r * cos(a) - 0.02, p.y - 0.34, 0.37 + k * 0.8 + r * sin(a), [CAPS[(n + i * 2) % 5], '#fff6ea', mix(CAPS[(n + 2) % 5], '#ffffff', 0.5)][i], 3, 2, 0.16); }
    }
  },
  printers: (p, draw, t) => { for (let i = 0; i < 3; i++) { const x = p.x - 0.79 + i * 0.79 + 0.17 * sway(t * (0.5 + i * 0.13) + i * 0.3); draw.spot(x - 0.03, p.y - 0.09, 1.02, '#2b2a38', 4, 4, 0.16); draw.spot(x, p.y - 0.09, 0.95, t * 3 % 1 < 0.5 ? '#ffe25a' : '#ffb13d', 1, 1, 0.2); } },
  workbench: (p, draw, t) => { for (const at of [0.2, 1.32]) steam(draw, t, p.x + at, p.y - 0.12, 0.86, { n: 2, high: 0.45, big: 2, much: 0.4 }); },
  laser: (p, draw, t) => { const a = t * 2.4, x = p.x + 0.16 * sin(a * 1.3), y = p.y - 0.08 + 0.34 * sin(a); if (t) draw.puff(x, y, 0.9, 3, 0.4, '#ff5d73', 0.2); draw.spot(x, y, 0.9, '#fff1e6', 1, 1, 0.25); },
  firepit: (p, draw, t) => {
    if (t) draw.puff(p.x, p.y, 0.4, 13, 0.12, '#ffb13d', 0.5);
    for (let i = 0; i < 9; i++) {
      const x = p.x + (i - 4) * 0.055, y = p.y + 0.1 * sin(i * 2.3), tall = (1 - abs(i - 4) / 6) * (0.26 + 0.14 * sin(t * 7 + i * 1.9) + 0.08 * sin(t * 13 + i * 4));
      for (let z = 0; z < tall; z += 0.022) draw.spot(x, y, 0.2 + z, z < tall * 0.35 ? '#fff0a8' : z < tall * 0.7 ? '#ffb13d' : '#ff6a3a', z < tall * 0.6 ? 3 : 2, 1, 0.2);
    }
    if (t) for (let i = 0; i < 4; i++) { const age = (t * 0.55 + i / 4) % 1; draw.spot(p.x + 0.16 * sin(i * 5 + age * 4), p.y, 0.45 + age * 0.9, age < 0.5 ? '#ffe08a' : '#ff8a4a', 1, 1, 0.3); }
  },
  // Three lanes, and somebody good on every one.
  lanes: (p, draw, t) => {
    for (let lane = 0; lane < 3; lane++) {
      const x = p.x + (lane - 1) * 1.4, clock = t ? t + lane * 2.9 : -0.1, game = floor(clock / GAME), at = t ? clock - game * GAME : -1, start = p.y - p.d + 0.1, end = p.y + 0.78, strike = chance(game, lane) > 0.4, aim = (chance(lane, game) - 0.5) * 0.14, fell = at - ROLL;
      // Four rows of them, the one at the front nearest you.
      let n = 0;
      for (let row = 3; row >= 0; row--) for (let i = 0; i <= row; i++) {
        const px = x + (i - row / 2) * 0.17, py = end + 0.1 + row * 0.12, id = n++, hit = strike || chance(id, game + lane * 7) > 0.35;
        if (fell < 0 || !hit) { if (fell < 3.6 || fell > 5) draw.stamp(PIN, { w: '#fffaf0', g: '#d3c6cf', r: '#ff4d5e' }, px, py, 0.17); continue; }
        if (fell > 2.2) { if (fell > 5) draw.stamp(PIN, { w: '#fffaf0', g: '#d3c6cf', r: '#ff4d5e' }, px, py, 0.17); continue; }
        const fly = min(1, fell * 2.4), out = (px - x - aim) * 1.3 * fly + (chance(id, 3) - 0.5) * 0.3 * fly;
        draw.stamp(DOWN, { w: '#fffaf0', g: '#d3c6cf', r: '#ff4d5e' }, max(x - 0.42, min(x + 0.42, px + out)), py + fly * 0.18 * chance(id, 5), 0.1 + 0.3 * max(0, sin(fly * PI)) * chance(id), { flip: id % 2 > 0 });
      }
      if (at < 0 || at > ROLL + 0.35) continue;
      const c = ['#45a8ff', '#ff5d73', '#4fc08c'][(lane + max(0, game)) % 3], go = at / ROLL;
      draw.stamp(BALL, { b: c, w: '#ffffff', d: mix(c, '#1b1430', 0.4) }, x + aim * go, start + (end - start) * go, 0.15, { lift: 0.18 });
    }
  },
  pond: (p, draw, t) => {
    const z = p.holds === 'rays' ? 0.35 : 0.19;
    for (let i = 0; i < 3; i++) {
      const a = t * (0.35 + i * 0.09) * (i % 2 ? -1 : 1) + i * 2.2 + 0.6, wide = p.w * (0.72 - i * 0.16), deep_ = p.d * (0.58 - i * 0.14), x = p.x + wide * cos(a), y = p.y + deep_ * sin(a), right = -sin(a) * (i % 2 ? -1 : 1) > 0;
      if (p.holds === 'rays') draw.stamp(sin(t * 4 + i) > 0 ? RAY : RAY.map((r, j) => (j === 2 ? '.ggggggg.' : r)), { g: ['#2b5a94', '#3f5f8c', '#24508a'][i], w: '#a9d8f0' }, x, y, z);
      else draw.stamp(sin(t * 6 + i) > 0 ? ['.aaaa.a', 'aawaaa.', '.aaaa.a'] : ['.aaaa..', 'aawaaaa', '.aaaa..'], { a: ['#ff7a3d', '#fff6ea', '#ffb13d'][i], w: ['#fff6ea', '#ff7a3d', '#fff6ea'][i] }, x, y, z, { flip: right });
    }
  },
  jelly: (p, draw, t) => {
    for (let i = 0; i < 3; i++) { const phase = chance(p.x, i), z = 1.1 + 0.52 * sin(t * (0.28 + phase * 0.2) + phase * TAU + i * 2.1), c = ['#ff9ad0', '#c9a5ff', '#ffc9a0'][(i + floor(p.x + 20)) % 3]; draw.stamp(JELLY[sin(t * 2.4 + i * 2) > 0 ? 0 : 1], { p: c, q: mix(c, '#ffffff', 0.55) }, p.x - 0.06 + 0.14 * sin(i * 2.6 + t * 0.21), p.y - 0.2, z, { lift: 0.3 }); }
    if (t) for (let i = 0; i < 4; i++) { const age = (t * 0.25 + chance(i, p.x)) % 1; draw.spot(p.x - 0.2 + 0.4 * chance(p.x, i + 9), p.y - 0.25, 0.42 + age * 1.4, '#e8fbff', 1, 1, 0.3); }
  },
  // It has not touched the sides since it was put up.
  pendulum: (p, draw, t) => {
    const turn = 0.5 + t * 0.02, far = 0.46 * cos(t * 1.7), x = p.x + far * cos(turn), y = p.y + far * sin(turn), top = draw.at(p.x, p.y, 2.7), low = draw.at(x, y, 0.36);
    for (let j = top[1]; j < low[1]; j++) { const s = (j - top[1]) / (low[1] - top[1]); draw.dot(round(top[0] + (low[0] - top[0]) * s), j, top[2] + (low[2] - top[2]) * s, ink('#b9a78a')); }
    draw.stamp(['..bbb..', '.bwwbb.', 'bbwbbbb', 'bbbbbbd', 'bbbbbdd', '.bbddd.', '...d...'], { b: '#e9b84f', w: '#fff1b8', d: '#a9762f' }, x, y, 0.24, { lift: 0.2 });
  },
  hearth: (p, draw, t) => {
    if (t) draw.puff(p.x + 0.1, p.y - 0.6, 0.55, 20, 0.1 + 0.03 * sin(t * 9), '#ffb13d', 0.6);
    fire(draw, t, p.x + 0.02, p.y - 0.52, 0.32, 0.72, 0.36); fire(draw, t + 3, p.x + 0.56, p.y - 0.05, 0.32, 0.3, 0.3);
    if (t) for (let i = 0; i < 5; i++) { const age = (t * 0.6 + i / 5) % 1; draw.spot(p.x - 0.2 + 0.5 * chance(i, floor(t * 0.6 + i / 5)), p.y - 0.62, 0.5 + age * 0.45, age < 0.5 ? '#ffe08a' : '#ff8a4a', 1, 1, 0.3); }
  },
  torch: (p, draw, t, { plan }) => { const y = plan.hall.y - 0.21; if (t) draw.puff(p.x, y, 1.72, 11, 0.13 + 0.04 * sin(t * 8 + p.x), '#ffb13d', 0.3); fire(draw, t + p.x, p.x, y, 1.56, 0.2, 0.24); },
  // On a wire that somebody is always walking into.
  bulb: (p, draw, t, { plan }) => {
    const a = 0.24 * sin(t * 1.7) * (0.55 + 0.45 * sin(t * 0.23 + 1)), top = plan.hall.tall + 0.25, long = 0.72, x = p.x + long * sin(a), z = top - long * cos(a);
    if (t) draw.pool(p.x + 2.3 * sin(a), p.y, 1.25, 0.42, '#ffe2a0');
    draw.line([p.x, p.y, top], [x, p.y, z], '#1d1a28', 1, 0.3); if (t) draw.puff(x, p.y, z - 0.12, 17, 0.2, '#ffe9a8', 0.5);
    draw.stamp(['.....ggg.....', '....gGGGg....', '..ggGGGGGgg..', '.gGGGGGGGGGg.', 'ggggggggggggg', '....wwwww....', '....wwwww....', '.....www.....'], { g: '#2f6b5c', G: '#4b9a83', w: '#fff6d0' }, x, p.y, z - 0.06, { lift: 0.4 });
    if (t) draw.spot(x + 0.2 * sin(t * 5.3), p.y, z - 0.08 + 0.13 * sin(t * 7.1 + 1), '#d9cfe8', 2, 1, 0.45);
  },
  ropeladder: (p, draw, t, { plan }) => {
    const top = plan.hall.tall - 0.12, at = (s, z) => { const low = 1 - z / top; return [p.x + s + 0.26 * low * sin(t * 1.15 - low * 0.8) * (t ? 1 : 0), p.y, z]; };
    for (const s of [-0.17, 0.17]) for (let z = 0.2; z < top - 0.05; z += 0.2) draw.line(at(s, z), at(s, min(top, z + 0.2)), '#f0dfb8', 1, 0.2);
    for (let z = 0.28; z < top; z += 0.27) draw.line(at(-0.2, z), at(0.2, z), '#a8703f', 2, 0.24);
  },
  orrery: (p, draw, t) => { [[0.22, 1.1, '#ff8a5a', 3], [0.33, 0.62, '#6fc8ff', 4], [0.45, 0.33, '#e9bd57', 4]].forEach(([r, speed, c, big], i) => { const a = t * speed + i * 2.2; draw.spot(p.x + r * cos(a) - 0.03, p.y + r * sin(a), 0.93, c, big, big, 0.14); draw.spot(p.x + r * cos(a) - 0.03, p.y + r * sin(a), 0.93, mix(c, '#ffffff', 0.6), 1, 1, 0.16); }); },
  // The board still remembers being wet.
  divingboard: (p, draw, t, { plan }) => {
    const y = plan.hall.y - 1.28, top = plan.hall.tall - 0.06, age = t ? (t * 0.55) % 1 : 0;
    if (age < 0.42) { const drop = age < 0.14 ? 0 : ((age - 0.14) / 0.28) ** 2; draw.spot(p.x, y, top * (1 - drop) + 0.02, '#8fe0f5', 1, age < 0.14 ? 1 : 3, 0.2); }
    else { const r = (age - 0.42) * 0.62; for (let i = 0; i < 22; i++) draw.spot(p.x + r * cos((i / 22) * TAU), y + r * sin((i / 22) * TAU), 0.01, age < 0.75 ? '#f2fdff' : '#bfe6ee', 1, 1, 0.08); if (age < 0.5) for (const s of [-1, 1]) draw.spot(p.x + s * (age - 0.42) * 1.4, y, 0.1, '#f2fdff', 1, 1, 0.2); }
  },
  ghostlight: (p, draw, t) => { if (t) draw.puff(p.x, p.y, 1.42, 16, 0.11 + 0.02 * sin(t * 3.1) + (sin(t * 0.7) > 0.96 ? -0.08 : 0), '#fff1c8', 0.4); },
  hottub: (p, draw, t) => {
    for (let i = 0; i < 16; i++) { const n = floor(t * 1.6 + i / 16), age = (t * 1.6 + i / 16) % 1, a = chance(i, n) * TAU, r = 0.66 * Math.sqrt(chance(n, i)); if (t) draw.spot(p.x + r * cos(a), p.y + r * sin(a), 0.46, age < 0.7 ? '#ffffff' : '#c8f4ff', age < 0.5 ? 2 : 3, age < 0.5 ? 2 : 1, 0.1); }
    const a = t * 0.4; draw.stamp(['.yy...', 'oyky..', '.yyyyy', '.yyyy.'], { y: '#ffd84a', o: '#ff8a3a', k: '#1b1430' }, p.x + 0.42 * cos(a), p.y + 0.4 * sin(a), 0.54 + 0.015 * sin(t * 5), { flip: sin(a) < 0, lift: 0.14 });
    steam(draw, t, p.x, p.y, 0.55, { n: 5, high: 0.7, big: 6, much: 0.26 });
  },
  funnel: (p, draw, t) => steam(draw, t, p.x - 0.05, p.y, 2.5, { n: 4, high: 0.7, big: 8, speed: 0.3, much: 0.5, hex: '#d8d4dc' }),
  // Running up, for the people who asked.
  plane: (p, draw, t) => {
    const y = p.y - 1.86, a = t * 11 + 0.5; if (t) draw.puff(p.x, y, 1.0, 34, 0.13, '#e8ecf5', 0.12);
    for (const s of [0, PI]) for (const by of t ? [0, 0.16] : [0]) draw.line([p.x + 0.08 * cos(a + s), y, 1 + 0.08 * sin(a + s)], [p.x + 0.72 * cos(a + s - by), y, 1 + 0.72 * sin(a + s - by)], by ? '#7a6a5e' : '#4a3428', 3, 0.16);
    draw.spot(p.x - 0.03, y - 0.06, 1.03, '#ff5d73', 4, 4, 0.24);
  },
  icer: (p, draw, t) => { const on = t && t * 1.6 % 1 < 0.45; if (on) draw.puff(p.x - 0.82, p.y - 0.25, 1.13, 7, 0.35, '#ffb13d', 0.3); draw.spot(p.x - 0.86, p.y - 0.25, 1.16, on ? '#fff1b8' : '#ff9a3d', 4, 3, 0.2); },
  // Everybody leaves a line behind them, until the machine comes.
  rink: (p, draw, t) => { if (t) for (let i = 0; i < 5; i++) { const n = floor(t * 0.5 + i / 5), age = (t * 0.5 + i / 5) % 1, x = p.x + (chance(i, n) - 0.5) * p.w * 1.5, y = p.y + (chance(n, i) - 0.5) * p.d * 1.3; if (age < 0.5) draw.stamp(['..w..', '..w..', 'wwwww', '..w..', '..w..'], { w: '#ffffff' }, x, y, 0.03, { lift: 0.06 }); else draw.spot(x, y, 0.03, '#ffffff', 1, 1, 0.06); } },
  tree: (p, draw, t) => { if (t) for (let i = 0; i < 2; i++) { const age = (t * 0.13 + i / 2 + chance(p.x, i)) % 1; draw.spot(p.x + (chance(i, floor(t * 0.13 + i / 2 + chance(p.x, i))) - 0.5) * 1.5 + 0.12 * sin(age * 14), p.y - 0.4, p.tall * (1 - age) + 0.05, i % 2 ? '#a9d86a' : '#ffc45a', 2, 1, 0.3); } },
  bed: (p, draw, t) => {
    const a = t * 0.5 + p.x * 2, x = p.x + (p.w + 0.35) * sin(a), y = p.y - 0.35 + 0.35 * sin(a * 1.7), c = CAPS[abs(floor(p.x * 3)) % 5];
    draw.stamp(WINGS[t * 6 % 1 < 0.5 ? 0 : 1], { c }, x, y, 1.05 + 0.24 * sin(a * 2.3 + 1), { lift: 0.3 });
  },
};

/** What moves on a venue's back wall, which is where the sky, the sea and the tanks are. */
const BACKS = {
  aquarium: (draw, t, Y) => {
    const wall = Y - 0.02, bays = [-5.5, -1.75, 1.75];                 // as in STYLE in tools/hall.mjs
    bays.forEach((b, k) => {
      for (let i = 0; i < 6; i++) {
        const kind = ['clown', 'tang', 'tiny', 'angel', 'tiny', 'tiny'][(i + k) % 6], c = chance(i, k + 1), go = t * (0.035 + c * 0.05) + c * 3, x = b + 1.36 * sway(go), right = sway(go + 0.001) > sway(go);
        for (let j = 0; j < (kind === 'tiny' ? 4 : 1); j++) draw.stamp(FISH[kind], SCALES, max(b - 1.45, min(b + 1.45, x + (j % 2) * 0.17 - j * 0.03)), wall, 0.82 + 0.92 * chance(k, i + 2) + 0.04 * sin(t * 1.3 + i) + j * 0.075, { flip: right });
      }
      if (t) for (let i = 0; i < 5; i++) { const age = (t * 0.2 + chance(i, k)) % 1; draw.spot(b - 1.2 + 0.6 * k * 0.4 + i * 0.05 + 0.03 * sin(age * 20), wall, 0.55 + age * 1.4, '#e8fbff'); }
    });
    // Every so often, somebody bigger.
    const x = -9 + ((t * 0.55 + 4) % 26);
    draw.stamp(FISH.shark, SCALES, x, wall, 1.32 + 0.1 * sin(t * 0.4), { flip: true, clip: (u) => bays.some((b) => abs(u - b) < 1.56) });
  },
  rooftop: (draw, t, Y) => {
    for (let i = 0; i < 16; i++) if (sin(t * (1 + chance(i)) + i * 3) > 0.3) draw.spot(-7 + chance(i, 4) * 14, Y - 0.02, 2.0 + chance(4, i) * 0.4, '#ffffff', 1, 1, 0.09);
    const x = -8 + ((t * 0.42 + 5) % 17);
    if (abs(x) < 7.2) { draw.spot(x, Y - 0.02, 2.24 + x * 0.012, '#e8ecff', 2, 1, 0.09); if (t * 1.2 % 1 < 0.3) draw.spot(x - 0.06, Y - 0.02, 2.24 + x * 0.012, '#ff5d73', 2, 2, 0.1); }
  },
  pier: (draw, t, Y) => {
    for (let i = 0; i < 14; i++) if (sin(t * 1.4 + i * 2.7) > 0.45) draw.spot(-7.8 + chance(i, floor(t * 0.22 + i / 5)) * 15.4, Y - 0.02, 0.15 + 0.75 * chance(floor(t * 0.22 + i / 5), i), '#ffe9c0', 3, 1, 0.09);
    for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10 + t * 0.25; draw.spot(-5.6 + 0.5 * cos(a), Y - 0.02, 1.72 + 0.5 * sin(a), ['#fff3cf', '#ff8aa0', '#ffd77a'][i % 3], 2, 2, 0.09); }
    for (let i = 0; i < 4; i++) { const go = t * (0.05 + 0.012 * i) + chance(i, 2), x = 8.6 * sway(go), y = 2.2 - i * 0.9; draw.stamp(GULL[sin(t * 5 + i * 2) > 0.2 && sin(t * 0.7 + i) > -0.3 ? 0 : 1], { w: '#fffaf3', g: '#a9b0c8', y: '#ffb13d' }, x, y, 2.45 + 0.18 * sin(t * 0.8 + i * 2), { lift: 0.5 }); }
  },
  glasshouse: (draw, t) => { for (let i = 0; i < 3; i++) { const a = t * (0.3 + i * 0.07) + i * 2.4; draw.stamp(WINGS[t * 7 % 1 < 0.5 ? 0 : 1], { c: ['#ff8a3d', '#6fa8ff', '#ffe25a'][i] }, [4.4, -5.6, 1.6][i] + 0.8 * sin(a), [-2, -0.6, -2.6][i] + 0.4 * sin(a * 1.6), 1.2 + 0.25 * sin(a * 2.7), { lift: 0.4 }); } },
  // There are always pigeons.
  station: (draw, t) => {
    [[8.4, -4.9], [8.75, -4.35], [-8.3, -2.6], [-7.95, -2.95], [3.3, -5.1]].forEach(([x, y], i) => { const go = t * 0.08 + chance(i, 7), step = sway(go), still = t * 0.9 % 3 > 1.4; draw.stamp(PIGEON[still && sin(t * 7 + i) > 0 ? 1 : 0], { p: '#7f8fb8', g: '#a9b0c4', d: '#5a6484', k: '#1b1430', y: '#ffb13d', r: '#ff7a6a' }, x + 0.32 * step, y, 0.06, { flip: sway(go + 0.001) > step, lift: 0.3 }); });
  },
  // The windows are where `carriage` in tools/hall.mjs has them.
  train: (draw, t, Y) => {
    const glass = (u) => abs(((u + 31) / 1.55 % 1 - 0.5) * 1.55) < 0.39 && abs(u) < 8.7 && (u < 6.4 || u > 8.6), wall = Y - 0.01;
    // Farms a long way off, the lamps of a town nearer by, and whatever is right beside the line.
    for (const [n, speed, z, tall, wide, seed, list] of [[13, 0.35, 1.08, 0.1, 1, 1, ['#ffdc94', '#ffc45a']], [9, 1.9, 1.03, 0.16, 3, 2, ['#ffe9b0', '#ff9a5a', '#9fd8ff']], [5, 7, 1.0, 0.05, 9, 3, ['#fff6da', '#ff5d73']]])
      for (let i = 0; i < n; i++) { const u = 9 - ((i * (18 / n) + chance(i, seed) * 1.2 + t * speed) % 18), c = list[i % list.length], h = z + tall * chance(seed, i); for (let j = 0; j < wide; j++) if (glass(u + j * 0.022)) draw.spot(u + j * 0.022, wall, h, c, 1, wide > 5 ? 2 : 1, 0.09); }
    const pole = 9 - ((t * 6 + 3) % 23); if (glass(pole)) draw.line([pole, wall, 0.95], [pole, wall, 1.6], '#0c1026', 3, 0.1);
    for (let u = -8.6; u < 8.6; u += 0.022) if (glass(u)) draw.spot(u, wall, 1.52 - 0.05 * (((u + t * 1.3) * 0.36 + 90) % 1 - 0.5) ** 2 * 4, '#0c1026', 1, 1, 0.085);
  },
  garage: (draw, t, Y, { plan }) => {
    const x = -plan.hall.x - 0.05, mid = plan.door.y;
    for (let i = 0; i < 44; i++) { const c = chance(i, 1), age = (t * (1.7 + c) + chance(1, i)) % 1, y = mid - 1.36 + 2.72 * chance(i, 5 + floor(t * (1.7 + c) + chance(1, i))); draw.spot(x, y, 0.12 + 1.8 * (1 - age), c > 0.6 ? '#dfe8fb' : '#a9b8dc', 1, 4, 0.1); }
    if (t) for (let i = 0; i < 9; i++) { const n = floor(t * 2.4 + i / 9), age = (t * 2.4 + i / 9) % 1; if (age < 0.5) draw.spot(x, mid - 1.3 + 2.6 * chance(i, n), 0.06 + 0.4 * chance(n, i), '#dfe8fb', age < 0.25 ? 1 : 3, 1, 0.11); }
  },
  // Along the shelf and back. There is nothing at either end.
  catcafe: (draw, t, Y) => {
    const a = -2.6, half = 0.5, lap = (t * 0.045 + 0.2) % 1, go = lap < 0.42 ? lap / 0.42 : lap < 0.5 ? 1 : lap < 0.92 ? 1 - (lap - 0.5) / 0.42 : 0, still = !t || (lap >= 0.42 && lap < 0.5) || lap >= 0.92, x = a - half + 2 * half * go, right = lap < 0.46 || lap >= 0.96;
    draw.stamp(TOMCAT[still ? 1 : floor(t * 5) % 2], { d: '#4b4458', y: '#ffd84a' }, x, Y - 0.15, 1.66, { flip: !right, lift: 0.2 });
    // A tail over the edge of each of the other shelves, thinking about it.
    for (const [u, z, c, s] of [[-1.3, 1.12, '#2b2836', 1], [-4.2, 1.98, '#efe6dc', 2.3], [2.35, 1.42, '#b8642f', 4]]) { const w = t ? sin(t * 1.3 + s) : 0.3; for (let i = 0; i < 7; i++) draw.spot(u + 0.17 + w * 0.012 * i * (i > 2 ? 1.4 : 0.6), Y - 0.31, z - 0.01 - i * 0.022, c, 2, 1, 0.14); }
  },
  // The wheel turns, and what is in the claw machine waits for somebody.
  funfair: (draw, t, Y, { plan }) => {
    const [cx, cz, big] = WHEEL, wall = Y - 0.01;
    for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + t * 0.12, lit = (i + floor(t * 4)) % 6; draw.spot(cx + big * cos(a), wall, cz + big * sin(a), lit === 0 ? '#ffffff' : ['#ffd25a', '#ff6f9c', '#8fe3ff'][floor(i / 2) % 3], lit === 0 ? 2 : 1, lit === 0 ? 2 : 1, 0.09); }
    for (let k = 0; k < 8; k++) for (let j = 1; j < 6; j++) { const a = (k / 8) * TAU + t * 0.12; if ((j + floor(t * 6)) % 5 === 0) draw.spot(cx + (big * j * cos(a)) / 6, wall, cz + (big * j * sin(a)) / 6, '#ffe9b0', 1, 1, 0.085); }
    const p = plan.tables.find((o) => o.kind === 'claw'), top = p.top + 0.97, x = p.x + 0.36 * sway(t * 0.07 + 0.25), low = top - 0.3 - 0.05 * sin(t * 0.9), y = p.y - 0.05, c = '#d6dbe8';
    draw.line([x, y, top], [x, y, low], c, 1, 0.2); draw.spot(x - 0.035, y, low, c, 5, 3, 0.22);
    for (const s of [-1, 1]) { draw.line([x + s * 0.03, y, low - 0.03], [x + s * 0.085, y, low - 0.09], c, 1, 0.22); draw.line([x + s * 0.085, y, low - 0.09], [x + s * 0.05, y, low - 0.17], c, 1, 0.22); }
  },
  // The drip that never quite stops, and what it lands in.
  workshop: (draw, t, Y, { plan }) => {
    const p = plan.tables.find((o) => o.kind === 'pour'), x = p.x + 0.5, y = p.y - 0.09, top = p.top, age = (t * 0.55) % 1, fall = age < 0.55 ? 0 : (age - 0.55) / 0.45;
    if (t) { draw.spot(x, y, top + 0.29 - 0.035 * min(1, age / 0.55), '#ffb13d', 2, 1 + round(2 * min(1, age / 0.55)), 0.2); if (fall) draw.spot(x, y, top + 0.24 - 0.12 * fall * fall, '#ffd07a', 2, 2, 0.2); }
    // Colour goes round in the cups that have a stick in them.
    for (const [at, c, d] of [[-0.15, '#ff5d73', '#ffc2cb'], [-0.43, '#4fc08c', '#c9f2dc']]) for (let i = 0; i < 3; i++) { const a = t * 1.6 + i * 0.9; draw.spot(p.x + at + 0.022 * cos(a), p.y + 0.19 + 0.022 * sin(a), top + 0.112, i ? d : c, 1, 1, 0.16); }
  },
  // Somebody is working on the other side of the glass, on two machines at once.
  studio: (draw, t, Y) => {
    const wall = Y - 0.01, a = -5.0, note = (n) => 0.35 + 0.65 * abs(sin(t * (2.1 + n * 0.37) + n * 1.7) * sin(t * (0.9 + n * 0.21) + n));
    for (const [m, dir] of [[a + 0.42, 1], [a + 1.12, -1]]) for (const s of [-0.115, 0.115]) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const r = hypot(i, j); if (r > 4.4) continue; const turn = ((Math.atan2(j, i) + t * 1.7 * dir + 60) / TAU * 3) % 1; draw.spot(m + s + i * 0.0225, wall, 1.63 + j * 0.0225, r < 1.2 ? '#e2662f' : r > 3.4 ? '#c2c4d2' : turn < 0.5 ? '#c2c4d2' : '#2a2438', 1, 1, 0.09); }
    // How loud it is, on each machine and along the desk.
    [a + 0.3, a + 0.54, a + 1.0, a + 1.24].forEach((u, n) => { for (let i = 0; i < 7; i++) draw.spot(u + (i - 3) * 0.024, wall, 1.36, i < 7 * note(n) ? (i > 5 ? '#ff4b46' : i > 3 ? '#ffd84a' : '#7dff9a') : '#1f2140', 1, 2, 0.09); });
    for (let n = 0; n < 14; n++) { const u = a + 0.14 + n * 0.243; if (abs(u - (a - 1.45) / 2) < 0.05) continue; const high = floor(4 * note(n * 1.3 + 2)); for (let i = 0; i < 4; i++) draw.spot(u, wall, 1.05 + i * 0.024, i <= high ? (i > 2 ? '#ff4b46' : '#7dff9a') : '#2d3154', 2, 1, 0.09); }
    // The lamp breathes, so that nobody forgets.
    if (t && sin(t * 2.2) > 0.2) for (const s of [-0.68, 0.68]) draw.spot(-0.35 + s, Y - 0.1, 2.1, '#ff8a7a', 2, 6, 0.12);
  },
  treehouse: (draw, t, Y, { plan }) => {
    if (t) for (let i = 0; i < 5; i++) { const n = floor(t * 0.12 + i / 5), age = (t * 0.12 + i / 5) % 1; draw.spot(-3.2 + 6.6 * chance(i, n) + 0.16 * sin(age * 15 + i), -1.6 + 4 * chance(n, i), 2.2 * (1 - age) + 0.03, ['#9bd45f', '#ffc45a', '#6fae52'][i % 3], 2, 1 + (floor(age * 14) % 2), 0.3); }
    // Two of them, along the rail and back.
    [[-3.3, 0.5], [1.05, 2.2]].forEach(([u, seed]) => { const go = t * 0.09 + seed, hop = t ? abs(sin(t * 3.4 + seed)) * (sin(t * 0.8 + seed) > 0 ? 0.09 : 0) : 0, [x, y] = plan.shape.alongWall(u + 0.34 * sway(go), -0.1); draw.stamp(TIT[t && sin(t * 5 + seed) > 0.4 ? 1 : 0], { b: '#3f7fd0', w: '#fffaf3', y: '#ffd84a', g: '#7fae5a', k: '#2b2034' }, x, y, 0.94 + hop, { flip: sway(go + 0.001) > sway(go), lift: 0.16 }); });
  },
  // The dome turns to keep up with the sky, or it is the other way round.
  observatory: (draw, t, Y, { plan }) => {
    const { alongWall } = plan.shape, slot = -3.1 + 1.9 * sway(t * 0.009 + 0.37), half = 0.78, low = 1.46, high = plan.hall.tall - 0.05, off = (u) => u < -10.2 || u > 5.7 || (u > 0.2 && u < 2.7);
    const column = (u, paint, lift) => { const [x, y] = alongWall(u), a = draw.at(x, y, low, lift), b = draw.at(x, y, high, lift), n = a[1] - b[1]; for (let j = 0; j <= n; j++) { const c = paint(low + ((high - low) * j) / n); if (c) draw.dot(a[0], a[1] - j, a[2] + ((b[2] - a[2]) * j) / n, ink(c)); } };
    for (let k = -8; k < 9; k++) { const u = slot + k * 1.12 + (k > 0 ? 0.22 : k < 0 ? -0.22 : 99); if (!off(u)) for (const [by, c] of [[0, '#8f9dbd'], [0.022, '#424d78']]) column(u + by, () => c, 0.06); }
    for (let u = slot - half; u < slot + half; u += 0.0185) {
      const edge = abs(u - slot) > half - 0.045, milk = 1.72 + (u + 3) * 0.32;
      column(u, (z) => { if (edge) return '#c9a45a'; const s = chance(floor(u * 23), floor(z * 23)); return s > 0.982 ? (sin(t * 3 + s * 9000) > -0.5 ? '#ffffff' : '#8f9fe0') : s > 0.965 ? '#8ea2ea' : abs(z - milk) < 0.13 && chance(floor(u * 41), floor(z * 41)) > 0.62 ? '#4a4f9c' : z < 1.9 ? '#27306e' : z < 2.3 ? '#1c2458' : '#141a45'; }, 0.07);
    }
    const n = floor(t / 4.5), age = (t / 4.5) % 1;
    if (t && age < 0.13) for (let i = 0; i < 16; i++) { const u = slot - 0.6 + chance(n) * 0.5 + (age / 0.13) * 1.0 - i * 0.03; if (abs(u - slot) < half - 0.06) { const [x, y] = alongWall(u); draw.spot(x, y, 2.66 - 0.3 * chance(n, 2) - (age / 0.13) * 0.55 + i * 0.016, i < 3 ? '#ffffff' : i < 9 ? '#c8d4ff' : '#6f7fd0', 1, 1, 0.1); } }
  },
  // Somebody left a ball. It has the whole pool to itself.
  pool: (draw, t) => {
    const a = t * 0.21, x = 1.15 + 1.15 * sin(a), y = -4.35 + 0.2 * sin(a * 2.1), roll = x * 2.6, r = 8, [px, py, near] = draw.at(x, y, 0.17, 0.2), c = ['#ff5d73', '#fffaf3', '#ffd43f', '#fffaf3', '#45a8ff', '#fffaf3'];
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const d = Math.hypot(i, j); if (d > r + 0.3) continue;
      const m = i * cos(roll) - j * sin(roll), n = i * sin(roll) + j * cos(roll), part = floor(((Math.atan2(n - 1.5, m + 1.5) / TAU + 1) % 1) * 6), hue = Math.hypot(m + 1.5, n - 1.5) < 1.6 ? '#fffaf3' : c[part];
      draw.dot(px + i, py + j, near, ink(d > r - 0.7 ? mix(hue, '#2b2a55', 0.5) : i + j > 6 ? mix(hue, '#2b2a55', 0.22) : hue));
    }
  },
  skilodge: (draw, t, Y, { plan }) => {
    const views = [[-1.05, 0.95], [1.95, 1.05], [-6.35, 0.8]], pane = (u) => views.some(([c, half]) => abs(u - c) < half - 0.03 && abs(u - c) > 0.04), put = (u, z, c, wide, tall, lift = 0.09) => { if (pane(u)) { const [x, y] = plan.shape.alongWall(u, -0.01); draw.spot(x, y, z, c, wide, tall, lift); } };
    // The wire goes up from one window to the next, and so does the car.
    const wire = (u) => 1.83 + 0.06 * u; for (let u = -2.05; u < 3.05; u += 0.022) put(u, wire(u), '#4a4f78', 1, 1);
    const go = -3 + ((t * 0.26 + 1.6) % 7.5); if (go > -2 && go < 3) draw.stamp(CAR, { r: '#e8433a', w: '#ffe9b0', k: '#4a4f78' }, go, Y - 0.01, wire(go) - 0.075, { lift: 0.1, clip: pane });
    views.forEach(([c, half], k) => { for (let i = 0; i < 22; i++) { const s = 0.13 + 0.12 * chance(i, k), age = (t * s + chance(k, i)) % 1; put(c - half + 2 * half * ((chance(i, k + 4) + 0.05 * sin(t * 0.8 + i) + 1) % 1), 2.1 - 1.13 * age, '#ffffff', i % 4 ? 1 : 2, i % 4 ? 1 : 2); } });
  },
  // They have been told that the castle falls down if they leave.
  castle: (draw, t, Y) => {
    // There is always a wind up here. The banners are where STYLE in tools/hall.mjs hangs them.
    if (t) for (const u of [-5.1, 0.9]) for (let a = -0.33; a < 0.34; a += 0.0215) for (let z = 1.16; z < 2.46; z += 0.0225) { const s = sin(a * 11 + z * 4.5 - t * 3.4); if (abs(s) > 0.45) draw.puff(u + a, Y - 0.07, z, 0, 0.17 * (abs(s) - 0.45) / 0.55 + 0.06, s > 0 ? '#fff3d8' : '#1d1830', 0.05); }
    const c = { k: '#262338', b: '#565188', y: '#e9a13d', w: '#fff3d8' };
    [[4.4, -3.55, 1.9, 1], [2.35, -5.2, 0.92, 2], [6.0, -1.4, 0.88, 3]].forEach(([x, y, z, seed]) => { const look = sin(t * 0.6 + seed * 2) > 0, peck = t && sin(t * 0.9 + seed) > 0.4 && sin(t * 8) > 0; draw.stamp(RAVEN[peck ? 1 : 0], c, x, y, z, { flip: look, lift: 0.3 }); });
    if (t) for (let i = 0; i < 2; i++) { const a = t * (0.32 + i * 0.05) + i * 3, x = -0.6 + 4.6 * cos(a), y = 1.2 + 3.0 * sin(a); draw.stamp(RAVEN[sin(t * 9 + i * 2) > 0 ? 2 : 3], c, x, y, 2.35 + 0.15 * sin(t + i), { lift: 0.5 }); }
    const go = t * 0.07 + 0.2, x = -2.4 + 1.1 * sway(go), step = t && sin(t * 5) > 0.5; draw.stamp(RAVEN[step ? 1 : 0], c, x, -3.6, 0.13, { flip: sway(go + 0.001) > sway(go), lift: 0.3 });
  },
  theatre: (draw, t, Y) => {
    // Somebody is trying the lights out from the back of the circle.
    for (const [i, hex] of [[0, '#fff1c8'], [1, '#ffd0e0']]) { const a = t * (0.23 + i * 0.06) + i * 2.6 + 0.8; draw.pool(0.3 + 6.2 * sin(a), 0.3 + 3.2 * sin(a * 1.37 + i), 1.15, 0.38, hex); }
    for (const [u, z] of [[-5.9, 2.58], [4.4, 2.58]]) { if (t) draw.puff(u, Y - 0.02, z, 7, 0.3, '#fff1c8', 0.2); draw.spot(u - 0.04, Y - 0.02, z + 0.04, '#fffbe8', 4, 4, 0.24); }
    // A draught gets into the curtains.
    if (t) for (const [c, half] of [[-8.0, 0.6], [3.35, 0.5]]) for (let i = 0; i < 3; i++) { const u = c + (half - 0.12) * sin(t * 0.7 + i * 2.1), z0 = 0.15; for (let z = z0; z < 2.75; z += 0.0225) { const s = 1 - 0.3 * Math.exp(-(((z - 1.05) / 0.3) ** 2)); draw.puff(c + (u - c) * s, Y - 0.15, z, 0, 0.3, '#ff8a94', 0.1); } }
  },
  cruise: (draw, t, Y, { plan }) => {
    const line = 1.16, put = (u, z, c, wide, tall, lift = 0.09) => { if (u > -15 && u < 15.6) { const [x, y] = plan.shape.alongWall(u, -0.01); draw.spot(x, y, z, c, wide, tall, lift); } };
    // An island, a very small one, and somebody sailing between them.
    for (const [from, speed, wide, tall, palms] of [[9, 0.16, 1.7, 0.42, 3], [-6, 0.1, 0.65, 0.17, 1]]) {
      const mid = 17 - ((17 - from + t * speed) % 34);
      for (let du = -wide; du < wide; du += 0.021) { const s = 1 - (du / wide) ** 2, h = tall * s * (0.72 + 0.28 * sin(du * 5 + 1)); for (let z = 0; z < h; z += 0.0225) put(mid + du, line + z, z < 0.035 ? '#f6e2a8' : z > h - 0.05 ? '#8fd06a' : '#4fa35c', 1, 1); }
      for (let i = 0; i < palms; i++) { const u = mid + (i - (palms - 1) / 2) * wide * 0.5, z0 = line + tall * 0.78; for (let j = 0; j < 6; j++) put(u + j * 0.006, z0 + j * 0.0225, '#7a5a3a', 1, 1, 0.1); for (const [a, b] of [[-3, 0], [-2, 1], [-1, 1], [0, 2], [1, 1], [2, 1], [3, 0]]) put(u + 0.035 + a * 0.021, z0 + 0.13 + b * 0.0225, '#3f9a55', 1, 1, 0.1); }
    }
    const boat = 16 - ((t * 0.33 + 15) % 32); for (let j = 0; j < 9; j++) for (let i = 0; i <= j * 0.6; i++) put(boat + i * 0.021, line + 0.27 - j * 0.0225, '#fffaf3', 1, 1, 0.1); for (let i = -4; i < 8; i++) put(boat + i * 0.021, line + 0.05, '#e8433a', 1, 2, 0.1);
    for (let i = 0; i < 34; i++) { const n = floor(t * 0.3 + i / 9); if (sin(t * 1.5 + i * 2.7) > 0.3) put(-15 + 30 * chance(i, n), 0.1 + 0.98 * chance(n, i), '#e2fbff', 3, 1); }
    for (let i = 0; i < 5; i++) { const go = t * (0.03 + 0.008 * i) + chance(i, 2), x = 14 * sway(go); draw.stamp(GULL[sin(t * 5 + i * 2) > 0.2 && sin(t * 0.7 + i) > -0.3 ? 0 : 1], { w: '#fffaf3', g: '#a9b0c8', y: '#ffb13d' }, x, 2.9 - i * 0.4, 2.1 + 0.2 * sin(t * 0.8 + i * 2), { lift: 0.5 }); }
  },
  hangar: (draw, t, Y) => {
    const wall = Y - 0.02, [a, b] = [-0.7, 3.9], open = (u) => u > a + 0.03 && u < b - 0.05, go = (t * 0.075 + 0.45) % 1, tower = b - 0.55;     // the doors, as in STYLE in tools/hall.mjs
    if (go < 0.62) { const s = go / 0.62, u = a - 0.2 + s * 4.9, up = max(0, s - 0.34); draw.stamp(FLIGHT, { w: '#fffaf3', b: '#3f6bd0' }, u, wall, 1.17 + 1.75 * up * up + 0.35 * up, { flip: false, lift: 0.09, clip: open }); }
    if (t && t * 0.8 % 1 < 0.35) { draw.puff(tower, wall, 1.86, 4, 0.5, '#ff5d73', 0.12); draw.spot(tower - 0.02, wall, 1.87, '#ff5d73', 2, 2, 0.14); }
    // Which way the wind is, for anybody who needs to know.
    draw.line([a + 0.5, wall, 1.05], [a + 0.5, wall, 1.62], '#fffaf3', 1, 0.09); for (let i = 0; i < 12; i++) { const z = 1.61 - 0.0011 * i * i * (0.6 + 0.4 * sin(t * 1.9)) + 0.008 * sin(t * 6 - i * 0.8); for (let j = 0; j < 5 - floor(i / 4); j++) draw.spot(a + 0.52 + i * 0.022, wall, z - j * 0.0225, floor(i / 3) % 2 ? '#fffaf3' : '#ff8a3a', 1, 1, 0.1); }
  },
};

/** Draw everything that moves in a window of the picture at a time in seconds: { plan, kit, w, h, x, y, all, deep, t }. */
export function alive(view) {
  const { plan, t } = view, draw = pen(view);
  BACKS[plan.id]?.(draw, t, plan.hall.y, view);
  for (const p of plan.props) THINGS[p.kind]?.(p, draw, t, view);
}
