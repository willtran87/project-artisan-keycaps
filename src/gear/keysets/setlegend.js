// What is printed on the keys of a set, and where. No DOM in here.
//
// Read off pictures of real sets, which are named beside each entry in PRINTS. GMK prints
// everything towards the top left: a capital about a fifth of a key tall, a symbol above its
// number, and small words in mixed case halfway down. The round profiles centre it all, with
// words in capitals. Shine-through OEM sets print in the top middle, over the light.
//
// Sizes are in dots, 32 to a key. Small pictures have 16 to a key, which is too few for words.

import { pixelsOf } from '../../ui/legend.js';
import { CIRTH, DRIFTER, TENGWAR } from './setscripts.js';

const parse = (glyphs) => Object.fromEntries(Object.entries(glyphs).map(([c, rows]) => [c, rows.split('/')]));

/** GMK's capitals, seven dots tall. */
const CAPITALS = parse({
  A: '..#../.#.#./.#.#./#...#/#####/#...#/#...#', B: '####./#...#/#...#/####./#...#/#...#/####.', C: '.###./#...#/#..../#..../#..../#...#/.###.',
  D: '####./#...#/#...#/#...#/#...#/#...#/####.', E: '#####/#..../#..../####./#..../#..../#####', F: '#####/#..../#..../####./#..../#..../#....',
  G: '.###./#...#/#..../#.###/#...#/#...#/.###.', H: '#...#/#...#/#...#/#####/#...#/#...#/#...#', I: '#/#/#/#/#/#/#',
  J: '...#/...#/...#/...#/#..#/#..#/.##.', K: '#...#/#..#./#.#../##.../#.#../#..#./#...#', L: '#.../#.../#.../#.../#.../#.../####',
  M: '#.....#/##...##/#.#.#.#/#..#..#/#.....#/#.....#/#.....#', N: '#...#/##..#/##..#/#.#.#/#..##/#..##/#...#', O: '.###./#...#/#...#/#...#/#...#/#...#/.###.',
  P: '####./#...#/#...#/####./#..../#..../#....', Q: '.###./#...#/#...#/#...#/#.#.#/#..#./.##.#', R: '####./#...#/#...#/####./#.#../#..#./#...#',
  S: '.###./#...#/#..../.###./....#/#...#/.###.', T: '#####/..#../..#../..#../..#../..#../..#..', U: '#...#/#...#/#...#/#...#/#...#/#...#/.###.',
  V: '#...#/#...#/#...#/.#.#./.#.#./.#.#./..#..', W: '#..#..#/#..#..#/#..#..#/#.#.#.#/#.#.#.#/.#...#./.#...#.', X: '#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
  Y: '#...#/#...#/.#.#./.#.#./..#../..#../..#..', Z: '#####/....#/...#./..#../.#.../#..../#####',
});

/** Thin capitals nine dots tall, as on MT3 White on Black and most XDA sets. */
const LIGHT = parse({
  A: '...#.../...#.../..#.#../..#.#../..#.#../.#...#./.#####./#.....#/#.....#', B: '#####./#....#/#....#/#....#/#####./#....#/#....#/#....#/#####.', C: '..###../.#...#./#.....#/#....../#....../#....../#.....#/.#...#./..###..',
  D: '#####../#....#./#.....#/#.....#/#.....#/#.....#/#.....#/#....#./#####..', E: '######/#...../#...../#...../#####./#...../#...../#...../######', F: '######/#...../#...../#...../#####./#...../#...../#...../#.....',
  G: '..###../.#...#./#.....#/#....../#...###/#.....#/#.....#/.#...#./..###..', H: '#.....#/#.....#/#.....#/#.....#/#######/#.....#/#.....#/#.....#/#.....#', I: '#/#/#/#/#/#/#/#/#',
  J: '....#/....#/....#/....#/....#/....#/#...#/#...#/.###.', K: '#....#/#...#./#..#../#.#.../##..../#.#.../#..#../#...#./#....#', L: '#..../#..../#..../#..../#..../#..../#..../#..../#####',
  M: '#.......#/##.....##/#.#...#.#/#..#.#..#/#...#...#/#.......#/#.......#/#.......#/#.......#', N: '#.....#/##....#/#.#...#/#.#...#/#..#..#/#...#.#/#...#.#/#....##/#.....#', O: '..###../.#...#./#.....#/#.....#/#.....#/#.....#/#.....#/.#...#./..###..',
  P: '#####./#....#/#....#/#....#/#####./#...../#...../#...../#.....', Q: '..###../.#...#./#.....#/#.....#/#.....#/#..#..#/#...#.#/.#...#./..###.#', R: '#####./#....#/#....#/#....#/#####./#..#../#...#./#....#/#....#',
  S: '.####./#....#/#...../#...../.####./.....#/.....#/#....#/.####.', T: '#######/...#.../...#.../...#.../...#.../...#.../...#.../...#.../...#...', U: '#.....#/#.....#/#.....#/#.....#/#.....#/#.....#/#.....#/.#...#./..###..',
  V: '#.....#/#.....#/#.....#/.#...#./.#...#./.#...#./..#.#../..#.#../...#...', W: '#....#....#/#....#....#/#....#....#/.#..#.#..#./.#..#.#..#./.#..#.#..#./..##...##../..##...##../..#.....#..', X: '#.....#/.#...#./..#.#../..#.#../...#.../..#.#../..#.#../.#...#./#.....#',
  Y: '#.....#/.#...#./.#...#./..#.#../..#.#../...#.../...#.../...#.../...#...', Z: '#######/.....#./.....#./....#../...#.../..#..../.#...../.#...../#######',
});

/** Words, numbers and symbols, five dots tall. A sixth row hangs below the line. */
const SMALL = parse({
  A: '.#./#.#/###/#.#/#.#', B: '##./#.#/##./#.#/##.', C: '.##/#../#../#../.##', D: '##./#.#/#.#/#.#/##.', E: '###/#../##./#../###', F: '###/#../##./#../#..',
  G: '.##/#../#.#/#.#/.##', H: '#.#/#.#/###/#.#/#.#', I: '#/#/#/#/#', J: '..#/..#/..#/#.#/.#.', K: '#.#/#.#/##./#.#/#.#', L: '#../#../#../#../###',
  M: '#...#/##.##/#.#.#/#...#/#...#', N: '#..#/##.#/#.##/#..#/#..#', O: '.#./#.#/#.#/#.#/.#.', P: '##./#.#/##./#../#..', Q: '.##./#..#/#..#/#.#./.#.#', R: '##./#.#/##./#.#/#.#',
  S: '.##/#../.#./..#/##.', T: '###/.#./.#./.#./.#.', U: '#.#/#.#/#.#/#.#/###', V: '#.#/#.#/#.#/#.#/.#.', W: '#...#/#...#/#.#.#/##.##/#...#', X: '#.#/#.#/.#./#.#/#.#',
  Y: '#.#/#.#/.#./.#./.#.', Z: '###/..#/.#./#../###',
  a: '.../##./.##/#.#/###', b: '#../##./#.#/#.#/##.', c: '../.#/#./#./.#', d: '..#/.##/#.#/#.#/.##', e: '.../.#./#.#/##./.##', f: '.#/#./##/#./#.', g: '.../.##/#.#/.##/..#/##.',
  h: '#../##./#.#/#.#/#.#', i: '#/./#/#/#', k: '#../#.#/##./##./#.#', l: '#/#/#/#/#', m: '...../####./#.#.#/#.#.#/#.#.#', n: '.../##./#.#/#.#/#.#', o: '.../.#./#.#/#.#/.#.',
  p: '.../##./#.#/#.#/##./#..', r: '../##/#./#./#.', s: '../.#/#./.#/#.', t: '#./##/#./#./.#', u: '.../#.#/#.#/#.#/.##',
  j: '.#/../.#/.#/.#/#.', q: '.../.##/#.#/#.#/.##/..#', v: '.../#.#/#.#/#.#/.#.', w: '.../#.#/#.#/###/###', x: '.../#.#/.#./.#./#.#', y: '.../#.#/#.#/.##/..#/##.', z: '.../###/.##/##./###',
  0: '.#./#.#/#.#/#.#/.#.', 1: '.#/##/.#/.#/.#', 2: '##./..#/.#./#../###', 3: '##./..#/.#./..#/##.', 4: '#.#/#.#/###/..#/..#', 5: '###/#../##./..#/##.', 6: '.##/#../##./#.#/.#.', 7: '###/..#/.#./.#./.#.', 8: '.#./#.#/.#./#.#/.#.', 9: '.#./#.#/.##/..#/##.',
  '~': '...../...../.#..#/#.##./.....', '`': '#./.#/../../..', '!': '#/#/#/./#', '@': '.###./#.#.#/#.##./#..../.###.', '#': '.#.#./#####/.#.#./#####/.#.#.', $: '.##/##./.#./.##/##.', '%': '#.#/..#/.#./#../#.#',
  '^': '.#./#.#/.../.../...', '&': '.#../#.#./.#../#.#./.#.#', '*': '.../#.#/.#./#.#/...', '(': '.#/#./#./#./.#', ')': '#./.#/.#/.#/#.', _: '..../..../..../####/....', '-': '.../.../###/.../...', '+': '.../.#./###/.#./...', '=': '.../###/.../###/...',
  '{': '.##/.#./#../.#./.##', '}': '##./.#./..#/.#./##.', '[': '##/#./#./#./##', ']': '##/.#/.#/.#/##', '|': '#/#/./#/#', '\\': '#../#../.#./..#/..#', '/': '..#/..#/.#./#../#..', ':': './#/./#/.', ';': '../.#/../.#/#.', '"': '#.#/#.#/.../.../...', '\'': '#/#/././.',
  '<': '..#/.#./#../.#./..#', '>': '#../.#./..#/.#./#..', ',': '../../../.#/#.', '.': '././././#', '?': '##./..#/.#./.../.#.',
});

const ICONS = parse({
  '←': '..#......./.##......./##########/.##......./..#.......', '→': '.......#../.......##./##########/.......##./.......#..',
  '↑': '..#../.###./#.#.#/..#../..#../..#../..#../..#../..#..', '↓': '..#../..#../..#../..#../..#../..#../#.#.#/.###./..#..',
  back: '.#.../#####/.#...', shift: '....#..../...#.#.../..#...#../.#.....#./###...###/..#...#../..#...#../..#...#../..#####..', enter: '..........#/..#.......#/.##.......#/###########/.##......../..#........',
  tab: '#..#..../#.##..../########/#.##..../#..#....', untab: '....#..#/....##.#/########/....##.#/....#..#',
  diamond: '..#../.###./.###./#####/.###./.###./..#..', windows: '##.##/##.##/...../##.##/##.##',
  // Filled arrows, large on XDA and small on OEM.
  '▲': '...#.../...#.../..###../..###../.#####./.#####./#######', '▼': '#######/.#####./.#####./..###../..###../...#.../...#...', '◀': '......#/....###/..#####/#######/..#####/....###/......#', '▶': '#....../###..../#####../#######/#####../###..../#......',
  '▴': '..#../.###./#####', '▾': '#####/.###./..#..', '◂': '..#/.##/###/.##/..#', '▸': '#../##./###/##./#..',
  // biip's icons, from KAT Milkshake.
  'm:esc': '.#.##../.##..#./.###..#/......#/#.....#/.#...#./..###..', 'm:back': '#...#..../.#.#...../..#...###/.#.#...../#...#....', 'm:del': '#...#../.#.#.../..#...#/.#.#.../#...#..',
  'm:tab': '......#../.......#./#####...#/.......#./......#..', 'm:caps': '..#../...../..#../.#.#./#...#/...../..#..', 'm:enter': '...##../.....#./.....#./.#...#./#..##../.#.....',
  'm:left shift': '....#../...#.#./..#...#/....#../....#../...#.../###....', 'm:right shift': '..#..../.#.#.../#...#../..#..../..#..../...#.../....###',
  'm:control': '..#../.#.#./#...#/...../..#..', 'm:code': '...###./..#...#/#.#...#/..#...#/...###.', 'm:alt': '###...#/...#.../...#.../....###', 'm:fn': '####..##/......../##..####',
  'm:print': '.###./#...#/...../#...#/.###.', 'm:lock': '..#../.#.#./#...#/...../#...#/.#.#./..#..', 'm:pause': '#...#/.#..#/..#.#/.#..#/#...#',
  'm:ins': '....#..../....#..../..#.#.#../...###.../##..#..##', 'm:home': '####./##.../#.#../#..#./....#', 'm:end': '#..../.#..#/..#.#/...##/.####', 'm:pgup': '..#../.###./#.#.#/..#../..#../..#..', 'm:pgdn': '..#../..#../..#../#.#.#/.###./..#..',
  'm:left': '..#/.#./#../.#./..#', 'm:right': '#../.#./..#/.#./#..', 'm:up': '..#../.#.#./#...#', 'm:down': '#...#/.#.#./..#..',
});

const SHIFTED = { '`': '~', 1: '!', 2: '@', 3: '#', 4: '$', 5: '%', 6: '^', 7: '&', 8: '*', 9: '(', 0: ')', '-': '_', '=': '+', '[': '{', ']': '}', '\\': '|', ';': ':', '\'': '"', ',': '<', '.': '>', '/': '?' };
/** The other names the game has for some keys. */
const ALIASES = { ':': ';', ESC: 'Esc', INS: 'Ins', HM: 'Home', PU: 'PgUp', DEL: 'Del', END: 'End', PD: 'PgDn' };

/** What a key does, whichever of its names the board uses. `units` is how wide it is. */
export function nameOf(key, units) {
  key = ALIASES[key] ?? key;
  return key === '←' && units >= 1.5 ? 'Backspace' : key;
}

/** Which dots of a piece of text are inked, from its top left corner, and how wide it is. */
function set(text, font) {
  const dots = [];
  let x = 0;
  for (const c of text) {
    const rows = font[c];
    if (!rows) { x += 2; continue; }
    rows.forEach((row, j) => [...row].forEach((on, i) => on === '#' && dots.push([x + i, j])));
    x += rows[0].length + 1;
  }
  return { dots, width: Math.max(0, x - 1) };
}
const icon = (name) => set([name], ICONS);
const move = ({ dots }, x, y) => dots.map(([i, j]) => [i + x, j + y]);

/** At the top left, as on GMK's. `x` is where a legend starts. */
function corner(key, wide, x) {
  if (CAPITALS[key]) return move(set(key, CAPITALS), x, 4);
  if (SHIFTED[key]) return [...move(set(SHIFTED[key], SMALL), x, 4), ...move(set(key, SMALL), x, 14)];
  const word = (text, i = x, y = 10) => move(set(text, SMALL), i, y);
  const room = wide >= 48;                             // a wide key has room for an arrow and a word
  if (key === 'Tab') return [...move(icon('tab'), x, 3), ...word('Tab'), ...move(icon('untab'), x, 17)];
  if (key === 'Backspace') return wide < 60 ? move(icon('←'), x, 9) : [...move(icon('back'), x, 11), ...word(key, x + 7)];
  if (key === 'Shift') return [...move(icon('shift'), x, 7), ...(room ? word(key, x + 12) : [])];
  if (key === 'Enter') return [...move(icon('enter'), x, 9), ...(room ? word(key, x + 13) : [])];
  if (ICONS[key]) return move(icon(key), x, /[↑↓]/.test(key) ? 5 : 9);
  if (key === 'Control' && x + set(key, SMALL).width > wide - 2) key = 'Ctrl';
  const lines = x + set(key, SMALL).width > wide - 2 ? key.split(' ') : [key];              // too long for the key, so one word above the other
  return lines.flatMap((line, i) => word(line, x, 10 + (i - (lines.length - 1) / 2) * 8));
}

/**
 * How each kind of set is printed. The name is a profile's, or a set's own `print`.
 *
 * at      'corner', 'middle' or 'top', which is the middle of the back edge
 * face    its capitals                   apart   from the top of a symbol to the top of the number below it
 * upper   are its words in capitals?     words   what it prints in place of the game's name for a key, which may
 *                                                be an icon. 'Shift 2.25' is only for a Shift that wide.
 * signs   its own script, for a set that has one, as in setscripts.js. A key without a sign is printed like the others
 */
const heavy = (key) => pixelsOf(key), light = (key) => set(key, LIGHT), plain = (key) => set(key, CAPITALS), bold = (key) => thicken(plain(key));
/** Make every stroke a dot wider, except where that would close a gap. */
function thicken({ dots, width }) {
  const on = new Set(dots.map(String)), has = (i, j) => on.has(`${i},${j}`);
  return { dots: [...dots, ...dots.filter(([i, j]) => !has(i + 1, j) && !has(i + 2, j)).map(([i, j]) => [i + 1, j])], width: width + 1 };
}
const FILLED = { '↑': '▲', '↓': '▼', '←': '◀', '→': '▶' }, TINY = { '↑': '▴', '↓': '▾', '←': '◂', '→': '▸' };
const PRINTS = {
  cherry: { at: 'corner' },                                                        // GMK Olivia++, GMK Dots R2
  sa: { at: 'middle', face: heavy, apart: 8, upper: true },                        // SA Bliss R2
  dsa: { at: 'middle', face: heavy, apart: 8, upper: true },                       // DSA Ferrous
  mt3: { at: 'middle', face: light, apart: 10, upper: true, words: { 'Caps Lock': 'CAPSLOCK', Enter: 'RETURN', Code: 'diamond', Print: 'PRT SCR', Lock: 'SCR LCK', Pause: 'PSE BRK', 'Backspace 1': 'BS', 'Enter 1': 'enter' } },    // MT3 White on Black
  xda: { at: 'middle', face: light, apart: 10, upper: true, words: { 'Caps Lock': 'CAPSLOCK', Code: 'WIN', Fn: 'FUNC', ...FILLED } },    // XDA V2 9009
  kat: { at: 'middle', face: bold, apart: 8, upper: true },
  dcs: { at: 'corner' },                                                           // DCS Midnight, DCS After School
  kam: { at: 'middle', face: bold, apart: 8, upper: true },                        // KAM Little Pilot
  dss: { at: 'middle', face: light, apart: 10, upper: true, words: { 'Caps Lock': 'LOCK', ...FILLED } },    // DSS Carpinteria
  asa: { at: 'middle', face: light, apart: 10, upper: true, words: { Backspace: '←', Code: 'WIN', Print: 'PRT', Lock: 'SCR', Pause: 'PAU', ...FILLED } },    // Akko Dracula Castle
  g20: { at: 'left', face: heavy, upper: true },                                   // G20 Stealth
  mtnu: { at: 'middle', face: bold, apart: 8, upper: true },                       // GMK MTNU Susu
  pbs: { at: 'middle', face: light, apart: 8, upper: true },                       // PBS Granite
  oem: { at: 'top', words: { Backspace: '←', Code: 'windows', ...TINY } },         // Wooting's and CableMod's black ABS
  tengwar: { at: 'middle', face: light, apart: 10, upper: true, signs: TENGWAR, words: { ...FILLED } },      // MT3 LOTR Elvish, MT3 Black Speech
  cirth: { at: 'middle', face: light, apart: 10, upper: true, signs: CIRTH, words: { ...FILLED } },          // MT3 LOTR Dwarvish
  drifter: { at: 'middle', face: bold, apart: 8, upper: true, signs: DRIFTER, words: { ...FILLED } },         // KAT Drifter
  pudding: { at: 'top', upper: true, words: { Backspace: '←', 'Caps Lock': 'CAPS', Code: 'windows', Print: 'PRTSC', ...TINY } },    // HyperX Pudding
  // MiTo's own words, from the Apollo and Ares kits. The keys of the bottom row are named as on the left.
  godspeed: { at: 'middle', face: plain, apart: 10, upper: true, words: {
    Esc: 'ABORT', Tab: 'STAGE', 'Caps Lock': 'HARD OVER', 'Shift 2.25': 'DEFLECT', Shift: 'TRANSMIT', Enter: 'GODSPEED', 'Enter 1': 'RET', Backspace: 'CUTOFF', 'Backspace 1': 'STOP', Control: 'ORBIT', Code: 'SYSTEM', Alt: 'DELAY', Fn: 'COSPAR',
    'Code 1': 'PROG', 'Alt 1': 'SCE', 'Fn 1': 'GYRO', 'Control 1': 'AUX',
    Print: 'ROLL', Lock: 'PITCH', Pause: 'YAW', Ins: 'EDL', Home: 'SAS', PgUp: 'DOCK', Del: 'MAL', End: 'RCS', PgDn: 'LAND', '↑': 'UP', '↓': 'DOWN', '←': 'LEFT', '→': 'RIGHT',
  } },
  milkshake: { at: 'middle', face: bold, apart: 8, upper: true, words: {
    Esc: 'm:esc', Tab: 'm:tab', 'Caps Lock': 'm:caps', 'Shift 2.25': 'm:left shift', 'Shift 1': 'm:left shift', Shift: 'm:right shift', Enter: 'm:enter', Backspace: 'm:back', 'Backspace 1': 'm:del', Control: 'm:control', Code: 'm:code', Alt: 'm:alt', Fn: 'm:fn',
    Print: 'm:print', Lock: 'm:lock', Pause: 'm:pause', Ins: 'm:ins', Home: 'm:home', PgUp: 'm:pgup', Del: 'm:del', End: 'm:end', PgDn: 'm:pgdn', '↑': 'm:up', '↓': 'm:down', '←': 'm:left', '→': 'm:right',
  } },
};

const SIGNS = new Map();
/** The sign that a set with its own script has on a key: its dots and how big it is. Nothing, if there is none or no room for it. */
function signOf(key, wide, print) {
  const rows = print.signs?.[key === 'Ctrl' ? 'Control' : key]; if (!rows) return null;
  if (!SIGNS.has(rows)) { const lines = rows.split('/'); SIGNS.set(rows, { dots: lines.flatMap((line, y) => [...line].flatMap((c, x) => (c === '#' ? [[x, y]] : []))), width: lines[0].length, high: lines.length }); }
  const sign = SIGNS.get(rows); return sign.width <= wide - 6 ? sign : null;
}

/** Is there room for a word, or for one half above the other? */
const fits = (text, units) => text.includes(' ') || set(text, SMALL).width <= units * 32 - 8;
/** What a set prints on a key that isn't a letter or a number: a word, or the name of an icon. */
function label(key, print, units, real) {
  if (print.at === 'corner') return key === 'Backspace' && units < 2 ? '←' : key;
  const name = key === 'Ctrl' ? 'Control' : key, own = [`${name} ${real}`, name, `${name} ${units}`].map((n) => print.words?.[n]).find((text) => text && (ICONS[text] || fits(text, units)));
  if (own || ICONS[key]) return own ?? key;
  const text = name === 'Control' ? 'Ctrl' : name;
  if (key === 'Backspace' && !fits(text, units)) return '←';
  return print.upper ? text.toUpperCase() : text;
}

/** In the middle of the top, as on the round profiles. `mid` is how far down that is. */
function centred(key, wide, mid, print, units, real) {
  const put = (piece, high, y = mid - high / 2) => move(piece, Math.round((wide - piece.width) / 2), Math.round(y));
  const sign = signOf(key, wide, print); if (sign) return put(sign, sign.high);
  if (CAPITALS[key]) return put(print.face(key), [plain, bold].includes(print.face) ? 7 : 9);
  if (SHIFTED[key]) return [...put(set(SHIFTED[key], SMALL), 5, mid - 2 - print.apart / 2), ...put(set(key, SMALL), 5, mid - 2 + print.apart / 2)];
  const text = label(key, print, units, real);
  if (ICONS[text]) return put(print.face === bold ? thicken(icon(text)) : icon(text), ICONS[text].length);
  const whole = set(text, SMALL), lines = whole.width > wide - 8 ? text.split(' ') : [text];    // too long for the key, so one word above the other
  return lines.flatMap((line, i) => put(set(line, SMALL), 5, mid - 2.5 + (i - (lines.length - 1) / 2) * 7));
}

/** Heavy capitals at the top left, words too, as on G20. */
function upperLeft(key, x, wide, print, units, real) {
  if (CAPITALS[key]) return move(print.face(key), x, 4);
  if (SHIFTED[key]) return [...move(set(SHIFTED[key], SMALL), x, 4), ...move(set(key, SMALL), x, 12)];
  const text = label(key, print, units, real);
  if (ICONS[text]) return move(icon(text), x, 5);
  const lines = x + set(text, SMALL).width > wide - 4 ? text.split(' ') : [text];
  return lines.flatMap((line, i) => move(set(line, SMALL), x, 5 + i * 7));
}

/** In the middle of the back edge, where the light is, with a number and its symbol side by side. */
function atop(key, wide, print, units, real) {
  const put = (piece, y) => move(piece, Math.round((wide - piece.width) / 2), y);
  if (CAPITALS[key]) return put(plain(key), 4);
  if (SHIFTED[key]) return put(set(`${key} ${SHIFTED[key]}`, SMALL), 5);
  const text = label(key, print, units, real);
  if (ICONS[text]) return put(icon(text), 5);
  const lines = set(text, SMALL).width > wide - 8 ? text.split(' ') : [text];
  return lines.flatMap((line, i) => put(set(line, SMALL), 5 + i * 7));
}

/** At half the size there is room for a small capital, and only a mark for everything else. */
function small(key, wide, x, mid, print, units, real) {
  const corner = ['corner', 'left'].includes(print.at), middle = print.at === 'middle', at = (width) => (corner ? x : Math.round((wide - width) / 2)), bar = (i, j, a) => Array.from({ length: a }, (_, n) => [i + n, j]);
  const sign = signOf(key, wide * 2, print);      // half as big, and every dot that has ink in it is inked
  if (sign) { const dots = [...new Set(sign.dots.map(([i, j]) => `${i >> 1},${j >> 1}`))].map((d) => d.split(',').map(Number)); return move({ dots }, Math.round((wide - sign.width / 2) / 2), Math.round(mid - sign.high / 4)); }
  if (CAPITALS[key]) { const s = set(key, SMALL); return move(s, at(s.width), middle ? Math.round(mid - 2.5) : 2); }
  if (SHIFTED[key] && print.at === 'top') return [3, 4, 5].flatMap((y) => [...bar(at(5), y, 2), ...(y < 5 ? bar(at(5) + 3, y, 2) : [])]);
  if (SHIFTED[key]) return middle ? [...bar(at(2), Math.round(mid) - 3, 2), ...bar(at(2), Math.round(mid), 2), ...bar(at(2), Math.round(mid) + 1, 2)] : [...bar(x, 3, 2), ...bar(x, 6, 2), ...bar(x, 7, 2)];
  const text = label(key, print, units, real), words = ICONS[text] ? [''] : text.split(' '), long = words.map((w) => Math.max(3, Math.round(set(w, SMALL).width / 2)));
  const all = long.reduce((a, n) => a + n + 1, -1), y = middle ? Math.round(mid) - 1 : corner ? 5 : 3;
  if (all > wide - 6 && long.length > 1) return long.flatMap((n, j) => bar(at(n), y - 1 + j * 3, n));
  let i = at(all);
  return long.flatMap((n) => { const line = bar(i, y, n); i += n + 1; return line; });
}

/**
 * The dots that spell out a key's legend, from the top left corner of the key.
 *
 * key     what the key does: 'Q', '1', 'Shift', '↑'
 * wide    how wide the key is, in dots                 per   dots to a key: 32, or 16 for a small picture
 * x       where the top of the key starts              mid   how far down the middle of the top is
 * print   which of PRINTS it is printed like            real  how wide the key really is, if it is drawn narrower
 */
export function legendDots(key, { wide, per, x, mid, print, real = wide / per }) {
  key = nameOf(key, wide / per);
  if (!key.trim()) return [];
  const how = PRINTS[print], units = wide / per;
  if (per < 32) return small(key, wide, x + 1, mid, how, units, real);
  return how.at === 'left' ? upperLeft(key, x + 2, wide, how, units, real) : how.at === 'middle' ? centred(key, wide, mid, how, units, real) : how.at === 'top' ? atop(key, wide, how, units, real) : corner(key, wide, x + 2);
}

// GMK Dots has a spot of colour in place of every word, and a bar on the wide keys.
const SPOTS = { grey: '#8b91ad', yellow: '#f1c232', green: '#4fc98f', red: '#ee4b5e', orange: '#f58f4f', blue: '#45b5ea', purple: '#8f63f0' };
const SPOT_OF = { Esc: 'orange', Tab: 'grey', Backspace: 'grey', 'Caps Lock': 'green', Control: 'red', Code: 'purple', Alt: 'blue', Fn: 'orange', Ctrl: 'red', '←': 'grey', '↓': 'grey', '→': 'grey', '↑': 'grey',
  Print: 'grey', Lock: 'grey', Pause: 'grey', Ins: 'yellow', Home: 'green', PgUp: 'orange', Del: 'red', End: 'blue', PgDn: 'purple', M1: 'grey', M2: 'grey', M3: 'grey' };
export const spotColour = (key, ink) => SPOTS[/^F\d/.test(key) ? 'grey' : SPOT_OF[ALIASES[key] ?? key]] ?? ink;

/** The spot itself, as rows of [x, y, width]. */
export function spotRows(wide, per, mid) {
  const d = Math.round(per * 0.22), long = wide >= per * 1.5 ? Math.max(d, wide - per) : d, left = Math.round((wide - long) / 2), top = Math.round(mid - d * 0.65);
  return Array.from({ length: d }, (_, j) => { const v = (j + 0.5) / d * 2 - 1, cut = Math.round((1 - Math.sqrt(1 - v * v)) * d / 2); return [left + cut, top + j, long - cut * 2]; });
}
