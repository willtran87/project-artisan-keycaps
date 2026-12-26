// Colorways matched by eye to archive photos, for the sculpts in models6.js and
// models7.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';

/** Pink and white camouflage, which Keycat has cast more than one sculpt in. */
const CAMO = { c: ['#f4f0f0', '#f08cb0', '#f8c8d4', '#e0608c'], mix: 'marble', scale: 1.5 };
const RAINBOW = { c: ['#ec5c60', '#f4a04c', '#f4d858', '#6cc880', '#5c9cec', '#a47ce0'], mix: 'fade', axis: 'x' };

export const MATCHED4 = {
  // --- Key Capital: Capthulhu
  k3e19af1e: [
    { name: 'Nuclear Melon', finish: { body: { c: '#2c9c30', clear: 0.5 }, brow: '#a8606c', eye: '#d4e444', brain: '#a8d484', mouth: '#1c5c24' } },
    { name: 'Red On Black', finish: { body: '#232126', brow: '#2c282e', eye: '#e0282c', brain: '#c0242c', mouth: '#141216' } },
    { name: 'GMK Nightrunner Blue', finish: { body: '#3c4c80', brow: '#4a5a90', eye: '#ecd040', brain: '#dcc044', mouth: '#262f54' } },
    { name: 'Toxic Waste', finish: { body: { c: '#7c4a2c', clear: 0.5 }, brow: '#e8a81c', eye: '#5cc840', brain: '#d89c28', mouth: '#4a2a1c' } },
    { name: 'Cherry Spellbook', art: 'splat', finish: { body: '#b4b4a0', brow: '#b8b8a6', eye: '#8c50a4', brain: '#84489c' } },
  ],
  // --- Navacaps: Dethmask G2
  ke74f5994: [
    { name: 'H20', finish: { body: { c: ['#141c38', '#2464c4', '#2c7ce0'], mix: 'fade' }, face: '#2478dc', mask: '#3c90ec', horn: '#7cc0f4', eye: WHITE, tooth: '#54a4f0' } },
    { name: 'Gold Wraith', finish: { body: { c: '#2c2a2a', clear: 0.6 }, face: { c: '#c08c30', metal: true }, horn: { c: '#a87828', metal: true }, eye: '#1c1a1a' } },
    { name: 'Purple Shade', finish: { body: '#54309c', face: '#6438b0', mask: '#7848c4', horn: '#f0cc3c', eye: '#f4d440', tooth: '#7044bc' } },
    { name: 'Cherry Blossom', finish: { body: { c: '#ec9cb4', clear: 0.6, flake: '#dcfaf0', density: 0.2 }, face: { c: '#f0a4bc', clear: 0.5, flake: '#c8ecfa', density: 0.24 }, eye: '#f8e4ec' } },
    { name: 'GgTeal', finish: { body: '#4c5864', face: '#566270', mask: '#2cb4ac', horn: '#34bcb4', eye: '#5ce4d4', tooth: '#5a6674' } },
  ],
  // --- Nightcaps: Skeletal Eggface v3
  kfe925bcc: [
    { name: 'Prototype', finish: { body: '#5c3c34', skull: { c: '#a8a4a0', metal: true }, eye: '#3a2c2a' } },
    { name: 'Season’s End Orange', art: 'autumn', finish: { body: { c: '#b4aea4', clear: 0.5 }, skull: '#e8dcc0', eye: '#d8702c' } },
    { name: 'The Bone Pond (Blue)', art: 'bonepond', finish: { body: '#7c90a8', skull: '#dcdcd8', eye: '#22242c' } },
    { name: 'Deep Night', art: 'moonsnow', finish: { body: '#1b1c24', skull: '#2c4478', eye: '#12141c' } },
    { name: 'Nouveau Pink Camellia', art: 'camellia', finish: { body: '#2c2a30', skull: '#a8a4a0', eye: '#1c1a1e' } },
  ],
  // --- Keyzen: Lemi
  k6172dc20: [
    { name: 'OG', finish: { body: '#e0c8bc', inner: '#9ca4b4', brow: '#9ca4b4', mouth: '#8c94a4', eye: { c: ['#2c3860', '#ec94a4'], mix: 'split' }, horn: '#26242a', bean: '#26242a', bow: '#a4a8b4', blush: '#ec9c9c' } },
    { name: 'Noel(White)', finish: { body: WHITE, inner: '#ec7468', brow: '#2c9c94', mouth: '#2c8c88', eye: '#2a2c34', horn: '#ec7468', bean: { c: ['#ec7468', '#2c9c94'], mix: 'split' }, bow: '#ec6c60', blush: '#f0948c' } },
    { name: 'Mint', art: 'foreheadpatch', finish: { body: '#3cb49c', inner: '#8c9ca0', brow: '#8c9ca0', mouth: WHITE, eye: WHITE, horn: WHITE, bean: WHITE, bow: '#94a4a8', blush: '#6cccb4' } },
    { name: 'Redacted', art: 'scribbled', finish: { body: '#ece8dc', inner: '#26242a', brow: '#26242a', mouth: '#26242a', eye: '#26242a', horn: '#26242a', bean: '#3a383c', bow: '#1e1c20', blush: '#e4dcd0' } },
    { name: 'Pastel Blue', finish: { body: '#9cc0ec', inner: WHITE, brow: '#26305c', mouth: WHITE, eye: WHITE, horn: '#26242e', bean: WHITE, bow: '#22242e', blush: '#ecacc0' } },
  ],
  // --- LAZERCAPS: Sleepkey
  k6a643538: [
    { name: 'Deep Sea', seed: 3, finish: { body: { c: '#8c5838', metal: true }, seam: '#2a605a', trim: { c: '#9c6440', metal: true }, sheet: { c: '#7c5038', metal: true }, face: { c: '#b0784c', metal: true }, helmet: { c: '#a87048', metal: true }, dot: '#3c2820' } },
    { name: 'Blue Suede Snooze (Doohickeys Cast)', finish: { body: '#3c6c9c', trim: '#2c8cdc', sheet: WHITE, face: '#e8a87c', helmet: '#3474b8', knob: WHITE, bear: '#8c5c38', dot: '#2c2420' } },
    { name: 'Yellow Fallout (Zearoh Cast)', seed: 5, finish: { body: { c: ['#d8c81c', '#8c5c9c'], mix: 'spots', scale: 1.6 }, trim: '#dccc24', sheet: '#d0bc20', face: '#e0d03c', helmet: '#d4c420', bear: '#ccb424', dot: '#5c4460' } },
    { name: 'Lavender Snow (Zearoh Cast)', seed: 2, finish: { body: { c: ['#ece6e0', '#b8a4dc', '#ece6e0'], mix: 'marble', scale: 1.4 }, trim: '#e8e0e4', sheet: '#c4b4e0', face: '#f0ebe4', helmet: '#d8cce8', bear: '#e4dce4', dot: '#7c6ca0' } },
    { name: 'Man After Midnight (Doohickeys Cast)', art: 'patchwork', finish: { body: '#2c8c90', trim: '#b07c2c', sheet: '#c8ccd4', face: '#c8a064', helmet: '#26305c', knob: '#e8e4dc', bear: '#7c5030', dot: '#241c1a' } },
  ],
  // --- Booper-Omniclectic: Blanks
  kebc7be8d: [
    { name: 'Baby Blue', finish: { body: '#6cbcec', mark: '#4c9cd4' } },
    { name: 'Alps Set - Purple', finish: { body: { c: '#6c34a4', clear: 0.6 }, top: '#4c484e', mark: '#4a2078' } },
    { name: 'Midnight Snow', finish: { body: '#1f2028', top: { c: '#2c5cac', flake: '#9cc4ec', density: 0.1 }, mark: '#34363e' } },
    { name: 'Pax Purple', finish: { body: { c: '#4c4450', flake: '#8c64b4', density: 0.3 }, mark: '#382f3c' } },
    { name: 'White Jester', art: 'jester', finish: { body: { c: '#7440b0', clear: 0.6 }, mark: '#542c84' } },
  ],
  // --- Fraktal Kaps: Gulp
  k5aef4808: [
    { name: 'Celestial Navigator', seed: 6, finish: { body: { c: ['#a4a8b0', '#b8bcc4', '#4c9c9c', '#a4a8b0'], mix: 'marble', metal: true, scale: 1.4 }, lip: { c: '#c0c4cc', metal: true }, belly: { c: ['#a8acb4', '#5ca4a4', '#b4b8c0'], mix: 'marble', metal: true }, eye: '#1c2c64' } },
    { name: 'Green Goblin', finish: { body: { c: '#3c9c68', flake: '#1c4c34', density: 0.2 }, eye: '#1c2420', lip: '#348c5c' } },
    { name: 'White Russian', finish: { body: { c: '#3c2c28', clear: 0.5 }, belly: WHITE, lip: '#d8ccc0', eye: '#e8e0d8' } },
    { name: 'The Iron Price*', art: 'ironspots', finish: { body: { c: '#6c4428', metal: true }, eye: '#a4c8dc', lip: { c: '#5c3a24', metal: true } } },
    { name: 'CopperPox*', art: 'copperspots', finish: { body: '#7c4434', eye: '#5cc0cc', lip: '#5cc0cc', belly: '#844a38' } },
  ],
  // --- Lo-Ki Caps: Telepunk V1.5
  k961dac28: [
    { name: '凸(·‿·)凸', art: 'smirk', finish: { body: '#242226', screen: WHITE, knob: '#ecc830', hand: '#ecc830' } },
    { name: 'The Incredible Mr. Liùpet', art: 'betta', finish: { body: '#232226', screen: '#1c4c50', knob: '#e8405c', hand: '#e8405c' } },
    { name: 'Black Swordsman', art: 'roar', finish: { body: '#222024', screen: '#b8a4dc', knob: '#8c7cb4', hand: '#3a363e' } },
    { name: 'Killer Clown (blue)', seed: 4, art: 'clownface', finish: { body: { c: ['#ecc42c', '#ecc42c', '#2c64c0'], mix: 'fade', flake: '#26305c', density: 0.08 }, screen: '#5cacdc', knob: '#d82c34', hand: WHITE } },
    { name: 'Snow Witch', art: 'snowwitch', finish: { body: { c: '#d4e4f0', flake: '#ffffff', density: 0.24 }, screen: '#191a20', knob: '#6cb4ec', hand: '#b8d8f0' } },
  ],
  // --- Booper-Omniclectic: Amelia v2
  k2c653928: [
    { name: 'Neon Orchid', seed: 3, finish: { body: { c: ['#d42c94', '#a81c84', '#ec5cb0'], mix: 'marble', clear: 0.6 }, face: { c: ['#e864b4', '#d43c9c'], mix: 'marble', clear: 0.5 }, nose: '#8c1c6c', trim: { c: '#c0288c', clear: 0.5 }, lens: '#f0a4d4' } },
    { name: 'Clockwork Orange', finish: { body: '#d86820', face: '#5c3c34', nose: '#33211e', trim: { c: '#b06c3c', metal: true }, lens: '#4c3ca4', lash: '#2a1c1a' } },
    { name: 'Kind of Green', finish: { body: '#1c5c3c', face: '#8cd89c', nose: '#2c8c50', trim: '#2f9454', lens: '#c0ecc0', lash: '#1c4c30' } },
    { name: 'Kind of Purple', finish: { body: '#5c2c54', face: '#d898cc', nose: '#7c3c84', trim: '#804490', lens: '#ecc8ec', lash: '#4c2448' } },
    { name: 'Blueps', art: 'redsplash', finish: { body: '#70c4dc', face: '#9870cc', nose: '#3c3c74', trim: '#4c94b4', lens: '#d84c60', lash: '#3c2c60' } },
  ],
  // --- Goldenstar Keycap: M-107
  k8ac2dc0f: [
    { name: 'G', art: 'scrawled', finish: { body: '#8cc43c', face: '#94cc48', muzzle: WHITE, brow: WHITE, eye: '#f0b42c', nose: '#d43434', board: '#c42c30', panel: '#a82428', paw: WHITE, pad: '#ec8c94' } },
    { name: 'Yeeti', art: 'yeetiblue', finish: { body: '#a8c8cc', face: '#b4d4d8', muzzle: WHITE, brow: WHITE, eye: '#4c9ce4', nose: '#26305c', board: '#2c5cb4', panel: '#c8d0d8', paw: WHITE, pad: '#6c9cd4' } },
    { name: 'Daruma', art: 'daruma', finish: { body: '#cc2c30', face: '#ecc09c', muzzle: '#f0ccac', brow: BLACK, eye: '#ec9434', nose: '#b83c34', board: '#c02428', panel: '#a81c24', paw: '#cc2c30', pad: '#e8b43c' } },
    { name: 'Akaza', art: 'compass', finish: { body: '#e0608c', face: '#f0d4d4', muzzle: '#f4dcdc', brow: '#e0608c', eye: { c: ['#4c8ce0', '#f0cc3c', '#4c8ce0'], mix: 'bands', axis: 'z', scale: 3 }, nose: '#ecb4b8', board: WHITE, panel: { c: ['#f0eeec', '#2c3470'], mix: 'bands', axis: 'x', scale: 2 }, paw: '#f0d4d4', pad: '#2c3470' } },
    { name: 'Luffy', art: 'strawhat', finish: { body: '#eab890', face: '#f0c09c', muzzle: '#f4ccac', brow: BLACK, eye: '#5cacec', nose: '#ec7c6c', board: '#d02c30', panel: '#f0c03c', paw: '#f0c09c', pad: '#ec8c7c' } },
  ],
  // --- Win Keys: Goober v2
  k7a72ca28: [
    { name: 'Night Terrors (OG)', finish: { body: '#0c4c3c', drip: '#3c9474', socket: '#0a2c26', eye: '#3c8cdc', tooth: '#a8a8a4', line: WHITE } },
    { name: 'Toxic Smog', finish: { body: { c: '#8ca424', clear: 0.6 }, drip: { c: '#6c8420', clear: 0.5 }, socket: '#3c4c14', eye: '#c4ec3c', tooth: WHITE, line: '#2c3814' } },
    { name: 'BRed', finish: { body: { c: '#c8242c', flake: '#241c20', density: 0.2 }, drip: '#8c1c24', socket: '#401218', eye: BLACK, tooth: '#b8b0c8', line: WHITE } },
    { name: 'Snow Leo', art: 'leopard', finish: { body: '#e4dcf0', drip: '#c4b4dc', socket: '#4c3c64', eye: '#3cb4b0', tooth: '#a498b4', line: '#241f2c' } },
    { name: 'Laser', seed: 7, finish: { body: { c: ['#7c2ca4', '#d42c54', '#2c4cc4', '#7c2ca4'], mix: 'marble', scale: 1.3 }, drip: '#4c2484', socket: '#2a1450', eye: '#f07c6c', tooth: '#3cbcb0', line: '#2a1838' } },
  ],
  // --- Artkey: Dracodile
  k85a9def6: [
    { name: 'Starfire', finish: { body: '#26305c', skin: '#ec8438', snout: '#f0745c', lens: { c: ['#f0b42c', '#ec6428'], mix: 'fade', clear: 0.6, flake: '#fae48c', density: 0.2 }, crest: '#f4bc94', disc: '#e87838', rim: '#26305c', eye: '#f4d43c', tooth: BONE } },
    { name: 'Zion', finish: { body: { c: ['#2c2c60', '#5c3c8c'], mix: 'fade' }, skin: '#e0a4ac', snout: '#e8acb8', lens: { c: '#dcd0e4', clear: 0.5 }, crest: '#ec8cb4', disc: '#8c5cac', eye: '#4cb4b4', tooth: '#c8dc5c' } },
    { name: 'Cosmic Dust', finish: { body: '#222126', skin: '#8c8c90', snout: '#9c9ca0', lens: { c: '#3c3a40', clear: 0.7 }, crest: '#ec8434', disc: '#ec8434', rim: '#2a282e', eye: '#f08c30', tooth: '#e0dcd4' } },
    { name: 'Quake', seed: 4, finish: { body: { c: ['#5c3820', '#a86c28', '#5c3820'], mix: 'marble' }, skin: '#b87c30', snout: '#c88c3c', lens: { c: '#e0a03c', clear: 0.6 }, crest: '#6c4424', disc: '#7c5028', eye: '#ecd048', tooth: '#e8d8a8' } },
    { name: 'Clown', finish: { body: { c: '#5c3a2c', flake: '#3cb0a8', density: 0.16 }, skin: { c: ['#f0ece8', '#d4343c', '#f0ece8'], mix: 'marble', scale: 1.3 }, snout: '#d83c40', lens: { c: '#d0dcdc', clear: 0.5 }, crest: { c: ['#d43438', '#2ca49c'], mix: 'split' }, disc: '#2ca49c', eye: '#2ca49c', tooth: WHITE } },
  ],
  // --- Deathcaps: Revenant
  k190a2d37: [
    { name: 'Air Max', finish: { body: '#6c6c70', skull: '#d4d2d0', socket: '#4c4a4e', eye: '#e8506c' } },
    { name: 'Blackcherry Gaze', finish: { body: '#3c1c30', skull: '#b8b0a4', socket: '#2c1826', eye: '#a4a4a8' } },
    { name: 'Major Laser', finish: { body: '#2a1c2c', skull: '#cc2c30', socket: '#241826', eye: '#3cd4c4' } },
    { name: 'Pure Red', finish: { body: '#7c141c', skull: '#a01c24', socket: '#4a0c14', eye: WHITE } },
    { name: 'Blood, Sweat, & Tears (variant)', art: 'streaked', finish: { body: '#242226', skull: '#8c8884', socket: '#1c1a1e', eye: '#e02c2c' } },
  ],
  // --- LazyCaps: Battle Bear
  k41702443: [
    { name: 'Battle Bear', finish: { body: '#6c5444', nose: '#a89c90', eye: WHITE, button: '#232024', stitch: '#232024', mouth: '#33201e', tongue: '#e87c8c', inner: '#8c7464' } },
    { name: 'Ice Water #2', finish: { body: { c: '#3c6ca0', clear: 0.6 }, nose: { c: '#6c9cc8', clear: 0.4 }, eye: '#c4dcf0', button: '#26487c', stitch: '#26487c', mouth: '#1c3860', tongue: '#5c8cc0' } },
    { name: 'Print Screen Black 2', finish: { body: { c: '#c4c8cc', clear: 0.7 }, nose: BLACK, eye: BLACK, button: BLACK, stitch: BLACK, mouth: BLACK, tongue: '#3a383c', lip: '#a8acb0' } },
    { name: 'Print Screen Green 2', finish: { body: { c: '#c8d0cc', clear: 0.7 }, nose: '#1c9c5c', eye: '#1c9c5c', button: '#1c9c5c', stitch: '#1c9c5c', mouth: '#14683c', tongue: '#24ac68', lip: '#a8b8b0' } },
    { name: 'Murder at Midnight', art: 'midnight', finish: { body: '#222024', nose: '#2c2a2e', eye: WHITE, button: '#363238', stitch: '#363238', mouth: '#141216', tongue: '#a81c28' } },
  ],
  // --- TinyMakesThings: Yeti
  kc715ed5c: [
    { name: 'Grape Gummy (Glossy)', finish: { body: { c: '#4c34b8', clear: 0.6 }, face: '#5c44c8', paw: { c: '#5840c4', clear: 0.5 }, bean: '#7c64dc', nose: '#2a1c74' } },
    { name: 'Baby Blue', finish: { body: { c: '#5c9ce0', clear: 0.5 }, face: '#70ace8', paw: { c: '#68a4e4', clear: 0.4 }, bean: '#90c4f4', nose: '#2c5c9c' } },
    { name: 'Firecracker', finish: { body: { c: ['#f05c74', '#f4f0f0', '#3c74d0'], mix: 'fade', axis: 'y' }, face: '#f4f0f0', paw: '#f05c74', bean: '#f88c9c', nose: '#3c5ca8' } },
    { name: 'Ocean Man', finish: { body: { c: '#5cbccc', clear: 0.5 }, face: '#70c8d8', paw: { c: '#64c0d0', clear: 0.4 }, bean: '#94dce4', nose: '#2c7484' } },
    { name: 'Green Growth', finish: { body: { c: ['#9cc4a8', '#74a094', '#4c7070'], mix: 'fade', axis: 'y' }, face: '#8cb4a0', paw: '#a4ccb0', bean: '#bcdcc4', nose: '#34504e' } },
  ],
  // --- Amidst The Clouds: OctoBoi
  k5b5c5543: [
    { name: 'OG Flapjack', art: 'swirled', finish: { body: '#f07c2c', arm: '#ec742a', eye: '#3c7cc8', pupil: '#cce4f4' } },
    { name: 'Blissful Night Grey', art: 'twohearts', finish: { body: '#4c4844', arm: '#46423f', eye: '#ecbcc4', pupil: '#2c2a2c' } },
    { name: 'Precious Shards - Ocean Floor', art: 'pearlheart', finish: { body: { c: '#2c64b0', clear: 0.6, flake: '#6ce4d8', density: 0.3 }, arm: { c: '#24a09c', clear: 0.4, flake: '#a4f0e4', density: 0.24 }, eye: '#16202c', pupil: '#dcf0f4' } },
    { name: 'Flowers for Anya - Pink', art: 'anya', finish: { body: '#f08ca0', arm: '#ec849a', eye: BLACK, pupil: WHITE } },
    { name: 'Blue Friday', art: 'starry', finish: { body: { c: '#3c7cd4', clear: 0.6 }, arm: { c: '#3874cc', clear: 0.6 }, eye: BLACK, pupil: WHITE } },
  ],
  // --- Artkey: Kibou
  ked54fdd2: [
    { name: 'VNMK', art: 'vnmk', finish: { body: '#26284c', helmet: { c: '#6c2ca0', flake: '#c48cec', density: 0.24 }, trim: { c: '#5c2490', flake: '#b07ce0', density: 0.2 }, mane: '#2c2448', face: '#4c84d0', eye: '#e8343c', hand: '#8c50c4', key: '#3cc8b8', tongue: '#d42c50', ear: '#5c9ce0' } },
    { name: 'Nightlight', finish: { body: '#4c348c', helmet: { c: ['#d02c3c', '#7c309c'], mix: 'fade' }, trim: '#c42c44', mane: '#2ca4a0', face: '#ecbc98', eye: WHITE, hand: '#c0c0c8', key: '#d8343c', tongue: '#d42c3c' } },
    { name: 'Purple Typer', art: 'letterbadge', finish: { body: { c: ['#26284c', '#4c3488'], mix: 'fade' }, helmet: '#6c38a8', trim: '#5c2c98', mane: '#5c3c28', face: '#e8b490', eye: WHITE, hand: WHITE, key: '#a47cdc', tongue: '#d83c50' } },
    { name: 'Gold Nebula', finish: { body: '#34204c', helmet: { c: ['#c0902c', '#6c3084'], mix: 'fade', metal: true }, trim: { c: '#c8982c', metal: true }, mane: '#6c1c28', face: '#8c60b4', eye: '#f0d050', hand: '#8454ac', key: { c: '#d0a034', metal: true }, tongue: '#b02838' } },
    { name: 'Golden Guards (auction)', art: 'crescent', finish: { body: '#1e1d20', helmet: '#222024', trim: { c: '#d0a034', metal: true }, mane: '#2c2a2c', face: '#26242a', eye: '#f0c43c', hand: { c: '#c89830', metal: true }, key: '#2c2a2e', tongue: { c: '#d0a034', metal: true }, ear: { c: '#c89830', metal: true } } },
  ],
  // --- DELLA KEY: 5. Della
  k80a581d8: [
    { name: '1. O.G Silent', finish: { body: '#222126', horn: { c: '#8c4ccc', clear: 0.7 }, hoof: '#2c2a30', nose: '#38353c', patch: '#2a282e' } },
    { name: '5. Green tea', art: 'leaflet', finish: { body: '#a8e0ac', horn: { c: '#4cbc6c', clear: 0.7 }, hoof: '#ecf4e8', nose: '#6cac78', patch: WHITE } },
    { name: '42. Golden Locket', art: 'locket', finish: { body: '#f0dcc8', horn: '#4c3024', hoof: '#5c3a2a', nose: '#5c3a2a', patch: '#5c3a2a' } },
    { name: '59. Red Alert', art: 'redalert', finish: { body: '#a49c90', horn: { c: '#d42c34', clear: 0.7 }, hoof: { c: '#f4a838', glow: '#f4a838' }, nose: '#4c4844', patch: '#6c665e' } },
    { name: '63. Botanical', art: 'botanical', finish: { body: { c: '#1c4c34', clear: 0.5 }, horn: { c: ['#dcf0dc', '#8cd0a0'], mix: 'fade', clear: 0.6 }, hoof: '#e4d8c0', nose: '#3c7c58', patch: '#286044' } },
  ],
  // --- Glyco Caps: Bhole Blank
  k204c7028: [
    { name: '420F1', finish: { body: { c: '#8cc8a0', clear: 0.6 } } },
    { name: 'Olivia-ish (Variant 3)', art: 'oliviablot', finish: { body: '#d4a898' } },
    { name: 'Blood Sport (Mad Marbled March Magnets)', seed: 5, finish: { body: { c: '#2c282a', clear: 0.6 }, top: { c: ['#c42028', '#e03438', '#8c141c'], mix: 'marble' }, hole: '#3c1014' } },
    { name: 'Mystery Machine (Pink Variant)', finish: { body: '#34484c', top: '#c878b4', hole: '#7cc83c' } },
    { name: 'Antique Copper (Mega Patina variant)', seed: 3, finish: { body: { c: ['#3c8c74', '#4c9c80', '#6c4c34', '#3c8c74'], mix: 'marble', metal: true, scale: 1.4 }, hole: '#4c3424' } },
  ],
  // --- Keycat: Puffy
  kf9979363: [
    { name: 'No Face', art: 'noface', finish: { body: '#222025', belly: WHITE, spike: '#2c2a30', fin: '#8c8a90', lip: '#c4c0c0', eye: '#1a181c' } },
    { name: 'Yellow Pumpkin', art: 'jackolantern', finish: { body: '#f8b810', belly: '#f8c028', spike: '#8c9c30', fin: '#e09c14', lip: '#e8a414', eye: '#2c1c14' } },
    { name: 'White Rainbow', art: 'rainbowheart', finish: { body: WHITE, belly: '#f6f4f2', spike: RAINBOW, fin: { c: ['#ec5c60', '#f4d858', '#5c9cec'], mix: 'fade' }, lip: '#f0a4b4', eye: '#242228' } },
    { name: 'Knight', finish: { body: { c: ['#a8acb4', '#a8acb4', '#26262c'], mix: 'fade', flake: '#f0f4f8', density: 0.24 }, belly: { c: '#b8bcc4', flake: '#ffffff', density: 0.24 }, spike: '#26262c', fin: '#26262c', lip: '#8c9098', eye: '#2cb4b0' } },
    { name: 'Pink Camo', seed: 4, finish: { body: CAMO, belly: '#f8e4e8', spike: '#f08cb0', fin: '#f08cb0', lip: '#e8749c', eye: '#2a2026' } },
  ],
  // --- Keycat: Balo
  k432ab855: [
    { name: 'Pinkoo', art: 'pinkoo', finish: { body: '#f08084', ring: '#f49c9c', face: '#7cbc78', muzzle: '#e8ece0', nose: '#26242a', eye: '#1e1c20', ear: '#d43c44', badge: '#5cac68' } },
    { name: 'Pink Noel Doge - GB', finish: { body: '#f0a494', ring: '#f4b8a8', face: '#6cc0d4', muzzle: WHITE, nose: '#2c8c94', eye: '#22303a', ear: '#2c9ca0', badge: '#2c9ca0' } },
    { name: 'White Rainbow', finish: { body: RAINBOW, ring: WHITE, face: '#f4e4a8', muzzle: WHITE, nose: '#7c2c38', eye: '#2c2428', ear: '#dc3c44', badge: '#8c2c40' } },
    { name: 'Knight', finish: { body: { c: '#a8acb4', flake: '#f0f4f8', density: 0.24 }, ring: { c: '#c4c8d0', metal: true }, face: { c: '#b4b8c0', flake: '#f4f6f8', density: 0.2 }, muzzle: '#d8dce0', nose: '#ec7c98', eye: '#2ca4a4', ear: '#2a2a30', badge: '#2a2a30' } },
    { name: 'Pink Camo', seed: 6, finish: { body: CAMO, ring: '#f8ccb4', face: '#f4a4bc', muzzle: '#f8ece8', nose: '#c84c74', eye: '#3c2430', ear: '#e8648c', badge: '#e8648c' } },
  ],
  // --- Navacaps: Taka
  k43bc8ff5: [
    { name: 'Red Proto', finish: { body: { c: '#b41c30', clear: 0.6 }, beak: { c: '#a81828', clear: 0.5 }, eye: '#d84050', crest: { c: '#b41c30', clear: 0.5 } } },
    { name: 'Blackgold', finish: { body: { c: '#26242a', clear: 0.5 }, beak: '#2f2c30', eye: '#f0bc30', crest: '#e0ac2c' } },
    { name: 'Green Lantern', finish: { body: '#1f2224', beak: '#24c45c', eye: '#3cec78', crest: '#24c45c' } },
    { name: 'Iced Aurora', seed: 5, finish: { body: { c: ['#6c4cd0', '#4c8cec', '#c84c84', '#6c4cd0'], mix: 'marble', clear: 0.6, scale: 1.2 }, beak: { c: '#a48ce8', clear: 0.5 }, eye: '#dce8f8', crest: { c: '#8cb4f0', clear: 0.5 } } },
    { name: 'Laser Couture', finish: { body: '#2430a0', beak: '#f0348c', eye: '#a4b4cc', crest: '#f0348c' } },
  ],
  // --- DeagCaps: Miru
  kd01fc5c8: [
    { name: 'Sculpt', finish: { body: { c: '#8c5044', matte: true }, face: { c: '#94584a', matte: true }, trim: { c: '#8c5044', matte: true }, base: { c: '#4ca4a0', clear: 0.6 }, dot: '#54302a' } },
    { name: 'Mint Blue Egg', art: 'eggspots', finish: { body: '#c4e8dc', face: '#48b4b4', dot: '#48b4b4', ear: '#48b4b4', hand: '#48b4b4', trim: '#dcf0e8' } },
    { name: 'Snowman', art: 'snowface', finish: { body: WHITE, face: '#f8f6f4', dot: '#f8f6f4', hand: '#2f7c44', trim: '#c8303c' } },
    { name: 'Redacted', art: 'brushed', finish: { body: '#c4c2c0', face: '#d8d6d2', dot: '#1f1d20', ear: '#242226', hand: '#242226', trim: '#242226' } },
    { name: 'Patina Copper (Logo)', seed: 3, finish: { body: { c: ['#7c4c34', '#8c5c3c', '#3c9488', '#7c4c34'], mix: 'marble', metal: true, scale: 1.3 }, face: { c: '#4ca498', metal: true }, trim: { c: '#5c3a2a', metal: true } } },
  ],
  // --- Hunger Work Studio: Slo-Fi
  k7c235398: [
    { name: 'Tungstoned', finish: { body: { c: '#3a3a44', metal: true }, eye: '#22222a' } },
    { name: 'Soft Purple', seed: 4, finish: { body: { c: ['#ece6f0', '#a07cd0', '#ece6f0'], mix: 'marble', scale: 1.3 }, eye: '#c4b4dc' } },
    { name: 'Green Fapple', finish: { body: { c: '#1c8c44', clear: 0.5 }, eye: '#0c4824' } },
    { name: 'Peep Yellow', finish: { body: { c: '#e8c068', matte: true }, eye: '#c89a48' } },
    { name: 'Polar Ice', finish: { body: { c: '#4c94dc', clear: 0.7 }, fur: '#e4eaf0', face: '#d4dfea', eye: '#2c70cc' } },
  ],
  // --- Hunger Work Studio: Switch Doctor
  kde3850ae: [
    { name: 'Master', finish: { body: { c: '#b0b0a4', matte: true }, eye: '#8c8c82' } },
    { name: 'Escort Service', finish: { body: { c: '#b4c45c', flake: '#ecf4b4', density: 0.2 }, mask: '#c81c4c', eye: '#c4cc70' } },
    { name: 'Juice Sea', finish: { body: { c: ['#7c2024', '#c85c28'], mix: 'fade' }, face: { c: '#d8a43c', metal: true }, mask: '#4c9ce0', eye: '#d09840' } },
    { name: 'Curbside Blues', finish: { body: '#3c3838', mask: '#3c84d0', eye: '#c4d4e4' } },
    { name: 'Laser Fantastic', seed: 5, finish: { body: { c: ['#e02c4c', '#2c2440', '#e02c4c', '#54244c'], mix: 'marble', scale: 1.3 }, face: { c: ['#e4344c', '#34284c', '#dc2c48'], mix: 'marble', scale: 1.2 }, mask: { c: ['#3a2844', '#c42c48'], mix: 'marble' }, eye: '#5c2c40' } },
  ],
  // --- Nightcaps with Black Mage Caps: Four Fiends
  k864fd497: [
    { name: 'Primary', seed: 6, finish: { body: { c: ['#7c94b0', '#e4c04c', '#7c94b0'], mix: 'marble', scale: 1.1 }, socket: '#4c5c74', eye: { c: ['#4c84dc', '#f0d040'], mix: 'split' }, nose: '#d42c34', lip: '#2c5cb8', stitch: WHITE } },
    { name: 'Green Zombie', finish: { body: '#4c8c64', socket: '#2c5c40', eye: '#5ca4e4', nose: '#d0343c', lip: '#ec8ca4', stitch: '#e4e0d0' } },
    { name: 'Black Metal', finish: { body: '#c8c6c2', socket: '#1f1e20', eye: WHITE, nose: '#cc2c34', lip: '#26242a', stitch: '#26242a', seam: '#5c5a5c' } },
    { name: '1926: Black Sprig', art: 'sprig', finish: { body: '#5c5a5a', socket: '#2c2a2c', eye: '#ece0c0', nose: '#444244', lip: '#343234', stitch: '#b4b0a8' } },
    { name: 'Bloodied Skulls', finish: { body: '#d83c30', socket: '#1c1a1c', eye: '#1c1a1c', nose: '#1c1a1c', lip: '#3c1416', stitch: { c: ['#ece8e0', '#1c1a1c'], mix: 'bands', axis: 'z', scale: 3 } } },
  ],
  // --- Ritual Master: Bird Watcher
  kc36c6bbc: [
    { name: 'Erdtree', finish: { body: { c: '#1f1e20', flake: '#d8ac48', density: 0.3 }, eye: '#c89c3c' } },
    { name: 'Star Dust (Green)', finish: { body: { c: '#1d2022', flake: '#34b4a0', density: 0.3 }, eye: '#3cb4a4' } },
    { name: 'Blue Jay (HP)', art: 'bluejay', finish: { body: { c: '#24386c', flake: '#4c8ce0', density: 0.24 }, beak: '#1e2230', eye: { c: '#7c8898', metal: true } } },
    { name: 'Nightjar', finish: { body: { c: '#3c3c34', clear: 0.6 }, eye: { c: '#6c6c60', metal: true } } },
    { name: 'Celestial Nighthawk (HP)', art: 'nighthawk', finish: { body: { c: '#8c7c34', flake: '#d8c46c', density: 0.2 }, beak: { c: '#a08c3c', metal: true }, eye: '#ec7c28' } },
  ],
  // --- Booper-Omniclectic: Keywok V2
  kd6b89d87: [
    { name: 'Prototype', finish: { body: '#1c8c78', face: '#d0a88c', inner: '#5c4038', eye: '#3c84cc', nose: '#3a2824', lip: '#a85c50', strap: '#4c3428', bead: '#cc3434' } },
    { name: 'Wisterian Ice', finish: { body: { c: '#a894dc', clear: 0.6 }, face: '#ece4f0', inner: '#c4b0e8', eye: '#7c4cc0', nose: '#f0b494', lip: '#e8a088', strap: '#8c74c8', bead: '#f0b494' } },
    { name: 'Kind of Green', finish: { body: '#14603c', face: '#ace4b4', inner: '#2c8850', eye: '#2c9450', nose: '#2c8c4c', lip: '#247c44', strap: '#0e4428', bead: '#5cc47c' } },
    { name: 'Kind of Red', finish: { body: '#7c1c30', face: '#f09c8c', inner: '#c43c44', eye: '#7c1420', nose: '#d42c38', lip: '#b8242c', strap: '#541020', bead: '#e8545c' } },
    { name: 'Hyperfuse - Purple (Alt)', finish: { body: '#6c3ca0', face: WHITE, inner: '#3cb4b4', eye: '#2ca8ac', nose: '#8c8c94', lip: '#74747c', strap: '#40246c', bead: '#34b4b4' } },
  ],
  // --- Craftkey: Renko
  k1166ba7f: [
    { name: 'Mono', art: 'houndstooth', finish: { body: '#242328', frill: WHITE, trim: '#3a383e', arm: '#2c2a30', hand: '#dcdad8', knob: '#c4c4c8' } },
    { name: 'Rosie', art: 'rosewindow', finish: { body: '#b01c34', frill: '#1c5c6c', trim: '#1c5c6c', arm: '#a81a30', hand: '#a4e0c8', knob: '#d8b44c' } },
    { name: 'prism', art: 'blueeye', finish: { body: '#2c54b4', frill: '#ec8434', trim: '#f0c83c', arm: '#2c5cbc', hand: '#f0c83c', knob: '#ec7430' } },
    { name: 'Az’tkari', art: 'goldmask', finish: { body: '#d8804c', frill: '#2c8480', trim: { c: '#d0a038', metal: true }, arm: '#d47a46', hand: '#e8b088', knob: '#2c8c88' } },
    { name: 'Ocularis', art: 'ocularis', finish: { body: '#1c3c4c', frill: '#ec90a8', trim: '#ec9cb0', arm: '#1f4454', hand: '#f0b4c0', knob: '#f0b434' } },
  ],
  // --- LazyCaps: Little Oso
  k2dddcad7: [
    { name: 'Emerald City Junkie #1', finish: { body: { c: '#2cb088', clear: 0.6 }, eye: '#dcf0e4', patch: '#1c7c5c', claw: '#1c7c5c' } },
    { name: 'Print Screen Black', finish: { body: { c: '#c4c8cc', clear: 0.7 }, front: '#232226', head: '#232226', eye: '#c8ccd0', patch: '#46444a', claw: '#b4b8bc' } },
    { name: 'Purple Haze', finish: { body: { c: '#3a2834', flake: '#9c70a4', density: 0.24 }, front: { c: '#3a2834', flake: '#9c70a4', density: 0.24 }, head: { c: '#3c7ccc', clear: 0.6 }, eye: '#ec7cac', patch: '#34b4b0', claw: '#64c45c' } },
    { name: 'OH SO NICE', art: 'bloodshot', finish: { body: { c: '#ec6470', flake: '#8c2434', density: 0.16 }, eye: WHITE, patch: '#f4dcd4', claw: '#232226', brow: '#232226' } },
    { name: 'Starry Night (Ellen’s Calling)', finish: { body: { c: '#1e1e24', flake: '#dce4f4', density: 0.24 }, eye: '#ece8e0', patch: '#ece8e0', claw: '#c4c0c4' } },
  ],
  // --- Navacaps: Drooga G2
  k934751ac: [
    { name: 'Red Proto', finish: { body: { c: '#981428', clear: 0.5 }, eye: '#c83848', tooth: { c: '#b02c3c', clear: 0.4 } } },
    { name: 'Miami Night', finish: { body: '#201f24', eye: '#f048a0', tooth: '#4cb4ec', crest: { c: ['#f048a0', '#4cb4ec'], mix: 'fade', axis: 'y' } } },
    { name: 'G&P (Gold & Pearl)', finish: { body: { c: '#e8e2dc', clear: 0.3, flake: '#ffffff', density: 0.2 }, eye: '#1e1c20', tooth: { c: '#d0a034', metal: true } } },
    { name: 'GgTeal', finish: { body: '#4c5c68', eye: '#3cd4c4', tooth: '#2cb4ac' } },
    { name: 'Ra Gold', finish: { body: { c: '#2c2a28', clear: 0.5, flake: '#d0a040', density: 0.24 }, eye: '#f0b830', tooth: { c: '#c89830', metal: true } } },
  ],
  // --- Ritual Master: The Night Mutant
  k2ecf7fc4: [
    { name: 'Clay Master', finish: { body: { c: '#8c6c60', matte: true }, eye: { c: '#c0c0c4', metal: true }, tooth: '#b09488', mouth: '#5c443c' } },
    { name: 'Pinky', finish: { body: '#e85ca0', eye: { c: '#34b4ac', metal: true }, tooth: '#f8c4dc', mouth: '#a03068' } },
    { name: 'Dirty Gold', seed: 4, finish: { body: { c: ['#2a2620', '#8c7030', '#2a2620', '#6c5828'], mix: 'marble', metal: true, scale: 1.5 }, eye: { c: '#e0ac34', metal: true }, tooth: '#a88c4c', mouth: '#1a1714' } },
    { name: 'Blue Ice', finish: { body: { c: '#7cacd0', clear: 0.6 }, eye: { c: '#2c70c8', metal: true }, tooth: '#c8e0f0', mouth: '#4c7ca4' } },
    { name: 'Grond\'s Blood', finish: { body: { c: ['#3c3044', '#4c3c5c', '#3c3044'], mix: 'marble', metal: true }, eye: { c: '#9c84b0', metal: true }, tooth: '#7c7084', mouth: '#1e1824' } },
  ],
  // --- Ritual Master: Wormskull
  k15f2fb6: [
    { name: 'Clay Master', finish: { body: { c: '#8c584c', matte: true }, socket: '#5c3830' } },
    { name: 'Cherry', finish: { body: '#b41c2c', socket: '#5c0c18' } },
    { name: 'Dirty Gold ★', finish: { body: { c: '#8c7838', metal: true }, socket: '#3c3218' } },
    { name: 'Crypt Copper', seed: 3, finish: { body: { c: ['#6c4c40', '#7c5848', '#5c7c70', '#6c4c40'], mix: 'marble', metal: true, scale: 1.6 }, socket: '#2c201c' } },
    { name: 'Old Copper (HP)', finish: { body: '#4c4c34', skull: { c: '#2c343c', metal: true }, worm: '#6c5c58', socket: '#16181c' } },
  ],
  // --- Tech. Stoned. Amish.: Tool of the Trade
  kae440950: [
    { name: 'Monochrome', finish: { body: '#242022', mark: WHITE, smoke: '#e4e2e0' } },
    { name: 'Gold Touched Samurai (1/1)', art: 'goldleaf', finish: { body: '#6c2438', mark: { c: '#b08c40', metal: true }, smoke: '#3a1c28' } },
    { name: 'Odyssey (Patina Cold Cast Copper)', seed: 3, finish: { body: { c: '#5c5a5a', clear: 0.6 }, top: { c: ['#5c9c84', '#6cac94', '#4c8470'], mix: 'marble', metal: true }, mark: { c: '#8c5834', metal: true }, smoke: { c: '#9c6840', metal: true } } },
    { name: 'Abstract Purple', seed: 5, finish: { body: { c: '#2c2a30', clear: 0.6 }, top: { c: ['#6c3ca8', '#3c64c0', '#ece8f0', '#6c4430'], mix: 'marble', scale: 1.4 }, mark: { c: '#d0a034', metal: true }, smoke: '#ece8f0' } },
    { name: 'The Golden Snitch (1/1)', art: 'fourtwenty', finish: { body: { c: '#c89428', metal: true } } },
  ],
  // --- Azi Keycaps: Pato Puto
  k1a55d502: [
    { name: 'Dec. 23 NYC Meetup', seed: 6, finish: { body: { c: ['#2c74bc', '#26305c', '#2c74bc', '#4c9ccc', '#e88434'], mix: 'marble', scale: 1.2 }, beak: '#f08c2c', eye: BLACK, wing: '#c8a8a4' } },
    { name: 'Gummy - Blueberry', finish: { body: { c: '#1c84e8', clear: 0.6 }, beak: { c: '#1870cc', clear: 0.4 }, eye: '#0f4c94', wing: { c: '#1874d0', clear: 0.4 } } },
    { name: 'Dark RGB - Dark Blue', finish: { body: '#1c2c4c', beak: '#ece0c4', eye: '#ece0c4', wing: '#ece0c4' } },
    { name: 'Olivia', finish: { body: '#242226', beak: '#dc9c94', eye: '#dc9c94', wing: '#dc9c94' } },
    { name: 'Spearmint', finish: { body: '#84d0c4', beak: '#f0943c', eye: '#24302f', wing: '#6cbcb0' } },
  ],
  // --- Glyco Caps: Glob
  kbc247f26: [
    { name: 'Pepto (Variant 1)', finish: { body: '#6c6c68', eye: '#f08cac', tooth: '#f4a0bc', mouth: '#3c3a3c' } },
    { name: 'My Bloody Holentine', finish: { body: { c: '#d0c0dc', clear: 0.3 }, eye: '#d42c38', tooth: '#d43440', mouth: '#7c2c44' } },
    { name: 'Accidental Sacrifice', finish: { body: { c: ['#1e1c20', '#5c1820', '#cc2830'], mix: 'fade' }, eye: WHITE, tooth: WHITE, mouth: '#3c0c14' } },
    { name: 'Precious Blues (Brass)', finish: { body: { c: '#9c8c5c', metal: true }, eye: '#34acac', tooth: '#3cb4b0', mouth: '#4c4228' } },
    { name: 'Blood Sausage', finish: { body: { c: '#5c4044', metal: true }, eye: { c: '#7c545c', metal: true }, tooth: { c: '#8c6068', metal: true }, mouth: '#2c1c20' } },
  ],
  // --- Suited Up Keycaps: Keybuto II
  k57693847: [
    { name: 'Akai Katana', finish: { body: '#7c2424', helmet: '#842828', flap: '#6c1c1e', face: WHITE, disc: '#5c181a', skull: WHITE, stitch: '#3c1012' } },
    { name: 'Black Ice', finish: { body: { c: '#c4dce8', clear: 0.7 }, helmet: '#232226', flap: '#2c2a2e', face: '#2a282c', disc: '#2c2a2e', skull: '#a4d0ec', stitch: '#8cb4c8' } },
    { name: 'Model V-Red', finish: { body: '#2c2a2c', helmet: '#343234', flap: '#c42c30', face: '#dcd4c8', disc: '#c42c30', skull: '#e4dcd0', stitch: '#c42c30' } },
    { name: 'Night’s Watch', finish: { body: '#212024', face: '#29272b', skull: WHITE, stitch: '#36343a' } },
    { name: 'Faerie Fire', finish: { body: { c: '#d8441c', clear: 0.6 }, helmet: { c: '#dc4c20', clear: 0.5 }, face: '#b4a0dc', disc: { c: '#c43c18', clear: 0.4 }, skull: '#ecb8b4', stitch: '#8c2810' } },
  ],
  // --- Goldenstar Keycap: Sokratis
  k59d4b041: [
    { name: 'Gateway', art: 'swirleyes', finish: { body: '#26305c', horn: '#ec8434', braid: '#f0903c', face: '#5c9cd8', eye: WHITE, beak: '#f0942c', belly: { c: ['#f0ece4', '#ec8c3c'], mix: 'bands', axis: 'z', scale: 1.4 }, wing: { c: ['#26305c', '#ece8e0'], mix: 'bands', axis: 'z', scale: 2 }, glass: '#3c70b8', leaf: '#ec8434' } },
    { name: 'British Racing Green', finish: { body: '#1c5c34', horn: '#e8dcbc', braid: WHITE, face: '#f0e0a4', eye: '#4c9c5c', pupil: '#1c2420', beak: '#7c4c2c', belly: '#ecc448', wing: '#2c7444', glass: '#ecd9a0', leaf: '#3c8c4c' } },
    { name: 'Iceberg', art: 'heavylids', finish: { body: '#1c4c54', horn: '#a4e0d0', braid: WHITE, face: '#c8e4e4', eye: WHITE, beak: '#232428', belly: '#dce8e4', wing: '#2c6870', glass: '#a4d0d4', leaf: '#5cb0a8' } },
    { name: 'Ipinkyhsu', finish: { body: '#c82c3c', horn: '#f0b4b0', braid: '#f4c4bc', face: '#f0a8a0', eye: '#26305c', pupil: '#121830', beak: '#ec8c30', belly: '#f0dccc', wing: '#d8545c', glass: '#f4d4cc', leaf: '#e8606c' } },
    { name: 'Bloody Christmas', art: 'spattered', finish: { body: '#16281e', horn: { c: ['#d42c34', '#f0ece8'], mix: 'bands', axis: 'x', scale: 2 }, braid: '#2f7c44', face: '#dcd0b8', eye: WHITE, beak: '#2c2624', belly: '#e8dcc0', wing: '#1f3a2a', glass: '#c42c34', leaf: '#d42c34' } },
  ],
  // --- Coconut Keycaps: Melvi
  ke6196cb5: [
    { name: 'OG', finish: { body: '#ec9c8c', base: '#242226', ear: '#e48c80' } },
    { name: 'Snowman', art: 'snowcat', finish: { body: WHITE, base: '#e4e8ec', ear: '#d83c40', foot: '#d83c40' } },
    { name: 'Pinky Tourmaline', finish: { body: { c: '#ec5ca8', clear: 0.6, flake: '#fae8b4', density: 0.24 }, base: '#d8a4d0', ear: { c: '#e4509c', clear: 0.5 } } },
    { name: 'Royal Blood (Blue)', finish: { body: { c: '#1c1cac', clear: 0.6, flake: '#e0b448', density: 0.2 }, base: { c: '#14147c', clear: 0.5 }, ear: { c: '#2424b8', clear: 0.5 }, eye: '#0c0c24' } },
    { name: 'UniverStar (Baby Blue)', finish: { body: '#9cd4ec', base: '#f0c83c', ear: '#c0a4e4' } },
  ],
  // --- Lividity: Mute 2.0
  kc8a435ea: [
    { name: 'Proto', finish: { body: { c: '#4c4c50', matte: true }, eye: '#38383c' } },
    { name: 'Sacrifice', seed: 3, art: 'crosses', finish: { body: '#dc8c84', wrap: { c: ['#6c3c30', '#a83434', '#6c3c30'], mix: 'marble' }, eye: BLACK } },
    { name: 'Purple Potato', seed: 5, art: 'potato', finish: { body: '#a890d8', wrap: { c: ['#26242c', '#26242c', '#8c74bc', '#26242c'], mix: 'marble', scale: 1.6 }, eye: '#34b4ac' } },
    { name: 'Blood Money', art: 'bloodmoney', finish: { body: '#6c7078', wrap: '#2c2c32', eye: '#e0ac3c' } },
    { name: 'Bloody Valentine', seed: 7, finish: { body: { c: ['#e86c8c', '#ec7c98', '#b02440', '#e86c8c'], mix: 'marble', scale: 1.4 }, wrap: { c: ['#d85c7c', '#a42038', '#e06888'], mix: 'marble', scale: 1.4 }, eye: BLACK } },
  ],
};
