// Colorways matched by eye to archive photos, for the sculpts in models64.js and
// models65.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED33 = {
  // --- ARKEYS: BF-03
  k2db760bb: [
    { name: 'Bounty Hunter', art: 'bf03wear', finish: { body: '#2ca46c', base: '#5c4c46', rim: '#d0406a', visor: '#17141a', cheek: '#4a5048', dent: '#b4b0a8' } },
  ],
  // --- ARKEYS: CP-03
  k65a54148: [
    { name: 'Captain Plasma', finish: { body: metal('#9ea2ac'), base: '#4c3838', eye: { c: '#151417', matte: true }, band: '#1a191c' } },
  ],
  // --- ChickenCap: Multiface
  kcdf00e10: [
    { name: 'Carphophis', finish: { body: '#5a5e68', face: '#ff5c84', eye: '#f4ead0', orb: '#ece6c4', socket: '#24262c', tooth: '#74787f' } },
    { name: 'Poison Ivy', finish: { body: '#14a48a', face: '#20b498', orb: '#f06c50', socket: '#0a6c5c', tooth: '#30bca0' } },
  ],
  // --- ChickenCap: I-zomb
  kbb76f42: [
    { name: 'Carphophis', finish: { body: '#38424e', brain: '#f04470', eye: '#f2e6b0', mouth: '#15161a', bolt: '#4a545e' } },
  ],
  // --- ChickenCap: BloodySkul
  kd19f22aa: [
    { name: 'Unnamed 1', finish: { body: { c: ['#d8c4a0', '#c0a47c', '#e4d8c0'], mix: 'marble', clear: 0.12 }, blood: { c: ['#d42820', '#b81c18'], mix: 'marble', clear: 0.12 }, hole: '#2c1a12', gap: '#5c3a22' } },
  ],
  // --- Clack Factory: Wingnut
  k3eec5948: [
    { name: 'Silver', finish: { body: metal('#b8bcc4') } },
    { name: 'Gold', finish: { body: metal('#caa664') } },
  ],
  // --- Clack Factory: Misc / Commissions
  k424c88e5: [
    { name: 'Unknown', art: 'commswirl', finish: { body: flaked('#6c2220', '#a87858', 0.15), skirt: '#1c5038', skull: '#bc8c94', eye: '#e88c88', nose: '#3c1618' } },
    { name: 'Plappermaul', finish: { body: { c: '#84848a', matte: true }, tooth: '#a4a4aa', mouth: '#242428' } },
    { name: 'Garble mkII', finish: { body: { c: '#7c7c82', matte: true }, lip: '#8c8c92', tooth: '#a4a4aa', mouth: '#242428' } },
    { name: 'Lockjaw', finish: { body: { c: '#8c8c92', matte: true }, tooth: '#c4c4ca', mouth: '#3c3c42' } },
    { name: 'Gumrot mkII', finish: { body: { c: '#88888e', matte: true }, lip: '#9c9ca2', tooth: '#b8b8be', mouth: '#242428' } },
  ],
  // --- Clack Factory: Specialty Keys
  kab317dd7: [
    { name: 'Duck Quack', finish: { body: '#2c90e4', duck: '#d4dc50', wing: '#b0c03c', eye: '#1c1a1c', beak: '#e85030' } },
    { name: 'Dark Duck Quack', finish: { body: '#4a4a50', duck: '#3c3c42', wing: '#2c2c30', eye: '#f0a028', beak: '#38383c' } },
    { name: '66 MHz', finish: { body: '#24282a', ink: '#dfe4e8' } },
    { name: 'Donut', art: 'specsprinkle', finish: { body: '#c88448', icing: '#f07cc0' } },
    { name: 'Flux Keypacitor', finish: { body: '#9c9484', window: '#16161e', disk: '#e4e0dc', rod: '#f0e4b8', wire: '#e8b420', joint: '#d02020' } },
  ],
  // --- Death Dealer: Slumber Party V1
  k48a47436: [
    { name: 'Cauldron', finish: { body: '#20b42c', socket: '#0c6418', eye: '#083410', tooth: '#f6eee0' } },
    { name: 'Aether', art: 'partyglow', finish: { body: clear('#b0b8be', 0.6), top: clear('#c4ccd0', 0.4), coffin: '#38a4ec' } },
  ],
  // --- Death Dealer: Mimic
  k4e1ae4aa: [
    { name: 'Origins', finish: { body: { c: ['#ec4870', '#f07c94', '#e85070'], mix: 'marble' }, cup: '#f8e4c8', eye: '#eca450', snout: '#f48ca0', tooth: '#fbf0dc' } },
    { name: 'Pestilence', art: 'mimicplague', finish: { body: clear('#c8c0c4', 0.3), cup: '#f4f0ec', eye: '#f4d0a0', snout: '#f0eaea', tooth: '#fbfaf8' } },
  ],

  // --- Death Dealer: Wheezy
  k51506d9: [
    { name: 'OG', finish: { body: '#f2edd6', eye: '#17161b', pupil: '#c8b070', tooth: '#7e774c', tongue: '#fb86a8' } },
  ],
  // --- Deathcaps: Pentacross
  kb237d5dd: [
    { name: 'Sinnamon', finish: { body: { c: ['#96301e', '#7c2620', '#a83c20'], mix: 'marble', flake: '#f08a2c', density: 0.22 }, cross: '#f62c18', star: '#a496cc' } },
    { name: 'Pink Pony', finish: { body: { c: ['#b0acae', '#7ca4ac', '#b8b2b4', '#a8a0a4'], mix: 'marble', scale: 1.2, clear: 0.5 }, cross: '#f43c94', star: '#d07ca0' } },
  ],
  // --- Deathcaps: Pentamod
  kbcffdc99: [
    { name: 'Black summer:Never more', art: 'pentamodsummer', finish: { body: '#38322f', top: '#20222a', star: '#f466c0' } },
    { name: 'Unnamed 1', art: 'pentamodember', finish: { body: flaked('#443c38', '#8c8480', 0.12), top: '#1e1c1e', star: flaked('#b4bcc4', '#f4f8fc', 0.4) } },
  ],
  // --- Deathcaps: Daruma
  ke0f86a79: [
    { name: 'Unnamed 1', finish: { body: '#7c9498', eye: metal('#d8bc5c'), blind: '#90a4b0', mouth: '#24343a', drop: metal('#c8ac54') } },
    { name: 'Unnamed 2', finish: { body: '#dc2024', face: '#f6e6e8', brow: '#28262a', eye: flaked('#d88c24', '#f8d070', 0.3), blind: '#28304a', nose: '#ecc4b0', beard: '#e4ac3c', lip: '#fbf4f2', mouth: '#7c2c24', drop: '#d88428' } },
  ],
  // --- EchoppCaps: OhFace
  k67799c51: [
    { name: 'Tawney', finish: { body: { c: '#d0ab92', matte: true } } },
    { name: 'Dark', finish: { body: { c: '#3f3f44', matte: true } } },
  ],
  // --- EchoppCaps: Gudes v2
  ke632b5fe: [
    { name: 'Punk', finish: { body: '#17687c', socket: '#0f4a5e', stud: '#f86cc0' } },
  ],
  // --- EchoppCaps: SilCaps
  kd95c9080: [
    { name: 'WoB', finish: { body: '#302b27', socket: '#7c7872', cross: '#f6f4ee' } },
  ],
  // --- Gooey Keys: Heckula
  kc70dccf6: [
    { name: 'Beast', art: 'heckulablood', finish: { body: '#2a282b', face: '#4e4b4d', puck: '#5a5755', lip: '#ee2430', tooth: '#fa3a3c', eye: '#fc463e', rim: '#232124', mouth: '#1c1214' } },
    { name: 'Devil', finish: { body: '#ee1c2c', face: '#4c4947', puck: '#55514d', tooth: '#f63038', eye: '#4a4a48', rim: '#d82634', mouth: '#161416' } },
  ],
  // --- Gooey Keys: Lank
  k40f88a4b: [
    { name: '6-Bit Hero', finish: { body: '#2f8f80', hair: '#8c4a22', skin: '#f6e6cc', lip: '#fff2dc', mouth: '#94582e', shield: '#c07c4c', boot: '#5c3a26' } },
  ],
  // --- Gooey Keys: Ridges
  ke1b420b9: [
    { name: 'Blackgold', art: 'ridgesleaf', finish: { body: '#45454f', valley: '#1c1c21' } },
  ],
  // --- Gothcaps: Infernal Brimcap
  k4d69e288: [
    { name: 'Alter Boy (Glow In The Dark)', finish: { body: '#34373a', sign: '#4a5452', rim: '#7e8e88', seal: { c: '#dcebe2', glow: '#c0f4d4' } } },
    { name: 'Withering Manawraith', art: 'infernalfoil', finish: { body: { c: ['#b4a0d8', '#c8a8dc', '#a8a0dc'], mix: 'marble', flake: '#f0dcfc', density: 0.25, clear: 0.35 }, sign: { c: ['#4a4a74', '#8c84c4', '#34345c'], mix: 'marble', scale: 3 }, rim: '#d2caee', seal: '#3c365c' } },
  ],
  // --- SodieCaps: Miscellaneous
  k85383f35: [
    { name: 'Summer Fun Famfams', finish: { body: '#34a2be', face: '#fc909c', eye: '#fcec34', snout: '#ec6c80', ear: '#eca434', badge: '#eca434', mark: '#fbe830' } },
    { name: 'Geekhacked', finish: { body: '#44464c', face: '#74787e', eye: '#fa9c48', snout: '#f66c2c', ear: '#f47848', badge: '#646870', mark: '#ffa850', zip: '#ff8040' } },
    { name: 'Summer Fun Buffalono', finish: { body: '#1a7ca8', eye: '#ecd428', snout: '#f64c70', horn: '#ec7a34' } },
    { name: 'Brieva Anopthia', art: 'sodiebrows', finish: { body: '#7858dc', lip: '#fbb45c', pupil: '#2a1a5c' } },
    { name: 'Brieva Oculinctus', art: 'sodiespots', finish: { body: '#6c52c4', lip: '#fdb09a', eye: '#f6f6f2', iris: '#44c074', pupil: '#164840' } },
  ],
  // --- D.Slime: Naruto’s serials
  kb59fa52a: [
    { name: 'Genin', finish: { body: '#24345c', hair: '#fcac1c', skin: '#f6c4b0', eye: '#fbf8f2', brow: '#f08c20', collar: '#f6f3ee', band: '#26345a', plate: flaked('#8c8c94', '#c8c8d0', 0.2), shirt: '#e4401c' } },
    { name: 'Sasuke_royal blue', finish: { body: clear('#d4c8ee', 0.35), hair: '#323a5c', skin: '#eec4b6', eye: '#fc5046', iris: '#58dcec', collar: '#4c4680', flame: clear('#74ccf2', 0.45), shirt: '#dc2c9c' } },
    { name: 'Sasuke_deep lilac', finish: { body: clear('#c47cec', 0.4), hair: '#38285c', skin: '#eebcc4', eye: '#f83480', iris: '#c49cf4', collar: '#4c3c74', flame: clear('#d08cf8', 0.5), shirt: '#e0249c' } },
    { name: 'Uchiha Itachi', finish: { body: '#30262e', hair: '#383040', skin: '#f4c8bc', eye: '#f82834', band: '#44344a', plate: '#948294', flame: clear('#e42428', 0.4) } },
  ],

  // --- Gothcaps: Enlightened Lucifer
  k47d8eaef: [
    { name: 'Supernova', art: 'enlightenednova', finish: { body: { c: ['#5a44bc', '#6048c8', '#5038b0'], mix: 'marble', clear: 0.25 }, top: { c: '#685cd8', clear: 0.25 }, line: '#9488e4', deep: '#e0c4cc' } },
    { name: 'Night Flame', art: 'enlightenednight', finish: { body: '#241c20', top: '#2c2830', line: '#7c7484', deep: metal('#e4e6ea') } },
  ],
  // --- Gothcaps: Miscellaneous
  k7e26b601: [
    { name: 'SA Clear Boi', art: 'clearboishell', finish: { body: clear('#c5c1a3', 0.5) } },
  ],
  // --- IISUDAS STUDIO: DRAGON
  kec181e07: [
    { name: 'YINYANG', art: 'dragonyinyang', finish: { body: '#f4f1ee' } },
    { name: 'EMO', art: 'dragonemo', finish: { body: '#4c94d4', crest: '#3650e4', curl: '#2e2090', nose: '#8434c4', scale: '#e4e8f0' } },
  ],
  // --- IISUDAS STUDIO: RASCAL V2
  k725f3168: [
    { name: 'ANIYA', art: 'rascalaniya', finish: { body: '#38302e', face: '#fff2ea', hair: '#fcb09c', inner: '#ecb02c', cup: '#f0a898', collar: '#f6f4f6', bow: '#cc2024', knot: '#ecb82c' } },
  ],
  // --- IISUDAS STUDIO: DREAM HUNTER
  kaef2ed39: [
    { name: 'Unnamed 1', art: 'hunterdusk', finish: { body: '#94929e', hood: '#a4342a', band: '#f0e4c8', crown: '#e4e0d8', bead: '#f2eee8', face: '#f8d4c0', hair: '#26222a', tie: '#c02c24', brow: '#ece0c4', gem: '#262a34', dress: '#1c5c60' } },
    { name: 'Unnamed 2', art: 'hunternight', finish: { body: '#8c8a98', hood: '#7c3440', band: '#2a262c', crown: '#2a262c', bead: '#eceaea', feather: '#742834', face: '#f4c89c', hair: '#3c2a2c', tie: '#8c8890', brow: '#26222a', gem: '#a8a4ac', dress: '#2c262c' } },
  ],
  // --- Panduuh Caps: PentaMerc (collab with SodieCaps)
  k2a7ccb61: [
    { name: 'Satan’s Spinel (white penta)', art: 'pentamercspinel', finish: { body: clear('#5c2c40', 0.2), eye: clear('#6c3048', 0.15), bridge: '#842c50' } },
    { name: 'Pvt. Penta (red/white penta)', art: 'pentamercpvt', finish: { body: flaked('#3e2228', '#c0a8ac', 0.14), eye: '#f4f0ec', bridge: '#34181e', patch: '#f2eeea' } },
  ],
  // --- Panduuh Caps: B-Stocks
  kd41f0abf: [
    { name: 'Why?', art: 'bstockswhy', finish: { body: '#ece8e2' } },
    { name: 'Zoned Out', art: 'bstockszoned', finish: { body: '#eeebe8', eye: '#d4d6dc', bridge: '#dcd8d6' } },
    { name: 'Gran Valor Dia', art: 'bstocksvalor', finish: { body: '#4a4458', eye: '#6c6c84', bridge: '#1c1a22' } },
    { name: 'X.X', art: 'bstocksxx', finish: { body: '#c0b8bc', eye: '#f6f4f4', bridge: '#a8a4ac' } },
    { name: 'Buggin’ Out', art: 'bstocksbuggin', finish: { body: '#ece8e4', eye: '#f0c4cc', bridge: '#ecd8d8' } },
  ],
  // --- Panduuh Caps: Misc/Unreleased
  k23a59fee: [
    { name: '[Proto]', art: 'miscproto', finish: { body: metal('#c0c4cc'), eye: clear('#c8bca4', 0.3), bridge: '#3c3e46' } },
    { name: '[Proto] (cast by Sodie.Pops of SodieCaps)', art: 'miscsodie', finish: { body: { c: ['#94a4bc', '#a0aabc', '#a4aab4'], mix: 'marble', metal: true }, eye: clear('#b8968c', 0.2), bridge: '#3c3a44' } },
    { name: 'Unnamed 1', art: 'miscblood', finish: { body: '#6c706e', eye: '#f8d8cc', bridge: '#2c2426' } },
    { name: 'Unnamed 2', art: 'miscbunny', finish: { body: flaked('#6c44a0', '#b89ce0', 0.18) } },
  ],
  // --- ProjectKey: Cat Skull
  k183a49d6: [
    { name: 'Pumpkin', finish: { body: '#f47818', tip: '#211c1e', skull: { c: '#b4b4bc', metal: true } } },
    { name: 'The Phantom', finish: { body: '#2c2c34', skull: { c: ['#2c7cd4', '#3c98e8', '#1c58ac'], mix: 'marble', metal: true }, socket: '#1a1c28' } },
  ],
  // --- ProjectKey: Baby Skull
  ka52344db: [
    { name: 'Buzz Lightyear', finish: { body: '#7cd428', skull: clear('#e8e4ee', 0.3), eye: { c: '#302e34', matte: true }, layer: '#5434a8', bone: clear('#e2dcee', 0.3), tip: clear('#a4d868', 0.4), plate: clear('#b4a4d4', 0.2) } },
  ],

  // --- ProjectKey: Siren
  k38de736c: [
    { name: 'Ancient Weapons', finish: { body: clear('#1f9fd0', 0.35), bone: metal('#8c8970'), jaw: '#3c7c9c', tooth: '#84b4c8' } },
  ],
  // --- SM caps: Nina
  kbe978858: [
    { name: 'OG', finish: { body: '#fbfaf7', face: { c: '#ffeee6', matte: true }, hair: { c: '#5c3830', matte: true }, ear: '#1e1d20', inner: '#a8a8aa', goggle: '#98602c', lens: '#2c84d8', eye: '#8cc4e4', pupil: '#141417', spark: '#ffffff', nose: '#eca4ac', cheek: '#eeaebc' } },
    { name: 'Loafer', finish: { body: '#5c3a32', face: { c: '#fbebe4', matte: true }, hair: { c: '#2a282c', matte: true }, ear: '#222024', inner: '#a4a0a4', goggle: '#ff5c2c', lens: '#2c3c9c', eye: '#3c9cec', nose: '#6c4840', cheek: '#ecbc10' } },
  ],
  // --- SM caps: Onon
  k8ac0d568: [
    { name: 'Candyfloss', finish: { body: '#4090b0', coat: '#74c8e0', face: '#f4e430', tooth: '#5cacd4', green: '#5ce87c', hot: '#e04c74', pink: '#f0a0b0', white: '#f4e8e0', candle: '#d8a0e8', leg: '#e85c80' } },
  ],
  // --- SM caps: Sticky rice
  ke12d9b8b: [
    { name: 'Candyfloss', finish: { body: '#80bcdc', face: '#84d8e8', mask: '#e05c80', brow: '#e4d824', ear: '#7cf8a4', eye: '#34a8d4', mouth: { c: '#fcf444', matte: true }, tooth: '#30a0c8', crystal: clear('#dcacdc', 0.3) } },
  ],
  // --- Smyleey x Godmade: Junkee
  kd4bec33d: [
    { name: 'Buzz', art: 'junkeesplash', finish: { body: '#b0cc20', jowl: '#ecc81c', frame: '#9ce8cc', eye: '#f6f6f4', ear: '#6448a4', tongue: '#6044a4', rope: '#e4c01c', hair: '#c8c420', mouth: '#4c5c10' } },
    { name: 'Fyoose', finish: { body: flaked('#5c6064', '#7ca89c', 0.07), nose: '#8c807c', frame: '#a0dcb8', eye: '#c4c8c8', ear: '#d0d0d2', tongue: '#94dcb0', rope: '#74307c', hair: '#a4b4b0', mouth: '#242528' } },
  ],
  // --- Smyleey x Godmade: Babeey
  kf9c4beef: [
    { name: 'CMYW', finish: { body: '#148c80', face: '#54bcc8', jaw: '#1494a4', snout: '#f4b414', eye: '#f4f2ee', brow: '#5c3c94', scar: '#8c6474', ear: '#6c9c1c', band: '#f8b010', tusk: '#f6f0e4', scarf: '#fcc82c', spot: '#54281c' } },
  ],
  // --- Smyleey x Godmade: Saetoon
  kc267d314: [
    { name: 'Buzz', finish: { body: '#d2d020', fold: '#f0cc18', eye: '#f8f8f6', nose: '#94e4c4', muzzle: '#5c3ca0', ear: '#6444a8' } },
  ],
  // --- Sublyme Keys: Keybop
  kba836a69: [
    { name: 'Prototype', finish: { body: '#f0d0b0', visor: '#f0607c', hair: '#f05474', snout: '#f2d4bc', tusk: '#f4ece0', slit: '#6c1c30' } },
    { name: 'Keybop OG', art: 'keybopmoss', finish: { body: '#e4b080', visor: '#4a2c8c', hair: '#4a2c8c', ear: '#f0c094', snout: '#ecb68c', tusk: '#ecf0dc', ring: '#f8b83c' } },
  ],
  // --- Sublyme Keys: Bigglesworth
  kdffa5745: [
    { name: 'OG', finish: { body: '#6e6c6c', head: '#a09e9a', ear: '#f0b0ac', eye: '#bcb870', nose: '#ee8488' } },
  ],
  // --- Sublyme Keys: Thocksteady
  k336e47da: [
    { name: 'Thocksteady OG', art: 'thocksteadyfleck', finish: { body: '#545e74', eye: '#fce62c', horn: '#ecf0b8', tongue: '#e46c74', tooth: '#eef0d8', gold: '#d08c2c' } },
  ],

  // --- Zy.cap: Lago V2
  k990a5f26: [
    { name: 'Mechanic', finish: { body: '#43464d', ring: '#98a0a8', inner: '#c08c22', muzzle: '#575b63', edge: '#8a2c34', nose: '#5e626b', cheek: '#ec3338', light: '#fbd0d4', claw: '#1f8a44', band: '#28b8e0', strap: '#7f8791' } },
    { name: 'Astronaut', finish: { body: '#e02a1c', ring: '#f1dfe2', inner: '#f8f4f2', muzzle: '#4aaed4', edge: '#f4f2f0', nose: '#cc3420', cheek: '#4aaed4', light: '#bc3826', claw: '#f8f4f2', band: '#3a78e0', strap: '#f3e4e0' } },
  ],
  // --- Zy.cap: Pumskull
  kaabadf5f: [
    { name: 'Halloween', art: 'pumlanterns', finish: { body: '#7c8088', moon: '#ffa31a', tree: '#5a4438', ledge: '#28272a', bat: '#28272a', pump: '#29282b', glow: '#fba41c', cloth: '#f07818' } },
    { name: 'Gothic', art: 'pumdrips', finish: { body: '#f0ebe8', moon: '#f0ebe8', tree: '#25243c', ledge: '#25243c', bat: '#25243c', pump: '#232136', glow: '#d82a1c', cloth: '#d82a1c' } },
  ],
  // --- Zy.cap: Shadow Cat
  k1f4875c: [
    { name: 'Halloween', art: 'catghosts', finish: { body: '#345a60', moon: '#58e43c', cross: '#4c7a4c', rim: '#34aed0', stone: '#34a4c6', ledge: '#3a4448', rock: '#2c5a58', bat: '#1f2226', cat: '#232429', ear: '#2f9a34', eye: '#52dc3a' } },
    { name: 'Gothic', art: 'catsplash', finish: { body: '#e82626', moon: '#e82626', cross: '#38303a', rim: '#2c2630', stone: '#d62a20', ledge: '#3e3440', rock: '#332a34', bat: '#2a2430', cat: '#3a3240', ear: '#332a36', eye: '#f03a1c' } },
  ],
  // --- 2Tcraft: Tobor (v2)
  k82e0f502: [
    { name: 'Snowman', finish: { body: '#f2f1ef', rim: '#26272b', dome: '#f6f5f3', disc: '#2a2b30', foot: '#2e2f35', ink: '#1c1c20', white: '#fbfaf8', nose: '#efbb22' } },
  ],
  // --- 2Tcraft: Things
  ke514548d: [
    { name: 'Magic Girl Drawer', finish: { body: '#f08cac', drawer: '#f6c62a', handle: '#f6f3ec' } },
    { name: 'Black Cassette Player', finish: { body: { c: '#4a4c52', flake: '#a4acc0', density: 0.16 }, window: { c: '#63666e', flake: '#c4cad6', density: 0.16 }, reel: '#a9adb8', hub: '#f2f2f2', button: '#f6f5f3', screw: '#8d919b', hole: '#26262a' } },
    { name: 'Gold Dong Son Drum', finish: { body: metal('#b0915c') } },
    { name: 'Orange Cone', finish: { body: '#f58a2c', band: '#f3f4f4' } },
    { name: 'Black Cone', finish: { body: '#2a2a2d', band: '#f1f2f4' } },
  ],
  // --- 2Tcraft: Food keycap
  k4a3f9676: [
    { name: 'Strawberry', finish: { body: { ...fade('z', '#ec3a54', '#8c1610'), clear: 0.35 } } },
    { name: 'Mango', finish: { body: { ...fade('z', '#ffec20', '#d6a010'), clear: 0.35 } } },
    { name: 'Blueberry', finish: { body: { ...fade('z', '#1c92cc', '#0c2c48'), clear: 0.35 } } },
    { name: 'Ube', finish: { body: '#dccff6' } },
    { name: 'Caramel', finish: { body: '#fff8c4', top: '#8a200e' } },
  ],
  // --- Bad Habit Caps: Blankey
  k494d3452: [
    { name: '420', finish: { body: '#34a26c', leaf: '#0c5c2e', grin: '#1c1a20', lump: '#2e2b36', hand: '#7cb83a', sleeve: '#2f9a68' } },
  ],
  // --- Bad Habit Caps: Boo
  k5b3f9067: [
    { name: 'GMK Evil Eye', finish: { body: '#2a2b33', dome: '#1c1c22', deep: '#2f35a4', white: '#e4eaf4', iris: '#3f7cd8', pupil: '#24242c', frame: { c: '#56565a', matte: true }, barrel: { c: '#4c4c50', matte: true }, blue: '#4a7ee0', tooth: '#a9aab2', plate: '#4452a0', relief: '#9aa8d0' } },
  ],
  // --- Bad Habit Caps: The Graduate v2
  k50172133: [
    { name: 'OG', art: 'graduatedots', finish: { body: '#4a3a33', jacket: '#9258ac', ear: '#c48662', white: '#f3e8ea', irisL: '#4a86dc', irisR: '#26262e', dotL: '#b8b040', dotR: '#6c9ce0', nose: '#1c1a1c', muzzle: '#d69a76', collar: '#2a282e', button: '#f0e6ea' } },
  ],

  // --- LazyCaps: Necronomicon
  k130e4a7b: [
    { name: 'The Necronomicon Ex-Mortis', finish: { body: { c: '#3a3436', matte: true }, skin: { c: '#94735a', matte: true }, hole: { c: '#141116', matte: true }, spine: { c: '#1a181b', matte: true }, hinge: { c: '#dcdfe6', metal: true } } },
  ],
  // --- LazyCaps: DSA Blanks
  k2329817c: [
    { name: 'Unnamed 1', art: 'lazydsagold', finish: { body: '#1d5a3c', top: flaked('#6eae98', '#b4e0cc', 0.4) } },
    { name: 'Unnamed 3', art: 'lazydsadots', finish: { body: '#ec8220', top: flaked('#ee8c2c', '#ffd08a', 0.25) } },
    { name: 'Unnamed 5', art: 'lazydsaharlequin', finish: { body: flaked('#ffc02c', '#ffe88c', 0.1), top: flaked('#e29420', '#ffd878', 0.25) } },
    { name: 'Unnamed 7', art: 'lazydsaclown', finish: { body: '#3a86c0', top: flaked('#8cc4e4', '#c8e8f6', 0.45) } },
    { name: 'Unnamed 8', art: 'lazydsariver', finish: { body: '#d2861c', top: flaked('#e6cc48', '#f8e88c', 0.35) } },
  ],
  // --- LazyCaps: SA Blanks
  k889221da: [
    { name: 'Unnamed 1', art: 'lazysaviolet', finish: { body: flaked('#2c9c54', '#a4f0b4', 0.35) } },
    { name: 'Unnamed 2', art: 'lazysaframe', finish: { body: flaked('#e09a1e', '#ffdc7c', 0.3), top: flaked('#d28c1c', '#ffd470', 0.3) } },
    { name: 'Unnamed 3', finish: { body: { c: ['#a478cc', '#9a8ce0', '#6c9ce6'], mix: 'fade', axis: 'z', clear: 0.35, flake: '#dcd4ff', density: 0.2 }, top: { c: '#4c98e2', flake: '#c4f0ff', density: 0.4, clear: 0.2 } } },
    { name: 'Unnamed 4', finish: { body: { c: ['#f0c8c0', '#e4705c', '#ecb8b0'], mix: 'marble', clear: 0.45 }, top: { c: ['#d63c26', '#e87460'], mix: 'marble', clear: 0.3 } } },
    { name: 'Unnamed 6', finish: { body: { c: ['#b8a8e0', '#7864b8', '#d8cce8'], mix: 'marble', clear: 0.45 }, top: { c: ['#6c5a9c', '#a486b8', '#8274bc'], mix: 'marble', clear: 0.35 } } },
  ],
  // --- M1K ART: Jilt
  kaead898: [
    { name: 'Sweetheart', finish: { body: '#fdf3ec', rim: '#f0c4d2', hair: '#f6d25a', face: '#ffe6da', eye: '#ec4430', tongue: '#f09a98', bow: '#4a9cd0', button: '#38343c', pad: '#f0866e', hat: { c: '#c08a34', metal: true, flake: '#f8dc8c', density: 0.3 }, band: '#b42826', wing: { c: '#e8e6da', clear: 0.35, flake: '#ffffff', density: 0.5 } } },
  ],
  // --- M1K ART: Perttie
  kb4dcdb8c: [
    { name: 'Sweetheart', finish: { body: '#7a4228', face: '#fdf0e8', hair: '#f2d674', eye: '#e84436', mouth: '#b8605c', muzzle: '#eeb48e', nose: '#1c1a20', button: '#f08c84', cross: '#f8e8e0', dress: '#f8aaa0', bow: '#58b0ec', wing: { c: '#f2f0ee', flake: '#ffffff', density: 0.4 } } },
  ],
  // --- M1K ART: Yuni
  kc4a74a6: [
    { name: 'OG', art: 'yunicurls', finish: { body: '#fcf4ec', face: '#fcdcc4', hair: '#6450a8', lash: '#26202a', lip: '#e8707a', ear: '#f0a08c', snout: '#f4a094', horn: { c: '#b4843c', metal: true, flake: '#f4d48c', density: 0.3 }, hand: '#f8f0ea', crown: '#f09a54' } },
    { name: 'Sanzou', finish: { body: '#fbf5ef', face: '#fdeee6', hair: '#201e22', lash: '#5c2a28', lip: '#dc5c84', ear: '#f2b8a4', snout: '#f2d2c0', horn: { c: '#dca83c', flake: '#ffeca0', density: 0.4 }, hand: '#fbf3ee', crown: '#dc3426', bead: '#26242a', robe: '#c83a24' } },
    { name: 'BodoiCuHo', art: 'yuniweave', finish: { body: '#2c5230', face: '#f8c898', hair: '#201f26', lash: '#1a181c', lip: '#d44438', horn: { c: '#c8a044', metal: true }, hand: '#f2bc8c', crown: '#343a4c', bead: '#eceaea', robe: '#8c7c48', snout: '#f0bc8c' } },
  ],
  // --- NibbNubb Keycaps: Catly
  kdbf1d31e: [
    { name: 'Rorri (Commission)', finish: { body: '#4c4a4c', white: '#fbf6ee', ear: '#cdbdb0', eye: '#5ea4d4', pupil: '#15141a', shine: '#f4f4f6', nose: '#f0907c', pad: '#f08c78' } },
  ],
  // --- NibbNubb Keycaps: Juice Pack
  k446b62fb: [
    { name: 'Original', finish: { body: '#6a2cb4', ring: '#62c828', pack: '#f4f4f4', ink: '#141216', juice: '#2ce81c' } },
  ],
  // --- NibbNubb Keycaps: Cherry Blanks
  k131609ea: [
    { name: '(Commission)', finish: { body: flaked('#201c1e', '#6a5444', 0.05), base: { c: '#e01c24', clear: 0.3 }, chip: '#f03a24' } },
  ],
  // --- Raw Studio: 90s
  k2de1cb97: [
    { name: 'Hypergangsta', finish: { body: '#641890', screen: { c: '#241226', flake: '#b83cc0', density: 0.3 }, trim: '#48d4b0', white: '#e8e2e0', key: '#5a5660', arm: '#40c8a4' } },
  ],

  // --- Raw Studio: Brim
  kf04a91ac: [
    { name: 'Hypergangsta', finish: { body: '#55525a', hand: '#6c6971', pit: '#29262e', hat: '#7a1c96', band: '#3cc4a4', tooth: '#d8ccd8', beard: '#8a1ea4', gum: '#3c1050' } },
  ],
  // --- Raw Studio: Snawfus
  kbc07dd34: [
    { name: 'Anatomy Copper', finish: { body: metal('#86695d'), antler: metal('#8a6c60'), scroll: metal('#98796a'), socket: '#46342e', seam: '#2a1a17' } },
  ],
  // --- T-Art Universe: Minnie
  kb50af4a2: [
    { name: 'Taro', finish: { body: '#a478dc', horn: '#24c0a8', eye: WHITE, fang: '#ffc828' } },
  ],
  // --- T-Art Universe: Winnie
  k1747d55f: [
    { name: 'Taro', finish: { body: '#a076d8', horn: '#28bc9c', rim: '#24b496', iris: '#20bc98', eye: WHITE, lens: { c: ['#7c7a3c', '#c8a83c', '#5a8a6a'], mix: 'spots', scale: 3 }, snorkel: '#f8bc14', cuff: '#26bca0', ring: '#1fb498', stripe: '#eef2ee', spot: '#26b4a4' } },
  ],
  // --- T-Art Universe: Samurai (Magnetic Keycap)
  k1b46f4da: [
    { name: 'Oni', finish: { body: '#2b2c33', face: '#454650', eye: '#f0342e', mark: '#c83028', fang: '#c4d8f2', crest: '#e02a2c', brim: '#e63028', flap: '#8696b4', rivet: '#94a4c0', tassel: '#e8262a', collar: '#33353d' } },
  ],
  // --- Archetype: Sýn (Crowns)
  ke4e3afcb: [
    { name: 'Darksteel', art: 'crownsteel', finish: { body: '#2a2a2e' } },
    { name: 'Ibble Dibble', art: 'crowndibble', finish: { body: '#48acae' } },
    { name: 'Molten', art: 'crownmolten', finish: { body: clear('#7d9693', 0.3) } },
  ],
  // --- Archetype: Ocho
  kcd98d00d: [
    { name: 'Timeout', finish: { body: { c: '#a8a092', matte: true }, arm: '#ada298', cup: '#54403a', pit: '#1b1817' } },
  ],
  // --- Doohickeys: Fuzzball
  kfb72f664: [
    { name: 'Cursed Yeti', finish: { body: flaked('#3c2f7c', '#8c80d0', 0.12), fur: '#f2f0ee', nose: '#e6e2e0', eye: '#17151c', iris: '#a47cd8', orb: '#a078d4', orbring: '#17151c', bead: '#a880dc', tooth: '#f4f2ea' } },
    { name: 'Blue Steel', finish: { body: { ...metal('#6c7c8c'), flake: '#a8b8c8', density: 0.12 }, fur: '#7c4a34', nose: '#f08ca0', eye: WHITE, iris: WHITE, orb: flaked('#3c9ccc', '#b8e0f0', 0.12), orbring: flaked('#3c9ccc', '#b8e0f0', 0.12), bead: '#58acc4', belly: flaked('#3490c4', '#a8d8ec', 0.1), tooth: '#f4f0e8', mouth: '#a81c34' } },
  ],
  // --- Doohickeys: Collaborations
  ka110fa4c: [
    { name: 'Doohickeys x Mastonon: Lich Shittierface', finish: { body: '#70746e', skin: '#dcd4c8', flesh: '#70788c', eye: WHITE, iris: '#a4cc20', glow: '#44c828', gum: '#8c1222', tooth: '#f4ecd4', fringe: '#f6eed8' } },
  ],
  // --- DRiiiP Keys: Blank
  k13d50b2c: [
    { name: 'Green Goldstone', art: 'goldstonefoil', finish: { body: flaked('#141c1a', '#2ca880', 0.12), top: { c: ['#3c4c40', '#2c3a34', '#506450'], mix: 'marble', scale: 1.6, clear: 0.3 }, mark: '#54c42c' } },
    { name: '5 shades of blue', art: 'blankdot', finish: { body: { ...fade('z', '#23242c', '#20466c', '#2c6c94'), flake: '#48c0e8', density: 0.12 }, mark: '#1c64dc' } },
  ],

  // --- DRiiiP Keys: Bleblublubleu v2
  ka7988e0c: [
    { name: 'Jean Biche', art: 'bleblurust', finish: { body: { c: '#4c8a7c', flake: '#84b8ac', density: 0.06 }, mouth: '#234a44', patch: '#eab060', eye: '#f6f4f0', pupil: '#17151a', tooth: '#f4f2ee', gold: '#e08428' } },
    { name: 'First multishot', art: 'blebluglitter', finish: { body: '#47474d', mouth: '#1b1b1f', patch: '#8cf050', eye: '#f2f0ee', pupil: '#6c6a6c', tooth: '#70e84c' } },
  ],
  // --- Fraktal Kaps: Micro Birb
  k398101f5: [
    { name: 'Ice Queen*', finish: { body: clear('#46b4e4', 0.25), eye: clear('#74cce8', 0.3), wing: clear('#6cc8e4', 0.3), tail: clear('#7cd0e4', 0.35) } },
    { name: 'Tidal Pool*', finish: { body: { c: ['#2c80a8', '#b8c0a4', '#d8dcd4'], mix: 'fade', axis: 'y', clear: 0.55 }, head: clear('#78b4d0', 0.6), eye: clear('#bcd4dc', 0.6), beak: clear('#d4dcdc', 0.6), wing: clear('#d0d8c4', 0.6), tail: clear('#e8ecec', 0.6) } },
  ],
  // --- Fraktal Kaps: Sunken SkEarleton
  k57b27c9: [
    { name: 'Cosmos Killer', finish: { body: { c: '#1d1d24', matte: true }, skin: { c: '#4a484d', matte: true, flake: '#9a9aa4', density: 0.08 }, skull: { c: ['#2c78d8', '#3c50c0', '#6c3cb0'], mix: 'marble', flake: '#8cd0f8', density: 0.3 }, socket: { c: '#28286c', flake: '#b890f0', density: 0.3 }, eye: '#e4eef2', tache: '#f01868', tip: '#2450b0', tooth: { c: '#c8ccd0', flake: '#ffffff', density: 0.4 }, pad: '#34485c', hem: clear('#b0acc0', 0.5) } },
  ],
  // --- Klaykaps: Brownie
  k95b2fde7: [
    { name: 'Classichy', finish: { body: '#6a4436', crumb: '#3a221c', crust: '#6a281c' } },
    { name: 'Oomphy', finish: { body: '#6a4436', crumb: '#3a221c', crust: '#6a281c', cream: '#f4ecdc', sauce: '#43200f', nut: '#dcaa60' } },
  ],
  // --- Klaykaps: Tori-o-nigiri
  ka40cc42d: [
    { name: 'OG (Unreleased)', finish: { body: '#f4cc1c', nori: '#1b1b20', beak: '#f28860', wing: '#f0d43c' } },
  ],
  // --- Lilith Project: Sachiel
  k77fe847: [
    { name: 'Blood Angel', finish: { body: { c: '#cc2c48', matte: true }, base: { c: '#c4bcbc', clear: 0.5, matte: true }, mask: { c: '#bc1038', matte: true }, hole: '#2c0810' } },
    { name: 'Black Angel', finish: { body: { c: '#e02c50', matte: true }, base: clear('#38302f', 0.35), mask: { c: '#27262a', matte: true }, hole: '#0c0b0d' } },
  ],
  // --- Lilith Project: Sachiel: V2
  ka034166c: [
    { name: 'Beige', finish: { body: '#cbb698', mask: '#d4c0a4', ink: { c: '#141216', matte: true } } },
  ],
  // --- Lo-Ki Caps: Squidroe
  k9648735c: [
    { name: 'Ice Layers', finish: { body: { c: ['#c4cccc', '#dce2e0', '#f2ece0'], mix: 'fade', axis: 'y', clear: 0.35, flake: '#ffffff', density: 0.08 }, eye: '#b0b4a8' } },
    { name: 'Frozen Tears', finish: { body: { c: ['#a4b0b0', '#b4c0c4'], mix: 'fade', axis: 'y', clear: 0.45, flake: '#ffffff', density: 0.35 }, eye: '#7c8888', tear: '#58b4e4' } },
  ],
  // --- Lo-Ki Caps: TiKey
  k52ba968f: [
    { name: 'OG', finish: { body: '#9e6a50', white: '#f6f4f2', slab: '#9a6448', eye: '#a0609c', shine: '#c8dcfc', mouth: '#34180f', tongue: '#ff5a34' } },
  ],
  // --- Mad Labs Keycaps: Visitor V2
  k4c2ab5ff: [
    { name: 'UAP', finish: { body: { c: '#34353a', matte: true }, head: '#6e6f75', eye: '#222327', glass: '#86878d' } },
    { name: 'EBE', finish: { body: { c: '#f2f2f0', matte: true }, head: '#4a4643', eye: '#f0f0ee', glass: '#8a847a' } },
  ],
  // --- Jelly Key: Dessert Boutique
  k326daf14: [
    { name: 'Blue Pop Soda', finish: { body: clear('#b4dce8', 0.45), drink: '#18a0dc', wall: clear('#24a0d8', 0.35), ice: clear('#54c0ec', 0.4), leaf: '#6cd63c', berry: '#5c62bc', crown: '#23264c' } },
    { name: 'Lilac Bubbles Soda', finish: { body: clear('#d0bce8', 0.45), drink: '#9c30cc', wall: clear('#a840d8', 0.35), ice: clear('#a07cdc', 0.4), leaf: '#68d248', berry: '#343a8c' } },
    { name: 'Red Velvet Cake', finish: { body: clear('#bcb8b8', 0.35), drink: '#c42034', cream: '#f4e8cc', dot: '#ec7484', cake: '#c42034', berry: '#2c3460' } },
    { name: 'Blueberry Smoothie', finish: { body: clear('#d4d4d6', 0.4), drink: { c: '#cc68b8', flake: '#e8a8e0', density: 0.12 }, leaf: '#70cc3c', berry: '#2c3a78', crown: '#1a2044' } },
  ],

  // --- Mad Labs Keycaps: Snitch V2
  k63eebd62: [
    { name: 'Tuxedo', finish: { body: { c: '#303036', matte: true }, eye: '#f2ece2', nose: '#fbf8f4', stitch: '#eae6e4', rope: '#d8d2d2', inner: '#1e1e22', mend: { c: '#2e2e34', matte: true }, slit: '#0e0e10' } },
  ],
  // --- Mastonon.kaps: Mugiwara
  k7f8a7645: [
    { name: 'Unreleased OEM', finish: { body: '#ecc84c', skull: '#eec468', socket: '#eabc5c', nose: '#6c4018', tooth: '#fbf0c4', gum: '#a47430', hat: '#f4d020', band: '#e42c1c' } },
    { name: 'Gilded', finish: { body: { c: '#d4d2ce', clear: 0.45 }, skull: metal('#d0a04c', '#fbe6a4', 0.3), socket: metal('#b88c44', '#f0d488', 0.2), nose: '#5e421c', tooth: { c: '#dcdcdc', clear: 0.2 }, gum: '#a8a4a0', hat: { c: '#e0deda', clear: 0.3 }, band: { c: '#d0ceca', clear: 0.35 } } },
  ],
  // --- Mastonon.kaps: Klassic Kustomz Blanks
  kd38a322: [
    { name: 'Ode to the 917', art: 'klassicgulf', finish: { body: metal('#84cce4') } },
  ],
  // --- Nork: Stella Witch
  k4cb92b5a: [
    { name: 'Hollow Violet', finish: { body: { c: '#5438b8', clear: 0.25 }, hat: { c: ['#7c50c0', '#4c48cc'], mix: 'marble', clear: 0.2 }, brim: { c: '#a07ccc', clear: 0.25 }, ear: '#8c60c0', hair: '#3c3cb0', skin: { c: ['#7480ec', '#5ca4e8', '#7488f0'], mix: 'marble', flake: '#a4fce0', density: 0.05 }, eye: '#c4f0f0', iris: '#2c1c78', line: '#1e1454', lip: '#8c58c8', tuft: { c: '#6440c4', clear: 0.15 }, brooch: '#3c40a8' } },
    { name: 'Cosmos', finish: { body: flaked('#242c58', '#9cb4e8', 0.08), hat: flaked('#262c48', '#a4b8e0', 0.08), brim: flaked('#34427c', '#b0c4f0', 0.08), ear: '#30364e', hair: '#2e3242', skin: flaked('#585a66', '#a8acb8', 0.12), eye: '#a4acc8', iris: '#141428', line: '#0c0c14', lip: '#3a3c48', tuft: flaked('#4c5060', '#ccd4e4', 0.08), brooch: '#343848' } },
  ],
  // --- Nork: Church
  k1448aaca: [
    { name: 'Terror', art: 'churchpatch', finish: { body: '#6c4c8c', head: '#4c2858', mark: '#1cb850', stripe: '#8c70cc', nose: '#5c3470', gem: '#64387c', rope: '#1cc04c', trim: '#1cb44c', mouth: '#1c1020', eye: '#1c6c3c', inner: '#2c1834' } },
    { name: 'Tsuyoi', art: 'churchpetal', finish: { body: '#28282c', head: '#dc2420', mark: '#c8c4d0', stripe: '#f4eef0', nose: '#c0bcc8', gem: '#e43c34', rope: '#9ca4b0', trim: '#303036', mouth: '#8c1418', eye: metal('#b4b4b4'), inner: '#a81814' } },
  ],
  // --- Phage Caps: Salvation
  kb6f4771e: [
    { name: 'Pious', finish: { body: { c: ['#f8f6fa', '#e6e4ec', '#fcfcfc'], mix: 'marble', flake: '#a49c84', density: 0.05 }, cross: flaked('#e0a818', '#f8d860', 0.3) } },
    { name: 'Purple Cap', finish: { body: flaked('#8cd0c4', '#c4f0e8', 0.12), cross: '#fbfcf8', star: '#54a89e' } },
  ],
  // --- Phage Caps: Oops Abomination
  k233b2c59: [
    { name: 'Late/Never', finish: { body: { c: '#e4648e', flake: '#fcd0e4', density: 0.08, clear: 0.15 }, star: '#fbf6f6', bar: '#fce4ea' } },
  ],
  // --- Resin Party: Horror v1
  k39b8ebf0: [
    { name: 'Sweet Tooth', finish: { body: '#f8c654', pit: '#cc8420', strap: '#f6c04c' } },
    { name: 'Plum', finish: { body: '#784890', pit: '#4a2860', strap: '#80509a' } },
  ],
  // --- Resin Party: Nope. Prototype
  kb9617b35: [
    { name: 'Hypersleep', finish: { body: '#b8acdc', ink: '#201830', scoop: { c: '#7050b8', matte: true }, edge: '#54c4a8' } },
  ],
  // --- shirouu.kaps: Nisagi
  k2bc5d633: [
    { name: 'Nisagi', finish: { body: '#dcacb0', hood: '#eeeadc', ear: '#d8a4a4', belly: '#f2efe4', muzzle: '#f0e4dc', blush: '#c07c80', pad: '#d49ca0', fleck: '#ecd8d2', flower: '#d8a4a0', mark: '#b06c6c' } },
    { name: 'Nisagi Spring (#IDONTMIND charity)', finish: { body: '#a4ccca', hood: '#f2e6d0', ear: '#a0ccd0', belly: '#f2ead8', muzzle: '#f2eedc', blush: '#e8b0ac', pad: '#e8b4b4', fleck: '#e8ecdc', flower: '#e0a49c', mark: '#ecf0e4' } },
  ],
  // --- shirouu.kaps: Animal Cube
  k9eb902c4: [
    { name: 'Seal Cube', finish: { body: '#f0e6e2', muzzle: '#b4b0b6', eye: '#1c1a1e', blush: '#ecc4c4', flipper: '#9c9698' } },
  ],
  // --- 1of1Keycaps: Blanks
  kee783e31: [
    { name: 'Swirl', art: 'blanksswirl', finish: { body: { c: '#6c3494', matte: true } } },
  ],

  // --- 1of1Keycaps: Commission
  k6c51890b: [
    { name: 'Megalodon', finish: { body: { c: ['#1c58ac', '#2874d8', '#1a4c98'], mix: 'marble', metal: true, flake: '#5c9cf0', density: 0.03 }, jaw: '#dcd8d6', tooth: '#f6f4f0', maw: '#7a1c2c', eye: '#d2e6b0', pupil: '#1e2a20' } },
  ],

  // --- ALMONDcaps: Cup Keyke
  k9fa3f01e: [
    { name: 'Master', finish: { body: '#cfa284', icing: '#dcb294', eye: '#d2a688', cup: '#dcb89c' } },
    { name: '(unknown)', finish: { body: '#3e7ca8', icing: '#fa6872', eye: '#ccd6e0', cup: '#f4f2ea' } },
  ],

  // --- ALMONDcaps: Fly High
  kd830755b: [
    { name: 'Master', finish: { body: '#c4b0a2' } },
    { name: '(unknown)', finish: { body: '#ece6dc', ruff: '#8a7078', brow: '#a8949c', eye: '#30262a', beak: '#221c20', leaf: '#34a058', foot: '#6c5660' } },
  ],

  // --- Atelier Rng: Freaky Clown
  kd353f7cb: [
    { name: 'Circus', finish: { body: '#d89470', hair: '#d4241c', suit: '#1476dc', ruff: '#fcb42c', lip: '#dc2420', tooth: '#ecd08c', nose: '#cc2820', eye: '#f8e41c', socket: '#2c1814' } },
  ],

  // --- Atelier Rng: Skulleater
  kd7360cc1: [
    { name: 'Slaughter', finish: { body: '#d02418', dome: '#f4701c', neck: '#c08c3c', claw: metal('#74602c'), tooth: '#ecc878', eye: '#fcc814', maw: { c: '#280c0c', matte: true } } },
  ],

  // --- Avocaps: AstroHux
  k38223df9: [
    { name: 'Andromeda', art: 'astrohuxgalaxy', finish: { body: '#2c3538', rim: { c: '#e4f08c', glow: '#d8f070' }, glass: '#262c2c', bean: '#e4dcd0', ear: clear('#4c5c60', 0.4) } },
  ],

  // --- Avocaps: Shibum
  k89b1dca9: [
    { name: 'Toffee', finish: { body: { c: ['#f6f2dc', '#e4eecc', '#f6ecd4'], mix: 'marble', scale: 0.8, clear: 0.2 }, fur: '#d0905c', bun: '#f8dca0', tail: '#fcf4e4', swirl: '#eca42c', pad: '#201c1c' } },
  ],

  // --- Bhomass Caps: Frugge
  kb5118ff0: [
    { name: 'Fall in the Swamp', finish: { body: '#ee8e28', frog: '#8a885c', eye: '#ece6d4' } },
  ],

  // --- Bhomass Caps: Raw ehg
  k6026a9ca: [
    { name: 'Unnamed 1', art: 'rawehgpatina', finish: { body: metal('#ac7a58'), yolk: metal('#bc8860') } },
    { name: 'Unnamed 2', finish: { body: { c: ['#e88ca0', '#c47898', '#4c6080', '#2c5068'], mix: 'fade', axis: 'x', clear: 0.3 }, yolk: { c: ['#f09cac', '#e088a4', '#7c6c90'], mix: 'fade', axis: 'x', clear: 0.3 } } },
  ],

  // --- Clackeys: Hoots
  k22a7912b: [
    { name: 'Blue', finish: { body: '#1c74ac', eye: '#c8d6da', pupil: '#4c565a', claw: '#e4dcc0', log: '#76665a' } },
  ],
};
