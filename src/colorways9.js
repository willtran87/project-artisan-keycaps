// Colorways matched by eye to archive photos, for the sculpts in models16.js and
// models17.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED9 = {
  // --- Rubrehose: Loosquatch
  k8caaf3ab: [
    { name: 'Deadbeat', finish: { body: '#8c949c', hole: '#6c727c', horn: '#a8a898' } },
    { name: 'Bloody Terrazzo', art: 'terrazzo', finish: { body: '#b0d8e4', hole: '#1c2226', figure: '#8c9094', face: '#a0a4a8', horn: '#e8e48c' } },
    { name: 'Teal Squeal (SMKX26)', finish: { body: '#90949a', hole: '#14545c', figure: '#e880a4', horn: '#e880a4' } },
    { name: 'Haringboned-White', art: 'haring', finish: { body: '#ece6d8', hole: '#c83430', figure: '#8cc4e0', horn: '#ecc83c' } },
    { name: 'Cherry pit', art: 'cherries', finish: { body: '#ecebe8', hole: '#d8d4d0' } },
  ],

  // --- SodieCaps: Kin
  k35d87c5d: [
    { name: 'Firstborn', finish: { body: metal('#a09c98'), face: '#54bcac', brow: clear('#d8283c', 0.4), tongue: '#a478c8' } },
    { name: 'Golden Cyclops', finish: { body: metal('#a47c30'), face: '#34302e', brow: clear('#b08c54', 0.4), tongue: '#a8b0b8' } },
    { name: 'Redrum', art: 'bloodcowl', finish: { body: '#1e1c1f', face: '#e4e0dc', brow: '#b41c24', tongue: '#c4242c' } },
    { name: 'Blue Alert', finish: { body: '#c4c2bc', face: '#e4e2e0', brow: '#1c5cdc', tongue: '#1c5cdc' } },
    { name: 'Black Friday 2025', finish: { body: metal('#48484c'), tongue: metal('#5c5c60') } },
  ],

  // --- Win Keys: Goober
  k995ed22f: [
    { name: 'Wavey Szn', finish: { body: '#38dc28' } },
    { name: 'Bloodhound', finish: { body: '#201f23', eye: '#c8202c', tooth: '#c4bcb4', jaw: '#4c1418' } },
    { name: 'Redacted', finish: { body: '#dce6e2', band: '#1d1d21', tooth: '#1d1d21' } },
    { name: 'Copper', finish: { body: marble('#4c9c84', '#6cb89c', '#74543c'), eye: '#8ce0c4', tooth: metal('#b06c48') } },
    { name: 'Gummy Blueberry', finish: { body: clear('#3c7ce0', 0.6), eye: clear('#3c7ce0', 0.5), tooth: clear('#4c8ce8', 0.6) } },
  ],

  // --- Keycat: Pipo
  k515e2ba4: [
    { name: 'Catbus - GB', art: 'catbusgrin', finish: { body: '#f0a424', ear: '#6c2820', face: '#eab42c', paw: '#6c2820', disc: '#f0b440', nose: '#dc4c34' } },
    { name: 'Blue Totoro - GB', art: 'totorobelly', finish: { body: '#2c5cbc', ear: '#1c3874', face: '#4c84c8', paw: '#1c3874' } },
    { name: 'Pink Noel Hippo - GB', finish: { body: '#f0a0b8', ear: '#44a8a0', face: '#44a8a0', muzzle: '#60bcb4', disc: WHITE, nose: '#2c7c78', cheek: '#f0a0b8' } },
    { name: 'Laser', art: 'shibared', finish: { body: '#48289c', ear: '#dc2c34', face: '#dc3c38', muzzle: WHITE, paw: '#48b4cc', disc: '#48b4cc', nose: '#241c44' } },
    { name: 'Snowflake', art: 'shibamint', finish: { body: '#bce0d4', ear: WHITE, face: '#c8e4d8', muzzle: '#f1f2ee', nose: '#7ca09c' } },
  ],

  // --- Amidst The Clouds: Starboi
  kd7cf408a: [
    { name: 'Debut - Pink Lemonade', finish: { body: '#f0a4c4', dot: '#ecdc4c' } },
    { name: 'Cosmic Candy - Teal', finish: { body: '#28acb0', star: '#b09cdc', shell: '#b09cdc', dot: '#a0d8ec' } },
    { name: 'GemHeart - Yellow', finish: { body: clear('#dce024', 0.6), dot: clear('#ecec5c', 0.5) } },
    { name: 'Neon Valentine - Blue', finish: { body: '#2c74d4', dot: '#d8e030' } },
    { name: 'Pink (Virtual Keycon Giveaway)', finish: { body: '#f850a4', star: '#34d848', shell: '#f07428', dot: '#2868d8' } },
  ],

  // --- Booper-Omniclectic: Cosmonaut
  k9d0dd9e5: [
    { name: 'Teal', finish: { body: '#2ca0ac' } },
    { name: 'Dark Purple', finish: { body: '#5c2c58' } },
    { name: 'Purple Parallax Parsec', finish: { body: '#6c1c88', visor: '#10a0bc', hose: flaked('#74508c', '#d8d4dc', 0.4) } },
    { name: 'Aluminum Purple', finish: { body: metal('#48444c'), visor: '#8c4cc0' } },
    { name: 'Purple Haze', finish: { body: '#642c94', helm: '#4c4444', panel: '#a8a8ac', hose: '#b0b0b4', visor: '#1ca4b0' } },
  ],

  // --- Fraktal Kaps: Banana Taped to Keycap
  k57ef006b: [
    { name: '$120K', finish: { body: '#e4e2dc', banana: '#ecc420', tape: '#74767c' } },
    { name: 'Black Ice', finish: { body: clear('#b8bec4', 0.8), banana: clear('#c4c8cc', 0.7), tip: clear('#a8b0b4', 0.7), tape: clear('#c0c6ca', 0.7) } },
    { name: 'Embered Op(al)ulence*', finish: { body: flaked('#1d1a1e', '#e8482c', 0.3), banana: flaked('#2c1c1c', '#f0a040', 0.45), tape: flaked('#241c24', '#5cc0b0', 0.3) } },
    { name: 'Red Primary Pigmentation', art: 'primaryblue', finish: { body: { c: '#c41c24', matte: true }, banana: '#ecc81c', tape: '#ecebe6' } },
    { name: 'Blue Primary Pigmentation', art: 'primaryred', finish: { body: { c: '#2050b8', matte: true }, banana: '#ecc81c', tape: '#ecebe6' } },
  ],

  // --- haoN: Apostle V2
  k7f0da57b: [
    { name: 'OG', finish: { body: metal('#64305c'), side: '#a01c24' } },
    { name: 'Wyvern (gem)', finish: { body: metal('#24343c'), tooth: '#dcd4b8', spike: '#dcd4b8', eye: '#5cbcb0', gem: '#5cbcb0' } },
    { name: 'Hunter', finish: { body: '#b41c20', lower: '#1f1d20', eye: '#e87c28', gem: '#e87c28' } },
    { name: 'Kings Union', finish: { body: '#30303a', lower: '#5c2c7c', spike: '#7c4ca8', tooth: fade('z', '#c0202c', '#c0202c', '#c0202c', '#b49cac', '#948c9c', '#948c9c'), side: '#b8242c' } },
    { name: 'KBD', finish: { body: BLACK, tooth: '#ec8cb0', spike: '#ec8cb0', eye: '#dc2430', gem: '#dc2430' } },
  ],

  // --- Jelly Key: Dragons of Eden, the Rise of Supreme Power
  kbfa54bb3: [
    { name: 'Watatsumi - Cubic', finish: { body: clear('#3ca0bc', 0.6), top: clear('#286c74', 0.4), dragon: '#5cac28', mane: '#b8cc30', head: '#4c9c24', base: clear('#2c8cb4', 0.5) } },
    { name: 'Watatsumi - 1.75u R3', finish: { body: clear('#48a8b8', 0.6), top: clear('#2c5c54', 0.4), dragon: '#74b830', mane: '#d0d048', head: '#5ca82c', horn: '#c83c2c', base: clear('#3478b0', 0.5) } },
    { name: 'Aiden - 1u R1', seed: 5, finish: { body: marble('#7c98a4', '#b4bcbc', '#dc7c3c'), top: clear('#345c7c', 0.3), dragon: '#dc5c24', mane: '#1c8ce4', head: '#d8542c', horn: '#a85c3c', base: marble('#e07434', '#8c989c', '#dcd4c8') } },
    { name: 'Etoirir - 2.25u R3', finish: { body: marble('#ecc0d4', '#e47cb0', '#2c2430'), top: clear('#2c2438', 0.3), dragon: '#2c7cd8', mane: '#ec3c98', head: '#3c90e0', horn: '#e0b040', base: marble('#ec80b0', '#1e1c24', '#f0b8d0') } },
    { name: 'Edna - 1u droplet', finish: { body: clear('#9cb4c4', 0.7), top: clear('#54707c', 0.4), dragon: '#e8742c', mane: '#28b0ac', head: '#e8843c', base: marble('#5c7888', '#8ca4b0') } },
  ],

  // --- Jelly Key: Timber Haven
  kb1184831: [
    { name: 'Springtime Bliss - SA R1 - Hidden Lab', finish: { body: clear('#c4ccd4', 0.7), ground: '#d884a8', tree: '#f090b4', bush: '#e878a4', wall: '#a87450', roof: '#6c402c', stream: '#5cb0e0' } },
    { name: 'Winter Whispers - SA R1 - Hidden Lab', finish: { body: clear('#a8c0d4', 0.6), ground: '#e8eef4', tree: '#3c80c4', bush: '#8cb8dc', wall: '#d0dce4', roof: '#2894a0', door: '#3c5c84', stream: '#5ca8e0' } },
    { name: 'Springtime Bliss - Droplet - Fairy Haven', finish: { body: '#8c6c60', ground: '#e48cac', tree: '#f49cbc', bush: '#ec74a0', wall: '#ece4dc', roof: '#d85c84', door: '#8c4c34', stream: '#6cbce4' } },
    { name: 'Autumn Aura - Naked - Fairy Haven', finish: { body: '#34543c', ground: '#dc641c', tree: '#f09820', bush: '#e05c20', wall: '#54a4c8', roof: '#dc4c20', door: '#ec9c30', stream: '#a8cc94' } },
    { name: 'Summer Serenade - Naked - Fairy Haven', finish: { body: '#6c402c', ground: '#2c7434', tree: '#34a42c', bush: '#8cc040', wall: '#e8e4dc', roof: '#2c94d8', door: '#d08428', stream: '#1c84e0' } },
  ],

  // --- Just Another Keymaker: Kota
  kc6e1d3: [
    { name: 'Forest Dweller', finish: { body: fade('z', '#107034', '#146c34', '#246044', '#343c3c', '#343a3c') } },
    { name: 'ROYGBV (Red)', finish: { body: '#cc1c24', horn: '#ec8c98' } },
    { name: 'ROYGBV (Yellow)', finish: { body: '#f0bc18', horn: '#f0e07c' } },
    { name: 'ROYGBV (Blue)', finish: { body: '#1c54cc', horn: '#8cb8ec' } },
    { name: 'Sparkling Grape Juice', finish: { body: flaked('#2a2050', '#8c78d0', 0.3) } },
  ],

  // --- Krap Shop: CopyCat
  kf2096554: [
    { name: 'Persimoan Cat', finish: { body: '#ec681c', muzzle: '#f08030', ear: '#f0a4ac', spot: BLACK, button: '#f1ebe0', toe: '#f0a4b0', nose: '#f1e8dc', slot: '#c82434' } },
    { name: 'Hologreen', finish: { body: metal('#404a40'), skull: '#84726c', socket: '#5c504c', slot: '#5c504c', spot: '#5c3c38', toe: '#6c4440', nose: '#5c3c38' } },
    { name: 'Avocado Ice Cube', finish: { body: { ...marble('#2cac9c', '#34bc84', '#74d44c'), clear: 0.5 }, skull: clear('#4cc870', 0.4), socket: '#c87858', slot: '#c87858', toe: clear('#54cc9c', 0.5) } },
    { name: 'Lemonade Ice Cube', finish: { body: clear('#849440', 0.5), skull: clear('#98b83c', 0.4), socket: '#d0cc3c', slot: '#d0cc3c', toe: clear('#b0b454', 0.5) } },
    { name: 'Tiger (Blacky)', art: 'blackycat', finish: { body: '#201f23', muzzle: WHITE, ear: WHITE, nose: '#cc2c34', skull: WHITE, spot: '#e4e0da', toe: WHITE, slot: BLACK } },
  ],

  // --- MelonKeys: Dark Magician
  kd7d7eeba: [
    { name: 'Original', finish: { body: '#4c2444', rim: '#a07898', hair: '#345468', face: '#ece4b4', guard: '#a07898' } },
    { name: 'Taro', art: 'tarotears', finish: { body: '#3c2054', rim: '#3c3c88', hair: '#b49cd4', face: WHITE, eye: '#2ca0a8', guard: '#3cb0a4', gem: '#e8d040' } },
    { name: 'Chaos Nir', art: 'nirtears', finish: { body: '#7c1828', rim: '#f0708c', hair: '#a4a4d0', face: WHITE, eye: '#3c6ca0', guard: '#f0708c', gem: '#34b8e8' } },
    { name: 'Dragon Knight', finish: { body: '#84746c', rim: '#b0a094', hair: '#f0a038', face: '#f0c8a4', eye: '#3c9c54', gem: '#3cb464' } },
    { name: 'Sketch', art: 'inksketch', finish: { body: '#eceae6', rim: '#f4f2ee', hair: '#eceae6', face: '#f4f2ee', eye: '#d4d2ce', gem: '#8c8c90' } },
  ],

  // --- Monstera Keycaps: Dragon Warrior
  k7e6ce21d: [
    { name: 'Pyro', finish: { body: '#74182c', ear: '#74182c' } },
    { name: 'Diver', finish: { body: '#2c74c8', patch: '#1c2c5c', ear: '#1c2c5c', nose: '#ecc83c', eye: '#ecc83c', tooth: '#6cd8e0' } },
    { name: 'Itou', finish: { body: '#f0b81c' } },
    { name: 'Sweet Spring', finish: { body: '#ecebe8', patch: '#b49cd4', ear: '#8ccc94', nose: '#b49cd4', eye: '#f08cac', tooth: '#8ccc94' } },
    { name: 'Eternal', finish: { body: '#4c48a8', patch: '#a890d4', ear: '#2c2854', nose: '#8ce0c0', eye: '#8ce0c0', tooth: '#8ce0c0' } },
  ],

  // --- PrimeCaps: TRDL
  k56940780: [
    { name: 'Oath Keeper', finish: { body: '#dcdedd', eye: { ...marble('#1c8c7c', '#5ca0c8', '#b89c74'), clear: 0.3 } } },
    { name: 'Element 29', finish: { body: metal('#a45838'), eye: { ...marble('#a04ce4', '#c88cf0', '#b07c5c'), clear: 0.3 } } },
    { name: 'Hawaiian Crunch', seed: 3, finish: { body: clear('#f0349c', 0.4), beak: { ...marble('#f080c0', '#f0e4b8', '#b8e8c8'), clear: 0.3 }, eye: { ...marble('#f4a4d8', '#e8e4f0', '#a4d8dc'), clear: 0.3 } } },
    { name: 'Hofmann’s Dip', seed: 7, finish: { body: { ...marble('#16181c', '#1c6c74', '#18242c', '#2c8c8c', '#b89828'), metal: true }, eye: '#1c5c74' } },
    { name: 'Apex Grin', finish: { body: flaked('#e8c028', '#f8e88c', 0.2), eye: '#2c7cd4', base: '#2c5cb8' } },
  ],

  // --- Save Caps: Royalty
  k4aa9df59: [
    { name: 'Hope they cancel me', art: 'cancelx', finish: { body: clear('#44308c', 0.4), floor: flaked('#40286c', '#e484c8', 0.3), crown: flaked('#189088', '#94f0dc', 0.45) } },
    { name: 'Black Sole', finish: { body: clear('#1e1c24', 0.2), floor: flaked('#241f2c', '#5cc8d0', 0.3), crown: '#c82830' } },
    { name: 'Aster Nights', finish: { body: clear('#30303a', 0.4), floor: flaked('#24222c', '#c490e0', 0.35), crown: metal('#b8bcc4') } },
    { name: 'Mystic Blue', seed: 2, finish: { body: { ...marble('#141a20', '#28444c', '#7cc0c4', '#cce8e8'), clear: 0.4 }, floor: { ...marble('#16222a', '#4c98a4', '#c0e4e4'), clear: 0.3 }, crown: '#3c84cc' } },
    { name: 'Gold Mono Mix', seed: 4, finish: { body: { ...marble('#1d1c20', '#5c5854', '#d8d4cc'), clear: 0.4 }, floor: { ...marble('#1d1c20', '#e0dcd4'), flake: '#e0b040', density: 0.25 }, crown: metal('#d0a03c') } },
  ],

  // --- trmk: Oak
  ke35f84f1: [
    { name: 'Cherry Coke', finish: { body: '#f0c4d0', base: '#b01c28', pupil: '#2868c8' } },
    { name: 'Gummy Yellow', finish: { body: clear('#ecbc18', 0.5) } },
    { name: 'Gummy purple', finish: { body: clear('#642c9c', 0.4) } },
    { name: 'Oak Knight', finish: { body: '#28272b', base: '#1c1b1f', pupil: '#e03c34', band: '#b4bcbc', mouth: '#5c6466', glow: { c: '#f04830', glow: '#f04830' } } },
    { name: 'Red Alert', art: 'oakstar', finish: { body: '#e8e4e0', base: '#b41c28' } },
  ],

  // --- DRiiiP Keys: Lil'Dentist
  k7dbb996a: [
    { name: 'Toxic water (GID)', finish: { body: flaked('#3c3e44', '#7cdc44', 0.14), eye: '#a4d020', tooth: '#98c424' } },
    { name: 'Street Art Green', art: 'greenspray', finish: { body: '#4c4e54', eye: '#38b024', tooth: '#38a428' } },
    { name: 'Bloodstone', finish: { body: flaked('#211618', '#d83c24', 0.16), eye: '#ecebe6', tooth: '#b02824' } },
    { name: '270 white', art: 'goldpatches', finish: { body: flaked('#e4e2de', '#e0c060', 0.12), eye: '#d0ac4c', tooth: '#d8b45c' } },
    { name: 'Cherry Top', finish: { body: '#4a4a50', top: '#5c1c28', eye: '#ccc478', tooth: '#d4c884' } },
  ],

  // --- Grimey as Fuck: Trash Panda v1
  k1d85332e: [
    { name: 'Pun in the Oven', finish: { body: '#ac2c34', mask: '#d85c50', blaze: '#f0e4d4', muzzle: '#f4f0ea', inner: '#d8bc88', goo: '#4cbcb4' } },
    { name: 'Tainted Tanuki', finish: { body: '#a47c34', mask: '#5c2c1c', blaze: '#a47c34', muzzle: '#ece6dc', goo: '#9c9c90', inner: '#c8b898' } },
    { name: 'JY Jelly', finish: { body: clear('#9c3c9c', 0.4), mask: clear('#80308c', 0.4), blaze: clear('#9c3c9c', 0.4), muzzle: '#b8a0dc', ear: '#c4acdc', inner: '#9c80c8', eye: '#e8cc34', goo: '#c4acdc', tongue: '#d884b8' } },
    { name: 'Aggretskudos', finish: { body: '#c09830', mask: '#d8a484', blaze: '#e8d8a8', muzzle: '#f4f1ec', ear: '#f4efe4', inner: '#dca890', goo: '#d8b8b0' } },
    { name: 'Pew Pew', finish: { body: '#1c2468', muzzle: '#242e80', nose: '#1a2060', eye: '#e4647c', ear: '#28bcb4', inner: '#149490', goo: '#28bcb4', tongue: '#d82c44', blaze: '#1c2468' } },
  ],

  // --- Hunger Work Studio: Fugthulhu
  k7dcd2f97: [
    { name: 'Irish Cream', finish: { body: '#189850', eye: '#dfe6e6', logo: '#e0a030' } },
    { name: 'This', finish: { body: '#5c84d8', eye: '#e4e8f0', arm: '#8c9cc8', fin: '#b8bcd4', logo: '#e8d040' } },
    { name: 'Baby’s Blanket', finish: { body: '#8cb4e4', thorn: '#dce8b0', eye: '#dfe8ee', arm: '#9cbce0', fin: '#b4cce4' } },
    { name: 'Negaverse', finish: { body: flaked('#1d1d30', '#3c9cc0', 0.12), barb: '#b87830', eye: '#dcdce4' } },
    { name: 'GrAFA9A0', finish: { body: '#afa9a0', eye: '#afa9a0' } },
  ],

  // --- Mastonon.kaps: Lowrider Blanks
  k25d8705a: [
    { name: 'GB001', art: 'copperframe', finish: { body: '#1f1d20' } },
    { name: 'B004', art: 'sixpanes', finish: { body: '#201f24' } },
    { name: 'BL003', art: 'lowriderm', finish: { body: '#14a0dc' } },
    { name: 'BP001', art: 'palmsunset', finish: { body: { c: '#3c94ec', clear: 0.2 } } },
    { name: 'BL005', art: 'tealswoosh', finish: { body: '#2844b0' } },
  ],

  // --- Nork: Bakeneko
  k55579b9a: [
    { name: 'Mystic Witch', art: 'witchmarks', finish: { body: '#343438', moon: '#dcdcdc', nose: '#dcdcdc', eye: '#b0b0b4', bell: metal('#606066'), cloth: '#98989c', tooth: WHITE, mouth: '#4c4a4e' } },
    { name: 'Kron', art: 'kronlines', finish: { body: marble('#1c1838', '#28204c', '#6c2844'), moon: { c: '#5ce8f4', glow: '#5ce8f4' }, nose: { c: '#5ce8f4', glow: '#5ce8f4' }, rope: { c: '#68ecdc', glow: '#68ecdc' }, bell: '#241c40', eye: '#3c94d8', tooth: '#a4f0f0', cloth: '#7c2c4c', mouth: '#141034' } },
    { name: 'Reversal Indigo', finish: { body: { ...marble('#5c1c94', '#7c2cb4', '#3c34c8', '#9c34b0'), metal: true }, bell: metal('#841c44'), eye: '#3c1c50', nose: '#a01c54', mouth: '#5c1c54', tooth: '#b87cd0' } },
    { name: 'Purrloin', art: 'gourdspots', finish: { body: '#5c3c78', mask: '#e0249c', muzzle: '#f0a81c', nose: '#d81c8c', rope: '#e0942c', bell: '#e89c28', eye: '#34b4a0' } },
    { name: 'Jollizombee', art: 'zombeeblood', finish: { body: '#d42420', mask: WHITE, muzzle: WHITE, nose: WHITE, bell: { c: ['#c8201c', '#1d1c20', '#f1efec'], mix: 'fade', axis: 'x' }, cloth: '#d08c30', eye: '#c8c4c0' } },
  ],

  // --- okeydokey studio: Stripes
  k925c6d5a: [
    { name: 'Encore Purple (DSA Encore collab)', finish: { body: '#9c88cc', mark: '#90c0dc' } },
    { name: 'Pink Lemonade', finish: { body: marble('#f4b498', '#f4b4bc', '#f0c08c'), mark: '#f4ece8' } },
    { name: 'Sweetheart (Green)', art: 'loveheart', finish: { body: clear('#cce4dc', 0.6), mark: '#b8e8d0' } },
    { name: 'Orange Boi (GMK Orange Boi collab)', art: 'calico', finish: { body: '#f1ede4', mark: '#8c4c30', nose: '#f08c9c' } },
    { name: 'Red Panda (KBM Red Floof collab)', art: 'floofpaws', finish: { body: '#ec8c38', ear: '#f1ede4', mark: '#a83c24', brow: '#f1ede4', nose: '#d8705c' } },
  ],

  // --- Ritual Master: Protoplasmoid
  k821ff7ca: [
    { name: 'Prototype Skull', finish: { body: '#1c8c8c', base: '#1d1c20', eye: '#c468c8' } },
    { name: 'Disco Doom Purple', finish: { body: flaked('#2c2a3c', '#c8c4e4', 0.4), eye: '#1d1c24' } },
    { name: 'Disco Doom Black ★', finish: { body: flaked('#1d1c24', '#b8bcd8', 0.3), eye: WHITE } },
    { name: 'Miami Nights (Variant 1)', finish: { body: '#232226', eye: '#d06c98', tooth: '#6ca8b4' } },
    { name: 'Laser', finish: { body: '#1c2454', base: { ...flaked('#dcc4d0', '#e05c90', 0.2), clear: 0.5 }, eye: '#e02c50', tongue: '#d0285c' } },
  ],

  // --- T-Lab: Spookie
  k1e15636a: [
    { name: 'OG', art: 'sleepyeyes', finish: { body: '#84c0dc', lid: '#3c80c8', nose: '#d8584c' } },
    { name: 'Carbon', art: 'tigerhat', finish: { body: '#e8e2d4', hat: '#ec6c20', tag: '#5c6068', lid: '#7c4430', nose: '#f07424', fist: '#2c2a2c' } },
    { name: 'Bob', art: 'bobhat', finish: { body: '#f0c018', hat: WHITE, tag: '#8cb8e8', lid: BLACK, nose: '#f08c1c', stitch: '#c08c14' } },
    { name: 'Balloon', art: 'balloons', finish: { body: '#e8a09c', hat: '#cc2434', tag: '#e8a098', lid: '#5ca8c0', nose: '#d82c3c', fist: '#d8303c', sleeve: '#d8888c' } },
    { name: 'Taro', art: 'spiraleyes', finish: { body: '#e8a01c', hat: '#6c2874', tag: '#4cb088', lid: '#7c3c8c', nose: '#2c2028', fist: '#4cb088', sleeve: '#7c3488' } },
  ],

  // --- Unknown Keycaps: Poser “the OG”
  k4e9b457b: [
    { name: 'Original', finish: { body: '#b8a47c', hat: '#f028a0', stripe: WHITE, glass: '#8ce4c8', stache: '#4c3c34', sleeve: '#4c2c80' } },
    { name: 'Piccoli', finish: { body: '#349424', hat: '#ecebe8', stripe: '#5c3490', glass: WHITE, stache: '#e4e2de', beard: '#ec5c94', hand: '#3ca82c', sleeve: '#4c2c88' } },
    { name: 'Hellboi', finish: { body: '#d42c1c', hat: '#94402c', brim: '#3c2824', stripe: '#d83c28', glass: '#e03820', eye: '#f0c01c', pupil: '#f0c01c', stache: '#7c3c2c', sleeve: '#3c2420', tongue: '#f0c820' } },
    { name: 'Codet', finish: { body: '#2c4c80', hat: '#5c9cc8', brim: '#2c3c5c', stripe: '#e4ecf0', glass: '#5c98cc', stache: '#7c90a4', hand: '#2c4c88', sleeve: '#2c5490', tongue: '#9cc8e8' } },
    { name: 'Goog', finish: { body: '#a8bc9c', hat: '#ec9890', brim: '#5ca870', stripe: '#ecebe4', glass: '#cce4d0', stache: '#7c8c7c', sleeve: fade('x', '#7cc084', '#7cc084', '#f08c94', '#f08c94'), tongue: '#dcd8cc' } },
  ],

  // --- Archetype: :pepekolk:
  kf0d6784a: [
    { name: 'OG', finish: { body: '#2c6830', sucker: '#e87c40', base: '#3c4448' } },
    { name: 'Apple Butt - Yellow', finish: { body: '#ecebe8', lid: '#e83c6c', lip: '#b82c4c', arm: '#ecd818' } },
    { name: 'Apple Butt - Black', finish: { body: '#ecebe8', lid: '#e83c6c', lip: '#b82c4c', arm: '#28272b' } },
    { name: 'Obscured Obsession', art: 'clownpatch', finish: { body: '#28242c', lip: BLACK, sucker: '#6c58c8' } },
    { name: 'Purple Nurple', finish: { body: flaked('#381f28', '#d8a040', 0.08), arm: clear('#4c1844', 0.4), lip: '#28242a', sucker: '#e4dcd0', base: clear('#6c2c6c', 0.5) } },
  ],

  // --- Artkey: Otis
  k8f7da023: [
    { name: 'Aether', finish: { body: '#38383c', hair: '#b02424', lens: { ...marble('#5c1410', '#a43018', '#3c0c0c'), scale: 2, clear: 0.3 }, muzzle: '#a8a8ac', paw: '#b0b0b4', pack: '#6c1c1c', phone: '#28272b', tooth: WHITE } },
    { name: 'Meow-asma', finish: { body: metal('#5c6068'), ear: '#343438', hair: '#8c3c98', lens: { ...marble('#bc48c4', '#8c8490', '#e4d0e4', '#5c2c64', '#c85cd0'), scale: 2.4 }, eye: '#c838c0', muzzle: metal('#90949c'), paw: metal('#7c8088'), pack: metal('#6c7078'), phone: '#28282c', mouth: '#a03c90' } },
    { name: 'Gracefallen', art: 'goldgear', finish: { body: '#343844', hair: '#c82c28', lens: '#24262e', muzzle: '#5c6070', paw: '#5c6478', pack: '#3c404c', phone: '#28292f', hub: metal('#c89430') } },
    { name: 'Interstellar', finish: { body: '#2c2b2f', lens: { ...marble('#14122c', '#4c3ca0', '#dc9cd0', '#14122c'), scale: 2.4, flake: '#e8e4f4', density: 0.2 }, eye: '#4c4c54', muzzle: '#38373c', tooth: '#5c5a60' } },
    { name: 'Frosty Blaze', finish: { body: '#3c94dc', lens: { ...marble('#a4b0dc', '#cc5c74', '#c8dcec', '#8c9cd0'), scale: 2.2, clear: 0.3 }, eye: '#c4dcec', muzzle: '#e0a0b8', paw: '#5cb4e8', pack: '#d83434', phone: '#c82c3c', mouth: '#a02c44', tooth: WHITE } },
  ],

  // --- Artkey: Bull
  k8caaeb79: [
    { name: 'v0.1', finish: { body: '#8c8c94' } },
    { name: 'Fire', finish: { body: '#a02420', eye: '#a8cc1c' } },
    { name: 'Golden', finish: { body: metal('#d08c20'), face: metal('#a87c34'), horn: '#1d2428', eye: '#241c14', nostril: '#4c3014', ear: '#e08c30' } },
    { name: 'Pink One off Photo Credit: Quanghuy', finish: { body: '#f07880', eye: '#6c3438' } },
    { name: 'Bronze Bull (Test Sample)', finish: { body: '#3c2a24', face: metal('#74503c'), horn: '#808080', eye: '#3c3c38', nostril: '#281c18' } },
  ],

  // --- Hunger Work Studio: Lion Keyng V1
  k76887700: [
    { name: 'Seafoam Green', finish: { body: '#c4dc84', base: '#0c7444' } },
    { name: 'Starry Night', finish: { body: flaked('#343828', '#d8a84c', 0.2), base: clear('#3c3c80', 0.4) } },
    { name: 'Very Very Blue Jelly', finish: { body: metal('#2c28a8'), base: clear('#2c2890', 0.4) } },
    { name: 'Orange Crush', finish: { body: clear('#f08c1c', 0.4) } },
    { name: 'B-Bad Ice', finish: { body: clear('#2c6c8c', 0.5) } },
  ],

  // --- Level caps: Jack Squatch
  kc9c8946a: [
    { name: 'Aught', finish: { body: '#323133' } },
    { name: 'Alarm Red', finish: { body: '#a01c28', figure: '#cc3c34', rim: '#d43c38', hole: '#b02c2c' } },
    { name: 'Icebreaker', finish: { body: clear('#98a4a4', 0.7), hole: clear('#8ca4ac', 0.6), figure: '#2c6cc4', eye: '#a01c5c' } },
    { name: 'Purple Puff', art: 'purpleclouds', finish: { body: '#50545a', rim: '#a8acb0', hole: '#242226', figure: '#2c2b30', hand: '#e8dcb8', eye: '#c83028' } },
    { name: 'Mudblood', finish: { body: '#28282a', figure: '#c4a880', face: '#e0c030', eye: '#1c1a18' } },
  ],

  // --- Navacaps: Mink
  kfd1cdb03: [
    { name: 'Red Proto', finish: { body: '#bc1814' } },
    { name: 'Green Lantern', finish: { body: '#232226', gem: '#30c458', nose: '#40b45c', chin: '#1c4c2c', ear: '#1c4c30' } },
    { name: 'Iced Twilight', finish: { body: clear('#ec9cb4', 0.6), eye: marble('#f0e08c', '#a0e8d8', '#c8a0e8'), nose: marble('#a0e8d8', '#f0c8dc') } },
    { name: 'Yellow Shade', finish: { body: '#b09418', gem: '#209858' } },
    { name: 'Green Shade', finish: { body: '#2cb43c', eye: '#a01c38' } },
  ],

  // --- SirReal Caps: Grinix
  k59ee35e2: [
    { name: 'Not For Sale', art: 'notforsale', finish: { body: '#e09c1c' } },
    { name: 'I Luv Moo (1/1)', art: 'moopatch', finish: { body: WHITE, gum: '#28272b', tooth: WHITE } },
    { name: 'No Face x Totoro', art: 'facelessmask', finish: { body: '#5c5c62', gum: '#3c3a3e', tooth: '#f1ece4' } },
    { name: 'Cyborg (Sakura)', art: 'sakurachrome', finish: { body: metal('#9ca0a4'), gum: metal('#4c5054'), tooth: metal('#b8bcc0') } },
    { name: 'Jason', art: 'campmask', finish: { body: '#e4e4e2', gum: '#9c2430', tooth: '#d0d4d0' } },
  ],

  // --- Tokkipee: R1 Blanks
  k236c12c4: [
    { name: 'CwP-R1', finish: { body: marble('#ecebec', '#f0dce4', '#dce8ec', '#ecebec') } },
    { name: 'Pastel Pink, Blue, Purple', finish: { body: '#f4c0bc' } },
    { name: 'Subtl3-2 (white, pink, blue)', finish: { body: fade('z', '#f1ece8', '#f1ece8', '#f4dcd4', '#f4e8e4', '#f6eeea') } },
    { name: 'TSB//23 - Nightclub', finish: { body: marble('#5838ac', '#6c50bc', '#4c2ca0', '#8c78cc') } },
    { name: 'TSB//40 - Pink Mojo', finish: { body: '#f0b4cc' } },
  ],

  // --- Bailong: Superman Bubble
  k1431cbb9: [
    { name: '01', art: 'pandaskull', finish: { body: '#28272b', hood: '#28272b', ear: WHITE, face: '#ecebe8', eye: '#ecebe8', shine: '#38373c', bubble: '#1f1e22', nose: '#ecebe8', hand: '#ecebe8', slit: WHITE, glare: BLACK } },
    { name: '05', art: 'crosscap', finish: { body: '#e87c80', hood: '#48acc0', ear: '#6c4c3c', face: '#f0d0a0', nose: '#2c5cac', bubble: '#f08090', slit: WHITE, glare: BLACK } },
    { name: '08', art: 'bulbspots', finish: { body: '#f0d8dc', hood: '#5cb89c', ear: '#8ccdb8', face: '#f0d0d8', pupil: '#3c9c7c', slit: '#d82838', bubble: '#8cd068', nose: '#f0d0d8' } },
    { name: '11 Artemis', art: 'crescentcat', finish: { body: '#38344c', hood: '#e8e8ea', ear: '#f0a8b8', face: '#38344c', pupil: '#e04030', slit: '#2c64c0', bubble: '#e84838', hand: '#38344c' } },
    { name: '02', art: 'firtree', finish: { body: '#145c3c', hood: '#c41c28', ear: '#1c8c4c', face: '#f4d090', nose: '#dc4838', bubble: '#f0a080' } },
  ],

  // --- Frumpzkeys: Dharoks v1
  k85f820d2: [
    { name: 'OG', finish: { body: '#3c4428', slit: '#17161a', rim: '#4c543c', spike: '#c8c0a4' } },
    { name: 'LASERBOIS', finish: { body: '#2c1c6c', slit: '#1c1440', rim: '#cc2430', spike: '#cc2430' } },
    { name: 'OLIVIA', finish: { body: '#ecd0c8', slit: '#232a28', rim: '#f1efe8', spike: '#232a28' } },
    { name: 'GREEN PEEP', finish: { body: '#1c9430', slit: '#1c2c1c', spike: '#232226' } },
    { name: 'Oceanum', finish: { body: clear('#e0e6ea', 0.6), slit: '#2c84dc', spike: '#1c64d8' } },
  ],

  // --- Gothcaps: Brimcap V3
  k3c73611f: [
    { name: 'Beige Bandit', finish: { body: '#8c8864', seal: '#232a3c' } },
    { name: 'Black Drank 2', finish: { body: flaked('#3c2c5c', '#5c7cd0', 0.3), seal: '#1c1b22' } },
    { name: 'Fearful Night (UV Reactive)', finish: { body: flaked('#1c2850', '#3cb890', 0.25), seal: '#3c9c54' } },
    { name: 'Hidden Blood', finish: { body: '#a01820', seal: '#c02028' } },
    { name: 'Hellfire Cultist', finish: { body: flaked('#cc4420', '#f0a040', 0.3), seal: '#a4b4c0' } },
  ],

  // --- Hello Caps: Anatomy
  k850c6c72: [
    { name: 'Head rush', art: 'lemonfleck', finish: { body: '#f08424', bone: '#8c8c7c', liver: '#8c5c44', colon: '#8c8440', gut: '#c08068' } },
    { name: 'Reposo Eterno', art: 'violetfleck', finish: { body: '#2c2a34', liver: '#ec6420', stomach: '#f0b01c', colon: '#ec3c94', gut: '#2cb0a8' } },
    { name: 'Breakin’ Wind', finish: { body: fade('z', '#d8246c', '#a02468', '#38246c', '#2c2468', '#2c2468', '#2c2468'), bone: flaked('#30304c', '#3cb0e0', 0.1), liver: '#3c3c88', stomach: '#7c5cc0', colon: '#ec7cb4', gut: '#5cc0d8' } },
    { name: 'Be Nign', finish: { body: '#f06cac', bone: '#f09cc0', colon: '#f05c9c', gut: '#f4a0c4' } },
    { name: 'Undead_mummy', art: 'mummystripes', finish: { body: '#c8c4c0', bone: '#b0b4ac', liver: '#8c7c94', stomach: '#b48ca4', colon: '#a08490', gut: '#6c7464', cavity: '#2c2a2e' } },
  ],

  // --- Jelly Key: Mystic Snake
  k88361a44: [
    { name: 'Golden Pearl / 1u', finish: { body: '#d4d4dc', flower: metal('#b0702c'), core: metal('#d09c3c'), leaf: metal('#a8642c') } },
    { name: 'Golden Pearl / 2.25u', finish: { body: '#dcdce0', flower: metal('#c08434'), core: metal('#e0b050'), leaf: metal('#a86430'), base: '#a87c4c' } },
    { name: 'Blue Petal / 2.25u', finish: { body: metal('#1c7c9c'), eye: '#a06c2c', flower: '#ec8088', core: '#f0c030', bud: '#9c94c4', leaf: '#4c7058', bloom: '#b088b8', base: '#1c5c7c' } },
    { name: 'Blue Petal / X32 Art toy', finish: { body: metal('#1c8cac'), eye: '#a06c2c', flower: '#f09498', core: '#f0c030', bud: '#a8a0cc', leaf: '#5c6c4c', bloom: '#8c94c8', base: '#205c84' } },
    { name: 'Blue Petal / X77 Art toy', finish: { body: metal('#2084a8'), eye: '#a06c2c', flower: '#ec8890', core: '#e8b83c', bud: '#a094c0', leaf: '#4c6850', bloom: '#a88cc0', base: '#1c5474' } },
    { name: 'Sapphire Flame / 2.25u', finish: { body: metal('#7c90b4'), eye: '#a86c3c', flower: '#e02c34', core: '#34284c', bud: '#ec6c24', leaf: '#a87c50', bloom: '#74acd4', base: '#4c2418' } },
    { name: 'Emerald Blaze / 2.25u', finish: { body: metal('#5c9c24'), eye: '#c42c28', flower: '#e88068', core: '#f4dcc8', bud: '#ec9838', leaf: '#2c5c78', bloom: '#8cb0c8', base: '#6c3820' } },
  ],

  // --- Key Capital: Grave
  kdf76c1e9: [
    { name: 'RIP', art: 'ripstone', finish: { body: marble('#8c8884', '#a8a4a0', '#706860'), skull: '#3a393d' } },
    { name: 'Copper', finish: { body: metal('#5c4438'), skull: { ...marble('#4c8ca4', '#5c4438', '#74b0bc'), metal: true }, pit: '#4c8ca4' } },
    { name: 'Snowfall', art: 'snowflecks', finish: { body: fade('z', '#1c38a0', '#2448b4', '#3c68c8', '#6c9cdc'), skull: '#dcdcd8', pit: '#5c88d0' } },
    { name: 'Beige Bloodbath', art: 'beigesplat', finish: { body: '#dcd4c4', skull: '#3a393d' } },
    { name: 'Blood Ritual', finish: { body: { ...marble('#8c1420', '#a41c24', '#941820', '#a41c24', '#8c1420', '#b08c3c'), scale: 1.6 }, skull: '#3a393d' } },
  ],
};
