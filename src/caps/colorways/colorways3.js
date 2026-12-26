// Colorways matched by eye to archive photos, for the sculpts in models4.js and
// models5.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';

export const MATCHED3 = {
  // --- Craftkey: Ahura
  ka887477e: [
    { name: 'Marist', finish: { body: '#1f5c40', wrap: '#b42820', trim: '#c8963c', knob: '#2f9a78', mane: '#ece4ea', brow: '#d8ccd4', face: '#ecc4b0' } },
    { name: 'Kahy', finish: { body: '#8ea0dc', wrap: '#9cacE4', trim: '#d8304c', knob: '#c8243c', mane: '#eeeaf0', brow: '#e0dce4', face: '#f0ccb8' } },
    { name: 'Kalash', finish: { body: '#cbb04c', wrap: '#84b8ac', trim: '#d8a83c', knob: '#d8b48c', mane: '#26222a', brow: '#26222a', face: '#eab48c' } },
    { name: 'Nerok', finish: { body: '#6a5c50', wrap: '#c8bcae', trim: '#b8342c', knob: '#d02c24', mane: '#dcd4cc', brow: '#3a3030', face: '#8a6450' } },
    { name: 'Static', finish: { body: '#29263a', wrap: '#2c283e', trim: '#d8245c', knob: '#d01c3c', mane: '#1f1d26', brow: '#1f1d26', face: '#eab8a4' } },
  ],
  // --- Fraktal Kaps
  k76e673f4: [
    { name: 'Kopper Kintsugi', seed: 4, finish: { body: { c: ['#3a9c94', '#3a9c94', '#b06a44', '#3a9c94', '#3a9c94'], mix: 'marble', scale: 1.5, flake: '#8cd0c4', density: 0.05 } } },
    { name: 'Pink Mist*', art: 'mouldspots', finish: { body: { c: '#ece6e2', clear: 0.4, flake: '#ffffff', density: 0.14 } } },
    { name: 'Miami Midnight*°', art: 'crossed', finish: { body: '#35322e' } },
    { name: 'CoBlue*', finish: { body: { c: '#1a62c0', flake: '#4c96ec', density: 0.12 } } },
    { name: 'LETITSNOW', art: 'scrawl', finish: { body: { c: '#d4e4ea', clear: 0.4, flake: '#ffffff', density: 0.2 } } },
  ],
  ka44f66d3: [
    { name: 'Treasure Island', art: 'xmarks', finish: { body: { c: '#d8ccbc', clear: 0.4 }, skull: { c: '#8a8c92', metal: true }, socket: '#3a3a40' } },
    { name: 'Spice is Life*', finish: { body: { c: '#c06a3c', clear: 0.4, flake: '#f0a468', density: 0.24 }, floor: { c: '#8c5238', flake: '#c88860', density: 0.1 }, skull: '#ece6de', socket: '#a89c90' } },
    { name: 'Red Alert', seed: 5, finish: { body: { c: ['#dcdce2', '#a8a8b0', '#dcdce2'], mix: 'marble', clear: 0.5 }, skull: '#c42030', socket: '#6a1420' } },
    { name: 'Embered Op(al)ulence', finish: { body: { c: '#1e1e20', clear: 0.3 }, floor: { c: '#1c2420', flake: '#3cb060', density: 0.14 }, skull: { c: '#a89a8c', flake: '#d8ccbc', density: 0.2 }, socket: '#3a342e' } },
    { name: 'Neon Nightlife', finish: { body: { c: ['#2a3c98', '#3c4cb0', '#24a89c'], mix: 'fade', clear: 0.6 }, floor: { c: ['#2a70b0', '#7a2c9c'], mix: 'fade', axis: 'x', clear: 0.5 }, skull: '#2cd0d8', socket: '#1a6a90' } },
  ],
  // --- KBK-KWK: Box Head
  k13532619: [
    { name: 'Master', art: 'thiswayup', finish: { body: { c: '#7c8c68', matte: true }, eye: '#a09a80' } },
    { name: 'BDSM Black', finish: { body: '#19181b' } },
    { name: 'Bastille Blue', finish: { body: '#24306a', eye: '#c4ccd8' } },
    { name: 'Blood Armor', finish: { body: { c: '#34181a', clear: 0.3, flake: '#b04028', density: 0.16 }, eye: '#8c1c20', lip: { c: '#3c2a20', flake: '#c07838', density: 0.2 } } },
    { name: 'Bloodr Scotch', finish: { body: '#c0802c', eye: '#6a2c38', lip: '#883c58' } },
  ],
  // --- Namong: Cookie
  k9c2fca07: [
    { name: 'Analog Dreams', finish: { body: '#f2ecb0', patch: '#7cc8d0', half: '#e898c8', bean: '#faf4ec', eye: '#a838b0', nose: '#f0b0a4', belly: '#6cb8c4', tuft: '#a848b0' } },
    { name: 'Sakura', finish: { body: '#f2dcd2', patch: '#4a4a60', half: '#c46a50', eye: '#3a3a48', nose: '#d07c60', belly: '#4a4a60', tuft: '#4a4a60' } },
    { name: 'Olivia R2', finish: { body: '#38372f', patch: '#eca48c', half: '#eca48c', eye: '#38383c', nose: '#e08c78', belly: '#e89c84', tuft: '#f0c4b4', bean: '#f4dcd4' } },
    { name: 'Lin Purple', finish: { body: '#3c3050', patch: '#6470d0', half: '#c07cd0', eye: '#2a2634', nose: '#3a3444', belly: '#ece4f0', tuft: '#8088d8', bean: '#e0a4dc' } },
    { name: 'Boneyard', finish: { body: '#35353a', patch: '#8c8c90', half: '#4c4c52', eye: '#26262a', nose: '#3a3a40', belly: '#ecebea', tuft: '#8c8c90', bean: '#eeecea' } },
  ],
  // --- Hunger Work Studio
  kf19ba6ba: [
    { name: 'Purple Haze', finish: { body: { c: '#6c2a96', clear: 0.3 }, skull: '#e8e4ea', trim: '#d03a30', visor: '#5a4c60', socket: '#5a2a78' } },
    { name: 'Breakfast Juice - Outdoors', finish: { body: { c: ['#f0a030', '#f0a030', '#a83c94'], mix: 'fade', axis: 'y', clear: 0.6 }, skull: { c: '#a44490', clear: 0.5 }, trim: { c: '#8c3c94', clear: 0.4 }, visor: { c: '#a85ca0', clear: 0.5 } } },
    { name: 'Escort Service', finish: { body: '#a0a84c', skull: '#aab254', trim: '#c4204c', visor: '#4a4a2c', socket: '#5c6028' } },
    { name: 'Sweet, Peppered Buffalo', finish: { body: '#d0602c', skull: '#3c3838', trim: '#c87c34', visor: '#e4d8d4', socket: '#1f1c1e' } },
    { name: 'Laser Fantastic', finish: { body: { c: ['#c03050', '#9c7080', '#c03050'], mix: 'marble', clear: 0.5 }, skull: { c: '#7c2c40', clear: 0.3 }, trim: { c: '#d02c44', clear: 0.4 }, visor: '#a0304c' } },
  ],
  k45c1f5e4: [
    { name: 'Proto', finish: { body: '#28303c', trunk: '#2a323e', skull: '#28303c', tooth: '#28303c', eye: '#1c222c', socket: '#1f262f' } },
    { name: 'Purple Froot', finish: { body: { c: '#8478c4', clear: 0.4 }, trunk: '#e8dccc', tooth: '#ece4d4', eye: '#3a1c78', socket: '#d8d0dc', tear: '#6a48d0' } },
    { name: 'Polar Ice', finish: { body: { c: ['#4cb4e0', '#7cc8e4', '#dcecf0'], mix: 'fade', clear: 0.6 }, trunk: '#ecedee', skull: { c: '#b8d8e4', clear: 0.5, flake: '#ffffff', density: 0.16 }, tooth: '#eef2f4', hand: '#4ca8dc', eye: '#1c5cc0', socket: '#7cbcd8' } },
    { name: 'Gold Digger', finish: { body: '#cfc4ac', trunk: '#8c8272', skull: '#968c7c', tooth: '#a89c88', hand: '#d8ceb8', eye: '#23211f', socket: '#5c5448', tear: '#b08a30' } },
    { name: '(HWS x Nightcaps)', finish: { body: { c: '#e4b8b8', clear: 0.6 }, trunk: '#4a4c50', skull: { c: ['#505862', '#a4aab0'], mix: 'marble', scale: 2 }, tooth: '#ecebe6', eye: '#d82c70', socket: '#2f343a' } },
  ],
  // --- MelonKeys: Dark Magician Girl
  k354328e6: [
    { name: 'Original', finish: { body: '#1f5cb8', helmet: '#2058b4', trim: '#e47a90', mane: '#ecc81c', eye: '#4ca47c', cheek: '#e4628c', flower: '#f09a2c', face: '#f0dcdc' } },
    { name: 'Mono', finish: { body: '#46484c', trim: '#2e3034', mane: { c: ['#4a4c50', '#e4e2dc', '#4a4c50'], mix: 'bands', axis: 'x', scale: 1.6 }, eye: '#e8e6e2', pupil: '#e8e6e2', cheek: '#ecebe6', flower: '#3a3c40', face: '#4c4e52', lip: '#ecebe6', glint: '#e8e6e2' } },
    { name: 'Luminescence', finish: { body: '#2f3438', helmet: '#2c3034', trim: '#23272a', mane: '#e4622c', eye: '#d8701c', cheek: '#a8c4bc', flower: '#2c3848', face: '#eedccc', lip: '#d8502c' } },
    { name: 'Kill la Kill', finish: { body: '#26283a', helmet: '#24222c', trim: '#d8302c', mane: { c: ['#2a3050', '#2a3050', '#d42c2c'], mix: 'fade', axis: 'x' }, eye: '#6c9cc4', cheek: '#ec9c94', flower: '#d42c2c', face: '#f0d0cc' } },
    { name: 'Sketch', finish: { body: { c: ['#ece8e0', '#26242a'], mix: 'bands', axis: 'z', scale: 2.4 }, helmet: '#ece8e0', trim: '#2a282e', mane: { c: ['#ece8e0', '#2a282e', '#ece8e0'], mix: 'bands', axis: 'x', scale: 2 }, eye: '#8c8a8c', cheek: '#ece8e0', flower: '#3a383c', face: '#ece6dc', lip: '#26242a' } },
  ],
  // --- Nightcaps
  k4f0cd78c: [
    { name: 'Fancy That', finish: { body: { c: '#1b1a22', flake: '#4a4a8c', density: 0.05 }, face: { c: '#20203a', flake: '#5a6ac0', density: 0.14 } } },
    { name: 'Blackstrand', art: 'darkstripes', finish: { body: '#c0202c', bean: '#c8303a' } },
    { name: 'June Blue', finish: { body: '#6aa4ec', face: { c: '#4a84d8', clear: 0.3 }, eye: '#7cacec' } },
    { name: 'Black Pepper', art: 'fan', finish: { body: '#45464a', face: '#6c6c70', ear: '#38393c', eye: '#1c1b1e', bean: '#5a5b60' } },
    { name: 'Black Cat', art: 'catface', finish: { body: '#242226', face: '#d8a888', ear: '#8c3448', eye: '#5cc0d8', lip: '#8c5444', bean: '#a84c68' } },
  ],
  k8bc59fc6: [
    { name: 'The April Fool Variant 1', finish: { body: '#2a2026', face: '#e8e4de', eye: '#1f1c22', lip: '#2c84c4', nose: '#d02428', trim: { c: ['#c42434', '#1f1c20'], mix: 'bands', axis: 'x', scale: 1.9 }, button: '#2c84c4', pad: '#2c3a48' } },
    { name: 'Minted Maypop', finish: { body: { c: '#7c5430', metal: true }, face: { c: '#6a4a4c', metal: true }, trim: { c: '#8c6238', metal: true } } },
    { name: 'Laserlight', finish: { body: '#30388c', face: { c: '#5a4c8c', flake: '#a07cc8', density: 0.16 }, trim: { c: ['#ec84a8', '#3cc0c0'], mix: 'bands', axis: 'y', scale: 1.1 }, button: '#30388c' } },
    { name: 'Coulrophobia (night four)', finish: { body: { c: ['#2a3440', '#4a5a6c'], mix: 'marble' }, face: '#8c98a4', eye: '#c8d8e8', lip: '#1c2028', nose: '#b0141c', trim: '#a4b4c4', button: '#c4ccd4', pad: '#38444f' } },
    { name: 'White Knight', finish: { body: { c: '#57534e', metal: true }, face: '#c8966c', eye: '#4c9464', lip: '#b07858', trim: { c: '#7a746c', metal: true }, button: '#b8b090' } },
  ],
  // --- Jelly Key: Zen Pond IV
  k5d62a629: [
    { name: 'Sakura Koromo / Cubic', finish: { body: { c: ['#f0a8b8', '#f4dce0', '#e86c90'], mix: 'marble', clear: 0.5 }, water: { c: '#5cc0b0', clear: 0.4 } } },
    { name: 'Sakura Koromo / SA 6.5u', finish: { body: { c: ['#f0a8b8', '#f4dce0', '#e86c90'], mix: 'marble', clear: 0.5 }, water: { c: '#5cc0b0', clear: 0.4 } } },
    { name: 'Sakura Koromo / Cherry 1.25u', seed: 3, finish: { body: { c: ['#f0a8b8', '#f4dce0', '#e04c78'], mix: 'marble', clear: 0.5 }, water: { c: '#48b8a8', clear: 0.4 } } },
    { name: 'Cherry Kohaku / Cherry 2.25u', seed: 2, finish: { body: { c: ['#d8a8d0', '#f0dce4', '#9c5cac'], mix: 'marble', clear: 0.5 }, water: { c: '#8c4c9c', clear: 0.4 } } },
    { name: 'Rose Showa / Cherry 2.75u', finish: { body: { c: ['#f0885c', '#e8a088', '#d83850'], mix: 'fade', clear: 0.5 }, water: { c: '#3c5478', clear: 0.3 }, foam: '#7c98b8' } },
  ],
  // --- SodieCaps: Crescent Cap v2
  k15e7bc46: [
    { name: 'Holy Moonlight', finish: { body: { c: '#187c90', clear: 0.5 }, moon: { c: '#c8b078', metal: true }, mark: '#48b8c0' } },
    { name: 'Red kintsugi', seed: 6, finish: { body: { c: ['#211f30', '#211f30', '#8c2840', '#211f30', '#211f30'], mix: 'marble', clear: 0.2 }, moon: { c: '#a86430', metal: true }, mark: { c: '#a82840', clear: 0.4 } } },
    { name: 'Bone Daddy', art: 'ribs', finish: { body: '#1d1c1f', moon: '#efece8', mark: '#e48434' } },
    { name: 'Icerind', seed: 2, finish: { body: { c: ['#e4e6e4', '#38505c', '#e4e6e4', '#e4e6e4'], mix: 'marble', scale: 2.4 }, moon: '#3c3c40', mark: '#ece4b0' } },
    { name: 'Black Friday 2025', finish: { body: '#1c1b1d', moon: '#1c1b1d' } },
  ],
  // --- Bro Caps: Gamersets
  k6201e6eb: [
    { name: 'Juicy Fruit Red', finish: { body: { c: '#a01418', clear: 0.6 } } },
    { name: 'Green Goblin', finish: { body: { c: ['#3a3420', '#4c5a24', '#5c7c2c'], mix: 'fade' }, tile: '#8ca05c' } },
    { name: 'Pink Camo', seed: 3, finish: { body: '#e8508c', tile: { c: ['#f0e4e8', '#ec5c98', '#c8306c', '#f4c4d8'], mix: 'marble', scale: 1.6 } } },
    { name: 'Shrouded Night', finish: { body: { c: '#3c1c70', flake: '#6c4cac', density: 0.04 } } },
    { name: 'Snowmando', seed: 5, finish: { body: { c: ['#eceeee', '#eceeee', '#a4a8a8'], mix: 'marble', scale: 1.3 }, tile: { c: ['#eceeee', '#e4e6e6', '#a8acac', '#3c3e40'], mix: 'marble', scale: 1.4 } } },
  ],
  // --- Glyco Caps: Drip v1
  k70da993c: [
    { name: 'BLM (Debut Sale)', finish: { body: { c: '#29282b', matte: true } } },
    { name: 'WE ALL BLEED THE SAME II (Toxic Variant)', finish: { body: { c: ['#a82020', '#c03028'], mix: 'fade', clear: 0.3 }, trim: '#8c1418' } },
    { name: 'Blue Dreams', seed: 2, finish: { body: { c: ['#74407c', '#a87090', '#8c4c8c'], mix: 'marble' }, trim: '#6cb0e8' } },
    { name: 'Precious Blues (Silver)', finish: { body: { c: '#a4a2a4', metal: true }, trim: '#58a0b8' } },
    { name: 'Antique Copper (Deconstructed Drip)', seed: 3, finish: { body: { c: ['#a8705c', '#a8705c', '#2f8474'], mix: 'marble' }, trim: { c: '#b07860', metal: true } } },
  ],
  // --- Win Keys: Goobear
  ka6aedd84: [
    { name: 'Taro', seed: 2, finish: { body: { c: ['#a898dc', '#1f1c24'], mix: 'spots', scale: 1.8 }, fur: '#58c0b4', snout: '#4cb0a8', ear: '#b08c94', eye: '#d8b020', nose: '#28262c' } },
    { name: 'Copper', seed: 3, finish: { body: { c: ['#5a3428', '#5a3428', '#6cac8c'], mix: 'marble' }, fur: '#3c2420', snout: '#c07c64', ear: '#a86c58', eye: '#7cc4b4', nose: '#3a1c18' } },
    { name: 'Blood and Honey', finish: { body: { c: '#a81420', clear: 0.3 }, fur: '#e08c1c', snout: '#e8901c', ear: '#e4a024', eye: '#3a1c1c', nose: '#1f1a1c' } },
    { name: 'BRed', seed: 4, finish: { body: { c: ['#d81c1c', '#201c20'], mix: 'spots', scale: 1.7 }, fur: '#6c6888', snout: '#dcd8e0', ear: '#d0a8a0', eye: '#24222c', nose: '#1f1d22' } },
    { name: 'Laser', seed: 2, finish: { body: { c: ['#c41c4c', '#2c2c78', '#c41c4c', '#2ca0b8'], mix: 'bands', axis: 'y', scale: 1.5 }, fur: '#48b4c8', snout: '#54bccc', ear: '#ec9c30', eye: '#e4304c', nose: '#1c1f48' } },
  ],
  // --- Dreadkeys: Takeover
  ka38a7047: [
    { name: 'EVA-01', seed: 3, finish: { body: { c: ['#6a3c9c', '#7c4cb0', '#e47c24'], mix: 'spots' }, skull: '#a074c8', eye: '#e4701c', gum: '#7cd03c', tooth: '#f0ecdc', mouth: '#3a1c4c', lip: '#74c83c' } },
    { name: 'Horrific Easter Blind Bag - B. (Blue Variant)', seed: 2, finish: { body: '#6c6460', skull: { c: ['#3c9cd4', '#e4d02c'], mix: 'spots', scale: 1.9 }, eye: '#3488c0', gum: '#2c78b0', tooth: '#3c94cc', mouth: '#1c4464', lip: '#3488c0' } },
    { name: 'The Count - Blue', seed: 3, finish: { body: { c: ['#a8dce0', '#33291f', '#33291f'], mix: 'spots', scale: 1.5 }, skull: { c: ['#a8dce0', '#33291f'], mix: 'spots', scale: 1.5 }, eye: '#a0dcdc', gum: '#42362f', tooth: '#b8e8e8', mouth: '#2c2622', lip: '#a4d8dc' } },
    { name: 'Beetlejuice - Halloweek 2022 - Day 6', seed: 2, finish: { body: { c: ['#eceae8', '#8ccc2c', '#26242a'], mix: 'marble' }, skull: '#dcd6dc', eye: '#5c3c74', gum: '#5c2c6c', tooth: '#ece8e0', mouth: '#201c1c', lip: '#3c3034' } },
    { name: 'GMK Fright Night - salmon', finish: { body: { c: '#ee9c74', matte: true }, mouth: '#d8744c' } },
  ],
  // --- KeyForge: Orochi
  kdbecd780: [
    { name: 'Master', finish: { body: { c: '#7c5e58', matte: true }, eye: '#7c5e58' } },
    { name: 'Vice', finish: { body: '#d8305c', mane: { c: ['#5c94a0', '#d8305c'], mix: 'fade', axis: 'z' }, horn: '#e4386c', snout: '#e4305c', eye: '#5ca8b0' } },
    { name: 'Blue Diesel', finish: { body: '#2c7470', horn: '#74d0b8', mane: { c: ['#2c7470', '#54a89c'], mix: 'fade' }, snout: '#5cb8a4', eye: '#c43838' } },
    { name: 'Mudblood', finish: { body: { c: '#a02454', clear: 0.6 }, horn: { c: '#d8a8b0', clear: 0.5 }, snout: { c: '#c03c5c', clear: 0.5 }, eye: '#e0305c' } },
    { name: 'Dark Knight', finish: { body: '#23262f', eye: '#b8d82c' } },
  ],
  // --- Rath: Polirath
  k69f56d91: [
    { name: 'OG V2', finish: { body: { c: '#1c2c80', metal: true }, belly: '#d8dce4', stripe: '#1c1c22', eye: '#e4e6e8' } },
    { name: 'Redacted V2', finish: { body: '#ecebea', pupil: '#1c1a1c' } },
    { name: 'Black Friday V2', finish: { body: '#201f21', pupil: '#111012' } },
    { name: 'Monochrome Black V2', finish: { body: '#201f22', belly: '#e0dcd0', stripe: '#201f22', eye: '#e8e6e0' } },
    { name: 'GMK Copper Logo', seed: 3, finish: { body: { c: ['#8a4a34', '#8a4a34', '#5c8c88'], mix: 'marble', flake: '#c07c5c', density: 0.05 }, belly: { c: ['#5c7c7c', '#8a4c38'], mix: 'marble' }, stripe: '#2f7c70', eye: '#4c6464' } },
  ],
  // --- Alpha Keycaps: Devoura
  k5e61ebd7: [
    { name: 'Icarus', finish: { body: '#e4dec8', brow: { c: '#9c6c34', metal: true }, ring: '#c8a888', wing: '#ece6d4', eye: '#34343c' } },
    { name: 'Intoxicated', finish: { body: '#8cd49c', brow: '#6c4c98', beak: '#b07434', ring: '#c088b0', wing: '#98dca8', eye: '#8c3c74' } },
    { name: 'Beigesic Green', finish: { body: '#d8d2c0', brow: '#e0dac8', beak: '#3c3a34', ring: '#ece8dc', wing: '#e0dac8', eye: '#1ca04c' } },
    { name: 'Son of Ice', finish: { body: '#a4d0d0', brow: '#7c7c80', beak: '#6c6c70', ring: '#a0a8ac', wing: '#b4dcdc', eye: '#5c6c70' } },
    { name: 'Snowdrift', finish: { body: { c: ['#58c0c8', '#cfccd8', '#cfccd8', '#cfccd8'], mix: 'fade', axis: 'y' }, brow: { c: ['#c4c0d0', '#c4c0d0', '#38b8b8'], mix: 'fade', axis: 'y' }, beak: '#8c8894', ring: '#6cc8cc', wing: '#e0dee6', eye: '#a8dce0' } },
  ],
  // --- DELLA KEY: Hammy
  k7ed3129: [
    { name: '1. O.G', finish: { body: '#eab8d0', ear: '#f090ac', cheek: '#f07c9c', nose: '#f090a4', bow: '#a4d0c4', button: '#f0dc6c', face: '#fbe8e0' } },
    { name: '44. Sakura', finish: { body: '#ee98a8', ear: '#f07c94', cheek: '#ec5c74', nose: '#ec7088', bow: '#f0788c', button: '#fbe4e0', face: '#fbdcd0', eye: '#ec6c84' } },
    { name: '77. Baby pink', finish: { body: '#f6e6da', ear: '#f4b8ac', cheek: '#f4a498', nose: '#f49c94', bow: '#f0a89c', button: '#fbeee4', face: '#fcf0e6' } },
    { name: '110. Blueberry', finish: { body: '#7c78cc', ear: '#5450a8', cheek: '#ec9490', nose: '#ec7c74', bow: '#5c58b0', button: '#e4e0ec', face: '#fbe8dc' } },
    { name: '114. Pink black', finish: { body: '#ec8c98', ear: '#28262a', cheek: '#f07c80', nose: '#ec7c80', bow: '#232226', button: '#f0ecec', face: '#fbe4d8' } },
  ],
  // --- Navacaps: 0.0
  k1e8a5765: [
    { name: 'Slime Core (proto- without shell)', finish: { body: { c: '#6c9cd8', clear: 0.6 }, eye: { c: '#88b4e8', clear: 0.5 }, lip: { c: '#a8c8f0', clear: 0.5 } } },
    { name: 'Swirly Teal', finish: { body: { c: '#a4d4e4', clear: 0.5 }, eye: '#58c0dc', foam: { c: '#b8dcec', clear: 0.4 } } },
    { name: 'Orange Burbbs', finish: { body: { c: '#f0941c', clear: 0.6 }, foam: { c: '#fab024', clear: 0.4 }, eye: '#3c4454' } },
    { name: 'Toxic Waste', finish: { body: { c: ['#4c2c54', '#8cc458', '#8cc458'], mix: 'fade', clear: 0.5 }, foam: { c: '#dcecd4', clear: 0.3 }, eye: '#a02c9c' } },
    { name: 'TealBerry', finish: { body: { c: ['#ec7ca4', '#c4e4dc'], mix: 'fade', axis: 'x', clear: 0.6, flake: '#8ce0d0', density: 0.06 }, eye: { c: ['#e05c88', '#a8c8c4'], mix: 'split' } } },
  ],
  // --- Nightcaps: Eggface, Thousand Hands
  k2ff8c39a: [
    { name: 'Prototype', finish: { body: { c: '#c4964c', matte: true }, hand: { c: '#d8b074', matte: true } } },
    { name: 'Golden Parachute', finish: { body: { c: '#5c7038', metal: true }, hand: { c: '#b07838', metal: true } } },
    { name: 'Blue Razz', finish: { body: { c: ['#3c80a8', '#5c5c98', '#b46ca8'], mix: 'marble', clear: 0.6, flake: '#a8d0f0', density: 0.06 } } },
    { name: 'Green', finish: { body: '#14843c', lip: '#0c5c34' } },
    { name: 'Bone-Hander', finish: { body: { c: ['#17171f', '#23284c'], mix: 'marble' }, hand: '#ebe8de', eye: '#d8902c' } },
  ],
  // --- SodieCaps: Elok
  ke28226f1: [
    { name: 'Unit-01 Berserk', seed: 3, finish: { body: { c: ['#8a78bc', '#8a78bc', '#d03c2c'], mix: 'marble', scale: 1.5 }, helmet: { c: ['#6c3c9c', '#6c3c9c', '#e0402c'], mix: 'marble', scale: 1.4 }, face: '#3c1c54', eye: '#e0d8b0', knob: '#5cc42c', trim: '#2a2430' } },
    { name: 'Mischief Night', finish: { body: '#8c88a4', helmet: '#26262b', face: '#58546c', eye: '#eceaf0', knob: '#f0eff0', trim: '#7c7894' } },
    { name: '#BLACKLIVESMATTER', finish: { body: '#2f3035' } },
    { name: 'Midnight Cosmos', finish: { body: '#2b2d32', helmet: { c: '#a4a6aa', clear: 0.6, flake: '#5cc8b8', density: 0.08 }, face: '#26272c', eye: '#8c5cb0', knob: { c: '#5c3080', clear: 0.5 } } },
    { name: 'Black Friday 2025', finish: { body: '#222225', eye: '#222225' } },
  ],
  // --- Gothcaps: Hellcap V2
  k7a60eb28: [
    { name: 'Voidling', finish: { body: { c: ['#1c1830', '#3c24a0'], mix: 'fade', flake: '#7c5cf0', density: 0.18 } } },
    { name: 'Blood Sacrifice II', art: 'bloodedge', finish: { body: '#9c9c8e', mark: '#26262a' } },
    { name: 'Shattered Incantation', finish: { body: { c: ['#2c1c38', '#1a3c30'], mix: 'fade', flake: '#38d08c', density: 0.3 }, mark: { c: '#d0c8b8', flake: '#ffffff', density: 0.2 } } },
    { name: 'Hidden Blood', finish: { body: '#d02034' } },
    { name: 'Red Alert', finish: { body: '#c4c4ac', mark: '#e02c38' } },
  ],
  // --- Deathcaps: Cross Cap
  k6c5738c4: [
    { name: 'Reverend', finish: { body: { c: '#201f21', matte: true }, mark: '#eae8e2' } },
    { name: 'Pink Milk 1/1', art: 'twotone', finish: { body: '#231f22' } },
    { name: 'Toxic', art: 'slimedots', finish: { body: '#a4c43c', mark: '#17171a' } },
    { name: 'Lust Pink', finish: { body: { c: '#b4a4c0', clear: 0.4 }, mark: '#ec4868' } },
    { name: 'Sacrifice', art: 'slaughter', finish: { body: '#c4281c', mark: '#ebe6da' } },
  ],
  // --- KBK-KWK: Death Lives IV
  k3128cd4b: [
    { name: 'Cereal Milk', seed: 2, finish: { body: { c: ['#6a88a8', '#b8b4c0', '#a85860', '#8ca0b8'], mix: 'marble', scale: 1.3 } } },
    { name: 'Thin Mint', finish: { body: '#38353a', wrap: { c: '#4cc4b0', flake: '#2a2c2c', density: 0.1 } } },
    { name: 'Pinky Blinders', finish: { body: '#d04c78', eye: '#d8c83c' } },
    { name: 'Gouted Green', finish: { body: '#14807c', wrap: '#2c9c94' } },
    { name: 'Big Black Kap', finish: { body: '#1a191b', wrap: { c: '#4a4844', metal: true } } },
  ],
  // --- PrimeCaps: Lurvana
  kd1e6076a: [
    { name: 'Tranquili-P', finish: { body: '#5c2c94', face: '#7c40b8', belly: '#b088b4', patch: '#4c2478', eye: '#8c68b4', knob: '#1c1c5c', lip: '#6c30a4', button: { c: '#2c1c98', flake: '#6c60f0', density: 0.12 }, hand: '#2c2430' } },
    { name: 'Deja Blue', finish: { body: '#24349c', face: { c: '#2c84cc', flake: '#7cc4f0', density: 0.06 }, belly: { c: '#3c98d4', flake: '#a0dcf4', density: 0.06 }, patch: '#463c94', eye: '#c4d8ec', knob: '#1c2470', lip: '#2464b0', button: '#28349c', hand: '#ece0bc' } },
    { name: 'Priceless', finish: { body: { c: '#8c5c1c', metal: true }, face: { c: '#7c8088', metal: true }, belly: { c: '#6c7078', metal: true }, patch: { c: '#6c7078', metal: true }, eye: '#a4a8ac', knob: '#a4a8b0' } },
    { name: 'Rad to the Bone', finish: { body: { c: '#58c420', clear: 0.4 }, belly: { c: '#d8941c', clear: 0.4 }, patch: '#50b41c', eye: '#ecece4', lip: '#3c9418', button: '#e0781c', hand: '#4cb428', knob: '#50b41c' } },
    { name: 'Toxic Night', finish: { body: { c: '#38304c', clear: 0.6, flake: '#8c7cb0', density: 0.08 }, face: { c: ['#2c5c5c', '#4c3c7c'], mix: 'marble', clear: 0.5 }, eye: '#4cd860', knob: '#3cc878', button: '#58dc38', patch: { c: '#3c3458', clear: 0.5 } } },
  ],
  // --- Just Another Keymaker: Birb
  kb61024d7: [
    { name: 'Jukebeaks', finish: { body: '#74ccd4', head: { c: ['#ecc4c8', '#f0eeee'], mix: 'fade' }, beak: '#ec6494', eye: '#1c2c44', foot: '#e45c98' } },
    { name: 'Ice Princess', finish: { body: { c: '#5c84b8', clear: 0.5, flake: '#b8d0ec', density: 0.08 }, head: '#c4b8a4', beak: { c: '#a88c5c', metal: true }, eye: '#3c3430', foot: '#a08858' } },
    { name: 'Mountain Blue', finish: { body: '#3c94d8', beak: '#26282e', eye: '#1c1c22', foot: '#38485c' } },
    { name: 'ROYGBV (Yellow)', finish: { body: '#d8ac1c', beak: '#ecdc98', foot: '#e8d060' } },
    { name: 'Red-Headed Lovebird', finish: { body: { c: ['#f0dc3c', '#7cdc84'], mix: 'fade', axis: 'y' }, head: { c: ['#f0903c', '#f0509c', '#f0509c'], mix: 'fade' }, beak: '#ec7ca8', wing: '#7cd884', tail: '#7ce08c', belly: '#f4d840', foot: '#c4dce4' } },
  ],
  // --- KBK-KWK: Mummy III
  k2b67d138: [
    { name: 'Stay Gold', finish: { body: { c: '#8c7434', metal: true } } },
    { name: 'TS Red', finish: { body: { c: '#c81c44', clear: 0.4 } } },
    { name: 'Milky Pinky', finish: { body: { c: '#e8a4a4', matte: true } } },
    { name: 'Bloodmare', finish: { body: { c: ['#8c1c20', '#243034', '#243034'], mix: 'fade' }, eye: '#a82428' } },
    { name: 'Pink Panther', finish: { body: '#3f4246', eye: { c: ['#34305c', '#ec4cb8'], mix: 'split' } } },
  ],
  // --- Archetype: Skullkrabba
  kba01da0b: [
    { name: 'Matilda', finish: { body: '#dcdce0', head: '#e4e4e8', skull: '#b88c98', tentacle: '#cca8bc', socket: '#7c3c4c' } },
    { name: 'Red Raven', seed: 3, finish: { body: { c: ['#a83c28', '#a83c28', '#4c2824'], mix: 'marble' }, skull: '#e4d8c0', tentacle: { c: '#e0d4c0' }, socket: '#a89478' } },
    { name: 'Toxic Haze', finish: { body: { c: '#241c34', flake: '#5c4c7c', density: 0.05 }, head: { c: '#7c9c34', clear: 0.4 }, skull: '#eceae8', tentacle: '#f0eeec', socket: '#2c2c28' } },
    { name: 'Blossom Bones', seed: 5, finish: { body: { c: ['#2cac90', '#2cac90', '#2c2830'], mix: 'marble', scale: 1.4 }, skull: { c: '#a47c44', metal: true }, tentacle: '#34b498', socket: '#4c3820' } },
    { name: 'Night Sentinel', seed: 2, finish: { body: { c: ['#c4285c', '#d85080', '#c4285c'], mix: 'marble', clear: 0.4 }, skull: '#dcd4d0', tentacle: '#dcd8d4', socket: '#a88c90' } },
  ],
  // --- LandCaps
  kd386761b: [
    { name: 'Queen of Leyak', finish: { body: '#d8c4a4', eye: '#ecdccc', ring: '#c43430', pupil: '#2c2024', crown: '#a8442c', lip: '#b8342c', tooth: '#e0d0ac', tuft: '#b88448', nose: '#c89478' } },
    { name: 'Samudra', finish: { body: '#2c8cc0', eye: '#5c4ca8', ring: '#c4a4e0', pupil: '#1c1c34', crown: '#3c9c5c', lip: '#6c54b0', tooth: '#d8d4dc', fang: '#a8a4ac', tuft: '#4cac7c', nose: '#2474a8' } },
    { name: 'Lazurite', finish: { body: '#2838a0', eye: '#eceef0', ring: '#28389c', pupil: '#28389c', crown: { c: ['#2838a0', '#eceef0'], mix: 'bands', axis: 'x', scale: 3 }, tooth: '#ecece8', lip: '#2c3cac', tuft: '#d8dcec' } },
    { name: 'Mariner', finish: { body: '#2084cc', eye: '#f0b41c', ring: '#3cc4dc', pupil: '#2078c0', crown: '#f0b820', tooth: '#f0a81c', tuft: '#2484c8' } },
    { name: 'Drogon', finish: { body: { c: ['#1f1d22', '#a4a4a8'], mix: 'spots', scale: 3 }, eye: '#f0a81c', ring: '#f0c83c', pupil: '#241c1c', crown: '#c8a08c', tooth: '#d8d4d4', fang: '#c8c0c0', lip: '#d8582c', tuft: '#f07c1c', nose: '#28262c' } },
  ],
  kd70080a0: [
    { name: 'King of spirits', finish: { body: '#b8302c', crown: '#e8b41c', plate: '#e8b41c', eye: '#f0eeec', ring: '#f0eeec', pupil: '#1c1a1c', tooth: '#f2f0ee', mouth: '#3c1414' } },
    { name: 'Bronze', finish: { body: { c: '#7c5030', metal: true } , pupil: '#4c2c1c', eye: { c: '#7c5030', metal: true }, tooth: { c: '#80543a', metal: true }, mouth: '#3c2418' } },
    { name: 'Laser', finish: { body: '#28305c', eye: '#e84458', ring: '#f07c84', pupil: '#f07c84', tooth: '#28305c', fang: '#ec5464', mouth: '#1a1f40' } },
    { name: 'Bloodthirst', finish: { body: '#982020', crown: '#c0a064', ear: '#343c3c', eye: '#c8a864', ring: '#8c1c1c', pupil: '#c8a864', tooth: '#a82424', fang: { c: ['#24201c', '#c8a864', '#c8a864'], mix: 'fade' }, lip: '#9c2020', mouth: '#1c1012' } },
    { name: 'Bloodsucker', finish: { body: '#27272c', crown: '#2cb43c', ear: { c: ['#5cb8dc', '#d87cb0'], mix: 'split' }, eye: '#f0dc4c', ring: '#e44c9c', pupil: '#f0dc4c', tooth: '#2cc43c', fang: { c: ['#ecdc3c', '#d8408c'], mix: 'split' }, mouth: '#141416' } },
  ],
  // --- Ritual Master: Watcher
  kc013864f: [
    { name: 'Z eitgeist', art: 'splashed', finish: { body: '#ece8dc', eye: '#a01c30' } },
    { name: 'Blue Ice', finish: { body: { c: '#5c9cbc', clear: 0.6 }, eye: '#1c88c4' } },
    { name: 'Ornamental Green', finish: { body: { c: '#0c5c3c', flake: '#4ce0a4', density: 0.32 }, eye: { c: '#a02434', flake: '#ec7c84', density: 0.1 } } },
    { name: 'Snowl (Color Test)', art: 'owlbeak', finish: { body: '#ece0c0', eye: '#a8702c', pupil: '#1c1614' } },
    { name: 'Green Ice Color Test', seed: 2, finish: { body: { c: ['#b8c8b8', '#58dc3c', '#58dc3c'], mix: 'fade', clear: 0.6 }, eye: '#6cf04c' } },
  ],
  // --- Sludgekidd: Uzu Shi
  k1cb2e031: [
    { name: 'Samurai Nemesis OG', finish: { body: { c: ['#26201f', '#dc6068', '#dc6068', '#dc6068'], mix: 'fade' }, skull: '#4c8c4c', eye: '#4c8c4c', socket: '#a83c40', tooth: '#f0eeea' } },
    { name: 'Blood Peach', finish: { body: { c: ['#f0b040', '#f0a030', '#c02818'], mix: 'fade', clear: 0.4 }, skull: { c: ['#f0a838', '#b82018'], mix: 'fade', axis: 'y', clear: 0.4 }, eye: { c: '#b01c18', clear: 0.4 } } },
    { name: 'Gold Tooth', finish: { body: { c: '#b03024', clear: 0.3 }, skull: '#e6dec4', socket: '#a49878', tooth: '#ece4cc', gold: '#e8a81c', eye: '#e2d8c0' } },
    { name: 'Pink Haze', finish: { body: { c: '#c8c4c4', clear: 0.5 }, skull: { c: '#d85cb4', clear: 0.6 }, eye: { c: '#d480b8', clear: 0.5 } } },
    { name: 'Miami Lasers', finish: { body: { c: '#1f5c8c', clear: 0.5 }, skull: '#dc5ca4', eye: '#38a0c0', tooth: '#dc5ca4' } },
  ],
  // --- Archetype: Zed
  k5e74e265: [
    { name: 'Fury', finish: { body: { c: '#474d58', matte: true }, skull: { c: '#8c5c38', metal: true }, socket: '#2c1c14', eye: '#a8703c' } },
    { name: 'Red Skull', finish: { body: '#28282b', skull: '#7c2838', socket: '#4c1824', eye: '#f0eae0' } },
    { name: 'Firestarter', seed: 2, finish: { body: { c: ['#e8b03c', '#d83c30', '#c83038'], mix: 'fade' }, skull: '#5c2430', socket: '#34141c', eye: '#f4ecd4' } },
    { name: 'Golden Ghoul', art: 'branches', finish: { body: '#26a888', skull: '#2cac8c', eye: '#e86c60', tooth: { c: '#a4742c', metal: true }, socket: '#18705c' } },
    { name: 'Nameless Night', finish: { body: { c: ['#1c5068', '#7c9cac', '#c8d0d4'], mix: 'fade', clear: 0.3 }, skull: { c: ['#8ca8b4', '#d0d4d8'], mix: 'fade' }, socket: '#3c5c6c', eye: '#2c6c7c' } },
  ],
  // --- Goldenstar Keycap: Wooloo
  k23521ec4: [
    { name: 'Firework', finish: { body: '#2c2a44', mane: '#302e48', crown: '#a4a8c0', horn: { c: ['#4c9c2c', '#d8a81c', '#c88c1c'], mix: 'fade', axis: 'x' }, tip: { c: ['#2464c0', '#c8242c'], mix: 'split' }, eye: { c: ['#2454b0', '#8c1c24'], mix: 'split' }, cheek: { c: ['#3464b8', '#c4343c'], mix: 'split' }, paw: '#c4242c', face: '#ecd8c0' } },
    { name: 'Golden', finish: { body: '#6c5834', mane: '#5c4c30', crown: '#ece4b4', horn: '#cc9c1c', face: '#c8a01c', eye: '#38301c', paw: '#e8dcb0', cheek: '#c8a01c', lip: '#6c5414' } },
    { name: 'Copper', art: 'verdigris', finish: { body: '#8c3c28', mane: '#8c3c28', crown: '#2c2628', horn: '#ac5038', face: '#a84c34', eye: '#4cc0c4', cheek: '#38b4bc', lip: '#8c3424', paw: '#ac5038' } },
    { name: 'ipinkyhsu', finish: { body: '#8c2430', mane: '#e08c80', crown: '#d03038', horn: '#ec9cb4', tip: '#f08ca8', face: '#ecdcdc', eye: '#8c98a8', cheek: '#e8a040', paw: '#e8a82c' } },
    { name: 'Blood Devil', finish: { body: '#c8384c', mane: '#e08c30', crown: '#a82c30', horn: '#c8344c', tip: '#ecd8cc', face: '#ecc09c', eye: '#d8781c', cheek: '#c42430', paw: '#d06078', lip: '#a81c20' } },
  ],
  // --- Hellbent Caps: hitchhiker blank
  kd3ff1dcc: [
    { name: 'Single Shot Blue', finish: { body: { c: '#2c449c', flake: '#5c78d0', density: 0.08 }, line: '#3c58b8' } },
    { name: 'Lake of Fire', seed: 2, finish: { body: { c: '#b82428', clear: 0.5 }, mark: { c: ['#a01c20', '#5c1418', '#a01c20'], mix: 'marble' }, line: '#ecd8d4' } },
    { name: 'Single Shot Surprise - UV Green', finish: { body: { c: '#1c9c2c', clear: 0.4 }, line: '#64b064' } },
    { name: 'Toxic', finish: { body: '#38206c', mark: { c: '#34a834', clear: 0.3 }, line: '#d8ecd8' } },
    { name: 'Cool Ice', finish: { body: { c: '#8cb0c4', clear: 0.6 }, line: '#c4ccd0' } },
  ],
  // --- Rubrehose: Big Bad Coyote
  kdc6da1b9: [
    { name: 'Prototype', finish: { body: '#cc1820', eye: '#cc1820', pupil: '#a81018', nose: '#cc1820', mouth: '#8c1014' } },
    { name: 'Low Key Mononoke (Bloody variant)', art: 'gore', finish: { body: '#d8d0bc', ear: '#8c7c6c', eye: '#dcd4c4', mouth: '#5c1c20', nose: '#1c1a1e' } },
    { name: 'Hockey Mask Killer (Gold tooth variant)', art: 'badger', finish: { body: '#dcdad4', snout: '#e8e6e0', ear: '#ecebe8', eye: '#ecebe4', nose: '#1f1d22', mouth: '#28262a', tooth: { c: '#b88c3c', metal: true } } },
    { name: 'Sheep’s Blood', art: 'gore', finish: { body: '#a4b4bc', snout: '#acbcc4', ear: '#8c9ca4', eye: '#b0bcc4', mouth: '#4c1a1c' } },
    { name: 'Boba was my best good friend (Gold Teeth Variant)', finish: { body: '#8c74b0', snout: '#44b0b0', ear: '#b4a0d0', eye: '#a8a83c', pupil: '#1c1c24', nose: '#1c1c24', mouth: '#2c2440', tooth: { c: '#b08c34', metal: true } } },
  ],
  // --- Goldenstar Keycap: Bara
  k4ea48a5c: [
    { name: 'Oreo', finish: { body: '#a8741c', face: '#ece6dc', cheek: '#6cc0e8', ring: '#8cc4d8', horn: '#a4d0e4', mark: '#4c3c34', ear: '#ece6e0', fang: '#e8a81c', eye: '#e8702c', nose: '#c8b8a8', lip: '#ece4da' } },
    { name: 'T-Bone', finish: { body: '#908c94', face: '#d84c70', ring: '#5cacc8', horn: '#7cb8d0', mark: '#5ca8c4', ear: '#d85478', fang: '#ece4d8', eye: '#a01c24', nose: '#b83c60', lip: '#dc5478' } },
    { name: 'Copper', art: 'verdigris', finish: { body: '#24201f', face: '#a84c34', ring: '#38b0b8', horn: '#ac5038', mark: '#38b4bc', ear: '#a84c34', eye: '#1c1a1c', nose: '#ac5038', lip: '#a04830', fang: '#8c3c2c' } },
    { name: 'Ipinkyhsu', finish: { body: '#dc4420', face: '#ecdcd0', ring: '#dc2c20', horn: '#ecb8b0', mark: '#c8301c', ear: '#ecd8d0', fang: '#f0ece4', eye: '#6c6c74', nose: '#e0281c', lip: '#ecdcd4' } },
    { name: 'Whitebeard', art: 'bloodied', finish: { body: '#e4e6ea', face: '#c89070', ring: '#eceae6', horn: '#d8c078', mark: '#a41c20', ear: '#c88c6c', eye: '#ecece8', nose: '#c4886c', lip: '#eceae6', fang: '#eceae6' } },
  ],
  // --- Nightcaps: Fugu v1
  ka5f26715: [
    { name: 'Early WIP Sculpt', finish: { body: { c: '#a4aca8', matte: true }, eye: '#a81c28' } },
    { name: 'Trans Fire Guppy', finish: { body: { c: '#d05c1c', clear: 0.6 }, tip: { c: '#dc8c3c', clear: 0.5 }, eye: { c: '#3c5c9c' } } },
    { name: 'Horned Fallen Flamingo Classic - Black Tips', finish: { body: '#f03c70', tip: '#2c2428', eye: '#201c20' } },
    { name: 'Toxic Mauve', finish: { body: '#6c1c30', tip: '#d8d084', eye: '#c8c06c' } },
    { name: 'Cobweb Blue', art: 'cobweb', seed: 3, finish: { body: { c: ['#34448c', '#2c6c6c', '#34448c'], mix: 'marble' }, eye: '#2cd84c' } },
  ],
};
