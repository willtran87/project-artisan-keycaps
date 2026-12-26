// Bakes the drawn deskmats into mats/<id>.png.
//   node tools/mats.mjs [id ...]
// Those in tools/mats/ are drawn by hand after a print, a painting or a photograph that is free to use, and nothing
// here reads the original. A new one needs an entry with `art` in src/gear/mats/paintedmats.js. Those in tools/mats/ours/ are
// our own, for mats whose art is not free: on the same theme, and nothing like the real picture. Each file gives back a
// Pic (see kit.mjs) as many dots across and down as matDots() says, and one of ours also says what it `shows`.
// Those sentences go into src/gear/mats/ourmats.js, so that one is not to be edited.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { MATS, matDots } from '../src/gear/mats/deskmats.js';
import { png } from './mats/kit.mjs';

const only = process.argv.slice(2), here = (path) => new URL(path, import.meta.url);

const ours = {};
for (const file of readdirSync(here('mats/ours/')).filter((f) => f.endsWith('.mjs')).sort()) ours[file.slice(0, -4)] = (await import(`./mats/ours/${file}`)).shows;
const list = `// What is on the deskmats that have a drawing of our own. Written by tools/mats.mjs, from the drawings in tools/mats/ours/.\n\nexport const OURS = {\n${Object.entries(ours).map(([id, shows]) => `  '${id}': ${JSON.stringify(shows)},`).join('\n')}\n};\n`;
if (readFileSync(here('../src/gear/mats/ourmats.js'), 'utf8') !== list) writeFileSync(here('../src/gear/mats/ourmats.js'), list);

for (const m of Object.values(MATS).filter((m) => (m.art || ours[m.id]) && (!only.length || only.includes(m.id)))) {
  const [w, h] = matDots(m.size), pic = (await import(`./mats/${m.art ? '' : 'ours/'}${m.id}.mjs`)).default(w, h), file = png(pic);
  if (pic.w !== w || pic.h !== h) throw new Error(`${m.id} is ${pic.w} by ${pic.h} and has to be ${w} by ${h}`);
  writeFileSync(here(`../assets/mats/${m.id}.png`), file);
  console.log(m.id.padEnd(26), `${w} x ${h}`, `${pic.colours().length} colours`, `${(file.length / 1024).toFixed(1)} KB`);
}
