// Colorways matched by eye to archive photos, for the sculpts in models48.js and
// models49.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const bunnyClay = (c) => ({ c, matte: true });

export const MATCHED25 = {
  // --- Jelly Key: Chubby Piggy Banks: Lunar new year
  kcdc778ad: [
    { name: 'Lucky Piggy', art: 'luckypiggy', finish: { body: '#e8202c', snout: flaked('#e4b42c', '#fff4b0', 0.2), nostril: '#8c6418', ear: '#ee3c44', slot: '#a81420' } },
    { name: 'Jolly Donut Piggy', art: 'donutpiggy', finish: { body: '#ec5c7c', snout: '#f8b81c', nostril: '#c47c10', ear: '#f4ecd0', eye: '#4cbcd4', slit: '#1c5c78', hoof: '#e84c70', slot: '#2c1614', mouth: '#6c1420' } },
    { name: 'Dottie Piggy', art: 'dottiepiggy', finish: { body: '#ccd2d6', snout: '#f49cac', nostril: '#c04c64', ear: '#c8ced2', eye: '#9aa0a6', hoof: '#cc3890', slot: '#a0a6ac', mouth: '#2a2a30' } },
    { name: 'Pig Riding Hood', art: 'hoodpiggy', finish: { body: '#f4501c', snout: '#5c6268', nostril: '#2c2e34', ear: '#565c62', eye: '#eeeae4', slit: '#3a3c42', hoof: { c: '#b4b6ba', metal: true }, slot: '#26282c', mouth: '#7c1c10' } },
    { name: 'Milkshake Piggy', art: 'milkshakepiggy', finish: { body: '#f8c4c8', snout: '#f888ac', nostril: '#c03c68', ear: '#f6ccce', eye: '#f2ece0', slit: '#8c8478', hoof: '#f4849c', slot: '#d84c78', mouth: '#d0506c' } },
  ],
  // --- Jelly Key: The Immense Ocean series: World of Coral
  kd10df439: [
    { name: 'Coral Berry', finish: { body: clear('#f43c34', 0.3), gap: '#b8242c', bud: clear('#ff941c', 0.3), rim: '#f8ece8', heart: '#a83cb0', ring: '#e83c9c', core: '#e09838', reef: clear('#d4e4dc', 0.3), pore: '#5cb0b0', glass: clear('#a4d0cc', 0.3), foot: '#2c9c98' } },
    { name: 'Raspberry Coral', finish: { body: clear('#f84430', 0.3), gap: '#b02040', bud: clear('#ec3038', 0.3), rim: '#f8f0e8', heart: '#f48c48', ring: '#f8a83c', core: '#b85cc0', reef: clear('#6c98d0', 0.3), pore: '#4464a4', glass: clear('#3c9cc8', 0.3), foot: '#1c78b4' } },
    { name: 'Purple Coral Berry', finish: { body: clear('#d44898', 0.3), gap: '#883484', bud: clear('#e83460', 0.3), rim: '#f0609c', heart: '#f4e4e4', ring: '#6cb8dc', core: '#d4e8f0', reef: clear('#58b4c0', 0.3), pore: '#347c90', glass: clear('#b08cb4', 0.3), foot: '#2c8c9c' } },
    { name: 'Cereal Coral', art: 'cerealcoral', finish: { body: clear('#4cc0d0', 0.35) } },
    { name: 'Marshmallow Coral', art: 'marshmallowcoral', finish: { body: clear('#c8e8e4', 0.35) } },
  ],
  // --- Jelly Key: The Mighty Ox
  k1250c0b5: [
    { name: 'Ox of Thug', art: 'thugox', finish: { body: '#e0ac7c', pants: '#e42424', hoof: '#34302e', horn: '#4c3428', nose: '#2a2628', sack: '#ec6c1c', bell: '#2c2e34', bar: '#a4a8ac', eye: '#c8ccd4' } },
    { name: 'Goldie Ox', art: 'goldieox', finish: { body: metal('#f0c02c'), hoof: metal('#f0c43c'), horn: metal('#e4b424'), nose: metal('#e0b030'), sack: '#a8203c', bell: metal('#dcac20'), load: '#48c0c8', strap: '#2c98a4', eye: '#1c1a20' } },
    { name: 'White-collar Oxer', art: 'collarox', finish: { body: '#d8ccc8', hoof: '#f0a49c', horn: '#f8b01c', nose: '#e8a49c', sack: metal('#d09c34'), bell: '#1c6cd0', bar: '#4c9cec', load: '#209c5c', strap: '#146c40', eye: '#4c90d8' } },
    { name: 'Spartacus Ox', art: 'spartacusox', finish: { body: '#f0bc20', head: '#38343a', hoof: '#7c5430', horn: '#8c6440', nose: '#94704c', sack: '#2478c8', bell: '#d43430', bar: '#dc4c44', load: '#c02c20', strap: '#8c1c18', eye: '#e8e4dc' } },
  ],
  // --- Jelly Key: Artifact Series: Lozenge Valleys
  k96d6567: [
    { name: 'Waffle Terrace', finish: { body: '#3c1c1c', grid: '#f4f0e8', first: '#f0c03c', second: '#f08c2c', third: '#d82028', pit: '#241a1e', thread: '#c02428', cord: '#c43438', hem: '#e8dcd4' } },
    { name: 'Subterranean Ocean', finish: { body: '#38343c', grid: '#eef0ee', first: '#a8c4cc', second: '#2c84d4', third: '#7c6c64', pit: '#1c2030', thread: '#3c5474', cord: '#e0a47c', hem: '#34608c' } },
    { name: 'Springs of Grace', finish: { body: '#3c2c30', grid: '#2444a4', first: '#3cb45c', second: '#bcdce8', third: '#f0842c', pit: '#2c1c1c', thread: '#e0682c', cord: '#f0d0a8', hem: '#3c70b0' } },
    { name: 'Sunshine Maze', finish: { body: '#34302e', grid: '#f8b820', first: '#dcd8d8', second: '#e4e0e0', third: '#d0ccd0', pit: '#262a30', thread: '#dcd4cc', cord: '#e4dcd4', hem: '#d8a03c' } },
  ],
  // --- Jelly Key: Artifact series: Oasis 8-bit
  kea8d8cc5: [
    { name: 'Fawn Petal', finish: { body: '#28242a', first: '#f8c424', second: '#e0dce0', third: '#d8d4dc', fourth: '#c4c0cc', fifth: '#5c5a62', sixth: '#36343a', crystal: '#8c8e94', thread: '#c8b8cc', cord: '#e0a848', hem: '#e4dce4' } },
    { name: 'Pioneer', finish: { body: '#2c2438', first: '#f4f2f4', second: '#b4b0e4', third: '#f4c42c', fourth: '#e81c34', fifth: '#1cacb4', sixth: '#1c50b0', crystal: '#9498a4', thread: '#1ca4b0', cord: '#e0b440', hem: '#c4b8dc' } },
    { name: 'Atonic', finish: { body: '#401c2c', first: '#f0eeea', second: '#f8c02c', third: '#f48c24', fourth: '#e81c30', fifth: '#a81c38', sixth: '#4c3c44', crystal: '#a4a4a8', thread: '#c42c44', cord: '#d8c8c4', hem: '#e04850' } },
    { name: 'Burnt Sienna', finish: { body: '#401824', first: '#e81438', second: '#ec1c3c', third: '#e01838', fourth: '#f49c24', fifth: '#f8c848', sixth: '#eceaec', crystal: '#6c7078', thread: '#d42440', cord: '#f0a43c', hem: '#e8d8d0' } },
  ],
  // --- Jelly Key: Artifact series: Natural Metaphors
  ke1b02b76: [
    { name: 'Emerald Stream', art: 'emeraldstream', finish: { body: '#fce8bc', band: '#e0b474', moss: '#b4b42c', shade: '#6c7424', rock: '#b0a48c', water: '#2ca4b4', deep: '#1c5c6c', foam: '#c4e4e4' } },
    { name: 'Turquoise Cascade', finish: { body: '#fce8bc', band: '#e4b878', moss: '#a8d068', shade: '#6cac50', rock: '#e4dcc0', water: '#34b0b8', deep: '#1c84b0', foam: '#b8e0d0', rim: '#5c4434' } },
    { name: 'Caribbean Opal Island', art: 'caribbeanisland', finish: { body: '#2c98e8', band: '#2c98e8', water: '#28acc4' } },
    { name: 'P. Orchid Quartz Canyon', art: 'orchidcanyon', finish: { body: '#fce4b8', band: '#d8a468', moss: '#b0b428', shade: '#707c20', rock: '#ecdcb4', water: '#2c2c54', deep: '#2c2c54', foam: '#5c50a0', rim: '#7c5c40' } },
  ],
  // --- Jelly Key: Jelly Bunny
  k9ccb6e3: [
    { name: 'Jet-black Bun', art: 'jetblackbun', finish: { body: '#f02c94', fluff: bunnyClay('#f4389c'), face: bunnyClay('#34323a'), eye: bunnyClay('#f4f4f4'), seam: '#1c1a20' } },
    { name: 'Bun in Shocking Pink', finish: { body: '#ff84d0', fluff: bunnyClay('#f6f0ee'), face: bunnyClay('#fad4b4'), eye: bunnyClay('#341c1c'), nose: bunnyClay('#f4906c'), cheek: bunnyClay('#f8a494'), seam: '#dca484' } },
    { name: 'Winter Soldier Bun', art: 'wintersoldierbun', finish: { body: '#a4a6aa', fluff: bunnyClay('#a4a6aa'), face: bunnyClay('#fad0a8'), eye: bunnyClay('#2c1a1a'), nose: bunnyClay('#f48c3c'), cheek: bunnyClay('#f8a084'), seam: '#d89c74' } },
    { name: 'Jelly Punda', art: 'jellypunda', finish: { body: '#4484e0', fluff: bunnyClay('#54c8e8'), face: bunnyClay('#f2f2f2'), ear: bunnyClay('#2c2a30'), eye: bunnyClay('#f4f4f4'), nose: bunnyClay('#26242a'), seam: '#b8b8bc' } },
  ],
  // --- Jelly Key: Jelly Hazard V2.0
  kebb80a5: [
    { name: 'Lemon - Yellow', finish: { body: clear('#ffd040', 0.5), top: { c: '#f8c450', clear: 0.3, matte: true }, shoulder: clear('#ffd84c', 0.5), foot: clear('#f8c02c', 0.4) } },
    { name: 'Aqua - Blue', finish: { body: clear('#48c4d8', 0.5), top: { c: '#3cc0d4', clear: 0.3, matte: true }, shoulder: clear('#84dce4', 0.5), foot: clear('#80d4dc', 0.4) } },
    { name: 'Coral - Red', finish: { body: clear('#ff7a74', 0.5), top: { c: '#ff6c6c', clear: 0.3, matte: true }, shoulder: clear('#ff9490', 0.5), foot: clear('#ff7c78', 0.4) } },
    { name: 'Ice - White', finish: { body: clear('#f6e8c8', 0.5), top: { c: '#f4ecd8', clear: 0.3, matte: true }, shoulder: clear('#fcf4e0', 0.5), foot: clear('#f4e4c0', 0.4) } },
  ],
  // --- Jelly Key: Nebula Fragment
  k24166ba4: [
    { name: 'Delta', finish: { body: '#201c24', front: flaked('#2c64ec', '#8cc0ff', 0.12), back: flaked('#c42c40', '#ffb0c0', 0.12), flank: flaked('#8854cc', '#d8b0ff', 0.12), core: flaked('#1c4cc0', '#9cd0ff', 0.16), void: '#1c1c3c' } },
    { name: 'Alpha', finish: { body: '#201c24', front: flaked('#2078d8', '#7cd0ff', 0.12), back: flaked('#20a4a8', '#8cf4e4', 0.16), flank: flaked('#209868', '#7cf0b0', 0.12), core: flaked('#1c5878', '#60f0f0', 0.16), void: '#14304c' } },
    { name: 'Beta', finish: { body: '#201c24', front: flaked('#3058e4', '#80b0ff', 0.12), back: flaked('#4440b8', '#c4b0ff', 0.12), flank: flaked('#8c44c8', '#e0a0ff', 0.16), core: flaked('#201c50', '#d8d0ff', 0.16), void: '#201c4c' } },
    { name: 'Gamma', finish: { body: '#201a1e', front: flaked('#98182c', '#ff90a0', 0.12), back: flaked('#34181f', '#f0c0c0', 0.12), flank: flaked('#1c7c40', '#90f8b0', 0.12), core: flaked('#5c1824', '#ffd0d8', 0.16), void: '#241c22' } },
  ],
  // --- Jelly Key: Joiha logo
  kd24d92ba: [
    { name: 'Joiha logo - 1', finish: { body: clear('#a8101c', 0.3), edge: clear('#d8141c', 0.45), mouth: '#7c0c14' } },
    { name: 'Joiha logo - 2', finish: { body: { c: '#242428', flake: '#9a9ca0', density: 0.04 }, edge: clear('#8c8e92', 0.35), lip: '#404046' } },
    { name: 'Joiha logo - 3', finish: { body: '#ec141c', edge: clear('#f08c8c', 0.35), lip: '#f04c4c' } },
    { name: 'Joiha logo - 4', finish: { body: '#1468dc', edge: clear('#84bcec', 0.35), lip: '#3c90ec' } },
  ],
  // --- Jelly Key: Constellation line 2
  k7f765053: [
    { name: 'Bellatrix', finish: { body: { c: '#1c3ca0', clear: 0.2 }, leaf: metal('#3c84d8'), glint: '#b4ecfc', fold: '#1c50a8', foot: clear('#2450c0', 0.3) } },
    { name: 'Cassiopeia', art: 'cassiopeialeaf', finish: { body: { c: '#142424', flake: '#1c8c84', density: 0.1 }, leaf: '#142424' } },
    { name: 'Betelgeuse', finish: { body: { c: '#b01018', clear: 0.2 }, leaf: metal('#e02028'), glint: '#ff7c74', fold: '#c0141c', foot: clear('#c0141c', 0.3) } },
    { name: 'Kepler', finish: { body: { c: '#2c1c80', clear: 0.2 }, leaf: metal('#5c50c8'), glint: '#dcd4fc', fold: '#38289c', foot: clear('#34208c', 0.3) } },
  ],
  // --- Jelly Key: Nebula series: Pillar of Creation
  k3a5d69cd: [
    { name: 'Crab nebua (never sale bofore)', finish: { body: { c: '#2c2438', flake: '#7c4c5c', density: 0.05 }, glow: '#5c1c1c', heart: flaked('#2c98c0', '#c4f4ff', 0.2), ring: flaked('#d87c8c', '#ffd8e0', 0.2), gas: flaked('#2c90c0', '#c4f0ff', 0.2), swirl: flaked('#7470a4', '#e0d0ff', 0.15), lip: flaked('#1c94cc', '#a0ecff', 0.2), corner: '#584858' } },
    { name: 'Rosette nebula (never sale bofore)', finish: { body: { c: '#241c3c', flake: '#3c50a0', density: 0.06 }, glow: '#4c1c20', heart: flaked('#8c3cc8', '#e0b0ff', 0.2), ring: flaked('#b06ca8', '#f4d0f4', 0.18), gas: flaked('#c890bc', '#fff0fc', 0.2), swirl: flaked('#b87c7c', '#ffe0d0', 0.2), lip: flaked('#d01c74', '#ff90c8', 0.15), corner: '#b884b4' } },
    { name: 'Eskimo nebula (never sale bofore)', finish: { body: { c: '#2c1c24', flake: '#2c60a0', density: 0.08 }, glow: '#4c2420', heart: flaked('#2450a0', '#80c0ff', 0.2), ring: flaked('#b8508c', '#ffb0dc', 0.2), gas: flaked('#48a0e4', '#e8f8ff', 0.2), swirl: flaked('#2464cc', '#b0dcff', 0.18), lip: flaked('#1c4cb4', '#80b8ff', 0.2), corner: '#c4642c' } },
    { name: 'Orion nebula (never sale bofore)', finish: { body: { c: '#201c34', flake: '#3c5c9c', density: 0.06 }, glow: '#3c2030', heart: flaked('#2cb4bc', '#b0fff4', 0.2), ring: flaked('#6c549c', '#d8b8f0', 0.2), gas: flaked('#1c50c8', '#80b0ff', 0.15), swirl: flaked('#4848b4', '#c4a8f4', 0.15), lip: flaked('#1c88d0', '#8ce8ff', 0.15), corner: '#2c3c9c' } },
  ],

  // --- Jelly Key: Artifact series: Oasis
  k3206eb5f: [
    { name: 'Iris Pink', finish: { body: clear('#f4e6c8', 0.15), seam: clear('#b89068', 0.15), char: '#b0204c', pool: clear('#f4208c', 0.35), mid: clear('#e42470', 0.3), deep: clear('#c83868', 0.3), core: '#a8505c' } },
    { name: 'Smoky', finish: { body: clear('#f2e4ce', 0.15), seam: clear('#ac8870', 0.15), char: '#54443c', pool: clear('#a49a90', 0.3), mid: clear('#8c847c', 0.3), deep: '#706860', core: '#544c48' } },
    { name: 'Cyan', finish: { body: clear('#f8e8c8', 0.15), seam: clear('#bc946c', 0.15), char: '#4c4434', pool: clear('#1cb8b4', 0.35), mid: clear('#149ca4', 0.3), deep: '#147c88', core: '#14606c' } },
    { name: 'Saffron Yellow', finish: { body: clear('#f8ead0', 0.15), seam: clear('#bc9068', 0.15), char: '#54301c', pool: clear('#f8a02c', 0.35), mid: clear('#f08818', 0.3), deep: '#d06414', core: '#7c3414' } },
  ],
  // --- Jelly Key: Retro TV series: Ageless console
  k36bfd7c3: [
    { name: 'Carrotish Coin-op Kit', finish: { body: clear('#ff7c24', 0.3), shell: '#f0eccc', screen: { c: ['#a8409c', '#c86cb8', '#dc9cd0'], mix: 'marble' }, stick: '#f89028', blue: '#2c88d8', red: '#d02430' } },
    { name: 'Denim PlayConsole', finish: { body: clear('#4cb8d8', 0.25), shell: '#f0eccc', screen: { c: ['#a8409c', '#c86cb8', '#dc9cd0'], mix: 'marble' }, stick: '#1c5cd0', blue: '#2c98e0', red: '#d83030' } },
    { name: 'Neonmint Gamecube', finish: { body: clear('#84dcbc', 0.25), shell: metal('#a8a8b0'), digit: '#4ce08c', screen: { c: ['#7c1c74', '#a43c98', '#c890c4'], mix: 'marble' }, stick: '#e42c2c', blue: '#2c88d8', red: '#d83030' } },
  ],
  // --- Jelly Key: Xmaslicious
  ke8174640: [
    { name: 'Limited edition - 1', finish: { body: '#1c7c40', icing: '#f2f2f0', stripe: '#d42c38', ball: '#e03830' } },
    { name: 'Limited edition - 2', finish: { body: { c: '#dccfc0', clear: 0.35, flake: '#ffffff', density: 0.15 }, icing: '#f4f3f0', stripe: '#d82830', twist: '#1c6450', ball: '#e03030', bead: '#28a44c' } },
    { name: 'Limited edition - 3', finish: { body: '#a82430', icing: '#f2f2f2', stripe: '#28584c', ball: '#f4b424' } },
  ],
  // --- Jelly Key: Artifact series: Legendary Castles
  k358c3898: [
    { name: 'Laputa', finish: { body: clear('#d8d8cc', 0.35), cloud: clear('#2c94cc', 0.35), well: clear('#5cacd0', 0.3), side: '#9c9484' } },
    { name: 'Atlantis', finish: { body: { c: '#10484c', clear: 0.3, flake: '#30b8b0', density: 0.2 }, cloud: { c: ['#148c94', '#1cb0a0', '#24a06c'], mix: 'marble', scale: 2, clear: 0.3, flake: '#e8c060', density: 0.35 }, well: { c: '#14a058', clear: 0.3, flake: '#a4f060', density: 0.25 }, side: clear('#24b064', 0.3), line: metal('#e4cc3c'), pit: '#1c4c30' } },
    { name: 'Skypiea', art: 'legendaryisles', finish: { body: clear('#ccdcd0', 0.35), cloud: clear('#20bcc0', 0.35) } },
  ],
  // --- Jelly Key: Arousal Of Three Worlds’ Beasts
  ka15b50a0: [
    { name: 'Arousal of Vanaheim’s Mystic Creature', finish: { body: clear('#a84488', 0.25), light: clear('#f0e4e8', 0.25), deep: clear('#5c3468', 0.25), fleck: clear('#f42c98', 0.25), glass: '#c8a4b8' } },
    { name: 'Arousal of Niflheim’s Kraken', finish: { body: clear('#24a4e4', 0.25), light: clear('#d8e0f4', 0.25), deep: clear('#1484cc', 0.25), fleck: clear('#e4e8f4', 0.25), glass: '#94c0d8' } },
    { name: 'Arousal of Surtur’s Great Grandfather', finish: { body: clear('#ec4830', 0.25), light: clear('#fcac3c', 0.25), deep: clear('#cc2840', 0.25), fleck: clear('#fc9038', 0.25), glass: '#e88474' } },
  ],
  // --- Jelly Key: Nature’s Rage series: Inferno
  k8dbcdceb: [
    { name: 'Inferno / SA row 3', finish: { body: clear('#30222e', 0.1), lava: '#e44434', hot: '#f8842c', crust: '#f0c038', ember: '#c42444', pit: '#18101a', glass: clear('#b86c84', 0.4) } },
    { name: 'Inferno / SA row 1', finish: { body: { c: ['#381c2a', '#642438', '#803044'], mix: 'marble', scale: 2, clear: 0.2 }, lava: '#e8503c', hot: '#f89434', crust: '#f8d03c', ember: '#b42c3c', pit: '#20101a', glass: clear('#d8a8ac', 0.45) } },
  ],
  // --- Jelly Key: Halloween Token
  kfd77f8e4: [
    { name: 'Jack-o’-Lantern', finish: { body: { c: '#f8743c', matte: true, clear: 0.25 }, groove: '#2c1c1c', eye: '#1c181a', stem: '#2c8444', tooth: { c: '#fcf8f0', clear: 0.35 } } },
    { name: 'Jack-o’-Brain', art: 'jackobrain', finish: { body: { c: '#f0e2e2', clear: 0.35, matte: true }, eye: { c: '#ec1c44', clear: 0.3 }, stem: '#d0244c' } },
  ],
  // --- Jelly Key: Artifact series: Forbidden Realm (old version)
  k18ecc045: [
    { name: 'Cloudy Cliff', art: 'oldrealmcliff', finish: { body: clear('#f2e4d0', 0.15), seam: clear('#b08c70', 0.15), haze: '#d4ccc0' } },
    { name: 'Purple Valley', art: 'oldrealmvalley', finish: { body: clear('#f2e4d0', 0.15), seam: clear('#b08c70', 0.15), haze: '#d4ccc0' } },
    { name: 'Cyan Lake', art: 'oldrealmlake', finish: { body: clear('#f2e4d0', 0.15), seam: clear('#b08c70', 0.15), haze: '#d4ccc0' } },
  ],
  // --- Jelly Key: Nebula series: Turbulance
  k701c06c0: [
    { name: 'Turbulance - 1', finish: { body: { c: ['#3c2c5c', '#2c3c84'], mix: 'marble', flake: '#58a8f0', density: 0.15 }, cloud: { c: ['#6c7cb0', '#a4b0d0'], mix: 'marble', clear: 0.35, flake: '#f0f4fc', density: 0.35 }, veil: clear('#b8c4e0', 0.35), core: { c: '#3c5488', flake: '#58e0d8', density: 0.35 }, star: '#6cc4d8' } },
    { name: 'Turbulance - 2', finish: { body: { c: ['#403a3c', '#484058'], mix: 'marble' }, cloud: { c: '#b0b0b4', clear: 0.35, flake: '#fcfcfc', density: 0.4 }, veil: clear('#d8d8dc', 0.35), core: { c: '#343850', flake: '#a4b4e0', density: 0.3 }, star: '#c0b0a0' } },
    { name: 'Turbulance - 3', finish: { body: clear('#1c74c8', 0.35), cloud: { c: '#98b8d4', clear: 0.35, flake: '#f8fcff', density: 0.4 }, veil: clear('#c4d8ec', 0.35), core: clear('#1ca4d8', 0.35), star: '#34b8e4', foot: '#3c344c' } },
  ],

  // --- Jelly Key: Jelly Cake
  k715c21c2: [
    { name: 'Chocolate', finish: { body: { c: '#fbfaf6', clear: 0.5 }, icing: { c: '#3a1414', clear: 0.15, flake: '#a8483c', density: 0.06 } } },
    { name: 'Strawberry', finish: { body: { c: '#fbfaf6', clear: 0.5 }, icing: '#f54cac' } },
    { name: 'Mint', finish: { body: { c: '#fafbf8', clear: 0.5 }, icing: { c: '#0a4640', clear: 0.3 } } },
  ],
  // --- Jelly Key: Like & Unlike
  kb526ab0e: [
    { name: 'Like', art: 'jellylike', finish: { body: clear('#0c74d0', 0.3), top: '#0a68c4' } },
    { name: 'Unlike', art: 'jellyunlike', finish: { body: clear('#0c74d0', 0.3), top: '#0a68c4' } },
  ],
  // --- Jelly Key: Constellation line
  k53e9e79f: [
    { name: 'Rose Wood', finish: { body: clear('#e81418', 0.5), top: { c: ['#8c1216', '#c41c1e', '#a01418'], mix: 'marble', flake: '#ff9a80', density: 0.3 }, core: { c: '#7c0c12', flake: '#d04038', density: 0.12 } } },
    { name: 'Bleu de France', finish: { body: { c: '#128c88', flake: '#8ff0e4', density: 0.14 }, top: { c: '#1cb0a8', flake: '#88ece0', density: 0.32 }, core: { c: '#0e6e6c', flake: '#7ce8dc', density: 0.14 } } },
    { name: 'Tiffany Blue', finish: { body: clear('#5a3cd8', 0.5), top: { c: ['#5c1c6c', '#a01c80', '#4a1a60'], mix: 'marble', flake: '#e070d8', density: 0.3 }, core: { c: '#2e2484', flake: '#6a60e0', density: 0.1 } } },
  ],
  // --- Jelly Key: Ancient Flame
  k13fa9d43: [
    { name: 'Ancient Flame - 1', art: 'ancientflame1', finish: { body: flaked('#1ca4dc', '#9ceaff', 0.22) } },
    { name: 'Ancient Flame - 2', art: 'ancientflame2', finish: { body: flaked('#1ca4dc', '#9ceaff', 0.22) } },
    { name: 'Ancient Flame - 3', art: 'ancientflame3', finish: { body: flaked('#1ca4dc', '#9ceaff', 0.22) } },
  ],
  // --- PrimeCaps: Winston v1
  k7651b462: [
    { name: 'Jazz Hands', finish: { body: { c: '#c6c5d0', flake: '#ffffff', density: 0.12 }, rib: { c: '#1aa0c0', clear: 0.35 }, lip: '#5c26bc', eye: '#1ab0b8' } },
    { name: 'Nimbus', art: 'winstonnimbus', finish: { body: { c: ['#a0d2ee', '#c4e4f2', '#b0daf0'], mix: 'marble', clear: 0.25 } } },
    { name: 'Not a Bass', finish: { body: '#1c2878', rib: { c: '#1cb4f0', clear: 0.35 }, lip: '#24baf0', eye: '#d0e038' } },
    { name: 'Sweet Touch', finish: { body: { c: ['#ff70b8', '#b284e4', '#fb78bc', '#ff80c0'], mix: 'fade', axis: 'z', clear: 0.2 }, lip: { c: ['#ff86c4', '#a880e0'], mix: 'marble' } } },
    { name: 'Space Madness', finish: { body: { c: '#2c2836', flake: '#7a6cd8', density: 0.1 }, rib: { c: '#3c3250', flake: '#a08ce8', density: 0.1 }, lip: '#4c4064' } },
  ],
  // --- PrimeCaps: Meet Popsi Skull (Primecaps x HWS)
  kd05422ec: [
    { name: 'Zero G-lato', art: 'popsizero', finish: { body: '#35353b', stick: { c: '#5c5c64', matte: true }, face: '#3c3a50', socket: '#1c1a2c', eye: metal('#e8bc3c'), wink: metal('#a88a58'), tear: '#232130', mouth: '#1c1c20', knob: '#b0b0b4' } },
    { name: 'Pacific Floatsom', finish: { body: { c: ['#0c8c94', '#14a4a6', '#c8e8e8', '#eef4f4'], mix: 'fade', axis: 'z', clear: 0.35 }, stick: { c: '#aea69c', matte: true }, face: { c: '#b8b0a6', matte: true }, socket: '#8c847c', eye: '#28b8e0', tear: '#6cc0b8', mouth: '#0c6870', hand: { c: ['#3cb8b8', '#dceeee'], mix: 'fade', axis: 'z' } } },
    { name: 'Bismyth and Legend', art: 'popsibismyth', finish: { body: metal('#b4846a'), stick: metal('#d0a48a'), face: metal('#bc8c72'), socket: metal('#7c5848'), eye: metal('#d8b098'), tear: metal('#c89880'), mouth: metal('#7c5848') } },
    { name: 'TM', finish: { body: metal('#8e9aa6'), stick: { c: '#8c959e', matte: true }, face: metal('#7c8894'), socket: '#4a525c', eye: '#e02424', wink: '#a83a3a', tear: metal('#6c7884'), mouth: '#4c5660', tooth: metal('#79848e') } },
    { name: 'Melonballer', finish: { body: '#12805e', stick: { c: '#ff62b8', matte: true }, face: '#ff58b4', socket: '#e03c94', eye: '#241c28', wink: '#7a3a4c', tear: '#241c30', mouth: '#0a5240', knob: '#a8b0b8' } },
  ],
  // --- PrimeCaps: Trichromia
  k5443f155: [
    { name: 'Cinder', art: 'trichromiacinder', finish: { body: { c: ['#8c1410', '#c02010', '#6c100e'], mix: 'marble', clear: 0.25 }, face: { c: '#5a585e', matte: true }, lash: '#2c2a30', horn: { c: '#4a4a52' }, bump: '#6a6a74' } },
    { name: 'Mossybrook', art: 'trichromiamossy', finish: { body: '#26302a', face: { c: '#e4d4cb', matte: true }, lash: '#b49c90', horn: { c: '#9464d0', matte: true }, leaf: { c: '#a4cc40', matte: true } } },
    { name: 'Elevated Vision', art: 'trichromiavision', finish: { body: '#2a282c', face: { c: '#ece4dc', matte: true }, lash: '#b4a498', horn: { c: '#dccbb6', matte: true } } },
    { name: 'Glacial', finish: { body: { c: ['#1c50c0', '#18a0c8', '#1c7cd0', '#1a9a68', '#1e48b0'], mix: 'marble', clear: 0.3, scale: 1.4 }, face: { c: '#74527e', flake: '#d89ae0', density: 0.2 }, lash: '#3a2640', horn: '#2c9484', bump: '#cfe4d6', frill: '#1c8088', leaf: '#2c94a0' } },
    { name: 'MaryJane', art: 'trichromiamary', finish: { body: '#24342c', face: { c: '#eceaea', matte: true }, lash: '#887a74', horn: { c: '#b8aca2', matte: true }, bump: { c: '#e4dcd4', matte: true }, frill: '#dcd8d2' } },
  ],
  // --- PrimeCaps: Keybookey
  kf97d97aa: [
    { name: 'McFly Cloud Chaser', art: 'keybookeymcfly', finish: { body: { c: ['#f0a8cc', '#f4d8e4', '#ecc4dc'], mix: 'marble', clear: 0.2 }, mask: '#6c2c94', frame: '#ecc0dc', eye: '#54287c', gem: '#2060b0', knob: '#e4c8e0', tooth: '#f49ccc', gap: '#5a2c90' } },
    { name: 'Hops Tripper', finish: { body: clear('#f2a414', 0.35), mask: { c: ['#c4cc3c', '#e8b82c', '#8cd068'], mix: 'marble', scale: 1.6 }, frame: '#f8cc50', eye: '#7cc890', gem: '#dca424', knob: '#d0d450', tooth: '#e89c20', gap: '#a8680c' } },
    { name: 'Negative Ion', finish: { body: { c: ['#969c9e', '#7c8286', '#5a5e66', '#4c5058'], mix: 'fade', axis: 'y' }, mask: { c: '#363c54', flake: '#6c84f0', density: 0.3 }, frame: '#8a92a8', eye: '#2c3044', gem: { c: '#5c5898', flake: '#b0a0ff', density: 0.3 }, tooth: '#747c90', gap: '#282c3c' } },
    { name: 'Spinal', art: 'keybookeyspinal', finish: { body: clear('#9c94a4', 0.25), mask: '#6034c0', frame: '#e6e8dc', eye: '#8c7cb0', gem: '#4c20c0', knob: '#5428c0', tooth: '#a4a69c', gap: '#54485c' } },
  ],
  // --- PrimeCaps: Chaos Cap
  k7c86b904: [
    { name: '1984 Palm', art: 'chaospalm', finish: { body: { c: '#f6f3f8', clear: 0.5 }, top: '#f6f2f6' } },
    { name: 'Portrait of a Duck', art: 'chaosduck', finish: { body: '#2e2624', top: '#201c20' } },
    { name: 'Light Blue Sushi', art: 'chaossushi', finish: { body: clear('#1498f4', 0.2), top: '#2ca0ec' } },
    { name: 'Egg and Toast', art: 'chaosegg', finish: { body: clear('#463630', 0.15), top: '#3c302c' } },
  ],
  // --- PrimeCaps: TRBO
  k99c7f1bc: [
    { name: 'Dean Grey', finish: { body: '#34383e', plate: '#94aebe', band: '#8ca6b4', fin: '#5c6a76', slit: '#f4602c', cheek: '#4c5258', pipe: '#b4c6d0', bar: '#e85a2c' } },
    { name: 'Forge Fellows (tiny Collab)', finish: { body: metal('#443f38'), plate: metal('#94804e'), band: metal('#887650'), fin: metal('#544a38'), slit: metal('#746850'), knob: metal('#a08a5c'), cheek: metal('#74664a'), pipe: metal('#5c5240'), bar: metal('#c4a468') } },
    { name: 'Forest Mint', finish: { body: '#17805e', plate: '#1c8c68', band: '#4a343e', slit: '#5ce454', knob: '#4ce858', groove: '#0c3a2c', pipe: '#1c9470' } },
    { name: 'Embercore', finish: { body: '#4028b8', plate: { c: '#e2e6ee', flake: '#ffffff', density: 0.15 }, band: { c: ['#8c70b8', '#b89ac0', '#a88cd0'], mix: 'marble', flake: '#f8e070', density: 0.2 }, fin: '#6c50a4', slit: '#2f8cea', groove: '#241858', pipe: '#5a40cc' } },
  ],

  // --- PrimeCaps: Vrul
  k39e3ae91: [
    { name: 'Matteletor', finish: { body: '#4c2ca4', mask: '#9ccc20', hollow: '#1b191e', eye: '#17151a', pupil: '#4a4a52', bone: '#2cb6bc', gem: '#e2b61c' } },
    { name: 'OG', finish: { body: '#26242c', mask: '#dcd0b4', hollow: '#17151a', eye: '#d21c30', bone: '#cfc3a6', gem: metal('#6e5228') } },
    { name: 'Level 33', art: 'vrulcrown', finish: { body: flaked('#741424', '#d8485c', 0.2), mask: metal('#cc9a34'), hollow: '#8c9cc0', eye: '#e8edf4', pupil: '#1b1a20', bone: '#b8c4de', gem: '#1c1b20' } },
    { name: 'Bad MoFo', art: 'vrulspeckle', finish: { body: '#bca884', mask: '#e6e2de', hollow: '#2c2e30', eye: '#24262a', pupil: '#5c6068', bone: '#dcdce0', gem: '#26282a' } },
  ],
  // --- PrimeCaps: Murv
  k9970737: [
    { name: 'OG', art: 'murvflower', finish: { body: { c: '#8c5030', matte: true }, face: { c: '#e6e6ea', matte: true }, ring: '#2c3038', eye: '#17171c', shine: '#eef2f6', nose: '#4c3028', nostril: '#241814', mouth: '#4c2c22', tuft: '#33302e' } },
    { name: 'Toadaly', art: 'murvtoad', finish: { body: { c: '#e4e2de', matte: true }, face: { c: '#d89c68', matte: true }, ring: '#dca06c', eye: '#1b1a1e', nose: '#d89a68', nostril: '#c02424', mouth: '#cc2028', tuft: '#dedcd8' } },
    { name: 'Burden of sight', art: 'murvtears', finish: { body: { c: '#e2e0de', matte: true }, face: { c: '#e2e0de', matte: true }, eye: '#1c1c20', shine: '#585c62' } },
  ],
  // --- PrimeCaps: Winston v2
  kef58e5d8: [
    { name: 'Winston V2', art: 'winston2lip', finish: { body: '#2850b0', snout: '#2c58bc', lip: '#ecdcdc', throat: '#a4a0cc', eye: '#17151a', bead: '#e8dcdc' } },
    { name: 'Breaker Fun', finish: { body: '#6c5ad4', throat: '#7464d0', lip: '#5e5e64', eye: '#2cd0d8', bead: '#5e5e60' } },
    { name: 'Forest Mint', finish: { body: '#36a47e', throat: '#70c8a8', lip: '#24282e', eye: '#58d254', bead: '#22262a' } },
  ],
  // --- PrimeCaps: Oofvana
  kd7230d48: [
    { name: 'Bidoof', finish: { body: '#b47c3c', head: '#c08a48', lid: '#e4e2dc', eye: '#1c1a1c', third: '#1c1a1c', pupil: '#f0f0ee', nose: '#d82c50', mouth: '#1d1a1c', tooth: '#eef0f2', hand: '#1f1e20', heart: '#cc1c3c', belly: '#d8d0c4' } },
    { name: '18 Hells', art: 'oofvanafangs', finish: { body: '#2c2a30', head: '#302d34', eye: '#ecebe8', third: '#302d34', pupil: '#1c1a1e', nose: '#e488b4', mouth: '#1b181c', tooth: '#b41c28', hand: '#e8e4e8', heart: '#1e1c22', belly: '#837c94' } },
    { name: 'Vermin Supreme', art: 'oofvanascar', finish: { body: '#2c8ed4', head: '#3298dc', eye: '#eeeeec', third: '#3298dc', pupil: '#1c1a1e', nose: '#1f1c1e', mouth: '#1c5c98', tooth: '#eceef4', cuff: '#e85c1c', hand: '#d4d0e0', heart: '#2c90d8', belly: '#54609c' } },
  ],
  // --- PrimeCaps: Little Foot
  ka3b7de0c: [
    { name: 'OG', finish: { body: '#5c3028', face: '#dca870', eye: '#f2f0ea', nose: '#1f1b1c', foot: '#d49c68', toe: '#ecdcc8', suit: '#3c211d' } },
    { name: 'Bermuda Split', art: 'littlefootsplit', finish: { body: '#8c8c90', face: '#66666a', eye: '#dcd8c8', pupil: '#1c1c1e', nose: '#5c5c60', foot: '#5e5e62', toe: '#76767a', suit: '#2c2c30' } },
    { name: 'Clown Shoes', art: 'littlefootclown', finish: { body: '#dcdce0', eye: '#e8e6d4', nose: '#d8202c', mouth: '#cc1c26', foot: '#d0d0d4', toe: '#d41c24', suit: '#7cb41c' } },
  ],
  // --- PrimeCaps: 8 Bit Heart
  kd0e57a89: [
    { name: '1 Up', finish: { body: '#ecebee', edge: '#232126', heart: '#e01c1c', shine: '#f6f4f4' } },
    { name: 'Mitama no Kintsug', art: 'bitheartcracks', finish: { body: '#545c68' } },
    { name: 'Tama No kintsug', art: 'bitheartcracks', finish: { body: '#24569c' }, seed: 4 },
  ],
  // --- PrimeCaps: Iced Z
  kf7dd8abb: [
    { name: 'Leisurefruit', art: 'icedzleaf', finish: { body: '#ccae2c', glass: clear('#66655a', 0.4), side: '#6c6028', eye: { c: '#1c1a14', matte: true } } },
    { name: 'Umi', art: 'icedzkabuki', finish: { body: '#dedce0', glass: clear('#8c96ac', 0.4), side: '#ccd0da', eye: { c: '#1a181c', matte: true }, lip: '#c81c28' } },
    { name: 'Brahmi', art: 'icedzlotus', finish: { body: '#3cb0c0', glass: clear('#287c84', 0.4), side: '#1c747c', eye: { c: '#14343a', matte: true } } },
  ],
  // --- PrimeCaps: Crip Keeper (Primecaps x Bogan)
  k12be12d3: [
    { name: 'Greyful Dead', finish: { body: '#cccccc', scarf: '#6c7476', socket: '#3c3e42', eye: '#7c8486', tooth: '#a8aab8', drip: '#74727e', mouth: '#1b1a1d', tongue: '#242326' } },
    { name: 'Gorefather', art: 'cripkeepergore', finish: { body: '#9cb0d4', scarf: '#2438a0', socket: '#2a1620', eye: '#c4d8ec', tooth: '#eae8e6', drip: '#6c5688', mouth: '#1d1318', tongue: '#a02c60', ear: '#a068a4' } },
    { name: 'Gembino\u2019s Ghost', art: 'cripkeepergems', finish: { body: '#ece4d2', scarf: '#24242e', socket: '#1c191b', eye: '#1e1f28', tooth: metal('#c49a3c'), drip: '#98202c', mouth: '#231319', tongue: '#581c38' } },
  ],
  // --- PrimeCaps: Klacken S
  kb31c7b54: [
    { name: 'Deep Field Little Bang', finish: { body: { c: ['#322c5c', '#44346c', '#262c4c'], mix: 'marble', clear: 0.3, flake: '#d490e0', density: 0.3 }, arm: { c: '#3c4250', clear: 0.5, flake: '#8cb0d8', density: 0.1 }, eye: clear('#585c70', 0.4), pupil: '#2c2c3c', cup: clear('#5c6474', 0.5) } },
    { name: 'Parallax', finish: { body: { c: ['#44306c', '#5c3c74', '#302858', '#4c3478'], mix: 'marble', clear: 0.3, flake: '#f0a860', density: 0.3 }, arm: { c: ['#343058', '#443c74'], mix: 'marble', clear: 0.4, flake: '#8c80f0', density: 0.3 }, eye: clear('#4c4860', 0.4), pupil: '#241f30', cup: clear('#585870', 0.5) } },
  ],

  // --- PrimeCaps: NPR
  kfffa222a: [
    { name: 'Outside In', art: 'nproutside', finish: { body: '#dccc30', glass: '#dce4ea', mask: '#d4d4d4', tab: '#7c8478', rim: '#94a08c', lens: '#46342f', drum: '#44507c', filter: '#8c968c', valve: '#46527c', spout: '#7c8480' } },
    { name: 'Gas me up', art: 'nprfuel', finish: { body: '#30323a', glass: '#ccd4dc', mask: '#ecdccc', tab: '#2c5470', rim: '#1c5878', lens: '#646c7c', drum: '#1c5878', filter: '#a0acb8', valve: '#1c5878', spout: '#1c5878' } },
  ],
  // --- PrimeCaps: Klacken v1
  k79ab6c6: [
    { name: 'Klacken', finish: { body: { c: '#2cac7c', clear: 0.55 }, base: { c: '#2cd078', clear: 0.6 }, eye: { c: '#1c8c68', clear: 0.4 }, pupil: { c: '#48c898', clear: 0.5 } } },
    { name: 'Jazz', finish: { body: '#7c52c8', base: '#8460c4', eye: '#8c64d4', pupil: '#dcd4f0', spot: '#dce8e8', moss: '#2c6468', cup: '#8460c8' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Tribal Bruno
  k481e6b6e: [
    { name: 'Malanga', finish: { body: '#8a70c8', feather: '#9478d4', plume: '#8268c4', petal: '#4a5074', plate: '#34385a', glyph: '#f0c02c', gem: '#30b8d0', band: '#28b0d4', stripe: '#9478d4', edge: '#f0c02c', lock: '#404668', pad: '#2cb0d4', skin: '#8a6cc4', eye: '#9a8a3c', mouth: '#f0b828', beard: '#24bce4', roll: '#4a5074', claw: '#28b0d4', rim: '#404668', seal: '#30b8d8' } },
    { name: 'Mictlan', art: 'tribalmictlan', finish: { body: '#38323e', feather: { c: '#38323e', flake: '#d8b050', density: 0.06 }, plume: '#7858bc', petal: '#7c5cc4', plate: '#2c2a34', glyph: '#f43c74', gem: '#f43c74', band: '#f4a43c', stripe: '#38323e', edge: '#e88c34', lock: '#38323e', pad: '#f03c6c', skin: '#eceaf6', eye: '#f0386c', mouth: '#34b4c4', beard: '#f49034', roll: '#38323e', claw: '#f43c60', rim: '#7c5cc4', seal: '#38acc0' } },
    { name: 'Awaken', art: 'tribalawaken', finish: { body: '#28324c', feather: '#f4cc44', plume: '#2c3858', petal: '#acdcf8', plate: '#28324c', glyph: '#f04464', gem: '#f04464', band: '#2c3858', stripe: '#f04464', edge: '#f4cc44', lock: '#2c3858', pad: '#f4cc44', skin: '#a4d8f4', eye: '#f03c64', mouth: '#e84460', beard: '#f04060', roll: '#a8d8f4', claw: '#f4cc44', rim: '#2c3858', seal: '#a0d0ec' } },
    { name: 'GMK Blot', finish: { body: '#3c3436', feather: '#b42c38', plume: '#3c3638', petal: '#b83440', plate: '#a82c38', glyph: '#f4f0ec', gem: '#f4f0ec', band: '#c03844', stripe: '#5c5a60', edge: '#f4f0ec', lock: '#3a3638', pad: '#c03440', skin: '#f4eee8', eye: '#c03844', mouth: '#c84450', beard: '#36323a', roll: '#b43440', claw: '#b83440', rim: '#3a3638', seal: '#ece8e4' } },
    { name: 'Lazurite', art: 'triballazurite', finish: { body: '#1c4c90', feather: marble('#a8dcec', '#e4f4f4', '#7cc4e0'), plume: marble('#94d0e4', '#d8f0f4', '#6cb8d8'), petal: '#2458a4', plate: '#1c4c90', glyph: '#f0ece4', gem: '#f0a838', band: '#2458a4', stripe: '#eca434', edge: '#2458a4', lock: '#2458a4', pad: '#f0a838', skin: '#f4ece8', eye: '#3460a0', mouth: '#2c5ca0', beard: '#2458a4', roll: '#f0ece4', claw: '#f0a438', rim: '#e8e8ec', seal: '#2c60ac' } },
  ],
  // --- P.Craft Studio: Limited: Lion-Dance Bruno
  kb0d6310: [
    { name: 'Malanga', art: 'lionbrunorings', finish: { body: '#8c74cc', roll: '#444a68', fur: '#40466a', horn: '#28b8d8', brow: '#a888e0', ring: '#28b0cc', ball: '#e8c430', badge: '#9c80d8', mark: '#40466a', lobe: '#a888e0', ruff: '#9c80d8', tooth: '#f0b42c', lug: '#a888e0', skin: '#8c70c8', mouth: '#f0b42c', beard: '#24bcdc', claw: '#f0a428', rim: '#404664', seal: '#24b8dc' } },
    { name: 'Gladiator', art: 'lionbrunolids', finish: { body: '#3478a0', roll: '#3480a8', fur: '#34799e', horn: '#d0404c', brow: '#d4424e', ring: '#34799e', ball: '#fafaf4', badge: '#44586c', mark: '#34799e', lobe: '#d8464e', ruff: '#f0ece4', tooth: '#3c3a44', lug: '#c83c4c', skin: '#a83c48', mouth: '#f0ece4', beard: '#f0ece4', claw: '#c83c48', rim: '#3c3a44', seal: '#c83c4c' } },
    { name: 'Dairiseki', art: 'lionbrunodusk', finish: { body: '#4c4858', roll: '#484e60', link: '#50d0c4', fur: marble('#7c3ca0', '#4c2c6c', '#a45cc0'), cat: '#50d0c4', horn: '#58d4c8', brow: { c: ['#8c44b4', '#b46ccc', '#5c2c80'], mix: 'marble' }, ring: '#484058', ball: '#9088b0', badge: '#a45cc4', mark: '#e4e0ec', lobe: '#4cccc0', ruff: '#48c4b8', tooth: '#4c4858', lug: '#8c60b0', skin: '#605870', mouth: '#ece8f0', beard: '#ccc4dc', claw: '#50485c', rim: '#50485c', seal: '#48b8b0' } },
    { name: 'Euler', art: 'lionbrunolids', finish: { body: '#34343e', roll: '#3c3c48', fur: '#3a3a46', horn: '#e4e8f0', brow: '#b4b4d4', ring: '#34343e', ball: '#fafcff', badge: '#e4ecf4', mark: '#6c6c80', lobe: '#b4b4d4', ruff: '#b8b8d8', tooth: '#e4e8f0', lug: '#b0b0d0', skin: '#3c3c48', mouth: '#ece8f4', beard: '#bcbcd8', claw: '#c4c4dc', rim: '#b0b0cc', seal: '#34343e' } },
    { name: 'Kitsune', art: 'lionbrunoflames', finish: { body: '#2c3c64', roll: '#34466e', fur: '#30426c', horn: '#f8b8a4', brow: '#f8bcaa', ring: '#2c3c64', ball: '#f4f0f0', badge: '#30426c', mark: '#a8b0e0', lobe: '#fcb8a4', ruff: '#a4acdc', tooth: '#2c3c64', lug: '#f8b4a4', skin: '#e8949c', mouth: '#7880c0', beard: '#a4acdc', claw: '#f8b0a4', rim: '#30426c', seal: '#f4e8e8' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Aruna
  ke92f87cd: [
    { name: 'Bloodmoon', art: 'arunamoon', finish: { body: '#9c3450', hide: '#34323e', horn: '#a83850', brow: '#f4f0ec', knob: '#5c5c74', ball: '#ece4e4', badge: '#c44860', lobe: '#d4546c', tooth: '#f4f0ec', beast: '#4c4a58', paw: '#a83850', bib: '#a83850' } },
    { name: 'Emerald', art: 'arunajade', finish: { body: '#2c6468', hide: '#74808c', horn: '#90ccb8', brow: '#ecf0f0', knob: '#8c98a4', ball: '#e8ecf0', badge: '#90ccb8', lobe: '#8cd0b8', tooth: '#f0f4f4', beast: '#848c9c', snout: '#2c5c60', buck: '#f4f4f4', paw: '#94d0bc', bib: '#2c5c60' } },
    { name: 'Sparkle', art: 'arunaruby', finish: { body: '#ecc834', hide: '#4078b8', horn: '#c43c40', brow: '#c83c40', knob: '#c43c40', ball: '#f0f0f0', badge: '#c43c40', lobe: '#f0cc38', tooth: '#cc3c40', beast: '#447cbc', snout: '#c43c44', buck: '#f4f4f4', paw: '#f4f4f0', bib: '#f0f0f0' } },
    { name: 'Flame 2.0', art: 'arunaamber', finish: { body: '#f46c24', hide: '#2c2a30', horn: '#ece4d0', brow: '#f87c30', knob: '#74809c', ball: '#f4ece0', badge: '#d8e8f0', lobe: '#fc7c30', tooth: '#f4ecdc', beast: '#4c4854', snout: '#26242a', paw: '#4c4854', bib: '#4c4854' } },
    { name: 'Ashes', art: 'arunaash', finish: { body: '#e0e2ec', hide: '#34343e', horn: '#54545f', brow: '#eceef6', knob: '#74747f', ball: '#e4e8ec', badge: '#5c5c68', lobe: '#eceef6', tooth: '#3a3a44', beast: '#5c5c68', snout: '#2c2c34', buck: '#f0f0f4', paw: '#3c3c46', bib: '#3c3c46' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Urban Bruno
  k58c09b4a: [
    { name: 'Malanga', art: 'urbanstripes', finish: { body: '#8a72cc', roll: '#444a6a', band: '#2cb4d0', knob: '#e8b428', cap: '#9078d0', peak: '#3c4262', curl: '#22bce0', skin: '#9878d4', frame: '#343a58', eye: '#d8a028', mouth: '#e8b428', bud: '#2e3450', claw: '#f0a828', seal: '#22b4dc' } },
    { name: 'Euler', art: 'urbanflame', finish: { body: '#34344a', roll: '#44445c', band: '#9490b4', knob: '#c4c8e0', cap: '#3a3a54', peak: '#34344a', curl: '#3a3a4c', skin: '#b8b0dc', frame: '#28283a', eye: '#d0d4e4', mouth: '#dce0ec', claw: '#c0c4dc', seal: '#9890bc', rim: '#34344a' } },
    { name: 'Mictlan', art: 'urbanflower', finish: { body: '#38343e', roll: { c: '#38343e', flake: '#d8b050', density: 0.05 }, band: '#30b0c0', knob: '#f0386c', cap: '#302e38', peak: '#f8406c', curl: '#f08c3c', skin: '#eceaf4', frame: '#26242a', eye: '#f03870', mouth: '#f0507c', beard: '#f0a42c', claw: '#f03464', rim: '#7c5cb8', seal: '#38a8bc' } },
    { name: 'Awaken', art: 'urbanheart', finish: { body: '#2c3a5c', roll: '#f4d04c', link: '#9ccef0', band: '#f0cc48', knob: '#e8405c', cap: '#28345a', peak: '#26325a', curl: '#f4cc44', skin: '#94ccf0', frame: '#1c2438', eye: '#e0486c', mouth: '#e03c58', beard: '#2c3a5c', ear: '#2c3a5c', bud: '#f0cc48', claw: '#e83858', rim: '#2c3a5c', seal: '#8cc4e8' } },
    { name: 'Norman', art: 'urbancrosses', finish: { body: '#40648c', roll: '#44688e', band: '#7898b8', knob: '#e8e8d8', cap: '#285a88', peak: '#48505f', curl: '#285078', skin: '#ecf0d4', frame: '#305078', eye: '#7898ac', mouth: '#fbfbf0', beard: '#305880', ear: '#38608a', claw: '#e4e8d4', rim: '#305078', seal: '#e0e4d0' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Messenger of Death
  kb9aca3d9: [
    { name: 'Dairiseki', art: 'messengerdots', finish: { body: '#484c5c', shell: '#6c58a4', plate: '#505464', trim: '#e8ecf0', mask: '#5c6070', eye: '#f8faff', nose: '#7c5cb4', muzzle: '#5c6070', tooth: '#44bcb4', mouth: '#40404c', wool: '#d0d8e8', horn: marble('#b06ccc', '#e4b4ec', '#8c4cb0', '#c888dc'), twin: '#7c60b4', cup: '#3c3e4c', seal: '#44bcb8', lump: '#7c60b4', strap: '#484c5c', buckle: '#7c60b4', boot: '#705cac', line: '#484c5c' } },
    { name: 'Euler', art: 'messengerpale', finish: { body: '#34343e', plate: '#3c3c48', trim: '#ece8f0', bar: '#5c5c6c', mask: '#64647c', eye: '#ffffff', nose: '#b8b0bc', tooth: '#e8e8f0', mouth: '#3c3c46', wool: '#a8a8c4', horn: '#acacc8', seal: '#dcdce8', cup: '#30303a', lump: '#a8a8c4', strap: '#30303a', buckle: '#dcdce4', boot: '#a0a0bc', line: '#54546a' } },
    { name: 'Mictlan', art: 'messengersun', finish: { body: '#38323e', shell: '#f0982c', plate: '#4c5058', trim: '#38363e', bar: '#7c5cc0', mask: '#f0ecf4', edge: '#f43c74', eye: '#2c2a30', nose: '#34b4c0', tooth: '#2c2a30', mouth: '#f0a030', wool: '#f08c2c', horn: '#f83c64', cup: '#2c2a30', seal: '#f83c64', lump: '#f0a830', strap: '#36323c', buckle: '#38b4c4', boot: '#7058b0', line: '#38b4c4' } },
    { name: 'Bloodmoon V2', art: 'messengerstar', finish: { body: '#5c6468', plate: '#788488', trim: '#54585c', bar: '#c43438', mask: '#f4f0f0', edge: '#4c5054', eye: '#ffffff', nose: '#5c6064', tooth: '#44484c', mouth: '#c43438', wool: '#f0eeee', horn: '#c83838', cup: '#44484c', seal: '#c03438', lump: '#ececec', strap: '#54585e', buckle: '#c43438', boot: '#c03438', line: '#54585e' } },
  ],
  // --- P.Craft Studio: Limited Raffle: The Tribe #1
  k93f83cc2: [
    { name: 'Boulder', finish: { body: '#e8e4d0', feather: '#48586a', beast: '#b4ac98', eye: '#f4f0dc', hair: '#f0ecd8', band: '#ece8d4', tooth: '#f8f4e0', tassel: '#44525f', wrap: '#f0ecd8', disc: '#48586a', skin: '#b8b09c', skull: '#445260', orb: '#f4f0dc', gum: '#f4f0dc', collar: '#e4dfc8' } },
    { name: 'Hunter', art: 'tribe1ash', finish: { body: '#54585e', feather: '#646a72', quill: '#a45458', tail: marble('#3c8cc8', '#3c8cc8', '#d04c50'), beast: '#e89428', brow: '#e08c24', eye: '#f0e8d8', hair: '#5c6268', band: marble('#f0e8dc', '#f4ece4', '#d84c50'), tooth: marble('#f0e4d8', '#f4ece4', '#e08080'), tassel: marble('#5c4c54', '#54444c', '#9c4048'), wrap: marble('#f0e8dc', '#f0e8dc', '#d86060'), disc: marble('#f0e0d8', '#d85458'), skin: '#f8f0e0', skull: marble('#4c4048', '#4c4048', '#7c444c'), mark: '#34343c', orb: '#f0ece4', gum: '#ecc8bc', collar: '#d8842c' } },
    { name: 'Jungle', finish: { body: '#54281c', feather: marble('#d83420', '#e86428', '#c82c1c'), quill: '#f08030', beast: '#6c3424', brow: '#f49430', eye: '#b4e4d4', hair: '#c43020', band: '#a8dccc', tooth: '#f49034', tassel: '#f48828', wrap: '#a4dcd0', disc: '#dccc34', skin: '#f4ece0', skull: marble('#5c3820', '#8c5c24', '#4c2c1c'), mark: '#f49430', orb: '#e03424', gum: '#8cbca4', collar: '#b82c1c' } },
    { name: 'Bloodmoon', art: 'tribe1moon', finish: { body: '#6c6c70', feather: '#b83c3c', quill: '#3c3c42', tail: '#9c9ca4', beast: '#a4acb4', brow: '#c43c3c', eye: '#f4f4f0', hair: '#40424a', band: '#b83c3c', tooth: '#c43c3c', tassel: '#bc3a3a', wrap: '#38383e', disc: '#a8aeb8', skin: '#c44444', skull: '#a4aab4', mark: '#f8f8f4', orb: '#d43c3c', gum: '#d4d8dc', collar: '#8c3434' } },
  ],

  // --- P.Craft Studio: Limited Raffle: The Tribe #2
  kaf16d78: [
    { name: 'Boulder', finish: { body: '#d8d2b4', petal: '#ece8cc', quill: '#d4cfae', band: '#3c4450', skull: '#aa9c82', lid: '#f0ecd4', beak: '#46505c', fringe: '#ac9e84', skin: '#434c58', patch: '#e4dec2', iris: '#363c46', eye: '#e8e4c8', spiral: '#ece8cc', bead: '#434c58', tassel: '#ac9e84', claw: '#c0b498', collar: '#e4dfc0' } },
    { name: 'Hunter', finish: { body: '#d8882c', petal: { c: ['#e0982c', '#e4443c'], mix: 'spots', scale: 1.4 }, quill: '#e4483c', band: '#2c9cdc', skull: '#484a50', lid: '#ec3c50', beak: '#f4a024', fringe: '#54565e', skin: '#3e3f46', patch: { c: ['#ec4c54', '#f4e4e0'], mix: 'marble', scale: 2 }, iris: '#2c94d0', eye: '#ec3c50', spiral: '#2c9cdc', bead: '#ec3c50', tassel: '#3c3e44', claw: '#ece6d4', collar: '#2c94d0' } },
    { name: 'Jungle', finish: { body: '#6c3024', petal: { c: ['#f07424', '#dc2c1c'], mix: 'spots', scale: 1.5 }, quill: '#e85c20', band: '#e8641c', skull: '#a4e4d0', lid: '#ece4b4', beak: { c: ['#f0701c', '#dc2418'], mix: 'spots', scale: 1.2 }, fringe: '#9ce0cc', skin: '#6a3428', patch: { c: ['#f4d4cc', '#e05048'], mix: 'marble', scale: 2 }, iris: '#8cd8c0', eye: '#a4e4d0', mark: '#ec5c24', spiral: '#ec2c1c', bead: '#f4cc1c', tassel: '#9ce0cc', claw: { c: ['#a4e4d0', '#ece8c0'], mix: 'marble' }, collar: '#94dcc4' } },
    { name: 'Bloodmoon', art: 'tribemoon', finish: { body: '#38363a', petal: '#5c5a5e', quill: '#a83438', band: '#b03034', skull: '#3a383c', brow: '#c43c3c', lid: '#f0eeee', beak: '#b0b2b4', edge: '#c03434', fringe: '#5c5b62', skin: '#b4b6b8', patch: '#a42c30', iris: '#f0eeee', eye: '#cc3434', spiral: '#94969a', rim: '#c03c3c', bead: '#b4b6b8', tassel: '#3e3c41', claw: { c: ['#a83438', '#444247'], mix: 'marble', scale: 2 }, collar: { c: ['#c43c3c', '#e8e0e0'], mix: 'marble', scale: 2 } } },
  ],
  // --- P.Craft Studio: Limited Raffle: Parasite
  kbcab92c: [
    { name: 'Nightmare (Unreleased)', art: 'parasitenight', finish: { body: '#4a4a50', boil: '#505056', lips: '#46464c', fang: '#f4dc20', spine: '#ec3c44', eye: '#f03c38', tooth: '#f8c41c', horn: '#f8d81c', tip: '#f0442c', sac: '#3e3e44', stripe: '#f4e01c', gash: '#e03430', lip: '#f0a8a8' } },
    { name: 'Hyper', finish: { body: '#9450d4', boil: '#9c5cdc', lips: '#8c48cc', fang: '#e4ecf4', spine: '#94e4ec', eye: '#94e4ec', tooth: '#e8eef4', horn: '#dcd8e4', tip: '#90e4dc', sac: '#9858d4', stripe: '#a8d4ec', gash: '#7cccd4', lip: '#c4b4e4' } },
    { name: 'Toxic', finish: { body: '#24444e', boil: '#26484e', lips: '#64c83c', fang: '#a8e438', spine: '#5ce43c', eye: '#58dc3c', tooth: '#b4e838', horn: '#f0e43c', tip: '#e8e02c', sac: '#8cd42c', stripe: '#e8ec48', gash: '#3c9c34', lip: '#7cdc34' } },
    { name: 'Taro', finish: { body: '#403a48', boil: '#443e4c', lips: '#54d0b0', fang: '#f0dc28', spine: '#f8dc1c', eye: '#50d4b8', tooth: '#9cdc7c', horn: '#54d4b8', sac: '#bcaedc', stripe: '#ecd83c', gash: '#4c4454', lip: '#c0b0dc' } },
  ],
  // --- P.Craft Studio: A4_Limited Raffle: Lancelot
  k42b57bd4: [
    { name: 'Kanketsu', art: 'lancelotkan', finish: { body: '#3c4454', visor: '#d42440', slot: '#363e4e', trim: '#f4f0f0', horn: '#d82440', ridge: '#f6f2f0', crown: '#cc2440', block: '#f4f0f0', neck: '#4a5264', tuft: '#f8ecd8', mail: '#f6ecd0', coil: '#dc2c48', knob: '#d42440', plug: '#f4eee4', belt: '#454d5e', hoop: '#f0ece8' } },
    { name: 'Metropolis', art: 'lancelotmetro', finish: { body: '#2c4c74', visor: '#34c4c4', slot: '#1f4468', trim: '#f45c3c', ridge: '#fcd488', crown: '#2c6c94', block: '#fcd08c', neck: '#2c4c74', tuft: '#f44c34', mail: '#f0543c', coil: '#3cc8c8', knob: '#f05038', plug: '#24405f', belt: '#28486c', hoop: '#fcd08c' } },
    { name: 'Terror Below', art: 'lancelotterror', finish: { body: '#14705f', visor: '#1a9078', slot: '#0f5a4e', trim: '#124c58', horn: '#94ecc8', ridge: '#144c58', crown: '#178470', block: '#84d8c8', neck: '#177464', tuft: '#8ce8cc', mail: '#50cc9c', coil: '#74bce8', knob: '#148070', plug: '#74d8bc', belt: '#125c54', hoop: '#5cb0d8' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Mew
  kcc9c47fe: [
    { name: 'Mecha-01', art: 'mewmecha', finish: { body: '#5a4890', face: '#4cf45c', frame: '#38d448', trim: '#f03c28', eye: '#f03c24', nose: '#26222c', muzzle: '#fc9c2c', lip: '#6a50a0', cup: '#fc9c30', cap: '#ec4428', sleeve: '#48dc68', ball: '#f03c28', paw: '#5e4c98', foot: '#44e450', pad: '#fca02c', knot: '#48e058', sash: '#f03c24', tuft: '#2c2834', chest: '#fc9c30', gem: '#f89430', knob: '#44d860' } },
    { name: 'Dracula', art: 'mewdracula', finish: { body: '#2c4860', face: '#fafafe', frame: '#e8e8f2', trim: '#f884a8', eye: '#fc7ca0', nose: '#a878cc', muzzle: '#54b89c', cup: '#2c4860', cap: '#f884a8', sleeve: '#b490dc', ball: '#f884a8', paw: '#b894e0', foot: '#b894e0', pad: '#fc88a8', toe: '#f8ecc8', knot: '#fc88a8', sash: '#50b094', tuft: '#24384c', chest: '#2c4860', gem: '#f4dcb4', knob: '#54b498' } },
    { name: 'Frost Witch', art: 'mewfrost', finish: { body: '#6c84cc', hood: '#74a4e4', face: '#fcfcff', frame: '#eceefc', eye: '#645cac', nose: '#6860ac', muzzle: '#80b4f0', lip: '#dcdcf0', cup: '#7468b8', cap: '#eeeef8', sleeve: '#74a4e4', ball: '#eeeef8', paw: '#7468b8', foot: '#6c9ce0', pad: '#6c62b4', knot: '#6c62b4', sash: '#eeeef8', tuft: '#6860ac', chest: '#70a0e0', gem: '#6c94dc', knob: '#7070bc' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Astro Sculli
  kd1f8757e: [
    { name: 'Mictlan', art: 'astromictlan', finish: { body: '#2c2a32', rail: '#7a54c4', plate: '#f89c34', blob: '#2cc4d0', stud: '#f4d430', cap: '#7a54c4', knob: '#28b8c4', face: '#7a54c4', gem: '#f43c74', band: '#2cc0cc', ring: '#7450bc', crest: '#30c4d0', horn: '#f83c74', cuff: '#fca434', skull: '#e8eef0', eye: '#c42c64', teeth: '#f4c438', jaw: '#2a2830', collar: '#2cbcc8', tee: '#7a54c4', strap: '#7a54c4', joint: '#f43c74' } },
    { name: 'Indigo', art: 'astroindigo', finish: { body: '#26365c', rail: '#3c70ac', plate: '#3468a4', blob: '#b0dcf8', stud: '#a4d4f4', cap: '#26365c', knob: '#3c74b0', face: '#a8d8f4', gem: '#a4d4f4', band: '#3468a4', ring: '#94ccf0', crest: '#acdcf8', horn: '#386cac', cuff: '#283860', skull: '#f0f4fc', eye: '#c0c8e8', teeth: '#30446c', jaw: '#98ccf0', fang: '#a8d8f8', collar: '#386cac', tee: '#a0d0f0', strap: '#28406c', joint: '#b0dcf8' } },
    { name: 'Kitsune', art: 'astrokitsune', finish: { body: '#30508c', rail: '#a8b4f0', plate: '#f4c0bc', stud: '#f4c4c0', cap: '#a4b0ec', knob: '#f4c0bc', face: '#a8b4f0', gem: '#acb8f4', band: '#f4c4bc', ring: '#a4b0ec', crest: '#eceef8', horn: '#e42c3c', cuff: '#f4bcb8', skull: '#b0bcf4', eye: '#e02c3c', teeth: '#dfe4f8', jaw: '#30508c', collar: '#a8b4f0', tee: '#e42c3c', strap: '#f4c0bc', joint: '#a8b4f0' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Lionel
  kef995c8a: [
    { name: 'Euler', art: 'lioneleuler', finish: { body: '#383a58', fur: '#7c7cb0', lock: '#3a3b60', band: '#ccd4f0', hoop: '#b8c8ec', face: '#8c8cbc', muzzle: '#ccd8f6', rim: '#26263c', pupil: '#bce4f4', knob: '#c4d4e8', plug: '#2c2c44', beard: '#8484bc', ring: '#dce4f4', braid: '#8080b4', mini: '#4c4c70', shank: '#a0a4d0', base: '#3c3e5c', bit: '#a8acd4' } },
    { name: 'Lionel', art: 'lionellionel', finish: { body: '#2a2830', fur: '#f09c40', lock: '#302e36', tip: '#8a58c4', end: '#20bcc4', band: '#f8447c', hoop: '#7450b4', face: '#ecebf4', muzzle: '#fcbc48', rim: '#f8983c', eye: '#2a2228', pupil: '#d84880', knob: '#f83c6c', plug: '#7450b4', beard: '#7c5cb0', ring: '#f8447c', braid: '#20bcc4', mini: '#7450b4', shank: '#f43c68', base: '#f8a43c', bit: '#e4e2ec' } },
    { name: 'Awaken', art: 'lionelawaken', finish: { body: '#28304c', lock: '#28304a', cuff: '#80c8f0', tip: '#f8dc3c', end: '#f8dc3c', band: '#f03c54', hoop: '#78c0ec', face: '#78c4f0', rim: '#1f263c', pupil: '#e83450', knob: '#f03c54', plug: '#1f263c', beard: '#28304a', ear: '#78c4f0', ring: '#f03c54', braid: '#f4d838', mini: '#74b8e4', shank: '#28304a', base: '#74b8e4', bit: '#f4d838' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Astro Doge
  k678eb55b: [
    { name: 'Euler', art: 'astrodogeeuler', finish: { body: '#3c3e5c', hoop: '#aca8d4', inner: '#9c98c8', bar: '#5c5c88', patch: '#b0acd8', face: '#eceef8', flap: '#9c94c4', eye: '#45425e', chin: '#a49cc8', ruff: '#b4acd4', spot: '#e8e8f4', filter: '#dce4f4', corner: '#4a4c70' } },
    { name: 'Mictlan', art: 'astrodogemictlan', finish: { body: '#2a2830', hoop: '#fcb440', inner: '#f8a044', bar: '#7c58c4', patch: '#40c4cc', face: '#f0eff6', ear: '#f44c80', flap: '#8c58c4', eye: '#7450b4', nose: '#3cc0c8', muzzle: '#e4e4f0', ruff: '#fca45c', spot: '#f84c7c', filter: '#f43c74', vent: '#f43c74', buckle: '#38bcc4', corner: '#7450b4', plug: '#fca45c' } },
    { name: 'Awaken', art: 'astrodogeawaken', finish: { body: '#28304a', hoop: '#98d4f4', inner: '#f8e05c', bar: '#f8dc50', patch: '#a4d8f8', face: '#a8dcf8', ear: '#f0444c', flap: '#f8dc50', eye: '#28304a', chin: '#a0d4f4', ruff: '#f8e05c', spot: '#f04854', filter: '#ec3c4c', vent: '#f8dc50', buckle: '#28304a', corner: '#98d0f0', plug: '#ec4450' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Meo
  kdff0dfa8: [
    { name: 'Eden', art: 'meoeden', finish: { body: '#2f2f35', band: '#2a8a6c', mask: '#fc5838', spot: '#f0f4f0', tip: '#eceae0', snout: '#348c70', fur: '#30786a', brow: '#ecebe4', eye: '#e84430', nose: '#34343c', muzzle: '#4cd07c', tooth: '#dcdcd4', lip: '#48c868', tuft: '#40b868', fist: '#fc5838', claw: '#2c2c32', pipe: '#eceae2', bowl: '#ecebe4', pad: '#2c8468', strap: '#f85438' } },
    { name: 'Firefly', art: 'meofirefly', finish: { body: '#2c2a30', band: '#34b450', mask: '#b050d8', spot: '#f8dce8', tip: '#30b04c', snout: '#40a8e4', fur: '#88888e', brow: '#d4b0ec', eye: '#f43ca4', nose: '#34323a', muzzle: '#94949a', tooth: '#f83cac', lip: '#8c8c92', tuft: '#f04c5c', fist: '#34323a', claw: '#c8a8e4', pipe: '#34323a', bowl: '#c8a8e4', pad: '#30b04c', strap: '#54a8c8' } },
    { name: 'Emerald', art: 'meoemerald', finish: { body: '#24747c', dome: '#98ecdc', band: '#9c9caa', mask: '#1e6a7c', spot: '#7ce0d0', tip: '#94e8d8', snout: '#a09cac', brim: '#98ecdc', fur: '#908e9e', brow: '#24707c', eye: '#e4e4f0', nose: '#a4a0b0', muzzle: '#2c808c', tooth: '#80e0d0', lip: '#9894a4', tuft: '#80dccc', fist: '#267880', claw: '#a09cac', pipe: '#9c98a8', bowl: '#24747c', pad: '#8ce4d4', strap: '#a09cac' } },
  ],

  // --- P.Craft Studio: Limited Raffle: ShinoPi
  k3f063b6b: [
    { name: 'Eden', finish: { body: '#17625c', curl: '#2ecc50', plate: '#f2f0ea', jewel: '#38d45c', eye: '#f0502c', ribbon: '#f4482c', skin: '#2a2a38', brow: '#1c7068', chin: '#2fae58', frame: '#34b860', robe: '#8a86a0' } },
    { name: 'Firefly', finish: { body: '#48a8dc', curl: '#f438a4', plate: '#f0ecb8', jewel: '#2cb040', eye: '#f04cb0', fang: '#f438a4', tusk: '#f43c9c', ribbon: '#a47cd4', mane: marble('#2c2c38', '#7c60a8', '#2c2c38'), skin: '#3a3e4c', brow: '#33353f', glare: '#24252e', nose: '#22222a', teeth: '#f438a4', chin: '#48a8dc', frame: '#ec3c44', robe: '#333742', dot: '#f4a0d4' } },
    { name: 'Emerald', finish: { body: '#1f6f66', curl: '#4aa89c', plate: '#3c9488', jewel: '#7cc0b4', eye: '#8c8890', fang: '#5cbcae', tusk: '#226e64', ribbon: '#eef0ee', skin: '#6c6468', brow: '#1c5c58', glare: '#f2f2ee', nose: '#1c5c58', teeth: '#4cac9c', chin: '#2c7c70', frame: '#a4d4c8', robe: '#1f665c', dot: '#a8a4aa' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Tau
  k55097b29: [
    { name: 'Ashes', finish: { body: '#6a7696', muzzle: '#66718e', nose: '#363848', skull: marble('#363a4a', '#363a4a', '#7488ac'), hair: '#ece8d2', ring: '#eeead6', cloak: '#30313d', horn: '#8a94b0', base: '#e8e4d0', lid: '#2c2e3a', brow: '#6a7696', cuff: '#2a2c38', tassel: '#ece8d2', sash: marble('#30313d', '#6c80a4'), beard: marble('#dcd8cc', '#5c6884') } },
    { name: 'Flame', art: 'tauflame', finish: { body: '#5c6272', muzzle: { c: ['#5c6272', '#dfe8e4'], mix: 'split' }, nose: '#24252c', skull: marble('#24252c', '#f07030', '#24252c'), hair: { c: ['#26262c', '#c87c38', '#26262c', '#e0a45c'], mix: 'bands', axis: 'x', scale: 2 }, ring: '#dcebe8', cloak: '#dce8e6', horn: marble('#26262c', '#e8662c'), base: '#e6ecea', ear: '#f0683c', lid: '#cfdcdc', brow: '#5c6272', cuff: '#e4683c', tassel: '#33353f', sash: marble('#33353f', '#e8662c'), beard: '#4c515e' } },
    { name: 'Picton', art: 'taupicton', finish: { body: '#2068b8', muzzle: '#3496e4', nose: '#f06c28', skull: '#f07428', hair: '#eceae4', ring: '#f07028', cloak: '#2c80d0', horn: '#f07428', base: '#f2f2f0', ear: '#f07028', lid: '#e8641f', cuff: '#ec6828', tassel: '#f2f2f0', sash: '#f07028', beard: '#3490dc' } },
  ],
  // --- Goldenstar Keycap: Unicoatl
  ka1d2da0a: [
    { name: 'Chico', art: 'unicoatlchico', finish: { body: '#e8dfa8', seam: '#bcb07c', hat: '#f0b028', plate: '#3c9438', rim: '#f0b028', tooth: '#3c9c3c', bang: '#55575e', eye: '#e03428', swirl: '#6c706c', rope: '#3f9a3c', petal: '#9c3c34', button: '#dc3430', jaw: '#6e5444', bracelet: '#ecc030', ruff: '#c4c0c4', collar: '#3a4c44', bead: '#6c4c38', fret: '#33383a', leaf: '#3f9c3c' } },
    { name: 'Tonatiuh', art: 'unicoatltonatiuh', finish: { body: '#ecdcb0', seam: '#b8a478', hat: '#8c8680', plate: '#55565c', rim: '#f47820', tooth: '#f0cc88', bang: '#4c4a50', eye: '#f06a20', swirl: '#ece0c0', curl: '#2c8c80', rope: metal('#2ca08c'), petal: '#f47c2c', button: '#26242a', jaw: '#56505a', bracelet: '#f47c2c', ruff: '#4a4850', collar: metal('#249078'), bead: '#a0602c', fret: '#f47020', leaf: '#33606c' } },
    { name: 'Dualidad', art: 'unicoatldualidad', finish: { body: '#f2f0ec', seam: '#a4a09c', hat: '#f2f0ec', plate: '#44444c', rim: '#f4f2ee', tooth: '#f4f1e6', bang: '#544c4a', eye: '#d8d8da', swirl: '#f0eeea', curl: '#3a3a42', rope: '#3c3c44', petal: '#3e3e46', button: '#26262c', jaw: '#5c504c', bracelet: '#3a3a42', ruff: '#f0eeea', collar: '#3a3a42', bead: '#f0eeea', fret: '#33333b', leaf: '#3e3e46' } },
    { name: 'Mictlan', art: 'unicoatlmictlan', finish: { body: '#f4f2f2', seam: '#b0acb0', hat: '#3a3846', plate: '#f04c98', rim: '#7c3cb8', tooth: '#38b4d8', bang: marble('#33313c', '#33313c', '#e08c3c', '#8c5cc0'), eye: '#9ccc3c', swirl: '#3a3440', rope: '#f04c98', petal: '#38b0d4', button: '#f48c2c', jaw: '#3a3a4a', bracelet: '#f45c90', ruff: '#8c40c0', collar: '#f0508c', bead: '#38b8dc', fret: '#f47c50', leaf: '#f4607c' } },
  ],
  // --- Goldenstar Keycap: Bailin
  kcb4ffb41: [
    { name: 'Cryo', art: 'bailincryo', finish: { body: '#f6eeec', muzzle: '#f4aca8', seam: '#d49c98', hair: fade('x', '#d4dce0', '#8ca4b0', '#8ca4b0', '#d4dce0'), lock: '#86a0ae', bloom: '#f07cbc', heart: '#e0a43c', snake: '#ccd6f0', iris: '#2ca4bc', cuff: '#f8f4f4', sleeve: '#e8a4bc', robe: '#f0e4ec', lapel: '#9cb4c8' } },
    { name: 'Crystal Jade', art: 'bailinjade', finish: { body: '#f6f0ea', muzzle: '#f0a8a0', seam: '#d09890', hair: fade('x', '#5cd0d0', '#b478dc', '#a868d8', '#5cd0d0'), lock: '#b87ce0', bloom: '#f08cc4', heart: '#e8b04c', snake: { c: '#e4e0dc', clear: 0.4, flake: '#f4e49c', density: 0.2 }, bead: '#b030c8', iris: { c: ['#a050c8', '#4c94dc'], mix: 'fade', axis: 'z' }, cuff: '#f088ac', sleeve: '#5cc4cc', robe: '#8c60b8', lapel: '#6cc4dc' } },
    { name: 'Spectrum', finish: { body: '#f6f2e8', muzzle: '#f48068', seam: '#d07868', hair: fade('x', '#ec3428', '#f47c24', '#f0d428', '#4cc838', '#28a0dc'), lock: { c: ['#8454d0', '#48c44c', '#ecd42c'], mix: 'bands', axis: 'z', scale: 2 }, bloom: '#f070b4', heart: '#ecc030', snake: '#e49cd8', bead: '#3498dc', iris: { c: ['#38b858', '#4c70dc', '#a040d0'], mix: 'fade', axis: 'z' }, cuff: fade('x', '#3c7cdc', '#40b850', '#f0c42c'), sleeve: '#ec84c8', robe: '#e878bc', lapel: '#f8f0ec' } },
    { name: 'Jinluan', art: 'bailinjinluan', finish: { body: '#eeecec', muzzle: '#f0eeee', seam: '#b8acac', hair: { c: ['#ec3428', '#ec3428', '#5c3834', '#ec3428'], mix: 'bands', axis: 'x', scale: 1.6 }, lock: '#f03c2c', bloom: '#ecb428', heart: '#e02c24', snake: { c: '#d4d0e4', flake: '#ffffff', density: 0.15 }, iris: '#e83024', cuff: '#ec3428', sleeve: '#70483c', robe: '#8c5c4c', lapel: '#f0ecea' } },
  ],
  // --- Goldenstar Keycap: Unidemort
  kbc4f8583: [
    { name: 'Parseltongue', art: 'unidemortcracks', finish: { body: '#d0ccce', muzzle: '#dcd8d8', seam: '#7c7478', snake: { c: ['#28545a', '#34406a'], mix: 'marble', flake: '#40c8b0', density: 0.14 }, gaze: '#e02c3c', maw: '#b4345c', skull: metal('#d08c34'), eye: '#f0b828', iris: '#e0502c', wand: fade('x', '#5c3c30', '#5c3c30', '#b87440'), hand: '#d4d0d2', robe: '#24503c', lapel: '#2c5c48' } },
    { name: 'Ashborn', art: 'unidemortash', finish: { body: '#f48824', muzzle: '#f8cc28', seam: '#a86c18', snake: { c: ['#28242a', '#28242a', '#e8402c'], mix: 'marble', flake: '#f0583c', density: 0.12 }, gaze: '#38d49c', maw: '#f05828', skull: metal('#8c8c94'), eye: '#2c2428', iris: '#f4b428', wand: metal('#80828c'), hand: '#f8842c', robe: '#44444e', lapel: '#70727e' } },
    { name: 'Death Eater', art: 'unidemortdeath', finish: { body: '#b4aeb6', muzzle: '#dcd8dc', seam: '#7c7480', snake: { c: ['#2a2228', '#2a2228', '#c83028'], mix: 'marble', flake: '#f0785c', density: 0.14 }, gaze: '#f04438', maw: '#6c1c20', skull: metal('#90909c'), eye: '#f0482c', iris: '#ec4c2c', wand: '#e4dee0', hand: '#ece8ea', robe: '#34343c', lapel: '#44444e' } },
    { name: 'Avada', art: 'unidemortavada', finish: { body: '#2c5440', muzzle: '#2f5c44', seam: '#14281e', snake: { c: '#2c3a34', clear: 0.2 }, gaze: '#74f04c', maw: '#1c4c24', fang: '#a0f074', skull: metal('#8c8c98'), eye: '#18241c', iris: '#74e838', wand: metal('#8c8490'), hand: '#3c6c50', robe: '#34363c', lapel: '#44484c' } },
  ],
  // --- Goldenstar Keycap: Voidreaver
  k7ee448df: [
    { name: "Witchin'", finish: { body: marble('#7c7468', '#7c7468', '#4c4644'), tooth: '#f2e8e6', fur: '#ec3c80', face: '#48cc98', eye: { c: '#a06cc8', flake: '#e0b4f0', density: 0.25 }, throat: { c: '#b478dc', clear: 0.2, flake: '#80d8f0', density: 0.2 }, imp: '#e4e0d0', paw: '#34343a', seam: '#2c7c5c', cross: '#17171a' } },
    { name: 'Spiced', finish: { body: '#f4903c', tooth: '#f2f0f0', fur: '#48c464', face: '#ece4d6', eye: { c: '#6c4030', flake: '#a86c44', density: 0.25 }, throat: { c: '#80503c', flake: '#c08860', density: 0.25 }, imp: '#94ccd0', seam: '#a89c8c', cross: '#b85c1c' } },
    { name: 'Abyss', finish: { body: metal('#5c5c62'), tooth: metal('#8c8c92'), fur: metal('#54545a'), face: metal('#747478'), fang: metal('#a4a4a8'), eye: { c: '#6ca4f4', flake: '#e0f0ff', density: 0.3, glow: '#6ca4f4' }, throat: '#3c3c42', imp: { c: '#74747f', flake: '#e4e8f8', density: 0.2 }, paw: '#4a4a50', seam: '#1c1c20' } },
    { name: 'Cosmic Ember', finish: { body: metal('#74706e'), tooth: marble('#34302f', '#34302f', '#b4532c'), fur: metal('#a09c9c'), face: { c: ['#a8603c', '#5c5654', '#5c5654'], mix: 'fade', axis: 'z', metal: true }, fang: '#c0602c', eye: { c: ['#f4ac20', '#f07c1c'], mix: 'marble', glow: '#f4a020' }, throat: metal('#8c8684'), imp: { c: '#f0502c', flake: '#f8d848', density: 0.2 }, paw: metal('#7c5c4c'), seam: '#1a1717' } },
  ],
  // --- Goldenstar Keycap: Nyxie
  k185a5ea0: [
    { name: 'Mistletoe', art: 'nyxiemistletoe', finish: { body: '#d82c28', horn: { c: '#2f6c48', flake: '#6cac84', density: 0.15 }, root: '#f4f2ee', spike: '#f0e4d0', nose: '#f6f4f0', marrow: '#a0d434', nostril: '#e04840', fringe: '#7c5438', face: '#f2f2f0', bone: '#b0d828', teeth: '#d84c40', cheek: '#2c5c44' } },
    { name: 'Freedom', finish: { body: { c: '#6c2028', clear: 0.15, flake: '#c05058', density: 0.08 }, horn: '#4c1a20', nose: '#4a4648', marrow: '#c4c0c0', nostril: '#d83034', fringe: '#f0b444', face: '#dcdad8', bone: '#f8dcc8', teeth: '#e4a43c', cheek: '#94282a' } },
    { name: 'Chrysalis', finish: { body: { c: ['#5c4080', '#785898'], mix: 'marble', clear: 0.25 }, horn: { c: '#9c90b0', clear: 0.4 }, spike: '#7c4c90', nose: { c: '#c4d4d8', clear: 0.5 }, nostril: '#4c3c60', fringe: '#3ca8dc', face: '#4c4058', eye: '#3c2c4c', iris: '#f04088', shine: '#f8c828', bone: '#e85cac', knuckle: '#48a8d8', teeth: '#3c9cd0', cheek: '#a44c9c' } },
    { name: 'Tear of the Geisha', art: 'nyxiegeisha', finish: { body: '#34323c', horn: '#5c2428', root: '#34323c', nose: '#6c6c78', marrow: '#5c5c68', nostril: '#e04c28', fringe: '#44444e', face: '#e0e8f4', eye: '#3c3d46', iris: '#6c6e78', bone: '#3c3e4a', knuckle: '#a4a8b4', teeth: '#8c909c', cheek: '#aab4c4' } },
  ],

  // --- Goldenstar Keycap: Gator
  k5c749884: [
    { name: 'Freedom', finish: { body: '#a2a2a0', crease: '#4a4a4c', snout: '#3f3f42', face: '#e2b27a', tooth: WHITE, eye: '#a9a9a6', ball: '#d0151d' } },
    { name: 'Celestial', finish: { body: '#4179b3', crease: '#27416a', snout: '#74a8d8', face: '#e0a02a', tooth: WHITE, eye: '#dcb544', ball: '#d79f3e', knob: '#a5763a' } },
    { name: 'Roostery', finish: { body: '#2168a4', crease: '#2c3a78', snout: '#46a6cb', face: '#cc5a1e', tooth: WHITE, fang: '#e8d6b4', eye: '#b8301c', ball: '#b9b2e4', orb: '#b32a1e', stud: '#b9b2e4', knob: '#b32a1e' } },
    { name: 'Vivid', finish: { body: '#5c4644', crease: '#33272a', snout: '#86303a', face: '#d99a30', tooth: '#e02226', fang: '#efdca6', eye: '#d8452c', ball: '#e6231f', orb: '#5fb6ae', stud: '#5fb6ae', knob: '#e6231f' } },
  ],
  // --- Goldenstar Keycap: Hippy
  k46115870: [
    { name: 'Freedom', finish: { body: '#4e5254', jaw: '#33363a', face: '#dfc3a4', brow: '#26262a', eye: '#a81c18', fang: WHITE, tooth: '#d41c22', tusk: '#d41c22', stud: '#8c1c22', spike: '#b01a20', stone: '#a08450' } },
    { name: 'Celestial', finish: { body: '#3f7cb8', jaw: '#28344e', face: '#eaa226', brow: '#23273a', eye: '#4a2c1c', fang: WHITE, tooth: '#f0b426', tusk: '#a88448', stud: '#edb42c', spike: '#7a6444', stone: '#3a4458', bead: '#edb42c' } },
    { name: 'Roostery', finish: { body: '#1f5f8f', jaw: '#2c2f78', face: '#e8d8c4', brow: '#5a2024', eye: '#c03018', fang: '#e8782a', tooth: '#dfe8f4', tusk: '#b8a4dc', stud: '#c4d6ea', spike: '#a42a24', stone: '#6f64b4', bead: '#b83a28' } },
    { name: 'Vivid', finish: { body: '#6e4448', jaw: '#46303a', face: '#dfa02e', brow: '#1f7f84', eye: '#d02a22', fang: '#efdca6', tooth: '#efdca6', tusk: '#5cbcc0', stud: '#efdca6', spike: '#d0222a', stone: '#4a9a9e', bead: '#d8382a' } },
  ],
  // --- Goldenstar Keycap: Hornless
  ka66f5fad: [
    { name: 'Galarian', art: 'hornlessgalarian', finish: { body: '#9fd3d8', face: '#f4f1ee', muzzle: '#c4bfbd', bead: '#5a7ec0', orb: '#cdb8d2', eye: '#5a4470', pupil: '#3a2850', lock1: '#c8a6c6', paw: '#4a3a5c', pad: '#5c4a70', wing: '#8fa0dc', belly: '#8ac6cc' } },
    { name: 'Fluffy', art: 'hornlessfluffy', finish: { body: '#3c3c40', face: '#f6f4f2', muzzle: '#dba583', bead: '#cf8f3c', orb: '#2f9ae0', eye: '#2f9ae0', lock1: '#5f6fc0', lock2: '#e0708c', lock3: '#d0243c', lock4: '#9a48b0', lock5: '#5c3a98', paw: '#f1efec', pad: '#b06428', toe: '#8a4cc0', wing: '#d42a30', belly: '#46464a' } },
    { name: 'Mictlan', art: 'hornlessmictlan', finish: { body: '#38363a', face: '#f6f4f2', bead: '#f6f4f2', orb: '#f08a3c', eye: '#a45a30', pupil: '#2a1c1a', seam: '#2a282c', lock1: '#e83f9c', lock2: '#8c3cb4', lock3: '#38bcc4', lock4: '#f49a38', lock5: '#f4c820', pad: '#e85aa8', toe: '#f1efec', wing: '#40bcb4', belly: '#7a3aa4' } },
  ],
  // --- Goldenstar Keycap: Nethervore
  k6bd7c2ea: [
    { name: 'OG', art: 'nethervoreog', finish: { body: '#56636f', fur: '#c03a20', nose: '#e2462a', rim: '#dca898', eye: '#b01a14', gum: '#ec4a22', tooth: '#c0a6cc', maw: flaked('#182040', '#58d8a0', 0.2), bubble: flaked('#5a1a1c', '#e87850', 0.2) } },
    { name: 'Abyss', art: 'nethervoreabyss', finish: { body: metal('#5c5856'), fur: metal('#6a6866'), rim: '#c6c2bc', eye: flaked('#5258c0', '#c0c8ff', 0.25), gum: '#2e2d30', tooth: metal('#b4b0a8'), maw: flaked('#1b1b22', '#58d8a0', 0.2), bubble: '#2f2f36' } },
    { name: 'Cosmic Ember', art: 'nethervoreember', finish: { body: '#66503f', lip: '#a87456', fur: metal('#98969a'), rim: '#41342c', eye: '#ffa42c', gum: '#332e2f', tooth: marble('#7a808c', '#7a808c', '#e08436'), maw: flaked('#f2901c', '#ffe070', 0.2), bubble: flaked(['#f47a1c', '#ffb82c'], '#ffe070', 0.2) } },
  ],
  // --- Goldenstar Keycap: Nethervore: Vessel
  kaa4c2946: [
    { name: 'OG', art: 'vesselblood', finish: { body: '#c0bdbc', stitch: '#2c2c30', button: '#3c3c42', hair: metal('#7a2622'), lock: metal('#4c2022'), skull: '#efe2b8', goo: metal('#a42a28'), orb: { c: '#7e1218', clear: 0.35, flake: '#ff9a80', density: 0.2 } } },
    { name: 'Abyss', finish: { body: '#3b3e45', patch: '#cbcac8', stitch: '#d4d4d2', button: '#2e2e33', hair: metal('#6a54e0'), lock: metal('#4a464e'), skull: '#efe6d2', horn: '#bdbcba', goo: '#4a4d57', orb: { c: '#23242c', clear: 0.2, flake: '#8ad8c0', density: 0.12 } } },
    { name: 'Cosmic Ember', finish: { body: '#4a3f39', patch: '#aaa399', stitch: '#1c1a1b', button: fade('z', '#f4461c', '#ffc02a'), hair: '#b0a79c', lock: '#7a5c48', skull: '#f7bf22', horn: '#b4aea6', goo: '#46474f', orb: { c: ['#ee4a1a', '#f58a1e'], mix: 'marble', clear: 0.3, flake: '#ffe070', density: 0.15 } } },
  ],
  // --- Goldenstar Keycap: Cobracorn
  k908a2313: [
    { name: 'King Cobra', finish: { body: '#2a7ba4', muzzle: '#229fb4', hood: { c: ['#274a94', '#2c74a8', '#9a6440'], mix: 'marble', flake: '#7ae0e0', density: 0.12 }, fringe: '#34373f', tongue: '#f4736e', eye: '#8cc8ec', lash: '#9a34aa', paw: '#2cc4cc', cuff: metal('#b4bcc0'), robe: '#5a4c5c', rose: '#c62c48', leaf: '#8f9496', gem: '#5a86b0', snake: '#f04a2c' } },
    { name: 'Kobra Kai', finish: { body: metal('#989a9c'), hood: metal('#c99244'), fringe: '#7c4e2a', tongue: '#d8391e', eye: '#f5881e', lash: '#2e2e33', paw: '#5c5e62', cuff: '#de4a2c', robe: '#44444a', rose: '#e04424', leaf: '#94928e', gem: '#9ab4c4', snake: '#f0602c' } },
    { name: 'Tutan', finish: { body: metal('#b98a56'), hood: metal('#e0b843', '#6a4a18', 0.12), fringe: '#2f48d4', tongue: '#d42024', eye: '#4a9cf0', lash: '#2a3cb4', paw: metal('#ab8350'), cuff: '#efe9df', robe: '#2f43b4', rose: '#f03088', leaf: '#cfcac2', gem: '#34b4e6', snake: '#dc2c22' } },
  ],
  // --- Goldenstar Keycap: Automaton Unikorn
  k69f8d326: [
    { name: 'Porcelain', art: 'unikornporcelain', finish: { body: '#f0f1f4', mask: '#2f6cc8', hair: '#2458b4', curl: '#2f6cc8', horn: '#f0f1f4', eye: '#2f74cc', pupil: '#1c3c8c', gear: '#e4e6ea', clip: '#3c82d8' } },
    { name: 'Gravel', art: 'unikorngravel', finish: { body: '#b4b4b6', hair: '#a4a4a6', horn: '#c0c0c0', ear: '#8a8a8c', inner: '#d4d4d4', eye: '#66666a', pupil: '#2a2a2d', gear: '#77787c', clip: '#2e2e32', stud: '#ecebe8', mane: '#6c6c70', belly: '#55565a' } },
    { name: 'Cyberpsychosis', art: 'unikorncyber', finish: { body: '#f4e6d8', mask: '#e8cdb6', hair: '#f0a0bc', curl: '#a898dc', horn: '#e4283c', ear: '#ee98c0', inner: '#5cc0bc', eye: fade('z', '#8ccc8c', '#9a78cc'), pupil: '#211d24', gear: '#9c2070', clip: '#26262a', stud: '#48c0bc', mane: '#8cb8e8', plait: '#9cd4a0', belly: '#58a860' } },
  ],
  // --- Goldenstar Keycap: Automaton Nawa
  k9db1cccb: [
    { name: 'Porcelain', art: 'nawaporcelain', finish: { body: '#eef0f4', plate: '#2a58b8', horn: '#8cb4e4', eye: '#f2f3f6', pupil: '#2f6cc8', lash: '#dce6f4', stud: '#f0f1f4', pin: '#dcdfe6', tag: '#f0f1f4', disc: '#3c7cd0', wheel: '#eef0f4', hub: '#3c7cd0', gear: '#c8d4e8', hose: '#eceef0' } },
    { name: 'Gravel', art: 'nawagravel', finish: { body: '#77787c', plate: '#3a3b3f', horn: '#4a4b4f', eye: '#c4c4c4', pupil: '#77787a', stud: '#a4a4a6', tag: '#8c8c8e', disc: '#a0a0a2', wheel: '#6a6a6e', hub: '#8e8e90', gear: '#2e2f33', hose: '#9a9a9a' } },
    { name: 'Cyberpsychosis', art: 'nawacyber', finish: { body: '#7cc878', plate: '#f2e4d8', horn: '#e4283c', eye: '#2a2430', pupil: '#ee90b8', lash: '#2a2430', stud: '#26262a', pin: '#48c0bc', tag: '#f2efe8', disc: '#27242c', wheel: '#6a3cb0', hub: '#8a58cc', gear: '#8c2468', hose: '#f08040' } },
  ],

  // --- Goldenstar Keycap: Monkey King
  k7982998d: [
    { name: 'Silver', finish: { body: { c: '#403a36', metal: true }, muzzle: { c: '#b4ac94', metal: true }, eye: '#8c1420', mouth: '#14100e' } },
    { name: 'Copper', finish: { body: { c: '#54463e', metal: true }, tile: { c: '#b4b4a4', metal: true }, crest: { c: '#a8a496', metal: true }, eye: '#c89430', mouth: '#16120f' } },
    { name: 'Gold Plated', finish: { body: { c: '#e4b23c', metal: true }, eye: '#a81c70', mouth: '#8c5408' } },
  ],
  // --- Goldenstar Keycap: Skull Marine
  k57f9bcd4: [
    { name: 'Bronze', finish: { body: { c: '#a8843c', metal: true }, plate: { c: '#b89448', metal: true }, shade: '#24221a' } },
    { name: 'Gold Plated', finish: { body: { c: '#e4b868', metal: true }, shade: '#8a5a24' } },
    { name: 'Silver', finish: { body: { c: '#d4d4d2', metal: true }, shade: '#1a1a1c' } },
  ],
  // --- Latrialum: Flakes: Prismatic
  kad9dee01: [
    { name: 'Prismatic Luna', art: 'prismaticluna', finish: { body: { c: ['#b4b4ba', '#c8c8cc', '#a0a0a8'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#a8a8ae', '#bcbcc2', '#96969e'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Prismatic Subterfuge (GMK Colorchrome Collab)', art: 'prismaticsubterfuge', finish: { body: { c: ['#566060', '#687270', '#444c4c'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#101414', '#1c2424'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Prismatic Petal (2022 V-Day Sale)', art: 'prismaticpetal', finish: { body: { c: ['#eab0ba', '#f0c0c8', '#e4a2ae'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#eab4ba', '#f2c8cc', '#e29ea8'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Prismatic Glacial (2022 Xmas Sale)', art: 'prismaticglacial', finish: { body: { c: ['#7c9cb0', '#90acbc', '#6488a0'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#0c2838', '#124058', '#081c28'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Midnight Gloom', art: 'prismaticgloom', finish: { body: { c: ['#a8a8b8', '#c0c0cc', '#5c6484', '#b4b4c0'], mix: 'marble', scale: 1.3, clear: 0.22 }, top: { c: ['#242a40', '#3c4664', '#1c1a26'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Latrialum: Flakes: Seraphic
  k18d095f9: [
    { name: 'Seraphic Iridium (GMK Cojiro Sale)', art: 'seraphiciridium', finish: { body: { c: ['#6c54b4', '#8c7cc4', '#5038a0'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#6c2cb4', '#9438bc', '#4c2494'], mix: 'marble', scale: 2.2, matte: true } } },
    { name: 'Seraphic Void (GMK Cojiro Sale)', art: 'seraphicvoid', finish: { body: { c: ['#5464a0', '#7480b0', '#2c3c88'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#10288c', '#1c40b4', '#0c1c6c'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Seraphic Dolomite (GMK Cojiro Sale)', art: 'seraphicdolomite', finish: { body: { c: ['#d064b8', '#dc80c8', '#c44cac'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#d834b8', '#e450c4', '#c4209c'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Seraphic Amaranth (GMK Cojiro Sale) (Arrow set of 3x Iridium and 1x Dolomite)', art: 'seraphiciridium', finish: { body: { c: ['#6c54b4', '#8c7cc4', '#5038a0'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#6c2cb4', '#9438bc', '#4c2494'], mix: 'marble', scale: 2.2, matte: true } } },
    { name: 'Seraphic Caldera (GMK Cojiro Sale) (Arrow set of 3x Void and 1x Dolomite)', art: 'seraphicvoid', finish: { body: { c: ['#5464a0', '#7480b0', '#2c3c88'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#10288c', '#1c40b4', '#0c1c6c'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Retired: AquariCaps
  k716def08: [
    { name: 'Betta Fishie 1', art: 'aquaribettaone', finish: { body: { c: '#e4e4dc', clear: 0.3 }, water: { c: ['#9cb4b4', '#b0c4c0', '#8ca8a8'], mix: 'marble', scale: 2, clear: 0.25 } } },
    { name: 'Betta Fishie 2', art: 'aquaribettatwo', finish: { body: { c: '#e4e0d4', clear: 0.3 }, water: { c: ['#98aeac', '#acc0ba', '#88a09c'], mix: 'marble', scale: 2, clear: 0.25 } } },
    { name: 'Betta Fishie 3', art: 'aquaribettathree', finish: { body: { c: '#e8e4d8', clear: 0.3 }, water: { c: ['#a0b2ae', '#b4c4be', '#90a4a2'], mix: 'marble', scale: 2, clear: 0.25 } } },
    { name: 'Betta Fishie 4', art: 'aquaribettafour', finish: { body: { c: '#dcdcd4', clear: 0.3 }, water: { c: ['#90a8a4', '#a4b8b2', '#809894'], mix: 'marble', scale: 2, clear: 0.25 } } },
    { name: 'Betta Fishie 5', art: 'aquaribettafive', finish: { body: { c: '#ece4cc', clear: 0.3 }, water: { c: ['#9cb8b0', '#b4ccc0', '#88a8a0'], mix: 'marble', scale: 2, clear: 0.25 } } },
  ],
  // --- Latrialum: Flakes: Exalted
  kcac2d980: [
    { name: 'Exalted Luna', art: 'exaltedluna', finish: { body: { c: ['#a4a8b4', '#bcc0ca', '#8c909e'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#7c808c', '#a0a4b0', '#5c606c'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Exalted Vitriol (GMK Copper Collab)', art: 'exaltedvitriol', finish: { body: { c: ['#2c6484', '#40809c', '#1e4c68'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#346c84', '#4c88a0', '#205068'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Exalted Oxidation (GMK Copper Collab)', art: 'exaltedoxidation', finish: { body: { c: ['#44bcac', '#60d0c0', '#34a89a'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#4cbcac', '#74d0c2', '#38a898'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Exalted Subterfuge', art: 'exaltedsubterfuge', finish: { body: { c: ['#7c808a', '#90949e', '#60646e'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#141820', '#242c3a', '#10121a'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Flakes: Alchemic (Gold/Silver)
  k789bf572: [
    { name: 'Alchemic Spectral (Only arrows) (GMK Modern Dolch Collab)', art: 'alchemicspectral', finish: { body: { c: ['#3c444c', '#545c64', '#2c3238'], mix: 'marble', scale: 1.6 }, top: { c: ['#363e46', '#4c565e', '#282e34'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Alchemic Subterfuge (GMK Redacted Collab)', art: 'alchemicsubterfuge', finish: { body: { c: ['#2c3038', '#40464e', '#1e2026'], mix: 'marble', scale: 1.8, clear: 0.22 }, top: { c: ['#161a22', '#242c3a', '#101218'], mix: 'marble', scale: 2, matte: true } } },
    { name: 'Alchemic Glacier (GMK Minimal Collab)', art: 'alchemicglacier', finish: { body: { c: ['#dcdcda', '#e8e8e6', '#ccccca'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#dededc', '#eaeae8', '#d0d0ce'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Alchemic Barroth (GMK Sloth Collab)', art: 'alchemicbarroth', finish: { body: { c: ['#7c7064', '#94887a', '#605448'], mix: 'marble', scale: 2, clear: 0.22 }, top: { c: ['#70604e', '#847466', '#5a4c42'], mix: 'marble', scale: 2, matte: true } } },
  ],
  // --- Latrialum: Flakes: Kaleidoscopic (Wild Flakes)
  k28cd5c0a: [
    { name: 'Kaleidoscopic Wisp (2022 April Fools Sale)', art: 'kaleidoscopicwisp', finish: { body: { c: ['#80ccd0', '#98dadc', '#64bcc4'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#6cc8cc', '#8cd8da', '#54b8c0'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Kaleidoscopic Lush (ePBT Superstar Collab)', art: 'kaleidoscopiclush', finish: { body: { c: ['#e8b0a8', '#f0c0b8', '#e0a098'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#ecb4aa', '#f0c0b6', '#e4a69c'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Kaleidoscopic Lilac (ePBT Superstar Collab)', art: 'kaleidoscopiclilac', finish: { body: { c: ['#7c34bc', '#985cd0', '#6420a4'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#6c1cb0', '#8030c4', '#581498'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Kaleidoscopic Arctic (2022 Xmas Sale)', art: 'kaleidoscopicarctic', finish: { body: { c: ['#e0e0e0', '#ececea', '#d4d4d4'], mix: 'marble', scale: 1.4, clear: 0.22 }, top: { c: ['#e4e4e2', '#eeeeec'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Meetup
  k6a21d69a: [
    { name: 'Puget (3/3)', art: 'meetuppuget', finish: { body: { c: ['#6c7c94', '#8494a8', '#56667e'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#6c94bc', '#80a4c8', '#5c84b0'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Karl (SFxMK 2023 Summer Meetup) (3/3)', art: 'meetupkarl', finish: { body: { c: ['#44a4b8', '#60b4c4', '#3090a8'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#2ca4bc', '#40b4c8'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Pezza (3/3)', art: 'meetuppezza', finish: { body: { c: ['#cc6478', '#d87c8c', '#b84c62'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#cc1c44', '#d82c50'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Hive (3/3)', art: 'meetuphive', finish: { body: { c: ['#444e60', '#586274', '#343c4c'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#1c3054', '#284068'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Cursed
  k7aa9060e: [
    { name: 'Cursed Poseidon (GMK Pacific Collab)', art: 'cursedposeidon', finish: { body: { c: ['#363a42', '#484c54', '#262a30'], mix: 'marble', scale: 1.4 }, glass: { c: '#0e1118', matte: true } } },
    { name: 'Cursed Marauder (GMK Pacific Collab)', art: 'cursedmarauder', finish: { body: { c: ['#a0c0ca', '#bcd4da', '#84a8b6'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#a4ccd6', '#c0dee4', '#90bccc'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Cursed Valley (GMK Aegyptus Collab)', art: 'cursedvalley', finish: { body: { c: ['#5c6c6c', '#788684', '#445452'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#7c9430', '#8ca438', '#6c8428'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Mikrokosmos (GMK Purple Night Collab)', art: 'cursedmikrokosmos', finish: { body: { c: ['#6c40b4', '#8c5cd0', '#4c2890'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#a87ce4', '#b890ec', '#9c6cd8'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Latrialum: Textured: Stained Glass
  kd6655673: [
    { name: 'Crystalized Miku (Project Diva Sale)', art: 'stainedmiku', finish: { body: { c: ['#ccd2d8', '#dce0e6', '#bcc4cc'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#b8c0c4', '#ccd2d4', '#a8b2b6'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Crystalized Blossom (Dark) (Spirit Blossom Sale)', art: 'stainedblossomdark', finish: { body: { c: ['#dcd8e0', '#e8e4ea', '#ccc8d2'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#d8d4d8', '#e6e2e6', '#c8c4ca'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Crystalized Blossom (Light) (Spirit Blossom Sale)', art: 'stainedblossomlight', finish: { body: { c: ['#dcdade', '#e8e6ea', '#d0ced4'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#d4d0d2', '#e2dedf', '#c8c4c8'], mix: 'marble', scale: 1.6, matte: true } } },
    { name: 'Crystallized Iota (GMK Darling R2 Sale)', art: 'stainediota', finish: { body: { c: ['#d8d2d4', '#e4dede', '#c8c2c6'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#ccc8c8', '#dad6d6', '#b8b4b6'], mix: 'marble', scale: 1.6, matte: true } } },
  ],
  // --- Latrialum: Flakes: Chimeric
  kdf2b5b40: [
    { name: 'Chimeric Luna', art: 'chimericluna', finish: { body: { c: ['#908c94', '#a8a4ac', '#78747e'], mix: 'marble', scale: 1.6, clear: 0.22 }, top: { c: ['#848088', '#9c98a0', '#6c6872'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Chimeric Vitriol (GMK Copper Collab)', art: 'chimericvitriol', finish: { body: { c: ['#3c7c88', '#58a0ac', '#285c68'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#1c6474', '#2c8ca0', '#164854'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Chimeric Oxidation (GMK Copper Collab)', art: 'chimericoxidation', finish: { body: { c: ['#38b48c', '#58cca4', '#28a07c'], mix: 'marble', scale: 1.5, clear: 0.22 }, top: { c: ['#5cbc98', '#80d0b0', '#40a884'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Melodic (Glitter)
  k464bfce8: [
    { name: 'Melodic Sprinkles (2021 Vday Sale)', art: 'melodicsprinkles', finish: { body: { c: ['#dedad8', '#eae6e4', '#d2cecc'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#dcd8d6', '#e8e4e2'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Melodic Confetti (2021 Vday Sale)', art: 'melodicconfetti', finish: { body: { c: ['#dedad2', '#eae6de', '#d0ccc4'], mix: 'marble', scale: 1.4, clear: 0.22 }, glass: { c: ['#dcd6ce', '#e8e2da'], mix: 'marble', scale: 1.8, matte: true } } },
    { name: 'Melodic Reverie (GMK Tuzi Collab)', art: 'melodicreverie', finish: { body: { c: ['#7c64bc', '#9c88d0', '#6048a4'], mix: 'marble', scale: 1.5, clear: 0.22 }, glass: { c: ['#9078cc', '#a890dc', '#7860b8'], mix: 'marble', scale: 1.8, matte: true } } },
  ],
  // --- Latrialum: Encapsulated: Command Seal
  k7c9cc38e: [
    { name: 'Command Seal (2023 GMK CYL Alter Redux Sale)', art: 'commandseal', finish: { body: { c: ['#9c98a4', '#aca8b4'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: ['#3c1454', '#4c1c68', '#2c0c44'], mix: 'marble', scale: 1.6, matte: true }, seal: { c: '#cc1434', matte: true } } },
    { name: 'Fiery Command Seal (GMK Underworld Sale)', art: 'commandsealfiery', finish: { body: { c: ['#5c5a5e', '#6c6a6e', '#4c4a4e'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: ['#200c0e', '#300c10'], mix: 'marble', scale: 1.8, matte: true }, seal: { c: '#e01844', matte: true } } },
    { name: 'Golden Command Seal (GMK Underworld Sale)', art: 'commandsealgolden', finish: { body: { c: ['#545c5c', '#646c6c', '#444c4c'], mix: 'marble', scale: 1.2, clear: 0.22 }, glass: { c: ['#0a0c0a', '#121610'], mix: 'marble', scale: 1.8, matte: true }, seal: { c: '#b09460', flake: '#f0dca8', density: 0.25, matte: true } } },
  ],
  // --- Latrialum: Textured: Gawr
  k78c4fa: [
    { name: 'Gawr: Majorelle (GMK Cocogoat)', art: 'gawrmajorelle', finish: { body: { c: ['#84b4dc', '#a4c8e8', '#649ccc'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#5c98cc', '#7cb0dc', '#4c88be'], mix: 'marble', scale: 2, matte: true }, upper: { c: '#f0f2f6', matte: true } } },
    { name: 'Gawr: Xuè Yǔ (Year of the Dragon 2024 Sale)', art: 'gawrxueyu', finish: { body: { c: ['#b45054', '#c8706e', '#983c40'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#8c0c10', '#a81814', '#6c060a'], mix: 'marble', scale: 2, matte: true }, upper: { c: '#ece0e0', matte: true } } },
    { name: 'Gawr A (Gura Bday 2024 Sale)', art: 'gawra', finish: { body: { c: ['#8cc8ca', '#a4d6d6', '#78b8bc'], mix: 'marble', scale: 1.6, clear: 0.22 }, glass: { c: ['#6cb8bc', '#80c8ca', '#5caab0'], mix: 'marble', scale: 2, matte: true }, upper: '#6cb8bc', eye: { c: '#121416', matte: true } } },
  ],
  // --- Latrialum: Retired: Nightwalkers
  k5820f134: [
    { name: 'Beastlord', art: 'nightbeastlord', finish: { body: { c: ['#26262e', '#3c3c48', '#17171c'], mix: 'marble', scale: 1.8 }, mask: '#a4a4a4', eye: '#b4b4b4', slit: '#0c0c10' } },
    { name: 'Red Heaven (2019 Halloween Sale)', finish: { body: { c: ['#c8302c', '#dc5c54', '#a81c1c'], mix: 'marble', scale: 1.8, clear: 0.35 }, slit: '#1c0808' } },
    { name: 'Faith', finish: { body: { c: ['#1c98b4', '#30b0c8', '#1080a0'], mix: 'marble', scale: 1.8, clear: 0.35 }, mask: { c: ['#4cb4c4', '#34a4bc'], mix: 'marble', scale: 2, clear: 0.35 }, eye: { c: '#1c88a4', clear: 0.35 }, slit: '#0a5470' } },
  ],

  // --- Level caps: Retro Squatch
  k65ccb940: [
    { name: 'Checkmate', art: 'retrosquatchsquares', finish: { body: { c: ['#6c3430', '#b8242c'], mix: 'fade', axis: 'z' }, rim: '#d02830', hole: '#1f1c1e', figure: '#e03034', limb: '#a88458' } },
    { name: 'Salaryman', art: 'retrosquatchdots', finish: { body: '#38373e', hole: '#54535a', figure: '#2a282c', hand: '#ece8ea' } },
    { name: 'Wonderland Wanderer', art: 'retrosquatchsplash', finish: { body: '#2c2c94', rim: '#3440b0', hole: marble('#b03440', '#dcc4c8', '#8c2030'), figure: '#5cb8ec', hand: '#2a3ca0' } },
    { name: 'Twilight', finish: { body: { c: ['#2c60e8', '#3c38c8'], mix: 'fade', axis: 'z', clear: 0.35, flake: '#a8c8f8', density: 0.06 }, rim: '#2c2a98', hole: flaked('#3428c0', '#8c98f8', 0.08), figure: '#74a8f4', hair: '#22283c', face: '#33405c', hand: '#c8dcf8' } },
    { name: 'Orbital Ape', art: 'retrosquatchorbit', finish: { body: '#211f28', rim: '#1b1a24', hole: '#d8ccc0', figure: '#f07038', hair: '#262428', hand: '#dcd8d4', paw: '#dcd8d4' } },
  ],
  // --- Level caps: RNGer
  kef8d6aa7: [
    { name: 'Plasmagoric', finish: { body: marble('#b84898', '#5c50b4', '#e04464', '#a0489c'), reel: metal('#b4a4ac', '#ffffff', 0.3), nose: '#a83c8c' } },
    { name: 'Ringed Rapture', art: 'rngerrings', finish: { body: metal('#a08458'), head: '#1c84e0', nose: '#4c4c58', ear: '#a08458' } },
    { name: 'Parlot’s Panacea', finish: { body: { c: ['#b84848', '#c87c78', '#3c78b0', '#b03c40', '#d8b4b0'], mix: 'marble', flake: '#f0d060', density: 0.05 } } },
    { name: 'Blue Flame', finish: { body: { c: ['#2c6cd0', '#3838b8', '#4c8ce0'], mix: 'marble', clear: 0.35 }, head: { c: '#4038b4', clear: 0.3 } } },
    { name: 'P1K4', art: 'rngercheeks', finish: { body: flaked('#d0b81c', '#fff4a0', 0.35), nose: '#24201c', ear: '#24201c', fang: '#d0b81c' } },
  ],
  // --- Level caps: Seraph
  k56b1b2bb: [
    { name: 'Coagula', finish: { body: { c: ['#8c6464', '#6c5454', '#a08084'], mix: 'marble', metal: true }, skull: '#54484a' } },
    { name: 'Cobalt Creeper', finish: { body: { c: ['#a08c80', '#7c6c68', '#b0705c'], mix: 'marble', metal: true }, skull: { c: ['#a07c64', '#2c88c8', '#3494d4'], mix: 'fade', axis: 'z', metal: true } } },
    { name: 'WCE', finish: { body: '#34343a', skull: '#ec5c24', socket: '#9c2c10' } },
    { name: 'Trepanation', art: 'seraphwound', finish: { body: metal('#9c9ca4'), skull: { c: '#6c6c74', metal: true, flake: '#e8dca0', density: 0.12 } } },
    { name: 'Proto', finish: { body: metal('#2c3448'), skull: metal('#3c4c6c') } },
  ],
  // --- Level caps: Alheckz x Level > Punk
  ke61de1e5: [
    { name: 'Skelebore', finish: { body: '#6050b0', mask: '#7ccca0', eye: '#8c2050', fang: '#f4ac20', tongue: '#7cd030', maw: '#2c4c3c', hair: '#5848a4', slit: '#c01c6c' } },
    { name: 'Rocket', finish: { body: '#dc2440', mask: { c: ['#d8b8bc', '#c4e0e4'], mix: 'fade', axis: 'z' }, eye: '#d8dc20', nub: '#2a2a30', fang: '#f0e8dc', tongue: '#8c5c9c', maw: '#5c2040', hair: '#c01c38', slit: '#dca49c', plug: '#222226' } },
    { name: 'Carbon', finish: { body: '#46484a', mask: '#f05c30', eye: '#f4b090', fang: '#ece0cc', tongue: '#b03840', maw: '#3c2020', hair: '#3a3a3e', slit: '#d8502c' } },
    { name: 'Kin', finish: { body: '#444448', mask: '#b87034', eye: '#241816', nub: '#ece0c8', fang: '#e4dcc8', tongue: '#b06888', maw: '#3c2024', hair: '#38383c', slit: '#8c8c84', plug: '#dcd4c0' } },
    { name: 'Pipeburst', finish: { body: '#5c5c60', mask: metal('#ac5434'), eye: '#4c2418', fang: metal('#ac5434'), tongue: '#1c74c0', maw: '#1c5890', hair: '#545458', slit: '#1c7090', plug: '#2c84cc' } },
  ],
  // --- Level caps: Wendigo
  ka1046260: [
    { name: 'Blvck Metal', finish: { body: '#605e56', jaw: '#76746a', slot: '#16161a', rim: '#4c4a46', mouth: '#1a1a1c', tooth: '#a4a298', throat: '#504e48', gum: '#76746a', hair: '#7c7a70' } },
    { name: 'Bubba Gum', finish: { body: '#ec4878', jaw: '#d0c0b8', rim: '#5c9cdc', slot: '#ecdc20', tooth: '#e0d0c4', mouth: { c: ['#6cacec', '#f04cb0', '#f04cb0'], mix: 'fade', axis: 'z' }, throat: '#6c4c60', gum: '#b8a0a4', hair: '#b49ca0', drip: '#4ca0e0' } },
    { name: 'Poltergeist', finish: { body: clear('#b0cc20', 0.45), jaw: '#28241f', rim: '#28241f', slot: '#d0203c', tooth: metal('#a4a8b0'), mouth: { c: ['#e8641c', '#cc1c40', '#cc1c40'], mix: 'marble' }, throat: clear('#74942c', 0.4), gum: clear('#94b01c', 0.4) } },
    { name: 'Blue Alert', finish: { body: '#2c64c0', jaw: '#e8e8d8', rim: '#2c68cc', slot: '#5c94e8', mouth: '#2c64c4', throat: '#c8c8b0', gum: '#dcdcc8' } },
  ],
  // --- Level caps: Mastonon x Level: Fastquach
  k88bdb1e4: [
    { name: 'OG Beige', finish: { body: '#c4bca8', pit: '#4c444c', suit: '#54464a', face: '#4c3e40', hand: '#a8a4b4' } },
    { name: 'OG Gray', finish: { body: '#6c6e68', rim: '#74786f', pit: '#544c58', suit: '#584a4a', face: '#544444', hand: '#b4acc0' } },
    { name: 'Wasted', art: 'fastquachwaste', finish: { body: { c: ['#a88c38', '#d0b84c', '#c4a840'], mix: 'marble' }, rim: '#8c6838', pit: '#48c850', suit: '#2c2e34', hand: '#dce424', eye: '#16161a', tongue: '#3c3c40' } },
    { name: 'Prison Break', art: 'fastquachbricks', finish: { body: '#c4beb4', rim: '#5c5c64', pit: '#30302e', suit: '#dcdcd4', hand: '#848c6c', eye: '#8c8884', tongue: '#8c9ca0' } },
  ],
  // --- Level caps: Warlock
  k3dbd0fb5: [
    { name: 'Checkmate', art: 'warlocksquares', finish: { body: '#c0ac98', face: '#d0b8a4', eye: '#c0a894', wound: '#c0a894', skull: '#ccb49c' } },
    { name: 'Eden', art: 'warlockstar', finish: { body: { c: ['#2c5c30', '#64745c', '#44543c'], mix: 'marble' }, robe: '#3c5c38', face: '#1c9444', eye: '#d02430', arm: '#8ca45c', skull: '#1ca854' } },
    { name: 'Decamp', art: 'warlockrot', finish: { body: { c: ['#7c7c70', '#a8a494'], mix: 'marble' }, robe: '#d4ccb8', face: '#5c3c68', eye: '#d83038', arm: '#e0d8c8', hand: '#c42c3c', skull: '#ece4cc' } },
  ],
  // --- Level caps: Jesterbelle
  k554c50e: [
    { name: 'Decamp', art: 'jesterbellerot', finish: { body: '#d0c8b8', hood: '#245054', face: '#6c4c70', eye: '#d02c34', horn: '#d83038' } },
    { name: 'Eden', art: 'jesterbellestar', finish: { body: '#4c6440', hood: '#1c8434', face: '#1c9474', eye: '#cc2430', horn: '#28a83c', brow: '#30b06c' } },
    { name: 'Checkmate', art: 'jesterbellesquares', finish: { body: '#c4b4a0', face: '#ccbaa4', eye: '#bca894' } },
  ],
};
