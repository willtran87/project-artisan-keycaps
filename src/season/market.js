// What caps cost, how hard they are to win and what they resell for, taken from
// "reports/Artisan keycap prices and demand.md". That report marks which figures
// were found and which are design estimates. Resale middles are one tracker's
// estimates from December 2026, not recorded sales. Real raffle odds (1% to 7%)
// are too cruel for an eight-week season, so the odds here are softened.

import { SCULPTS } from '../caps/sculpts.js';
import '../caps/colorways/colorways.js'; // fills in how many colorways each sculpt has
import { dice, hash } from './chance.js';
import { bulkOf } from '../caps/sizes.js';

/**
 * retail  what the maker charges, before shipping
 * odds    chance that one entry wins, for a run of ten
 * middle  resale value of an ordinary colorway of an ordinary sculpt
 * flex    how much more, or less, it impresses at a meetup
 */
export const TIERS = {
  grail: { name: 'Grail', retail: [80, 150], odds: 0.025, middle: 665, flex: 1.9 },
  flagship: { name: 'Flagship', retail: [80, 120], odds: 0.07, middle: 250, flex: 1.5 },
  high: { name: 'In demand', retail: [65, 95], odds: 0.18, middle: 130, flex: 1.2 },
  solid: { name: 'Established', retail: [55, 85], odds: 0.28, middle: 100, flex: 1 },
  small: { name: 'Small maker', retail: [45, 70], odds: 0.34, middle: 72, flex: 0.9 },
  entry: { name: 'Entry level', retail: [40, 60], odds: 0.6, middle: 45, flex: 0.7 },
  mass: { name: 'Mass market', retail: [12, 35], odds: 0.9, middle: 14, flex: 0.4 },
};

// Each maker's tier, then prestige and popularity from 1 to 5. Prestige moves the
// price, popularity moves the crowd, and the two rankings are not the same.
const MAKERS = {
  'Clack Factory': ['grail', 5, 2], 'Grimey as Fuck': ['grail', 5, 3], 'KBK-KWK': ['grail', 5, 2],
  Artkey: ['high', 4, 5], 'Hello Caps': ['high', 4, 5], 'Goldenstar Keycap': ['high', 4, 5], PrimeCaps: ['high', 3, 5],
  Nightcaps: ['high', 3, 4], 'Alpha Keycaps': ['high', 3, 4], Rubrehose: ['high', 3, 4], 'Ritual Master': ['high', 3, 3],
  KeyForge: ['high', 3, 3], Latrialum: ['high', 3, 3], 'Hunger Work Studio': ['high', 3, 3], 'Booper-Omniclectic': ['high', 3, 2], 'Phage Caps': ['high', 3, 1],
  CYSM: ['solid', 2, 3], Namong: ['solid', 2, 3], Archetype: ['solid', 2, 3], 'Bro Caps': ['solid', 2, 3], 'Jelly Key': ['solid', 2, 3], 'S-Craft Studio': ['solid', 2, 3],
  TinyMakesThings: ['solid', 2, 4], Craftkey: ['solid', 2, 2], 'Level caps': ['solid', 2, 2], Rath: ['solid', 2, 2], 'Fraktal Kaps': ['solid', 2, 2],
  KeyKollectiv: ['solid', 2, 2], Lividity: ['solid', 2, 2], SodieCaps: ['solid', 2, 2], Zorbcaps: ['solid', 2, 2], Nubbinator: ['solid', 2, 2], Gothcaps: ['solid', 2, 2],
  MelonKeys: ['solid', 2, 2], Sludgekidd: ['solid', 2, 2], 'Bogan Caps': ['solid', 2, 2], Kaphaus: ['solid', 2, 2], 'Bludgeoned Kaps': ['solid', 2, 2],
  'Mastonon.kaps': ['solid', 2, 2], 'Maison of the West': ['solid', 2, 2],
  'RAMA WORKS': ['solid', 3, 4], HIBI: ['solid', 2, 3], Salvun: ['solid', 2, 3],
  'Dwarf Factory': ['entry', 1, 3], BrewCaps: ['entry', 1, 2], 'Hot Keys Project': ['mass', 1, 2], Clackeys: ['mass', 1, 2],
};

// Resale middles read off the tracker's pages, and how far apart its colorways lie.
const KNOWN = {
  'Hello Caps/Bongo Cat v2': [353, 1.4], 'Artkey/Sirius': [300, 1.9], 'Artkey/Bull v2': [213, 0.8], 'Goldenstar Keycap/Unikorn': [213, 0.8], 'Archetype/Kolkrabba (Smooth Boi)': [210, 0.7],
  'Alpha Keycaps/Keypora': [165, 1.1], 'Ritual Master/Watcher v2': [165, 0.8], 'Artkey/Kibou': [155, 1.2], 'PrimeCaps/Al Bumen (Primecaps x ETF)': [150, 0.7], 'PrimeCaps/Lurvana': [140, 1.2],
  'CYSM/Keyby': [150, 0.8], 'Bro Caps/BroBot - BBV2': [140, 0.9], 'Namong/Rudory': [125, 0.7], 'Nightcaps/Eggface v2': [120, 1.8], 'KeyForge/Shishi': [120, 1.5], 'Alpha Keycaps/Salvador': [110, 1.1],
  'Archetype/Kolkrabba': [105, 0.7], 'KeyForge/Orochi': [90, 1], 'Nightcaps/Menloe': [70, 0.5],
};
const CEILING = 3500; // the highest estimate seen for any cap

const biggest = {}; // each maker's most-cast sculpt
for (const s of Object.values(SCULPTS)) if (!(biggest[s.maker]?.count >= s.count)) biggest[s.maker] = s;

const facts = new Map();

/** Where a maker nobody has ranked stands, by what they ask. */
const ofPrice = (price) => (price < 25 ? 'mass' : price < 40 ? 'entry' : 'small');
/** What a cap costs that the archive doesn't list: what its maker asked, if that is known, and it resells for as much more or less than others of its tier. Bigger caps cost more anyway, so that is taken off here. */
function asPriced(facts, tier, middle) {
  const t = TIERS[tier];
  if (!facts?.price) return { ...t, middle };
  const p = Math.min(150, Math.max(5, facts.price)) / bulkOf(facts.u ?? 1);
  return { ...t, retail: [p * 0.96, p * 1.04], middle: Math.round((middle * p * 2) / (t.retail[0] + t.retail[1])) };
}

/** Tier, prestige, popularity and prices of a sculpt. */
export function marketOf(id) {
  if (facts.has(id)) return facts.get(id);
  const s = SCULPTS[id], [maker, prestige, popularity] = MAKERS[s.maker] ?? [ofPrice(s.facts?.price), 1, 1];
  const known = KNOWN[`${s.maker}/${s.archive}`], d = dice(hash(`${s.maker}/${s.archive}/price`));
  // One maker's flagship is worth half as much again as its other sculpts.
  const flagship = known ? known[0] >= 200 && maker !== 'grail' : maker === 'high' && biggest[s.maker] === s;
  const tier = flagship ? 'flagship' : maker;
  const middle = known?.[0] ?? Math.round(TIERS[tier].middle * d.in(0.78, 1.25));
  const f = { ...asPriced(s.facts, tier, middle), tier, prestige, popularity, spread: known?.[1] ?? d.in(0.7, 1.1), estimated: !known };
  facts.set(id, f);
  return f;
}

const HYPE = [ // share of colorways, value against the middle, label
  [0.1, 0.4, 0.6, 'Unloved'], [0.15, 0.6, 0.75, 'Soft'], [0.5, 0.75, 1.3, ''], [0.17, 1.3, 2, 'Wanted'], [0.07, 2, 4, 'Hyped'], [0.01, 4, 10, 'Grail colorway'],
];

/** How collectors feel about one colorway. The same colorway is always as wanted. */
export function hypeOf(id, name) {
  const d = dice(hash(`${id}/${name}/hype`));
  let ticket = d.next();
  const [, low, high, label] = HYPE.find((h) => (ticket -= h[0]) < 0) ?? HYPE[2];
  return { times: d.in(low, high) ** marketOf(id).spread, label };
}

/** Resale value of a colorway, before the size of its run is counted. */
export const resale = (id, name) => Math.min(CEILING, marketOf(id).middle * hypeOf(id, name).times);

// Things that shook the hobby, in general words: no maker is cast as a villain.
export const NEWS = {
  customs: { title: 'Duty-free parcels end', text: 'Shipping doubles this week, and group buys ordered now land two weeks late.', real: 'The US ended duty-free entry for small parcels on 29 August 2025.' },
  blackout: { title: 'Reddit goes dark', text: 'Nothing on r/mechmarket or Swapmeet this week, and your caps sell for 25% less. People are still trading on the Discord.', real: 'Large parts of Reddit closed in protest for two days in June 2023.' },
  closing: { title: 'A big keycap shop is closing', text: 'It is clearing its shelves. Mystery boxes are 40% off.', real: 'One of the best-known keycap shops announced its closure in May 2024.' },
  brand: { title: 'A gaming brand sells a resin cap', text: 'Everyone wants in. The flash sale is twice as hard to catch, and the cap is worth 30% more.', real: 'One such cap reportedly sold out in about eight minutes in August 2026.' },
  halloween: { title: 'Halloween sales', text: 'Every maker has something spooky. Two extra raffles this week.', real: 'October 2022 felt like a record month for raffles to those who followed it.' },
  birthday: { title: 'A sculpt has its birthday', text: 'Its maker is raffling a one-of-one at three times the usual odds.', real: 'One maker marked three years of a sculpt with 18 one-time caps in November 2022.' },
  charity: { title: 'Charity raffle', text: 'One raffle costs half as much again. Win it and pay, and you gain 2 extra Rep.', real: 'Keyboard fans raised $118,537 for Ukraine relief in 2022.' },
  resin: { title: 'Resin runs short', text: 'New caps cost 10% more this week.', real: 'A winter storm in Texas cut off resin supplies in February 2021.' },
  boom: { title: 'Newcomers pour in', text: 'Your caps sell for 15% more this week.', real: 'The biggest keyboard forum grew from 500,000 members to 700,000 between January and September 2020.' },
  rerun: { title: 'A second run', text: 'One of your caps is being made again.', real: 'When a popular keycap set was made a second time, its resale price sank.' },
};
