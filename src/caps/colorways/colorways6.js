// Colorways matched by eye to archive photos, for the sculpts in models10.js and
// models11.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });

export const MATCHED6 = {
  // --- Bro Caps: BroBot
  k4ec18040: [
    { name: 'Silver w/ Red Eyes', finish: { body: metal('#5c6470', '#a4acb8', 0.2), eye: '#e8281c' } },
    { name: 'White Rhino', finish: { body: '#e4e4e2', eye: '#ec4c1c' } },
    { name: 'Eraser Pink', finish: { body: '#dc5c6c', eye: '#dc5c6c' } },
    { name: 'Bronze', finish: { body: metal('#4c3028'), eye: metal('#4c3028') } },
    { name: 'Green w/ Red Eyes', finish: { body: '#144434', eye: '#e8281c' } },
  ],

  // --- Dreadkeys: Dread
  k224dcbfa: [
    { name: 'Ignorance Is Bliss', finish: { body: { c: '#d81cac', clear: 0.5, flake: '#f48ce0', density: 0.3 }, eye: '#ece4ec', drip: WHITE } },
    { name: 'Sour Cherry', finish: { body: { c: '#4c1410', clear: 0.35, flake: '#a83c30', density: 0.16 }, eye: WHITE, drip: WHITE } },
    { name: 'Colorblind - Purple', finish: { body: '#c83c24', top: '#8c5ca8', eye: '#3ca474', drip: '#ecc82c' } },
    { name: 'Warpaint Pink - HGSP1', art: 'warpink', finish: { body: '#ec4c98', eye: '#f0dce4', drip: '#d83c84' } },
    { name: 'Fire and Brimstone - HGSP1', finish: { body: { c: '#e04410', clear: 0.6 }, eye: { c: '#b02c08', clear: 0.4 }, drip: { c: '#e8541c', clear: 0.5 } } },
  ],

  // --- Just Another Keymaker: Noodle
  k194f64b1: [
    { name: 'Green Scaly', finish: { body: { c: '#17191f', flake: '#1cb47c', density: 0.4 }, tip: { c: '#17191f', flake: '#2c6cc8', density: 0.4 }, eye: '#0e0e12' } },
    { name: 'Red Scaly', finish: { body: { c: ['#8c2c14', '#241a1c', '#241a1c', '#241a1c'], mix: 'fade', flake: '#ec5c24', density: 0.4 }, tip: { c: '#241a1c', flake: '#ec5c24', density: 0.4 }, eye: '#0e0e12' } },
    { name: 'ROYGBV (Red)', finish: { body: '#dc1c34', tip: '#f06c94', eye: BLACK } },
    { name: 'Peppermint Swirl', art: 'peppermint', finish: { body: '#f2eeea', tip: '#d82c30', eye: BLACK } },
    { name: 'Big Red', finish: { body: { c: '#d8243c', flake: '#f8d0d4', density: 0.3 }, eye: BLACK } },
  ],

  // --- Nubbinator: Dolly
  k56d7bed4: [
    { name: 'Master', finish: { body: '#a49484', mouth: '#4c4034' } },
    { name: 'Mint Chocolate Chip B-Stock', finish: { body: '#5cbc98', face: '#6c4434', horn: '#e05c98', eye: '#dcd8b8', tooth: '#5cbc98' } },
    { name: 'Miami Mint', finish: { body: '#1c84a4', face: '#c8e8d4', horn: '#bce4cc', eye: '#e050a8', tooth: '#c8e8d4', mouth: '#5c8c80' } },
    { name: 'Toxic Question', finish: { body: '#b0dc3c', face: '#3c4050', horn: '#3c4050', eye: '#22242c', nose: '#3c4050', tooth: '#4c5264', mouth: '#16171c' } },
    { name: "Topre - Montana Gold CMY Second Freebie So I Didn't Come Up With A Formal Name For It Black", finish: { body: { c: ['#46384a', '#3c443c', '#8c9c34'], mix: 'fade', clear: 0.2 }, face: '#463c48', horn: '#a8b82c', ear: '#5c6c34', eye: '#5c5c48', tooth: '#8c7c74', mouth: '#1c161a' } },
  ],

  // --- Aero Keys: Aerophant
  k37680a22: [
    { name: 'White on Black', finish: { body: '#2c2c34', tusk: WHITE } },
    { name: 'Iron Blue', finish: { body: '#1c3c54', tusk: WHITE } },
    { name: 'Gummy Purple', finish: { body: { c: '#9c6474', clear: 0.4 }, tusk: { c: '#a87080', clear: 0.4 } } },
    { name: 'Midnight Blue (Ko Caps)', seed: 4, finish: { body: marble('#3c3080', '#3c3080', '#44388c', '#b89c4c'), eye: '#a83440', tusk: '#c8a84c' } },
    { name: 'Black Marble (Ko Caps)', finish: { body: marble('#1e1f24', '#1e1f24', '#2c2e34', '#8c8874'), tusk: '#8c7440' } },
  ],

  // --- Destroyer Caps: Boofus Grimm
  k196c1f1b: [
    { name: 'Cookie Fckr', finish: { body: '#ece4e0', tip: '#e4d88c', rim: '#f0eae8', eye: { c: ['#f4f0f0', '#f4f0f0', '#16161a'], mix: 'spots', scale: 6 } } },
    { name: 'Soviet Clone Tub (CKC)', finish: { body: marble('#dcd8d4', '#dcd8d4', '#8c8c8c', '#3c3c3e'), rim: '#1c1c1e', eye: '#a4a6a8' } },
    { name: 'Irish Side Twink', finish: { body: { c: ['#1c5c5c', '#b8a0b8', '#b8a0b8', '#a8b0c8'], mix: 'fade', clear: 0.5, flake: '#f0b8c8', density: 0.2 }, tip: '#0c5c54', rim: { c: '#c4b0c8', clear: 0.5 }, eye: '#0c3c3c' } },
    { name: 'Arqbust', finish: { body: { c: '#ece8c0', glow: '#a8f0a0' }, rim: '#b01418', eye: { c: '#f0eccc', glow: '#a8f0a0' } } },
    { name: 'Lift Off!', finish: { body: { c: ['#b08434', '#8c5c3c', '#5c3448', '#3c2c48'], mix: 'fade' }, tip: '#3c2c44', rim: '#4c2c30', eye: '#5c5c2c' } },
  ],

  // --- Kaphaus: Krab
  k6840c8ae: [
    { name: 'Chief', finish: { body: '#c81c2c', eye: BLACK } },
    { name: 'Blueberry Liger', finish: { body: marble('#2c74c4', '#2c74c4', '#d8ccb0', '#1c4c94'), eye: '#5c2c9c' } },
    { name: 'P.C.P. (Purple)', finish: { body: { c: '#6c5cc8', clear: 0.4 }, eye: '#121016' } },
    { name: 'Snow Liger', finish: { body: marble('#3c8cd0', '#5c9cd8', '#e4ecf4', '#2c7cc4'), eye: WHITE } },
    { name: 'Cybergoth Red', finish: { body: metal('#2a2c30'), eye: '#e0343c' } },
  ],

  // --- Lividity: Dwight
  k86b89bea: [
    { name: 'Master', finish: { body: '#a47c6c' } },
    { name: 'Dire Wolf', finish: { body: '#8c8c90', face: '#b4b4b8' } },
    { name: 'Strange Ways', finish: { body: { c: ['#a05c98', '#d8a0c8', '#6c3470', '#a05c98'], mix: 'marble', clear: 0.3, flake: '#f0c4e8', density: 0.2 } } },
    { name: 'Eternal', art: 'eternaldots', finish: { body: { c: '#3c1c8c', flake: '#7c5cd0', density: 0.2 } } },
    { name: 'Miami’s Vice', art: 'miamiclouds', finish: { body: '#c044a4', face: '#1c6cc8', eye: '#1858b0' } },
  ],

  // --- Sludgekidd: Bheezleboi
  k8e98102a: [
    { name: 'Valentine', finish: { body: '#a01c38', horn: '#f0e8e4', brow: '#b8203c', eye: '#e08c94', gum: '#e87c94', tongue: '#ec98ac', stud: '#e8a8b0' } },
    { name: 'Blood Alter', finish: { body: '#26262a', horn: '#2c2c30', brow: '#8c3428', eye: '#1c1c20', gum: '#8c3428', tooth: '#7c2c24', tusk: '#8c3428', tongue: '#34343a', stud: '#2c2c30' } },
    { name: 'PinkFayde Boi (Purple to Pink)', finish: { body: '#1c1c3c', horn: '#f0ece8', brow: '#dc6c94', eye: '#4cb878', gum: '#dc6c94', tongue: '#e07ca0' } },
    { name: 'Blueguy (unreleased)', finish: { body: { c: ['#1c2c5c', '#2c8cc0'], mix: 'fade' }, horn: '#ece4d8', brow: '#8cc4dc', eye: '#e8e4dc', gum: '#c82c34', tooth: '#d8d0c4', tongue: '#c82c34' } },
    { name: 'Bloodsucker', finish: { body: BLACK, horn: '#a49c90', brow: '#26242a', eye: '#d8d0c8', gum: '#c01c24', tooth: '#b8b0a8', tusk: '#ece8e0', tongue: '#2c1c20', stud: '#8c1c24' } },
  ],

  // --- Jelly Key: Octopian
  kdb706829: [
    { name: 'Americana', art: 'octoamericana', finish: { body: '#2468b8', face: '#f0dccc', eye: '#1c1c2c', lip: '#f0ddcc', mouth: '#a81c24', tongue: '#2c5cb4', arm: { c: ['#2468b8', '#c8303c', '#2468b8'], mix: 'marble' }, cup: '#f4eeea' } },
    { name: 'Bloodbath', art: 'octobloodbath', finish: { body: '#6c1c1c', face: '#f0e0dc', eye: '#1c1c20', lip: '#d8441c', mouth: '#1c8c84', tooth: { c: ['#ec8c2c', '#e8c02c', '#d8342c'], mix: 'marble', scale: 3 }, tongue: '#5cc8c0', arm: '#a8382c', cup: '#7cd4cc' } },
    { name: 'Octopian - Red Rubicon', art: 'octorubicon', finish: { body: '#b01c24', face: '#f0ece8', eye: '#1c1418', lip: '#ece4e0', mouth: '#8c1420', tongue: '#c8242c', arm: '#b8202c', cup: '#ecd8d4' } },
    { name: 'Octopian - Vio Pink', art: 'octovio', finish: { body: '#a82c3c', face: '#7cc4d0', eye: '#2c1c40', lip: '#7cc4d0', mouth: '#c83c5c', tongue: '#e06c84', arm: { c: ['#2c6c9c', '#6c4c9c', '#2c4c7c'], mix: 'marble' }, cup: '#8cc0dc' } },
    { name: 'Octopian - Orange Ghoul', art: 'octoghoul', finish: { body: '#1c2450', face: '#e0b4b0', eye: '#1c1a20', lip: '#e87c2c', mouth: '#ec7c24', tooth: '#e8c8c0', tongue: '#ec7c24', arm: { c: ['#3cb83c', '#3cb83c', '#242c5c'], mix: 'marble' }, cup: '#5cd054' } },
  ],

  // --- SodieCaps: Fubsy
  kd1f10f76: [
    { name: 'OG Prototype', art: 'sealspots', finish: { body: '#8c8c88', eye: BLACK } },
    { name: '[GMK Copper]', art: 'copperpatch', finish: { body: '#5cacac', muzzle: metal('#8c4c34'), eye: metal('#8c4c34') } },
    { name: '#BLACKLIVESMATTER', finish: { body: metal('#3c4048'), eye: metal('#2c3038') } },
    { name: 'Paleblood Sky', finish: { body: { c: ['#241828', '#c8a8c4', '#8c4c78', '#d8c8d8'], mix: 'marble', flake: '#f4e8f4', density: 0.3 }, muzzle: '#7c6470', eye: '#ec6c3c' } },
    { name: 'Black Friday 2025', finish: { body: BLACK, eye: '#121114' } },
  ],

  // --- Soom Caps: Soomblank
  k5d145184: [
    { name: 'Catisan Collector', finish: { body: '#3c3c40', line: '#1c1620', cat: { c: ['#a83c8c', '#c8486c', '#e86c2c', '#ec8424'], mix: 'fade', axis: 'y' } } },
    { name: 'Babe the Blue Cat', finish: { body: '#4c34b4', line: '#3c6cc8', cat: '#7cb8e8', ink: '#4c88cc' } },
    { name: 'Blue Fancier', finish: { body: '#26262a', line: '#b8a0dc', cat: '#8c8c94', ink: '#e87c34' } },
    { name: 'Fire Panda', art: 'firepanda', finish: { body: '#c8bcb0', line: '#242c4c', cat: '#c04c28', ink: '#1c1c28' } },
    { name: 'Cyan Meowgenta Yellow', finish: { body: BLACK, line: '#8c3cc0', cat: { c: ['#ecd040', '#f0b848', '#e85c98', '#2cb0a8', '#1ca4a4'], mix: 'fade', axis: 'y' }, ink: WHITE } },
  ],

  // --- Fraktal Kaps: Dragonscale Gamer Sets
  k74ced37d: [
    { name: 'Holy CR*P!', art: 'crp', finish: { body: '#a8a898' } },
    { name: 'Red Alert*', art: 'redalertcamo', finish: { body: '#dcdcdc' } },
    { name: 'Copper Topper*', finish: { body: { c: ['#6c3428', '#6c3428', '#8c6c70', '#b0d0dc'], mix: 'fade' }, scale: '#3ca8c8' } },
    { name: 'Fire*', art: 'flamefront', finish: { body: '#ece8e4' } },
    { name: 'Snowdrift*', finish: { body: { c: '#dce4e4', flake: '#ffffff', density: 0.14 } } },
  ],

  // --- MelonKeys: SS DM
  k82484cf2: [
    { name: 'Obito', art: 'obito', finish: { body: '#2c2850', swirl: '#d8c8b0', band: '#17161a', hair: '#7c644c', eye: '#d02c34', mask: '#241f44', vent: '#b0a898' } },
    { name: 'Kiwi', finish: { body: '#1c9c7c', swirl: '#8c9490', band: '#b8bcb8', hair: '#6c3ca8', eye: '#c82438', mask: '#1a1a1e', vent: '#2ca070' } },
    { name: 'Calculated', art: 'tricolour', finish: { body: { c: '#1c3430', flake: '#d8a43c', density: 0.05 }, swirl: '#1c242c', band: '#2494bc', hair: '#26242c', eye: '#2c9c5c', mask: '#c4283c', vent: '#1c1c22' } },
    { name: 'Inuyasha', finish: { body: '#b82420', swirl: '#c83428', band: '#b0201c', hair: '#c8ccd0', eye: '#d8a43c', mask: '#c02824', vent: '#ece4dc' } },
    { name: 'Asuna', finish: { body: '#ece4e0', swirl: '#c81c28', band: '#c81c28', hair: '#ec7c34', eye: '#4c4448', mask: '#c81c28', vent: '#e4e0dc' } },
  ],

  // --- Rubrehose: Acid Wolf
  kaefeb800: [
    { name: 'Acid Wolf', finish: { body: '#1c1a3c', fur: '#ece8d8', mask: '#1a1834', eye: '#ece8d8', ink: '#1a1834', muzzle: '#ec8c84', nose: '#f0c81c', tooth: '#f0ecdc', jaw: '#1c1a3c' } },
    { name: 'Dolice in Wonderland', finish: { body: '#6c7cb8', mask: '#1c1c2c', eye: '#c0b4e4', ink: '#2c2440', nose: '#ec7cc4', tooth: '#c4c0d8', jaw: '#5c5c84' } },
    { name: 'Bloody Black Sheep', finish: { body: BLACK, fur: '#ece6d6', eye: '#17161a', ink: '#ece8dc', muzzle: '#1f1e22', nose: '#ece8dc', tooth: '#ece8dc', jaw: '#a01c24' } },
    { name: 'Altered', finish: { body: '#1c2430', fur: '#243248', mask: '#17191f', eye: '#17191f', ink: '#f0ece4', nose: '#d83c34', tooth: '#d85c4c', jaw: '#243c64' } },
    { name: 'Gold Digger', finish: { body: { c: ['#ece8e4', '#ece8e4', '#1d1c20', '#1d1c20'], mix: 'fade' }, fur: { c: ['#ece8e4', '#ece8e4', '#1d1c20', '#1d1c20'], mix: 'fade' }, mask: BLACK, eye: '#1a191d', ink: metal('#a8843c'), muzzle: BLACK, nose: metal('#8c6c2c'), tooth: metal('#8c6c2c'), jaw: '#ece8e4' } },
  ],

  // --- haoN: Slain
  k950cd3c8: [
    { name: 'Noth', finish: { body: metal('#5c3c7c'), plate: metal('#4c306c'), snout: '#7c74c8', eye: '#4c1424', socket: '#c8303c', horn: '#e4d88c', tooth: '#c8a864', gum: '#d8502c' } },
    { name: 'Salamence', finish: { body: '#3c6474', plate: { c: ['#8c2434', '#8c2434', '#c8bc9c'], mix: 'marble' }, snout: '#447080', eye: '#1c2024', socket: '#1c3038', horn: '#3c6474', tooth: '#c8bc94', gum: '#c88c84' } },
    { name: 'Black Skull', finish: { body: '#a8a8a0', plate: '#6c2444', snout: '#a8a8a0', eye: '#d01c34', socket: '#6c2c74', horn: '#26262e', tooth: '#2c2c38', gum: '#9c84ac' } },
    { name: 'Ekzykes', finish: { body: '#e8e0d0', plate: { c: ['#e8e0d0', '#e8e0d0', '#e88c8c'], mix: 'marble' }, eye: '#c81c2c', socket: '#e0c8b8', horn: '#ece4d4', tooth: '#e8e0d0', gum: '#dc5c64' } },
    { name: 'Hunter', finish: { body: metal('#2c2c30'), plate: '#b8242c', snout: '#b8242c', eye: '#8c1c24', socket: '#7c1820', horn: '#ece4b4', tooth: '#ece4b4', gum: '#b8342c' } },
  ],

  // --- KBK-KWK: Konspire
  k8c4d3181: [
    { name: 'Proto Gray', finish: { body: '#7c7c8c' } },
    { name: 'Vader Red', finish: { body: { c: '#7c0c14', clear: 0.35 } } },
    { name: 'Little Red', finish: { body: '#9c1c2c', face: '#b07860', eye: WHITE, hair: '#5c2c24' } },
    { name: 'Bloodr Scotch', finish: { body: { c: '#a8782c', clear: 0.3 }, eye: '#6c2c1c' } },
    { name: 'Possessed Pink', finish: { body: '#e07c88', eye: '#ece4cc' } },
  ],

  // --- KeyForge: Mulder v3
  kf01fd9d1: [
    { name: 'Oxytocin', finish: { body: '#4c2420', skull: '#2c8cc8' } },
    { name: 'Blue Diesel', finish: { body: '#14645c', skull: '#a8d4c8' } },
    { name: 'Bone Spectre', finish: { body: '#c8c4d4', socket: '#8c889c' } },
    { name: 'Diet Laser', finish: { body: { c: '#4c1c7c', flake: '#a45ce0', density: 0.2 }, skull: '#e83ca4', socket: '#2c1048' } },
    { name: 'Dark Knight', finish: { body: '#1c1e28', socket: '#0e0f14' } },
  ],

  // --- Maison of the West: La Rosa
  k66faf305: [
    { name: 'Violette', finish: { body: { c: '#8c1444', clear: 0.45 }, rose: '#c870a8', leaf: '#1c7c74' } },
    { name: 'Enchanted (Regular)', finish: { body: { c: '#7cb8dc', clear: 0.5 }, rose: '#ec6c8c', leaf: '#3cc8b0' } },
    { name: 'Passing Notes', art: 'passingnotes', finish: { body: '#e8ece8', rose: '#a01c24', leaf: '#1c5c3c' } },
    { name: 'Winter’s Breath (Polished)', finish: { body: { c: '#e0e8f0', clear: 0.4 }, rose: '#4c9cdc', leaf: '#a8d4e0' } },
    { name: 'Diamond', finish: { body: '#a4a4a4', rose: { c: '#b4b4b8', metal: true, flake: '#ffffff', density: 0.5 }, leaf: '#1c7c54' } },
  ],

  // --- Suited Up Keycaps: Keybuto III
  k35edabb2: [
    { name: 'Proto', finish: { body: '#e8601c', gem: WHITE, mouth: '#9c3408', tooth: '#e8601c' } },
    { name: 'C.F.R.P. (re-configured)', finish: { body: metal('#3c3c44'), gem: WHITE, mouth: '#17171c', tooth: '#dcdce0' } },
    { name: 'Red Friday', finish: { body: BLACK, crest: '#a01c1c', gem: '#e8a03c', face: '#a01c1c', mouth: '#1c0c10', tooth: '#d8c0a0', tongue: '#ecb44c' } },
    { name: 'Night Compass', finish: { body: BLACK, gem: WHITE, mouth: '#ece8e4', tooth: '#2c2b30', tongue: '#26252a' } },
    { name: 'Fire Starter', art: 'tealplates', finish: { body: '#ec7c1c', gem: '#f0b45c', mouth: '#a84c10', tooth: '#f0a04c', tongue: '#f0b860' } },
  ],

  // --- Artkey: Logo v2
  k3100e7df: [
    { name: 'Halendor', art: 'halendor', finish: { body: '#1c1830', ridge: '#2c2450' } },
    { name: 'Blood Ronin', art: 'bloodronin', finish: { body: '#17131a' } },
    { name: 'Pink Quartz', finish: { body: { c: '#e88478', clear: 0.4 }, ridge: { c: '#f0a89c', clear: 0.4 } } },
    { name: 'Predator', art: 'predator', finish: { body: '#3c6c5c' } },
    { name: 'Breddy Good', finish: { body: '#5c0c1c', ridge: { c: '#b81c2c', clear: 0.35 } } },
  ],

  // --- Booper-Omniclectic: Fang
  k988ff218: [
    { name: 'First Cast - NFS', finish: { body: '#c81c2c', scale: { c: '#b8241c', flake: '#e8b05c', density: 0.45 }, eye: '#a8c89c', iris: '#5c9c64', mouth: '#d8a090', cloud: '#ccd8e4' } },
    { name: 'Floam', finish: { body: '#6cd4b0', scale: '#5cc4a0', eye: '#e8e06c', iris: '#ece488', pupil: '#ece488', mouth: '#d898d0', cloud: '#ece8d8' } },
    { name: 'Cosmos', finish: { body: { c: '#2c2850', flake: '#dcb868', density: 0.18 }, scale: { c: '#2c2850', flake: '#dcb868', density: 0.5 }, eye: { c: '#b8c8e0', clear: 0.5, flake: '#8cf0d0', density: 0.4 }, pupil: { c: '#b8c8e0', clear: 0.5, flake: '#8cf0d0', density: 0.4 }, mouth: '#6c4c8c', cloud: { c: '#3c3468', flake: '#dcb868', density: 0.2 } } },
    { name: 'Keycon 2025 DC', art: 'redstars', finish: { body: '#d8d4cc', eye: '#f0ece8', mouth: '#8c1828', paw: '#8c1c30' } },
    { name: 'Magmaw', finish: { body: '#5c1c1c', scale: '#e09c34', eye: '#1c1c14', iris: { c: ['#b8c83c', '#5c9c34'], mix: 'marble', scale: 4 }, mouth: '#d89c5c', cloud: { c: ['#e88c1c', '#e88c1c', '#2c1c20'], mix: 'marble' } } },
  ],

  // --- Macher Studio: Clay Floral Buds
  k1db304eb: [
    { name: 'Comfy Buds', finish: { body: WHITE, big: '#e87468', mid: '#f0c49c', small: '#d8443c', leaf: '#26262a', berry: '#f0dcc8', bud: '#d8443c' } },
    { name: 'Black & White', finish: { body: '#ececf0', big: '#f2f0ee', mid: '#ece8e8', small: '#232226', leaf: '#232226', berry: '#232226', bud: '#f0eeec' } },
    { name: 'Golden Buds', finish: { body: WHITE, big: '#ecc81c', mid: '#5c7c3c', small: '#e0b01c', leaf: '#1c3c34', berry: '#232428', bud: '#b8d03c' } },
    { name: 'Botanical: Classic', finish: { body: '#ece8e4', big: '#b8ccd0', mid: '#5c8c84', small: '#1c4440', leaf: '#4c7c74', berry: '#1c4440', bud: '#b8ccd0' } },
    { name: 'Goldfinch', finish: { body: '#ecebf0', big: '#ece4d4', mid: '#ecdcb4', small: '#c8a45c', leaf: '#b89c64', berry: '#c8a45c', bud: '#ece0cc' } },
  ],

  // --- ProjectKey: Space Skull v2
  k1ade4633: [
    { name: 'Hyperfuse', finish: { body: { c: '#3cb8e0', clear: 0.25 }, skull: { c: '#5c34c0', clear: 0.4 }, eye: '#1c1038' } },
    { name: 'CherryBlossom', finish: { body: '#ec9cb0', skull: { c: '#f0d4dc', clear: 0.45 }, eye: '#b85c74' } },
    { name: 'Black Knight', finish: { body: metal('#3c4448'), skull: metal('#5c6c74') } },
    { name: 'Rose Gold', finish: { body: metal('#2a2c2e'), skull: metal('#b89484') } },
    { name: 'Ice Cube', finish: { body: { c: '#c8ccd4', clear: 0.75 }, eye: { c: '#8c94a4', clear: 0.5 } } },
  ],

  // --- Raw Studio: Omega
  k34388987: [
    { name: 'OG', finish: { body: '#a4a41c', eye: WHITE } },
    { name: 'Dark Pink', art: 'pinkdrip', finish: { body: '#1c1b1f', eye: '#e8788c' } },
    { name: 'Old School - Red', finish: { body: { c: '#c01c1c', clear: 0.6 }, eye: '#c85c48' } },
    { name: '4th of July (Bronze)', finish: { body: metal('#5c3424'), eye: metal('#a87c4c') } },
    { name: 'Hastur - Copper', finish: { body: metal('#7c4c2c'), eye: '#1c1a1c' } },
  ],

  // --- Resin Party: Blanks
  k385324ed: [
    { name: 'Fantasy Star Fillies', art: 'heartlet', finish: { body: { c: ['#a894c0', '#c0b0d4', '#a894c0', '#8c74b0'], mix: 'marble', clear: 0.55, flake: '#f0c8e8', density: 0.4 } } },
    { name: 'Icebreakers', finish: { body: { c: ['#6ca0bc', '#b8ccd8', '#dce0e8'], mix: 'fade', clear: 0.3, flake: '#3c84b8', density: 0.16 } } },
    { name: 'Classic Cherry', art: 'cherrytop', finish: { body: '#a48c80' } },
    { name: 'Pink Lemonade', art: 'lemonadetop', finish: { body: '#d0c4b4' } },
    { name: 'Just Blue', art: 'bluewave', finish: { body: { c: '#1c4c8c', flake: '#5c8cc4', density: 0.12 } } },
  ],

  // --- Ritual Master: Decaffeinated Watcher
  k8dfd75c6: [
    { name: 'April Fool', art: 'sadclown', finish: { body: '#c09468', lid: WHITE, eye: '#17141a' } },
    { name: 'Taste the Rainbow - Blue', finish: { body: { c: '#1c5cac', clear: 0.3, flake: '#5cb0f0', density: 0.5 }, lid: { c: '#1858a4', flake: '#5cb0f0', density: 0.4 }, eye: '#b8c83c' } },
    { name: 'Tired Totoro', art: 'totoro', finish: { body: '#4c4a4c', eye: '#c8c4c8' } },
    { name: 'Carboned (Inverted)', art: 'carboned', finish: { body: BLACK, eye: '#e8541c' } },
    { name: 'Nighteyes', finish: { body: { c: '#3c1444', clear: 0.45 }, lid: '#1c1424', eye: { c: '#a8d87c', glow: '#a8f07c' } } },
  ],

  // --- Rubrehose: Lucette
  kab488cae: [
    { name: 'OG', finish: { body: '#1c1c20', face: '#c0c4cc', eye: '#1a1a1e', star: '#f0f0f2', mouth: '#17161a', tongue: '#d84c70' } },
    { name: 'OG (1/1 Goldeneye Variant)', finish: { body: '#1c1c20', face: '#c0c0c4', eye: '#1a1a1e', star: metal('#d8a03c'), mouth: '#17161a', tongue: '#d88ca0' } },
    { name: 'Unreleased Olivia', finish: { body: '#c89890', face: '#d8d4cc', eye: '#f2f0ec', star: '#17161a', mouth: '#1c1a1e', tongue: '#ece8e4' } },
    { name: 'Billy the Puppet (Bloody Variant)', art: 'billy', finish: { body: BLACK, face: '#c8c8d0', eye: '#241418', star: '#d8505c', mouth: '#5c1c20', tongue: '#c85c5c', cheek: '#b8242c' } },
    { name: 'Nighttiming', finish: { body: { c: '#8c8494', clear: 0.6 }, face: '#1c2430', eye: '#2c4c8c', star: '#8cc8e8', mouth: '#14161c', tongue: '#a8884c' } },
  ],

  // --- Suited Up Keycaps: Hugo
  k51d1bc5a: [
    { name: 'Skyscape', finish: { body: '#2c4cb0', eye: '#d8543c', pupil: '#6c1c14' } },
    { name: 'Blacktoad', finish: { body: '#2c2c30', eye: '#26262a' } },
    { name: 'Blue Justice', finish: { body: '#1c2474', eye: WHITE } },
    { name: 'Firelord', finish: { body: { c: ['#d81c14', '#c01c14', '#1f1a1c', '#1f1a1c'], mix: 'fade', clear: 0.35 }, eye: '#ec5c1c', pupil: '#7c1c0c' } },
    { name: 'Faerie Fire', finish: { body: { c: '#e05c24', flake: '#f4a86c', density: 0.2 }, eye: '#d8a0c0' } },
  ],

  // --- Wildstory Caps: Ama
  k793d3b3e: [
    { name: 'Draw An Octopus (/2) Giveaway', finish: { body: '#8c74d0', face: '#3cc8a4', dot: '#3cc8a4' } },
    { name: 'Red', finish: { body: '#a81c20' } },
    { name: 'Red Geisha', finish: { body: '#c81c3c', eye: '#ece4dc' } },
    { name: 'Blackpink', seed: 5, finish: { body: marble('#e06ca0', '#e06ca0', '#e06ca0', '#1c1820') } },
    { name: 'Loraemon Blue', finish: { body: '#1c6cd0' } },
  ],

  // --- Nightcaps x Sludgekidd: Fughoul
  k10235b97: [
    { name: 'Patissier', finish: { body: '#ec9cc0', low: '#b49cc8', horn: '#ec9cc0', eye: { c: '#d8389c', clear: 0.4 }, tooth: '#dcf0e4', tongue: { c: '#d8389c', clear: 0.4, flake: '#f8c0e4', density: 0.3 }, mouth: '#8c6ca4' } },
    { name: 'Snowbrass Tower', finish: { body: '#d8c8d0', eye: metal('#8c6434'), tooth: metal('#5c5460'), tongue: metal('#7c5c34'), mouth: '#4c3c44' } },
    { name: 'Leap of Faith: Toxic Mossling', finish: { body: '#8cd87c', horn: marble('#1c4c4c', '#8cd8a4', '#1c4c4c'), eye: { c: '#b8f08c', glow: '#8cf07c' }, tooth: { c: '#1c7c3c', flake: '#5cdc7c', density: 0.5 }, tongue: { c: '#2c9cb0', flake: '#8cf0ec', density: 0.6 }, mouth: '#1c4c34' } },
    { name: 'Unit-01 v2', finish: { body: '#4c1c8c', eye: '#b8b468', tooth: '#2468c0', tongue: { c: '#8c7c1c', clear: 0.3, flake: '#e8dc6c', density: 0.3 }, mouth: '#1c1034' } },
    { name: 'Gold Dragon', finish: { body: metal('#8c6c2c'), horn: '#dcc8a4', eye: '#4c3c1c', tooth: '#ece4d0', tongue: '#a8603c', mouth: '#3c2414' } },
  ],

  // --- Nork: Nonekomata
  k73da4c74: [
    { name: 'Mystic Witch', finish: { body: '#3c3c3c', mark: '#ececec', ear: '#4c4c4c', eye: '#dcdcdc', nose: '#26262a', muzzle: '#a8a8a8', rope: '#dcdcdc' } },
    { name: 'Earth Tones', finish: { body: '#1c7c98', ear: '#8c4c24', mark: '#f0e4cc', eye: '#d8b45c', nose: '#8c4c24', muzzle: '#ecdcc0', rope: '#8c4c24', moon: '#e8dcc0' } },
    { name: 'Ace', art: 'tabby', finish: { body: '#a8a8a8', mark: '#8c8c90', eye: '#6c6c70', nose: '#5c5c60', muzzle: '#b4b4b4', rope: '#8c8c90' } },
    { name: 'BBC', art: 'whiteface', finish: { body: '#26262a', mark: '#26262a', eye: '#d8a82c', nose: '#e87c1c', muzzle: '#e8a08c', rope: '#1c1c20', moon: '#e87c1c' } },
    { name: 'Otlum', finish: { body: { c: '#c0e4f0', clear: 0.4 }, mark: '#2c2c8c', eye: '#7c3cb0', nose: '#2c1c5c', muzzle: { c: '#cce8f0', clear: 0.4 }, rope: metal('#b08c3c'), moon: '#2c2c8c' } },
  ],

  // --- Bro Caps: Erebus
  k82ecea10: [
    { name: 'Proto', finish: { body: '#c01410' } },
    { name: 'Seeing Green', finish: { body: '#4cc01c' } },
    { name: 'Bloodguard', finish: { body: '#211c1f', socket: '#c81c14' } },
    { name: 'Mint Chip', finish: { body: '#3c4044', skull: '#5ccebc', socket: '#26363a' } },
    { name: 'Neon Nights', finish: { body: { c: ['#7c1c54', '#4c1c4c', '#2c1838'], mix: 'fade', clear: 0.4 }, skull: { c: '#6c1c4c', clear: 0.35 }, socket: '#d82c5c' } },
  ],

  // --- EzKeys: EzBook
  kd5dd5733: [
    { name: 'White on Black', finish: { body: BLACK, page: WHITE, corner: WHITE, stud: BLACK, ring: WHITE, glass: '#17161a', icon: WHITE, clasp: WHITE } },
    { name: 'Cobalt Blue', art: 'cobaltbolt', finish: { body: '#2c5cc0', page: '#ece4dc', corner: '#e04c58', stud: '#d89c2c', ring: '#d89c2c', clasp: '#d89c2c' } },
    { name: 'Mars Green', art: 'marsbolt', finish: { body: '#1c5c3c', page: '#c8d0c4', corner: '#a83c54', stud: '#1c4c34', ring: '#b8bcc4', clasp: '#a83c54' } },
    { name: 'Golden East', art: 'goldendollar', finish: { body: '#dc9c1c', page: WHITE, corner: WHITE, stud: '#8cc098', ring: '#ece8e4', clasp: '#8cc098' } },
    { name: 'Black Pink', art: 'blacklabel', finish: { body: '#232226', page: '#3c3a3e', corner: '#e87c8c', stud: '#232226', ring: '#e87c8c', clasp: '#e87c8c' } },
  ],

  // --- Fraktal Kaps: Zouwu (v2)
  k97def02f: [
    { name: 'Dry Tri', finish: { body: { c: ['#26262c', '#5c6c84', '#8ca0bc', '#8ca0bc'], mix: 'fade' }, brow: '#b0c0d4', eye: '#b82c3c', nose: '#26262c', mouth: '#1c1a20', gum: '#3c4454', tooth: '#e4e8ec', tongue: '#1c1b1f' } },
    { name: 'Black Ice', finish: { body: { c: '#dcdcdc', clear: 0.75 }, eye: { c: '#ececec', clear: 0.5 }, mouth: { c: '#a8a8ac', clear: 0.5 }, gum: { c: '#d0d0d4', clear: 0.6 }, tongue: { c: '#d8d8dc', clear: 0.7 } } },
    { name: 'Blackout*', finish: { body: '#1f2026', eye: '#1c1c22', mouth: '#121216', gum: '#1c1c22', tongue: '#26272e' } },
    { name: 'Red Alert (White Tongue Variant)', finish: { body: '#b4b0ac', eye: '#c01c2c', nose: '#c01c2c', mouth: '#5c1c20', gum: '#c01c2c', tooth: '#f0ece6', tongue: '#ece8e4' } },
    { name: 'Prickle Pink*', finish: { body: { c: '#d8a8b4', clear: 0.5, flake: '#6c4cc0', density: 0.3 }, eye: '#8c5c8c', mouth: '#a8687c', gum: '#d08c9c', tongue: { c: '#d8a0b0', clear: 0.5, flake: '#6c4cc0', density: 0.3 } } },
  ],

  // --- Gothcaps: Cornelius
  k8e72fcc6: [
    { name: 'Bloody Valentine', finish: { body: { c: ['#e03c7c', '#d02c6c', '#ec8cb0'], mix: 'marble', clear: 0.2 }, crown: '#e8a4b8', socket: '#8c1c44', eye: '#e8a4b8', tooth: '#e4b0bc', mouth: '#7c1838' } },
    { name: 'Carbonelius (Ironbound Variant)', finish: { body: '#2c3464', crown: '#d87c34', socket: '#1c2040', eye: { c: '#3c9ce0', flake: '#a8f0e8', density: 0.4 }, tooth: '#5c6484' } },
    { name: 'Dark Knight', finish: { body: '#1c1e28', socket: '#111218', eye: { c: '#3cb8a8', flake: '#b8f08c', density: 0.4 } } },
    { name: 'Boba Redux (berry blue)', finish: { body: { c: ['#1ca8bc', '#1ca8bc', '#24b4b4', '#a8d43c'], mix: 'fade', axis: 'x' }, crown: '#1ca8bc', socket: '#148094', eye: '#148094', mouth: '#107080' } },
    { name: 'Night Flame (black onyx eyes)', finish: { body: { c: ['#3c2460', '#7c2c84', '#2c3478', '#3c2460'], mix: 'marble', clear: 0.3, flake: '#c88ce0', density: 0.14 }, crown: metal('#4c4a50'), socket: '#1c1230', eye: '#0e0d12', tooth: '#5c3c84' } },
  ],

  // --- Just Another Keymaker: Spooder v1
  k4663cfc7: [
    { name: 'Revision', finish: { body: '#a07850', eye: '#2c1c14' } },
    { name: "Purple Heart o' Gold", art: 'goldback', finish: { body: '#3c1c84', eye: metal('#c49c4c') } },
    { name: 'Corrupted Gold', finish: { body: { c: '#5c5438', metal: true, flake: '#1c1a14', density: 0.12 }, eye: '#0e0e10' } },
    { name: 'Blood Orange Radiance', finish: { body: '#e84c24', back: { c: '#e84c24', flake: '#f4d8a0', density: 0.6 }, eye: '#241014' } },
    { name: 'Green Seer', art: 'greenback', finish: { body: { c: '#241c50', flake: '#7c6cd0', density: 0.3 }, eye: '#3c8c4c' } },
  ],

  // --- Keycat: Tete
  k539f698d: [
    { name: 'Rainbow', art: 'rainbowscales', finish: { body: '#2c2c30', head: '#26262a', eye: '#c8d0e0', tail: '#3c3c44' } },
    { name: 'Purple-ish', finish: { body: '#c8c0ec', head: '#d0c8f0', nose: '#8c84d8', tail: '#ecd83c', belly: '#8c84d8' } },
    { name: 'Patina Copper', finish: { body: marble('#4c7c6c', '#5c8c7c', '#6c4430', '#4c7c6c'), head: marble('#4c6c5c', '#6c4430', '#5c8474') } },
    { name: 'Pink Granite', finish: { body: { c: '#b8688c', flake: '#ecc0d4', density: 0.5 }, head: '#5c5c60', nose: '#ece8e8', tail: '#6c6c70' } },
    { name: 'Pink Camo', finish: { body: { c: ['#ec6c6c', '#f4dcd8', '#f09c98', '#f4dcd8'], mix: 'marble' }, head: { c: ['#ec7c7c', '#f4dcd8'], mix: 'marble' }, belly: '#e87c7c' } },
  ],

  // --- KrakenKap: Cacodemon
  k2dd74f02: [
    { name: 'Original Red', finish: { body: '#c81c40', horn: '#dcecc4', eye: WHITE, iris: '#2c8c6c' } },
    { name: 'Taegeukgi (One-off Creator set)', art: 'taegeuk', finish: { body: BLACK, horn: '#d8382c', eye: '#26252a', iris: '#2458b8', tooth: WHITE } },
    { name: 'Laser', art: 'laserhorns', finish: { body: '#241c5c', horn: '#3cc0b4', eye: '#ece8f0', iris: '#dc3c54', tooth: '#5cb4e0' } },
    { name: 'Polarize', art: 'polarize', finish: { body: BLACK, horn: WHITE, eye: '#dcdad6', iris: '#5c5c60' } },
    { name: 'Aschente', finish: { body: '#4c248c', horn: { c: ['#ecc85c', '#f0dcb0', '#ecb0a8'], mix: 'fade', axis: 'y' }, eye: '#ece4d8', iris: '#8c2c34', tooth: '#ecd05c' } },
  ],

  // --- Bludgeoned Kaps: jAnus
  k3638de10: [
    { name: 'Sculpt', finish: { body: '#b07c64' } },
    { name: 'Blooded', art: 'rawpatches', finish: { body: '#34343c' } },
    { name: 'Redrum (with UV)', finish: { body: { c: ['#b01c34', '#5c1c8c', '#c82c4c', '#7c1c6c'], mix: 'marble', clear: 0.5 } } },
    { name: 'Mint Trip', finish: { body: '#a0c08c' } },
    { name: 'Cursed Gold', finish: { body: { c: ['#d8a81c', '#d8a81c', '#b88c2c'], mix: 'fade', clear: 0.4, flake: '#2c2414', density: 0.1 } } },
  ],
};
