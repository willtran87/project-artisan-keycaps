// Models the meetups and bakes them: node tools/hall.mjs
//
// venues/   a picture of each venue, with its tables. src/meetup/hall/venues.js says where everything
//           goes in it, and STYLE below what it looks like
// folk.bin  the people who walk around in them, seen from the same side
// filmfolk.bin  the same people from the front, standing, for the opening film
// crowd.bin the same people from the front and from the chest up, for when they
//           stand behind a keyboard
//
// The solids and the people come from tools/room.mjs. As there, what is saved is
// what each pixel is made of and how much light reaches it, and src/ colours it.

import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { gzipSync } from 'node:zlib';
import { pixelsOf } from '../src/ui/legend.js';
import { BARE } from '../src/room/wardrobe.js';
import { HIT, LAYERS, M, MATS as ROOM_MATS, PLAIN, SEAT, add, ball, box, boxOf, egg, group, len, limb, look, map, person, post, setScene, spin, through, trace, unit, write } from './room.mjs';
import { VENUES } from '../src/meetup/hall/venues.js';
import { WHEEL } from '../src/meetup/hall/hall-life.js';
import { C, PERSON, R, SCALE, SLAB, TOP, U, planOf } from '../src/meetup/hall/hall-map.js';

const { min, max, abs, hypot, sin, cos, floor, round, sqrt, PI } = Math;

const SLABS = 25;                                                // as many keyboards as the biggest venue has
// The ones in GLOW make their own light. What is behind a place, such as the sky or the sea, is painted with backA to backF.
const GLOW = ['neonA', 'neonB', 'neonC', 'neonD', 'warm', 'cold', 'backA', 'backB', 'backC', 'backD', 'backE', 'backF'];                        // no more than 254 materials in all: src/room/wardrobe.js keeps 255 for itself
const EXTRA = ['signA', 'signB', 'runner', 'runnerB', 'cloth', 'cloth2', 'cap1', 'cap2', 'cap3', 'cap4', 'cap5', 'cap6', 'night', 'steel', 'skirting', 'paper', 'stand', 'drapeA', 'drapeB', 'stage', 'wallB', 'floorB', 'path', 'leafB', 'bark', 'stone', 'gold', 'chalk', 'shade', 'books', 'cart', 'bone', 'toneA', 'toneB', 'toneC', 'toneD', 'ice', 'iceB', ...GLOW, ...Array.from({ length: SLABS }, (_, i) => `slab${i}`)];
const MATS = [...ROOM_MATS, ...EXTRA], N = Object.fromEntries(EXTRA.map((m, i) => [m, ROOM_MATS.length + i])), LIT = GLOW.map((m) => N[m]);
const CAPS = ['cap1', 'cap2', 'cap3', 'cap4', 'cap5', 'cap6'].map((m) => N[m]), BOOKS = [M.bookA, M.bookB, M.bookC, N.books, N.cap4, M.posterA, M.leaf, N.cap2, M.bookC];
const chance = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
/** One of some materials in order, `t` of the way through them from 0 to 1, with dots where one goes over into the next. `u` and `v` are where it is on the wall. */
const band = (list, t, u, v) => list[max(0, min(list.length - 1, floor(t * list.length + 0.8 * BAYER[(floor(v * 44 + 400) & 3) * 4 + (floor(u * 45 + 900) & 3)])))];

/** Words in the game's own type, `wide` metres of them, on a wall that faces you. Says if a point is on a letter. */
function words(text, wide) {
  const { dots, width } = pixelsOf(text), ink = new Set(dots.map(([i, j]) => i * 100 + j)), size = wide / width;
  const on = (u, v) => ink.has(floor(u / size + width / 2) * 100 + floor(4.5 - v / size));
  return Object.assign(on, { tall: 9 * size });
}

// --- what each venue looks like ----------------------------------------------------------------

/**
 * floor    what is underfoot: one of FLOORS
 * wall     one of WALLS, or `back` for the back wall and `side` for the left one
 * edge     what there is on the left outside: a hedge, a parapet or a rail
 * windows  where they are along the left wall, `pane` half their size
 * sign     [the words, where the middle is along the back wall, how high, how wide, its make]
 * rugs     [x, y, half its width, half its depth, how round] and mats
 * posters  along the back wall. fairy: a string of lights round the top
 * lines    tape on the floor: [x, y, half its width, half its depth]
 * sleeves, pegs, strips, frames   records, tools, menus and specimens on the back wall: where from, where to and how high
 * clock    [x, how high, its size]. board: the departures, [x, how high]. score: the same for a game
 * opening  how wide and high the way in is, if it is not a door, and beyond what you see through it: one of BEYOND
 * trim     false for no boards along the bottom of the walls. crenel: a wall with a top like a castle's
 * racks    for luggage, [from, to]. plates: [x, how high, the words on it]. banners, foots: where they hang and stand along the back wall
 * bottles  resin on two boards along the back wall, [from, to, how high]. splashes: where some of it missed, [x, y, how far]
 * cables   on the floor, [[x, y], ...] for each. booth: the window of the control room, [from, to]. onair: a red lamp, [x, how high]
 * marks    crosses of tape on the floor. taxi: a yellow line to follow. stain: oil, [x, y, how far]
 * boughs   leaves round a treehouse: [x, y, z, how big]. doors, views: what is open or glass in the back wall
 */
const STYLE = {
  coffee: { floor: 'planks', wall: 'brick', windows: [0.55, 1.95], pane: [0.52, 0.5], sign: ['HOT SWAP COFFEE', -0.55, 1.83, 4.3, 'board'], rugs: [[4.25, -2.15, 0.95, 0.5, 0.15]], posters: [2.75], chalk: [-3.8, -2.75, -1.7], fairy: true },
  store: { floor: 'tiles', wall: 'plain', windows: [0.45, 1.95], pane: [0.55, 0.55], sign: ['THE KEY SHOP', -2.8, 1.88, 3.2, 'neon'], rugs: [[-1.1, -1.55, 3.9, 0.3, 0.1]], posters: [0.45, 1.2, 1.95, 2.7] },
  library: { floor: 'carpet', wall: 'panels', windows: [0.1, 1.45, 2.8], pane: [0.42, 0.62], sign: ['CITY LIBRARY', -2.8, 2.02, 3.1, 'gold'], second: ['SHHH', 2.75, 1.62, 0.9, 'board'], rugs: [[0, -2.1, 5.9, 0.28, 0.1], [4.1, -1.75, 1.9, 1.05, 0.25]] },
  arcade: { floor: 'confetti', wall: 'dark', windows: [], sign: ['INSERT COIN', 1.05, 1.82, 3.9, 'neon'], neon: true, posters: [-1.6] },
  campus: { floor: 'grass', wall: 'facade', windows: [], sign: ['KEYBOARD CLUB', 0, 2.08, 3.1, 'cloth'], paths: [[0, -1.1, 8, 0.42], [0, 1, 0.62, 3.65]] },
  hall: { floor: 'planks', wall: 'plain', windows: [-3.6, -0.75, 0.65, 2.05, 3.4], pane: [0.42, 0.42], sign: ['KEYCAP MEETUP', -1.4, 1.6, 4.6, 'board'], posters: [-6.9, -5.8, -4.7, 1.9, 2.75], rugs: [[-1.4, -2.05, 6, 0.24, 0.24], [5.2, -2.5, 1.5, 1.5, 1.5]], fairy: true },
  ballroom: { floor: 'parquet', wall: 'stripes', windows: [-4.2, -0.45, 1.05, 2.55, 4.05], pane: [0.42, 0.7], sign: ['THE GRAND HOTEL', -3.2, 2.08, 4.2, 'gold'], rugs: [[0, 0.25, 8, 2.75, 0.3], [6.1, -2.5, 1.75, 1.15, 0.3]], swags: true },
  convention: { floor: 'squares', wall: 'seams', windows: [], sign: ['KEYCAP CON', -3.3, 1.88, 4.3, 'board'], rugs: [[-1.6, -2.15, 7.9, 0.3, 0.05], [7.3, -3.1, 1.75, 1.75, 1.75]], booths: true, flags: true },
  laundromat: { floor: 'checks', wall: 'plain', windows: [2.35], pane: [0.4, 0.45], sign: ['SPIN CYCLE', -2.95, 1.9, 3, 'neon'], posters: [0.45, 1.2, 1.95], rugs: [[0.9, -1.75, 1.5, 0.95, 0.95]] },
  records: { floor: 'planks', wall: 'plain', windows: [0.1], pane: [0.5, 0.5], sign: ['B-SIDE RECORDS', 0.85, 1.87, 3.5, 'board'], sleeves: [[-2.95, -0.98, 1.2], [2.72, 5.2, 1.2]], rugs: [[0.7, -1.95, 1.35, 1.35 * 0.72, 0.9]], fairy: true },
  noodles: { floor: 'slate', wall: 'timber', windows: [], sign: ['MIDNIGHT NOODLES', -0.2, 1.88, 3.9, 'neon'], strips: [[-0.95, 2.4, 1.06]], lanterns: [-5.4, -2.35], rugs: [[1, -2.1, 1.35, 0.7, 0.2]] },
  makerspace: { floor: 'concrete', wall: 'blocks', windows: [0.45, 1.75], pane: [0.45, 0.5], sign: ['SOLDER POINT', 2.65, 2.05, 3.1, 'board'], pegs: [[-6.45, -2.7, 1.6], [-2.2, 0.3, 1.72]], lines: [[-4.55, 3.05, 2.2, 0.75], [-0.95, 3.05, 1.35, 0.75], [6.05, -2.1, 0.85, 1.05], [1.5, -3.05, 0.62, 0.62]] },
  bowling: { floor: 'planks', wall: 'retro', windows: [], sign: ['STRIKE TWELVE', -4.3, 1.86, 3.9, 'neon'], posters: [-0.9, 2.45, 3.2], rugs: [[1.05, -3.1, 2, 0.75, 0.3], [6.1, -2.3, 1, 1.25, 0.3]] },
  rooftop: { floor: 'decking', side: 'brick', back: 'skyline', edge: 'parapet', windows: [], sign: ['UP ON NINE', -2, 2.08, 2.5, 'neon'], gravel: 0.55, rugs: [[4.45, -2.3, 1.55, 1.2, 1.2]] },
  glasshouse: { floor: 'flags', wall: 'glazing', windows: [], sign: ['THE GLASSHOUSE', 1.5, 2.22, 3.6, 'board'], moss: true },
  pier: { floor: 'boards', side: 'plain', back: 'seaside', edge: 'rail', windows: [], sign: ['SOUTH PIER', -1.6, 2.02, 2.7, 'cloth'] },
  aquarium: { floor: 'ripples', side: 'plain', back: 'tank', windows: [], portholes: [0.1, 2.4, 3.7], sign: ['THE DEEP END', -3.55, 2.32, 2.7, 'neon'], bays: [-5.5, -1.75, 1.75], rugs: [[0.15, -0.55, 2.35, 1.35, 0.7]] },
  museum: { floor: 'diamonds', wall: 'panels', windows: [0.8, 2.3, 3.7], pane: [0.4, 0.75], sign: ['NATURAL HISTORY', -5.7, 2.4, 4.2, 'gold'], frames: [[-1.95, -0.75, 1.5], [1, 2.4, 1.5]], rugs: [[-1.2, -2.25, 6.9, 0.3, 0.1]] },
  nightmarket: { floor: 'cobbles', side: 'brick', back: 'brick', edge: 'parapet', windows: [], sign: ['LANTERN STREET', -2.2, 2.32, 3.9, 'neon'], street: true },
  station: { floor: 'squares', wall: 'arches', windows: [], sign: ['KEYCAP CON', -4.55, 2.4, 3.7, 'board'], clock: [2.5, 2.15, 0.34], board: [0.15, 2.2], lines: [[-9.35, 2.75, 1.05, 2.8]], rugs: [[-1.4, -2.2, 8, 0.32, 0.05]] },
  train: { floor: 'carpet', side: 'panels', back: 'carriage', windows: [], trim: false, sign: ['THE NIGHT MAIL', 0.55, 1.98, 3.1, 'gold'], racks: [[-7.9, -5.6], [-4.4, -1.9], [2.6, 5.2]], rugs: [[0, -0.25, 8.5, 0.42, 0.05]], opening: [0.45, 1.6], beyond: 'carriage' },
  garage: { floor: 'concrete', wall: 'blocks', windows: [], sign: ['NO PARKING', 0.6, 1.98, 2.3, 'board'], pegs: [[-3.95, -1.35, 1.66]], plates: [[0.0, 1.45, 'CAP5'], [1.15, 1.42, 'ESC 1']], stain: [0.35, -0.5, 0.75], rugs: [[0.95, -1.75, 1.45, 0.75, 0.2]], opening: [1.45, 2.0], beyond: 'street' },
  workshop: { floor: 'concrete', wall: 'plain', windows: [2.35], pane: [0.42, 0.5], sign: ['THE POUR HOUSE', 1.55, 1.92, 3.3, 'neon'], bottles: [[-2.55, -0.45, 1.28]], splashes: [[-0.8, 0.9, 1.35], [-2.5, 1.7, 0.7], [0.6, 1.3, 0.6], [3.9, -1.9, 0.6]], rugs: [[0.85, -1.95, 1.45, 0.85, 0.2]], posters: [-3.45] },
  studio: { floor: 'planks', wall: 'foam', windows: [], sign: ['STUDIO B', 2.75, 2.06, 2.1, 'gold'], booth: [-5.0, -1.45], onair: [-0.35, 2.1], rugs: [[0.35, -1.6, 1.6, 1.0, 0.25], [-5.5, 2.75, 1.15, 0.85, 0.2]], cables: [[[-3.3, 2.7], [-3.5, 2.2], [-4.6, 1.75], [-6.4, 1.6]], [[5.7, -0.7], [6.0, -1.0], [6.4, -0.75]], [[-5.55, 2.6], [-5.0, 1.9], [-3.6, 2.0], [-1.6, 1.9], [-0.4, 2.7]], [[6.1, -0.5], [5.0, -0.7], [2.2, -0.75], [0.9, -0.7], [-1.7, -0.6], [-2.5, -0.35]]] },
  catcafe: { floor: 'parquet', wall: 'plain', windows: [0.75, 2.15], pane: [0.46, 0.5], sign: ['NINE LIVES', 0.35, 1.9, 2.5, 'board'], fairy: true, perches: [[-2.6, 1.55, 0.62, 'walk'], [-1.3, 1.12, 0.36, 'black'], [-4.2, 1.98, 0.32, 'white'], [2.35, 1.42, 0.34, 'ginger']], rugs: [[0.95, -1.95, 1.4, 0.8, 0.8], [-3.75, -2.25, 0.95, 0.6, 0.6], [4.45, -2.3, 1.05, 0.85, 0.25]] },
  sorting: { floor: 'squares', wall: 'plain', windows: [2.75], pane: [0.45, 0.55], sign: ['THE SORTING OFFICE', 0.95, 2.18, 3.9, 'board'], holes: [[-6.3, -2.3, 1.02, 3], [-1.6, 0.9, 1.02, 2]], clock: [-6.75, 2.08, 0.26], lines: [[6.45, -0.75, 0.75, 1.65], [-6.0, 2.95, 0.95, 0.75]], rugs: [[0.35, -1.75, 1.6, 0.8, 0.2]] },
  funfair: { floor: 'grass', side: 'plain', back: 'fairground', windows: [], trim: false, sign: ['THE GALLOPERS', -5.6, 2.4, 3.0, 'neon'], paths: [[0.2, -2.3, 9.1, 0.42], [0.6, 2.55, 8.6, 0.45], [-6.55, 0.2, 0.5, 2.5]] },
  treehouse: { floor: 'planks', back: 'canopy', side: 'canopy', windows: [], trim: false, edge: 'rope', sign: ['NO GROWN-UPS', 0.15, 1.72, 2.1, 'board'], rugs: [[-0.05, -1.35, 1.2, 0.85, 0.85]], opening: [0.5, 1.5], beyond: 'sky', boughs: [[-4.5, -1.9, -0.45, 0.62], [-4.3, -2.7, -0.5, 0.8], [-3.6, -3.4, -0.6, 0.75], [-2.8, -3.5, -0.75, 0.6], [-2.0, -3.75, -0.7, 0.78], [-1.1, -3.65, -0.85, 0.62], [-0.3, -3.8, -0.75, 0.72], [0.6, -3.65, -0.85, 0.6], [1.4, -3.8, -0.75, 0.8], [2.3, -3.6, -0.75, 0.62], [3.1, -3.45, -0.6, 0.78], [3.9, -3.0, -0.6, 0.72], [4.5, -2.3, -0.6, 0.78], [4.75, -1.4, -0.7, 0.62], [4.95, -0.6, -0.55, 0.78], [4.85, 0.3, -0.65, 0.6], [4.95, 1.1, -0.5, 0.75], [4.75, 2.0, -0.45, 0.62], [4.5, 2.7, -0.3, 0.7]] },
  observatory: { floor: 'compass', back: 'dome', side: 'dome', windows: [], trim: false, sign: ['HILLTOP', -2.2, 1.0, 1.7, 'gold'], frames: [[-6.35, -4.5, 0.86]], rugs: [[0.35, -3.05, 1.5, 0.95, 0.95]] },
  pool: { floor: 'tiling', wall: 'pooltiles', windows: [], trim: false, sign: ['DEEP END', -2.7, 1.98, 2.0, 'board'], second: ['3.0 M', 2.35, 1.72, 0.95, 'board'], opening: [0.6, 1.75], beyond: 'stairs' },
  skilodge: { floor: 'planks', wall: 'logs', windows: [-4.45, -0.75], pane: [0.45, 0.45], views: [[-1.05, 0.95], [1.95, 1.05], [-6.35, 0.8]], sign: ['POWDER LODGE', 0.45, 2.38, 3.0, 'board'], rugs: [[-2.05, -1.15, 1.85, 1.35, 0.4], [6.0, -3.3, 1.3, 1.0, 0.3], [1.0, -3.2, 1.3, 0.9, 0.9]] },
  castle: { floor: 'cobbles', wall: 'rampart', windows: [], trim: false, edge: 'keep', crenel: true, sign: ['RAVENSTONE', -2.6, 2.3, 2.4, 'gold'], banners: [-5.1, 0.9], moss: true, opening: [0.75, 1.85], beyond: 'hills' },
  theatre: { floor: 'planks', back: 'auditorium', side: 'brick', windows: [], trim: false, sign: ['THE OLD PLAYHOUSE', -3.1, 2.66, 3.2, 'board'], curtains: [[-8.0, 0.6], [3.35, 0.5]], foots: [-7.2, 4.2], marks: [[-0.9, -2.25], [1.55, -2.35], [-2.1, 0.55], [2.0, 0.55], [4.6, -4.4]], rugs: [[0.2, -3.25, 1.6, 0.9, 0.2]] },
  cruise: { floor: 'decking', back: 'ocean', side: 'hull', windows: [], trim: false, edge: 'rail', portholes: [0.7, 1.9, -2.6], sign: ['KEYCAP CON', -9.2, 2.02, 3.0, 'cloth'], court: [-7.0, -2.45] },
  hangar: { floor: 'concrete', wall: 'corrugated', windows: [], trim: false, sign: ['KEYCAP CON', -5.2, 2.78, 3.6, 'board'], doors: [-0.7, 3.9], opening: [1.5, 2.45], beyond: 'apron', taxi: [[-9.6, -3.3], [-7.2, -3.3], [-5.1, -2.6], [-5.1, 3.1]], lines: [[8.4, -4.6, 0.95, 0.9]], rugs: [[-0.9, -4.5, 1.6, 1.0, 0.2]] },
  arena: { floor: 'rubber', back: 'stands', side: 'stands', windows: [], trim: false, sign: ['KEYCAP CON', -4.3, 2.0, 3.4, 'board'], score: [7.3, 1.75], rugs: [[0.2, -4.5, 1.6, 1.0, 0.2]] },
};

// --- small things ----------------------------------------------------------------------------------

/** A small keyboard at the switch tester. */
function board(x, y, z, seed, shell, s = 1.25) {
  const u = x / s, v = y / s, w = (z - 0.022 * s) / s - v * 0.1;
  add(box(u, v, w, 0.235, 0.088, 0.02, 0.008) * s, shell);
  const cw = 0.0427, col = floor((u + 0.2135) / cw), row = floor((v + 0.0755) / 0.0377);
  if (row < 0 || row > 3 || col < 0 || col > 9) return;
  const space = row === 0 && col > 2 && col < 7, mid = space ? u : u + 0.2135 - (col + 0.5) * cw;
  add(box(mid, v + 0.0755 - (row + 0.5) * 0.0377, w - 0.026, space ? cw * 1.9 : cw * 0.4, 0.0155, 0.012, 0.003) * s, col === 0 || col === 9 ? M.mod : M.alpha);
}

/** A tray of keycaps in rows. */
function tray(x, y, z, cols, rows, seed) {
  const g = 0.082, w = (cols * g) / 2, d = (rows * g) / 2;
  add(box(x, y, z - 0.012, w + 0.015, d + 0.015, 0.012, 0.004), M.dark);
  const i = floor((x + w) / g), j = floor((y + d) / g);
  if (i < 0 || j < 0 || i >= cols || j >= rows || chance(seed + i, j) < 0.12) return;
  add(box(x + w - (i + 0.5) * g, y + d - (j + 0.5) * g, z - 0.052, 0.03 - (z - 0.05) * 0.2, 0.03 - (z - 0.05) * 0.2, 0.03, 0.006) * 0.9, CAPS[floor(chance(seed + i * 5, j * 3) * 6)]);
}

/** One enormous keycap, for show. */
function giant(x, y, z, r, m) {
  const slope = r - max(0, z) * 0.28;
  add(max(box(x, y, z - r * 0.55, slope, slope, r * 0.55, 0.03), -(len(x, y, z - r * 2.05) - r * 1.02)) * 0.8, m);
}

const mug = (x, y, z, m = M.mug) => { const r = hypot(x, y); add(max(abs(r - 0.04) - 0.009, abs(z - 0.045) - 0.045), m); add(max(r - 0.036, abs(z - 0.035) - 0.035), M.coffee); };
const ONAIR = words('RECORDING', 0.98), ICE = words('ICE', 0.44), ADS = ['ESC', 'TAB', 'SHIFT', 'ENTER', 'THOCK'].map((t) => words(t, 0.054 * pixelsOf(t).width));
const card = (x, y, z) => add(box(x, y + z * 0.35, z - 0.06, 0.075, 0.006, 0.055, 0.003), abs(z - 0.075) < 0.012 || abs(z - 0.045) < 0.01 ? M.ink : N.paper);

/** A coiled cable, seen from above. */
const coil = (x, y, z, m) => { const r = hypot(x, y); add(hypot(r - 0.055, z - 0.018) - 0.016 - 0.004 * sin(Math.atan2(y, x) * 14), m); };
/** The kind of microphone that hangs in a ring. */
const condenser = (x, y, z) => { add(post(x, y, z, 0.038, 0.075, 0.02), z < -0.005 ? (floor(z * 90 + 40) % 2 ? N.steel : M.metal) : z < 0.012 ? N.gold : N.steel); add(hypot(hypot(x, y) - 0.07, z - 0.02) - 0.008, M.dark); };
/** A few loose keycaps. */
const loose = (x, y, z, seed) => { for (let i = 0; i < 4; i++) { const [u, v] = spin(x - (i % 2) * 0.1 - chance(seed, i) * 0.03, y - (i >> 1) * 0.1, chance(seed + i) - 0.5); add(box(u, v, z - 0.03, 0.034 - z * 0.12, 0.034 - z * 0.12, 0.03, 0.006) * 0.9, CAPS[floor(chance(seed + i, 7) * 6)]); } };


/** What lies about between the two keyboards of a long table. No two neighbours have the same. */
const BITS = [
  (x, y, z) => { mug(x + 0.02, y - 0.2, z, M.accent); coil(x, y + 0.1, z, N.cap2); card(x - 1.27, y + 0.24, z); },
  (x, y, z) => { loose(x - 0.05, y - 0.05, z, 11); mug(x, y + 0.2, z, M.white); card(x - 1.27, y + 0.24, z); },
  (x, y, z) => { coil(x, y - 0.18, z, N.cap4); card(x, y + 0.22, z); mug(x + 1.27, y - 0.1, z); },
  (x, y, z) => { loose(x - 0.04, y - 0.2, z, 23); coil(x, y + 0.14, z, N.cap5); mug(x - 1.27, y - 0.12, z, M.white); },
];
/** What makers, the switch tester and whoever runs the raffle have out. */
const ON = {
  you: (x, y, z) => { mug(x - 0.76, y - 0.1, z); loose(x + 0.79, y + 0.16, z, 4); },
  makerA: (x, y, z) => { tray(x + 0.5, y, z, 9, 5, 3); giant(x - 0.12, y - 0.03, z, 0.14, M.accent); tray(x - 0.62, y, z, 6, 5, 9); card(x - 0.13, y + 0.23, z); },
  makerC: (x, y, z) => { tray(x + 0.55, y, z, 7, 5, 41); giant(x, y - 0.03, z, 0.14, N.cap5); tray(x - 0.55, y, z, 7, 5, 57); card(x, y + 0.23, z); },
  makerB: (x, y, z) => { tray(x + 0.6, y, z, 6, 5, 21); giant(x + 0.1, y - 0.03, z, 0.14, N.cap3); tray(x - 0.5, y, z, 9, 5, 33); card(x + 0.1, y + 0.23, z); },
  switches: (x, y, z) => {
    // A row of oversized switches to press, a keyboard and one very big Enter key.
    for (let i = 0; i < 6; i++) { const u = x + 0.72 - i * 0.19; add(box(u, y + 0.13, z - 0.05, 0.068, 0.068, 0.05, 0.01), M.dark); add(box(u, y + 0.13, z - 0.128, 0.05, 0.05, 0.03, 0.008), CAPS[i]); }
    board(x + 0.32, y - 0.14, z, 51, M.white, 1.3);
    giant(x - 0.66, y, z, 0.17, M.mod);
  },
  // Three moulds, one of them open, a row of cups to mix in, and one that came out well.
  pour: (x, y, z) => {
    [0.86, 0.5, 0.14].forEach((at, i) => { const u = x - at, v = y + 0.1; add(box(u, v, z - 0.055, 0.145, 0.115, 0.055, 0.012), z > 0.1 && max(abs(u), abs(v)) < 0.062 ? CAPS[[4, 1, 3][i]] : max(abs(abs(u) - 0.115), abs(abs(v) - 0.085)) < 0.02 && z > 0.1 ? M.dark : N.paper); });
    // the stand that the jug hangs from, tipped over the middle one
    add(limb(x, y, z, [0.5, 0.2, 0], [0.5, 0.2, 0.42], 0.013), N.steel); add(limb(x, y, z, [0.5, 0.2, 0.4], [0.5, 0.02, 0.4], 0.011), N.steel); add(box(x - 0.5, y - 0.2, z - 0.012, 0.1, 0.07, 0.012, 0.004), M.dark);
    { const [a, b] = spin(y + 0.02, z - 0.32, 0.7), r = hypot(x - 0.5, a); add(max(r - 0.062 - b * 0.12, abs(b) - 0.075) * 0.85, b > 0.05 ? N.cap2 : N.steel); }
    along(x + 0.36, 0.42, 0.14, (at, i) => { const u = x + 0.36 - at, v = y - 0.19, r = hypot(u, v); add(max(r - 0.042 - z * 0.1, abs(z - 0.055) - 0.055) * 0.9, z > 0.095 && r < 0.042 ? CAPS[i % 6] : N.paper); });
    add(limb(x, y, z, [-0.18, 0.18, 0.05], [-0.13, 0.12, 0.22], 0.008), M.wood); add(limb(x, y, z, [-0.46, 0.18, 0.05], [-0.52, 0.1, 0.2], 0.008), M.wood);
    giant(x + 0.42, y + 0.1, z, 0.13, N.cap5); giant(x + 0.78, y + 0.02, z, 0.1, N.cap3); loose(x + 1.02, y - 0.03, z, 31);
    add(box(x + 1.0, y - 0.2, z - 0.03, 0.11, 0.09, 0.03, 0.008), z > 0.045 && y - 0.2 < -0.03 ? N.neonD : M.dark);
  },
  raffle: (x, y, z) => {
    // The drum the tickets are in, with a handle to turn it by, and what there is to win.
    const u = x + 0.34, h = z - 0.21, a = Math.atan2(h, y), side = floor((a / PI) * 4 + 8) % 8, mid = (side + 0.5) * (PI / 4), flat = y * cos(mid) + h * sin(mid);
    add(max(abs(flat) - 0.14, abs(u) - 0.17) * 0.9, abs(u) > 0.145 ? M.dark : abs(abs(u) - 0.05) < 0.014 ? N.gold : side % 2 ? M.accent : N.paper);
    for (const s of [-0.2, 0.2]) for (const e of [-0.12, 0.12]) add(limb(u, y, z, [s, 0, 0.21], [s, e, 0.01], 0.013), M.dark);
    add(limb(u, y, z, [-0.17, 0, 0.21], [-0.27, 0, 0.21], 0.012), M.dark); add(limb(u, y, z, [-0.27, 0, 0.21], [-0.27, -0.09, 0.12], 0.012), M.dark); add(ball(u + 0.29, y + 0.09, z - 0.12, 0.028), N.gold);
    const r = hypot(x + 0.02, y + 0.12); add(max(abs(r - 0.05) - 0.025, abs(z - 0.03) - 0.03) * 0.9, abs(r % 0.02 - 0.01) < 0.004 ? N.paper : M.accent);
    giant(x - 0.22, y - 0.04, z, 0.13, N.cap5);
    for (const [bx, by, s, m] of [[0.54, 0.06, 0.13, N.cap2], [0.56, -0.17, 0.08, N.cap3]]) add(box(x - bx, y - by, z - s * 0.8, s, s * 0.8, s * 0.8, 0.008), min(abs(x - bx), abs(y - by)) < 0.018 ? N.paper : m);
    card(x - 0.2, y + 0.22, z);
  },
  // What the cats have had, and one of them, who has no idea how it got there.
  strays: (x, y, z) => {
    const u = x + 0.2, v = y + 0.02, r = hypot(u, v);
    add(max(abs(r - 0.21 - z * 0.25) - 0.022, abs(z - 0.075) - 0.075) * 0.85, (floor(Math.atan2(v, u) * 9 + 60) + floor(z * 34)) % 2 ? N.toneD : M.wood); add(post(u, v, z - 0.02, 0.2, 0.02), N.cloth2);
    for (const [a, b, m] of [[-0.09, -0.04, N.cap1], [0.08, -0.06, N.cap4], [0.0, 0.09, N.cap2]]) giant(u - a, v - b, z - 0.04, 0.062, m);
    kitty(x - 0.42, y, z, M.cat, M.cat2, true); add(ball(x + 0.62, y + 0.12, z - 0.05, 0.05), N.cap1); add(limb(x, y, z, [-0.62, -0.12, 0.02], [-0.45, -0.2, 0.01], 0.008), N.cap1); card(x + 0.55, y - 0.16, z);
  },
  // A bell nobody dares to ring twice, a rack of forms and what came this afternoon.
  counter: (x, y, z) => {
    const parcel = (cx, cy, cz, a, w, d, h, m = M.card) => { const [p, q] = spin(x - cx, y - cy, a); add(box(p, q, z - cz, w, d, h, 0.008), abs(p) < 0.03 || (m !== M.card && abs(q) < 0.03) ? (m === M.card ? M.tape : N.cap2) : m); };
    parcel(-0.85, 0.04, 0.12, 0.08, 0.24, 0.19, 0.12); parcel(-0.88, 0.05, 0.31, -0.2, 0.15, 0.12, 0.07, N.cap4); parcel(-0.42, 0.1, 0.07, 0.3, 0.14, 0.11, 0.07);
    add(post(x - 0.05, y + 0.13, z - 0.015, 0.075, 0.015, 0.006), M.dark); add(max(len(x - 0.05, y + 0.13, z - 0.03) - 0.062, 0.03 - z), N.gold); add(ball(x - 0.05, y + 0.13, z - 0.1, 0.014), N.gold);
    along(x - 0.42, 0.24, 0.12, (at, i) => add(box(x - 0.42 - at, y - 0.12 - (z - 0.1) * 0.25, z - 0.11 - i * 0.012, 0.05, 0.012, 0.1, 0.003), [N.paper, N.cap2, M.white, N.cap3][i % 4])); add(box(x - 0.42, y - 0.1, z - 0.03, 0.26, 0.09, 0.03, 0.008), M.wood);
    // The scales, for whatever is too heavy to argue about.
    add(box(x - 0.95, y - 0.02, z - 0.06, 0.17, 0.15, 0.06, 0.02), N.toneA); add(box(x - 0.95, y - 0.02, z - 0.15, 0.19, 0.17, 0.012, 0.006), N.steel); add(post(x - 0.95, y - 0.02, z - 0.13, 0.03, 0.02), M.dark); add(max(hypot(x - 0.95, z - 0.065) - 0.045, abs(y + 0.17) - 0.012), abs(x - 0.96) < 0.008 ? M.ink : N.paper);
  },
  // Five that nobody came for, and the book they are written up in.
  parcels: (x, y, z) => {
    [[-0.9, 0.16, 0.13, 0.12, M.card, 0.1], [-0.55, 0.12, 0.11, 0.17, N.toneD, -0.12], [-0.22, 0.17, 0.13, 0.08, M.wood, 0.06], [0.14, 0.11, 0.1, 0.13, M.card, 0.2], [0.46, 0.14, 0.12, 0.1, N.paper, -0.08]].forEach(([cx, w, d, h, m, a], i) => { const [u, v] = spin(x - cx, y - 0.02, a); add(box(u, v, z - h, w, d, h, 0.01), abs(u) < 0.012 || abs(v) < 0.012 ? N.toneA : v < -d + 0.02 && abs(u - w * 0.45) < 0.03 && abs(z - h * 1.4) < 0.03 ? CAPS[i % 5] : m); });
    for (const s of [-1, 1]) { const [v, n] = spin(y + 0.04, z - 0.03, 0.12); add(box(x - 0.86 - s * 0.085, v, n - abs(x - 0.86) * 0.06, 0.082, 0.12, 0.014, 0.004), abs(((v + 1) * 32) % 1 - 0.5) < 0.16 && abs(x - 0.86 - s * 0.085) < 0.06 ? N.toneD : N.paper); }
    add(limb(x, y, z, [0.98, -0.1, 0.05], [1.04, 0.04, 0.05], 0.008), N.toneB);
  },
  // Lights, music and a very small chance. What hangs in it is in src/meetup/hall/hall-life.js.
  claw: (x, y, z) => {
    for (const s of [-1, 1]) for (const e of [-1, 1]) add(box(x - s * 0.56, y - e * 0.34, z - 0.5, 0.03, 0.03, 0.5, 0.006), N.neonB);
    add(box(x, y - 0.35, z - 0.5, 0.56, 0.012, 0.48), floor((x + z + 9) * 5) % 2 ? N.backD : N.backC); add(box(x, y, z - 0.02, 0.58, 0.36, 0.025, 0.008), N.toneA);
    add(box(x, y, z - 1.12, 0.62, 0.4, 0.14, 0.02), y < -0.38 && CLAW(x, z - 1.12) ? M.white : max(abs(x) - 0.57, abs(z - 1.12) - 0.1) > 0 ? N.neonC : N.toneA);
    for (let j = 0; j < 3; j++) along(x + (j % 2) * 0.05, 0.5, 0.135, (at, i) => giant(x + (j % 2) * 0.05 - at, y - 0.17 + j * 0.17, z - 0.03 - 0.03 * chance(i, j), 0.06, CAPS[floor(chance(i * 3, j + 2) * 6)]));
    add(box(x, y + 0.02, z - 0.97, 0.52, 0.02, 0.015), N.steel);
    // the part with the buttons, and where it comes out
    add(box(x + 0.3, y + 0.4, z + 0.12, 0.16, 0.02, 0.1, 0.006), M.ink); add(box(x - 0.24, y + 0.42, z + 0.03, 0.24, 0.05, 0.03, 0.01), N.toneC); add(limb(x, y, z, [0.14, -0.43, 0.0], [0.14, -0.44, 0.09], 0.012), M.dark); add(ball(x - 0.14, y + 0.44, z - 0.1, 0.03), N.cap1); add(ball(x - 0.34, y + 0.45, z - 0.01, 0.026), N.neonD);
  },
  // Everybody says a number, and the needle says another.
  weigh: (x, y, z) => {
    add(box(x + 0.1, y - 0.02, z - 0.07, 0.24, 0.18, 0.07, 0.03), N.toneB); add(box(x + 0.1, y - 0.02, z - 0.17, 0.42, 0.22, 0.014, 0.008), N.steel); add(post(x + 0.1, y - 0.02, z - 0.15, 0.04, 0.03), M.dark); board(x + 0.1, y - 0.02, z - 0.185, 17, N.cap5, 1.35);
    const u = x - 0.55, v = z - 0.25, r = hypot(u, v), hand = u * sin(0.8) + v * cos(0.8);
    add(box(u, y - 0.04, z - 0.05, 0.12, 0.09, 0.05, 0.015), N.toneB); add(max(r - 0.2, abs(y - 0.04) - 0.05), r > 0.17 ? N.gold : (hand > -0.03 && hand < 0.14 && abs(u * cos(0.8) - v * sin(0.8)) < 0.013) || r < 0.022 ? N.cap1 : r > 0.12 && abs(((Math.atan2(v, u) + 7) * 1.91) % 1 - 0.5) > 0.4 ? M.ink : N.paper); card(x + 0.68, y + 0.16, z);
  },
  // Five with their names covered up.
  feel: (x, y, z) => {
    add(box(x + 0.1, y, z - 0.03, 0.6, 0.17, 0.03, 0.012), N.toneD); along(x + 0.1, 0.55, 0.22, (at, i) => { add(box(x + 0.1 - at, y, z - 0.09, 0.068, 0.068, 0.045, 0.01), M.dark); giant(x + 0.1 - at, y, z - 0.13, 0.066, N.paper); });
    // a hand, to show how it's done
    { const u = x - 0.66, v = y - 0.04; add(box(u, v, z - 0.2, 0.075, 0.035, 0.09, 0.03), N.toneC); for (let i = 0; i < 4; i++) add(limb(u, v, z, [-0.055 + i * 0.037, 0, 0.27], [-0.06 + i * 0.04, 0, i === 1 ? 0.42 : 0.33], 0.018), N.toneC); add(post(u, v, z - 0.05, 0.05, 0.06, 0.01), N.toneA); }
  },
  // Bears, and the good things behind the bears.
  prizes: (x, y, z) => {
    for (const [h, b] of [[0.22, 0.16], [0.5, 0.22]]) add(box(x, y - b, z - h, 0.88, 0.11, 0.014, 0.004), M.wood); for (const s of [-1, 1]) add(box(x - s * 0.88, y - 0.18, z - 0.36, 0.018, 0.15, 0.36, 0.004), N.toneC);
    const bear = (cx, cy, cz, m, s = 1) => { const u = (x - cx) / s, v = (y - cy) / s, w = (z - cz) / s; add(egg(u, v, w - 0.07, 0.06, 0.05, 0.07) * 0.8 * s, m); add(ball(u, v - 0.005, w - 0.165, 0.052) * s, m); for (const e of [-1, 1]) { add(ball(u - e * 0.04, v, w - 0.205, 0.02) * s, m); add(ball(u - e * 0.052, v + 0.035, w - 0.03, 0.026) * s, m); } add(ball(u, v + 0.045, w - 0.155, 0.022) * s, N.paper); };
    along(x, 0.8, 0.27, (at, i) => bear(at, -0.14, 0, [N.toneD, N.cap2, N.cap1, N.toneB, N.paper, N.cap3][i % 6], 1.05)); along(x, 0.8, 0.32, (at, i) => (i % 2 ? bear(at, 0.16, 0.235, [N.cap4, N.cap1][(i >> 1) % 2]) : giant(x - at, y - 0.15, z - 0.235, 0.085, CAPS[i % 6])));
    along(x, 0.8, 0.4, (at, i) => { const m = [N.cap5, N.cap3, N.cap4, N.cap1][i % 4]; add(box(x - at, y - 0.22, z - 0.6, 0.14, 0.085, 0.085, 0.008), abs(x - at) < 0.018 || abs(z - 0.6) < 0.012 ? N.gold : m); });
  },
  star: () => {}, second: () => {}, third: () => {},
};

/** Somebody's cat, asleep in a ring or sitting up. It looks to the left if `left`. */
function kitty(x, y, z, m, m2, up, left) {
  const a = left ? -x : x, stripe = abs(((a + 5) * 11) % 1 - 0.5) < 0.16 ? m2 : m, head = up ? [0.03, -0.03, 0.27] : [0.14, -0.06, 0.12];
  if (up) { add(egg(a + 0.02, y, z - 0.11, 0.1, 0.085, 0.13) * 0.8, stripe); add(limb(a, y, z, [0.06, -0.07, 0.02], [0.05, -0.06, 0.14], 0.026), m); add(limb(a, y, z, [-0.09, 0.02, 0.03], [-0.17, -0.06, 0.03], 0.024), m2); }
  else { add(egg(a, y, z - 0.09, 0.18, 0.12, 0.09) * 0.8, stripe); add(limb(a, y, z, [-0.16, 0.0, 0.06], [-0.02, -0.13, 0.05], 0.028), m2); }
  add(ball(a - head[0], y - head[1], z - head[2], 0.072), m);
  for (const s of [-1, 1]) add(egg(a - head[0] - s * 0.043, y - head[1], z - head[2] - 0.07, 0.02, 0.017, 0.034) * 0.8, m2);
}
const MAIL = words('MAIL', 0.24);
const COATS = { ginger: [M.cat, M.cat2], black: [M.ink, M.dark], white: [M.white, N.paper], grey: [M.metal, M.dark] };
const CLAW = words('CLAW', 0.62);

// --- things that stand about ------------------------------------------------------------------------

/** Turn a point round a thing: how far along its front it is, and how far towards its back. */
const turned = (p, x, y) => ({ S: [x - p.x, y - p.y], N: [p.x - x, p.y - y], E: [p.y - y, p.x - x], W: [y - p.y, x - p.x] })[p.dir ?? 'S'];
const around = (p, by, tall, draw) => { const w = p.w ?? p.r, d = p.d ?? p.r; return group(p.x - w - by, p.y - d - by, 0, p.x + w + by, p.y + d + by, tall, draw); };
/** Things in a row on a shelf, `each` metres of it for one. Calls `one(middle, number, distance from the middle)` for the nearest. */
const along = (u, half, each, one) => { const n = floor((2 * half) / each), i = max(0, min(n - 1, floor((u + half) / each))); one(-half + (i + 0.5) * each, i); };

const PROPS = {
  // Cups, a till, a glass case of doughnuts and the good machine.
  counter: (p) => around(p, 0.06, TOP + 0.55, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.72;
    add(box(x, y, h + 0.02, p.w + 0.03, p.d + 0.03, 0.025, 0.008), M.wood);
    add(box(x, y, z - 0.35, p.w, p.d, 0.35, 0.01), abs(((x + 9) * 5) % 1 - 0.5) > 0.44 ? M.dark : z < 0.08 ? M.dark : N.bark);
    add(box(x + 0.75, y - 0.02, h - 0.17, 0.33, 0.17, 0.17, 0.03), N.steel); add(box(x + 0.75, y + 0.16, h - 0.24, 0.31, 0.06, 0.07, 0.02), M.accent);
    for (const s of [-0.16, 0.16]) { add(post(x + 0.75 - s, y + 0.2, h - 0.15, 0.032, 0.03), M.dark); mug(x + 0.75 - s, y + 0.2, h, M.white); }
    along(x + 0.75, 0.28, 0.112, (at) => mug(x + 0.75 - at, y - 0.02, h - 0.34, M.white));
    add(box(x + 1.45, y - 0.02, h - 0.1, 0.13, 0.1, 0.1, 0.015), M.dark); add(box(x + 1.45, y + 0.03, h - 0.24, 0.12, 0.02, 0.07, 0.01), M.dark);
    // two shelves of things to eat
    for (const [at, m] of [[0.015, M.white], [0.21, M.white]]) add(box(x - 0.85, y, h - at, 0.6, 0.22, 0.012, 0.004), m);
    for (const s of [-0.6, 0.6]) add(box(x - 0.85 - s, y, h - 0.13, 0.012, 0.22, 0.13), N.steel);
    along(x - 0.85, 0.54, 0.18, (at, i) => { for (const b of [-0.1, 0.09]) { const r = hypot(x - 0.85 - at, y - b); add(hypot(r - 0.045, h - 0.05) - 0.026, i % 3 === 2 ? M.coffee : i % 3 ? N.cap1 : M.wood); add(egg(x - 0.85 - at, y - b, h - 0.25, 0.062, 0.05, 0.045), i % 2 ? M.wood : N.cap2); } });
    for (let i = 0; i < 3; i++) mug(x + 0.05 + i * 0.12, y + 0.05 + (i % 2) * 0.07, h, [M.mug, M.white, M.accent][i]);
  }),
  cafe: (p) => around(p, 0.05, TOP + 0.2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(post(x, y, z - TOP + 0.02, 0.33, 0.02, 0.008), M.white); add(post(x, y, z - 0.3, 0.025, 0.3), M.dark); add(post(x, y, z - 0.015, 0.18, 0.015), M.dark);
    if (z > 0.5) { mug(x + 0.18, y + 0.08, z - TOP); mug(x - 0.18, y - 0.06, z - TOP, M.accent); add(post(x - 0.02, y - 0.02, z - TOP - 0.008, 0.08, 0.008), M.white); add(box(...spin(x - 0.02, y - 0.02, 0.5), z - TOP - 0.045, 0.05, 0.03, 0.03, 0.006), z > TOP + 0.055 ? N.cap1 : M.wood); }
  }),
  chair: (p) => around(p, 0.06, 0.95, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy);
    add(box(a, b, z - 0.4, 0.19, 0.18, 0.018, 0.01), p.plays ? M.dark : M.wood);
    if (p.cloth) add(box(a, b, z - 0.435, 0.17, 0.16, 0.022, 0.018), N.cap4);
    for (const s of [-1, 1]) for (const e of [-1, 1]) add(box(a - s * 0.16, b - e * 0.15, z - 0.19, 0.014, 0.014, 0.19), M.metal);
    if (p.plays) return;
    for (const s of [-1, 1]) add(box(a - s * 0.16, b - 0.18, z - 0.62, 0.014, 0.014, 0.24), M.metal);
    add(box(a, b - 0.185, z - 0.76, 0.18, 0.014, 0.08, 0.01), M.wood);
  }),
  bench: (p) => around(p, 0.12, 0.95, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy);
    for (const at of [-0.12, 0, 0.12]) add(box(a, b - at, z - 0.4, 0.72, 0.05, 0.016, 0.006), M.wood);
    for (const h of [0.58, 0.72]) add(box(a, b - 0.2 - (h - 0.58) * 0.2, z - h, 0.72, 0.014, 0.05, 0.006), M.wood);
    for (const s of [-0.6, 0.6]) { add(box(a - s, b, z - 0.2, 0.02, 0.19, 0.2) , max(abs(b) - 0.14, 0.34 - z) < 0 ? M.dark : M.dark); add(limb(a, b, z, [s, 0.18, 0.4], [s, 0.24, 0.78], 0.016), M.dark); }
  }),
  // Along the seat, then towards the back of it.
  sofa: (p) => around(p, 0.2, 0.95, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), half = max(p.w, p.d), seats = half > 0.8 ? 3 : 2, each = (2 * half - 0.2) / seats, i = max(0, min(seats - 1, floor((a + half - 0.1) / each))), mid = -half + 0.1 + (i + 0.5) * each;
    add(box(a, b, z - 0.15, half + 0.06, 0.34, 0.09, 0.02), N.cloth);
    add(box(a - mid, b + 0.05, z - 0.3, each / 2 - 0.012, 0.29, 0.07, 0.035), N.cloth);
    add(box(a - mid, b - 0.3, z - 0.52, each / 2 - 0.012, 0.075, 0.24, 0.05), N.cloth);
    for (const e of [-1, 1]) { add(box(a - e * (half + 0.04), b, z - 0.28, 0.07, 0.35, 0.24, 0.05), N.cloth); for (const g of [-0.26, 0.26]) add(box(a - e * half, b - g, z - 0.03, 0.025, 0.025, 0.03), M.wood); }
    add(box(a + half - 0.24, b - 0.12, z - 0.5, 0.13, 0.05, 0.13, 0.04), N.cloth2);
  }),
  low: (p) => around(p, 0.05, 0.6, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.31, p.w, p.d, 0.02, 0.01), M.wood);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(box(x - a * (p.w - 0.06), y - b * (p.d - 0.06), z - 0.15, 0.022, 0.022, 0.15), M.metal);
    if (z > 0.3) { mug(x - p.w * 0.68, y + 0.1, z - 0.33); mug(x + p.w * 0.6, y - 0.1, z - 0.33, M.accent); const [u, v] = spin(x, y - 0.02, 0.3); add(box(u, v, z - 0.345, 0.15, 0.11, 0.012, 0.003), abs(u) < 0.006 ? M.ink : u < 0 ? M.posterC : N.paper); }
  }),
  shelf: (p) => around(p, 0.03, p.tall + 0.25, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, high = p.holds === 'books' ? 0.27 : 0.33, tiers = floor((p.tall - 0.1) / high), k = max(0, min(tiers - 1, floor((z - 0.08) / high))), low = 0.08 + k * high, seed = p.x * 7 + p.y * 3 + k * 17, m = p.holds === 'books' ? N.bark : M.wood;
    for (const s of [-1, 1]) add(box(x - s * (p.w - 0.015), y, z - p.tall / 2, 0.02, p.d, p.tall / 2, 0.004), m);
    add(box(x, y - (p.d > 0.18 ? 0 : p.d - 0.01), z - p.tall / 2, p.w, 0.01, p.tall / 2), m);
    for (const h of [low, low + high]) add(box(x, y, z - min(p.tall, h) + 0.012, p.w - 0.01, p.d, 0.014), m);
    add(box(x, y, z - 0.035, p.w, p.d - 0.01, 0.035), M.dark); add(box(x, y, z - p.tall, p.w + 0.025, p.d + 0.02, 0.02, 0.006), m);
    const front = p.d > 0.18 ? (y < 0 ? -1 : 1) * p.d * 0.5 : -0.02, deep_ = p.d > 0.18 ? p.d * 0.42 : p.d - 0.04;
    if (p.holds === 'books') along(x, p.w - 0.05, 0.052, (at, i) => { const c = chance(seed + i, k); if (c > 0.07) add(box(x - at, y - front, z - low - 0.02 - (0.075 + c * 0.03), 0.023, deep_, 0.075 + c * 0.03, 0.004), abs(z - low - 0.06) < 0.012 && c > 0.6 ? N.gold : BOOKS[floor(chance(i * 3, seed) * BOOKS.length)]); });
    else if (p.holds === 'boxes') along(x, p.w - 0.05, 0.28, (at, i) => { const c = chance(seed + i, k), h = 0.05 + c * 0.05, m2 = CAPS[floor(chance(i, seed) * 6)]; if (c > 0.1) for (let j = 0; j < 2; j++) add(box(x - at, y + 0.02, z - low - 0.02 - h * (2 * j + 1), 0.125, p.d - 0.04, h - 0.004, 0.004), abs(x - at) < 0.07 && abs(z - low - 0.02 - h * (2 * j + 1)) < h * 0.45 ? M.dark : j ? m2 : N.paper); });
    // Filament, and shoes in your size.
    else if (p.holds === 'spools') along(x, p.w - 0.05, 0.23, (at, i) => { const u = x - at, v = z - low - 0.12, r = hypot(u, v), m2 = [...CAPS, M.leaf, N.toneD][floor(chance(i * 5, seed) * 8)]; add(max(abs(r - 0.065) - 0.035, abs(y - 0.01) - p.d + 0.05), m2); add(max(r - 0.105, abs(abs(y - 0.01) - p.d + 0.045) - 0.006, 0.028 - r), M.dark); });
    else if (p.holds === 'shoes') along(x, p.w - 0.05, 0.19, (at, i) => { const c = chance(i, seed), m2 = [N.cap1, N.cap4, N.toneC, N.cap2][floor(c * 4)]; if (c > 0.12) for (const s of [-0.04, 0.04]) { const u = x - at - s; add(box(u, y, z - low - 0.035, 0.033, 0.1, 0.014, 0.006), N.paper); add(egg(u, y + 0.03, z - low - 0.06, 0.034, 0.075, 0.035) * 0.8, m2); add(box(u, y - 0.055, z - low - 0.08, 0.031, 0.04, 0.045, 0.014), s < 0 ? m2 : M.dark); } });
    // White silicone, each with the shape of something in it.
    else if (p.holds === 'moulds') along(x, p.w - 0.05, 0.22, (at, i) => { const c = chance(i * 3, seed), u = x - at, v = z - low - 0.1; if (c > 0.14) { add(box(u, y - 0.01, v + 0.015, 0.09, p.d - 0.05, 0.07, 0.014), y < -0.06 && hypot(u, v + 0.01) < 0.045 ? CAPS[floor(c * 53) % 6] : abs(abs(u) - 0.075) < 0.012 ? N.toneA : N.paper); if (c > 0.6) add(box(u + 0.01, y, v - 0.1, 0.08, p.d - 0.06, 0.03, 0.01), N.toneA); } });
    // Keysets on show, a few big keys of each.
    else along(x, p.w - 0.05, 0.17, (at, i) => { const m2 = CAPS[floor(chance(i * 5, seed) * 6)]; add(box(x - at, y + 0.03, z - low - 0.1, 0.074, 0.03, 0.085, 0.006), M.dark); for (const [a, b] of [[-0.034, 0.05], [0.034, 0.05], [-0.034, -0.02], [0.034, -0.02]]) add(box(x - at - a, y + 0.07, z - low - 0.1 - b, 0.028, 0.022, 0.028, 0.006), a < 0 && b > 0 ? N.cap6 : m2); });
      }),
  gondola: (p) => around(p, 0.03, p.tall + 0.2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, k = z > 0.62 ? 1 : 0, low = [0.3, 0.66][k], half = [p.w, p.w * 0.62][k];
    add(box(x, y, z - 0.14, p.w, p.d, 0.14, 0.01), M.white); add(box(x, y, z - 0.28, p.w, p.d, 0.016, 0.004), M.wood); add(box(x, y, z - 0.48, p.w * 0.6, p.d - 0.03, 0.17), M.white); add(box(x, y, z - 0.65, p.w * 0.66, p.d, 0.016, 0.004), M.wood);
    along(y, p.d - 0.04, 0.27, (at, i) => { const m = CAPS[(i * 2 + k * 3) % 6]; for (const s of k ? [0] : [-1, 1]) { const u = x - s * (half - 0.09); add(box(u, y - at, z - low - 0.1, k ? 0.2 : 0.075, 0.11, 0.1, 0.006), abs(y - at) < 0.06 && abs(z - low - 0.12) < 0.04 ? N.paper : m); } });
  }),
  reading: (p) => around(p, 0.05, TOP + 0.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - TOP;
    add(box(x, y, h + 0.025, p.w, p.d, 0.025, 0.008), N.bark); add(box(x, y, h + 0.001, p.w - 0.1, p.d - 0.1, 0.004), M.leaf);
    for (const s of [-1, 1]) add(box(x - s * (p.w - 0.16), y, z - 0.29, 0.05, p.d - 0.08, 0.29, 0.008), N.bark);
    for (const s of [-0.55, 0.55]) { add(post(x - s, y, h - 0.01, 0.06, 0.012), N.gold); add(post(x - s, y, h - 0.13, 0.011, 0.13), N.gold); add(max(limb(x, y, h, [s - 0.1, 0, 0.27], [s + 0.1, 0, 0.27], 0.062), 0.25 - h), N.shade); add(box(x - s, y, h - 0.245, 0.1, 0.045, 0.006), N.warm); }
    for (const [a, b, t] of [[0.25, 0.22, 0.2], [-0.3, 0.2, -0.15], [0.85, -0.05, 1.4]]) { const [u, v] = spin(x - a, y - b, t); add(box(u, v, h - 0.012, 0.13, 0.085, 0.012, 0.003), abs(u) < 0.008 ? M.ink : N.paper); }
    for (let i = 0; i < 4; i++) add(box(...spin(x + 0.92, y - 0.05, i * 0.3), h - 0.03 - i * 0.045, 0.11, 0.08, 0.02, 0.004), BOOKS[i * 2]);
    mug(x + 0.1, y + 0.2, h, M.white);
  }),
  globe: (p) => around({ x: p.x, y: p.y, r: 0.3 }, 0, 1.15, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(ball(x, y, z - 0.78, 0.235), sin(x * 13 + 1) + sin(z * 15) + sin(y * 11 + z * 6) > 0.6 ? M.leaf : N.cap4);
    add(max(hypot(hypot(x, y) - 0.285, z - 0.78) - 0.018, -9), N.gold);
    for (const a of [0.4, 2.5, 4.6]) add(limb(x, y, z, [cos(a) * 0.27, sin(a) * 0.27, 0.78], [cos(a) * 0.2, sin(a) * 0.2, 0], 0.02), N.bark);
  }),
  cabinet: (p) => around(p, 0.05, 1.5, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), body = CAPS[(p.n * 5 + 1) % 6], glow = LIT[p.n % 4], next = LIT[(p.n + 2) % 4];
    for (const s of [-1, 1]) add(max(box(a - s * 0.27, b, z - 0.7, 0.022, 0.32, 0.7, 0.008), -(b + 0.12 + max(0, 0.9 - z) * 9 - (z - 0.9) * 0.0) * (z > 0.86 && z < 1.17 ? 1 : -9)), body);
    add(box(a, b - 0.06, z - 0.7, 0.26, 0.25, 0.7), M.dark);
    add(box(a, b + 0.16, z - 0.38, 0.255, 0.13, 0.38, 0.01), z > 0.2 && abs(a) < 0.17 && abs(z - 0.42) < 0.13 ? glow : body);
    { const [v, n] = spin(b + 0.2, z - 0.8, 0.25); add(box(a, v, n, 0.255, 0.14, 0.022, 0.006), M.dark); add(ball(a + 0.12, v, n - 0.07, 0.03), N.cap1); for (let i = 0; i < 3; i++) add(post(a - 0.02 - i * 0.075, v - (i % 2) * 0.04, n - 0.028, 0.024, 0.012), CAPS[(i + 1) % 6]); }
    { const [v, n] = spin(b + 0.1, z - 1.02, -0.22), i = floor((a + 0.2) / 0.05), j = floor((n + 0.15) / 0.05), on = chance(i + p.n * 9, j); add(box(a, v, n, 0.235, 0.012, 0.17), M.dark); if (abs(a) < 0.205 && abs(n) < 0.15) add(box(a, v + 0.012, n, 0.205, 0.012, 0.15), on > 0.8 ? next : on > 0.66 ? N.warm : on > 0.3 ? N.cold : M.ink); }
    add(box(a, b + 0.12, z - 1.29, 0.265, 0.18, 0.09, 0.008), abs(a) < 0.235 && abs(z - 1.29) < 0.065 ? (abs(((a + 1) * 11) % 1 - 0.5) < 0.17 && abs(z - 1.29) < 0.03 ? N.warm : next) : body);
  }),
  hockey: (p) => around(p, 0.05, 1.0, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.6;
    add(box(x, y, z - 0.42, p.w, p.d, 0.15, 0.03), z > 0.5 || z < 0.33 ? N.neonB : M.dark);
    add(max(box(x, y, h - 0.02, p.w, p.d, 0.045, 0.02), -box(x, y, h - 0.05, p.w - 0.06, p.d - 0.06, 0.05)), M.dark);
    add(box(x, y, h, p.w - 0.05, p.d - 0.05, 0.012), abs(x) < 0.012 || abs(hypot(x, y) - 0.15) < 0.012 || abs(hypot(abs(x) - p.w + 0.05, y) - 0.2) < 0.012 ? N.cap1 : N.paper);
    for (const [a, b, m] of [[-0.62, 0.08, N.cap1], [0.58, -0.1, N.cap4]]) { add(post(x - a, y - b, h - 0.025, 0.055, 0.02, 0.006), m); add(ball(x - a, y - b, h - 0.07, 0.03), m); }
    add(post(x + 0.2, y + 0.12, h - 0.016, 0.035, 0.008), M.ink);
    for (const s of [-1, 1]) add(box(x - s * (p.w - 0.15), y, z - 0.14, 0.06, p.d - 0.1, 0.14, 0.01), M.dark);
  }),
  tree: (p) => group(p.x - 1.05, p.y - 1.05, 0, p.x + 1.05, p.y + 1.05, p.tall + 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, t = p.tall;
    add(limb(x, y, z, [0, 0, 0], [0.04, 0.02, t], 0.12, 0.075), N.bark);
    for (const [a, b] of [[0.4, 0.1], [-0.35, 0.2]]) add(limb(x, y, z, [0.03, 0.02, t * 0.72], [a, b, t + 0.15], 0.05, 0.03), N.bark);
    for (const [a, b, c, r] of [[0, 0, 0.42, 0.62], [0.42, 0.05, 0.18, 0.46], [-0.42, 0.12, 0.2, 0.47], [0.05, -0.4, 0.12, 0.43], [0.1, 0.4, 0.25, 0.45]]) {
      const lump = 0.045 * sin(x * 19 + a * 9) * sin(y * 17) * sin(z * 21), d = (len(x - a, y - b, (z - t - c) * 1.12) - r + lump) * 0.8;
      add(d, chance(floor(wx * 11), floor(wy * 9) + floor(z * 10) * 31) > 0.72 ? N.leafB : M.leaf);
    }
  }),
  streetlamp: (p) => around({ x: p.x, y: p.y, r: 0.2 }, 0, 2.2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(post(x, y, z - 0.06, 0.1, 0.06, 0.02), M.dark); add(post(x, y, z - 0.9, 0.028, 0.9), M.dark);
    add(post(x, y, z - 1.95, 0.095, 0.12, 0.02), N.warm); add(post(x, y, z - 2.09, 0.13, 0.02, 0.01), M.dark); add(post(x, y, z - 1.81, 0.08, 0.02, 0.01), M.dark);
  }),
  bikes: (p) => around(p, 0.15, 0.75, (wx, wy, z) => {
    const x = wx - p.x;
    for (const [at, m] of [[-0.34, N.cap1], [0.3, N.cap4]]) {
      const y = wy - p.y - at, wheel = (c) => hypot(hypot(x - c, z - 0.21) - 0.185, y) - 0.02, bar = (a, b, r = 0.018) => limb(x, y, z, [a[0], 0, a[1]], [b[0], 0, b[1]], r);
      add(wheel(-0.28), M.dark); add(wheel(0.28), M.dark);
      for (const [a, b] of [[[-0.28, 0.21], [-0.12, 0.45]], [[-0.12, 0.45], [0.2, 0.47]], [[0.2, 0.47], [0.28, 0.21]], [[-0.12, 0.45], [0, 0.22]], [[0, 0.22], [0.2, 0.47]], [[-0.28, 0.21], [0, 0.22]], [[0.2, 0.47], [0.18, 0.6]]]) add(bar(a, b), m);
      add(box(x + 0.13, y, z - 0.53, 0.07, 0.03, 0.02, 0.01), M.dark); add(box(x - 0.17, y, z - 0.61, 0.018, 0.12, 0.016), M.dark);
    }
    add(box(x + 0.42, wy - p.y, z - 0.3, 0.02, 0.55, 0.016), M.metal);
    for (const s of [-0.52, 0.52]) add(box(x + 0.42, wy - p.y - s, z - 0.15, 0.02, 0.016, 0.15), M.metal);
  }),
  // The keys are at the end where the pianist sits.
  piano: (p) => around(p, 0.06, 1.55, (wx, wy, z) => {
    const x = wx - p.x + p.w, y = wy - p.y, curve = p.d - max(0, x - 0.55) * 0.42 - 0.05 * sin(max(0, x - 0.4) * 4), side = max(-p.d - y, y - curve, -x + 0.18, x - 2 * p.w + 0.02);
    add(max(side, abs(z - 0.62) - 0.12) * 0.85, z > 0.72 && side < -0.05 ? N.gold : M.dark);
    add(box(x - 0.13, y - 0.0, z - 0.56, 0.13, p.d, 0.05, 0.01), M.dark);
    add(box(x - 0.1, y, z - 0.62, 0.085, p.d - 0.07, 0.012), abs(((y + 5) * 17) % 1 - 0.5) > 0.4 ? M.ink : M.white);
    along(y, p.d - 0.08, 0.075, (at, i) => { if (i % 7 !== 2 && i % 7 !== 6) add(box(x - 0.13, y - at, z - 0.64, 0.045, 0.014, 0.016), M.ink); });
    // the lid, propped open away from you
    { const [v, n] = spin(y - curve, z - 0.76, -0.85); add(max(box(x - p.w - 0.1, v + 0.45, n, p.w - 0.12, 0.45, 0.014, 0.006), side - 0.6), M.dark); }
    add(limb(x, y, z, [1.0, -0.3, 0.74], [1.0, 0.02, 1.12], 0.012), N.gold);
    add(box(x - 0.34, y, z - 0.86, 0.012, 0.24, 0.1), N.paper);
    for (const [a, b] of [[0.3, -0.5], [0.3, 0.5], [1.5, -0.35]]) add(limb(x, y, z, [a, b, 0], [a, b, 0.5], 0.03, 0.045), M.dark);
  }),
  column: (p) => around({ x: p.x, y: p.y, r: 0.34 }, 0, 2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, a = Math.atan2(y, x);
    add((post(x, y, z - 0.98, 0.17 + 0.009 * cos(a * 12), 0.82)) * 0.8, N.stone);
    for (const [h, r, t, m] of [[0.06, 0.28, 0.06, N.stone], [0.155, 0.225, 0.035, N.gold], [1.79, 0.21, 0.035, N.gold], [1.87, 0.27, 0.045, N.stone]]) add(post(x, y, z - h, r, t, 0.012), m);
  }),
  urn: (p) => around(p, 0.08, TOP + 0.46, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - TOP;
    add(box(x, y, h + 0.02, p.w, p.d, 0.02, 0.006), M.white);
    add(box(x, y, z - TOP / 2, p.w - 0.02, p.d - 0.02, TOP / 2 - 0.02, 0.008), floor((y + 9) * 9) % 2 ? N.cloth : M.white);
    for (const at of [-0.7, -0.38]) { add(post(x + 0.02, y - at, h - 0.16, 0.1, 0.15, 0.02), N.steel); add(ball(x + 0.02, y - at, h - 0.34, 0.03), M.dark); add(box(x - 0.13, y - at, h - 0.08, 0.04, 0.014, 0.014), M.dark); }
    for (const [a, b, m] of [[0.1, -0.06, M.mug], [0.0, 0.04, M.white], [0.12, 0.1, M.accent], [-0.06, -0.1, M.mug]]) mug(x - a, y - b, h, m);
    for (const [at, r] of [[0.36, 0.07], [0.68, 0.085]]) { add(post(x, y - at, h - 0.012, r + 0.06, 0.01, 0.004), M.white); for (let i = 0; i < 6; i++) add(egg(x - cos(i * 1.05) * r, y - at - sin(i * 1.05) * r, h - 0.035, 0.035, 0.035, 0.018), at > 0.5 ? CAPS[i] : M.wood); }
  }),
  totem: (p) => around(p, 0.03, 1.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, u = floor((x + 0.3) / 0.085), v = floor((z - 0.5) / 0.1);
    add(box(x, y, z - 0.83, p.w, 0.07, 0.83, 0.012), abs(x) < 0.25 && z > 0.45 && z < 1.3 ? (chance(u, v) > 0.55 ? N.cold : chance(v, u) > 0.72 ? N.neonA : M.ink) : z > 1.36 && z < 1.58 && abs(x) < 0.25 ? N.neonC : M.dark);
    add(box(x, y, z - 0.03, p.w, p.d, 0.03, 0.008), N.steel);
  }),
  parcels: (p) => around(p, 0.03, 0.55, (x, y, z) => {
    const parcel = (cx, cy, cz, a, w, d, h) => { const [u, v] = spin(x - p.x - cx, y - p.y - cy, a); add(box(u, v, z - cz, w, d, h, 0.008), abs(u) < 0.034 ? M.tape : M.card); };
    parcel(0, 0, 0.14, 0.1, 0.26, 0.21, 0.14);
    parcel(-0.03, 0.02, 0.37, -0.2, 0.17, 0.14, 0.09);
  }),
  // Folding chairs nobody has unfolded.
  chairs: (p) => around(p, 0.04, 0.95, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y; for (let i = 0; i < 5; i++) { const [v, n] = spin(y - 0.2 + i * 0.075, z, 0.14); add(max(box(x, v, n - 0.42, 0.21, 0.012, 0.42, 0.01), -box(x, v, n - 0.18, 0.15, 0.1, 0.14)), n > 0.4 && abs(x) < 0.18 ? (i % 2 ? N.cloth : M.metal) : M.metal); } }),
  plant: (p, i, Y) => group(p.x - 0.36, p.y - 0.36, 0, p.x + 0.36, min(Y, p.y + 0.36), 1.35, (x, y, z) => {
    add(post(x - p.x, y - p.y, z - 0.14, 0.12 + z * 0.12, 0.14, 0.01) * 0.9, M.pot);
    for (let k = 0; k < 10; k++) {
      const a = k * 2.4 + i, r = 0.09 + (k % 3) * 0.04, h = 0.55 + ((k * 7) % 9) * 0.06, tx = p.x + cos(a) * r * 1.5, ty = min(Y - 0.07, p.y + sin(a) * r * 1.5);
      add(limb(x, y, z, [p.x, p.y, 0.22], [tx, ty, h], 0.013), M.leaf);
      add(egg(x - tx, y - ty, z - h - 0.08, 0.068, 0.068, 0.13) * 0.8, M.leaf);
    }
  }),
  // --- the places that came later ---
  // Two washing machines, one on the other. src/meetup/hall/hall-life.js turns what is in them.
  washer: (p) => around(p, 0.05, 1.64, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), k = z > 0.8 ? 1 : 0, v = z - k * 0.8, r = hypot(a, v - 0.36);
    add(box(a, b, v - 0.395, 0.345, 0.32, 0.39, 0.02), M.white);
    add(max(abs(r - 0.205) - 0.032, abs(b + 0.325) - 0.03) * 0.9, N.steel); add(max(r - 0.18, abs(b + 0.32) - 0.012), r < 0.16 && v < 0.36 + 0.03 * sin(a * 30) ? [N.cap4, N.cap1, N.cap2, N.cap5, N.cap3, N.toneA][(p.n * 2 + k * 3) % 6] : M.ink);
    add(box(a, b + 0.325, v - 0.685, 0.3, 0.012, 0.055, 0.004), abs(a - 0.2) < 0.055 && abs(v - 0.685) < 0.022 ? N.neonD : k ? N.toneB : N.toneA);
    add(max(hypot(a + 0.2, v - 0.685) - 0.034, abs(b + 0.345) - 0.02), M.dark);
  }),
  // Something in a bottle, for coins.
  vender: (p) => around(p, 0.04, 1.6, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), row = floor((z - 0.62) / 0.2), col = floor((a + 0.24) / 0.1), can = max(hypot(a + 0.24 - (col + 0.5) * 0.1, b + 0.25) - 0.034, abs(z - 0.62 - (row + 0.5) * 0.2) - 0.06);
    add(max(box(a, b, z - 0.77, 0.35, 0.26, 0.77, 0.02), -box(a, b + 0.28, z - 0.92, 0.27, 0.1, 0.42)), z < 0.44 && z > 0.18 && abs(a) < 0.24 && b < -0.2 ? M.dark : N.toneC);
    add(box(a, b + 0.17, z - 0.92, 0.27, 0.012, 0.42), N.neonB);
    if (row >= 0 && row < 4 && col >= 0 && col < 5) add(can, CAPS[(col + row * 2) % 6]);
  }),
  // A long table with everything folded, for once.
  folding: (p) => around(p, 0.05, TOP + 0.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - TOP;
    add(box(x, y, h + 0.02, p.w, p.d, 0.02, 0.006), M.white);
    for (const s of [-1, 1]) add(box(x - s * (p.w - 0.06), y, z - 0.29, 0.025, p.d - 0.06, 0.29, 0.005), M.metal);
    along(x, p.w - 0.06, 0.29, (at, i) => { const n = 2 + (i * 5) % 4, k = max(0, min(n - 1, floor(h / 0.055))); add(box(x - at, y - 0.02, h - 0.027 - k * 0.055, 0.115 - (k % 2) * 0.008, 0.16, 0.025, 0.012), [N.cap4, M.white, N.cap1, N.toneA, N.cap2][(i * 2 + k) % 5]); });
  }),
  // A basket on wheels with the rest of the washing.
  hamper: (p) => around({ x: p.x, y: p.y, r: 0.32 }, 0, 0.85, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(max(box(x, y, z - 0.36, 0.27, 0.22, 0.2, 0.03), -box(x, y, z - 0.42, 0.245, 0.195, 0.22, 0.02)), abs(((x + y + 9) * 14) % 1 - 0.5) > 0.3 ? N.steel : N.toneA);
    for (const [a, b, c, m] of [[-0.09, 0.02, 0.5, N.cap1], [0.1, 0.05, 0.52, M.white], [0.02, -0.08, 0.53, N.cap4]]) add(egg(x - a, y - b, z - c, 0.13, 0.11, 0.09) * 0.8, m);
    for (const a of [-0.2, 0.2]) for (const b of [-0.16, 0.16]) add(ball(x - a, y - b, z - 0.05, 0.045), M.dark);
  }),
  // Records to flick through.
  bins: (p) => around(p, 0.05, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(max(box(x, y, z - 0.34, p.w, p.d, 0.34, 0.008), -box(x, y, z - 0.62, p.w - 0.03, p.d - 0.03, 0.2)), M.wood);
    along(x, p.w - 0.03, 0.29, (at, i) => {
      add(box(x - at - 0.145, y, z - 0.52, 0.01, p.d - 0.02, 0.15), M.wood);
      along(y, p.d - 0.05, 0.052, (dy, j) => { const c = chance(i * 7 + p.x, j * 3 + p.y), u = x - at, v = z - 0.56 - c * 0.05; add(box(u, y - dy + v * 0.18, v, 0.125, 0.012, 0.125, 0.003) * 0.85, hypot(u, v) < 0.05 + c * 0.04 ? CAPS[floor(c * 31) % 6] : [N.paper, M.ink, N.cap4, N.cap2, N.cap5, M.white, N.toneA][floor(c * 97) % 7]); });
    });
  }),
  // Two turntables and a mixer. The records go round in src/meetup/hall/hall-life.js.
  deck: (p) => around(p, 0.06, TOP + 0.4, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.72;
    add(box(x, y, h + 0.02, p.w + 0.03, p.d + 0.03, 0.025, 0.008), M.wood);
    add(box(x, y, z - 0.35, p.w, p.d, 0.35, 0.01), z < 0.08 ? M.dark : hypot(((x + 9.6) % 0.6) - 0.3, z - 0.38) < 0.17 ? (hypot(((x + 9.6) % 0.6) - 0.3, z - 0.38) < 0.06 ? N.cap2 : M.ink) : N.toneB);
    for (const s of [-0.62, 0.3]) { const u = x - s; add(box(u, y, h - 0.035, 0.25, 0.21, 0.035, 0.012), N.steel); add(post(u + 0.03, y, h - 0.08, 0.17, 0.01, 0.003), hypot(u + 0.03, y) < 0.055 ? N.cap1 : M.ink); add(limb(u, y, h, [0.2, 0.14, 0.1], [0.08, -0.08, 0.095], 0.011), M.white); add(ball(u - 0.2, y - 0.14, h - 0.09, 0.03), M.dark); }
    add(box(x + 0.16, y, h - 0.04, 0.15, 0.2, 0.04, 0.01), M.dark); along(x + 0.16, 0.12, 0.06, (at, i) => add(box(x + 0.16 - at, y - (i % 2 ? 0.05 : -0.06), h - 0.09, 0.012, 0.03, 0.012), i % 2 ? N.neonC : N.neonB));
    add(box(x - 0.88, y + 0.02, h - 0.08, 0.13, 0.1, 0.08, 0.012), M.dark); mug(x + 1.05, y - 0.1, h, M.accent);
  }),
  speaker: (p) => around(p, 0.03, 1.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, f = y + 0.23;
    add(box(x, y, z - 0.62, 0.27, 0.22, 0.62, 0.015), M.dark);
    for (const [c, r] of [[0.38, 0.2], [0.85, 0.13], [1.1, 0.06]]) { const q = hypot(x, z - c); add(max(abs(q - r) - 0.018, abs(f) - 0.025), N.steel); add(max(q - r * 0.92, abs(f) - 0.008), q < r * 0.32 ? N.gold : M.ink); }
  }),
  // Stools go in front. The pots are on the range behind.
  bar: (p) => around(p, 0.1, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.72;
    add(box(x, y, h + 0.025, p.w + 0.04, p.d + 0.06, 0.03, 0.01), M.wood);
    add(box(x, y, z - 0.34, p.w, p.d - 0.04, 0.34, 0.01), z < 0.08 ? M.dark : abs(((x + 9) * 6) % 1 - 0.5) > 0.38 ? M.dark : N.bark);
    along(x, p.w - 0.2, 0.52, (at, i) => {
      const u = x - at, v = y + 0.1, r = hypot(u, v);
      add(max(len(u, v, h - 0.1) - 0.105, h - 0.1) * 0.9, N.toneA); add(post(u, v, h - 0.092, 0.092, 0.012, 0.004), r < 0.03 ? N.cap1 : sin(u * 90 + sin(v * 70) * 2) > 0.1 ? N.cap2 : N.toneB);
      add(ball(u - 0.045, v - 0.02, h - 0.1, 0.026), N.paper); add(limb(u, v, h, [0.02, -0.02, 0.1], [0.13, 0.05, 0.19], 0.007), M.wood); if (i % 2) mug(u - 0.21, v + 0.04, h, M.white); else { add(post(u - 0.2, v - 0.1, h - 0.07, 0.022, 0.07, 0.008), N.cap1); add(post(u - 0.26, v - 0.08, h - 0.055, 0.022, 0.055, 0.008), M.ink); }
    });
    // A cat that waves you in.
    { const u = x - p.w + 0.14, v = y - 0.02; add(egg(u, v, h - 0.1, 0.07, 0.06, 0.1) * 0.8, N.paper); add(ball(u, v, h - 0.22, 0.06), N.paper); for (const s of [-1, 1]) add(egg(u - s * 0.035, v, h - 0.28, 0.016, 0.014, 0.03) * 0.8, N.cap1); add(limb(u, v, h, [0.06, -0.02, 0.13], [0.09, -0.03, 0.27], 0.022), N.paper); add(box(u, v + 0.055, h - 0.1, 0.028, 0.012, 0.035, 0.004), N.gold); }
  }),
  // Pots that have been on since the morning.
  range: (p) => around(p, 0.03, 1.2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.68;
    add(box(x, y, z - 0.34, p.w, p.d, 0.34, 0.01), z > 0.12 && z < 0.5 && abs(((x + 9) * 1.6) % 1 - 0.5) < 0.42 ? N.steel : M.dark);
    along(x, p.w - 0.08, 0.54, (at, i) => {
      const u = x - at, r = [0.19, 0.15, 0.21][i % 3], t = [0.17, 0.11, 0.14][i % 3];
      add(post(u, y, h - t, r, t, 0.012), h > t * 2 - 0.03 ? N.toneC : N.steel); for (const s of [-1, 1]) add(box(u - s * (r + 0.02), y, h - t * 1.4, 0.025, 0.04, 0.012, 0.006), M.dark);
      if (i % 2) add(limb(u, y, h, [0.05, 0, t * 2], [0.14, 0.02, t * 2 + 0.16], 0.012), M.wood);
      add(egg(u, y + 0.13, h - 0.005, 0.12, 0.05, 0.02), N.neonC);
    });
  }),
  stool: (p) => around(p, 0.06, 0.5, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y);
    add(post(x, y, z - 0.385, 0.16, 0.03, 0.02), N.cloth); add(post(x, y, z - 0.18, 0.022, 0.18), N.steel); add(post(x, y, z - 0.015, 0.13, 0.015, 0.006), M.dark); add(hypot(r - 0.1, z - 0.15) - 0.01, N.steel);
  }),
  // A table for two, with supper on it.
  diner: (p) => around(p, 0.05, TOP + 0.35, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - TOP;
    add(box(x, y, h + 0.02, p.w, p.d, 0.022, 0.03), M.wood); add(post(x, y, z - 0.29, 0.035, 0.29), M.dark); add(post(x, y, z - 0.015, 0.2, 0.015), M.dark);
    for (const s of [-1, 1]) { const u = x - s * 0.24; add(max(len(u, y, h - 0.09) - 0.1, h - 0.09) * 0.9, N.toneA); add(post(u, y, h - 0.082, 0.088, 0.012, 0.004), sin(u * 90 + sin(y * 70) * 2) > 0 ? N.cap2 : N.toneB); }
    add(post(x, y - 0.16, h - 0.07, 0.025, 0.07, 0.008), N.cap1); add(post(x + 0.07, y - 0.17, h - 0.055, 0.025, 0.055, 0.008), M.ink); mug(x - 0.02, y + 0.17, h, M.white);
  }),
  // Plastic crates, bottles in the top one.
  crates: (p) => around(p, 0.03, 0.95, (wx, wy, z) => {
    const n = 2 + (abs(floor(p.x * 7)) % 2), k = max(0, min(n - 1, floor(z / 0.25))), [x, y] = spin(wx - p.x, wy - p.y, (chance(p.x, k) - 0.5) * 0.18), v = z - 0.125 - k * 0.25, side = abs(x) > 0.24 ? y : x;
    add(max(box(x, y, v, 0.26, 0.21, 0.118, 0.012), k === n - 1 ? -box(x, y, v - 0.06, 0.235, 0.185, 0.12) : -9), abs(v) < 0.055 && abs(((side + 5) * 8.4) % 1 - 0.5) < 0.3 ? M.dark : CAPS[(k * 2 + abs(floor(p.x * 5))) % 5]);
    if (k === n - 1) along(x, 0.22, 0.11, (at, i) => { for (const b of [-0.09, 0.09]) if (chance(i, b + p.x) > 0.2) { add(post(x - at, y - b, v - 0.02, 0.036, 0.11, 0.012), b > 0 ? N.shade : N.bark); add(post(x - at, y - b, v - 0.15, 0.014, 0.04), N.gold); } });
  }),
  // A vice, two irons, a lamp with a lens in it, and drawers that nobody else understands.
  workbench: (p) => around(p, 0.1, TOP + 0.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.68;
    add(box(x, y, h + 0.035, p.w, p.d, 0.035, 0.008), M.wood);
    for (const s of [-1, 0, 1]) for (const e of [-1, 1]) add(box(x - s * (p.w - 0.06), y - e * (p.d - 0.06), z - 0.3, 0.04, 0.04, 0.3, 0.006), M.wood);
    { const u = x + 1.25, k = floor(z / 0.15); add(box(u, y, z - 0.31, 0.48, p.d - 0.05, 0.3, 0.012), abs((z / 0.15) % 1 - 0.5) > 0.42 ? M.ink : abs(u) < 0.14 && abs((z / 0.15) % 1 - 0.7) < 0.12 && k < 4 ? N.steel : N.cap1); }
    add(box(x - 1.62, y + 0.1, h - 0.07, 0.07, 0.13, 0.07, 0.012), N.cap4); add(box(x - 1.62, y + 0.24, h - 0.1, 0.09, 0.025, 0.06, 0.008), N.steel); add(limb(x, y, h, [1.52, -0.32, 0.07], [1.72, -0.32, 0.07], 0.012), N.steel);
    // circuit boards, half finished
    for (const [at, t, m] of [[-0.5, 0.1, M.leaf], [0.55, -0.15, N.cap4]]) { const [u, v] = spin(x - at, y + 0.08, t); add(box(u, v, h - 0.012, 0.25, 0.1, 0.01, 0.003), abs(((u + 3) * 21) % 1 - 0.5) < 0.24 && abs(((v + 3) * 21) % 1 - 0.5) < 0.24 ? N.gold : m); }
    for (const at of [0.05, 1.12]) { add(box(x - at, y - 0.14, h - 0.06, 0.09, 0.07, 0.06, 0.01), M.dark); add(box(x - at, y - 0.065, h - 0.075, 0.05, 0.008, 0.022), N.neonD); add(limb(x, y, h, [at + 0.15, -0.02, 0.03], [at + 0.2, -0.12, 0.14], 0.014), N.cap2); }
    add(limb(x, y, h, [-0.1, 0.24, 0], [-0.22, 0.2, 0.4], 0.014), M.white); add(limb(x, y, h, [-0.22, 0.2, 0.4], [-0.45, 0, 0.5], 0.014), M.white); add(post(x + 0.47, y + 0.03, h - 0.49, 0.1, 0.022, 0.01), h < 0.48 ? N.warm : M.white);
    along(x + 1.3, 0.42, 0.17, (at, i) => { const k = max(0, min(1, floor(h / 0.12))); add(box(x + 1.3 - at, y - 0.17, h - 0.06 - k * 0.12, 0.076, 0.08, 0.054, 0.006), y - 0.17 < -0.07 && abs(h - 0.05 - k * 0.12) < 0.025 ? N.paper : CAPS[(i + k * 2) % 6]); });
  }),
  // Three printers. What they print grows in src/meetup/hall/hall-life.js.
  printers: (p) => around(p, 0.05, TOP + 0.85, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - TOP;
    add(box(x, y, h + 0.02, p.w, p.d, 0.02, 0.006), M.white); add(box(x, y, z - 0.2, p.w - 0.04, p.d - 0.04, 0.014, 0.004), M.white);
    for (const a of [-1, 0, 1]) for (const b of [-1, 1]) add(box(x - a * (p.w - 0.05), y - b * (p.d - 0.05), z - 0.3, 0.024, 0.024, 0.3, 0.004), M.metal);
    along(x, p.w - 0.06, 0.38, (at, i) => { const c = chance(i, 3); if (z < 0.6) add(box(x - at, y, z - 0.33, 0.15, 0.2, 0.11, 0.008), abs(x - at) < 0.05 ? M.tape : c > 0.5 ? M.card : CAPS[i % 6]); });
    along(x, p.w, 0.79, (at, i) => {
      const u = x - at, m = [N.cap2, M.dark, N.cap4][i];
      add(box(u, y, h - 0.035, 0.27, 0.22, 0.035, 0.008), m); for (const s of [-1, 1]) add(box(u - s * 0.25, y - 0.05, h - 0.27, 0.02, 0.025, 0.26, 0.004), m); add(box(u, y - 0.05, h - 0.52, 0.27, 0.025, 0.02, 0.004), m);
      add(box(u, y + 0.02, h - 0.085, 0.18, 0.17, 0.008, 0.003), N.steel); add(box(u, y - 0.05, h - 0.36, 0.25, 0.014, 0.014), N.steel);
      giant(u, y + 0.02, h - 0.09, [0.12, 0.1, 0.13][i], [N.cap1, N.cap3, N.cap5][i]);
      { const r = hypot(u - 0.02, h - 0.65); add(max(abs(r - 0.075) - 0.035, abs(y - 0.05) - 0.04), [N.cap1, N.cap3, N.cap5][i]); add(max(r - 0.12, abs(abs(y - 0.05) - 0.045) - 0.006), M.dark); }
      add(box(u + 0.17, y + 0.225, h - 0.036, 0.055, 0.008, 0.022), N.neonB);
    });
  }),
  // A lid you can see through, and a red line that writes under it.
  laser: (p) => around(p, 0.05, 1.05, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy);
    add(box(a, b, z - 0.42, 0.68, 0.4, 0.4, 0.02), z < 0.1 ? M.dark : abs(z - 0.5) < 0.02 ? N.cap1 : M.white);
    { const [v, n] = spin(b, z - 0.84, -0.12); add(box(a + 0.08, v, n, 0.56, 0.34, 0.03, 0.01), max(abs(a + 0.08) - 0.48, abs(v) - 0.27) < 0 ? (abs(((a + v + 5) * 7) % 1 - 0.5) < 0.08 ? N.cold : N.toneD) : N.cap1); }
    add(box(a - 0.56, b + 0.12, z - 0.86, 0.09, 0.14, 0.03, 0.008), M.dark); add(box(a - 0.56, b + 0.12, z - 0.89, 0.06, 0.07, 0.006), N.neonD); add(ball(a - 0.56, b + 0.33, z - 0.8, 0.035), N.cap1);
  }),
  drill: (p) => around({ x: p.x, y: p.y, r: 0.34 }, 0, 1.55, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.04, 0.26, 0.3, 0.04, 0.012), M.dark); add(post(x, y - 0.14, z - 0.7, 0.045, 0.7), N.steel); add(box(x, y + 0.06, z - 0.66, 0.19, 0.18, 0.02, 0.008), M.dark);
    add(box(x, y + 0.02, z - 1.28, 0.13, 0.27, 0.13, 0.04), N.shade); add(post(x, y + 0.14, z - 1.05, 0.045, 0.1), N.steel); add(post(x, y + 0.14, z - 0.86, 0.012, 0.12), N.steel);
    for (const a of [0.4, 2.5, 4.6]) { add(limb(x, y, z, [0.13, -0.05, 1.2], [0.22, -0.05 + cos(a) * 0.17, 1.2 + sin(a) * 0.17], 0.012), N.steel); add(ball(x - 0.22, y + 0.05 - cos(a) * 0.17, z - 1.2 - sin(a) * 0.17, 0.026), M.ink); }
  }),
  // A robot arm that has been taught to hold one thing.
  arm: (p) => around({ x: p.x, y: p.y, r: 0.5 }, 0, 1.2, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, j = [[0, 0, 0.32], [-0.2, 0, 0.72], [0.14, -0.04, 0.96], [0.3, -0.05, 0.74]];
    add(post(x, y, z - 0.05, 0.34, 0.05, 0.015), floor((Math.atan2(y, x) / PI) * 8 + 16) % 2 && z < 0.09 ? N.cap2 : M.dark); add(post(x, y, z - 0.2, 0.13, 0.14, 0.03), N.cap2);
    for (let i = 0; i < 3; i++) { add(limb(x, y, z, j[i], j[i + 1], 0.062 - i * 0.012), N.cap2); add(max(hypot(x - j[i][0], z - j[i][2]) - 0.08 + i * 0.012, abs(y - j[i][1]) - 0.075), M.dark); }
    for (const s of [-1, 1]) add(box(x - 0.3 - s * 0.075, y + 0.05, z - 0.66, 0.012, 0.03, 0.07, 0.004), N.steel);
    giant(x - 0.3, y + 0.05, z - 0.52, 0.085, M.accent);
  }),
  // Three lanes. The pins and the balls are in src/meetup/hall/hall-life.js, because they don't stay where they are.
  lanes: (p) => around(p, 0.03, 1.25, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.03, p.w, p.d, 0.03, 0.006), M.dark);
    for (const c of [-1.4, 0, 1.4]) {
      const u = x - c, v = y + p.d, mark = abs(v - 1.05 + abs(((u + 0.5) * 5) % 1 - 0.5) * 0.5 + abs(u) * 0.5) < 0.035 && abs(((u + 0.5) * 5) % 1 - 0.5) < 0.25;
      add(box(u, y, z - 0.05, 0.5, p.d, 0.03, 0.006), abs(v - 0.1) < 0.02 ? M.ink : mark ? N.bark : abs(((u + 0.5) * 10) % 1 - 0.5) > 0.45 ? N.toneD : M.wood);
      for (const s of [-0.6, 0.6]) add(max(hypot(u - s, z - 0.1) - 0.085, -(hypot(u - s, z - 0.12) - 0.062), z - 0.1), M.metal);
    }
    for (const s of [-0.7, 0.7]) add(box(x - s, y - 0.05, z - 0.1, 0.025, p.d - 0.1, 0.05, 0.008), N.steel);
    // The end of the lanes is a picture of a very good throw.
    add(box(x, y - p.d + 0.05, z - 0.9, p.w, 0.04, 0.3, 0.008), max(abs(x) - p.w + 0.05, abs(z - 0.9) - 0.26) > 0 ? N.neonB : hypot(((x + 9.45) % 1.4) - 0.7, z - 0.9) < 0.2 ? (hypot(((x + 9.45) % 1.4) - 0.62, z - 0.97) < 0.05 ? N.paper : M.ink) : floor((Math.atan2(z - 0.9, ((x + 9.45) % 1.4) - 0.7) / PI) * 6 + 12) % 2 ? N.toneA : N.cap2);
    for (const s of [-p.w + 0.03, -0.7, 0.7, p.w - 0.03]) add(box(x - s, y - p.d + 0.2, z - 0.55, 0.03, 0.2, 0.55, 0.006), M.ink);
    add(box(x, y - p.d + 0.02, z - 0.32, p.w, 0.012, 0.3), M.ink);
  }),
  balls: (p) => around(p, 0.06, 0.8, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    for (const h of [0.24, 0.52]) { for (const s of [-0.06, 0.06]) add(box(x - s - (0.52 - h) * 0.12, y, z - h, 0.012, p.d, 0.012, 0.004), N.steel); along(y, p.d - 0.02, 0.2, (at, i) => add(ball(x - (0.52 - h) * 0.12, y - at, z - h - 0.09, 0.088), [N.cap4, N.cap1, N.toneA, N.cap5, M.ink, N.cap3][(i + (h > 0.3 ? 3 : 0)) % 6])); }
    for (const s of [-1, 1]) add(box(x - 0.02, y - s * p.d, z - 0.29, 0.14, 0.02, 0.29, 0.01), M.dark);
  }),
  jukebox: (p) => around(p, 0.05, 1.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, arch = (r) => (z > 1.02 ? hypot(x, z - 1.02) - r : abs(x) - r), a = arch(0.33), f = y + 0.24;
    add(max(a, abs(y) - 0.23, -z) * 0.95, z < 0.1 ? M.dark : N.bark);
    add(max(abs(arch(0.28)) - 0.028, abs(f) - 0.03, 0.12 - z), floor(z * 6) % 3 ? N.neonA : N.neonC); add(max(abs(arch(0.2)) - 0.014, abs(f) - 0.02, 0.55 - z), N.neonB);
    add(box(x, f, z - 0.98, 0.16, 0.012, 0.16), hypot(x, z - 0.98) < 0.13 ? (hypot(x, z - 0.98) < 0.045 ? N.cap2 : M.ink) : N.warm); add(box(x, f, z - 0.68, 0.17, 0.03, 0.05, 0.01), abs(((x + 1) * 17) % 1 - 0.5) < 0.3 ? N.paper : N.gold); add(box(x, f, z - 0.35, 0.16, 0.012, 0.2), abs(((x + z + 3) * 11) % 1 - 0.5) < 0.25 ? N.gold : M.ink);
  }),
  // The building's water, up on legs.
  tower: (p) => around({ x: p.x, y: p.y, r: 0.92 }, 0, 2.6, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x);
    for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5]) { add(limb(x, y, z, [u * 1.15, v * 1.15, 0], [u, v, 0.95], 0.04), M.dark); }
    for (const v of [-0.53, 0.53]) { add(limb(x, y, z, [-0.55, v, 0.2], [0.5, v, 0.85], 0.015), M.dark); add(limb(x, y, z, [0.55, v, 0.2], [-0.5, v, 0.85], 0.015), M.dark); }
    add(post(x, y, z - 0.97, 0.76, 0.04, 0.01), M.dark);
    add(post(x, y, z - 1.5, 0.68, 0.5, 0.01) * 0.95, [1.12, 1.45, 1.8].some((h) => abs(z - h) < 0.02) ? M.dark : abs(((a + 7) * 6) % 1 - 0.5) > 0.42 ? N.bark : N.toneA);
    add(max(r - 0.78 + (z - 2) * 1.7, 2 - z) * 0.5, N.toneB); add(limb(x, y, z, [0.2, -0.3, 0], [0.2, -0.3, 1], 0.04), N.steel);
  }),
  aircon: (p) => around(p, 0.05, 0.85, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, q = hypot(x, y - 0.02);
    add(box(x, y, z - 0.36, p.w, p.d, 0.3, 0.02), y < -p.d + 0.02 && abs(z - 0.36) < 0.22 && abs(((z + 1) * 15) % 1 - 0.5) > 0.22 ? M.dark : N.steel);
    add(max(q - 0.3, abs(z - 0.67) - 0.02), q < 0.05 ? M.dark : abs(((Math.atan2(y - 0.02, x) + 7) * 0.8) % 1 - 0.5) < 0.2 || abs(q - 0.27) < 0.02 ? N.steel : M.ink);
    for (const s of [-1, 1]) add(box(x - s * (p.w - 0.08), y, z - 0.03, 0.05, p.d, 0.03), M.dark); add(limb(x, y, z, [p.w - 0.1, p.d - 0.1, 0.1], [p.w - 0.1, p.d + 0.02, 0.05], 0.03), M.dark);
  }),
  // The flames are in src/meetup/hall/hall-life.js.
  firepit: (p) => around({ x: p.x, y: p.y, r: 0.45 }, 0, 0.5, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x);
    add(max(abs(r - 0.36) - 0.07, abs(z - 0.14) - 0.14) * 0.95, abs(((a + 7) * 2.4 + floor(z / 0.1) * 0.5) % 1 - 0.5) > 0.42 || (z / 0.1) % 1 < 0.14 ? M.dark : N.stone); add(max(r - 0.32, abs(z - 0.1) - 0.02), chance(floor(x * 20), floor(y * 20)) > 0.4 ? N.warm : N.cap1);
    for (const t of [0.3, 1.4, 2.5]) add(limb(x, y, z, [cos(t) * 0.24, sin(t) * 0.24, 0.15], [-cos(t) * 0.2, -sin(t) * 0.2, 0.22], 0.045), N.bark);
  }),
  planter: (p) => around(p, 0.14, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.16, p.w, p.d, 0.16, 0.012), abs(((x + 9) * 5) % 1 - 0.5) > 0.44 || abs(z - 0.16) > 0.14 ? N.bark : M.wood);
    along(x, p.w - 0.05, 0.13, (at, i) => { const c = chance(i, p.x), h = 0.5 + c * 0.3; for (const s of [-0.08, 0.07]) add(limb(x, y, z, [at, s, 0.28], [at + (c - 0.5) * 0.24, s * 2, h], 0.02, 0.008), c > 0.5 ? N.leafB : M.leaf); if (c > 0.55) add(egg(x - at - (c - 0.5) * 0.24, y - 0.14, z - h, 0.045, 0.045, 0.05) * 0.8, CAPS[floor(c * 37) % 5]); add(egg(x - at, y, z - 0.34, 0.09, 0.14, 0.09) * 0.8, M.leaf); });
  }),
  // One coin for two minutes of looking.
  scope: (p) => around({ x: p.x, y: p.y, r: 0.34 }, 0, 1.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(post(x, y, z - 0.03, 0.2, 0.03, 0.012), M.dark); add(post(x, y, z - 0.45, 0.045, 0.42), N.toneB); add(ball(x, y, z - 0.9, 0.08), M.dark);
    add(limb(x, y, z, [-0.18, 0, 1.02], [0.2, 0, 1.08], 0.105, 0.13), N.toneB); add(max(hypot(y, z - 1.085) - 0.1, abs(x - 0.31) - 0.03), N.steel); add(box(x + 0.02, y, z - 1.18, 0.05, 0.03, 0.05, 0.01), N.gold);
  }),
  // Something to hang the lights from, or a lantern of its own.
  mast: (p) => around({ x: p.x, y: p.y, r: 0.16 }, p.lantern ? 0.3 : 0, 2.2, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y;
    if (p.lantern) { add(limb(x, y, z, [-0.3, 0, 1.98], [0.3, 0, 1.98], 0.016), N.bark); for (const s of [-1, 1]) { const u = x - s * 0.28, v = z - 1.72; add(egg(u, y, v, 0.115, 0.115, 0.14) * 0.8, abs(((v + 5) * 26) % 1 - 0.5) > 0.36 ? N.toneA : s > 0 ? N.neonC : N.neonA); for (const e of [-1, 1]) add(post(u, y, v - e * 0.135, 0.05, 0.016), N.gold); add(post(u, y, v - 0.2, 0.008, 0.07), M.wire); } }
    add(post(x, y, z - 0.1, 0.13, 0.1, 0.02), N.stone); add(post(x, y, z - 1.08, 0.026, 1.08), N.bark); add(ball(x, y, z - 2.17, 0.045), N.gold); }),
  // Bulbs, lanterns or little flags on a line from one place to another, over everybody's heads.
  strings: (p) => {
    const [tx, ty] = p.to, dx = tx - p.x, dy = ty - p.y, far = hypot(dx, dy), sag = p.sag ?? 0.35, top = 2.14, n = round(far / (p.holds === 'lanterns' ? 1.05 : p.holds === 'flags' ? 0.26 : 0.36)), low = (t) => top - sag * 4 * t * (1 - t);
    return group(min(p.x, tx) - 0.15, min(p.y, ty) - 0.15, top - sag - 0.4, max(p.x, tx) + 0.15, max(p.y, ty) + 0.15, top + 0.05, (x, y, z) => {
      const s = ((x - p.x) * dx + (y - p.y) * dy) / (far * far), t = max(0, min(1, s)), off = ((x - p.x) * dy - (y - p.y) * dx) / far;
      add(hypot(off, z - low(t), (s - t) * far) * 0.8 - 0.009, M.wire);
      const i = max(0, min(n - 1, floor(t * n))), at = (i + 0.5) / n, u = (t - at) * far, v = z - low(at);
      if (p.holds === 'lanterns') { add(egg(u, off, v + 0.16, 0.115, 0.115, 0.13) * 0.8, abs(((v + 5) * 26) % 1 - 0.5) > 0.36 ? N.toneA : [N.neonA, N.neonC, N.neonA, N.warm][i % 4]); add(post(u, off, v + 0.035, 0.05, 0.018), N.gold); add(post(u, off, v + 0.29, 0.05, 0.015), N.gold); add(post(u, off, v + 0.35, 0.012, 0.05), N.cap2); }
      else if (p.holds === 'flags') add(max(box(u, off, v + 0.09, 0.11, 0.006, 0.09), abs(u) - 0.11 - v * 0.6) * 0.8, CAPS[i % 5]);
      else { add(egg(u, off, v + 0.05, 0.035, 0.035, 0.045) * 0.8, M.fairy); add(post(u, off, v + 0.012, 0.018, 0.018), M.dark); }
    });
  },
  // As tall as it is told to be.
  palm: (p, i) => group(p.x - 1.05, p.y - 1.05, 0, p.x + 1.05, p.y + 1.05, p.tall + 0.5, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, t = p.tall, bend = [0.1, -0.06];
    add(post(x, y, z - 0.17, 0.27 + z * 0.12, 0.17, 0.02) * 0.9, abs(z - 0.29) < 0.035 ? N.stone : M.pot);
    add(limb(x, y, z, [0, 0, 0.2], [...bend, t], 0.075 + 0.014 * sin(z * 34), 0.05), N.bark);
    for (let k = 0; k < 9; k++) {
      const a = k * 0.7 + i, c = cos(a), s = sin(a), up = k % 2 ? 0.3 : 0.12, u = (x - bend[0]) * c + (y - bend[1]) * s, v = -(x - bend[0]) * s + (y - bend[1]) * c;
      if (u < -0.1 || u > 1) continue;
      const line = t + up * sin(min(1, u / 0.9) * 2.4) - u * u * 0.42, wide = 0.13 * sin(min(1, max(0, (u + 0.12) / 1.02)) * PI);
      add(max(abs(z - line + abs(v) * 0.55) - 0.016, abs(v) - wide, u - 0.92) * 0.6, abs(v) < 0.014 ? N.leafB : abs(((u * 1.0 - abs(v) * 0.9 + 4) * 13) % 1 - 0.5) < 0.17 ? N.shade : k % 3 ? M.leaf : N.leafB);
    }
    for (const a of [1, 3.2, 5]) add(ball(x - bend[0] - cos(a) * 0.09, y - bend[1] - sin(a) * 0.09, z - t + 0.06, 0.05), N.bark);
  }),
  // Ferns and whatever is out this month, behind a kerb.
  bed: (p) => around(p, 0.16, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.09, p.w, p.d, 0.09, 0.02), max(abs(x) - p.w + 0.05, abs(y) - p.d + 0.05) > 0 ? N.stone : N.bark);
    along(x, p.w - 0.02, 0.2, (at, i) => {
      const c = chance(i * 3 + p.x, p.y), u = x - at, h = 0.32 + c * 0.36, v = y - (chance(i, 8) - 0.5) * p.d * 0.7;
      add((len(u, v, (z - h * 0.62) * 0.62) - 0.15 + 0.03 * sin(u * 40) * sin(z * 34 + i)) * 0.7, chance(floor(wx * 17), floor(z * 17) + floor(wy * 13) * 7) > 0.62 ? N.leafB : c > 0.5 ? N.shade : M.leaf);
      for (const [a, b] of [[-0.09, -0.08], [0.08, -0.12], [0, 0.04]]) if (chance(i + a * 50, p.x) > 0.35) { add(limb(u, v, z, [a * 0.4, b * 0.4, 0.2], [a, b, h + 0.12], 0.009), M.leaf); add(egg(u - a, v - b, z - h - 0.15, 0.05, 0.05, 0.04) * 0.8, CAPS[(i * 2 + floor(p.x + 20)) % 5]); }
    });
  }),
  // Still water with a kerb to sit on. `holds` is lilies or rays, and both have company in src/meetup/hall/hall-life.js.
  pond: (p) => around(p, 0.06, 0.6, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, tall = p.holds === 'rays' ? 0.42 : 0.26, c = 0.35, edge = (by) => hypot(max(0, abs(x) - p.w + c), max(0, abs(y) - p.d + c)) - c + by, wave = sin(x * 9 + sin(y * 7) * 1.6) + sin(y * 11 - x * 3);
    add(max(edge(0), -edge(0.13), abs(z - tall / 2) - tall / 2) * 0.95, z > tall - 0.05 ? N.stone : p.holds === 'rays' ? N.toneB : abs(((Math.atan2(y, x) + 7) * 5 + floor(z / 0.09) * 0.5) % 1 - 0.5) > 0.44 || (z / 0.09) % 1 < 0.12 ? N.wallB : N.stone);
    add(max(edge(0.1), abs(z - tall + 0.1) - 0.02) * 0.95, wave > 1.25 ? N.backA : wave > -0.2 ? N.backB : N.backC);
    if (p.holds === 'lilies') for (const [a, b, r, f] of [[-0.75, 0.2, 0.17, 1], [-0.4, -0.28, 0.13, 0], [0.55, 0.25, 0.18, 0], [0.8, -0.2, 0.15, 1], [0.12, 0.32, 0.11, 0], [-0.98, -0.12, 0.1, 0]]) { const u = x - a, v = y - b, t = Math.atan2(v, u); add(max(hypot(u, v) - r, abs(z - tall + 0.072) - 0.008, abs(t - a * 2) < 0.25 && hypot(u, v) > 0.02 ? 0.02 : -9), hypot(u, v) > r - 0.025 ? N.leafB : M.leaf); if (f) for (let i = 0; i < 6; i++) add(egg(u - cos(i * 1.05) * 0.05, v - sin(i * 1.05) * 0.05, z - tall + 0.02, 0.035, 0.035, 0.055) * 0.8, i % 2 ? N.cap1 : N.paper); }
    else for (const [a, b, m] of [[-1.2, 0.35, N.cap2], [1.15, -0.32, N.cap1], [0.5, 0.42, N.cap5]]) { const u = x - a, v = y - b, t = Math.atan2(v, u); add(max(hypot(u, v) - 0.055 - 0.04 * cos(t * 5), abs(z - tall + 0.075) - 0.012) * 0.7, m); }
  }),
  icecart: (p) => around(p, 0.4, 1.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y - 0.05), a = Math.atan2(y - 0.05, x), big = 0.86;
    add(box(x, y, z - 0.44, p.w, p.d, 0.24, 0.03), z > 0.6 ? M.white : floor((x + 9) * 7) % 2 ? N.cap1 : N.paper); add(box(x, y, z - 0.7, p.w + 0.03, p.d + 0.03, 0.02, 0.008), M.white);
    for (const s of [-0.34, 0.34]) { const q = hypot(x - s, z - 0.17); add(max(abs(q - 0.14) - 0.022, abs(y + p.d - 0.02) - 0.02), M.dark); add(max(q - 0.045, abs(y + p.d - 0.02) - 0.025), N.gold); }
    for (const [at, m] of [[-0.3, N.cap1], [-0.1, N.cap6], [0.1, N.cap3]]) add(post(x - at, y - 0.1, z - 0.74, 0.08, 0.02, 0.01), m);
    { const u = x - 0.36, v = y + 0.12; add(max(hypot(u, v) - max(0.004, (z - 0.72) * 0.32), abs(z - 0.84) - 0.12) * 0.8, M.wood); add(ball(u, v, z - 1.0, 0.075), N.cap1); add(ball(u, v, z - 1.1, 0.06), N.cap6); }
    add(post(x, y - 0.05, z - 1.2, 0.018, 0.5), M.white);
    add(max(abs(r * 0.42 + z - 1.9) - 0.012, r - big + 0.04 * abs(sin(a * 5))) * 0.8, floor((a / PI) * 5 + 10) % 2 ? N.cap1 : N.paper); add(ball(x, y - 0.05, z - 1.91, 0.035), N.gold);
  }),
  // To change in. Every one is another colour.
  hut: (p) => around(p, 0.08, 2.0, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, m = [N.cap4, N.cap2, N.cap1][p.n % 3], roof = z - 1.72 + abs(x) * 0.75;
    add(max(box(x, y, z - 0.88, 0.42, 0.38, 0.82, 0.006), roof), z < 0.12 ? M.dark : max(abs(x) - 0.2, z - 1.12) < 0 && y < 0 ? (abs(abs(x) - 0.19) < 0.022 || abs(z - 1.1) < 0.022 ? M.white : hypot(x - 0.12, z - 0.62) < 0.03 ? N.gold : m) : floor((x + y + 9) * 9) % 2 ? m : N.paper);
    add(max(abs(roof - 0.03) - 0.025, abs(x) - 0.5, abs(y) - 0.44) * 0.75, y < -0.41 ? M.white : m); add(max(hypot(x, z - 1.36) - 0.08, abs(y + 0.39) - 0.01), M.ink);
  }),
  // Water from floor to ceiling. What floats in it is in src/meetup/hall/hall-life.js.
  jelly: (p) => around({ x: p.x, y: p.y, r: 0.42 }, 0, 2.1, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(post(x, y, z - 0.18, 0.4, 0.18, 0.03), z > 0.3 ? N.steel : M.dark); add(post(x, y, z - 1.95, 0.4, 0.1, 0.03), M.dark); add(post(x, y, z - 1.1, 0.34, 0.76), x < -0.22 && abs(((z + 2) * 1.0) % 1 - 0.5) < 0.42 ? N.backA : band([N.backD, N.backC, N.backB], (z - 0.35) / 1.5, wx, z));
  }),
  // Twelve metres of him, at the size that fits.
  skeleton: (p) => around(p, 0.12, 2.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, B = N.bone;
    add(box(x, y, z - 0.09, p.w, p.d, 0.09, 0.015), z > 0.15 ? N.toneB : abs(x) < 0.5 && y < 0 && abs(z - 0.09) < 0.05 ? N.gold : N.bark);
    const spine = [[-2.2, 0, 0.98], [-1.5, 0, 0.94], [-0.8, 0, 1.06], [-0.2, 0, 1.2], [0.35, 0, 1.28], [0.8, 0, 1.48], [1.08, 0, 1.74], [1.3, 0, 1.86]], thick = [0.016, 0.035, 0.055, 0.075, 0.07, 0.06, 0.055, 0.05];
    for (let i = 0; i < 7; i++) add(limb(x, y, z, spine[i], spine[i + 1], thick[i], thick[i + 1]) - 0.012 * sin(x * 52), B);
    // ribs, from the spine down and round to the front
    for (let i = 0; i < 6; i++) { const at = -0.12 + i * 0.13, h = 1.0 + i * 0.045, r = 0.24 - abs(i - 2) * 0.018, q = hypot(y, (z - h) * 0.85); add(max(hypot(q - r, x - at - (h - z) * 0.25) - 0.018, z - h - 0.2) * 0.8, B); }
    add(limb(x, y, z, [-0.45, 0, 1.05], [-0.2, 0, 0.84], 0.06), B);
    for (const s of [-1, 1]) {
      const back = s > 0 ? 0.16 : -0.12;
      add(limb(x, y, z, [-0.35, s * 0.16, 1.1], [-0.12 + back, s * 0.24, 0.76], 0.065, 0.05), B); add(limb(x, y, z, [-0.12 + back, s * 0.24, 0.76], [-0.38 + back, s * 0.24, 0.42], 0.045, 0.035), B); add(limb(x, y, z, [-0.38 + back, s * 0.24, 0.42], [-0.22 + back, s * 0.24, 0.22], 0.035), B);
      for (const t of [-0.35, 0, 0.35]) add(limb(x, y, z, [-0.22 + back, s * 0.24, 0.22], [0.0 + back, s * 0.24 + t * 0.3, 0.2], 0.024, 0.012), B);
      // and the arms he is known for
      add(limb(x, y, z, [0.55, s * 0.17, 1.14], [0.66, s * 0.2, 0.98], 0.026), B); add(limb(x, y, z, [0.66, s * 0.2, 0.98], [0.79, s * 0.18, 1.03], 0.02, 0.012), B);
    }
    // the skull, with its mouth open
    { const [u, v] = spin(x - 1.3, z - 1.86, 0.12), wide = 0.15 - max(0, u) * 0.12;
      add(max(box(u - 0.27, y, v - 0.02, 0.36, wide, 0.13 - max(0, u - 0.1) * 0.08, 0.04), -egg(u - 0.02, abs(y) - 0.15, v - 0.06, 0.07, 0.06, 0.06), -egg(u - 0.28, abs(y) - 0.14, v - 0.05, 0.1, 0.05, 0.05)), B); add(egg(u - 0.02, abs(y) - 0.07, v - 0.06, 0.05, 0.05, 0.05) * 0.8, M.ink); add(egg(u - 0.28, abs(y) - 0.06, v - 0.05, 0.08, 0.04, 0.04) * 0.8, M.ink);
      along(u - 0.32, 0.27, 0.068, (at) => { add(max(hypot(u - 0.32 - at, abs(y) - wide + 0.03) - 0.022 - (v + 0.13) * 0.25, abs(v + 0.13) - 0.055) * 0.8, N.paper); });
      const [j, k] = spin(x - 1.28, z - 1.72, -0.28); add(box(j - 0.28, y, k + 0.06, 0.32, 0.12 - max(0, j) * 0.1, 0.035, 0.02), B); along(j - 0.34, 0.22, 0.075, (at) => add(max(hypot(j - 0.34 - at, abs(y) - 0.075) - 0.018 + (k - 0.0) * 0.2, abs(k - 0.0) - 0.04) * 0.8, N.paper)); }
    for (const at of [-1.5, -0.28, 0.82]) add(post(x - at, y, z - 0.55, 0.014, at > 0 ? 0.75 : 0.42), M.dark);
    // a rope to keep you back
    for (const at of [-2.2, -1.1, 0, 1.1, 2.2]) { add(post(x - at, y + p.d + 0.02, z - 0.27, 0.018, 0.27), N.gold); add(ball(x - at, y + p.d + 0.02, z - 0.56, 0.032), N.gold); }
    { const t = (((x + 2.2) / 1.1) % 1 + 1) % 1; if (abs(x) < 2.2) add(hypot(y + p.d + 0.02, z - 0.5 + 0.13 * 4 * t * (1 - t)) * 0.8 - 0.017, N.cap1); }
  }),
  // Things in glass: a spiral, a nest, a crystal.
  vitrine: (p) => around(p, 0.04, 1.4, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, h = z - 0.62, ex = abs(abs(x) - p.w + 0.012) - 0.012, ey = abs(abs(y) - p.d + 0.012) - 0.012, ez = abs(h - 0.6) - 0.014;
    add(box(x, y, z - 0.3, p.w - 0.02, p.d - 0.02, 0.3, 0.01), z < 0.07 ? M.dark : N.bark); add(box(x, y, h, p.w, p.d, 0.022, 0.006), h > 0.01 ? N.cap6 : N.gold);
    add(min(max(ex, ey, abs(h - 0.3) - 0.3), max(ex, ez, abs(y) - p.d), max(ey, ez, abs(x) - p.w)), N.gold);
    if (p.n === 0) { const u = x, v = h - 0.27, r = hypot(u, v), a = Math.atan2(v, u); add(max(r - 0.22 + 0.02 * a, abs(y) - 0.07 + r * 0.12) * 0.7, abs((r * 13 + a / (2 * PI) + 4) % 1 - 0.5) < 0.13 ? M.dark : N.bone); add(box(u, y, h - 0.03, 0.08, 0.06, 0.03, 0.01), M.dark); }
    if (p.n === 1) { add((hypot(hypot(x, y) - 0.17, h - 0.06) - 0.06 - 0.012 * sin(Math.atan2(y, x) * 17)) * 0.8, N.bark); for (const [a, b] of [[-0.08, 0], [0.08, 0.03], [0, -0.08]]) add(egg(x - a, y - b, h - 0.13, 0.065, 0.065, 0.1) * 0.8, abs(sin(x * 41) * sin(h * 37 + y * 20)) > 0.75 ? N.shade : N.bone); }
    if (p.n === 2) for (const [a, b, t, s] of [[0, 0, 0.42, 0.085], [0.1, 0.1, 0.27, 0.06], [-0.09, 0.13, 0.32, 0.065], [0.05, -0.15, 0.22, 0.06], [-0.1, -0.12, 0.18, 0.05]]) add(max(abs(x - a - h * a) + abs(y - b - h * b) - s * 1.3, h - t + (abs(x - a) + abs(y - b)) * 1.2, -h) * 0.55, x - a < 0 ? N.cap5 : N.neonA);
  }),
  // The ball of it is in src/meetup/hall/hall-life.js, on a wire from a very high ceiling.
  pendulum: (p) => around({ x: p.x, y: p.y, r: 0.84 }, 0, 0.5, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x), t = (((a / (2 * PI)) * 24) % 1 + 1) % 1;
    add(max(r - 0.72, abs(z - 0.03) - 0.03), abs(r - 0.6) < 0.02 || (r < 0.6 && min(abs(x * 0.7 - y * 0.7), abs(x * 0.7 + y * 0.7), abs(x), abs(y)) < 0.012) ? N.gold : r < 0.6 ? N.toneB : N.stone);
    add(max(abs(r - 0.76) - 0.035, abs(z - 0.17) - 0.17) * 0.95, z > 0.31 ? N.gold : N.toneA); add(max(hypot((t - 0.5) * r * 0.26, r - 0.56) - 0.014, abs(z - 0.1) - 0.05), N.gold);
  }),
  // Somebody's supper, and somebody cooking it. The steam is in src/meetup/hall/hall-life.js.
  stall: (p) => around(p, 0.22, 2.0, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), h = z - 0.68, W = 0.84, m = [N.cap1, N.cap4][p.n % 2], v = b + 0.12;
    add(box(a, b, z - 0.33, W, 0.38, 0.33, 0.01), z < 0.06 ? M.dark : b < 0 && z > 0.5 - 0.05 * abs(sin(a * 11)) ? N.paper : m); add(box(a, b, h + 0.01, W + 0.02, 0.41, 0.022, 0.008), M.wood);
    for (const s of [-1, 1]) for (const e of [-0.36, 0.36]) add(box(a - s * (W - 0.02), b - e, z - 0.85, 0.022, 0.022, 0.85, 0.004), N.bark);
    { const [y2, n] = spin(v, z - 1.74, 0.3), hem = 0.05 * abs(sin(a * 11)); add(box(a, y2, n, W + 0.1, 0.56, 0.014, 0.004), floor((a + 9) * 4.8) % 2 ? m : N.paper); add(box(a, b + 0.66, z - 1.52, W + 0.1, 0.012, 0.09 - hem, 0.004) * 0.8, floor((a + 9) * 4.8) % 2 ? m : N.paper); }
    if (p.n % 2 === 0) along(a, W - 0.06, 0.4, (at, i) => { const u = a - at; add(max(post(u, b, h - 0.08, 0.16, 0.08, 0.01)), abs(((z + 2) * 14) % 1 - 0.5) > 0.36 ? N.bark : M.wood); if (i % 2 === 0) for (const [c, d] of [[-0.06, -0.05], [0.06, -0.04], [0, 0.07]]) add(egg(u - c, b - d, h - 0.17, 0.055, 0.055, 0.04), N.paper); else add(post(u, b, h - 0.17, 0.165, 0.02, 0.01), M.wood); });
    else along(a, W - 0.08, 0.13, (at, i) => { add(limb(a - at, b, h, [0, -0.26, 0.06], [0, 0.22, 0.07], 0.007), M.wood); for (const d of [-0.12, 0, 0.12]) add(ball(a - at, b - d, h - 0.075, 0.038), [N.cap1, N.cap2, M.leaf, N.bark][(i + round(d * 9) + 3) % 4]); add(box(a, b, h - 0.02, W - 0.1, 0.24, 0.02), abs(((a + 5) * 13) % 1 - 0.5) < 0.2 ? N.neonA : M.dark); });
    for (const s of [-1, 1]) { add(egg(a - s * 0.62, b + 0.5, z - 1.36, 0.09, 0.09, 0.11) * 0.8, abs(((z + 5) * 24) % 1 - 0.5) > 0.36 ? N.cap1 : N.neonC); }
  }),
  scooter: (p) => around(p, 0.1, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, m = N.toneC;
    for (const at of [-0.36, 0.36]) { const q = hypot(x - at, z - 0.13); add(max(abs(q - 0.095) - 0.036, abs(y) - 0.035) * 0.9, M.dark); add(max(q - 0.05, abs(y) - 0.03), N.steel); }
    add(egg(x + 0.27, y, z - 0.33, 0.28, 0.13, 0.16) * 0.8, m); add(box(x + 0.02, y, z - 0.18, 0.26, 0.1, 0.025, 0.02), m); add(box(x + 0.25, y, z - 0.5, 0.23, 0.09, 0.04, 0.03), N.bark);
    add(limb(x, y, z, [0.22, 0, 0.2], [0.32, 0, 0.62], 0.075, 0.05), m); add(egg(x - 0.36, y, z - 0.24, 0.15, 0.08, 0.05) * 0.8, m); add(limb(x, y, z, [0.29, -0.17, 0.72], [0.29, 0.17, 0.72], 0.018), M.dark); add(ball(x - 0.35, y, z - 0.68, 0.065), m); add(ball(x - 0.4, y, z - 0.68, 0.045), N.warm);
    add(box(x + 0.42, y, z - 0.62, 0.11, 0.11, 0.09, 0.02), N.bark);
  }),
  // She stopped at the buffers in 1962 and has been polished ever since.
  loco: (p) => around(p, 0.12, 2.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, f = y + p.d, r = hypot(x, z - 1.08), G = N.toneA;
    add(box(x, y - 0.1, z - 0.52, 0.62, p.d - 0.2, 0.05, 0.01), M.dark);                                            // what everything stands on
    add(max(r - 0.47, abs(y - 0.25 + 0.5) - p.d + 0.75) * 0.95, f < 0.62 ? M.ink : [0.95, 1.7, 2.5].some((at) => abs(f - at) < 0.035) ? N.gold : G);
    add(max(r - 0.42, abs(f - 0.24) - 0.03), M.ink); add(hypot(r - 0.4, f - 0.21) - 0.02, N.steel); add(max(r - 0.05, abs(f - 0.19) - 0.03), N.gold); add(limb(x, f, z, [-0.18, 0.18, 1.08], [0.18, 0.18, 1.08], 0.014), N.steel);
    add(post(x, f - 0.42, z - 1.68, 0.12, 0.2, 0.01), M.ink); add(post(x, f - 0.42, z - 1.9, 0.165, 0.035, 0.012), N.gold); add(egg(x, f - 1.3, z - 1.55, 0.17, 0.17, 0.16) * 0.8, N.gold); add(post(x, f - 2.1, z - 1.62, 0.07, 0.12, 0.02), N.gold);
    add(box(x, f - 0.08, z - 0.5, 0.64, 0.05, 0.12, 0.008), max(abs(x) - 0.17, abs(z - 0.5) - 0.06) < 0 ? N.paper : N.cap1); for (const s of [-0.42, 0.42]) { add(max(hypot(x - s, z - 0.5) - 0.05, abs(f + 0.02) - 0.08), M.dark); add(max(hypot(x - s, z - 0.5) - 0.11, abs(f + 0.09) - 0.02), N.steel); }
    add(post(x, f - 0.16, z - 1.62, 0.085, 0.09, 0.02), hypot(x, z - 1.62) < 0.06 && f < 0.12 ? N.warm : N.gold);
    // the cab
    add(max(box(x, y - p.d + 0.42, z - 1.15, 0.64, 0.4, 0.62, 0.01), -box(x, y - p.d + 0.42, z - 1.38, 0.8, 0.22, 0.2, 0.03)), abs(z - 0.75) < 0.02 ? N.gold : G); add(max(hypot(x, z - 1.2) - 0.88, 1.74 - z, abs(y - p.d + 0.42) - 0.48), M.ink); add(box(x, y - p.d + 0.42, z - 1.38, 0.3, 0.2, 0.18), N.warm);
    // wheels, and the rod between them
    for (const [at, q] of [[0.55, 0.17], [1.35, 0.31], [2.1, 0.31], [2.85, 0.31]]) { const c = hypot(f - at, z - q); add(max(abs(c - q + 0.03) - 0.032, abs(abs(x) - 0.6) - 0.045), M.dark); add(max(c - q + 0.05, abs(abs(x) - 0.6) - 0.03, abs(((Math.atan2(z - q, f - at) + 7) * 1.6) % 1 - 0.5) - 0.2), N.cap1); add(max(c - 0.05, abs(abs(x) - 0.62) - 0.05), N.gold); }
    add(box(abs(x) - 0.67, f - 2.1, z - 0.24, 0.014, 0.8, 0.03, 0.006), N.steel); add(max(hypot(abs(x) - 0.5, z - 0.3) - 0.14, abs(f - 0.62) - 0.26), G);
    for (const s of [-0.45, 0.45]) add(box(x - s, y, z - 0.012, 0.04, p.d + 0.1, 0.014), N.steel);
  }),
  // The papers, a day late.
  kiosk: (p) => around(p, 0.14, 1.9, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), col = floor((a + 0.66) / 0.165), row = floor((z - 0.1) / 0.2), mag = chance(col * 3, row);
    add(box(a, b, z - 0.34, 0.72, 0.36, 0.34, 0.01), b < -0.3 && z > 0.1 && z < 0.5 && abs(a) < 0.65 ? (abs(a + 0.66 - (col + 0.5) * 0.165) < 0.066 && abs(z - 0.1 - (row + 0.5) * 0.2) < 0.085 ? (mag > 0.8 ? N.paper : CAPS[floor(mag * 29) % 6]) : M.ink) : N.toneA);
    add(box(a, b, z - 0.7, 0.76, 0.4, 0.02, 0.006), M.wood); for (const s of [-1, 1]) for (const e of [-0.32, 0.32]) add(box(a - s * 0.69, b - e, z - 1.1, 0.025, 0.025, 0.42), N.bark);
    add(box(a, b, z - 1.58, 0.84, 0.48, 0.07, 0.02), z > 1.62 ? N.toneA : abs(((a + 9) * 6) % 1 - 0.5) < 0.25 ? N.gold : N.toneA);
    along(a, 0.6, 0.24, (at, i) => { const k = max(0, min(3 + i % 3, floor((z - 0.72) / 0.025))); add(box(a - at, b + 0.12, z - 0.733 - k * 0.025, 0.095, 0.13, 0.011, 0.002), k % 2 ? N.paper : i % 2 ? M.white : N.cap6); });
    along(a, 0.62, 0.17, (at, i) => add(box(a - at, b - 0.3, z - 1.06, 0.07, 0.012, 0.1, 0.002), CAPS[(i * 5) % 6]));
  }),
  luggage: (p) => around(p, 0.06, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    add(box(x, y, z - 0.14, p.w, p.d, 0.02, 0.006), M.wood); for (const a of [-1, 1]) for (const b of [-1, 1]) add(max(hypot(x - a * (p.w - 0.12), z - 0.07) - 0.07, abs(y - b * (p.d - 0.04)) - 0.025), M.dark);
    add(limb(x, y, z, [-p.w, 0.16, 0.14], [-p.w - 0.02, 0.16, 0.86], 0.016), N.gold); add(limb(x, y, z, [-p.w, -0.16, 0.14], [-p.w - 0.02, -0.16, 0.86], 0.016), N.gold); add(limb(x, y, z, [-p.w - 0.02, -0.16, 0.86], [-p.w - 0.02, 0.16, 0.86], 0.016), N.gold);
    for (const [cx, cy, cz, t, w, d, h, m] of [[-0.05, 0, 0.27, 0.04, 0.38, 0.26, 0.11, N.bark], [0, 0.02, 0.47, -0.12, 0.32, 0.23, 0.09, N.cap1], [-0.06, 0, 0.63, 0.2, 0.24, 0.18, 0.07, N.cap2]]) { const [u, v] = spin(x - cx, y - cy, t); add(box(u, v, z - cz, w, d, h, 0.02), abs(abs(u) - w * 0.55) < 0.026 ? N.gold : m); add(box(u, v + d + 0.015, z - cz, 0.06, 0.012, 0.02, 0.006), M.dark); }
  }),
  // The time is right twice a day.
  clockpost: (p) => around({ x: p.x, y: p.y, r: 0.36 }, 0, 2.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, u = x, v = z - 1.98, r = hypot(u, v), hand = (t, l) => { const a = u * sin(t) + v * cos(t); return a > -0.02 && a < l && abs(u * cos(t) - v * sin(t)) < 0.017; };
    add(post(x, y, z - 0.12, 0.17, 0.12, 0.03), M.dark); add(post(x, y, z - 0.9, 0.035 + 0.012 * (abs(z - 0.6) < 0.05), 0.85), N.shade); add(post(x, y, z - 1.7, 0.08, 0.02, 0.01), N.gold);
    add(max(r - 0.27, abs(y) - 0.09), N.shade); add(hypot(r - 0.25, abs(y) - 0.09) - 0.022, N.gold); add(max(r - 0.235, abs(abs(y) - 0.095) - 0.01), hand(0.55, 0.19) || hand(4.1, 0.13) || r < 0.022 ? M.ink : r > 0.19 && abs(((Math.atan2(v, u) + 7) * 1.91) % 1 - 0.5) > 0.4 ? M.ink : N.warm);
  }),
  // Asleep, with one ear on duty.
  cat: (p) => around({ x: p.x, y: p.y, r: 0.32 }, 0, 0.45, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), stripe = abs(((a + 5) * 9) % 1 - 0.5) < 0.16 ? M.cat2 : M.cat;
    add(post(a, b, z - 0.03, 0.27, 0.03, 0.02), N.cloth);
    add(egg(a, b, z - 0.13, 0.19, 0.13, 0.1) * 0.8, stripe);
    add(ball(a + 0.15, b + 0.07, z - 0.16, 0.078), M.cat);
    for (const s of [-1, 1]) add(egg(a + 0.15 - s * 0.045, b + 0.07, z - 0.23, 0.02, 0.018, 0.035) * 0.8, M.cat2);
    add(limb(a, b, z, [0.17, 0.0, 0.08], [0.02, -0.17, 0.07], 0.03), M.cat2);
  }),

  // --- the night train, the garage and the treehouse ---
  // Tea, sandwiches and one wheel that squeaks.
  trolley: (p) => around(p, 0.06, 1.25, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    for (const h of [0.2, 0.5, 0.78]) { add(box(x, y, z - h, 0.42, 0.22, 0.014, 0.006), h > 0.7 ? N.paper : N.steel); for (const s of [-1, 1]) add(box(x, y - s * 0.22, z - h - 0.05, 0.42, 0.007, 0.01), N.gold); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { add(post(x - a * 0.41, y - b * 0.21, z - 0.46, 0.015, 0.4), N.gold); add(ball(x - a * 0.41, y - b * 0.21, z - 0.045, 0.045), M.dark); }
    add(post(x + 0.24, y + 0.02, z - 0.96, 0.11, 0.17, 0.02), abs(z - 0.95) < 0.02 ? N.gold : N.steel); add(post(x + 0.24, y + 0.02, z - 1.15, 0.03, 0.025), M.dark); add(limb(x, y, z, [-0.24, -0.09, 0.86], [-0.24, -0.17, 0.84], 0.016), N.gold);
    for (let i = 0; i < 4; i++) mug(x + 0.05 - i * 0.12, y + 0.1 - (i % 2) * 0.05, z - 0.795, i % 2 ? M.accent : M.white);
    along(x - 0.16, 0.24, 0.12, (at, i) => add(max(box(x - 0.16 - at, y - 0.1, z - 0.84, 0.05, 0.05, 0.05), z - 0.8 + (x - 0.16 - at) - 0.05) * 0.7, abs(z - 0.83) < 0.012 ? N.cap3 : i % 2 ? N.cap2 : N.cap6));
    along(x, 0.36, 0.13, (at, i) => add(post(x - at, y - 0.02, z - 0.59, 0.036, 0.08, 0.014), [N.cap1, N.shade, N.cap2, N.cap4][i % 4]));
  }),
  // --- the cat café, the sorting office and the funfair ---
  // Rope, carpet and three landings. The top one is taken.
  cattree: (p) => around({ x: p.x, y: p.y, r: 0.55 }, 0, 2.0, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, rope = abs((z * 24) % 1 - 0.5) < 0.2 ? M.wood : N.toneD;
    add(box(x, y, z - 0.035, 0.47, 0.4, 0.035, 0.03), N.toneB); add(post(x + 0.22, y - 0.12, z - 0.78, 0.055, 0.74), rope); add(post(x - 0.22, y - 0.02, z - 0.5, 0.055, 0.46), rope); add(post(x + 0.02, y + 0.16, z - 0.28, 0.05, 0.25), rope);
    for (const [a, b, h, r] of [[-0.18, 0.1, 1.54, 0.25], [0.24, 0.02, 0.99, 0.23], [-0.05, -0.16, 0.55, 0.2]]) { add(post(x - a, y - b, z - h, r, 0.03, 0.02), N.toneB); add(hypot(hypot(x - a, y - b) - r + 0.01, z - h - 0.03) - 0.028, N.toneC); }
    kitty(x + 0.18, y - 0.08, z - 1.57, ...COATS.grey); kitty(x - 0.24, y - 0.03, z - 1.02, ...COATS.ginger, true, true);
    add(limb(x, y, z, [0.42, -0.02, 0.97], [0.44, -0.06, 0.68], 0.006), M.wire); add(ball(x - 0.44, y + 0.06, z - 0.64, 0.045), N.cap1);
  }),
  // Goes round all night. What is on it is in src/meetup/hall/hall-life.js.
  belt: (p) => around(p, 0.06, 1.25, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, D = p.d;
    add(box(x, y, z - 0.55, p.w - 0.06, D, 0.05, 0.03), z > 0.585 ? M.dark : M.ink); for (const s of [-1, 1]) add(box(x - s * (p.w - 0.03), y, z - 0.57, 0.03, D, 0.075, 0.01), abs(((y + 9) * 4) % 1 - 0.5) < 0.12 ? N.steel : N.toneA);
    for (const e of [-0.78, 0, 0.78]) for (const s of [-1, 1]) add(box(x - s * (p.w - 0.06), y - e * D, z - 0.25, 0.028, 0.028, 0.25), N.steel); for (const s of [-1, 1]) add(max(hypot(y - s * D, z - 0.55) - 0.07, abs(x) - p.w + 0.07), N.steel);
    // the bit that reads the labels
    for (const s of [-1, 1]) add(box(x - s * (p.w + 0.0), y - 0.05, z - 0.85, 0.035, 0.16, 0.36, 0.01), N.toneB); add(box(x, y - 0.05, z - 1.13, p.w + 0.035, 0.18, 0.09, 0.015), y < -0.11 && abs(z - 1.13) < 0.04 && abs(x) < 0.3 ? N.neonD : N.toneB);
  }),
  // A cage on wheels, filled by somebody who is good at it.
  cage: (p) => around(p, 0.05, 1.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, n = p.n ?? 0, W = p.w, D = p.d;
    add(box(x, y, z - 0.14, W, D, 0.018, 0.006), N.steel); for (const a of [-1, 1]) for (const b of [-1, 1]) { add(post(x - a * W, y - b * D, z - 0.76, 0.017, 0.62), N.steel); add(ball(x - a * (W - 0.06), y - b * (D - 0.05), z - 0.05, 0.05), M.dark); }
    for (const h of [0.45, 0.75, 1.05, 1.36]) { for (const b of [-1, 1]) if (b > 0 || h < 0.5 || h > 1.3) add(box(x, y - b * D, z - h, W, 0.009, 0.012), N.steel); for (const a of [-1, 1]) add(box(x - a * W, y, z - h, 0.009, D, 0.012), N.steel); }
    for (let i = -2; i < 3; i++) add(box(x - i * 0.13, y - D, z - 0.75, 0.007, 0.007, 0.6), N.steel);
    [[-0.14, 0.02, 0.3, 0.2, 0.22, 0.14, 0.05], [0.2, -0.02, 0.27, 0.14, 0.2, 0.11, -0.06], [0.05, 0.03, 0.56, 0.26, 0.2, 0.12, 0.03], [-0.16, 0, 0.8, 0.16, 0.18, 0.12, 0.1], [0.17, 0.02, 0.76, 0.13, 0.15, 0.08, -0.12], [0.1, 0, 0.96, 0.2, 0.16, 0.07, 0.2]].forEach(([cx, cy, cz, w, d, h, a], i) => { if (n && i > 3) return; const [u, v] = spin(x - (n ? -cx : cx), y - cy, a); add(box(u, v, z - cz, w, d, h, 0.008), abs(u) < 0.026 ? M.tape : [M.card, M.card, N.toneD, N.cap2, M.card, N.paper][(i + n) % 6]); });
  }),
  // It has been painted so often that the slot is getting smaller.
  pillarbox: (p) => around({ x: p.x, y: p.y, r: 0.32 }, 0, 1.6, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y);
    add(post(x, y, z - 0.08, 0.26, 0.08, 0.015), M.ink); add(post(x, y, z - 0.72, 0.225, 0.58, 0.01), y < -0.12 && max(abs(x) - 0.115, abs(z - 1.13) - 0.022) < 0 ? M.ink : y < -0.12 && max(abs(x) - 0.085, abs(z - 0.92) - 0.09) < 0 ? N.paper : y < -0.12 && abs(max(abs(x) - 0.14, abs(z - 0.72) - 0.45)) < 0.008 ? N.skirting : N.toneA);
    add(post(x, y, z - 1.32, 0.265, 0.035, 0.015), N.toneA); add(max(len(x, y, (z - 1.33) * 2.1) - 0.25, 1.33 - z) * 0.7, N.toneA); add(max(abs(r - 0.268) - 0.008, abs(z - 1.32) - 0.012), N.gold);
  }),
  sacks: (p) => around({ x: p.x, y: p.y, r: 0.5 }, 0, 0.85, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    [[-0.22, 0.08, 0.27, 0.34, N.toneD], [0.23, 0.1, 0.25, 0.3, M.card], [0.02, -0.16, 0.25, 0.27, N.toneD]].forEach(([a, b, r, h, m], i) => { const u = x - a, v = y - b; add(egg(u, v, z - h * 0.8, r * (1 - z * 0.12), r * 0.85, h) * 0.75 + 0.008 * sin(u * 30) * sin(z * 24), i === 2 && v < 0 && MAIL(u, z - 0.24) ? N.toneB : m); add(post(u, v, z - h * 1.72, 0.055, 0.035, 0.02), N.toneA); add(egg(u, v, z - h * 1.72 - 0.08, 0.1, 0.085, 0.055) * 0.8, m); });
  }),
  // Built in 1893, and still going round. The horses are in src/meetup/hall/hall-life.js, because they won't stand still.
  gallopers: (p) => around(p, 0.12, 2.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x), R = p.r, part = floor(((a + PI) / (2 * PI)) * 16) % 2, u = ((a + PI) / (2 * PI)) * 16 % 1;
    add(post(x, y, z - 0.12, R, 0.12, 0.02), z > 0.225 ? (r > R - 0.1 ? N.gold : floor(r * 7) % 2 ? M.wood : N.bark) : abs(z - 0.12) < 0.05 && abs(u - 0.5) < 0.28 ? N.toneC : N.toneA);
    add(post(x, y, z - 1.1, 0.3, 0.9, 0.01), abs(z - 1.1) > 0.8 || abs(z - 1.1) < 0.03 ? N.gold : abs((((a + PI) / (2 * PI)) * 8) % 1 - 0.5) > 0.42 ? N.gold : z > 1.1 ? N.backA : N.toneB);
    // the roof, and the boards round the edge of it with a lamp on every one
    const roof = 2.02 + (R + 0.04 - r) * 0.42; add(max(abs(z - roof) - 0.03, r - R - 0.04) * 0.8, part ? N.toneA : N.wallB);
    add(max(abs(r - R - 0.02) - 0.03, abs(z - 1.95) - 0.11 + 0.05 * (z < 1.95 ? abs(u - 0.5) * 2 : 0)) * 0.8, abs(z - 1.95) > 0.085 ? N.gold : hypot((u - 0.5) * 0.5, z - 1.96) < 0.04 ? M.bulb : part ? N.toneB : N.toneA);
    add(post(x, y, z - 2.62, 0.04, 0.07, 0.01), N.gold); add(ball(x, y, z - 2.7, 0.05), N.gold);
  }),
  // Sugar and air, mostly air.
  floss: (p) => around(p, 0.24, 2.0, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), W = p.d, D = p.w;
    add(box(a, b, z - 0.42, W - 0.04, D - 0.06, 0.24, 0.015), abs(((a + 9) * 6) % 1 - 0.5) < 0.25 ? N.neonA : N.paper); add(box(a, b, z - 0.68, W, D, 0.018, 0.006), M.wood);
    for (const s of [-1, 1]) { const q = hypot(a - s * 0.28, z - 0.17); add(max(abs(q - 0.15) - 0.018, abs(abs(b) - D + 0.03) - 0.018), N.toneA); add(max(q - 0.03, abs(b) - D), N.gold); add(max(abs(((Math.atan2(z - 0.17, a - s * 0.28) + 7) * 1.27) % 1 - 0.5) * q * 5 - 0.05, q - 0.15, abs(abs(b) - D + 0.03) - 0.01) * 0.6, N.toneA); }
    add(post(a + 0.24, b, z - 0.73, 0.15, 0.04, 0.01), N.steel); add(egg(a + 0.24, b, z - 0.79, 0.1, 0.1, 0.055) * 0.8, N.toneD);
    for (const [c, d, m] of [[-0.04, -0.12, N.neonA], [-0.2, 0.05, N.cap4], [-0.32, -0.12, N.neonA]]) { add(limb(a, b, z, [-c, d, 0.68], [-c, d, 0.95], 0.008), N.paper); add(egg(a + c, b - d, z - 1.06, 0.095, 0.095, 0.13) * 0.75 + 0.006 * sin(z * 50 + a * 40), m); }
    add(post(a, b + 0.16, z - 1.25, 0.018, 0.58), N.gold); { const q = hypot(a, b), part = floor(((Math.atan2(b, a) + PI) / (2 * PI)) * 10) % 2; add(max(abs(z - 1.86 + q * 0.4) - 0.018, q - W - 0.14) * 0.8, part ? N.neonA : N.paper); add(ball(a, b, z - 1.9, 0.035), N.gold); }
  }),
  balloons: (p, i) => around({ x: p.x, y: p.y, r: 0.42 }, 0, 2.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y; add(box(x, y, z - 0.07, 0.1, 0.1, 0.07, 0.02), N.toneC);
    for (let k = 0; k < 7; k++) { const a = k * 2.4 + i, q = 0.12 + (k % 3) * 0.07, h = 1.32 + ((k * 5) % 7) * 0.075, tx = cos(a) * q, ty = sin(a) * q; add(limb(x, y, z, [0, 0, 0.14], [tx, ty, h - 0.13], 0.005), M.wire); add(egg(x - tx, y - ty, z - h, 0.105, 0.105, 0.13) * 0.85, [N.cap1, N.cap2, N.cap4, N.neonA, N.cap3, N.cap5, N.toneC][k]); }
  }),
  // --- the workshop and the studio ---
  // Squeezes the bubbles out. The needle on it is in src/meetup/hall/hall-life.js.
  pressure: (p) => around({ x: p.x, y: p.y, r: 0.42 }, 0, 1.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x);
    for (const b of [0.6, 2.2, 3.9, 5.5]) add(limb(x, y, z, [cos(b) * 0.24, sin(b) * 0.24, 0.2], [cos(b) * 0.3, sin(b) * 0.3, 0], 0.022), M.dark);
    add(post(x, y, z - 0.45, 0.3, 0.27, 0.05), abs(z - 0.5) < 0.05 ? N.cap2 : N.toneD); add(post(x, y, z - 0.75, 0.335, 0.035, 0.012), N.steel);
    add(max(len(x, y, (z - 0.76) * 1.5) - 0.3, 0.76 - z) * 0.8, N.toneD);
    { const k = round((a / (2 * PI)) * 6) * ((2 * PI) / 6), u = x - cos(k) * 0.32, v = y - sin(k) * 0.32; add(box(u, v, z - 0.79, 0.03, 0.03, 0.06, 0.012), M.dark); }
    add(post(x, y, z - 1.0, 0.018, 0.07), N.steel); add(max(hypot(x, z - 1.13) - 0.1, abs(y + 0.02) - 0.03), y < -0.02 ? (hypot(x, z - 1.13) > 0.082 ? M.dark : x > 0.045 && z > 1.1 ? N.cap1 : N.paper) : M.dark);
    add(limb(x, y, z, [0.02, 0.02, 1.0], [0.24, 0.1, 1.02], 0.018), N.steel); add(limb(x, y, z, [0.24, 0.1, 1.02], [0.38, 0.2, 0.4], 0.02), N.cap1);
  }),
  // Two minutes in here and it is hard. The light in it comes and goes in src/meetup/hall/hall-life.js.
  uvbox: (p) => around(p, 0.04, 1.3, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), f = b + 0.27, in_ = max(abs(a) - 0.36, abs(z - 0.88) - 0.25);
    add(box(a, b, z - 0.3, 0.44, 0.27, 0.3, 0.012), z < 0.07 ? M.dark : abs(a) < 0.012 ? M.dark : abs(abs(a) - 0.1) < 0.02 && abs(z - 0.42) < 0.05 ? N.steel : N.toneB);
    add(max(box(a, b, z - 0.88, 0.46, 0.28, 0.3, 0.03), -max(in_, abs(f) - 0.4)), in_ < 0.02 && f > 0.02 ? N.neonC : N.paper);
    if (z > 0.6) { add(post(a, b, z - 0.655, 0.2, 0.012), M.dark); for (let i = 0; i < 3; i++) giant(a - 0.11 * cos(i * 2.1), b - 0.1 * sin(i * 2.1), z - 0.667, 0.065, [N.cap1, N.cap3, N.cap2][i]); }
    add(box(a - 0.36, f + 0.01, z - 1.22, 0.05, 0.012, 0.02), N.neonD);
  }),
  // The wheel that takes the edges off. It turns in src/meetup/hall/hall-life.js.
  buffer: (p) => around(p, 0.05, 1.2, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy);
    add(box(a, b, z - 0.62, 0.4, 0.28, 0.025, 0.008), M.wood); for (const s of [-1, 1]) for (const e of [-1, 1]) add(box(a - s * 0.36, b - e * 0.24, z - 0.3, 0.025, 0.025, 0.3), M.metal);
    add(box(a, b, z - 0.68, 0.16, 0.13, 0.03, 0.01), M.dark); add(max(hypot(b, z - 0.84) - 0.1, abs(a) - 0.15), abs(a) < 0.03 ? N.cap2 : N.toneB); add(max(hypot(b, z - 0.84) - 0.02, abs(a) - 0.33), N.steel);
    for (const s of [-1, 1]) { const r = hypot(b, z - 0.84); add(max(r - 0.16, abs(a - s * 0.28) - 0.05) * 0.9, r < 0.04 ? N.steel : s < 0 ? N.paper : N.toneA); }
    if (z < 0.6) add(box(a, b, z - 0.2, 0.3, 0.2, 0.012), M.metal); add(box(a + 0.1, b, z - 0.31, 0.14, 0.14, 0.1, 0.01), N.cap4);
  }),
  // Four drums, two cymbals and nobody allowed near them. The cymbals shiver in src/meetup/hall/hall-life.js.
  drumkit: (p) => around(p, 0.12, 1.35, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, shell = (u, v, w, r, d, m) => { const q = hypot(u, v); add(max(q - r, abs(w) - d) * 0.95, abs(w) > d - 0.022 ? (q > r - 0.025 ? N.steel : N.paper) : abs(abs(w) - d + 0.04) < 0.012 ? N.steel : m); };
    { const v = z - 0.33, q = hypot(x, v); add(max(q - 0.33, abs(y + 0.16) - 0.19) * 0.95, y < -0.33 ? (q > 0.295 ? N.cap2 : q < 0.13 && abs(x) < 0.1 + v * -0.2 && abs(v) < 0.09 ? N.cap1 : N.paper) : q > 0.31 && abs(abs(y + 0.16) - 0.16) < 0.02 ? N.steel : N.cap1); }
    for (const s of [-1, 1]) { const [b, c] = spin(y + 0.12, z - 0.8, -0.25); shell(x - s * 0.2, b, c, 0.15, 0.09, N.cap1); add(limb(x, y, z, [s * 0.1, -0.12, 0.62], [s * 0.18, -0.12, 0.74], 0.014), N.steel); }
    shell(x - 0.52, y - 0.12, z - 0.36, 0.2, 0.2, N.cap1); for (const e of [-1, 1]) add(limb(x, y, z, [0.52 + e * 0.17, 0.12, 0.3], [0.52 + e * 0.19, 0.12, 0], 0.012), N.steel);
    shell(x + 0.46, y - 0.14, z - 0.52, 0.17, 0.065, N.steel); add(post(x + 0.46, y - 0.14, z - 0.23, 0.014, 0.23), N.steel); for (const e of [0.5, 2.6, 4.7]) add(limb(x, y, z, [-0.46, 0.14, 0.12], [-0.46 + cos(e) * 0.17, 0.14 + sin(e) * 0.17, 0.01], 0.01), N.steel);
    add(post(x, y - 0.42, z - 0.4, 0.15, 0.03, 0.015), M.dark); add(post(x, y - 0.42, z - 0.2, 0.02, 0.2), N.steel);
    for (const [cx, cy, cz, r] of [[-0.68, -0.05, 1.0, 0.2], [0.64, -0.08, 1.08, 0.23]]) { const q = hypot(x - cx, y - cy); add(max(q - r, abs(z - cz + q * 0.12) - 0.008) * 0.8, q < 0.045 ? N.cap2 : N.gold); add(post(x - cx, y - cy, z - cz / 2, 0.012, cz / 2), N.steel); for (const e of [0.9, 3, 5.1]) add(limb(x, y, z, [cx, cy, 0.2], [cx + cos(e) * 0.16, cy + sin(e) * 0.16, 0.01], 0.01), N.steel); }
  }),
  mic: (p) => around({ x: p.x, y: p.y, r: 0.55 }, 0, 1.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y;
    for (const e of [0.4, 2.5, 4.6]) add(limb(x, y, z, [0, 0, 0.14], [cos(e) * 0.24, sin(e) * 0.24, 0.012], 0.014), M.dark); add(limb(x, y, z, [0, 0, 0.1], [0, 0, 1.36], 0.014), N.steel); add(ball(x, y, z - 1.37, 0.03), M.dark);
    add(limb(x, y, z, [0.2, 0.02, 1.3], [-0.36, -0.06, 1.5], 0.012), N.steel); add(ball(x - 0.22, y - 0.02, z - 1.29, 0.045), M.dark); condenser(x + 0.36, y + 0.06, z - 1.4);
  }),
  // One over each table, on a wire. The keyboards are what everybody came to hear.
  hangmic: (p, i, Y, tall) => group(p.x - 0.16, p.y - 0.16, 1.24, p.x + 0.16, p.y + 0.16, tall, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y; add(max(hypot(x, y) - 0.011, 1.5 - z), M.dark); condenser(x / 1.6, y / 1.6, (z - 1.42) / 1.6); }),
  // Two on top of each other, with a red light on.
  amps: (p) => around(p, 0.03, 1.4, (wx, wy, z) => {
    const [a, b] = turned(p, wx, wy), f = b + 0.24;
    for (const [low, high] of [[0.03, 0.62], [0.65, 1.1]]) { const mid = (low + high) / 2, half = (high - low) / 2; add(box(a, b, z - mid, 0.4, 0.24, half - 0.005, 0.02), f < 0.02 && max(abs(a) - 0.36, abs(z - mid) - half + 0.05) < 0 ? (floor(a * 26 + 60) + floor(z * 26)) % 2 ? N.toneD : N.toneC : M.dark); }
    add(box(a, b, z - 1.21, 0.38, 0.2, 0.1, 0.018), f < 0.06 ? (abs(z - 1.21) < 0.045 && abs(((a + 4) * 9) % 1 - 0.5) < 0.24 && abs(a) < 0.28 ? N.gold : N.toneC) : M.dark); add(box(a - 0.32, f - 0.045, z - 1.22, 0.02, 0.012, 0.02), N.neonA);
    add(limb(a, b, z, [-0.12, 0, 1.33], [0.12, 0, 1.33], 0.016), M.dark);
  }),
  guitar: (p) => around({ x: p.x, y: p.y, r: 0.36 }, 0, 1.35, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, [b, c] = spin(y, z - 0.45, 0.14);
    for (const s of [-1, 1]) add(limb(x, y, z, [s * 0.05, 0.1, 0.5], [s * 0.17, -0.12, 0.01], 0.012), M.dark); add(limb(x, y, z, [0, 0.1, 0.6], [0, 0.22, 0.01], 0.012), M.dark);
    const body = min(hypot(x, c + 0.07) - 0.17, hypot(x, (c - 0.12) * 1.05) - 0.125, max(abs(x) - 0.1, abs(c - 0.03) - 0.12)); add(max(body, abs(b) - 0.035) * 0.9, hypot(x, c - 0.06) < 0.048 ? M.ink : abs(x) < 0.05 && abs(c + 0.1) < 0.014 ? N.bark : body > -0.018 ? N.bark : N.toneA);
    add(box(x, b + 0.03, c - 0.42, 0.022, 0.016, 0.28), abs(((c + 2) * 17) % 1 - 0.5) < 0.1 ? N.steel : N.bark); add(box(x, b + 0.03, c - 0.74, 0.034, 0.016, 0.06, 0.006), abs(abs(x) - 0.03) < 0.012 ? N.gold : N.bark);
  }),
  // Two seats facing each other, with a table and a lamp between them.
  berth: (p) => around(p, 0.08, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, a = abs(x);
    add(box(a - 0.72, y, z - 0.2, 0.2, 0.28, 0.2, 0.02), z < 0.06 ? M.dark : N.bark); add(box(a - 0.7, y, z - 0.43, 0.21, 0.27, 0.06, 0.03), N.toneA);
    add(box(a - 0.91, y, z - 0.62, 0.06, 0.28, 0.36, 0.04), z > 0.86 ? N.paper : abs(((y + 3) * 9) % 1 - 0.5) < 0.1 ? N.toneB : N.toneA);
    add(box(x, y, z - 0.62, 0.3, 0.2, 0.018, 0.01), N.paper); add(post(x, y, z - 0.3, 0.025, 0.3), N.gold); add(box(x, y - 0.0, z - 0.58, 0.29, 0.21, 0.03), N.paper);
    add(post(x, y + 0.08, z - 0.7, 0.012, 0.08), N.gold); add(max(hypot(x, y + 0.08) - 0.1 + (z - 0.78) * 0.45, abs(z - 0.83) - 0.055) * 0.85, N.warm); mug(x - 0.17, y - 0.06, z - 0.64, M.white); mug(x + 0.18, y + 0.02, z - 0.64, M.accent);
  }),
  tyres: (p) => around({ x: p.x, y: p.y, r: 0.4 }, 0, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, k = max(0, min(2, floor(z / 0.21))), u = x - 0.03 * sin(k * 3), v = y - 0.03 * cos(k * 5), r = hypot(u, v);
    add(len(max(0, abs(r - 0.24) - 0.05), 0, max(0, abs(z - 0.105 - k * 0.21) - 0.03)) - 0.065, r > 0.33 && abs(((Math.atan2(v, u) + 7) * 6 + k * 0.5) % 1 - 0.5) < 0.16 ? M.metal : M.dark);
    const [a, b] = spin(y + 0.27, z - 0.3, -0.2), q = hypot(x - 0.05, b); add(len(max(0, abs(q - 0.2) - 0.05), 0, max(0, abs(a) - 0.03)) - 0.05, M.dark); add(max(q - 0.17, abs(a) - 0.03), q < 0.04 || abs(((Math.atan2(b, x - 0.05) + 7) * 0.8) % 1 - 0.5) < 0.22 ? N.steel : M.ink);
  }),
  // It was here first.
  trunk: (p, i, Y, tall) => group(p.x - 1.2, p.y - 1.1, 0, p.x + 1.5, p.y + 1.1, tall + 0.3, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, a = Math.atan2(y, x), r = 0.42 + 0.16 * Math.exp(-z * 5) + 0.02 * sin(a * 9 + z * 2) + 0.012 * sin(a * 23 - z * 5), heart = (() => { const u = (x - 0.12) / 0.13, v = (z - 1.12) / 0.13; return u * u * 1.1 + (v - 0.55 * sqrt(abs(u))) ** 2 < 0.8; })();
    add(max(hypot(x, y) - r, z - tall + 0.05) * 0.8, z > tall - 0.06 ? M.wood : y < -0.2 && heart ? N.cap6 : sin(a * 23 - z * 5 + sin(z * 9)) > 0.45 ? N.toneB : N.bark);
    for (const [b, c] of [[[1.25, -0.25, tall - 0.12], 0.1], [[-0.95, -0.5, tall - 0.25], 0.09]]) add(limb(x, y, z, [0, 0, tall - 0.85], b, 0.16, c) * 0.9, sin(z * 30 + x * 12) > 0.5 ? N.toneB : N.bark);
    for (const [bx, by, bz, br] of [[1.2, -0.25, tall, 0.34], [0.75, -0.1, tall + 0.05, 0.28], [-0.9, -0.5, tall - 0.12, 0.34], [-0.5, -0.4, tall + 0.05, 0.26]]) add((len(x - bx, y - by, (z - bz) * 1.25) - br + 0.05 * sin(x * 19) * sin(y * 17 + 1) * sin(z * 21)) * 0.6, chance(floor(wx * 15), floor(z * 15) + floor(wy * 11) * 5) > 0.6 ? N.leafB : M.leaf);
  }),
  stump: (p) => around({ x: p.x, y: p.y, r: 0.3 }, 0, 0.5, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x); add(post(x, y, z - 0.2, 0.24 + 0.012 * sin(a * 11), 0.2, 0.02), z > 0.385 ? (r > 0.2 ? N.bark : (r * 22) % 1 < 0.3 ? N.toneB : M.wood) : sin(a * 21 + z * 6) > 0.4 ? N.toneB : N.bark); }),

  // --- the observatory ---
  // It turns by hand, and one hand is enough.
  telescope: (p) => group(p.x - 1.05, p.y - 1.15, 0, p.x + 1.05, p.y + 1.15, 2.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = [-0.42, -0.72, 0.86], b = [0.44, 0.78, 2.12], d = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = (x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2], long = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), off = sqrt(max(0, (x - a[0]) ** 2 + (y - a[1]) ** 2 + (z - a[2]) ** 2 - s * s));
    add(post(x, y, z - 0.05, 0.92, 0.05, 0.02), r > 0.86 ? N.gold : N.bark); add(post(x, y, z - 0.36, 0.34 - z * 0.08, 0.3, 0.02), abs(z - 0.6) < 0.035 ? N.gold : N.toneB);
    for (const e of [-1, 1]) add(limb(x, y, z, [e * 0.3, -e * 0.16, 0.6], [e * 0.36, -e * 0.2, 1.42], 0.06, 0.05), N.toneB); add(limb(x, y, z, [0.4, -0.23, 1.42], [-0.4, 0.23, 1.42], 0.045), N.gold);
    add(max(off - (s > long - 0.42 ? 0.3 : 0.24), abs(s - long / 2) - long / 2) * 0.95, abs(s - long + 0.42) < 0.03 || abs(s - 0.14) < 0.03 || abs(s - long * 0.5) < 0.05 || s > long - 0.03 ? N.gold : s > long - 0.005 ? M.ink : N.toneA);
    add(max(off - 0.12, abs(s + 0.08) - 0.1), N.gold); add(max(off - 0.07, abs(s + 0.2) - 0.06), M.dark);
    add(limb(x, y, z, [a[0] + 0.3, a[1] + 0.05, a[2] + 0.38], [a[0] + 0.66, a[1] + 0.68, a[2] + 0.92], 0.05), N.steel); add(ball(x + 0.36, y - 0.6, z - 0.92, 0.12), M.dark); add(limb(x, y, z, [-0.36, 0.6, 0.92], [0, 0, 1.4], 0.025), N.steel);
    const wheel = hypot(x - 0.42, z - 0.95); add(max(abs(wheel - 0.15) - 0.018, abs(y + 0.36) - 0.018), N.gold); add(max(min(abs(x - 0.42), abs(z - 0.95)) - 0.01, wheel - 0.15, abs(y + 0.36) - 0.01), N.gold);
  }),
  // The planets themselves go round in src/meetup/hall/hall-life.js.
  orrery: (p) => around({ x: p.x, y: p.y, r: 0.5 }, 0, 1.35, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, r = hypot(x, y); for (const a of [0.5, 2.6, 4.7]) add(limb(x, y, z, [0, 0, 0.5], [cos(a) * 0.32, sin(a) * 0.32, 0.02], 0.026), N.bark); add(post(x, y, z - 0.68, 0.028, 0.26), N.gold); add(ball(x, y, z - 1.0, 0.115), N.warm); for (const q of [0.22, 0.33, 0.45]) add(hypot(r - q, z - 0.88) - 0.009, N.gold); add(max(min(abs(x), abs(y)) - 0.008, r - 0.45, abs(z - 0.88) - 0.008), N.gold); }),

  // --- the swimming pool ---
  highchair: (p) => around({ x: p.x, y: p.y, r: 0.46 }, 0, 1.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, w = 0.4 - z * 0.1;
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(limb(x, y, z, [a * 0.4, b * 0.4, 0], [a * 0.26, b * 0.26, 1.18], 0.026), M.white);
    for (const h of [0.25, 0.5, 0.75, 1.0]) add(box(x, y + 0.42 - h * 0.12, z - h, w - h * 0.02, 0.022, 0.022, 0.006), M.white);
    add(box(x, y, z - 1.2, 0.3, 0.29, 0.025, 0.01), N.cap1); add(box(x, y - 0.27, z - 1.48, 0.28, 0.02, 0.25, 0.01), abs(((x + 3) * 6) % 1 - 0.5) < 0.36 ? N.cap1 : M.white); for (const s of [-1, 1]) add(limb(x, y, z, [s * 0.28, -0.24, 1.4], [s * 0.28, 0.26, 1.4], 0.02), M.white);
    // the ring, for whoever forgets there is no water
    const q = hypot(x + 0.02, z - 0.68), t = Math.atan2(z - 0.68, x + 0.02); add(hypot(q - 0.2, y + 0.42) - 0.05, abs(((t / PI) * 2 + 4) % 1 - 0.5) < 0.2 ? N.cap1 : N.paper);
  }),
  // A duck that somebody blew up in March, and floats for people who can already swim.
  floats: (p) => around({ x: p.x, y: p.y, r: 0.62 }, 0, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, u = x + 0.12, v = y + 0.12, r = hypot(u, v);
    add(hypot(r - 0.3, z - 0.15) - 0.15, N.cap2); add(ball(u + 0.26, v + 0.12, z - 0.52, 0.17), N.cap2); add(limb(u, v, z, [-0.28, -0.12, 0.2], [-0.26, -0.12, 0.45], 0.1), N.cap2); add(egg(u + 0.42, v + 0.2, z - 0.5, 0.1, 0.07, 0.035) * 0.8, N.neonA);
    for (const [a, b] of [[0.13, 0.05], [0.2, 0.17]]) add(ball(u + 0.26 + a * 0.5, v + 0.12 + 0.12 + b * 0.1, z - 0.56 - b * 0.1, 0.028), M.ink); add(egg(u - 0.4, v - 0.05, z - 0.3, 0.12, 0.08, 0.1) * 0.8, N.cap2);
    const k = max(0, min(3, floor(z / 0.09))); add(box(x - 0.36, y - 0.36, z - 0.045 - k * 0.09, 0.2, 0.15, 0.04, 0.02), [N.cap4, N.cap1, N.cap3, N.cap5][k]);
  }),
  // Up and out, if you can reach it.
  poolsteps: (p, i, Y, tall) => group(p.x - 0.4, Y - 0.3, 0.7, p.x + 0.4, Y, tall + 0.3, (wx, wy, z) => { const x = wx - p.x, y = wy - Y; for (const s of [-0.26, 0.26]) { add(limb(x, y, z, [s, -0.14, 0.8], [s, -0.14, tall + 0.1], 0.024), N.steel); add(limb(x, y, z, [s, -0.14, tall + 0.1], [s, 0.0, tall + 0.22], 0.024), N.steel); } const h = 0.95 + max(0, min(4, round((z - 0.95) / 0.34))) * 0.34; add(box(x, y + 0.14, z - h, 0.25, 0.05, 0.016, 0.006), N.steel); }),
  divingboard: (p, i, Y, tall) => group(p.x - 0.35, Y - 1.35, tall - 0.35, p.x + 0.35, Y, tall + 0.4, (wx, wy, z) => { const x = wx - p.x, y = wy - Y; add(box(x, y + 0.65, z - tall + 0.02, 0.22, 0.65, 0.024, 0.01), abs(x) > 0.19 ? M.white : y < -1.24 ? N.cap1 : N.cap4); add(box(x, y + 0.12, z - tall + 0.12, 0.17, 0.1, 0.1, 0.01), M.white); for (const s of [-1, 1]) { add(limb(x, y, z, [s * 0.26, -0.03, tall + 0.3], [s * 0.26, -0.6, tall + 0.3], 0.018), N.steel); add(limb(x, y, z, [s * 0.26, -0.6, tall + 0.3], [s * 0.26, -0.6, tall], 0.018), N.steel); } }),

  // --- the ski lodge ---
  // Open on two sides, so that both halves of the room get some of it. The fire is in src/meetup/hall/hall-life.js.
  hearth: (p, i, Y, tall) => group(p.x - 0.95, p.y - 0.95, 0, p.x + 0.95, p.y + 0.95, tall + 0.02, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, w = z < 1.3 ? 0.72 : 0.6, row = floor(z / 0.17), side = abs(x) > w - 0.03 ? y : x, at = ((side + 9 + chance(row) * 0.4) / 0.34) % 1, inner = max(box(x - 0.14, y + 0.14, z - 0.62, 0.72, 0.72, 0.4, 0.05), -9);
    add(max(box(x, y, z - tall / 2, w, w, tall / 2, 0.03), -inner), z > tall - 0.012 ? M.plinth : inner < 0.035 && z < 1.03 ? M.ink : (z / 0.17) % 1 < 0.11 || at < 0.07 ? N.wallB : chance(floor((side + 9 + chance(row) * 0.4) / 0.34), row) > 0.6 ? N.toneC : N.stone);
    add(box(x, y, z - 1.22, 0.84, 0.84, 0.05, 0.012), N.bark); add(box(x, y, z - 0.09, 0.88, 0.88, 0.09, 0.02), N.toneC);
    for (const [a, b] of [[-0.3, 0.1], [0.05, -0.2], [0.35, 0.05]]) add(limb(x, y, z, [a - 0.2, -0.42 + b * 0.3, 0.28], [a + 0.2, -0.3 + b * 0.5, 0.33], 0.06), N.bark); for (const b of [-0.1, 0.25]) add(limb(x, y, z, [0.42, b - 0.18, 0.28], [0.32, b + 0.18, 0.33], 0.06), N.bark);
    add(box(x - 0.1, y + 0.1, z - 0.21, 0.55, 0.55, 0.03, 0.01), chance(floor(wx * 19), floor(wy * 19)) > 0.45 ? N.warm : N.neonA);
    // what stands on the mantel, and a pair of crossed skis over it
    along(x, 0.62, 0.31, (at, k) => { if (k % 2) giant(x - at, y + 0.76, z - 1.27, 0.07, CAPS[k % 5]); else { add(post(x - at, y + 0.76, z - 1.35, 0.022, 0.07), N.paper); add(ball(x - at, y + 0.76, z - 1.44, 0.018), N.warm); } });
    for (const s of [-1, 1]) add(limb(x, y, z, [-s * 0.38, -0.635, 1.52], [s * 0.38, -0.635, 2.42], 0.032), s > 0 ? N.cap1 : N.cap4);
  }),
  skis: (p) => around(p, 0.06, 1.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y; for (const h of [0.35, 1.15]) add(box(x, y + 0.02, z - h, 0.6, 0.03, 0.035, 0.008), M.wood); for (const s of [-1, 1]) add(box(x - s * 0.58, y, z - 0.62, 0.03, 0.05, 0.62, 0.008), N.bark);
    along(x, 0.52, 0.2, (at, k) => { for (const s of [-0.035, 0.035]) add(max(box(x - at - s, y + 0.07, z - 0.8, 0.028, 0.012, 0.8, 0.01), -9), abs(z - 0.75) < 0.09 ? M.dark : z > 1.42 ? N.paper : CAPS[k % 5]); if (k % 2) add(limb(x, y, z, [at + 0.1, -0.08, 0.05], [at + 0.1, -0.08, 1.2], 0.01), N.steel); });
  }),
  logpile: (p) => around(p, 0.05, 0.6, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, k = max(0, min(3, floor(z / 0.12))), n = 5 - k, i = max(0, min(n - 1, round(x / 0.15 + (n - 1) / 2))), u = x - (i - (n - 1) / 2) * 0.15, v = z - 0.075 - k * 0.12, r = hypot(u, v); add(max(r - 0.074, abs(y) - 0.2), abs(y) > 0.19 ? (r > 0.055 ? N.bark : (r * 40) % 1 < 0.35 ? N.toneB : M.wood) : N.bark); }),
  // Lights, and a star that is not quite straight.
  fir: (p) => around({ x: p.x, y: p.y, r: 0.5 }, 0, 2.0, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x), k = max(0, min(3, floor((z - 0.3) / 0.36))), f = (z - 0.3 - k * 0.36) / 0.36, wide = (0.48 - k * 0.1) * (1 - f * 0.62) + 0.03 * sin(a * 9 + k);
    add(post(x, y, z - 0.13, 0.17, 0.13, 0.02), M.pot); add(post(x, y, z - 0.3, 0.05, 0.1), N.bark);
    const line = (a / (2 * PI) + z * 1.6 + 5) % 1, tinsel = abs(line - 0.5) < 0.035; add(max(r - wide, abs(z - 1.02) - 0.74) * 0.6, tinsel ? N.gold : f > 0.8 ? N.shade : chance(floor(a * 9), floor(z * 24)) > 0.72 ? N.leafB : M.leaf);
    for (let i = 0; i < 14; i++) { const t = i * 2.4, h = 0.42 + i * 0.088, kk = floor((h - 0.3) / 0.36), ff = (h - 0.3 - kk * 0.36) / 0.36, q = (0.48 - kk * 0.1) * (1 - ff * 0.62); add(ball(x - cos(t) * q, y - sin(t) * q, z - h, 0.034), i % 3 ? CAPS[i % 5] : M.fairy); }
    add(max(hypot(x, z - 1.84) - 0.05 - 0.05 * cos(Math.atan2(z - 1.84, x) * 5 + 1.8), abs(y) - 0.02) * 0.6, N.warm);
  }),

  // --- the castle ---
  well: (p) => around({ x: p.x, y: p.y, r: 0.85 }, 0.05, 1.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x), row = floor(z / 0.14), roof = z - 1.72 + abs(y) * 0.8;
    add(max(abs(r - 0.66) - 0.12, abs(z - 0.29) - 0.29) * 0.95, z > 0.52 ? N.stone : (z / 0.14) % 1 < 0.12 || abs(((a + 7) * 2.2 + (row % 2) * 0.5) % 1 - 0.5) > 0.44 ? N.wallB : chance(row, floor((a + 7) * 2.2 + (row % 2) * 0.5)) > 0.7 ? N.leafB : N.toneC); add(max(r - 0.56, abs(z - 0.2) - 0.02), sin(x * 17 + sin(y * 13)) > 0.75 ? N.backE : N.backF);
    for (const s of [-1, 1]) add(box(x - s * 0.66, y, z - 0.88, 0.045, 0.05, 0.72, 0.01), N.bark); add(limb(x, y, z, [-0.72, 0, 1.25], [0.72, 0, 1.25], 0.05), abs(x) < 0.2 ? N.gold : M.wood); add(limb(x, y, z, [0.72, 0, 1.25], [0.8, -0.12, 1.12], 0.018), M.dark);
    add(max(abs(roof) - 0.028, abs(x) - 0.84, abs(y) - 0.48) * 0.75, abs(((x + 9) * 5 + floor(y * 9) * 0.5) % 1 - 0.5) > 0.42 ? N.bark : N.toneA); add(limb(x, y, z, [0.02, 0, 0.92], [0.02, 0, 1.25], 0.009), M.wire); add(max(hypot(x - 0.02, y) - 0.1 - (z - 0.8) * 0.15, abs(z - 0.82) - 0.1) * 0.9, abs(z - 0.86) < 0.018 ? M.dark : M.wood);
  }),
  barrels: (p) => around({ x: p.x, y: p.y, r: 0.55 }, 0, 0.98, (wx, wy, z) => {
    const cask = (u, v, h, tall) => { const a = Math.atan2(v, u), r = hypot(u, v), bulge = 0.2 + 0.05 * (1 - ((h - tall) / tall) ** 2); add(max(r - bulge, abs(h - tall) - tall) * 0.9, abs(abs(h - tall) - tall * 0.55) < 0.025 ? M.dark : h > tall * 2 - 0.02 && r > bulge - 0.05 ? N.bark : abs(((a + 7) * 3) % 1 - 0.5) > 0.44 ? N.bark : M.wood); };
    const x = wx - p.x, y = wy - p.y; cask(x + 0.24, y - 0.14, z, 0.34); cask(x - 0.27, y - 0.1, z, 0.3); { const [u, v] = [x - 0.02, y + 0.28]; cask(v * 1.0, z - 0.23, u + 0.3, 0.3); }
  }),
  hay: (p) => around(p, 0.06, 0.95, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, straw = (a, b) => (chance(floor(a * 24), floor(b * 34)) > 0.62 ? N.cap2 : chance(floor(b * 20), floor(a * 9)) > 0.75 ? N.wood : N.toneD); for (const [a, b, c, t] of [[-0.3, 0, 0.19, 0.04], [0.31, -0.03, 0.19, -0.06], [0.02, 0.03, 0.56, 0.1]]) { const [u, v] = spin(x - a, y - b, t); add(box(u, v, z - c, 0.29, 0.2, 0.18, 0.035) + 0.008 * sin(u * 60) * sin(z * 50), abs(abs(u) - 0.13) < 0.012 ? N.bark : straw(u + a, z + v)); } }),
  cannon: (p) => around(p, 0.14, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y; add(limb(x, y, z, [-0.42, 0.02, 0.44], [0.62, 0.02, 0.66], 0.16, 0.11), M.dark); add(max(abs(hypot(y - 0.02, z - 0.665) - 0.1) - 0.04, abs(x - 0.66) - 0.05), N.steel); add(ball(x + 0.62, y - 0.02, z - 0.41, 0.06), M.dark); for (const a of [-0.2, 0.2]) add(max(abs(hypot(y - 0.02, z - 0.55 - a * 0.2) - 0.14) - 0.025, abs(x - a) - 0.025), N.gold);
    for (const s of [-1, 1]) { const q = hypot(x, z - 0.27), t = Math.atan2(z - 0.27, x); add(max(abs(q - 0.23) - 0.035, abs(y - 0.02 - s * 0.24) - 0.03), N.bark); add(max(q - 0.21, abs(y - 0.02 - s * 0.24) - 0.018, 0.02 - q < 0 && abs(((t + 7) * 1.27) % 1 - 0.5) > 0.12 ? 0.02 : -9), M.wood); add(max(q - 0.06, abs(y - 0.02 - s * 0.24) - 0.045), M.dark); }
    add(limb(x, y, z, [-0.1, 0.02, 0.3], [-0.66, 0.02, 0.06], 0.05), N.bark); for (const [a, b, c] of [[0.5, -0.25, 0.075], [0.65, -0.22, 0.075], [0.58, -0.11, 0.075], [0.58, -0.2, 0.19]]) add(ball(x - a, y - b, z - c, 0.075), M.dark);
  }),
  torch: (p, i, Y) => group(p.x - 0.2, Y - 0.35, 1.0, p.x + 0.2, Y, 1.9, (wx, wy, z) => { const x = wx - p.x, y = wy - Y; add(box(x, y + 0.02, z - 1.24, 0.05, 0.02, 0.12, 0.008), M.dark); add(limb(x, y, z, [0, 0, 1.2], [0, -0.17, 1.28], 0.016), M.dark); add(limb(x, y, z, [0, -0.13, 1.1], [0, -0.2, 1.5], 0.03, 0.042), N.bark); add(max(hypot(x, y + 0.205) - 0.075, abs(z - 1.53) - 0.05), abs(z - 1.53) > 0.03 ? M.dark : N.warm); }),

  // --- the theatre ---
  // Left on all night, so that the stage is never quite dark.
  ghostlight: (p) => around({ x: p.x, y: p.y, r: 0.26 }, 0, 1.6, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, v = z - 1.42, r = hypot(x, y); add(post(x, y, z - 0.025, 0.2, 0.025, 0.01), M.dark); add(post(x, y, z - 0.68, 0.018, 0.66), M.dark); add(ball(x, y, v, 0.075), M.bulb); add(max(abs(len(x, y, v) - 0.125) - 0.007, min(abs(x), abs(y)) - 0.007), M.dark); add(hypot(r - 0.125, v) - 0.008, M.dark); }),
  // Something for a king, something for a ghost.
  costumes: (p) => around(p, 0.1, 1.75, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y; add(limb(x, y, z, [-p.w, 0, 1.45], [p.w, 0, 1.45], 0.018), N.steel); for (const s of [-1, 1]) { add(post(x - s * p.w, y, z - 0.75, 0.018, 0.72), N.steel); add(box(x - s * p.w, y, z - 0.06, 0.03, 0.22, 0.02, 0.008), N.steel); for (const e of [-1, 1]) add(ball(x - s * p.w, y - e * 0.2, z - 0.035, 0.035), M.dark); }
    along(x, p.w - 0.06, 0.155, (at, i) => { const u = x - at, long = 0.42 + 0.24 * chance(i, 5), m = [N.cap1, N.cap6, N.cap5, N.gold, N.cap4, M.ink, N.cap3, N.paper, N.cap2][i % 9], top = 1.36; add(box(u, y, z - top + long, 0.045 + (top - z) * 0.018, 0.13 + (top - z) * 0.05, long, 0.03) * 0.85, i % 3 === 0 && abs(z - 1.05) < 0.03 ? N.gold : i % 4 === 1 && abs(((z + 1) * 7) % 1 - 0.5) < 0.2 ? M.white : m); add(limb(u, y, z, [0, 0, 1.36], [0, 0, 1.46], 0.008), M.wire); });
    { const u = x + 0.35, r = hypot(u, y); add(max(abs(r - 0.1) - 0.012, abs(z - 1.53) - 0.045 - 0.025 * cos(Math.atan2(y, u) * 6)) * 0.7, N.gold); add(max(hypot(x - 0.3, y) - 0.19, abs(z - 1.48) - 0.012), M.ink); add(post(x - 0.3, y, z - 1.58, 0.1, 0.1, 0.01), abs(z - 1.52) < 0.02 ? N.cap1 : M.ink); }
  }),
  // A forest, seen from in front, and some canvas and string from behind.
  scenery: (p) => around(p, 0.1, 2.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, crown = min(hypot((y - 0.35) * 1.0, z - 1.5) - 0.42, hypot(y + 0.42, z - 1.3) - 0.36), edge = min(crown, abs(y) - 0.86 + max(0, z - 0.72) * 9, max(abs(y - 0.35) - 0.07, z - 1.5), max(abs(y + 0.42) - 0.06, z - 1.3));
    add(max(abs(x) - 0.02, edge * 0.5, z - 1.98, 0.02 - z), x < 0 ? M.wood : crown < -0.04 ? (chance(floor(y * 14), floor(z * 14)) > 0.7 ? N.cap1 : sin(y * 23) * sin(z * 21) > 0.35 ? N.leafB : M.leaf) : crown < 0 ? N.shade : z > 0.72 ? N.bark : z > 0.5 + 0.12 * sin(y * 5) ? N.backB : z > 0.3 + 0.08 * sin(y * 7 + 2) ? N.leafB : N.shade); add(limb(x, y, z, [-0.02, 0.5, 1.1], [-0.13, 0.5, 0.02], 0.02), M.wood); add(limb(x, y, z, [-0.02, -0.5, 1.1], [-0.13, -0.5, 0.02], 0.02), M.wood);
  }),
  chest: (p) => around(p, 0.06, 0.95, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, band_ = abs(abs(x) - 0.22) < 0.03; add(max(box(x, y, z - 0.21, 0.36, 0.23, 0.21, 0.02), -box(x, y, z - 0.4, 0.32, 0.19, 0.16)), band_ || z > 0.38 ? N.gold : N.toneB); { const [a, b] = spin(y - 0.23, z - 0.42, 1.25); add(max(box(x, a - 0.2, b, 0.36, 0.2, 0.05, 0.03), -9), band_ ? N.gold : N.toneB); }
    add(egg(x + 0.12, y, z - 0.4, 0.17, 0.14, 0.07) * 0.8, N.cap5); add(egg(x - 0.16, y + 0.03, z - 0.4, 0.14, 0.13, 0.06) * 0.8, N.cap6); add(limb(x, y, z, [0.1, 0, 0.35], [0.26, -0.05, 0.82], 0.014), N.steel); add(limb(x, y, z, [0.09, -0.02, 0.62], [0.32, -0.05, 0.56], 0.016), N.gold); add(box(x, y + 0.24, z - 0.33, 0.04, 0.012, 0.05, 0.004), N.gold);
  }),
  spotlight: (p) => around({ x: p.x, y: p.y, r: 0.34 }, 0, 2.05, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y; for (const a of [0.4, 2.5, 4.6]) add(limb(x, y, z, [0, 0, 0.35], [cos(a) * 0.24, sin(a) * 0.24, 0.015], 0.014), M.dark); add(post(x, y, z - 0.85, 0.018, 0.8), M.dark); const [a, b] = spin(x, y, -0.7), [c, h] = spin(b, z - 1.78, 0.45), q = hypot(a, h); add(max(q - 0.15 - max(0, -c - 0.05) * 0.25, abs(c) - 0.19) * 0.9, c < -0.17 ? (q < 0.13 ? M.bulb : M.dark) : abs(c - 0.08) < 0.02 ? N.steel : M.dark); }),

  // --- the cruise ship ---
  funnel: (p) => around({ x: p.x, y: p.y, r: 0.72 }, 0.02, 2.62, (wx, wy, z) => { const x = wx - p.x - (z - 1.2) * -0.07, y = wy - p.y, r = hypot(x, y * 1.25); add(max(r - 0.6, abs(z - 1.3) - 1.3) * 0.75, z > 2.2 ? M.ink : z > 1.94 || (z < 1.3 && z > 1.18) ? N.paper : z < 0.3 ? N.paper : (() => { const u = Math.atan2(x, -y) * 0.6, v = z - 1.58; return max(abs(u) - 0.15 + v * 0.22, abs(v) - 0.13) < 0 ? (max(abs(u) - 0.09, abs(v - 0.03) - 0.07) < 0 ? N.gold : N.paper) : N.toneA; })()); add(max(r - 0.68, abs(z - 0.1) - 0.1) * 0.75, M.white); for (const h of [0.6, 0.95]) add(box(x, y + 0.5, z - h, 0.16, 0.04, 0.012), N.steel); }),
  // For emergencies, such as running out of table.
  lifeboat: (p) => around(p, 0.16, 2.45, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, v = z - 1.62, half = 1.42 * (1 - max(0, -v - 0.05) * 0.8), shape = len(x / half, y / 0.3, min(0, v) / 0.36) - 1; add(max(shape * 0.24, v - 0.02), v > -0.05 ? N.paper : v < -0.24 ? N.paper : N.neonA); add(max((len(x / 1.3, y / 0.27, max(0, v) / 0.34) - 1) * 0.22, -v - 0.01), abs(((x + 9) * 2.6) % 1 - 0.5) < 0.24 && v > 0.08 && v < 0.2 ? M.ink : N.neonA);
    for (const s of [-1, 1]) { add(limb(x, y, z, [s * 1.12, 0.26, 0], [s * 1.12, 0.26, 2.1], 0.04), M.white); add(limb(x, y, z, [s * 1.12, 0.26, 2.1], [s * 1.12, -0.02, 2.36], 0.04), M.white); add(limb(x, y, z, [s * 1.12, -0.02, 2.36], [s * 1.0, 0, 1.75], 0.01), M.wire); }
  }),
  hottub: (p) => around({ x: p.x, y: p.y, r: 0.95 }, 0, 0.72, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, r = hypot(x, y), a = Math.atan2(y, x); add(max(abs(r - 0.82) - 0.09, abs(z - 0.28) - 0.28) * 0.95, z > 0.5 ? N.paper : abs(z - 0.12) < 0.02 || abs(z - 0.4) < 0.02 ? N.steel : abs(((a + 7) * 5) % 1 - 0.5) > 0.42 ? N.bark : M.wood); add(max(r - 0.76, abs(z - 0.42) - 0.02), sin(x * 13 + sin(y * 11) * 2) > 0.7 ? N.backA : sin(x * 7 - y * 9) > 0 ? N.backB : N.backC); add(box(x + 0.35, y + 0.98, z - 0.1, 0.24, 0.12, 0.1, 0.01), M.wood); }),
  lounger: (p) => around(p, 0.06, 0.9, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, m = abs(((x + 9) * 9) % 1 - 0.5) < 0.25 ? N.paper : p.x % 2 > 1 ? N.cap4 : N.cap1; add(box(x, y + 0.2, z - 0.3, 0.26, 0.5, 0.025, 0.012), m); { const [a, b] = spin(y - 0.28, z - 0.3, 0.85); add(box(x, a - 0.27, b, 0.26, 0.28, 0.025, 0.012), a > 0.38 ? N.paper : m); } for (const s of [-1, 1]) { add(limb(x, y, z, [s * 0.28, -0.7, 0.28], [s * 0.28, 0.3, 0.28], 0.02), M.wood); for (const e of [-0.6, 0.2]) add(limb(x, y, z, [s * 0.28, e, 0.28], [s * 0.28, e + 0.08, 0.01], 0.02), M.wood); add(limb(x, y, z, [s * 0.28, 0.28, 0.28], [s * 0.28, 0.6, 0.66], 0.02), M.wood); } }),

  // --- the hangar ---
  // Built in 1938, and flown here by whoever is hosting. The propeller is in src/meetup/hall/hall-life.js.
  plane: (p) => group(p.x - 3.75, p.y - 2.2, 0, p.x + 3.75, p.y + 2.35, 2.35, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, a = abs(x), t = max(0, min(1, (y + 0.6) / 2.6)), c = 1.0 + 0.16 * t, r = 0.44 - 0.31 * t, mid = max(-1.4, min(2.0, y)), body = len(x, y - mid, z - c) - r;
    add(body * 0.85, y > -0.85 && y < 0.35 && z > c + 0.12 + max(0, y) * 0.3 ? (abs(((y + 5) * 2.6) % 1 - 0.5) > 0.44 || a < 0.02 ? N.toneB : N.backA) : abs(z - c + 0.02) < 0.055 ? N.toneB : y > 0.72 && (y < 0.8 || (y > 0.88 && y < 0.92)) ? N.toneB : N.toneA);
    { const q = hypot(x, z - 1.0); add(max(q - 0.46, abs(y + 1.5) - 0.2) * 0.95, y < -1.68 ? (q > 0.4 ? N.steel : q < 0.12 ? N.steel : abs(((Math.atan2(z - 1, x) + 7) * 1.43) % 1 - 0.5) < 0.2 ? M.metal : M.ink) : abs(y + 1.36) < 0.03 ? M.dark : N.toneB); add(egg(x, y + 1.76, z - 1.0, 0.1, 0.16, 0.1) * 0.8, N.cap1); }
    // the wing on top, with its struts, and the tail
    add(box(x, y + 0.42, z - 1.56 - a * 0.02, 3.5, 0.44, 0.05, 0.045), z > 1.55 && a > 2.3 && a < 3.0 && abs(y + 0.42) < 0.3 && hypot(a - 2.65, y + 0.42) < 0.27 ? (hypot(a - 2.65, y + 0.42) < 0.1 ? N.cap1 : N.paper) : a > 3.25 ? N.toneB : y > -0.12 && y < -0.1 ? N.toneB : N.toneA);
    for (const e of [-0.65, -0.2]) add(limb(a, y, z, [0.3, e, 0.75], [1.75, e, 1.55], 0.026), N.steel); for (const e of [-0.7, -0.15]) add(limb(a, y, z, [0.25, e, 1.35], [0.28, e, 1.55], 0.025), N.steel);
    add(box(a - 0.55, y - 1.85, z - 1.24, 0.55, 0.24 - a * 0.06, 0.026, 0.02) * 0.9, y > 1.95 ? N.toneB : N.toneA); add(max(abs(x) - 0.026, abs(z - 1.5) - 0.38, 1.55 + (z - 1.2) * 0.45 - y, y - 2.15) * 0.8, z > 1.58 ? N.toneB : N.toneA);
    for (const s of [-1, 1]) { add(limb(x, y, z, [s * 0.25, -0.75, 0.68], [s * 0.62, -0.85, 0.2], 0.035), N.steel); const q = hypot(y + 0.85, z - 0.2); add(len(max(0, q - 0.13), 0, max(0, abs(x - s * 0.68) - 0.03)) - 0.065, q < 0.09 ? N.steel : M.dark); } add(ball(x, y - 1.95, z - 0.72, 0.06), M.dark); add(limb(x, y, z, [0, 1.9, 1.05], [0, 1.95, 0.72], 0.02), N.steel);
    add(box(a - 0.68, y + 0.85, z - 0.05, 0.12, 0.2, 0.05, 0.01), N.cap2);
  }),
  engine: (p) => around(p, 0.12, 1.4, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, u = x, v = z - 0.88, q = hypot(u, v), t = Math.atan2(v, u), k = round((t / PI) * 3.5), [a, b] = spin(u, v, (k * PI) / 3.5); add(max(q - 0.17, abs(y) - 0.13), q < 0.06 ? N.gold : N.steel); add(max(hypot(y, b) - 0.095 - 0.012 * (abs((a * 26) % 1) < 0.5 ? 1 : 0), abs(a - 0.29) - 0.13) * 0.85, a > 0.38 ? M.metal : (abs(a) * 26) % 1 < 0.5 ? M.dark : N.steel); add(limb(x, y, z, [0, -0.13, 0.88], [0, -0.26, 0.88], 0.035), N.steel);
    for (const s of [-1, 1]) { add(limb(x, y, z, [s * 0.4, 0.2, 0.02], [s * 0.08, 0.14, 0.85], 0.03), N.cap2); add(limb(x, y, z, [s * 0.4, -0.35, 0.03], [s * 0.4, 0.35, 0.03], 0.03), N.cap2); } add(limb(x, y, z, [-0.4, 0.2, 0.04], [0.4, 0.2, 0.04], 0.03), N.cap2); add(max(hypot(x + 0.1, y + 0.28) - 0.15, abs(z - 0.03) - 0.03), M.ink);
  }),
  drums: (p) => around({ x: p.x, y: p.y, r: 0.66 }, 0, 1.0, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y; for (const [a, b, m] of [[-0.3, 0.16, N.cap4], [0.28, 0.2, N.cap1], [0.0, -0.3, N.cap3]]) { const r = hypot(x - a, y - b); add(post(x - a, y - b, z - 0.39, 0.245 + (abs(abs(z - 0.39) - 0.13) < 0.018 ? 0.012 : 0), 0.39, 0.012), z > 0.76 ? (r > 0.21 ? m : hypot(x - a - 0.12, y - b) < 0.035 ? M.dark : N.steel) : abs(z - 0.39) < 0.09 && abs(x - a + (y - b) * 0.3) < 0.1 ? N.paper : m); } }),
  toolchest: (p) => around(p, 0.05, 1.25, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, k = floor((z - 0.12) / 0.15), v = (z - 0.12) / 0.15 - k; add(box(x, y, z - 0.54, p.w - 0.02, p.d - 0.03, 0.46, 0.015), y < -p.d + 0.05 && v < 0.1 ? M.dark : y < -p.d + 0.05 && abs(v - 0.6) < 0.1 && abs(x) < 0.24 ? N.steel : N.cap1); for (const a of [-1, 1]) for (const b of [-1, 1]) add(ball(x - a * 0.34, y - b * 0.2, z - 0.05, 0.05), M.dark); add(box(x, y, z - 1.01, p.w, p.d - 0.02, 0.012), M.dark); add(limb(x, y, z, [-0.2, -0.05, 1.04], [0.1, 0.05, 1.04], 0.02), N.steel); add(box(x - 0.22, y - 0.02, z - 1.08, 0.1, 0.09, 0.06, 0.01), N.cap4); }),
  tug: (p) => around(p, 0.06, 1.05, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, u = x + 0.38; add(box(u, y, z - 0.34, 0.42, 0.3, 0.19, 0.04), abs(z - 0.24) < 0.05 && abs(((u + 9) * 6 + z * 6) % 1 - 0.5) < 0.25 ? M.dark : N.cap2); add(box(u + 0.22, y, z - 0.6, 0.18, 0.28, 0.12, 0.03), N.cap2); add(box(u - 0.14, y, z - 0.56, 0.13, 0.2, 0.05, 0.02), M.dark); add(box(u - 0.27, y, z - 0.72, 0.03, 0.2, 0.16, 0.02), M.dark); add(hypot(hypot(u + 0.02, y) - 0.09, z - 0.82) - 0.012, M.dark); add(limb(u, y, z, [-0.1, 0, 0.6], [-0.02, 0, 0.82], 0.014), N.steel);
    for (const a of [-0.24, 0.26]) for (const s of [-1, 1]) { const q = hypot(u - a, z - 0.14); add(max(q - 0.14, abs(y - s * 0.3) - 0.05), q < 0.06 ? N.steel : M.dark); }
    { const v = x - 0.46; add(box(v, y, z - 0.26, 0.34, 0.3, 0.03, 0.008), N.steel); add(limb(x, y, z, [0.02, 0, 0.22], [0.14, 0, 0.24], 0.02), M.dark); for (const a of [-0.2, 0.22]) for (const s of [-1, 1]) add(max(hypot(v - a, z - 0.1) - 0.1, abs(y - s * 0.27) - 0.035), M.dark); add(box(v + 0.1, y - 0.05, z - 0.42, 0.18, 0.18, 0.13, 0.02), abs(v + 0.1) < 0.02 ? N.paper : N.toneC); add(box(v - 0.17, y + 0.1, z - 0.38, 0.12, 0.14, 0.09, 0.015), N.cap5); }
  }),
  steps: (p) => around(p, 0.06, 1.4, (wx, wy, z) => { const x = wx - p.x, y = wy - p.y, k = max(0, min(3, floor((y + 0.5) / 0.25))); add(box(x, y + 0.375 - k * 0.25, z - 0.2 - k * 0.2, 0.27, 0.13, 0.016, 0.004), abs(y + 0.48 - k * 0.25) < 0.03 ? N.cap2 : N.steel); for (const s of [-1, 1]) { add(limb(x, y, z, [s * 0.27, -0.5, 0.18], [s * 0.27, 0.5, 0.82], 0.022), N.cap4); add(limb(x, y, z, [s * 0.27, 0.48, 0.02], [s * 0.27, 0.48, 1.3], 0.022), N.cap4); add(limb(x, y, z, [s * 0.27, -0.45, 0.02], [s * 0.27, -0.45, 0.72], 0.018), N.cap4); add(limb(x, y, z, [s * 0.27, -0.45, 0.72], [s * 0.27, 0.48, 1.3], 0.018), N.cap4); add(ball(x - s * 0.27, y - 0.48, z - 0.04, 0.04), M.dark); add(ball(x - s * 0.27, y + 0.45, z - 0.04, 0.04), M.dark); } }),

  // --- the ice arena ---
  // Whoever is on it is in venues.js, as `laps`, and src/meetup/hall/hall.js sends them round.
  rink: (p) => around(p, 0.08, 0.5, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y, c = 1.35, e = hypot(max(0, abs(x) - p.w + c), max(0, abs(y) - p.d + c)) - c + min(0, max(abs(x) - p.w + c, abs(y) - p.d + c)), r = hypot(x, y), end = hypot(abs(x) - 3.25, y);
    add(max(e, abs(z - 0.01) - 0.02), abs(x) < 0.05 || abs(abs(x) - 3.95) < 0.025 || r < 0.09 ? N.cap1 : abs(abs(x) - 1.7) < 0.06 || abs(r - 0.75) < 0.03 ? N.cap4 : abs(end - 0.5) < 0.025 ? N.cap1 : sin(x * 2.1 + sin(y * 1.7) * 2 + y) > 0.93 || abs(sin(x * 1.3 - y * 2.9)) < 0.02 ? N.iceB : N.ice);
    add(max(abs(e + 0.045) - 0.045, abs(z - 0.18) - 0.18) * 0.95, z > 0.325 ? N.cap4 : z < 0.07 ? N.cap2 : e > -0.02 && z < 0.29 && z > 0.1 && abs(((x + 30) / 1.6) % 1 - 0.5) < 0.42 && abs(y) > p.d - 0.2 ? CAPS[floor((x + 30) / 1.6) % 5] : N.paper);
  }),
  // Everybody waves at it.
  icer: (p) => around(p, 0.08, 1.35, (wx, wy, z) => {
    const x = wx - p.x, y = wy - p.y; add(box(x, y, z - 0.42, 0.88, 0.38, 0.24, 0.04), abs(z - 0.4) < 0.05 ? N.cap1 : z < 0.24 ? M.dark : N.paper); add(max(box(x + 0.42, y, z - 0.82, 0.46, 0.38, 0.24, 0.04), (z - 0.95) + (-(x + 0.42) - 0.2) * 0.5) , abs(y) > 0.36 && ICE(x + 0.42, z - 0.8) ? N.paper : N.cap4);
    add(box(x - 0.42, y - 0.12, z - 0.76, 0.13, 0.16, 0.05, 0.02), M.dark); add(box(x - 0.56, y - 0.12, z - 0.92, 0.035, 0.16, 0.18, 0.02), M.dark); add(hypot(hypot(x - 0.17, y - 0.12) - 0.09, z - 0.95) - 0.013, M.dark); add(limb(x, y, z, [0.1, 0.12, 0.7], [0.17, 0.12, 0.95], 0.014), N.steel);
    for (const a of [-0.5, 0.45]) for (const s of [-1, 1]) { const q = hypot(x - a, z - 0.17); add(max(q - 0.17, abs(y - s * 0.38) - 0.06), q < 0.07 ? N.steel : M.dark); } add(box(x - 0.95, y, z - 0.12, 0.06, 0.44, 0.09, 0.02), N.steel); add(post(x + 0.82, y + 0.25, z - 1.12, 0.045, 0.05, 0.012), N.neonA);
  }),
};

// --- a whole venue ------------------------------------------------------------------------------------

/** The models for a venue, and what is worked out from them while tracing. */
function build(id) {
  const plan = planOf(id), style = STYLE[id], { hall: { x: X, y: Y, tall: TALL }, door: DOOR, tables, props, boards } = plan, outside = plan.venue.outside;
  const show = tables.filter((t) => t.for === 'podium'), S0 = min(...show.map((t) => t.x - t.w)) - 0.18, S1 = max(...show.map((t) => t.x + t.w)) + 0.18, SM = (S0 + S1) / 2, SW = (S1 - S0) / 2;
  const { shape } = plan, bent = shape.rounded, [CX, CY] = shape.cut ?? [-X, Y], openAir = outside && style.edge !== 'keep', [GH, GT] = style.opening ?? [DOOR.half, DOOR.tall];
  const [PW, PH] = style.pane ?? [0, 0], windows = (style.windows ?? []).map((y) => ({ y, z: PH > 0.6 ? 1.28 : 1.2 }));

  // What is underfoot: a material, a shade of it from 0 to 1, and whether it is a gap.
  const FLOORS = {
    planks: (x, y) => { const plank = floor((y + 20) / 0.2), along_ = x + ((plank * 0.37) % 1) * 1.6 + 20, gap = ((y + 20) / 0.2) % 1; return [M.floor, ((plank * 53 + floor(along_ / 1.3) * 97) % 256) / 255, gap < 0.12 || (along_ / 1.3) % 1 < 0.02]; },
    tiles: (x, y) => { const i = floor((x + 20) / 0.5), j = floor((y + 20) / 0.5); return [M.floor, (i + j) % 2 ? 0.95 : 0.1, ((x + 20) / 0.5) % 1 < 0.05 || ((y + 20) / 0.5) % 1 < 0.05]; },
    carpet: (x, y) => [M.floor, 0.35 + 0.3 * chance(floor(x * 26), floor(y * 22)), false],
    confetti: (x, y) => { const i = floor(x / 0.34), j = floor(y / 0.34), a = chance(i, j) * 6.3, [u, v] = spin(x - (i + 0.3 + chance(j, i) * 0.4) * 0.34, y - (j + 0.3 + chance(i * 3, j) * 0.4) * 0.34, a), kind = chance(i * 7, j * 5); return [kind < 0.55 && (kind < 0.25 ? abs(hypot(u, v) - 0.06) < 0.02 : max(abs(u) - 0.085, abs(v) - 0.022) < 0) ? CAPS[floor(chance(j * 5, i) * 5)] : M.floor, 0.5, false]; },
    grass: (x, y) => { const c = chance(floor(x * 17), floor(y * 14)), band = floor((x + 40) / 0.9) % 2; return [c > 0.988 ? N.cap2 : c < 0.012 ? N.paper : M.floor, band ? 0.7 + c * 0.25 : 0.15 + c * 0.25, false]; },
    // Short blocks, each square of them turned the other way to the next.
    parquet: (x, y) => { const g = 0.6, i = floor((x + 24) / g), j = floor((y + 24) / g), turn = (i + j) % 2, a = turn ? (x + 24) / g % 1 : (y + 24) / g % 1, b = floor(a * 4); return [M.floor, chance(i * 4 + b, j * 7 + turn), (a * 4) % 1 < 0.13]; },
    // Two colours, like the soap.
    checks: (x, y) => { const g = 0.42, i = floor((x + 21) / g), j = floor((y + 21) / g); return (i + j) % 2 ? [M.floor, 0.5 + 0.2 * chance(i, j), false] : [N.floorB, 0.5, false]; },
    slate: (x, y) => { const j = floor((y + 20) / 0.42), i = floor((x + 20 + (j % 2) * 0.42) / 0.84); return [M.floor, chance(i, j), ((y + 20) / 0.42) % 1 < 0.07 || ((x + 20 + (j % 2) * 0.42) / 0.84) % 1 < 0.035]; },
    concrete: (x, y) => { const c = chance(floor(x * 23), floor(y * 19)), stain = sin(x * 1.7 + sin(y * 2.1)) * sin(y * 1.3 - x * 0.4); return [M.floor, 0.42 + 0.14 * c + 0.16 * stain, ((x + 20.6) / 2.4) % 1 < 0.012 || ((y + 20.9) / 2.4) % 1 < 0.012]; },
    decking: (x, y) => { const b = floor((y + 20) / 0.15), at = (x + 20 + (b % 3) * 1.1) / 3.3; return [M.floor, chance(b, floor(at)) * 0.8 + 0.1, ((y + 20) / 0.15) % 1 < 0.17 || at % 1 < 0.008]; },
    // Laid the other way, out to sea, and none of them quite straight.
    boards: (x, y) => { const b = floor((x + 20) / 0.19), at = (y + 20 + (b % 4) * 0.8) / 3.2; return [M.floor, chance(b, floor(at)), ((x + 20) / 0.19) % 1 < 0.14 || at % 1 < 0.01 || (abs((at % 1) - 0.02) < 0.006 && abs(((x + 20) / 0.19) % 1 - 0.55) < 0.12)]; },
    flags: (x, y) => { const j = floor((y + 20) / 0.55), w = 0.6 + 0.3 * chance(j, 4), i = floor((x + 20 + chance(j) * 2) / w), a = ((x + 20 + chance(j) * 2) / w) % 1, b = ((y + 20) / 0.55) % 1, gap = a < 0.07 || b < 0.09; return gap ? [chance(floor(x * 14), floor(y * 14)) > 0.45 ? N.leafB : N.path, 0.5, false] : [M.floor, 0.25 + 0.5 * chance(i, j), false]; },
    // Light from the tanks, moving on the floor if you look long enough.
    ripples: (x, y) => { const a = sin(x * 3.1 + sin(y * 2.3) * 1.5) + sin(y * 3.7 - sin(x * 1.9) * 1.7) + sin((x + y) * 2.2); return [a > 2.05 ? N.floorB : M.floor, 0.5 + a * 0.16, false]; },
    diamonds: (x, y) => { const u = (x + y + 60) / 1.1, v = (x - y + 60) / 1.1, i = floor(u), j = floor(v); return min(u % 1, v % 1) < 0.02 ? [M.floor, 0.5, true] : (i + j) % 2 ? [M.floor, 0.55 + 0.25 * chance(i, j), false] : [N.floorB, 0.5, false]; },
    cobbles: (x, y) => { const j = floor((y + 20) / 0.17), i = floor((x + 20 + (j % 2) * 0.12) / 0.24), a = ((x + 20 + (j % 2) * 0.12) / 0.24) % 1 - 0.5, b = ((y + 20) / 0.17) % 1 - 0.5; return [M.floor, chance(i, j), abs(a) ** 3 + abs(b) ** 3 > 0.085]; },
    // Boards in rings, with the points of a compass let into them.
    compass: (x, y) => { const r = hypot(x, y), a = Math.atan2(y, x), ring = floor(r / 0.24), points = abs(((a / PI) * 4 + 8) % 1 - 0.5) * 2, long = floor((a / PI) * 4 + 8.5) % 2 ? 2.7 : 3.5; if (abs(r - 3.65) < 0.035 || abs(r - 3.8) < 0.015 || abs(r - 1.6) < 0.03) return [N.gold, 0.5, false]; if (r > 1.6 && r < long && (1 - points) * r < (long - r) * 0.42) return [(a / PI * 4 + 8.5) % 1 < 0.5 ? N.floorB : N.gold, 0.5, false]; return [M.floor, chance(ring, floor((a / PI) * (3 + ring) + ring * 0.7)), (r / 0.24) % 1 < 0.1]; },
    // Black lines to swim along, and a drain.
    tiling: (x, y) => { const g = 0.16, gap = ((x + 24) / g) % 1 < 0.12 || ((y + 24) / g) % 1 < 0.12, lane = abs(((x + 31.25) / 2.5) % 1 - 0.5) * 2.5, c = chance(floor((x + 24) / g), floor((y + 24) / g)); if (hypot(x - 2.9, y + 1.95) < 0.24) return [abs(((x + 9) * 12) % 1 - 0.5) < 0.24 ? M.dark : N.steel, 0.5, false]; if (lane < 0.13 && abs(y) < Y - 0.75) return [N.toneA, 0.5, false]; if (lane < 0.4 && abs(abs(y) - Y + 0.85) < 0.12) return [N.toneA, 0.5, false]; return [M.floor, 0.35 + 0.4 * c + (sin(x * 1.1 + y * 0.6) > 0.7 ? -0.2 : 0), gap]; },
    // What rinks are carpeted with, so that nobody's blades mind.
    rubber: (x, y) => { const c = chance(floor(x * 17), floor(y * 15)); return [c > 0.975 ? N.cap4 : c < 0.02 ? N.paper : M.floor, 0.4 + 0.25 * chance(floor((x + 20) / 0.9), floor((y + 20) / 0.9)) + 0.1 * c, ((x + 20) / 0.9) % 1 < 0.02 || ((y + 20) / 0.9) % 1 < 0.02]; },
    squares: (x, y) => { const i = floor((x + 20) / 0.7), j = floor((y + 20) / 0.7); return [M.floor, 0.3 + 0.4 * chance(i, j), ((x + 20) / 0.7) % 1 < 0.03 || ((y + 20) / 0.7) % 1 < 0.03]; },
  };
  const rug = (x, y) => { let near = 9, r = null; for (const o of style.rugs ?? []) { const d = hypot(max(0, abs(x - o[0]) - o[2] + o[4]), max(0, abs(y - o[1]) - o[3] + o[4])) - o[4] + min(0, max(abs(x - o[0]) - o[2] + o[4], abs(y - o[1]) - o[3] + o[4])); if (d < near) { near = d; r = o; } } return [near, r]; };
  function underfoot(x, y) {
    if (!outside && !style.opening && abs(x + X - 0.4) < 0.32 && abs(y - DOOR.y) < 0.38) return [abs(abs(y - DOOR.y) - 0.31) < 0.03 ? M.white : M.dark, 0.5, false];
    const stage = hypot(max(0, abs(x - SM) - SW - 0.05), max(0, abs(y - show[0].y - 0.2) - 0.75)) - 0.25;
    if (stage < 0) return [stage > -0.06 ? M.white : N.stage, 0.5, false];
    for (const [a, b, w, d] of style.paths ?? []) { const u = abs(x - a) - w, v = abs(y - b) - d; if (max(u, v) < 0) { const row = floor((y + 20) / 0.16), at = (x + 20 + (row % 2) * 0.16) / 0.32; return [N.path, 0.5, (at % 1) < 0.08 || ((y + 20) / 0.16) % 1 < 0.14]; } }
    for (const [a, b, w, d] of style.lines ?? []) { const u = max(abs(x - a) - w, abs(y - b) - d); if (u < 0 && u > -0.08) return [((x + y + 40) * 4) % 1 < 0.5 ? N.cap2 : M.dark, 0.5, false]; }
    if (style.stain) { const [a, b, r] = style.stain, q = hypot(x - a, y - b) + 0.12 * sin(x * 7) * sin(y * 6); if (q < r * 0.45 || (q < r * 0.7 && chance(floor(x * 20), floor(y * 18)) > 0.4)) return [N.path, 0.5, false]; }
    for (const [a, b] of style.marks ?? []) { const u = abs(x - a), v = abs(y - b); if (max(u, v) < 0.17 && abs(u - v) < 0.045) return [N.cap2, 0.5, false]; }
    for (const [a, b, r] of style.splashes ?? []) { const i = floor(x / 0.17), j = floor(y / 0.15), c = chance(i, j), far = hypot(x - a, y - b); if (far < r && c > 0.72 + 0.24 * (far / r) && hypot(x - (i + 0.5) * 0.17, y - (j + 0.5) * 0.15) < 0.02 + 0.05 * chance(j, i)) return [CAPS[floor(c * 991) % 5], 0.5, false]; }
    for (const way of style.cables ?? []) for (let i = 1; i < way.length; i++) { const [p, q] = [way[i - 1], way[i]], wave = 0.05 * sin((x + y) * 3.1); if (limb(x + wave, y - wave, 0, [...p, 0], [...q, 0], 0) < 0.021) return [M.ink, 0.5, false]; }
    if (style.taxi) for (let i = 1; i < style.taxi.length; i++) { const [p, q] = [style.taxi[i - 1], style.taxi[i]], d = limb(x, y, 0, [...p, 0], [...q, 0], 0); if (d < 0.06) return [N.cap2, 0.5, false]; if (d < 0.085) return [M.dark, 0.5, false]; }
    if (style.court) { const [a, b] = style.court, u = x - a, v = y - b, w = 0.62 * (1 - (u + 1.5) / 3.2); if (u > -1.5 && u < 1.7 && abs(v) < w + 0.04 && (abs(v) > w - 0.02 || u < -1.45 || abs(((u + 1.5) / 0.62) % 1) < 0.06 || (abs(v) < 0.02 && u < 0.4))) return [N.paper, 0.5, false]; }
    if (style.gravel && max(abs(x) - X, abs(y) - Y) > -style.gravel) return [[N.stone, N.path, N.path, N.toneD][floor(chance(floor(x * 18), floor(y * 15)) * 4)], 0.5, false];
    if (style.moss && max(abs(x) - X, abs(y) - Y) > -0.2 - 0.12 * sin(x * 5 + y * 3)) return [chance(floor(x * 16), floor(y * 14)) > 0.7 ? N.leafB : M.leaf, 0.5, false];
    const [d, r] = rug(x, y);
    if (d < 0) {
      if (d > -0.06) return [N.runner, 0.5, false];
      if (r[2] === r[3]) return [floor(d * 4 + 40) % 2 ? N.runner : N.runnerB, 0.5, false];
      if (r[3] < 0.6) return [floor((x + 20) * 1.6) % 2 ? N.runner : N.runnerB, 0.5, false];
      return [d > -0.14 ? N.runnerB : d > -0.22 ? N.runner : abs(((x + 30) * 1.1) % 1 - 0.5) + abs(((y + 30) * 1.1) % 1 - 0.5) < 0.2 ? N.runner : N.runnerB, 0.5, false];
    }
    return FLOORS[style.floor](x, y);
  }

  const WALLS = {
    plain: (u, z) => (z < 0.52 ? N.skirting : M.wall),
    brick: (u, z) => { const row = floor(z / 0.1), at = ((u + 30 + (row % 2) * 0.13) / 0.26) % 1; return (z / 0.1) % 1 < 0.2 || at < 0.08 ? N.wallB : chance(floor((u + 30 + (row % 2) * 0.13) / 0.26), row) > 0.86 ? N.skirting : M.wall; },
    panels: (u, z) => { const at = ((u + 30) / 0.65) % 1, v = z < 1 ? (z - 0.1) / 0.84 : (z - 1.05) / 1.0; return at < 0.05 || abs(at - 0.525) > 0.41 !== (abs(at - 0.525) > 0.38) || abs(abs(v - 0.5) - 0.42) < 0.02 ? N.wallB : M.wall; },
    dark: (u, z) => (z < 0.52 ? N.skirting : M.wall),
    stripes: (u, z) => (z < 0.62 ? N.skirting : ((u + 30) / 0.36) % 1 < 0.5 ? N.wallB : M.wall),
    seams: (u, z) => (z > TALL - 0.32 ? N.skirting : ((u + 30) / 1.4) % 1 < 0.02 || abs(z - 1.1) < 0.014 ? N.wallB : M.wall),
    facade: (u, z) => (z < 0.42 ? N.stone : WALLS.brick(u, z)),
    timber: (u, z) => { const b = floor((u + 30) / 0.21); return z < 0.62 ? (((z / 0.12) % 1 < 0.14 || ((u + 30 + (floor(z / 0.12) % 2) * 0.12) / 0.24) % 1 < 0.07) ? N.wallB : N.skirting) : ((u + 30) / 0.21) % 1 < 0.08 || abs(z - 1.72) < 0.02 ? N.wallB : chance(b) > 0.7 ? N.toneD : M.wall; },
    blocks: (u, z) => { const row = floor(z / 0.21), at = ((u + 30 + (row % 2) * 0.22) / 0.44) % 1; return z > 0.98 && z < 1.05 ? M.trim : (z / 0.21) % 1 < 0.08 || at < 0.035 ? N.wallB : z < 0.98 ? N.skirting : M.wall; },
    // What stops the room from answering back: ridges one way and then the other. In one of them there is a window, and somebody on the other side of it.
    foam: (u, z, side) => {
      const [a, b] = style.booth, lo = 1.0, hi = 1.98;
      if (!side && u > a - 0.09 && u < b + 0.09 && z > lo - 0.09 && z < hi + 0.09) {
        if (u < a || u > b || z < lo || z > hi) return z < lo - 0.05 ? M.wood : N.bark;
        if (abs(u - (a + b) / 2) < 0.018) return N.bark;
        const man = u - (a + b) / 2 - 0.62, head = hypot(man, (z - 1.52) * 0.92);
        if (z < 1.17) return z > 1.15 ? N.steel : abs(((u + 9) * 13) % 1 - 0.5) < 0.12 ? (chance(floor((u + 9) * 13), 4) * 0.1 + 1.04 > z ? N.paper : M.ink) : N.backF;
        if (abs(hypot(man, z - 1.55) - 0.135) < 0.014 && z > 1.54) return N.steel;
        if (abs(abs(man) - 0.125) < 0.032 && abs(z - 1.51) < 0.055) return N.toneA;
        if (head < 0.112) return z > 1.57 ? N.bark : N.toneD;
        if (abs(man) < 0.06 && z < 1.45 && z > 1.36) return N.toneD;
        if (abs(man) < 0.25 - max(0, z - 1.32) * 1.6 && z < 1.4) return N.toneB;
        // the machines along the back of it. Their reels and needles are in src/meetup/hall/hall-life.js
        for (const m of [a + 0.42, a + 1.12]) if (abs(u - m) < 0.27 && z < 1.82) return max(abs(u - m) - 0.245, abs(z - 1.5) - 0.3) > 0 ? N.backE : N.backD;
        if (abs((u * 0.8 + z) % 1.4 - 0.2) < 0.03) return N.backC;
        return z > 1.86 ? N.backE : N.backF;
      }
      if (z < 0.62) return ((u + 30) / 0.16) % 1 < 0.14 ? N.bark : N.skirting;
      if (z < 0.67) return N.bark;
      const g = 0.36, i = floor((u + 30) / g), j = floor((z - 0.67) / g), p = ((u + 30) / g) % 1, q = ((z - 0.67) / g) % 1;
      if (p < 0.03 || q < 0.03) return N.wallB;
      return (((i + j) % 2 ? p : q) * 4) % 1 < 0.5 ? M.wall : N.wallB;
    },
    // Three stripes that go round every wall the bowling alley has.
    retro: (u, z) => { const v = z - 1.02 - 0.13 * sin(u * 1.15), k = floor(v / 0.115); return z < 0.5 ? N.skirting : k >= 0 && k < 4 ? [N.toneC, N.toneB, N.toneA, N.wallB][k] : M.wall; },
    // Glass, with the garden behind it.
    glazing: (u, z) => {
      const a = ((u + 30) / 0.92) % 1, frame = a < 0.075 || abs(z - 0.42) < 0.03 || abs(z - 1.45) < 0.022 || z > TALL - 0.07;
      if (z < 0.4) return WALLS.brick(u, z);
      if (frame) return M.trim;
      const tops = 1.35 + 0.28 * sin(u * 1.9) + 0.2 * sin(u * 4.3 + 1) + 0.09 * sin(u * 13), near = 0.85 + 0.2 * sin(u * 3.1 + 2) + 0.1 * sin(u * 9);
      if (abs((a * 0.92 + z * 0.7) % 1.5 - 0.7) < 0.035) return N.backA;
      if (z < near) return chance(floor(u * 13), floor(z * 13)) > 0.7 ? N.backD : N.backF;
      if (z < tops) return chance(floor(u * 11), floor(z * 11)) > 0.66 ? N.backD : N.backE;
      return band([N.backB, N.backA, N.backA, N.backB, N.backC], (z - 0.9) / (TALL - 0.8), u, z);
    },
    // The city after ten.
    skyline: (u, z) => {
      if (z < 0.48) return WALLS.brick(u, z);
      const tower = (wide, seed, low, more) => { const i = floor((u + 30) / wide), c = chance(i, seed), top = low + c * more, a = (u + 30) - i * wide; return { a, i, c, top, wide }; };
      const n = tower(0.92, 3, 0.75, 0.62), f = tower(0.55, 9, 1.15, 0.72);
      for (const [t, m, lit, step] of [[n, N.backF, 0.52, 0.13], [f, N.backE, 0.72, 0.11]]) {
        if (t.c > 0.8 && abs(t.a - t.wide / 2) < 0.014 && z < t.top + 0.24) return z > t.top + 0.2 ? N.neonA : m;
        if (z > t.top || t.a < 0.03) continue;
        const col = floor(t.a / step), row = floor(z / 0.13), on = chance(t.i * 17 + col, row + t.wide * 40);
        return t.a % step > step * 0.36 && (z / 0.13) % 1 > 0.42 && t.a < t.wide - 0.05 && z < t.top - 0.07 && on > lit ? (on > 0.95 ? N.cold : N.warm) : m;
      }
      const moon = hypot(u - 3.15, z - 2.05);
      if (moon < 0.19) return hypot(u - 3.08, z - 2.1) < 0.05 || hypot(u - 3.21, z - 1.98) < 0.035 ? N.cold : N.cap6;
      if (chance(floor(u * 22), floor(z * 22)) > 0.988) return N.backD;
      return band([N.backC, N.backC, N.backB, N.backA], (z - 1.0) / 1.5, u, z);
    },
    // The big wheel, the helter-skelter and the tops of the tents. Its lights go round in src/meetup/hall/hall-life.js.
    fairground: (u, z) => {
      const hem = 0.5 - 0.035 * abs(sin(u * 9)); if (z < hem) return z > hem - 0.03 ? N.gold : floor((u + 30) * 2.2) % 2 ? N.toneA : N.wallB;
      const [cx, cz, big] = WHEEL, r = hypot(u - cx, z - cz), a = Math.atan2(z - cz, u - cx), spoke = abs(((a / PI) * 8 + 16) % 1 - 0.5);
      if (abs(r - big) < 0.022 || abs(r - big + 0.11) < 0.012 || (r < big && r > 0.05 && spoke > 0.5 - 0.014 / r) || r < 0.07 || (z < cz && abs(abs(u - cx) - (cz - z) * 0.42) < 0.025)) return r < 0.07 ? N.gold : N.backB;
      for (let k = 0; k < 16; k++) { const b = (k / 8 + 1 / 16) * PI, x = u - cx - cos(b) * big, y = z - cz - sin(b) * big + 0.065; if (max(abs(x) - 0.05, abs(y) - 0.04) < 0) return y > 0.015 ? N.wallB : [N.cap1, N.cap2, N.cap4, N.cap3][k % 4]; }
      // the slide
      const s = u + 1.75, half = 0.36 - (z - 0.5) * 0.105; if (z < 2.05 && abs(s) < half) return abs(((z - s * 0.32) * 3.1) % 1 - 0.5) < 0.12 ? N.neonB : floor((s / half + 1) * 3) % 2 ? N.toneA : N.wallB; if (z >= 2.05 && z < 2.2 && abs(s) < 0.17) return abs(s) < 0.1 ? N.warm : N.toneB; if (z >= 2.2 && z < 2.52 && abs(s) < (2.52 - z) * 0.75) return N.toneA;
      for (const [t, wide, top, m] of [[-7.7, 1.15, 1.35, N.toneB], [-3.4, 0.95, 1.18, N.toneA], [3.35, 0.95, 1.12, N.toneB], [8.6, 1.0, 1.25, N.toneA]]) {
        const v = abs(u - t) / wide, high = 0.98 + (top - 0.98 + 0.3) * (1 - v) ** 1.6; if (v > 1) continue;
        if (abs(u - t) < 0.012 && z < high + 0.16 && z > high - 0.05) return N.gold; if (z < 0.98) return floor(v * 6 + (u > t ? 0 : 1)) % 2 ? m : N.wallB; if (z < 1.02 - 0.03 * abs(sin(u * 12))) return N.gold; if (z < high) return floor(((u - t) / max(0.1, wide * (1 - ((z - 0.98) / (top - 0.68)) ** 0.62)) + 1) * 4) % 2 ? m : N.wallB;
      }
      if (z < 0.86 + 0.09 * abs(sin(u * 2.3)) + 0.05 * sin(u * 5)) return chance(floor(u * 15), floor(z * 15)) > 0.9 ? N.warm : N.backF;
      if (z > 1.5 && chance(floor(u * 20), floor(z * 20)) > 0.985) return N.warm;
      return band([N.backA, N.backB, N.backC, N.backD, N.backD, N.backE, N.backE], (z - 0.75) / 1.7, u, z);
    },
    // The sun going into the sea, and the wheel on the front.
    seaside: (u, z) => {
      const line = 0.98, sun = 1.3;
      if (z < line) {
        const glint = chance(floor(u * 9 + sin(floor(z * 24)) * 3), floor(z * 24)), path = abs(u - sun) < 0.2 + (line - z) * 0.55;
        return path && glint > 0.42 ? (glint > 0.72 ? N.backA : N.backB) : glint > 0.93 ? N.backC : band([N.backF, N.backF, N.backE], z / line, u, z);
      }
      const far = line + 0.1 + 0.09 * sin(u * 0.9 + 2) + 0.03 * sin(u * 3.7), wheel = hypot(u + 5.6, z - 1.72), a = Math.atan2(z - 1.72, u + 5.6);
      if (abs(wheel - 0.5) < 0.022 || (wheel < 0.5 && abs(((a / PI) * 5 + 10) % 1 - 0.5) > 0.5 - 0.012 / max(0.05, wheel)) || (z < 1.72 && abs(abs(u + 5.6) - (1.72 - z) * 0.35) < 0.02)) return N.backF;
      if (u < -2.4 && z < far + 0.12 * (floor(u * 4) % 3 === 0)) return chance(floor(u * 14), floor(z * 14)) > 0.86 ? N.warm : N.backF;
      if (hypot(u - sun, z - line - 0.16) < 0.36) return N.warm;
      for (const [cx, cz, long] of [[-3.6, 2.02, 0.9], [-2.7, 1.62, 0.6], [0.5, 1.7, 0.75], [1.5, 2.16, 1.0], [3.4, 1.55, 0.7], [4.3, 1.98, 0.85], [6.9, 2.1, 0.8], [-6.9, 2.12, 0.7]]) { const a = (u - cx) / long, puff = 0.05 + 0.045 * abs(sin(u * 5 + cx)) * (1 - a * a); if (abs(a) < 1 && z > cz - 0.035 * (1 - a * a) && z < cz + puff * (1 - a * a)) return z > cz + 0.015 ? N.backB : N.backC; }
      return band([N.backA, N.backB, N.backC, N.backD, N.backD], (z - line) / (TALL - line), u, z);
    },
    // Tanks between pillars, with weed and rocks in them.
    tank: (u, z) => {
      const t = style.bays.find((b) => abs(u - b) < 1.62), lo = 0.42, hi = 2.0;
      if (t === undefined || z < lo || z > hi) return z < 0.36 ? N.skirting : M.wall;
      const v = u - t, up = (z - lo) / (hi - lo), sand = 0.07 + 0.03 * sin(u * 3.3), rock = 0.1 + 0.17 * max(0, sin(u * 2.1 + t)) * (0.7 + 0.3 * sin(u * 17));
      if (up < sand) return chance(floor(u * 20), floor(z * 20)) > 0.7 ? N.backA : N.cap6;
      if (up < rock) return chance(floor(u * 12), floor(z * 12)) > 0.75 ? N.backE : N.backF;
      for (let i = 0; i < 6; i++) { const at = -1.4 + i * 0.56 + chance(i, t) * 0.3, tall = 0.25 + 0.55 * chance(t, i), sway = 0.07 * sin(z * 5 + i * 2); if (up < tall && abs(v - at - sway) < 0.02 + 0.035 * abs(sin(z * 16 + i)) * (1 - up)) return i % 3 ? N.backE : N.neonA; }
      const ray = sin((u + z * 0.55) * 4.2) > 0.75 ? 0.17 : 0;
      return band([N.backF, N.backD, N.backC, N.backB, N.backA], up * 0.92 + ray, u, z);
    },
    // --- the eleven of late December ---
    // Wood below and the night above, going past. The lights in it are in src/meetup/hall/hall-life.js, which knows where the windows are.
    carriage: (u, z) => {
      const a = ((u + 31) / 1.55 % 1 - 0.5) * 1.55, b = 0.775 - abs(a), v = abs(z - 1.24), r = hypot(max(0, abs(a) - 0.44), max(0, v - 0.28)) - 0.12;
      if (r > 0.045) { if (z > 1.72) return z < 1.76 ? N.gold : N.toneB; if (b < 0.12 && z > 1.12 && z < 1.4) return hypot(b * 0.9, z - 1.3) < 0.075 ? N.warm : abs(z - 1.17) < 0.035 && b < 0.04 ? N.gold : M.wall; return z < 0.72 ? (z > 0.68 ? N.gold : abs(((u + 31) * 5.2) % 1 - 0.5) > 0.42 ? N.wallB : N.skirting) : b < 0.02 ? N.wallB : M.wall; }
      if (r > 0) return N.gold;
      if (abs(a) > 0.4 && z > 0.98) return abs(((abs(a) * 26) % 1) - 0.5) < 0.22 ? N.toneA : M.curtain;
      const hill = 1.12 + 0.09 * sin(u * 0.8) + 0.05 * sin(u * 2.3 + 1), near = 0.98 + 0.04 * sin(u * 1.7 + 2) + 0.025 * sin(u * 7);
      if (z < near) return N.backF; if (z < hill) return chance(floor(u * 24), floor(z * 24)) > 0.985 ? N.warm : N.backE;
      if (hypot(u - 3.3, z - 1.46) < 0.07) return N.cap6;
      return chance(floor(u * 25), floor(z * 25)) > 0.985 ? N.backA : band([N.backD, N.backC, N.backB], (z - 1.05) / 0.6, u, z);
    },
    // Leaves in front of leaves, with the sky in the gaps.
    canopy: (u, z) => {
      const clump = (g, s) => { let best = 9, id = 0; const i = floor(u / g), j = floor(z / g); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const c = chance(i + p + s, j + q), d = hypot(u - (i + p + 0.2 + 0.6 * c) * g, z - (j + q + 0.2 + 0.6 * chance(j + q, i + p + s)) * g) / g - 0.16 * c; if (d < best) { best = d; id = c; } } return [best, id]; };
      const [a, i] = clump(0.34, 3), [b, k] = clump(0.46, 11), [c] = clump(0.7, 19), bough = abs(z - 1.55 - 0.2 * sin(u * 0.9 + 1) - 0.05 * sin(u * 4)) - 0.05, speck = chance(floor(u * 17), floor(z * 17));
      if (a < 0.4 && i > 0.42) return speck > 0.7 ? N.leafB : a > 0.32 ? N.shade : M.leaf;
      if (bough < 0) return bough > -0.018 ? N.toneB : N.bark;
      if (b < 0.44 && k > 0.2) return speck > 0.78 ? N.backD : N.backE;
      return c < 0.36 - 0.16 * min(1, z / 2) + (z < 0.7 ? 0.5 : 0) ? (speck > 0.86 ? N.backE : N.backF) : band([N.backC, N.backB, N.backA, N.backA], (z - 0.4) / 2, u, z);
    },
    // Panels, and a dome that starts at head height. The gap in it is drawn by src/meetup/hall/hall-life.js, because it turns.
    dome: (u, z) => {
      if (z < 1.34) { const at = ((u + 30) / 0.72) % 1, v = (z - 0.1) / 1.1; return z > 1.27 ? N.gold : at < 0.035 || abs(max(abs(at - 0.517) - 0.38, abs(v - 0.5) - 0.42)) < 0.018 ? N.wallB : M.wall; }
      return abs(z - 1.4) < 0.03 ? N.steel : abs(((z + 0.02) / 0.42) % 1 - 0.5) > 0.475 ? N.toneD : N.toneC;
    },
    // Small tiles, black crosses to swim at, and a line where the water was.
    pooltiles: (u, z) => {
      const g = 0.145, gap = ((u + 30) / g) % 1 < 0.13 || ((z + 0.02) / g) % 1 < 0.13, lane = abs(((u + 31.25) / 2.5) % 1 - 0.5) * 2.5, dot = chance(floor((u + 30) / g), floor((z + 0.02) / g));
      if (z > TALL - 0.09) return N.stone; if (z > TALL - 0.38) return gap ? N.wallB : (floor((u + 30) / g) + floor((z + 0.02) / g)) % 2 ? N.toneB : N.toneC;
      if ((lane < 0.15 && z < 1.75) || (lane < 0.42 && z > 1.32 && z < 1.6)) return gap ? N.wallB : N.toneA;
      return gap ? N.wallB : z < 1.95 ? (dot > 0.82 ? N.toneD : dot < 0.1 ? N.skirting : M.wall) : dot > 0.9 ? N.toneD : N.skirting;
    },
    // Round logs, and the mountain. The snow that is falling and the cable car are in src/meetup/hall/hall-life.js.
    logs: (u, z, side) => {
      const wins = side ? [] : style.views, w = wins.find(([c, half]) => abs(u - c) < half + 0.09), lo = 0.95, hi = 2.12;
      if (w && z > lo - 0.09 && z < hi + 0.09) {
        const [c, half] = w, a = u - c;
        if (abs(a) > half || z < lo || z > hi || abs(a) < 0.022 || abs(z - 1.72) < 0.02) return M.trim;
        const peak = (s, base, big, f) => base + big * (0.5 + 0.32 * sin(u * f + s) + 0.18 * sin(u * f * 2.7 + s * 2)), far = peak(1.2, 1.38, 0.5, 1.25), near = peak(4, 1.08, 0.36, 1.7), snow = 1.03 + 0.05 * sin(u * 2.2);
        const pine = (() => { const i = floor(u / 0.17), d = u - (i + 0.5) * 0.17, h = 0.16 + 0.16 * chance(i, 3); return z < snow + h && abs(d) < (snow + h - z) * 0.3 * (0.75 + 0.25 * (((z * 22) % 1 + 1) % 1)); })();
        if (pine) return chance(floor(u * 24), floor(z * 24)) > 0.7 ? N.paper : N.backF; if (z < snow) return N.paper;
        if (z < near) return z > near - 0.1 + 0.04 * sin(u * 17) ? N.paper : N.backE; if (z < far) return z > far - 0.2 + 0.06 * sin(u * 13) ? N.backA : N.backD;
        return band([N.backC, N.backB, N.backB, N.backC], (z - 1.4) / 0.8, u, z);
      }
      const v = ((z + 0.01) / 0.215) % 1, row = floor((z + 0.01) / 0.215), joint = ((u + 30 + row * 1.37) / 3.1) % 1; return v < 0.09 ? N.wallB : v > 0.9 ? N.toneD : joint < 0.006 ? N.wallB : v < 0.3 ? N.skirting : chance(floor((u + 30) * 3 + sin(z * 40)), row) > 0.93 ? N.skirting : M.wall;
    },
    // Nine feet of stone.
    rampart: (u, z) => {
      const row = floor(z / 0.29), w = 0.56 + 0.2 * chance(row, 8), at = (u + 30 + chance(row) * w) / w, a = at % 1, i = floor(at), c = chance(i, row), slit = abs(((u + 29.6) / 3.0) % 1 - 0.5) * 3;
      if (z > 1.86 && z < 2.42 && (slit < 0.035 || (slit < 0.12 && abs(z - 2.16) < 0.035))) return M.ink; if (z > 1.8 && z < 2.48 && slit < 0.1) return N.stone;
      if ((z / 0.29) % 1 < 0.075 || a < 0.05) return N.wallB; if ((z < 0.35 || z > TALL - 0.62) && chance(floor(u * 13), floor(z * 13)) > 0.8) return N.leafB;
      return c > 0.8 ? N.skirting : c < 0.16 ? N.toneC : M.wall;
    },
    // Six hundred seats, from the stage.
    auditorium: (u, z) => {
      // A row of them: a back with a round top, a lighter edge along it, and the dark between two rows.
      const seat = (from, tall, wide, m) => { const v = (z - from) / tall, a = abs(((u + 30) / wide) % 1 - 0.5), top = 0.97 - (a / 0.4) ** 3 * 0.34; if (a > 0.4) return v < 0.52 && v > 0.42 ? N.toneD : N.backF; return v > top || v < 0.1 ? N.backF : v > top - 0.13 ? m[0] : v < 0.33 ? m[1] : v < 0.43 ? N.backF : a < 0.05 && v > 0.7 && v < 0.8 ? m[0] : m[1]; }, bow = 0.0022 * u * u;
      const rows = (list, m) => { for (let i = 0; i < list.length; i++) { const [from, tall, wide] = list[i]; if (z < from + tall) return abs(((u + 33.1) / 5.2) % 1 - 0.5) * 5.2 < 0.17 ? (z - from < 0.035 ? N.warm : N.toneC) : seat(from, tall, wide, m); } return N.backF; };
      const front = (lo, h) => { const v = (z - lo - bow) / h; return v < 0 || v > 1 ? null : v > 0.88 || v < 0.1 ? N.gold : abs(((u + 30) / 0.62) % 1 - 0.5) < 0.05 + 0.24 * (1 - abs(v - 0.5) * 2) && v > 0.24 && v < 0.76 ? N.gold : N.toneD; };
      if (abs(u) > 7.5) return abs(((u + 30) * 3.3) % 1 - 0.5) < 0.2 ? N.toneA : N.toneB;
      if (z < 1.13) return rows([[0, 0.29, 0.46], [0.29, 0.25, 0.41], [0.54, 0.22, 0.37], [0.76, 0.2, 0.33], [0.96, 0.17, 0.29]], [N.cap1, N.toneA, N.toneB]);
      const one = front(1.2, 0.2), two = front(1.98, 0.18); if (one ?? two) return one ?? two;
      if (z < 1.2 + bow) return abs(abs(u) - 4.4) < 0.17 ? (z > 1.02 ? N.neonD : N.warm) : N.backE; if (z < 1.9 + bow) return z < 1.4 + bow ? N.backF : rows([[1.4 + bow, 0.2, 0.31], [1.6 + bow, 0.17, 0.28], [1.77 + bow, 0.15, 0.25]], [N.toneA, N.toneB, N.toneC]);
      if (z < 2.16 + bow) return N.backE; if (z < 2.46 + bow) return rows([[2.16 + bow, 0.16, 0.25], [2.32 + bow, 0.14, 0.22]], [N.toneB, N.toneC, N.toneC]);
      return z > TALL - 0.2 - 0.06 * abs(sin(u * 3.2)) ? (z > TALL - 0.05 ? N.gold : N.toneA) : N.backE;
    },
    // Nothing but water, and whatever goes past. Islands do.
    ocean: (u, z) => {
      const line = 1.16;
      if (z < line) { const v = z / line, g = chance(floor(u * 8 + sin(floor(z * 23)) * 4), floor(z * 23)); return g > 0.955 - 0.05 * (1 - v) ? N.backA : g > 0.8 && v < 0.75 ? N.backE : band([N.backF, N.backF, N.backE, N.backE, N.backD], v, u, z); }
      for (let i = 0; i < 12; i++) { const cx = -15 + i * 2.7 + 1.4 * chance(i, 2), cz = 1.62 + 0.62 * chance(i, 6), long = 0.6 + 0.8 * chance(i, 9), a = (u - cx) / long; if (abs(a) < 1 && z > cz - 0.03 && z < cz + (0.1 + 0.08 * abs(sin(u * 4.6 + i))) * sqrt(1 - a * a)) return z > cz + 0.03 ? N.cap6 : N.backA; }
      return band([N.backA, N.backB, N.backB, N.backC, N.backC], (z - line) / (TALL - line), u, z);
    },
    hull: (u, z) => (z < 0.34 ? N.toneB : z < 0.4 ? N.gold : (abs(((u + 30) / 1.3) % 1 - 0.5) > 0.49 && z < 2.2) || abs(z - 2.2) < 0.012 ? N.wallB : M.wall),
    // Ribbed iron, with the doors open on the runway. What takes off is in src/meetup/hall/hall-life.js.
    corrugated: (u, z, side) => {
      const [a, b] = side ? [99, 99] : style.doors, high = 2.55;
      if (u > a - 0.12 && u < b + 0.12 && z < high + 0.1) {
        if (u < a || u > b || z > high) return floor((u + z + 40) * 5) % 2 ? N.cap2 : M.dark;
        const line = 1.08, mid = (a + b) / 2, d = (line - z) / line;
        if (z < line) { const half = 0.12 + d * 1.35, x = u - mid; return abs(x) < half ? (abs(abs(x) - half) < 0.03 + d * 0.03 || (abs(x) < 0.02 + d * 0.035 && (3 / (d + 0.12)) % 1 < 0.5) ? N.paper : d > 0.55 ? N.path : N.stone) : (abs(abs(x) - half - 0.08 - d * 0.1) < 0.02 && (4 / (d + 0.12)) % 1 < 0.3) ? N.warm : chance(floor(u * 16), floor(z * 20)) > 0.7 ? N.leafB : M.leaf; }
        const tower = u - b + 0.55; if ((abs(tower) < 0.055 && z < 1.66) || (abs(tower) < 0.16 && z > 1.6 && z < 1.82)) return z > 1.65 && z < 1.77 && abs(tower) < 0.14 ? N.backF : N.paper;
        if (z < line + 0.07 + 0.05 * sin(u * 2.1) + 0.03 * sin(u * 6)) return N.backE;
        for (const [cx, cz, long] of [[a + 0.9, 1.72, 0.55], [mid + 0.2, 2.2, 0.8], [b - 0.7, 2.02, 0.5]]) { const q = (u - cx) / long; if (abs(q) < 1 && z > cz - 0.03 && z < cz + (0.09 + 0.06 * abs(sin(u * 6))) * sqrt(1 - q * q)) return N.cap6; }
        return band([N.backA, N.backB, N.backB, N.backC], (z - line) / 1.5, u, z);
      }
      if (abs(((u + 30.2) / 3.2) % 1 - 0.5) > 0.475 || abs(z - 2.66) < 0.05) return N.toneB; if (z < 0.5) return z > 0.45 ? N.cap2 : N.skirting; const v = ((u + 30) * 5.2) % 1; return v < 0.24 ? N.wallB : v < 0.42 ? N.toneD : M.wall;
    },
    // Boards with somebody's name on them, and seats up to the roof.
    stands: (u, z) => {
      if (z < 0.1) return N.cap2; if (z < 0.82) { const i = floor((u + 30) / 1.9), a = ((u + 30) / 1.9 % 1 - 0.5) * 1.9; return abs(a) > 0.92 || z > 0.79 ? N.wallB : z < 0.16 ? N.paper : ADS[(i % 5 + 5) % 5](a, z - 0.46) ? N.paper : CAPS[(i * 3 % 5 + 5) % 5]; }
      if (z < 0.88) return N.cap4; if (z > 2.36) return z > 2.42 ? (abs(((u + 30) / 0.9) % 1 - 0.5) < 0.24 && z > 2.5 && z < 2.6 ? N.cold : M.wall) : N.steel;
      const row = floor((z - 0.88) / 0.185), v = ((z - 0.88) / 0.185) % 1, aisle = abs(((u + 30.6) / 3.1) % 1 - 0.5) * 3.1, a = ((u + 30) / 0.235) % 1 - 0.5; if (aisle < 0.13) return v < 0.3 ? N.toneD : N.wallB;
      const part = floor((u + 30.6) / 3.1 + 0.5) % 3; return max(abs(a) - 0.36, abs(v - 0.44) - 0.34) < 0 ? (v > 0.6 ? [N.toneA, N.toneB, N.toneC][part] : mixed(row, part)) : N.wallB;
    },
    // Tall windows between brick piers, with the morning in them.
    arches: (u, z) => {
      const a = (((u + 30.4) / 2.35) % 1 - 0.5) * 2.35, half = 0.72, r = z > 1.75 ? hypot(a, z - 1.75) : abs(a);
      if (z < 0.5) return N.stone;
      if (r > half + 0.1 || z < 0.86) return abs(z - 0.55) < 0.05 ? N.stone : WALLS.brick(u, z);
      if (r > half) return N.stone;
      if (r > half - 0.045 || z < 0.91 || abs(((a + 5) / 0.36) % 1 - 0.5) > 0.44 || abs(z - 1.75) < 0.025 || abs(((z + 0.02) / 0.42) % 1 - 0.5) > 0.465) return N.toneB;
      return band([N.backC, N.backB, N.backA, N.backA, N.backB], (z - 0.8) / 1.8 + 0.12 * sin(u * 2.1 + z * 3), u, z);
    },
  }, wall = WALLS[style.wall ?? style.side], rear = WALLS[style.back ?? style.wall], mixed = (row, part) => [N.toneA, N.toneB, N.toneC][(part + (row % 3 === 2 ? 1 : 0)) % 3], view = ['skyline', 'fairground', 'seaside', 'tank', 'glazing'].includes(style.back ?? style.wall);

  const BEYOND = {
    carriage: (v, z) => (z < 0.1 ? M.dark : abs(v) < 0.27 && z < 1.35 ? (abs(v) > 0.235 || z > 1.31 ? N.gold : z > 0.75 && abs(v) < 0.17 && z < 1.22 ? N.warm : N.skirting) : N.wallB),
    street: (v, z) => (z < 0.5 ? (z < 0.06 ? N.stone : abs(z - 0.27) < 0.03 && ((v + 9) * 1.4) % 1 < 0.5 ? N.backA : chance(floor(v * 12), floor(z * 30)) > 0.9 ? N.warm : N.backF) : max(abs(v + 0.75) - 0.09, z - 1.72) < 0 && z > 1.5 ? N.warm : abs(v + 0.75) < 0.02 && z < 1.6 ? M.dark : z < 1.45 + 0.42 * max(0, 1 - abs(v - 0.35) * 1.4) && v > -0.55 ? (abs(((v + 9) / 0.52) % 1 - 0.5) < 0.22 && ((z > 0.95 && z < 1.25)) ? (floor((v + 9) / 0.52) % 2 ? N.warm : N.backC) : N.backE) : band([N.backD, N.backC, N.backB], (z - 0.6) / 1.4, v, z)),
    sky: (v, z) => (abs(abs(v) - 0.3) < 0.03 || (abs(v) < 0.3 && (z / 0.27) % 1 < 0.17) ? N.paper : z < 0.45 + 0.1 * sin(v * 12) ? N.backE : band([N.backB, N.backA, N.backA], z / 1.4, v, z)),
    stairs: (v, z) => { const k = floor(z / 0.2), e = (z / 0.2) % 1; return abs(abs(v) - 0.5) < 0.025 && z > 0.5 ? N.steel : e > 0.86 ? N.toneA : e > 0.5 ? N.stone : k % 2 ? N.skirting : M.wall; },
    hills: (v, z) => { const tree = 0.62 + 0.1 * sin(v * 9) + 0.06 * sin(v * 23), far = 0.95 + 0.16 * sin(v * 3 + 1); return abs(v) < 0.18 + (0.6 - z) * 0.4 && z < 0.6 ? N.path : z < tree ? N.shade : z < far ? N.backE : band([N.backA, N.backB, N.backC], (z - 0.8) / 1.1, v, z); },
    apron: (v, z) => (z < 0.75 ? (abs(z - 0.3) < 0.02 || abs(z - 0.6) < 0.012 ? N.cap2 : N.stone) : z < 0.86 ? N.leafB : z < 0.96 + 0.05 * sin(v * 5) ? N.backE : band([N.backA, N.backB, N.backC], (z - 0.9) / 1.5, v, z)),
  }, past = style.beyond ? BEYOND[style.beyond] : () => N.night;
  /** What a wall that goes round is painted with. The left one has its own paint if it is straight. */
  const paint = (u, y, z) => (u < -X && !shape.corners[0] ? wall(y, z) : rear(u, z));
  /** How far a place is into the near half of a bent wall, which is left out so that you can see in. */
  const nearHalf = (x, y) => { const q = shape.corner(x, y); if (!q) return y > 0 ? -9 : x > 0 ? 9 : (X + x - Y - y) * 0.7; const a = x - max(q - X, min(X - q, x)), b = y - max(q - Y, min(Y - q, y)); return (a * C[0] + b * C[1]) / hypot(C[0], C[1]); };
  const notch = (u, z) => (style.crenel ? max(abs(((u + 30) / 0.86) % 1 - 0.5) * 0.86 - 0.17, TALL - 0.27 - z) : 9);
  const slab_ = (x0, y0, x1, y1, m) => group(x0, y0, 0, x1, y1, TALL + 0.02, (x, y, z) => add(box(x - (x0 + x1) / 2, y - (y0 + y1) / 2, z - TALL / 2, (x1 - x0) / 2, (y1 - y0) / 2, TALL / 2), z > TALL - 0.012 ? M.plinth : m(x, y, z)));
  const RAIL = { rail: [[0.32, 0.018], [0.56, 0.018], [0.78, 0.024]], rope: [[0.36, 0.022], [0.66, 0.026]] }[style.edge];
  /** A floor with round corners or a corner missing, and the walls round it. */
  const shaped = () => [
    group(-X - 0.1, -Y - 0.1, -0.2, X + 0.1, Y + 0.1, 0.02, (x, y, z) => add(max(shape.past(x, y) - 0.03, abs(z + 0.09) - 0.09), z <= -0.012 ? M.plinth : M.floor)),
    ...(bent ? [group(-X - 0.1, -Y - 0.1, 0, X + 0.1, Y + 0.1, TALL + 0.02, (x, y, z) => {
      const f = shape.past(x, y); if (f < -0.35) { add(-f - 0.25, 0); return; }
      const u = shape.wallOf(x, y), near = nearHalf(x, y), hole = x < 0 ? min(GH - abs(y - DOOR.y), GT - z, -x - X * 0.6) : -9;
      const top = style.back === 'canopy' ? TALL - 0.1 - 0.1 * abs(sin(u * 4.1 + sin(u * 1.7) * 2)) - 0.07 * abs(sin(u * 9.7)) : TALL;
      add(max(abs(f - 0.03) - 0.03, z - top, near, hole), z > top - 0.012 || f > 0.012 || near > -0.006 ? M.plinth : paint(u, y, z));
      if (!RAIL || (u < -X && !shape.corners[0])) return;
      const step = style.edge === 'rope' ? 0.8 : 0.94, at = u - round(u / step) * step, gap = x < 0 ? min(GH + 0.06 - abs(y - DOOR.y), -x - X * 0.6) : -9;
      for (const [h, r] of RAIL) add(max(hypot(f + 0.1, z - h + (style.edge === 'rope' ? 0.05 * (1 - (at / 0.4) ** 2) : 0)) - r, near, gap), style.edge === 'rope' ? N.cap6 : M.white);
      add(max(hypot(at, f + 0.1) - (style.edge === 'rope' ? 0.045 : 0.03), z - 0.84, near, gap), style.edge === 'rope' ? N.bark : M.white);
    })] : [slab_(CX - 0.06, Y, X, Y + 0.06, (x, y, z) => (y > Y + 0.01 || x > X - 0.006 ? M.plinth : rear(x, z))), slab_(CX - 0.06, CY, CX, Y, (x, y, z) => (x < CX - 0.01 ? M.plinth : wall(y, z, true))), slab_(-X - 0.06, CY, CX, CY + 0.06, (x, y, z) => (y > CY + 0.01 ? M.plinth : rear(x, z)))]),
  ];

  const shell = [
    ...(shape.plain ? [
    group(-X - 0.1, -Y - 0.02, -0.2, X + 0.02, Y + 0.1, 0.02, (x, y, z) => add(box(x + 0.03, y - 0.03, z + 0.09, X + 0.03, Y + 0.03, 0.09, 0.012), z <= -0.012 ? M.plinth : M.floor)),
    group(-X - 0.1, Y - 0.05, 0, X + 0.02, Y + 0.1, TALL + 0.02, (x, y, z) => {
      add(max(box(x + 0.03, y - Y - 0.03, z - TALL / 2, X + 0.03, 0.03, TALL / 2), -notch(x, z)), z > TALL - 0.012 || y > Y + 0.01 || x > X - 0.006 ? M.plinth : rear(x, z));
      if (style.trim !== false) for (const [h, t] of outside ? [[0.44, 0.03]] : view ? [[0.05, 0.05]] : [[0.53, 0.018], [0.05, 0.05]]) if (!['arches', 'seaside', 'fairground'].includes(style.back)) add(box(x, y - Y + 0.008, z - h, X, 0.012, t, 0.004), outside ? N.stone : M.trim);
    })] : shaped()),
    // Outside there is something lower than a wall on the left, with a gap where you come in.
    ...(bent ? [] : style.edge && openAir ? [group(-X - 0.1, -Y - 0.02, 0, -X + 0.4, Y, 0.95, (x, y, z) => {
      const gap = abs(y - DOOR.y) - DOOR.half - 0.06, a = x + X - 0.08;
      if (style.edge === 'parapet') { add(max(box(a, y, z - 0.24, 0.07, Y - 0.01, 0.24, 0.006), -gap), wall(y, z)); add(max(box(a, y, z - 0.49, 0.11, Y - 0.01, 0.025, 0.01), -gap + 0.02), N.stone); return; }
      const near = -Y + 0.06 + round((y + Y - 0.06) / 0.92) * 0.92;
      for (const h of [0.32, 0.56, 0.78]) add(max(box(a, y, z - h, 0.018, Y - 0.02, 0.018, 0.006), -gap), M.white);
      if (abs(near - DOOR.y) > DOOR.half + 0.1) add(box(a, y - near, z - 0.42, 0.03, 0.03, 0.42, 0.008), M.white);
      add(box(a, abs(y - DOOR.y) - DOOR.half - 0.08, z - 0.45, 0.045, 0.045, 0.45, 0.012), M.white); add(ball(a, abs(y - DOOR.y) - DOOR.half - 0.08, z - 0.9, 0.05), N.gold);
    }), ...(style.back === 'seaside' ? [group(-X, Y - 0.2, 0, X, Y, 0.95, (x, y, z) => {
      const near = -X + 0.06 + round((x + X - 0.06) / 0.94) * 0.94, b = y - Y + 0.1;
      for (const h of [0.32, 0.56, 0.78]) add(box(x, b, z - h, X, 0.018, 0.018, 0.006), M.white);
      add(box(x - near, b, z - 0.42, 0.03, 0.03, 0.42, 0.008), M.white);
    })] : [])] : openAir ? [group(-X - 0.1, -Y - 0.02, 0, -X + 0.4, Y, 0.72, (x, y, z) => {
      const gap = abs(y - DOOR.y) - DOOR.half - 0.12, lump = 0.03 * sin(y * 23) * sin(z * 19 + x * 11);
      add(max(box(x + X - 0.14, y, z - 0.3, 0.17, Y - 0.02, 0.3, 0.08) + lump, -gap) * 0.75, chance(floor(y * 13), floor(z * 13) + floor(x * 11)) > 0.7 ? N.leafB : M.leaf);
      add(box(x + X - 0.14, abs(y - DOOR.y) - DOOR.half - 0.09, z - 0.36, 0.09, 0.09, 0.36, 0.015), z > 0.62 ? N.stone : M.wall);
    })] : [group(-X - 0.1, -Y - 0.02, 0, -X + 0.06, CY + 0.02, TALL + 0.02, (x, y, z) => {
      let hole = min(max(abs(y - DOOR.y) - GH, z - GT), notch(y, z));
      for (const w of windows) hole = min(hole, max(abs(y - w.y) - PW, abs(z - w.z) - PH));
      add(max(box(x + X + 0.03, y - (CY - Y) / 2, z - TALL / 2, 0.03, (CY + Y) / 2, TALL / 2), -hole), z > TALL - 0.012 || y < -Y + 0.006 ? M.plinth : wall(y, z, true));
      const clear = abs(y - DOOR.y) - GH - 0.06;
      if (style.trim !== false) for (const [h, t] of [[0.53, 0.018], [0.05, 0.05]]) add(max(box(x + X - 0.008, y - (CY - Y) / 2, z - h, 0.012, (CY + Y) / 2, t, 0.004), -clear), M.trim);
    })]),
    ...(openAir && !bent ? [] : [
    // the door, its frame, and the evening outside
    group(-X - 0.1, DOOR.y - (style.beyond ? GH + 0.06 : 0.5), 0, -X + (style.beyond ? 0.12 : 0.08), DOOR.y + (style.beyond ? GH + 0.06 : 0.5), GT + (style.beyond ? 0.24 : 0.1), (x, y, z) => {
      const v = y - DOOR.y;
      add(box(x + X + 0.07, v, z - GT / 2, 0.006, GH, GT / 2), past(v, z));
      add(max(box(x + X, v, z - GT / 2, 0.035, GH + 0.06, GT / 2 + 0.06, 0.006), -max(abs(v) - GH, z - GT)), M.trim);
      if (style.beyond === 'street' || style.beyond === 'apron') { add(max(hypot(x + X - 0.02, z - GT - 0.1) - 0.1, abs(v) - GH), abs(((Math.atan2(z - GT - 0.1, x + X - 0.02) + 7) * 2.6) % 1 - 0.5) < 0.16 ? M.dark : N.steel); }
      if (style.edge === 'keep') { const bar = min(abs(((v + 9) / 0.25) % 1 - 0.5) * 0.25 - 0.018, abs(z - GT + 0.12) - 0.018); add(max(bar, abs(x + X - 0.01) - 0.018, GT - 0.42 + abs(((v + 9) / 0.25) % 1 - 0.5) * -0.12 - z, abs(v) - GH, z - GT), M.dark); }
    })]),
    ...windows.map((w) => group(-X - 0.1, w.y - PW - 0.2, w.z - PH - 0.08, -X + 0.1, w.y + PW + 0.2, w.z + PH + 0.12, (x, y, z) => {
      const a = x + X, u = y - w.y, v = z - w.z;
      add(box(a + 0.045, u, v, 0.004, PW, PH), M.sky);
      add(max(box(a - 0.004, u, v, 0.022, PW + 0.04, PH + 0.04, 0.005), -max(abs(u) - PW, abs(v) - PH)), M.trim);
      add(min(box(a + 0.02, u, v, 0.014, 0.014, PH), box(a + 0.02, u, v - 0.06, 0.014, PW, 0.014)), M.trim);
      for (const s of [-1, 1]) { const c = u - s * (PW + 0.08); add(box(a - 0.045 - 0.014 * sin(c * 60), c, v - 0.02, 0.016, 0.1, PH + 0.08, 0.012) * 0.7, M.curtain); }
    })),
  ];

  /** A sign on the back wall, in the make asked for. */
  const sign = ([text, sx, sz, wide, make]) => {
    const on = words(text, wide), w = wide / 2 + 0.16, h = on.tall / 2 + 0.1;
    return group(sx - w - 0.05, Y - 0.1, sz - h - 0.05, sx + w + 0.05, Y, TALL, (x, y, z) => {
      const u = x - sx, v = z - sz, ink = on(u, v), rim = abs(u) > w - 0.05 || abs(v) > h - 0.045;
      if (make === 'gold') { if (ink) add(box(u, y - Y + 0.025, v, w, 0.02, h), N.gold); return; }
      if (make === 'neon') { add(box(u, y - Y + 0.02, v, w, 0.015, h, 0.004), ink ? N.neonA : rim ? N.neonB : M.ink); return; }
      if (make === 'cloth') { add(box(u, y - Y + 0.05 + 0.012 * sin(x * 9), v, w, 0.012, h, 0.004) * 0.8, ink || rim ? N.signB : N.signA); return; }
      add(box(u, y - Y + 0.025, v, w, 0.02, h, 0.006), ink || rim ? N.signB : N.signA);
      for (const s of [-1, 1]) if (v > h) add(box(u - s * (w - 0.35), y - Y + 0.02, z - TALL, 0.008, 0.008, TALL - sz - h), M.wire);
    });
  };
  const string = (n, at, half, put) => { const w = (2 * half) / n, i = max(0, min(n - 1, floor((at + half) / w))), u = ((at + half) / w - i) * 2 - 1; return put(TALL - 0.05 - 0.1 * (1 - u * u)); };
  const dip = (n, a, half) => string(n, a, half, (z) => z);

  const dressing = [
    sign(style.sign), ...(style.second ? [sign(style.second)] : []),
    // a sunburst with a keycap on it, and a big heart
    ...(style.posters ?? []).map((px, kind) => group(px - 0.3, Y - 0.03, 0.88, px + 0.3, Y, 1.68, (x, y, z) => {
      const u = (x - px) / 0.27, v = (z - 1.28) / 0.36, ray = floor((Math.atan2(v * 1.3, u) / PI) * 7 + 14) % 2;
      const heart = (u * u * 2.2 + (v * 1.3 - 0.02 - sqrt(abs(u)) * 0.55) ** 2) < 0.4, cap = max(abs(u) - 0.5 + max(0, v) * 0.22, abs(v) - 0.4) < 0, top = max(abs(u) - 0.3, abs(v - 0.08) - 0.22) < 0;
      add(box(x - px, y - Y + 0.006, z - 1.28, 0.27, 0.008, 0.36, 0.003), abs(u) > 0.93 || abs(v) > 0.95 ? M.white : kind % 2 ? (heart ? M.accent : ray ? M.posterB : M.posterA) : top ? M.alpha : cap ? M.posterC : ray ? M.posterA : M.posterB);
    })),
    // what there is to drink, in chalk
    ...(style.chalk ?? []).map((cx, i) => { const lines = [['LATTE', 'MOCHA'], ['DRIP', 'DECAF'], ['TEA', 'CAKE']][i].map((t) => words(t, 0.115 * t.length)); return group(cx - 0.45, Y - 0.04, 0.98, cx + 0.45, Y, 1.58, (x, y, z) => { const u = x - cx, v = z - 1.28; add(box(u, y - Y + 0.015, v, 0.42, 0.014, 0.27, 0.004), max(abs(u) - 0.385, abs(v) - 0.235) > 0 ? M.wood : lines[0](u, v - 0.11) || lines[1](u, v + 0.11) ? N.chalk : M.ink); }); }),
    ...(style.fairy ? [group(-X, Y - 0.05, TALL - 0.24, X, Y, TALL, (x, y, z) => {
      const n = round(X * 2.4);
      add(hypot(z - dip(n, x, X), y - Y + 0.012) * 0.8 - 0.006, M.wire);
      const b = -X + (floor((x + X) / 0.19) + 0.5) * 0.19;
      add(egg(x - b, y - Y + 0.025, z - dip(n, b, X) + 0.03, 0.022, 0.022, 0.028) * 0.8, M.fairy);
    }), group(-X, -Y, TALL - 0.24, -X + 0.05, Y, TALL, (x, y, z) => {
      const n = round(Y * 2.4);
      add(hypot(z - dip(n, y, Y), x + X - 0.012) * 0.8 - 0.006, M.wire);
      const b = -Y + (floor((y + Y) / 0.19) + 0.5) * 0.19;
      add(egg(x + X - 0.025, y - b, z - dip(n, b, Y) + 0.03, 0.022, 0.022, 0.028) * 0.8, M.fairy);
    })] : []),
    // tubes of light round the top of the arcade
    ...(style.neon ? [0, 1].flatMap((k) => { const h = TALL - 0.1 - k * 0.09, m = [N.neonA, N.neonB][k]; return [group(-X, Y - 0.05, h - 0.03, X, Y, h + 0.03, (x, y, z) => add(box(x, y - Y + 0.02, z - h, X, 0.015, 0.018, 0.006), m)), group(-X, -Y, h - 0.03, -X + 0.05, Y, h + 0.03, (x, y, z) => add(box(x + X - 0.02, y, z - h, 0.015, Y, 0.018, 0.006), m))]; }) : []),
    // records in their sleeves
    ...(style.sleeves ?? []).map(([a, b, low]) => group(a, Y - 0.05, low - 0.02, b, Y, low + 0.6, (x, y, z) => {
      const n = floor((b - a) / 0.31), i = max(0, min(n - 1, floor((x - a) / 0.31))), k = z > low + 0.29 ? 1 : 0, u = x - a - (i + 0.5) * 0.31, v = z - low - 0.135 - k * 0.3, c = chance(i * 3 + a, k * 5 + 1), r = hypot(u, v), m = CAPS[floor(c * 47) % 6], q = [M.ink, N.paper, N.cap4, N.cap5][floor(c * 91) % 4];
      add(box(u, y - Y + 0.016, v, 0.128, 0.012, 0.128, 0.003), floor(c * 173) % 5 === 0 ? (r < 0.08 ? m : q) : floor(c * 173) % 5 === 1 ? (floor((u + v + 1) * 22) % 2 ? m : q) : floor(c * 173) % 5 === 2 ? (v < 0.05 * sin(u * 25) ? m : q) : floor(c * 173) % 5 === 3 ? (abs(u) + abs(v) < 0.09 ? q : m) : abs(v - 0.07) < 0.02 || abs(v + 0.05) < 0.045 && abs(u) < 0.07 ? q : m);
    })),
    // every tool, where it belongs
    ...(style.pegs ?? []).map(([a, b, high]) => group(a - 0.03, Y - 0.09, high - 0.42, b + 0.03, Y, high + 0.42, (x, y, z) => {
      const mid = (a + b) / 2, half = (b - a) / 2, v = z - high, f = y - Y, n = floor((b - a) / 0.3), i = max(0, min(n - 1, floor((x - a) / 0.3))), k = v > 0 ? 1 : 0, u = x - a - (i + 0.5) * 0.3, w = v - (k ? 0.19 : -0.19), c = floor(chance(i * 3 + a, k * 7) * 6);
      add(box(x - mid, f + 0.015, v, half, 0.014, 0.4, 0.004), max(abs(x - mid) - half + 0.03, abs(v) - 0.37) > 0 ? M.wood : abs(((x + 9) * 11) % 1 - 0.5) < 0.14 && abs(((z + 9) * 11) % 1 - 0.5) < 0.14 ? M.dark : M.card);
      const g = f + 0.05;
      if (c === 0) { add(limb(u, g, w, [0, 0, -0.13], [0, 0, 0.06], 0.017), N.cap1); add(box(u, g, w - 0.09, 0.065, 0.018, 0.025, 0.006), N.steel); }
      else if (c === 1) { add(limb(u, g, w, [0, 0, -0.1], [0, 0, 0.08], 0.018), N.steel); add(max(hypot(u, w - 0.1) - 0.05, abs(g) - 0.014, -(hypot(u, w - 0.13) - 0.026)), N.steel); }
      else if (c === 2) { add(limb(u, g, w, [0, 0, 0.0], [0, 0, 0.13], 0.024), N.cap2); add(limb(u, g, w, [0, 0, 0], [0, 0, -0.13], 0.01), N.steel); }
      else if (c === 3) { for (const s of [-1, 1]) add(limb(u, g, w, [s * 0.05, 0, -0.13], [-s * 0.012, 0, 0.06], 0.014), N.cap4); add(ball(u, g, w - 0.08, 0.03), N.steel); }
      else if (c === 4) add(max(abs(hypot(u, w) - 0.075) - 0.028, abs(g) - 0.02), [N.cap2, N.cap5, M.white][i % 3]);
      else { add(box(u, g, w + 0.03, 0.09, 0.012, 0.045, 0.004), abs(((u + 1) * 40) % 1 - 0.5) < 0.2 && w < -0.05 ? M.dark : N.steel); add(box(u - 0.06, g, w - 0.05, 0.03, 0.02, 0.05, 0.012), N.cap3); }
    })),
    // every colour there is, and some that there shouldn't be
    ...(style.bottles ?? []).map(([a, b, low]) => group(a - 0.05, Y - 0.24, low - 0.05, b + 0.05, Y, low + 0.72, (x, y, z) => {
      const mid = (a + b) / 2, half = (b - a) / 2, k = z > low + 0.33 ? 1 : 0, at = low + k * 0.36, n = floor((b - a) / 0.15), i = max(0, min(n - 1, floor((x - a) / 0.15))), u = x - a - (i + 0.5) * 0.15, v = y - Y + 0.12, c = chance(i * 3, k + 2), h = 0.07 + 0.05 * c, m = [N.cap1, N.cap2, N.cap3, N.cap4, N.cap5, N.cap6, N.toneA, N.toneC][floor(c * 97) % 8];
      for (const s of [0, 1]) add(box(x - mid, v, z - low - s * 0.36 + 0.015, half, 0.11, 0.015, 0.004), M.wood); for (const s of [-1, 1]) add(box(x - mid - s * (half - 0.2), y - Y + 0.03, z - low - 0.12, 0.014, 0.025, 0.16), M.dark);
      if (c < 0.06) return;
      if (c > 0.55) { add(post(u, v, z - at - h, 0.052, h, 0.012), abs(z - at - h) < 0.022 ? N.paper : m); add(post(u, v, z - at - 2 * h - 0.02, 0.024, 0.022), M.dark); }
      else { add(post(u, v, z - at - 0.055, 0.058, 0.055, 0.008), m); add(post(u, v, z - at - 0.12, 0.06, 0.014, 0.004), M.white); }
    })),
    // letters for everybody, by street
    ...(style.holes ?? []).map(([a, b, low, rows]) => group(a - 0.05, Y - 0.2, low - 0.05, b + 0.05, Y, low + rows * 0.26 + 0.05, (x, y, z) => {
      const mid = (a + b) / 2, half = (b - a) / 2, n = round((b - a) / 0.27), w = (2 * half) / n, i = max(0, min(n - 1, floor((x - a) / w))), k = max(0, min(rows - 1, floor((z - low) / 0.26))), u = x - a - (i + 0.5) * w, v = z - low - (k + 0.5) * 0.26, f = y - Y, c = chance(i * 3 + a, k * 5 + 2);
      add(box(x - mid, f + 0.02, z - low - rows * 0.13, half, 0.015, rows * 0.13), N.bark); add(max(box(x - mid, f + 0.09, z - low - rows * 0.13, half + 0.02, 0.085, rows * 0.13 + 0.02, 0.004), min(w / 2 - abs(u), 0.13 - abs(v)) - 0.013) * 0.9, M.wood);
      if (c < 0.16) return; const m = floor(c * 5); for (let j = 0; j < 1 + m; j++) add(box(...spin(u + w * 0.3 - j * 0.042, v + 0.02 + 0.02 * chance(j, i), (chance(i, j + k) - 0.5) * 0.24).slice(0, 1), f + 0.085, v + 0.03 + 0.03 * chance(j, i + k), 0.013, 0.06, 0.075, 0.002), chance(i + j, k) > 0.72 ? CAPS[floor(chance(j, i * k) * 5)] : j % 2 ? N.paper : M.white);
    })),
    // and landings along the wall, for whoever lives here
    ...(style.perches ?? []).map(([cx, high, half, who]) => group(cx - half - 0.05, Y - 0.32, high - 0.16, cx + half + 0.05, Y, high + 0.42, (x, y, z) => {
      const u = x - cx, f = y - Y + 0.15; add(box(u, f, z - high + 0.02, half, 0.14, 0.02, 0.01), M.wood); add(box(u, f, z - high - 0.004, half - 0.03, 0.12, 0.008, 0.004), N.toneC); for (const s of [-1, 1]) add(limb(u, y - Y, z - high, [s * (half - 0.1), -0.22, -0.03], [s * (half - 0.1), -0.02, -0.14], 0.014), N.bark);
      if (COATS[who]) kitty(u, f, z - high - 0.01, ...COATS[who], who !== 'black', who === 'ginger');
    })),
    ...(style.onair ? [group(style.onair[0] - 0.62, Y - 0.16, style.onair[1] - 0.2, style.onair[0] + 0.62, Y, style.onair[1] + 0.2, (x, y, z) => { const u = x - style.onair[0], v = z - style.onair[1]; add(box(u, y - Y + 0.06, v, 0.58, 0.055, 0.15, 0.015), max(abs(u) - 0.54, abs(v) - 0.11) > 0 ? M.dark : ONAIR(u, v) ? N.paper : N.neonA); })] : []),
    // what there is tonight, one dish to a strip
    ...(style.strips ?? []).map(([a, b, low]) => group(a, Y - 0.05, low - 0.02, b, Y, low + 0.46, (x, y, z) => { const n = floor((b - a) / 0.2), i = max(0, min(n - 1, floor((x - a) / 0.2))), u = x - a - (i + 0.5) * 0.2, long = 0.3 + 0.12 * chance(i, 2), v = z - low - 0.44 + long / 2; add(box(u, y - Y + 0.018, v, 0.07, 0.008, long / 2, 0.002), abs(v) < long / 2 - 0.035 && abs(u) < 0.04 && chance(floor(u * 30 + 9), floor(z * 26) + i * 9) > 0.42 ? M.ink : i % 4 === 1 ? N.cap2 : N.paper); })),
    ...(style.lanterns ? [group(style.lanterns[0], Y - 0.3, TALL - 0.55, style.lanterns[1], Y, TALL, (x, y, z) => { const [a, b] = style.lanterns, n = round((b - a) / 0.62), i = max(0, min(n - 1, floor(((x - a) / (b - a)) * n))), u = x - a - ((i + 0.5) * (b - a)) / n, v = y - Y + 0.15, w = z - TALL + 0.32; add(egg(u, v, w, 0.12, 0.12, 0.15) * 0.8, abs(((w + 5) * 24) % 1 - 0.5) > 0.36 ? N.toneA : N.neonA); for (const s of [-1, 1]) add(post(u, v, w - s * 0.145, 0.055, 0.018), M.ink); add(post(u, v, w - 0.23, 0.008, 0.08), M.wire); add(post(u, v, w + 0.2, 0.012, 0.04), N.gold); })] : []),
    // under glass, with a pin through each
    ...(style.frames ?? []).map(([a, b, high]) => group(a, Y - 0.06, high - 0.36, b, Y, high + 0.36, (x, y, z) => {
      const n = round((b - a) / 0.62), i = max(0, min(n - 1, floor(((x - a) / (b - a)) * n))), u = x - a - ((i + 0.5) * (b - a)) / n, v = z - high, m = CAPS[(i * 2 + abs(floor(a * 3))) % 5], w = abs(u), r = hypot(u, v), wing = hypot((w - 0.1) * 1.05, (v - 0.07) * 1.1) < 0.092 || hypot((w - 0.075) * 1.2, (v + 0.08) * 1.1) < 0.066;
      add(box(u, y - Y + 0.02, v, 0.26, 0.018, 0.32, 0.004), max(w - 0.225, abs(v) - 0.285) > 0 ? N.gold : i % 2 ? (r < 0.17 && abs((r * 15 + Math.atan2(v, u) / (2 * PI) + 4) % 1 - 0.5) > 0.15 ? N.bone : N.toneB) : w < 0.012 && abs(v) < 0.12 ? M.ink : wing ? (hypot(w - 0.1, v - 0.07) < 0.03 ? N.paper : m) : N.cap6);
    })),
    ...(style.clock ? [group(style.clock[0] - style.clock[2] - 0.05, Y - 0.12, style.clock[1] - style.clock[2] - 0.05, style.clock[0] + style.clock[2] + 0.05, Y, style.clock[1] + style.clock[2] + 0.05, (x, y, z) => {
      const [cx, cz, big] = style.clock, u = x - cx, v = z - cz, r = hypot(u, v), hand = (t, l) => { const a = u * sin(t) + v * cos(t); return a > -0.04 && a < l && abs(u * cos(t) - v * sin(t)) < 0.02; };
      add(max(r - big, abs(y - Y + 0.05) - 0.045), r > big - 0.05 ? N.gold : hand(5.95, big * 0.72) || hand(3.98, big * 0.48) || r < 0.03 || (r > big * 0.68 && abs(((Math.atan2(v, u) + 7) * 1.91) % 1 - 0.5) > 0.42) ? M.ink : N.warm);
    })] : []),
    ...(style.board ? [group(style.board[0] - 1.2, Y - 0.12, style.board[1] - 0.44, style.board[0] + 1.2, Y, style.board[1] + 0.44, (x, y, z) => { const u = x - style.board[0], v = z - style.board[1], k = v > 0.12 ? 0 : v > -0.12 ? 1 : 2; add(box(u, y - Y + 0.05, v, 1.17, 0.045, 0.42, 0.01), max(abs(u) - 1.12, abs(v) - 0.37) > 0 ? N.steel : TRAINS[k](u, v - 0.24 + k * 0.24) ? [N.neonC, N.neonC, N.neonD][k] : M.ink); })] : []),
    ...(style.racks ?? []).map(([a, b]) => group(a - 0.05, Y - 0.34, 1.68, b + 0.05, Y, 2.16, (x, y, z) => {
      const f = y - Y, mid = (a + b) / 2, half = (b - a) / 2; for (const d of [-0.06, -0.17, -0.28]) add(max(hypot(f - d, z - 1.76) - 0.012, abs(x - mid) - half), N.gold); add(max(hypot(f + 0.3, z - 1.85) - 0.012, abs(x - mid) - half), N.gold); add(box(abs(x - mid) - half + 0.02, f + 0.15, z - 1.78, 0.014, 0.16, 0.03), N.gold);
      const n = floor((b - a) / 0.44), i = max(0, min(n - 1, floor((x - a) / 0.44))), u = x - a - (i + 0.5) * 0.44, c = chance(i, a), tall = 0.1 + 0.06 * c; if (c > 0.22) { add(box(u, f + 0.16, z - 1.775 - tall, 0.14 + 0.05 * c, 0.11, tall, c > 0.6 ? 0.05 : 0.015), abs(abs(u) - 0.08) < 0.014 ? N.toneB : [M.wood, N.cap1, N.cap4, N.toneD, N.cap3][floor(c * 31) % 5]); add(hypot(hypot(u, z - 1.775 - tall * 2) - 0.04, f + 0.16) - 0.011, N.toneB); }
    })),
    ...(style.plates ?? []).map(([cx, high, text], i) => { const on = words(text, 0.62); return group(cx - 0.46, Y - 0.05, high - 0.2, cx + 0.46, Y, high + 0.2, (x, y, z) => { const [u, v] = spin(x - cx, z - high, [0.05, -0.07, 0.03][i % 3]); add(box(u, y - Y + 0.018, v, 0.41, 0.012, 0.135, 0.006), on(u, v) ? M.ink : max(abs(u) - 0.385, abs(v) - 0.112) > 0 ? M.ink : i % 2 ? N.cap2 : N.paper); }); }),
    ...(style.banners ?? []).map((cx, i) => group(cx - 0.42, Y - 0.14, 0.8, cx + 0.42, Y, TALL - 0.3, (x, y, z) => { const u = x - cx, v = z - 1.72, top = TALL - 0.42, tail = 1.05 + abs(abs(u) - 0.17) * -0.5 + 0.09, m = [N.toneB, N.cloth2][i % 2]; add(max(box(u, y - Y + 0.05 + 0.012 * sin(z * 7 + u * 5), z - (top + 0.9) / 2, 0.34, 0.012, (top - 0.9) / 2, 0.004), tail - z) * 0.8, abs(u) > 0.3 ? N.gold : max(abs(u) - 0.17 + v * 0.28, abs(v) - 0.15) < 0 ? (max(abs(u) - 0.1, abs(v - 0.03) - 0.08) < 0 ? N.gold : N.paper) : u > 0 === z > 1.72 ? m : N.cart); add(max(hypot(y - Y + 0.05, z - top) - 0.02, abs(u) - 0.38), N.gold); })),
    ...(style.curtains ?? []).map(([cx, half]) => group(cx - half, Y - 0.24, 0, cx + half, Y, TALL, (x, y, z) => { const u = x - cx, tie = 1 - 0.3 * Math.exp(-(((z - 1.05) / 0.3) ** 2)); add(box(u, y - Y + 0.1 + 0.035 * sin(x * 26), z - TALL / 2, half * tie - 0.02, 0.03, TALL / 2 - 0.01, 0.02) * 0.6, abs(z - 1.05) < 0.05 ? N.gold : z < 0.09 ? N.gold : sin(x * 26) > 0.1 ? N.cap1 : N.toneA); })),
    // the lights along the front of the stage, which is at the back of this picture
    ...(style.foots ? [group(style.foots[0], Y - 0.26, 0, style.foots[1], Y, 0.24, (x, y, z) => { const [a, b] = style.foots, i = max(0, min(floor((b - a) / 0.5) - 1, floor((x - a) / 0.5))), u = x - a - (i + 0.5) * 0.5, v = y - Y + 0.13; add(max(len(u, v, z) - 0.13, -v - 0.005) * 0.9, N.gold); add(ball(u, v + 0.02, z - 0.05, 0.045), M.bulb); add(box(x - (a + b) / 2, y - Y + 0.13, z - 0.015, (b - a) / 2, 0.12, 0.015), M.dark); })] : []),
    ...(style.score ? [group(style.score[0] - 0.95, Y - 0.16, style.score[1] - 0.42, style.score[0] + 0.95, Y, style.score[1] + 0.42, (x, y, z) => { const u = x - style.score[0], v = z - style.score[1]; add(box(u, y - Y + 0.06, v, 0.9, 0.06, 0.38, 0.015), max(abs(u) - 0.85, abs(v) - 0.33) > 0 ? N.steel : SCORE[0](u, v - 0.17) ? N.neonC : SCORE[1](u, v + 0.12) ? N.neonD : M.ink); })] : []),
    ...(style.portholes ?? []).map((py) => group(-X - 0.02, py - 0.5, 0.75, -X + 0.12, py + 0.5, 1.75, (x, y, z) => { const u = y - py, v = z - 1.25, r = hypot(u, v), a = x + X; add(max(abs(r - 0.42) - 0.05, abs(a - 0.03) - 0.04), abs(((Math.atan2(v, u) + 7) * 1.6) % 1 - 0.5) < 0.09 ? M.dark : N.steel); add(max(r - 0.4, abs(a - 0.012) - 0.01), v < -0.24 + 0.05 * sin(u * 14) ? N.backF : abs(u - 0.14 - 0.03 * sin(v * 12)) < 0.02 && v < 0.12 ? N.backE : band([N.backD, N.backC, N.backB, N.backA], v + 0.5, u, z)); })),
    ...(style.bays ?? []).map((b) => group(b - 1.75, Y - 0.12, 0.3, b + 1.75, Y, 2.15, (x, y, z) => { const u = x - b, v = z - 1.21; add(max(box(u, y - Y + 0.04, v, 1.72, 0.05, 0.89, 0.02), -box(u, y - Y + 0.04, v, 1.61, 0.2, 0.78, 0.04)), abs(((x + y + 30) * 3.1) % 1 - 0.5) < 0.06 && max(abs(u) - 1.63, abs(v) - 0.8) > 0 ? M.dark : N.steel); })),
    // where the best keyboards of the night are: a sunburst to photograph them against, and two lamps
    group(S0 - 0.05, Y - 0.12, 0, S1 + 0.05, Y, 2.0, (x, y, z) => {
      const u = x - SM, ray = floor((Math.atan2(z - 0.95, u) / PI) * 14 + 28) % 2, rim = max(abs(u) - SW + 0.06, z - 1.86);
      add(box(u, y - Y + 0.05 + 0.012 * sin(x * 26), z - 0.95, SW, 0.02, 0.95, 0.01) * 0.8, rim > 0 ? M.white : ray ? N.drapeA : N.drapeB);
    }),
    ...[[S0 - 0.12, 1], [S1 + 0.12, -1]].map(([lx, s]) => group(lx - 0.36, Y - 0.8, 0, lx + 0.36, Y - 0.1, 1.95, (x, y, z) => {
      const b0 = Y - 0.38;
      add(limb(x, y, z, [lx, b0, 0], [lx, b0, 1.6], 0.014), M.dark);
      for (const a of [0, 2.1, 4.2]) add(limb(x, y, z, [lx, b0, 0.22], [lx + cos(a) * 0.17, b0 + sin(a) * 0.17, 0.01], 0.011), M.dark);
      // Turned towards the stands and tipped down a little.
      const [a, b] = spin(x - lx, y - b0 + 0.06, s * 0.6), [c, h] = spin(b, z - 1.66, 0.35);
      add(box(a, c, h, 0.22, 0.05, 0.18, 0.02), c < -0.035 && max(abs(a) - 0.19, abs(h) - 0.15) < 0 ? M.bulb : M.dark);
    })),
    // gold cords along the top of the ballroom, and curtains between
    ...(style.swags ? [group(-X, Y - 0.08, TALL - 0.62, X, Y, TALL - 0.02, (x, y, z) => { const n = 12, w = (2 * X) / n, u = (((x + X) / w) % 1) * 2 - 1, low = TALL - 0.08 - 0.1 * (1 - u * u); add(box(x, y - Y + 0.03, z - (low + TALL - 0.03) / 2, X, 0.02, max(0.01, (TALL - 0.03 - low) / 2)) * 0.6, z - low < 0.035 ? N.gold : N.cloth); })] : []),
    // walls behind the makers at the convention, each with its colour
    ...(style.booths ? tables.filter((t) => t.for === 'stall' && t.kind !== 'raffle').map((t, i) => group(t.x - 1.25, Y - 0.35, 0, t.x + 1.25, Y - 0.02, 1.5, (x, y, z) => {
      const u = x - t.x, m = [N.cap4, N.cap1, N.cap5, N.cap3][i % 4], r = hypot(u, z - 0.98);
      add(box(u, y - Y + 0.06, z - 0.72, 1.2, 0.025, 0.72, 0.006), max(abs(u) - 1.14, z - 1.38) > 0 ? M.white : r < 0.24 ? (max(abs(u) - 0.13 + (z - 0.9) * 0.25, abs(z - 0.98) - 0.11) < 0 ? m : N.paper) : floor((u - z) * 3 + 30) % 2 ? m : N.cart);
      for (const s of [-1, 1]) add(box(u - s * 1.19, y - Y + 0.2, z - 0.72, 0.02, 0.15, 0.72, 0.004), M.white);
    })) : []),
    ...(style.flags ? [...Array.from({ length: 6 }, (_, i) => -Y + 1.05 + i * 1.95)].filter((y) => abs(y - DOOR.y) > 0.8).map((fy, i) => group(-X, fy - 0.4, 0.75, -X + 0.08, fy + 0.4, TALL, (x, y, z) => { const u = y - fy; add(max(box(x + X - 0.03, u, z - 1.5, 0.012, 0.36, 0.7, 0.004), 0.95 + abs(u) * 0.35 - z) * 0.9, hypot(u, z - 1.6) < 0.2 ? N.paper : abs(u) > 0.31 ? N.signB : [N.signA, N.cloth, N.cloth2][i % 3]); })) : []),
    ...(style.wall === 'facade' ? facade(X, Y, TALL) : []), ...(style.street ? street(X, Y, TALL, S0 - 0.3, style.sign) : []),
  ];
  // Some only move, and are all in src/meetup/hall/hall-life.js.
  const things = props.flatMap((p, i) => PROPS[p.kind]?.(p, i, Y, TALL) ?? []);
  // Leaves all round a treehouse, and nothing under it.
  things.push(...(style.boughs ?? []).map(([bx, by, bz, r]) => group(bx - r - 0.1, by - r - 0.1, bz - r, bx + r + 0.1, by + r + 0.1, bz + r, (x, y, z) => add((len(x - bx, y - by, (z - bz) * 1.3) - r + 0.09 * sin(x * 11) * sin(y * 10 + 1) * sin(z * 12)) * 0.55, chance(floor(x * 13), floor(z * 13) + floor(y * 11) * 5) > 0.6 ? N.leafB : chance(floor(x * 9), floor(y * 9)) > 0.75 ? N.shade : M.leaf))));
  /** Hung along a wall that bends as if it were straight. Nothing on it sticks out more than 0.8. */
  const hung = !bent ? dressing : [group(-X - 0.1, -Y - 0.1, 0, X + 0.1, Y + 0.1, TALL + 0.1, (x, y, z) => {
    const f = shape.past(x, y);
    if (f < -0.95) { add(-f - 0.85, 0); return; }
    const u = shape.wallOf(x, y), v = Y + f, near = nearHalf(x, y);
    if (near > 0.02) { add(near * 0.7 + 0.02, 0); return; }
    for (const g of dressing) { const away = len(max(abs(u - g.c[0]) - g.h[0], 0), max(abs(v - g.c[1]) - g.h[1], 0), max(abs(z - g.c[2]) - g.h[2], 0)); if (away > 0.12) add(away * 0.8 + 0.02, 0); else g.draw(u, v, z); }
  })];

  // --- the tables ---
  /** A sloping stand with a keyboard on it. Which keys are where depends on whose it is, so src/meetup/hall/hall-boards.js paints them on afterwards. */
  const slope = (b, x, y, z) => { const [s, n] = spin(y - b.at[1], z - b.at[2] - 0.03 - (SLAB.d / 2) * b.size * sin(SLAB.tilt), SLAB.tilt); return [(x - b.at[0]) / b.size, s / b.size, n / b.size]; };
  const rest = (b, x, y, z) => {
    const [u, v, n] = slope(b, x, y, z), half = SLAB.d / 2;
    add(box(u, v, n, SLAB.w, half, 0.012, 0.004) * b.size, n > 0.004 && abs(u) < SLAB.w - 0.004 && abs(v) < half - 0.004 ? N.slab0 + boards.indexOf(b) : N.stand);
    add(box(u, v + half - 0.005, n + 0.004, SLAB.w, 0.01, 0.022, 0.004) * b.size, N.stand);
    for (const s of [-0.4, 0.4]) add(box(u - s, v - 0.1, n + 0.1, 0.02, 0.1, 0.09, 0.004) * b.size, N.stand);
  };
  const RAFFLE = words('RAFFLE', 1.24);
  /** The front of the casting bench: drawers, and years of drips down them. */
  const bench = (x, z, top) => { const i = floor((x + 9) / 0.1), long = 0.04 + 0.26 * chance(i, 3) ** 2, u = ((x + 9) / 0.1) % 1; return chance(i, 1) > 0.52 && abs(u - 0.5) < 0.3 && top - z < long ? CAPS[floor(chance(i, 7) * 5)] : z < 0.07 ? M.dark : abs(((x + 9.6) / 0.6) % 1 - 0.5) > 0.47 || abs(z - 0.3) < 0.012 ? M.dark : abs(((x + 9.6) / 0.6) % 1 - 0.5) < 0.12 && abs(abs(z - 0.31) - 0.1) < 0.014 ? N.steel : N.toneB; };
  /** The ones that are something else than a cloth down to the floor, and the things on a table that are taller than most. */
  const FRONT = {
    claw: (x, z, top) => (z < 0.07 ? M.ink : z > top - 0.05 || abs(abs(x) - 0.58) < 0.025 ? N.neonC : floor((x - z) * 4 + 40) % 2 ? N.toneA : N.toneD),
    prizes: (x, z, top) => (z > top - 0.1 - 0.04 * abs(sin(x * 11)) ? N.toneC : z < 0.06 ? M.dark : floor((x + 9) * 4.4) % 2 ? N.toneA : N.wallB),
    counter: (x, z, top) => (z < 0.07 || abs(((x + 9) / 0.62) % 1 - 0.5) > 0.475 ? N.bark : z > top - 0.07 ? N.gold : max(abs(((x + 9) / 0.62) % 1 - 0.5) * 0.62 - 0.22, abs(z - 0.32) - 0.17) < 0 ? N.toneA : N.skirting),
  }, HIGH = { claw: 1.3, prizes: 0.78, weigh: 0.5, feel: 0.5 };
  const plain = tables.filter((t) => !t.dressed), mats = [M.posterB, M.deskmat, M.posterA, M.posterC];
  const stands = tables.map((t) => {
    const mine = boards.filter((b) => b.table === t.id), i = plain.indexOf(t), bits = t.for === 'long' ? BITS[i % 4] : t.for === 'solo' ? (x, y, z) => { mug(x - 0.62, y - 0.22, z, i % 2 ? M.white : M.accent); card(x + 0.6, y + 0.28, z); } : ON[t.id];
    return group(t.x - t.w - 0.04, t.y - t.d - 0.04, 0, t.x + t.w + 0.04, t.y + t.d + 0.04, t.top + (HIGH[t.id] ?? 0.42), (wx, wy, z) => {
      const x = wx - t.x, y = wy - t.y;
      add(box(x, y, z - t.top + 0.02, t.w, t.d, 0.02, 0.006), t.kind === 'pour' ? (chance(floor(x * 13), floor(y * 13)) > 0.93 ? CAPS[floor(chance(floor(x * 13), 5) * 5)] : N.steel) : t.dressed ? N.cloth : M.wood);
      if (t.dressed) {
        // a cloth down to the floor, with a scalloped edge along the top
        const hem = t.top - 0.16 - 0.05 * abs(sin(x * 14)), podium = mine.length > 0;
        add(box(x, y, z - t.top / 2 - 0.01, t.w - 0.015, t.d - 0.015, t.top / 2 - 0.03, 0.01), t.kind === 'raffle' ? (z > t.top - 0.07 || z < 0.05 || (y < 0.05 - t.d && RAFFLE(x, z - 0.31)) ? M.white : N.cloth2) : t.kind === 'pour' ? bench(x, z, t.top) : FRONT[t.id] ? FRONT[t.id](x, z, t.top) : podium ? (z > hem ? M.white : t.id === 'star' ? N.cloth2 : N.cloth) : z > hem ? N.cloth2 : floor((x + 9) * 5) % 2 ? N.cloth : M.white);
      } else {
        for (const a of t.w > 1 ? [-1, 0, 1] : [-1, 1]) for (const b of [-1, 1]) add(box(x - a * (t.w - 0.06), y - b * (t.d - 0.06), z - 0.29, 0.024, 0.024, 0.29, 0.004), M.metal);
        add(box(x, y, z - TOP - 0.003, t.w - 0.08, t.d - 0.05, 0.005, 0.002), max(abs(x) - t.w + 0.11, abs(y) - t.d + 0.08) > 0 ? M.matline : t.id === 'you' ? M.accent : mats[(i * 3) % 4]);
      }
      if (z > t.top - 0.1) { bits(x, y, z - t.top - (t.dressed ? 0 : 0.008)); for (const b of mine) rest(b, wx, wy, z); }
    });
  });

  // Lamps over the tables and wherever the plan asks for more. There is no ceiling, so only their light shows.
  const lamps = [...tables.flatMap((t) => (t.for === 'long' ? [[t.x - 0.66, t.y - 0.1, 2.2], [t.x + 0.66, t.y - 0.1, 2.2]] : [[t.x, t.y - 0.15, t.for === 'podium' ? 1.9 : 2.3]])), ...plan.lamps.map(([x, y]) => [x, y, 2.2])];
  return { plan, scene: [...shell, ...hung, ...things, ...stands], lamps, slope, underfoot, pane: (y, z) => { const o = windows.reduce((c, w) => (abs(w.y - y) < abs(c.y - y) ? w : c)); return [(y - o.y) / PW / 2 + 0.5, 0.5 - (z - o.z) / PH / 2]; } };
}

/** The front of the student union: a doorway between columns, and lit windows. */
function facade(X, Y, TALL) {
  const wins = []; for (let x = -7; x <= 7.1; x += 1.4) if (abs(x) > 1.6) wins.push(x);
  return [
    group(-X, Y - 0.06, 0.6, X, Y, TALL, (x, y, z) => {
      const wx = wins.reduce((a, b) => (abs(b - x) < abs(a - x) ? b : a)), u = x - wx;
      for (const [cz, h] of [[1.15, 0.4], [2.1, 0.22]]) { const v = z - cz; if (cz > 2 && abs(x) < 2) continue; add(box(u, y - Y + 0.02, v, 0.34, 0.02, h, 0.004), max(abs(u) - 0.29, abs(v) - h + 0.05) > 0 || abs(u) < 0.014 || abs(v - 0.05) < 0.014 ? N.stone : chance(wx * 3, cz) > 0.35 ? N.warm : M.ink); }
    }),
    group(-1.75, Y - 0.62, 0, 1.75, Y, 1.95, (x, y, z) => {
      add(box(x, y - Y + 0.03, z - 0.75, 0.62, 0.03, 0.75), max(abs(x) - 0.55, z - 1.42) > 0 ? N.stone : abs(x) < 0.02 ? N.bark : abs(abs(x) - 0.28) < 0.17 && z > 0.5 && z < 1.3 ? N.warm : N.bark);
      for (const [k, h] of [[0, 0.06], [1, 0.12]]) add(box(x, y - Y + 0.3, z - h / 2 - k * 0.0, 1.55 - k * 0.15, 0.3 - k * 0.12, h / 2 + 0.01), N.stone);
      for (const s of [-1.25, 1.25]) { add(post(x - s, y - Y + 0.3, z - 0.85, 0.115, 0.75, 0.01), N.stone); add(box(x - s, y - Y + 0.3, z - 1.6, 0.17, 0.17, 0.04, 0.01), N.stone); add(box(x - s, y - Y + 0.3, z - 0.14, 0.17, 0.17, 0.05, 0.01), N.stone); }
      add(box(x, y - Y + 0.3, z - 1.72, 1.6, 0.27, 0.09, 0.01), N.stone);
    }),
  ];
}

/** Shops as far along the back wall as `end`, two of them with their shutters down, and somebody at home over most of them. */
function street(X, Y, TALL, end, [, sx, , wide]) {
  const NAMES = ['TEA', 'BAO', 'KEYS', 'PHO', 'RAMEN', 'CAPS', 'FIX'].map((t) => words(t, 0.0225 * pixelsOf(t).width)), n = NAMES.length, w = (X + end) / n;
  return [group(-X, Y - 0.62, 0, X, Y, TALL, (x, y, z) => {
    const i = floor((x + X) / w), u = x + X - (i + 0.5) * w, f = y - Y, m = CAPS[(i * 2 + 1) % 6], half = w / 2;
    // upstairs, except where the sign is
    for (const s of [-0.48, 0.48]) { const v = u - s, lit = chance(i, s + 3); if (abs(x - v - sx) < wide / 2 + 0.5) continue; add(box(v, f + 0.02, z - 2.12, 0.25, 0.02, 0.24, 0.004), max(abs(v) - 0.2, abs(z - 2.12) - 0.19) > 0 || abs(v) < 0.013 ? N.stone : lit > 0.35 ? (z > 2.1 && lit > 0.7 ? N.neonC : N.warm) : M.ink); if (lit > 0.6) add(egg(v, f + 0.09, z - 1.9, 0.17, 0.06, 0.055) * 0.8, chance(floor(x * 15), i) > 0.6 ? N.cap1 : M.leaf); }
    if (i < 0 || i >= n) return;
    // the shop, its name and its awning
    add(box(u, f + 0.03, z - 0.66, half - 0.09, 0.03, 0.6, 0.006), max(abs(u) - half + 0.16, abs(z - 0.68) - 0.52) > 0 ? N.bark : i % 3 === 2 ? (abs((z * 14) % 1 - 0.5) < 0.16 ? M.dark : N.steel) : u < -half + 0.75 ? (abs(u + half - 0.73) < 0.03 ? N.bark : z < 0.45 ? N.bark : N.warm) : z < 0.42 ? N.bark : z < 0.75 && chance(floor(u * 11), i) > 0.25 + z ? CAPS[floor(chance(floor(u * 11), i + 5) * 6)] : N.warm);
    { const [v, k] = spin(f + 0.04, z - 1.42, 0.55); add(box(u, v + 0.22, k, half - 0.06, 0.26, 0.014, 0.004), floor((u + 9) * 6) % 2 ? m : N.paper); }
    add(box(u, f + 0.04, z - 1.64, half - 0.12, 0.03, 0.155, 0.006), NAMES[i](u, z - 1.64) ? N.paper : max(abs(u) - half + 0.15, abs(z - 1.64) - 0.125) > 0 ? N.gold : [M.ink, N.toneB, N.toneC][i % 3]);
  })];
}

const SCORE = [words('HOME   AWAY', 1.35), words('65   75', 1.05)];
const TRAINS = ['7.40 ALPHAS LATE', '7.52 MODS LATE', '8.00 CAPS HERE'].map((t) => words(t, 0.0225 * pixelsOf(t).width));

// --- the people ---------------------------------------------------------------------------------------

const TURNS = { N: 0, W: PI / 2, S: PI, E: -PI / 2 };
const RISE = 0.08, BIG = 1.24;                                  // standing up, compared with sitting on the stool in room.mjs
const FLOOR = 0.09 - RISE, FEET = [[-0.085, 0.01, FLOOR], [0.085, 0.01, FLOOR]], KNEES = [[-0.08, 0.05, 0.23], [0.08, 0.05, 0.23]];
const stand = { hop: RISE, big: BIG, up: 0.16, bob: 0.02, feet: FEET, knees: KNEES, hands: [[-0.2, 0.07, 0.52], [0.2, 0.07, 0.52]], elbows: [[-0.225, -0.02, 0.66], [0.225, -0.02, 0.66]], eyes: 'open', lips: 'calm' };
const SAT = { hop: 0, big: BIG, up: 0.16, bob: 0.02, hands: [[-0.12, 0.2, 0.56], [0.12, 0.2, 0.56]], elbows: [[-0.235, 0.02, 0.66], [0.235, 0.02, 0.66]], eyes: 'open' };
const step = (k) => {
  const p = [1, 0, -1, 0][k], lift = [[0, 0], [0, 0.06], [0, 0], [0.06, 0]][k], swing = 0.15 * p;
  return { ...stand, bob: k % 2 ? 0.036 : 0.02, feet: [[-0.075, swing, FLOOR + lift[0]], [0.075, -swing, FLOOR + lift[1]]], knees: [[-0.075, 0.05 + swing * 0.5 + lift[0] * 0.8, 0.23 + lift[0] * 0.4], [0.075, 0.05 - swing * 0.5 + lift[1] * 0.8, 0.23 + lift[1] * 0.4]],
    hands: [[-0.215, 0.07 - swing * 0.9, 0.55], [0.215, 0.07 + swing * 0.9, 0.55]], elbows: [[-0.25, -0.03 - swing * 0.35, 0.67], [0.25, -0.03 + swing * 0.35, 0.67]] };
};
// `eyes` and `lips` are drawn on afterwards, pixel by pixel. At this size a modelled face is only a smudge.
const FOLK = {
  walk0: step(0), walk1: step(1), walk2: step(2), walk3: step(3), idle: stand,
  look: { ...stand, up: -0.14, lean: 0.03, hands: [[-0.1, 0.17, 0.62], [0.1, 0.17, 0.62]], elbows: [[-0.24, 0.02, 0.66], [0.24, 0.02, 0.66]] },
  talkA: { ...stand, hands: [[-0.225, 0.06, 0.52], [0.2, 0.24, 0.8]], elbows: [[-0.25, -0.02, 0.66], [0.27, 0.05, 0.66]], lips: 'open' },
  talkB: { ...stand, tilt: 0.1, hands: [[-0.2, 0.22, 0.74], [0.21, 0.2, 0.7]], elbows: [[-0.26, 0.04, 0.65], [0.26, 0.04, 0.65]], lips: 'smile' },
  laugh: { ...stand, up: 0.3, bob: 0.03, hands: [[-0.09, 0.18, 0.66], [0.225, 0.1, 0.6]], elbows: [[-0.26, 0.02, 0.66], [0.27, 0, 0.68]], eyes: 'happy', lips: 'open' },
  photo: { ...stand, lean: 0.02, up: 0.05, hands: [[-0.06, 0.27, 0.93], [0.06, 0.27, 0.93]], elbows: [[-0.2, 0.13, 0.74], [0.2, 0.13, 0.74]], phone: [0, 0.31, 0.97], lips: 'smile' },
  cheerA: { ...stand, hop: RISE, hands: [[-0.28, 0.04, 1.2], [0.28, 0.04, 1.2]], elbows: [[-0.28, 0.02, 0.92], [0.28, 0.02, 0.92]], eyes: 'happy', lips: 'open' },
  cheerB: { ...stand, hop: RISE + 0.09, hands: [[-0.2, 0.06, 1.26], [0.2, 0.06, 1.26]], elbows: [[-0.27, 0.03, 0.95], [0.27, 0.03, 0.95]], eyes: 'happy', lips: 'open' },
  wow: { ...stand, up: 0.22, hands: [[-0.2, 0.17, 0.92], [0.2, 0.17, 0.92]], elbows: [[-0.26, 0.12, 0.72], [0.26, 0.12, 0.72]], eyes: 'wide', lips: 'oh' },
  sad: { ...stand, up: -0.1, nod: 0.03, lean: 0.03, hands: [[-0.2, 0.1, 0.48], [0.2, 0.1, 0.48]], elbows: [[-0.235, 0.02, 0.64], [0.235, 0.02, 0.64]], eyes: 'shut', lips: 'frown' },
  drink: { ...stand, up: 0.24, hands: [[-0.225, 0.06, 0.52], [0.06, 0.28, 0.92]], elbows: [[-0.25, -0.02, 0.66], [0.25, 0.14, 0.74]], mug: [0.05, 0.33, 0.95, 0.35], eyes: 'shut' },
  // Bent over to look closely, with both hands behind the back so as not to touch anything.
  lean: { ...stand, up: -0.3, lean: 0.17, nod: 0.05, hands: [[-0.05, -0.14, 0.6], [0.05, -0.14, 0.6]], elbows: [[-0.235, -0.1, 0.68], [0.235, -0.1, 0.68]], lips: 'oh' },
  point: { ...stand, up: -0.04, lean: 0.03, hands: [[-0.11, 0.2, 0.84], [0.13, 0.43, 0.76]], elbows: [[-0.25, 0.06, 0.64], [0.25, 0.17, 0.74]], lips: 'open' },
  // Down at the keyboard's level to get the picture.
  crouch: { ...stand, hop: RISE - 0.24, up: 0.02, lean: 0.05, feet: [[-0.1, -0.02, FLOOR + 0.24], [0.1, 0.04, FLOOR + 0.24]], knees: [[-0.12, 0.2, 0.42], [0.12, 0.24, 0.42]], hands: [[-0.06, 0.29, 0.95], [0.06, 0.29, 0.95]], elbows: [[-0.2, 0.15, 0.74], [0.2, 0.15, 0.74]], phone: [0, 0.33, 0.99], eyes: 'shut', lips: 'smile' },
  // On a sofa. Without `feet` and `knees`, the legs are where they are on the stool in room.mjs.
  sit: { ...SAT, lips: 'calm' }, sitTalk: { ...SAT, tilt: 0.08, hands: [[-0.14, 0.2, 0.56], [0.2, 0.26, 0.82]], elbows: [[-0.24, 0.03, 0.66], [0.27, 0.06, 0.68]], lips: 'open' },
  sitLaugh: { ...SAT, up: 0.3, bob: 0.03, hands: [[-0.09, 0.18, 0.66], [0.14, 0.22, 0.56]], elbows: [[-0.26, 0.02, 0.66], [0.25, 0.04, 0.66]], eyes: 'happy', lips: 'open' },
  press: { ...stand, up: -0.06, lean: 0.05, hands: [[-0.225, 0.06, 0.52], [0.09, 0.36, 0.63]], elbows: [[-0.25, -0.02, 0.66], [0.22, 0.13, 0.7]], lips: 'smile' },
};
const phoneAt = (at, turn, hop = 0) => {
  const [a, b] = spin(at[0], at[1], -turn), cx = SEAT[0] + a, cy = SEAT[1] + b, cz = at[2] + hop;
  return group(cx - 0.12, cy - 0.12, cz - 0.1, cx + 0.12, cy + 0.12, cz + 0.1, (x, y, z) => { const [u, v] = spin(x - cx, y - cy, turn); add(box(u, v, z - cz, 0.075, 0.012, 0.045, 0.006), M.dark); });
};
const solid = (pose, turn, wear) => [person({ ...pose, turn, ...wear, face: { eyes: 'none', mouth: 'none' } }), ...(pose.phone ? [phoneAt(pose.phone, turn, pose.hop)] : [])];

// From the front, from the chest up.
const GUEST = { yaw: 0, elevation: 0.16, scale: 98, w: 92, h: 104, at: [-0.1, 0.1, 0.93] };
const arms = { hands: [[-0.2, 0.14, 0.5], [0.2, 0.14, 0.5]], elbows: [[-0.25, 0.02, 0.62], [0.25, 0.02, 0.62]] };
const MOODS = {
  watch: { ...arms },
  cheer: { hands: [[-0.3, 0.06, 1.24], [0.3, 0.06, 1.2]], elbows: [[-0.29, 0.03, 0.94], [0.29, 0.03, 0.92]], happy: true },
  aside: { ...arms, head: 0.7 },
  down: { ...arms, up: -0.26, lean: 0.03, face: { eyes: 'dot', mouth: 'smile' } },
  smile: { ...arms, tilt: 0.12, face: { eyes: 'happy', mouth: 'smile' } },
  wow: { up: 0.05, hands: [[-0.17, 0.2, 0.94], [0.17, 0.2, 0.94]], elbows: [[-0.28, 0.14, 0.72], [0.28, 0.14, 0.72]], face: { eyes: 'wide', mouth: 'big', brows: [0.03, 0] } },
  photo: { hands: [[-0.075, 0.27, 0.96], [0.075, 0.27, 0.96]], elbows: [[-0.24, 0.13, 0.76], [0.24, 0.13, 0.76]], phone: [0, 0.31, 1.0], face: { eyes: 'dot', mouth: 'smile' } },
  point: { up: -0.12, hands: [[-0.2, 0.14, 0.5], [0.12, 0.42, 0.74]], elbows: [[-0.25, 0.02, 0.62], [0.27, 0.15, 0.72]], face: { eyes: 'dot', mouth: 'laugh' } },
  clapA: { hands: [[-0.11, 0.27, 0.82], [0.11, 0.27, 0.82]], elbows: [[-0.27, 0.08, 0.68], [0.27, 0.08, 0.68]], face: { eyes: 'happy', mouth: 'laugh' } },
  clapB: { hands: [[-0.035, 0.28, 0.84], [0.035, 0.28, 0.84]], elbows: [[-0.26, 0.1, 0.68], [0.26, 0.1, 0.68]], face: { eyes: 'happy', mouth: 'laugh' } },
  bored: { ...arms, tilt: -0.16, up: -0.08, face: { eyes: 'half', mouth: 'flat' } },
  leave: { ...arms, turned: 1.15, face: { eyes: 'dot', mouth: 'small' } },
};
const guest = (mood, wear, legs = {}) => { const { turned = 0, ...pose } = { ...MOODS[mood], ...legs }; return [person({ ...pose, turn: PI - turned, ...wear }), ...(pose.phone ? [phoneAt(pose.phone, PI, pose.hop)] : [])]; };
// The same people down to their shoes, for the opening film, where no keyboard hides the rest of them. A guest has the legs of
// somebody on the stool, so here they stand up. Their heads are in the same place in both pictures.
const LEGS = { hop: RISE, feet: FEET, knees: KNEES }, WHOLE = { ...GUEST, h: 152, at: [GUEST.at[0], GUEST.at[1], GUEST.at[2] + RISE - (152 - GUEST.h) / 2 / GUEST.scale / cos(GUEST.elevation)] };
const FILMED = ['watch', 'aside', 'cheer', 'smile', 'photo', 'wow', 'clapA', 'clapB', 'point'];

const KEY = unit([0.42, -0.62, 0.92]), REACH = 2.9;                 // where the light comes from, and how far a lamp's goes

// --- tracing -------------------------------------------------------------------------------------------

const PLANES = ['mat', 'edge', 'ao', 'key', 'lamp', 'u', 'v', 'near'], PEOPLE = ['mat', 'edge', 'ao', 'key', 'near'];
const byte = (v) => max(0, min(255, round(v * 255)));

function shade(x, y, z, d, far, soft) {
  let t = 0.03, s = 1;
  for (let i = 0; i < 44 && t < far; i++) {
    const r = map(x + d[0] * t, y + d[1] * t, z + d[2] * t);
    s = min(s, (soft * r) / t);
    if (s < 0.02) return 0;
    t += max(0.02, r * 0.88);
  }
  return s;
}

/** Trace part of a picture with the hall's camera. `mid` is the point in the middle of it, `deep` how nearness is saved. */
function shoot(x0, y0, w, h, { mid, W, H, reach, deep, zero, built }, over) {
  const n = w * h, out = Object.fromEntries(PLANES.map((p) => [p, new Uint8Array(n)])), depth = new Float32Array(n).fill(-99), normal = new Float32Array(n * 3), S = SCALE;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, a = (x0 + i + 0.5 - W / 2) / S, b = (H / 2 - y0 - j - 0.5) / S;
    const ox = mid[0] + R[0] * a + U[0] * b, oy = mid[1] + R[1] * a + U[1] * b, oz = mid[2] + U[2] * b;
    // With `over`, a layer goes over a picture from before, as in room.mjs: only what is seen through its box is traced again.
    const was = over?.plain, asWas = () => { for (const p of PLANES) out[p][k] = was[p][k]; out.mat[k] = was.all[k]; depth[k] = was.depth[k]; normal.set(was.normal.subarray(k * 3, k * 3 + 3), k * 3); };
    const [near, far] = was ? through(over.box, [ox, oy, oz], C) ?? [-9, 0] : [reach, -99];
    if (was && was.depth[k] >= near) { asWas(); continue; }
    let t = near, x, y, z, found = false, passed = false;
    for (let s = 0; s < 220 && t > -reach; s++) {
      if (t < far && was.depth[k] < far) { passed = true; break; }
      x = ox + C[0] * t; y = oy + C[1] * t; z = oz + C[2] * t;
      const d = map(x, y, z);
      if (d < 0.0025) { found = true; break; }
      t -= max(d * 0.82, 0.002);
    }
    if (passed) { asWas(); continue; }
    if (!found) continue;
    map(x, y, z);
    // What is on the floor only matters where it is seen, so it is not part of the model.
    const ground = built && HIT === M.floor && z > -0.012 && built.underfoot(x, y), m = ground ? ground[0] : HIT;
    out.mat[k] = m;
    depth[k] = t;
    out.near[k] = byte(((x - zero[0]) * C[0] + (y - zero[1]) * C[1] + (z - zero[2]) * C[2] - deep.from) / deep.span);
    const e = 0.005, p = map(x + e, y - e, z - e), q = map(x - e, y - e, z + e), r = map(x - e, y + e, z - e), s = map(x + e, y + e, z + e);
    const V = unit([p - q - r + s, -p - q + r + s, -p + q - r + s]);
    normal.set(V, k * 3);
    let occ = 0, weight = 1;
    for (let g = 0.04; g < 0.21; g += 0.04) { occ += (g - map(x + V[0] * g, y + V[1] * g, z + V[2] * g)) * weight; weight *= 0.78; }
    out.ao[k] = byte(1 - occ * 2.6);
    const sx = x + V[0] * 0.012, sy = y + V[1] * 0.012, sz = z + V[2] * 0.012, facing = (d) => max(0, V[0] * d[0] + V[1] * d[1] + V[2] * d[2]), kd = facing(KEY);
    out.key[k] = byte(kd && kd * (0.25 + 0.75 * shade(sx, sy, sz, KEY, 2.4, 9)));
    if (LIT.includes(m)) out.ao[k] = out.key[k] = out.lamp[k] = 255;
    if (!built || LIT.includes(m)) continue;
    let pool = 0;
    for (const at of built.lamps) {
      if (abs(at[0] - sx) > REACH || abs(at[1] - sy) > REACH) continue;
      const v = [at[0] - sx, at[1] - sy, at[2] - sz], far = len(...v);
      if (far > REACH) continue;
      const d = v.map((c) => c / far), f = facing(d);
      if (f) pool += (f / (1 + (far / 1.15) ** 2)) * (1 - (far / REACH) ** 4) * shade(sx, sy, sz, d, far - 0.05, 12);
    }
    out.lamp[k] = byte(pool * 2.3);
    if (m >= N.slab0) { const [u, v] = built.slope(built.plan.boards[m - N.slab0], x, y, z); out.u[k] = byte(u / SLAB.w / 2 + 0.5); out.v[k] = byte(0.5 - v / SLAB.d); }
    if (m === M.sky) { const [u, v] = built.pane(y, z); out.u[k] = byte(u); out.v[k] = byte(v); }
    if (ground) { out.u[k] = byte(ground[1]); out.v[k] = ground[2] ? 255 : 0; }
  }
  // Dark lines where something nearer overlaps, and light ones along edges that catch the light, as in room.mjs.
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i;
    if (!out.mat[k]) continue;
    let edge = 0;
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const x = i + a, y = j + b;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const q = y * w + x;
      if (!out.mat[q]) { edge = min(edge, -2.4); continue; }
      if (depth[q] - depth[k] > 0.1) edge = min(edge, -1.5);
      else if (depth[k] - depth[q] > 0.1 && b === -1) edge = max(edge, 0.7);
      else if (b >= 0 && a >= 0 && abs(depth[q] - depth[k]) < 0.06) {
        const bend = [0, 1, 2].reduce((sum, c) => sum + (normal[k * 3 + c] - normal[q * 3 + c]) * KEY[c], 0);
        if (bend > 0.35) edge = max(edge, 0.9);
      }
    }
    out.edge[k] = 128 + round(edge * 40);
  }
  return Object.assign(out, { all: out.mat.slice(), depth, normal });
}

const BOX = { w: 76, h: 104, x: 38, y: 86 };        // a person's picture, and where between their feet is in it
const MID = [SEAT[0] + U[0] * ((BOX.y - BOX.h / 2) / SCALE), SEAT[1] + U[1] * ((BOX.y - BOX.h / 2) / SCALE), U[2] * ((BOX.y - BOX.h / 2) / SCALE)];
const PORTRAIT = { mid: MID, W: BOX.w, H: BOX.h, reach: 2.2, deep: PERSON, zero: [SEAT[0], SEAT[1], 0] };

/** Draw a face on a person who has been traced: a few pixels each for the eyes and the mouth. */
function draw(planes, pose, turn) {
  const { head = 0, up = 0, tilt = 0, nod = 0, lean = 0, sway = 0, bob = 0, hop = 0, big = 1, eyes = 'open', lips } = pose, skull = [sway * 1.4, 0.075 + lean * 1.35, 1.035 + bob - nod];
  /** Where a point on the face is in the picture, and how squarely it faces the viewer. */
  const at = (hx, hz) => {
    const r = 0.166 * big, hy = sqrt(max(0, r * r - hx * hx - hz * hz)), [ax, az] = spin(hx, hz, tilt), [ay, bz] = spin(hy, az, -up), [bx, by] = spin(ax, ay, -head), [wx, wy] = spin(skull[0] + bx, skull[1] + by, -turn);
    const [nx, ny] = spin(...spin(ax, ay, -head), -turn), p = [SEAT[0] + wx - MID[0], SEAT[1] + wy - MID[1], skull[2] + bz + hop - MID[2]], dot = (v, d) => v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
    return [BOX.w / 2 + dot(p, R) * SCALE, BOX.h / 2 - dot(p, U) * SCALE, dot([nx, ny, bz], C) / r];
  };
  const dot = (x, y, m) => { const k = floor(y) * BOX.w + floor(x); if (planes.mat[k] === M.skin || planes.mat[k] === M.blush || (m === M.ink && planes.mat[k] === M.ink)) { planes.mat[k] = m; planes.edge[k] = 128; } };
  for (const s of [-1, 1]) {
    const [x, y, square] = at(s * 0.076, 0.005);
    if (square < 0.42) continue;
    const put = (rows, m = M.ink) => rows.forEach(([i, j]) => dot(x + i, y + j, m));
    if (eyes === 'open') put([[0, 0], [0, 1], [0, 2]]);
    if (eyes === 'wide') put([[0, -1], [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [-1, 0], [-1, 1]]);
    if (eyes === 'shut') put([[-1, 1], [0, 1], [1, 1]]);
    if (eyes === 'happy') put([[-1, 1], [0, 0], [1, 1]]);
    const [bx, by, b] = at(s * 0.125, -0.055);
    if (b > 0.4) { dot(bx, by, M.blush); dot(bx + 1, by, M.blush); }
  }
  const [x, y, square] = at(0, -0.075);
  if (!lips || square < 0.45) return;
  for (const [i, j, m] of { calm: [[0, 1], [1, 1]], smile: [[-1, 0], [0, 1], [1, 1], [2, 0]], open: [[-1, 0], [0, 0], [1, 0], [0, 1, 1], [1, 1, 1], [-1, 1]], oh: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]], frown: [[-1, 1], [0, 0], [1, 0], [2, 1]] }[lips]) dot(x + i, y + j, m ? M.tongue : M.ink);
}

/** Leave out the empty edges. There may be nothing at all. */
function crop({ name, planes, w, h, x: left, y: top, kept }) {
  const on = [...planes.mat.keys()].filter((k) => planes.mat[k]);
  if (!on.length) return null;
  const xs = on.map((k) => k % w), ys = on.map((k) => floor(k / w));
  const x = min(...xs), y = min(...ys), cw = max(...xs) - x + 1, ch = max(...ys) - y + 1;
  return { head: { name, x: x - left, y: y - top, w: cw, h: ch }, planes: kept.map((p) => { const out = new Uint8Array(cw * ch); for (let j = 0; j < ch; j++) out.set(planes[p].subarray((y + j) * w + x, (y + j) * w + x + cw), j * cw); return out; }) };
}

// Shade in fewer steps looks the same, and packs into half the space.
const COARSE = { ao: 16, key: 16, near: 4 };
/** A way to take somebody's picture, whatever they have on. */
const standing = (pose, turn) => (wear, plain) => {
  setScene(solid(pose, turn, wear), true);
  const planes = shoot(0, 0, BOX.w, BOX.h, PORTRAIT, plain && { plain, box: boxOf(wear, { ...pose, turn }) });
  draw(planes, pose, turn);
  return planes;
};
/** What a layer changes about a picture, for src/room/wardrobe.js. Where the plain one had something and there is nothing now, it says so. */
function changed(plain, now) {
  const out = Object.fromEntries(PEOPLE.map((p) => [p, new Uint8Array(plain.mat.length)]));
  for (let k = 0; k < plain.mat.length; k++) {
    if (now.mat[k] === plain.mat[k] && ['edge', 'ao', 'key'].every((p) => abs(now[p][k] - plain[p][k]) <= 12)) continue;
    for (const p of PEOPLE) if (now[p]) out[p][k] = p === 'mat' || p === 'edge' ? now[p][k] : min(255, round(now[p][k] / COARSE[p]) * COARSE[p]);
    if (!now.mat[k]) out.mat[k] = BARE;
  }
  return out;
}
/** Somebody in one pose: first as they are with nothing on, then what each layer changes. */
const everyWay = (name, shot) => {
  const plain = shot(PLAIN);
  return [[name, plain], ...Object.entries(LAYERS).map(([layer, wear]) => [`${layer}/${name}`, changed(plain, shot({ ...PLAIN, ...wear }, plain))])];
};

// --- jobs ---------------------------------------------------------------------------------------------------

const only = process.env.ONLY?.split(','), wanted = (kind) => !only || only.includes(kind);       // ONLY=coffee,folk bakes just those
const STRIP = 16;
// Seen from behind, a face makes no difference.
const BEHIND = { laugh: 'idle', wow: 'photo', talkB: 'talkA' };
const SPIN = 8;                                     // ways to see yourself in the mirror
const JOBS = [
  ...Object.keys(VENUES).filter(wanted).flatMap((id) => { const { h } = planOf(id).view; return Array.from({ length: Math.ceil(h / STRIP) }, (_, i) => ({ kind: id, name: `${id}${i}`, y: i * STRIP, h: min(STRIP, h - i * STRIP) })); }),
  ...(wanted('folk') ? Object.keys(TURNS).flatMap((dir) => Object.keys(FOLK).filter((p) => dir !== 'N' || !BEHIND[p]).map((pose) => ({ kind: 'folk', name: `${dir}-${pose}`, dir, pose }))) : []),
  ...(wanted('crowd') ? Object.keys(MOODS).map((mood) => ({ kind: 'crowd', name: mood, mood })) : []),
  ...(wanted('filmfolk') ? FILMED.map((mood) => ({ kind: 'filmfolk', name: `film-${mood}`, mood })) : []),
  ...(wanted('mirror') ? Array.from({ length: SPIN }, (_, i) => ({ kind: 'mirror', name: String(i), turn: PI + 0.485 + (i * 2 * PI) / SPIN })) : []),
];

if (isMainThread && process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const started = Date.now(), results = {}, todo = [...JOBS], packed = (file) => gzipSync(file, { level: 9 });
  await Promise.all(Array.from({ length: Number(process.env.WORKERS) || max(1, min(12, availableParallelism() - 2)) }, () => new Promise((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: 'hall' });
    const next = () => { const job = todo.shift(); if (job) w.postMessage(job); else { w.terminate(); done(); } };
    w.on('message', ({ name, planes }) => { results[name] = planes; next(); });
    w.on('error', fail);
    next();
  })));
  const of = (kind) => JOBS.filter((j) => j.kind === kind), done = [];
  for (const folder of ['venues', 'wear']) mkdirSync(new URL(`../assets/${folder}`, import.meta.url), { recursive: true });
  for (const id of Object.keys(VENUES).filter(wanted)) {
    const planes = PLANES.map((p) => Buffer.concat(of(id).map((j) => results[j.name][p]))), { w, h } = planOf(id).view;
    done.push(write(`venues/${id}.bin`, { w, h, mats: MATS, planes: PLANES, sprites: [] }, planes, packed));
  }
  // The crowd stands in plain light, one behind the other, so nearness is left out.
  for (const [kind, file, size, planes, more] of [['folk', 'folk.bin', BOX, PEOPLE, { behind: BEHIND }], ['mirror', 'wear/mirror.bin', BOX, PEOPLE, { turns: SPIN }], ['crowd', 'crowd.bin', { ...GUEST, x: 0, y: 0 }, PEOPLE.slice(0, 4), {}], ['filmfolk', 'filmfolk.bin', { ...WHOLE, x: 0, y: 0 }, PEOPLE.slice(0, 4), {}]]) {
    if (!wanted(kind)) continue;
    const all = of(kind).flatMap((j) => results[j.name]).map(([name, pixels]) => crop({ name, planes: pixels, ...size, kept: planes })).filter(Boolean);
    done.push(write(file, { w: 0, h: 0, mats: MATS, planes, ...more, sprites: all.map((s) => s.head) }, all.flatMap((s) => s.planes), packed));
  }
  console.log(`${done.join(', ')}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
} else if (!isMainThread && workerData === 'hall') {
  const sites = {};
  parentPort.on('message', (job) => {
    let planes;
    if (VENUES[job.kind]) {
      const built = (sites[job.kind] ??= build(job.kind)), { view, deep } = built.plan;
      setScene(built.scene, true);
      const spare = shoot(0, job.y - 1, view.w, job.h + 2, { mid: view.at, W: view.w, H: view.h, reach: deep.span / 2 + 0.8, deep, zero: view.at, built });
      planes = Object.fromEntries(PLANES.map((p) => [p, spare[p].slice(view.w, view.w * (job.h + 1))]));
    } else if (job.kind === 'mirror') {
      planes = everyWay(job.name, standing({ ...FOLK.idle, up: 0.24, lips: 'smile' }, job.turn));
    } else if (job.kind === 'folk') {
      planes = everyWay(job.name, standing(FOLK[job.pose], TURNS[job.dir]));
    } else {
      const whole = job.kind === 'filmfolk', size = whole ? WHOLE : GUEST, legs = whole ? LEGS : {};
      look(size);
      planes = everyWay(job.mood, (wear, plain) => {
        const { turned = 0, ...pose } = { ...MOODS[job.mood], ...legs };
        setScene(guest(job.mood, wear, legs), true);
        return trace(0, 0, size.w, size.h, null, null, plain && { plain, box: boxOf(wear, { ...pose, turn: PI - turned }) });
      });
    }
    parentPort.postMessage({ name: job.name, planes });
  });
}
