// What the game says about a keycap set. Shared by the shops and the catalogue page.

import { LEGENDS, MATERIALS, PROFILES, rarityOf } from './keysets.js';
import { baseFlex } from '../../season/setmarket.js';

const capital = (s) => s[0].toUpperCase() + s.slice(1);

/** "Cherry profile, doubleshot ABS" */
export const buildOf = (k) => `${PROFILES[k.profile].name} profile, ${LEGENDS[k.legends]} ${MATERIALS[k.material].name}`;

/** "By olivia, made by GMK, 2019" */
export const creditOf = (k) => (k.generic ? 'No brand' : [k.designer && `By ${k.designer}`, k.designer ? `made by ${k.maker}` : `Made by ${k.maker}`, k.year].filter(Boolean).join(', '));

/** "Scarce: 727 made" */
export const madeOf = (k) => (k.made ? `${rarityOf(k)}: ${k.made.toLocaleString('en-US')} made` : rarityOf(k));

export const worthOf = (k) => `${k.sure ? 'Sells for about' : 'We guess it sells for'} $${k.resale}`;
export const flexOf = (k) => `${baseFlex(k)} Clout of its own`;

/** The colours of cap that look right on it. */
export const coloursOf = (k) => k.matches.map((c) => c.toLowerCase());
const list = (words) => (words.length < 2 ? words.join() : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);
export const suits = (k) => (k.plain ? 'Goes with nothing in particular' : `Goes with ${list(coloursOf(k))} caps`);
export const ZONE_NAMES = { wasd: 'WASD', arrows: 'the arrows', frow: 'the F-row', esc: 'Esc' };
/** Does this keyboard lack the keys that the set's shape shows off? Then that part of the set does nothing on it. */
export const lacksFor = (k, layout) => { const zone = PROFILES[k.profile].lifts; return !!zone && !layout.zones.some((z) => z.id === zone); };
const MISSING = { wasd: 'WASD keys', arrows: 'arrows', frow: 'an F-row', esc: 'an Esc key' };
/** `brief` is for the tall stage, where it has to fit on one line. */
export function liftOf(k, layout, brief) {
  const zone = PROFILES[k.profile].lifts;
  if (!zone) return 'Its shape shows off nothing';
  if (!lacksFor(k, layout)) return `Its shape shows off ${ZONE_NAMES[zone]}`;
  return brief ? `Suits ${MISSING[zone]} you don't have` : `Suits ${ZONE_NAMES[zone]}, which your ${layout.name} lacks`;
}

export { capital, list };
