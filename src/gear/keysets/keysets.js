// Keycap sets: the stock keys an artisan sits among. Facts and prices come from
// "reports/Keycap sets, demand and rarity.md", which says where each was found.
//
// made    how many of the main kit were sold, where the archive recorded it
// buy     what the letters and modifiers cost in the group buy, in dollars
// resale  what they fetch now. `sure` marks tracked prices; the rest are our estimate
// about   where its colours come from, in a line
//
// The first fifty or so are here, and the rest are in moresets.js.
//
// Colours were read off each set's own pictures, key by key: the kit pictures that matrixzj.github.io
// keeps, Milktooth's for KAT Milkshake and the MT3 sets, and a shop's photos of ePBT Grey-White. Where the main keys have
// no accents but the kit has some to swap in, Esc and Enter wear those. A legend that could hardly be
// read on its plastic is drawn darker or lighter than it is.

import { familyOf } from '../../caps/caps.js';
import { MORE } from './moresets.js';
import { MORE2 } from './moresets2.js';

/**
 * The shape of each profile, in millimetres. The numbers for OEM, Cherry, SA and MT3 are from
 * the KeyV2 CAD models (github.com/rsheldiii/KeyV2), and so are the plan and height of DSA. Shops
 * give 7.4 or 7.6 for DSA, but photos of whole keys show its rim at 8.1 or a little more. KAT and
 * XDA are from the models in github.com/riskable/keycap_playground and the outlines on keycaps.info,
 * which every other profile was checked against too. OEM's number row is the same as its F-row,
 * and its bottom row the same as its Z row. Two leans are from photos of real keys instead: 11 degrees
 * for those two rows of OEM, and 6 for Cherry's A row. So is the height of MT3's number row.
 * GMK Carbon R2 has the tall F-row and bottom row of Cherry's oldest keyboards, measured from photos
 * and checked against the CAD model in github.com/endeavoursc/cherry-mx-keycaps.
 * DCS is the middle of its maker's own drawing and both CAD models, and its tilts are printed on that drawing.
 * Up to about 2016 it had an F-row of its own; most sets since then use the number row's caps there.
 * DSS, KAM and G20 are from the CAD models and the outlines too. ASA is from one CAD model alone. MTNU was
 * read off two pictures of its side, which agree to about 0.4 mm, and PBS off its seller's own chart.
 * A few SA sets were made with its A row all over. matrixzj.github.io says which rows each one has.
 *
 * height  the tallest point of its tallest row      base   how deep a key is at the bottom
 * top     how deep its top is, front to back       back   how far the top sits towards the back
 * dish    how far the top is hollowed out          round  is that a bowl, or a scoop from side to side?
 * bulge   1 for straight walls, more for walls that swell before they close in
 * rows    the F-row, number, Q, A, Z and bottom rows: the height at the middle of the top, and its tilt in
 *         degrees. Below 0 it leans towards you, and above 0 away from you
 * lifts   the zone the shape shows off
 */
export const PROFILES = {
  oem: { name: 'OEM', height: 11.6, base: 18.05, top: 14.05, back: 1.75, dish: 1, round: false, bulge: 1, rows: [[11.2, -3], [11.2, -3], [9.45, 1], [9, 6], [9.25, 11], [9.25, 11]], lifts: null, about: 'What most keyboards come with' },
  cherry: { name: 'Cherry', height: 9.8, base: 18.16, top: 14.64, back: 2, dish: 0.65, round: false, bulge: 1, rows: [[9.8, 0], [9.8, 0], [7.45, 2.5], [6.55, 6], [7.35, 11.5], [7.35, 11.5]], lifts: 'frow', about: 'Low and sculpted, so the F-row stands out' },
  cherry0: { name: 'Tall Cherry', height: 13.2, base: 18.16, top: 14.64, back: 2, dish: 0.65, round: false, bulge: 1, rows: [[12.8, -3], [9.8, 0], [7.45, 2.5], [6.55, 6], [7.35, 11.5], [8.8, 17]], lifts: 'frow', about: 'Cherry with a much taller F-row, and a steeper bottom row' },
  sa: { name: 'SA', height: 16.5, base: 18.4, top: 12.7, back: 0, dish: 0.85, round: true, bulge: 2, rows: [[14.89, -13], [14.89, -13], [12.93, -7], [12.5, 0], [12.93, 7], [12.5, 0]], lifts: 'esc', about: 'Tall and round, and tallest at Esc' },
  sa3: { name: 'Uniform SA', height: 12.5, base: 18.4, top: 12.7, back: 0, dish: 0.85, round: true, bulge: 2, rows: Array(6).fill([12.5, 0]), lifts: 'arrows', about: 'SA with every row the same, so the arrows get noticed' },
  mt3: { name: 'MT3', height: 16.2, base: 18.6, top: 13, back: 0, dish: 1.6, round: true, bulge: 1.5, rows: [[14.7, -12.5], [13.4, -6], [10.7, -6], [10.7, 6], [11.6, 12], [11.6, 12]], lifts: 'wasd', about: 'Tall, with a deep dish under your fingers' },
  kat: { name: 'KAT', height: 13.5, base: 18.2, top: 12, back: 0.7, dish: 0.75, round: true, bulge: 1.7, rows: [[12.7, -7], [11.4, -2], [10.2, -4], [9, 0.5], [10.2, 5], [10.2, 5]], lifts: 'wasd', about: 'A shorter, smoother take on SA' },
  dsa: { name: 'DSA', height: 8.1, base: 18.24, top: 12.24, back: 0, dish: 1, round: true, bulge: 1.8, rows: Array(6).fill([8.1, 0]), lifts: 'arrows', about: 'Low, and every row the same, so the arrows get noticed' },
  xda: { name: 'XDA', height: 9.1, base: 18.1, top: 14.2, back: 0, dish: 0.9, round: true, bulge: 1.6, rows: Array(6).fill([9.1, 0]), lifts: 'arrows', about: 'Wide, flat tops, and every row the same' },
  dcs: { name: 'DCS', height: 8.85, base: 18.16, top: 14.15, back: 1.75, dish: 0.5, round: false, bulge: 1, rows: [[8.7, -1], [8.7, -1], [7, 3], [6.2, 7], [7, 16], [7, 16]], lifts: 'frow', about: 'Lower than Cherry, with steep bottom rows' },
  dcs5: { name: 'Tall DCS', height: 12.2, base: 18.16, top: 14.15, back: 1.75, dish: 0.5, round: false, bulge: 1, rows: [[11.5, -6], [8.7, -1], [7, 3], [6.2, 7], [7, 16], [7, 16]], lifts: 'frow', about: 'DCS with its own much taller F-row, as they made it for years' },
  kam: { name: 'KAM', height: 9.05, base: 18.3, top: 11.95, back: 0, dish: 1, round: true, bulge: 1.8, rows: Array(6).fill([9.05, 0]), lifts: 'arrows', about: 'KAT with every row the same, so the arrows get noticed' },
  dss: { name: 'DSS', height: 10.9, base: 18.24, top: 12.24, back: 0, dish: 1, round: true, bulge: 1.9, rows: [[10.5, -1], [10.5, -1], [8.6, 3], [7.9, 8], [9.1, 16], [7.9, 8]], lifts: 'frow', about: 'DSA with sculpted rows, so the F-row stands out' },
  asa: { name: 'ASA', height: 12.6, base: 18.15, top: 11.6, back: 1.75, dish: 1.3, round: true, bulge: 1.9, rows: [[12.55, 0.4], [12.55, 0.4], [10.75, 1.5], [9.95, 4], [10.5, 9.3], [10.5, 9.3]], lifts: 'esc', about: 'Round like SA but lower, and tallest at Esc' },
  g20: { name: 'G20', height: 6.8, base: 18.16, top: 14.3, back: 0.9, dish: 0, round: false, bulge: 1, rows: Array(6).fill([6.5, 2.5]), lifts: 'arrows', about: 'Very low and flat, so the arrows get noticed' },
  mtnu: { name: 'MTNU', height: 9.5, base: 18.2, top: 12, back: 0.2, dish: 1, round: true, bulge: 1.7, rows: [[8.85, -6], [8.85, -6], [7.05, -7], [6.75, 4.5], [6.95, 8.5], [6.95, 8.5]], lifts: 'wasd', about: 'About as low as Cherry, with a round dish under your fingers' },
  pbs: { name: 'PBS', height: 7.43, base: 18.3, top: 12.6, back: 0, dish: 1.2, round: true, bulge: 1.8, rows: Array(6).fill([7.43, 0]), lifts: 'arrows', about: 'Lower than DSA with a deeper dish, and every row the same' },
};

/** The rows of one set. SA was sold with a flat bottom row or a tilted one, so a set can have a `bottom` of its own. */
export const rowsOf = (k) => { const { rows } = PROFILES[k.profile]; return k.bottom ? [...rows.slice(0, 5), k.bottom] : rows; };

/** `shine` is the share of its own Clout a set loses at each meetup it is used for. */
export const MATERIALS = {
  abs: { name: 'ABS', shine: 0.1, about: 'Rich colour, but it goes shiny with use' },
  pbt: { name: 'PBT', shine: 0, about: 'Slightly rough, and never goes shiny' },
  pom: { name: 'POM', shine: 0, about: 'Slippery and quiet, and hard to put legends on' },
  pc: { name: 'Polycarbonate', shine: 0.04, about: 'Clear, so the lights show through' },
  ceramic: { name: 'Ceramic', shine: 0, about: 'Glazed and fired, cold to the touch, and always glossy' },
  metal: { name: 'Metal', shine: 0, about: 'Cold, heavy and loud, and nothing you do will wear it down' },
};

export const LEGENDS = { double: 'doubleshot', dye: 'dye-sublimated', laser: 'laser-etched', blank: 'blank' };

const GMK = { maker: 'GMK', profile: 'cherry', material: 'abs', legends: 'double' };
const SP = { maker: 'Signature Plastics', profile: 'sa', material: 'abs', legends: 'double' };
const SP3 = { ...SP, profile: 'sa3', print: 'sa' };
const SP4 = { ...SP, bottom: [12.93, 7] };
const DSA = { maker: 'Signature Plastics', profile: 'dsa', material: 'pbt', legends: 'dye' };
const DROP = { maker: 'Drop', profile: 'mt3', material: 'abs', legends: 'double' };
const SHOP = { maker: 'No brand', generic: true };

// Each key colour is [plastic, legend], for letters, modifiers and accents.
// `named` finds the artisans whose colorway shares the set's name. `print` is how its legends
// are printed, in setlegend.js, for a set that isn't printed like the rest of its profile. `keys`
// has the keys that aren't coloured like their part. 'Right Shift' is the one after the letters, if
// the two differ. `rest` names the part that modifiers without a colour of their own look like.
const F1_4 = ['F1', 'F2', 'F3', 'F4'], F5_8 = ['F5', 'F6', 'F7', 'F8'], F9_12 = ['F9', 'F10', 'F11', 'F12'], F1_12 = [...F1_4, ...F5_8, ...F9_12];
const ARROWS = ['←', '↓', '→', '↑'], LOCKS = ['Print', 'Lock', 'Pause'], NAV = ['Ins', 'Home', 'PgUp', 'Del', 'End', 'PgDn'];
const on = (colours, ...names) => Object.fromEntries(names.flat().map((name) => [name, colours]));
const SHAKE = { pink: '#f491a9', yellow: '#f8ec92', teal: '#6ce4d0', purple: '#ba93dd', blue: '#54d0ea', orange: '#f0a88a' }, shake = (colour) => [SHAKE[colour], '#2b3246'];
const LIST = {
  stock: { ...SHOP, name: 'Stock Black', profile: 'oem', material: 'abs', legends: 'laser', resale: 5, plain: true, alpha: ['#3a3a40', '#c9c9cf'], mod: ['#2e2e34', '#c9c9cf'], accent: ['#2e2e34', '#c9c9cf'] },

  // In stock at any shop. These stand for a kind of set, not for one product.
  bow: { ...SHOP, name: 'Black on White', profile: 'cherry', material: 'pbt', legends: 'dye', buy: 40, resale: 32, alpha: ['#efece4', '#2a2a2e'], mod: ['#efece4', '#2a2a2e'], accent: ['#dedad0', '#2a2a2e'], named: /\bbow\b/i },
  office: { ...SHOP, name: 'Office Grey', profile: 'xda', material: 'pbt', legends: 'dye', buy: 35, resale: 26, alpha: ['#e3dfd3', '#4a4a4c'], mod: ['#9b9a94', '#2c2c2e'], accent: ['#c8553d', '#2c2c2e'] },
  pudding: { ...SHOP, name: 'Clear Caps', profile: 'oem', print: 'pudding', material: 'pc', legends: 'double', buy: 38, resale: 24, alpha: ['#c9d8ee', '#33415c'], mod: ['#a9bfe0', '#33415c'], accent: ['#e6b8dc', '#4c2c50'] },
  blanks: { ...SHOP, name: 'Black Blanks', profile: 'cherry', material: 'pom', legends: 'blank', buy: 65, resale: 58, alpha: ['#26262b', '#26262b'], mod: ['#26262b', '#26262b'], accent: ['#33333a', '#33333a'] },
  greywhite: { maker: 'EnjoyPBT', name: 'ePBT Grey-White', profile: 'cherry', material: 'abs', legends: 'double', buy: 60, resale: 40, sure: true, alpha: ['#e9e7e0', '#7a2a62'], mod: ['#6f7683', '#0f3d99'], accent: ['#6f7683', '#0f3d99'] },

  // GMK: Cherry profile, doubleshot ABS.
  olivia: { ...GMK, name: 'GMK Olivia++', designer: 'olivia', year: 2019, made: 4042, buy: 110, resale: 250, sure: true, alpha: ['#e2e0d8', '#33302e'], mod: ['#2f2d2b', '#dcad9b'], accent: ['#dcad9b', '#33302e'], named: /\bolivia/i },
  olivia3: { ...GMK, name: 'GMK Olivia R3', designer: 'olivia', year: 2023, buy: 99, resale: 130, sure: true, alpha: ['#e2e0d8', '#33302e'], mod: ['#2f2d2b', '#dcad9b'], accent: ['#dcad9b', '#33302e'], keys: on(['#dcad9b', '#33302e'], ARROWS), named: /\bolivia/i },
  laser: { ...GMK, name: 'GMK Laser R2', designer: 'MiTo', year: 2020, made: 4317, buy: 110, resale: 85, sure: true, alpha: ['#33217a', '#2fc6d6'], mod: ['#29244f', '#f0509c'], accent: ['#ec3f8c', '#2a1a5c'], named: /\blaser/i },
  bento: { ...GMK, name: 'GMK Bento R2', designer: 'biip', year: 2020, made: 5001, buy: 125, resale: 100, sure: true, alpha: ['#f0e4e1', '#3f5f76'], mod: ['#44647a', '#f0a09a'], accent: ['#eb7374', '#fbeeea'], keys: on(['#eb7374', '#fbeeea'], ARROWS), named: /\bbento/i },
  botanical: { ...GMK, name: 'GMK Botanical', designer: 'Hazzy', year: 2020, made: 2021, buy: 120, resale: 110, alpha: ['#d9dfe1', '#3e5450'], mod: ['#455552', '#9aaaa7'], accent: ['#6f9a90', '#3e5450'], named: /\bbotanical/i },
  dots: { ...GMK, name: 'GMK Dots R2', designer: 'biip', year: 2021, made: 7382, buy: 130, resale: 110, dots: true, alpha: ['#32354a', '#f1f1f4'], mod: ['#32354a', '#f1c232'], accent: ['#32354a', '#35c98f'], named: /\bdots\b/i },
  dolch: { ...GMK, name: 'GMK Modern Dolch 2', designer: 'janglad', year: 2020, made: 7107, buy: 100, resale: 130, sure: true, alpha: ['#767a7d', '#f2f3f3'], mod: ['#4a4c50', '#e9eaea'], accent: ['#83dbd2', '#27484a'], keys: on(['#c25c70', '#fbe9ec'], 'Esc'), named: /\bdolch\b/i },
  dolchlight: { ...GMK, name: 'GMK Modern Dolch Light', designer: 'janglad', year: 2020, made: 3008, buy: 100, resale: 115, sure: true, alpha: ['#dcdcda', '#4b4b4c'], mod: ['#b1b1b0', '#3e3e3d'], accent: ['#e28d9d', '#5a2430'], keys: on(['#a3c8be', '#2f433f'], 'Enter'), named: /\bdolch\b/i },
  minimal: { ...GMK, name: 'GMK Minimal R2', designer: 'janglad', year: 2020, made: 5043, buy: 100, resale: 85, alpha: ['#e6e1d9', '#4d4843'], mod: ['#e6e1d9', '#4d4843'], accent: ['#e6e1d9', '#4d4843'], named: /\bminimal/i },
  retro: { ...GMK, name: 'GMK 9009 R2', designer: 'justnits', year: 2017, made: 727, buy: 149, resale: 150, sure: true, alpha: ['#e4e4db', '#3b3b38'], mod: ['#b4b1a4', '#3b3b38'], accent: ['#dfc1c3', '#3b3b38'], keys: on(['#dfc1c3', '#3b3b38'], 'Ins'), named: /\b9009\b/ },
  mizu: { ...GMK, name: 'GMK Mizu', designer: 'Rensuya', year: 2019, made: 873, buy: 135, resale: 150, sure: true, alpha: ['#accadb', '#27323c'], mod: ['#2b3742', '#d5dfe4'], accent: ['#d9d9d6', '#27323c'], named: /\bmizu\b/i },
  noire: { ...GMK, name: 'GMK Noire', designer: 'gasp', year: 2020, made: 1765, buy: 140, resale: 160, sure: true, alpha: ['#2f2f30', '#d8c8ae'], mod: ['#2f2f30', '#d8c8ae'], accent: ['#c9bba7', '#2b2b2b'], keys: on(['#c9bba7', '#2b2b2b'], ARROWS), named: /\bnoire?\b/i },
  samurai: { ...GMK, name: 'GMK Red Samurai R2', designer: 'RedSuns', year: 2020, made: 648, buy: 125, resale: 120, sure: true, alpha: ['#6e2f3e', '#d9b866'], mod: ['#38393b', '#d9b866'], accent: ['#b89a5c', '#3a1720'], named: /\bsamurai\b/i },
  striker: { ...GMK, name: 'GMK Striker R2', designer: 'Zambumon', year: 2021, buy: 110, resale: 120, sure: true, alpha: ['#3560a0', '#f0f4f8'], mod: ['#3560a0', '#f0f4f8'], accent: ['#414663', '#f0f4f8'], named: /\bstriker\b/i },
  nautilus: { ...GMK, name: 'GMK Nautilus R2', designer: 'Zambumon', year: 2020, made: 1371, buy: 115, resale: 150, sure: true, alpha: ['#0f587d', '#56c3c9'], mod: ['#23365a', '#f0c23a'], accent: ['#ecb924', '#1d3050'], named: /\bnautilus\b/i },
  serika: { ...GMK, name: 'GMK Serika', designer: 'Zambumon', year: 2018, made: 446, buy: 140, resale: 100, sure: true, alpha: ['#dcdcd0', '#38393c'], mod: ['#f3c51a', '#38393c'], accent: ['#35363a', '#dcdcd0'], named: /\bserika\b/i },
  metropolis: { ...GMK, name: 'GMK Metropolis R2', designer: 'Nephlock', year: 2021, made: 2638, buy: 120, resale: 130, alpha: ['#2f414b', '#44d3b5'], mod: ['#2f414b', '#eab251'], accent: ['#d2553a', '#2b1712'], keys: { ...on(['#efb754', '#24343d'], 'Esc'), ...on(['#45d3b5', '#16423d'], 'Enter'), ...on(['#d2553a', '#2b1712'], 'Fn'), ...on(['#2f414b', '#dc5a40'], 'Shift', 'Control', 'Code', 'Alt', ARROWS), ...on(['#2f414b', '#44d3b5'], F5_8) }, named: /\bmetropolis\b/i },
  bingsu: { ...GMK, name: 'GMK Bingsu', designer: 'Rise', year: 2019, made: 730, buy: 130, resale: 200, sure: true, alpha: ['#8a6272', '#f0e6ea'], mod: ['#4c3b42', '#e8d8de'], accent: ['#e6dfe3', '#5f3f4d'], named: /\bbingsu\b/i },
  taro: { ...GMK, name: 'GMK Taro R2', designer: 'pwade3', year: 2020, made: 1248, buy: 110, resale: 120, alpha: ['#a59bd2', '#231c30'], mod: ['#1b1727', '#b7ade2'], accent: ['#35c6c4', '#17303a'], keys: { ...on(['#1b1727', '#b7ade2'], F1_12), ...on(['#f0c01b', '#4a2c03'], 'Enter') }, named: /\btaro\b/i },
  eighty: { ...GMK, name: 'GMK 8008', year: 2019, made: 1718, buy: 130, resale: 130, alpha: ['#8e93a8', '#2a2f3a'], mod: ['#3a414d', '#fc568a'], accent: ['#fc568a', '#3a414d'], named: /\b8008\b/ },
  dracula: { ...GMK, name: 'GMK Dracula', designer: 'pikku-allu', year: 2019, made: 3006, buy: 130, resale: 130, alpha: ['#3c3f53', '#f5f5f2'], mod: ['#24242f', '#f5f5f2'], accent: ['#24242f', '#ff79c6'], keys: { ...on(['#24242f', '#8be9fd'], 'Esc', 'Shift'), ...on(['#24242f', '#ff79c6'], 'Backspace', 'Tab', 'Code'), ...on(['#24242f', '#bd93f9'], 'Caps Lock', 'Enter', 'Alt'), ...on(['#24242f', '#f1fa8c'], 'Control'), ...on(['#24242f', '#50fa7b'], 'Fn') }, named: /\bdracula\b/i },
  camping: { ...GMK, name: 'GMK Camping', designer: 'kingnestea', year: 2018, made: 365, buy: 175, resale: 220, alpha: ['#ece3d6', '#3d5a42'], mod: ['#4d6c53', '#ece3d6'], accent: ['#7e3b3c', '#f0dfd2'], named: /\bcamping\b/i },
  phantom: { ...GMK, name: 'GMK Phantom', designer: 'briano1905', year: 2018, made: 256, buy: 145, resale: 230, alpha: ['#432c61', '#d9c98e'], mod: ['#432c61', '#d9c98e'], accent: ['#cbb97a', '#37244f'], keys: on(['#cbb97a', '#37244f'], ARROWS), named: /\bphantom\b/i },
  dmg: { ...GMK, name: 'GMK DMG R2', designer: 'TheKeyCompany', year: 2019, buy: 149, resale: 250, sure: true, alpha: ['#cfcbc0', '#33229a'], mod: ['#8d8e8f', '#33229a'], accent: ['#a0336b', '#f1d9e4'], keys: on(['#8d8e8f', '#a0336b'], 'Ins', 'Home', 'PgUp'), named: /\bdmg\b/i },
  vaporwave: { ...GMK, name: 'GMK Vaporwave', designer: 'NaturalPack', year: 2019, made: 780, buy: 125, resale: 170, alpha: ['#a9aaf4', '#c01a96'], mod: ['#5c42b4', '#53d8f2'], accent: ['#34cdfb', '#3b2a8a'], named: /\bvapou?rwave\b/i },
  fuji: { ...GMK, name: 'GMK Fuji', designer: 'ttom', year: 2021, made: 1450, buy: 130, resale: 120, alpha: ['#dde1e4', '#4b5865'], mod: ['#758492', '#324254'], accent: ['#dcbfd8', '#5a4560'], named: /\bfuji\b/i },
  terminal: { ...GMK, name: 'GMK Terminal R2', year: 2018, made: 282, buy: 159, resale: 210, alpha: ['#3a3b3c', '#93c51f'], mod: ['#3a3b3c', '#93c51f'], accent: ['#79a615', '#1d2609'], named: /\bterminal\b/i },
  handarbeit: { ...GMK, name: 'GMK Handarbeit', designer: 'cocobrais', year: 2019, made: 230, buy: 155, resale: 240, alpha: ['#b32410', '#fbeee6'], mod: ['#0b5bac', '#f0f5fa'], accent: ['#d3ad1c', '#ffffff'], keys: {
    ...on(['#b32410', '#fbeee6'], 'Esc', 'Control', 'Code', 'Alt', 'Fn', 'PgUp', 'PgDn'), ...on(['#7a4a9c', '#fbf5fd'], 'Backspace', 'Tab', 'Caps Lock', 'Shift'), ...on(['#0b5bac', '#f0f5fa'], 'F1', 'F2', 'F3', 'F4', [...'[]\\;\',./']),
    ...on(['#d3ad1c', '#ffffff'], 'F9', 'F10', 'F11', 'F12', 'F', 'J', 'Space', 'Ins', 'Del', '↑'), ...on(['#7fae1f', '#ffffff'], [...'1234567890'], 'Home', 'End', '↓'), ...on(['#e3bfc2', '#7a525a'], F5_8), ...on(['#217a33', '#ffffff'], LOCKS), ...on(['#cf6f1e', '#ffffff'], '←', '→') }, named: /\bhandarbeit\b/i },
  carbon: { ...GMK, profile: 'cherry0', print: 'cherry', name: 'GMK Carbon R2', designer: 'T0mb3ry', year: 2018, made: 362, buy: 160, resale: 240, alpha: ['#d8ccb2', '#454442'], mod: ['#4a4a4a', '#ee7a2b'], accent: ['#ea6f22', '#33231a'], keys: { ...on(['#ea6f22', '#33231a'], ARROWS, F5_8, LOCKS), ...on(['#4a4a4a', '#ee7a2b'], F1_4, F9_12) }, named: /\bcarbon\b/i },
  hyperfuse: { ...GMK, name: 'GMK Hyperfuse Redux', designer: 'BunnyLake', year: 2017, buy: 169, resale: 410, sure: true, alpha: ['#dcdddb', '#7a55b8'], mod: ['#a3a4a3', '#0c5f5a'], accent: ['#3cbab2', '#4d2f86'], named: /\bhyper ?fuse/i },

  // Signature Plastics SA: tall, doubleshot ABS.
  sacarbon: { ...SP4, name: 'SA Carbon R2', designer: 'T0mb3ry', year: 2017, made: 2355, buy: 78, resale: 140, alpha: ['#e8d6b9', '#4a4642'], mod: ['#4b4b4b', '#ff7a2a'], accent: ['#ff6a01', '#3a1c08'], keys: { ...on(['#ff6a01', '#3a1c08'], ARROWS, F5_8, LOCKS), ...on(['#4b4b4b', '#ff7a2a'], F1_4, F9_12, '`', '\\') }, named: /\bcarbon\b/i },
  bliss: { ...SP, name: 'SA Bliss R2', designer: 'Minterly', year: 2020, made: 1651, buy: 130, resale: 130, alpha: ['#5a5b5e', '#f0ddd7'], mod: ['#5a5b5e', '#f0ddd7'], accent: ['#f1dbd5', '#5a5b5e'], keys: on(['#f1dbd5', '#5a5b5e'], 'Space'), named: /\bbliss\b/i },
  salaser: { ...SP, name: 'SA Laser', designer: 'MiTo', year: 2019, made: 955, buy: 119, resale: 130, alpha: ['#2f1787', '#35c9d8'], mod: ['#2a2054', '#ea4a98'], accent: ['#2a2054', '#ea4a98'], keys: on(['#2a2054', '#ea4a98'], '`', '\\'), named: /\blaser/i },
  samizu: { ...SP3, name: 'SA Mizu', designer: 'Rensuya', year: 2020, made: 1425, buy: 140, resale: 130, alpha: ['#d0eefa', '#1f2844'], mod: ['#343c5a', '#d0eefa'], accent: ['#f4f8f8', '#1f2844'], keys: on(['#343c5a', '#d0eefa'], '`', '\\'), named: /\bmizu\b/i },
  dualshot: { ...SP, name: 'SA Dual Shot', year: 2020, made: 1002, buy: 125, resale: 175, sure: true, alpha: ['#7c7f7f', '#33393c'], mod: ['#7c7f7f', '#33393c'], accent: ['#7c7f7f', '#8f1d1c'], keys: { ...on(['#7c7f7f', '#8f1d1c'], '`', 'Backspace'), ...on(['#7c7f7f', '#f0cd62'], 'Tab', '\\'), ...on(['#7c7f7f', '#0a4f50'], 'Caps Lock', 'Enter'), ...on(['#7c7f7f', '#123f70'], 'Shift') }, named: /\bdual ?shot\b/i },
  espresso: { ...SP4, name: 'SA Espresso', designer: 'JPoc', year: 2021, made: 979, buy: 120, resale: 240, sure: true, alpha: ['#a34f28', '#f0c79a'], mod: ['#4a2c23', '#f3d3b8'], accent: ['#b85f2a', '#f3c79c'], keys: { ...on(['#4a2c23', '#f3d3b8'], 'Esc', 'Enter', '`', '\\'), ...on(['#b85f2a', '#f3c79c'], F1_4, F9_12, [...'1234567890-=']), ...on(['#7d452f', '#f3d3b8'], [...'ZXCVBNM,./'], 'Space') }, named: /\bespresso\b/i },
  oblivion: { ...SP, name: 'SA Oblivion R2', designer: 'Oblotzky', year: 2020, made: 1168, buy: 133, resale: 140, alpha: ['#667073', '#eef0f0'], mod: ['#494b4e', '#dedcd6'], accent: ['#494b4e', '#fc5f4a'], keys: { ...on(['#494b4e', '#beb6e6'], 'Backspace', 'Tab'), ...on(['#494b4e', '#9fd06f'], 'Caps Lock', 'Enter'), ...on(['#494b4e', '#f6a810'], 'Shift'), ...on(['#494b4e', '#259fcd'], 'Control', 'Code', 'Alt', 'Fn') }, named: /\boblivion\b/i },
  godspeed: { ...SP, name: 'SA Godspeed', designer: 'MiTo', year: 2016, made: 868, buy: 72, resale: 130, alpha: ['#dcd5ca', '#2c2c2c'], mod: ['#6a96b5', '#f3f1ea'], accent: ['#f5ea66', '#3d3a12'], keys: on(['#f5ea66', '#3d3a12'], 'Del'), named: /\bgod ?speed\b/i },
  retro76: { ...SP3, name: 'SA 1976', designer: 'Engicoder', year: 2016, made: 863, buy: 70, resale: 190, alpha: ['#6f4119', '#7fd8ba'], mod: ['#5ccdba', '#4a3216'], accent: ['#e46502', '#fff0dc'], keys: {
    ...on(['#5ccdba', '#4a3216'], 'Esc', 'F1', 'F2', 'F3', [...'`123QWA']), ...on(['#d63d1b', '#fde3c0'], 'F4', 'Code', [...'4ESZ']), ...on(['#e46502', '#fff0dc'], 'Alt', [...'5RDX']), ...on(['#ddb641', '#4a3216'], 'F5', [...'6TFC']),
    ...on(['#6f4119', '#7fd8ba'], 'F6', 'F7', 'F8', LOCKS, NAV, ARROWS, 'Backspace', 'Enter', 'Fn', 'Right Shift', 'Right Alt', 'Right Code', 'Right Control') }, named: /\b1976\b/ },
  pulse: { ...SP, name: 'SA Pulse R3', designer: 'MiTo', year: 2018, made: 1435, buy: 95, resale: 110, alpha: ['#2b2b2d', '#2fc3cf'], mod: ['#2fb8c6', '#0a1c22'], accent: ['#2fb8c6', '#0a1c22'], keys: on(['#2fb8c6', '#0a1c22'], '`', '\\'), named: /\bpulse\b/i },
  jukebox: { ...SP4, name: 'SA Jukebox R2', designer: 'livingspeedbump', year: 2016, made: 843, buy: 64, resale: 150, alpha: ['#ece6c6', '#c03a48'], mod: ['#8adbba', '#a02c3c'], accent: ['#ae1521', '#f3ead0'], keys: on(['#8adbba', '#a02c3c'], 'Enter'), named: /\bjuke ?box\b/i },
  budapest: { ...SP4, name: 'SA Grand Budapest', designer: 'Madeo', year: 2016, made: 193, buy: 185, resale: 290, alpha: ['#f2c9d6', '#722a6e'], mod: ['#5f2a5a', '#dc3a34'], accent: ['#5f2a5a', '#dc3a34'], keys: on(['#f2c9d6', '#722a6e'], NAV), named: /\bbudapest\b/i },
  ming: { ...SP, name: 'SA Ming', designer: 'HOQ', year: 2021, made: 100, buy: 227, resale: 320, alpha: ['#e8d9bf', '#6c3b7c'], mod: ['#592c66', '#f2dfb6'], accent: ['#bb1a1a', '#fbdc7a'], keys: {
    ...on(['#592c66', '#f2dfb6'], 'Esc', F1_4), ...on(['#6c3e78', '#f2dfb6'], F5_8, 'Space'), ...on(['#bb1a1a', '#fbdcb0'], F9_12, 'Backspace', 'Right Shift', 'Right Alt', 'Right Code', 'Right Fn', 'Right Control'),
    ...on(['#eea80f', '#6c2107'], LOCKS, NAV, ARROWS), ...on(['#e8d9bf', '#bb1a1a'], [...'0-=OP[]\\KL;\'M,./']), ...on(['#e8d9bf', '#4f2459'], [...'`12345QWERASDZX']) }, named: /\bming\b/i },

  // Everything else.
  ferrous: { ...DSA, name: 'DSA Ferrous', designer: 'OneCreativeMind', year: 2019, buy: 125, resale: 105, alpha: ['#d3d2cc', '#4a4b50'], mod: ['#6a6d72', '#2b2d31'], accent: ['#ee6146', '#4a1a12'], keys: { ...on(['#ee6146', '#4a1a12'], ARROWS), ...on(['#6a6d72', '#2b2d31'], '`', '\\', 'Space') }, named: /\bferrous\b/i },
  alchemy: { ...DSA, name: 'DSA Alchemy', designer: 'ChrisSwires', year: 2018, buy: 100, resale: 95, alpha: ['#d6cdb8', '#7d5646'], mod: ['#bfc1c0', '#7d5646'], accent: ['#f0962c', '#6b3f16'], keys: { ...on(['#bfc1c0', '#7d5646'], F1_4, F9_12), ...on(['#d6cdb8', '#7d5646'], F5_8) }, named: /\balchemy\b/i },
  milkshake: { maker: 'Keyreative', name: 'KAT Milkshake', designer: 'biip', profile: 'kat', print: 'milkshake', material: 'pbt', legends: 'double', buy: 99, resale: 100, sure: true, alpha: ['#f7f6f3', '#2b3246'], mod: shake('pink'), accent: shake('teal'),
    rest: 'alpha', keys: { Esc: shake('pink'), Control: shake('pink'), Shift: shake('yellow'), Backspace: shake('yellow'), Del: shake('yellow'), Enter: shake('teal'), Code: shake('purple'), Alt: shake('blue'), Fn: shake('orange') },
    named: /\bmilkshake\b/i },
  mt3godspeed: { ...DROP, name: 'MT3 Godspeed', designer: 'MiTo', print: 'godspeed', material: 'pbt', legends: 'dye', buy: 100, resale: 50, sure: true, alpha: ['#dcd5ca', '#2c2c2c'], mod: ['#93b7d3', '#2c2c2c'], accent: ['#93b7d3', '#2c2c2c'], named: /\bgod ?speed\b/i },
  mt3wob: { ...DROP, name: 'MT3 White on Black', buy: 100, resale: 48, sure: true, alpha: ['#2a2a2d', '#f2f2f0'], mod: ['#2a2a2d', '#f2f2f0'], accent: ['#f2f2f0', '#2a2a2d'], named: /\bwob\b/i },
};

// Where the colours of each come from, in a line. The ones in moresets.js have theirs beside them.
const ABOUT = {
  bow: 'Dark letters on off-white. Every shop has one, and nobody was ever wrong to buy it.',
  office: 'The greys of an office from before the internet, with one brick-red Esc for emergencies.',
  pudding: 'Clear sides and a coloured top, so that the lights underneath have somewhere to go.',
  blanks: 'Nothing on them at all. You find out quickly whether you really know where the keys are.',
  greywhite: 'White letters and blue-grey modifiers, after the keyboards that came with old office terminals.',
  olivia: 'Cream and charcoal with rose gold legends. Four thousand people wanted this one, and most of them kept it.',
  olivia3: 'The same cream, charcoal and rose gold, four years later, for everyone who had missed it twice.',
  laser: 'Purple, cyan and hot pink, like the cover of a video tape with a car and a sunset on it.',
  bento: 'Pale pink rice, blue-grey lacquer and a slice of salmon for Esc. Named after the packed lunch.',
  botanical: 'Soft greens from a greenhouse on a cloudy day, around pale grey letters.',
  dots: 'Every legend is a coloured dot, so all it tells you is that there is a key there.',
  dolch: 'Grey on darker grey, after the Dolch portable computers of the 1980s, with a touch of mint.',
  dolchlight: 'The same portable computers with the lights turned on: pale greys and a soft pink Esc.',
  minimal: 'One warm off-white with grey-brown legends, all over. The name is not a boast.',
  retro: 'After the Cherry 9009 keyboard, in two old beiges with pink and green where nobody expected them.',
  mizu: 'Mizu is Japanese for water: pale blue letters, and modifiers from where it gets deep.',
  noire: 'Charcoal with cream legends and a cream Esc, for people who like their films in black and white.',
  samurai: 'Dark red lacquer and gold legends, after a suit of samurai armour.',
  striker: 'The blue and white of the Japanese football team, all over, with Japanese letters beside the others.',
  nautilus: 'Teal and deep navy with brass yellow, after the submarine in Twenty Thousand Leagues Under the Sea.',
  serika: 'Off-white letters, bright yellow modifiers and dark legends. You can find this keyboard in the dark.',
  metropolis: 'A city at night: dark blue everywhere, and legends in the colours of its signs.',
  bingsu: 'Red bean and milk, after the Korean dessert of shaved ice.',
  taro: 'The pale purple of taro milk tea, with modifiers as dark as the pearls at the bottom.',
  eighty: 'Slate blue and hot pink. Type the number into an old calculator and turn it over.',
  dracula: 'After the Dracula colours for writing code, with a legend in pink, green and purple here and there.',
  camping: 'Tent canvas, pine green and a dark red blanket. No mosquitoes.',
  phantom: 'Deep purple with old gold legends, like the curtains of a theatre that is probably haunted.',
  dmg: 'The greys, the blue letters and the magenta buttons of the first Game Boy.',
  vaporwave: 'Lilac, purple and cyan, with magenta letters. It sounds like a shopping centre in 1989.',
  fuji: 'Snow, cloud and grey-blue stone, with a little pink of the morning, after the mountain.',
  terminal: 'Green letters on near black, after the screens that had only the one colour.',
  handarbeit: 'Handarbeit is German for work done by hand. It has every colour in the box, and uses all of them.',
  carbon: 'Warm beige, dark grey and orange, in the tall shape of Cherry\'s oldest keyboards.',
  hyperfuse: 'Light greys with purple and teal legends, after a pair of Nike shoes.',
  sacarbon: 'Cream, dark grey and a very certain orange. This is the tall one, and it came first.',
  bliss: 'Warm grey with rose legends, and rose where it wants to be noticed.',
  salaser: 'The purple, cyan and pink of Laser, in tall round keys that look even more like 1985.',
  samizu: 'The water colours of GMK Mizu on tall, round keys.',
  dualshot: 'Grey all over, with small legends in the colours of a PlayStation controller.',
  espresso: 'Coffee browns from light roast to dark, with crema for legends.',
  oblivion: 'Greys from a code editor, with legends in the colours it gives your mistakes.',
  godspeed: 'Cream, sky blue and a yellow Del, from the control rooms of the Apollo years.',
  retro76: 'Brown, orange, yellow and teal stripes across the keys, like the side of a van in 1976.',
  pulse: 'Black and bright cyan, like the inside of a science fiction film about computers.',
  jukebox: 'Cream, mint and cherry red, straight from a diner booth.',
  budapest: 'The pink and purple of a certain hotel in a certain film, down to the red of the lift.',
  ming: 'Purple, red, gold and ivory, after the robes and roofs of the Ming court.',
  ferrous: 'Iron and steel greys, with orange arrows for the part that has started to rust.',
  alchemy: 'Parchment and pewter with copper legends, and an orange for whatever is in the flask.',
  milkshake: 'White letters and a different pastel for nearly every modifier, with icons instead of words.',
  mt3godspeed: 'The Apollo colours again, on deep dished keys, with small words for the flight controllers.',
  mt3wob: 'White letters on black, in a shape made after old terminal keyboards.',
};

/** Which colour families go with these keys, where `of` says which set the letters, modifiers and accents are from. The keys that came with your keyboard go with nothing. */
export const familiesOf = (of) => [...new Set(Object.entries(of).flatMap(([part, k]) => (k.plain ? [] : [familyOf(k[part][0])])))];
const matchesOf = (k) => familiesOf({ alpha: k, mod: k, accent: k });

export const KEYSETS = Object.fromEntries(Object.entries({ ...LIST, ...MORE, ...MORE2 }).map(([id, k]) => [id, { id, about: ABOUT[id], ...k, matches: matchesOf(k) }]));
export const STARTER = 'stock';

/**
 * How a set gets to you. Runs that ended up worth far more than they cost are
 * over for good, so the only way to own one is to buy it from somebody.
 */
const real = Object.values(KEYSETS).filter((k) => !k.generic);
export const SHELF = Object.values(KEYSETS).filter((k) => k.generic && !k.plain).map((k) => k.id);
export const RUNNING = real.filter((k) => k.buy >= 90 && k.resale <= k.buy * 1.35).map((k) => k.id);
/** Shops ordered more of the popular sets than people wanted, and sell the rest for less than the group buy. */
export const EXTRAS = real.filter((k) => k.made >= 2000 && k.resale <= k.buy * 1.35 || k.id === 'greywhite' || k.maker === 'Drop').map((k) => k.id);
export const SECONDHAND = real.map((k) => k.id);

/** How often a set turns up second-hand: the more were made, the more often. */
export const supplyOf = (k) => Math.sqrt(k.made ?? 700);

export const RARITY = [[300, 'Very rare'], [1000, 'Scarce'], [2500, 'Uncommon'], [Infinity, 'Common']];
export const rarityOf = (k) => (k.generic ? 'In every shop' : k.made ? RARITY.find(([n]) => k.made < n)[1] : 'Run size unknown');
