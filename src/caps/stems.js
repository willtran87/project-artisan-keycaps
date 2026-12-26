// Which switches a cap fits. Nearly every artisan is cast for Cherry MX, so a cap
// only gets a Topre stem when something says that this sculpt came in Topre in
// this colorway:
//
//   1. the colorway's name in the archive: "Copper (Topre)", "Clout9 (MX/T)"
//   2. the sculpt's name in the archive: "Topre Sets", "Grimblank (Topre)"
//   3. SEEN below: collectors who owned, sold or listed that very cap
//   4. MOUNTED below: its archive photo shows it on a keyboard that only has Topre switches
//
// A name that gives only one stem means only that one, and so does a photo. With nothing to go on, or
// for a rolled colorway, it is MX.

export const STEMS = { mx: { name: 'Cherry MX', short: 'MX' }, topre: { name: 'Topre', short: 'Topre' } };

/**
 * Makers who shorten Topre to T, as in (T) or (MX/T). Alpha's raffle forms say
 * "made for the Topre stem" of the same sculpts; the others also write it in full.
 * Elsewhere a T can mean anything, so it is ignored.
 */
const SHORT = new Set(['Alpha Keycaps', 'Amano Studio', 'Azi Keycaps', 'Grimey as Fuck']);

/**
 * Clack Factory sold the same skulls for MX and Topre, which the archive leaves
 * out. From the Clack valuation thread, geekhack.org/index.php?topic=59608, by
 * archive sculpt name. Left out because people only asked what one would cost:
 * Cold Blooded, Conduit Grey, Forgotten Red, Good Times Green, Gummyrot, Herr
 * Freitag, Historic Blue, Ionospheric Blue, Milk Pink, Red Rum, Ruby, Scotopic, Teal.
 */
const SEEN = {
  'Clack Factory': {
    'Solid Color Skulls': ['Depth Black', 'F2 Blue', 'Hack Orange', 'Hardcore White', 'Machine Green', 'Milk Blue', 'Mint Gum', 'Revenge Red', 'Trophy Silver'],
    'Zwei-Color Skulls': ['Drunken', 'Friday Jr.', 'Night Owl', 'Night Owl MKII'],
    'Tri-Color Skulls': ['3D', 'Candy Corn', 'Salute'],
    Blanks: ['Julysicle', 'Oktoberfest'],
  },
};

/** Sets photographed on an HHKB Professional, by archive sculpt name: all of a sculpt's colorways, or these. */
const MOUNTED = {
  CozCaps: { 'HHKB Mod Sets': true },
  KeyKollectiv: { 'R1 Mods': true, 'R2 Mods': ['Mute-Mallow', 'Sunset Sherbet', 'Bubblegum Crisis Pink', 'Oxblood', 'Sacrificial Red', 'Symbiosis Blue'] },
};

const BOTH = ['mx', 'topre'];

/** The stems a name spells out, or nothing if it doesn't mention any. */
function named(text, short) {
  const topre = /topre/i.test(text) || (short && /[([](MX ?[/&] ?)?T[)\]]/.test(text));
  const mx = /\bMX\b/i.test(text);
  return topre && mx ? BOTH : topre ? ['topre'] : mx ? ['mx'] : undefined;
}

/** The stems this sculpt came with in this colorway, most usual first. */
export function stemsOf(sculpt, colorway) {
  if (colorway.rolled) return ['mx'];
  if (sculpt.facts?.stem) return [sculpt.facts.stem];
  const short = SHORT.has(sculpt.maker);
  const board = MOUNTED[sculpt.maker]?.[sculpt.archive];
  return named(colorway.name, short) ?? named(sculpt.archive ?? sculpt.name, short) ?? (board === true || board?.includes(colorway.name) ? ['topre'] : undefined)
    ?? (SEEN[sculpt.maker]?.[sculpt.archive]?.includes(colorway.name) ? BOTH : ['mx']);
}
