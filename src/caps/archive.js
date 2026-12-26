// Every maker, sculpt and colorway in the Keycap Archivist catalog, as entries
// that behave just like the hand-made ones. Shapes and paint are only worked out
// when a cap is first drawn, so listing thousands of them costs next to nothing.

import { MAKERS, SCULPTS as ROWS } from '../../data/sculpts.js';
import { MATS, FALLBACK, shapeOf } from './families.js';

const makers = MAKERS.split('\n').map((l) => l.split('\t')[0]);

/** Shop titles carry extra words and dates that a cap label doesn't need. */
const label = (name) => name.replace(/\s*\(\d{4}[^)]*\)?\s*$/, '').replace(/\s*artisan( keycaps?)?\s*$/i, '').replace(/\s+[–-]\s+/g, ': ').trim() || name;

/** A sculpt nobody has modelled yet, wearing a shape from its family. */
class StandIn {
  constructor(maker, archive, family) {
    this.maker = maker;
    this.archive = archive;
    this.name = label(archive);
    this.family = family;
  }

  get map() { return this.shape().map; }
  get step() { return this.shape().step; }

  shape() {
    const { map, step } = shapeOf(this.family, this.maker, this.archive);
    Object.defineProperty(this, 'map', { value: map });
    Object.defineProperty(this, 'step', { value: step });
    return this;
  }
}
Object.assign(StandIn.prototype, { mats: MATS, fallback: FALLBACK, defaults: { pupil: '#1c181d', mouth: '#3a1a22', tooth: '#ece2c8' }, standIn: true, allParts: true });

/** Sculpt ids in the order of the colorway lists in data/colorways.js. */
export const ORDER = [];

/** Adds every sculpt that has no model yet, and links the modelled ones to the archive. */
export function addArchive(sculpts) {
  const modelled = new Map(Object.entries(sculpts).map(([id, s]) => [`${s.maker}/${s.archive}`, id]));
  const rows = ROWS.split('\n'), ids = new Set(rows.map((r) => `k${r.split('\t', 1)[0]}`));
  for (const row of rows) {
    const [id, m, family, name] = row.split('\t'), maker = makers[m];
    const key = `${maker}/${name}`, named = modelled.get(key);
    const own = sculpts[`k${id}`] ? `k${id}` : ids.has(named) ? undefined : named; // its own id, or a named sculpt like 'blinky'
    if (own === named) modelled.delete(key); // two sculpts can share a maker and a name
    if (own) sculpts[own].family = family;
    else sculpts[`k${id}`] = new StandIn(maker, name, family);
    ORDER.push(own ?? `k${id}`);
  }
  return sculpts;
}
