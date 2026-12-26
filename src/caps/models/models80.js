// The last stand-ins, modelled from archive photos. Four mixed bags are made of several files.
import { begin, add, dist, cap } from '../../render/sdf.js';
import { model } from './models14.js';
import { MORE } from './models67.js';
import { H01, H02, H03, H05 } from './models81.js';
import { H06, H07, H08, H09, H10, H12, H13 } from './models82.js';
import './models83.js';
import './models84.js';
import './models85.js';
import './models86.js';
import './models87.js';
import './models88.js';
import './models89.js';

export { MORE };

const PALETTE = ['body', ...Array.from({ length: 23 }, (_, i) => `p${i + 1}`)].join(' '), ALL = Object.fromEntries(PALETTE.split(' ').slice(1).map((p) => [p, 'body']));
const plain = (x, y, z) => { begin(); add(cap(x, y, z, 0.7, 0.08, 0.05), 0); return dist(); };
const together = (list) => { const all = {}; for (const { shapes } of list) for (const k in shapes) { if (all[k]) throw Error(`two shapes called ${k}`); all[k] = shapes[k]; } return all; };

model('99423966', 'shirouu.kaps', 'Customs / Commissions', PALETTE, ALL, H01.first ?? plain, { step: H01.step, shapes: together([H01, H02, H03]) });
model('29d404e3', 'Azi Keycaps', 'Misc', PALETTE, ALL, H05.first ?? plain, { step: H05.step, shapes: together([H05, H06]) });
model('68e39519', 'TinyMakesThings', 'Clay Keycaps', PALETTE, ALL, H07.first ?? plain, { step: H07.step, shapes: together([H07, H08, H09, H10]) });
model('6923630b', 'Latrialum', 'One-offs & Misc.', PALETTE, ALL, H12.first ?? plain, { step: H12.step, shapes: together([H12, H13]) });
