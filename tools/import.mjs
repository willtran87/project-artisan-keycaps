// Turns the Keycap Archivist catalog into the game's own compact lists.
//   node tools/import.mjs path/to/catalog.json
//
// catalog.json comes from github.com/keycap-archivist/database (db/catalog.json).
// Only names, edition sizes and ids are kept: no photos. The body shape of each
// sculpt is my own sorting, kept in data/shapes.txt as "id family". The ids of the
// photos go in dev/photoids.js, for the page that compares the caps with them.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const tidy = (s) => (s ?? '').replace(/[\u200b-\u200f\u2028-\u202e\ufeff]/g, '').replace(/\s+/g, ' ').trim();
const families = new Map(readFileSync(new URL('data/shapes.txt', root), 'utf8').trim().split(/\r?\n/).map((l) => l.split(' ')));

const catalog = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const makers = [], sculpts = [], colorways = [], photos = [], used = new Set(), missing = [];
for (const m of [...catalog].sort((a, b) => a.name.localeCompare(b.name))) {
  const at = makers.push(`${tidy(m.name)}\t${m.id}`) - 1;
  for (const s of m.sculpts) {
    // One id is used twice in the catalog, so the second gets a letter.
    let id = s.id;
    while (used.has(id)) id += 'b';
    used.add(id);
    if (!families.has(id)) missing.push(`${id} ${m.name}: ${s.name}`);
    sculpts.push([id, at, families.get(id) ?? 'mo', tidy(s.name)].join('\t'));
    colorways.push(s.colorways.map((c) => tidy(c.name) + (c.totalCount > 0 ? `\u001f${c.totalCount}` : '')).join('\t'));
    photos.push(s.colorways.map((c) => c.id).join(' '));
  }
}
const note = '// Made by tools/import.mjs from the Keycap Archivist catalog. Do not edit by hand.\n';
const pack = (file, fields) => writeFileSync(new URL(file, root), note + Object.entries(fields).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join(''));
pack('data/sculpts.js', { MAKERS: makers.join('\n'), SCULPTS: sculpts.join('\n') });
pack('data/colorways.js', { COLORWAYS: colorways.join('\n') });
mkdirSync(new URL('dev/', root), { recursive: true });
pack('dev/photoids.js', { PHOTO_IDS: photos.join('\n') });
console.log(`${makers.length} makers, ${sculpts.length} sculpts, ${colorways.reduce((a, l) => a + l.split('\t').length, 0)} colorways`);
if (missing.length) console.log(`${missing.length} new sculpts have no shape yet and use "mo" (monster). Add them to data/shapes.txt:\n${missing.join('\n')}`);
