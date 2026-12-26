// Colorways matched by eye to archive photos, for the sculpts in models26.js and
// models27.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED14 = {
  // --- Lividity: Gouge v2
  k4520306: [
    { name: 'Hellfire', finish: { body: '#e8381c', finger: '#2b2829', ring: '#262324', mouth: '#1d1a1b' } },
    { name: 'Infinium', finish: { body: marble('#3f55b8', '#6c6fd0', '#4a3f9c'), finger: '#2fbfa0', nail: '#d8f0ea', ring: '#e8469c', mouth: '#4a4aa8' } },
    { name: 'Rebirth', finish: { body: marble('#5c6066', '#6e7278', '#4a4d53'), finger: '#ecc090', nail: '#f3e6d6', cut: '#b8302a', ring: '#26262a', mouth: '#1f1f22' } },
    { name: 'S(k)IN', finish: { body: '#cf9b7c', finger: '#4b3a34', nail: '#3cc4b0', ring: '#5c5f6e', mouth: '#c08a6e' } },
    { name: 'Elphaba', finish: { body: '#0e6b45', finger: '#22262a', ring: '#1c7d54', socket: '#2aa060' } },
  ],
  // --- Nubbinator: Rageinald
  k95009e65: [
    { name: 'Bone White', finish: { body: '#efe4b8', mouth: '#d8c88e', tooth: '#f2e8c0', eye: '#e0d09a' } },
    { name: 'Leprechaun', finish: { body: '#22a35a' } },
    { name: 'Royal Blue', finish: { body: '#1f62d0' } },
    { name: 'Experimental Burgundy', finish: { body: '#8e7090', mouth: '#7a1f2e', tooth: '#a8434a', eye: '#a03a34' } },
    { name: 'Royal', finish: { body: metal('#b09a5c'), mouth: metal('#7c6440'), tooth: metal('#b8a064'), eye: metal('#8a6a5e') } },
  ],
  // --- Destroyer Caps: The Vorrh
  keb48d452: [
    { name: 'Grave Chaser', finish: { body: '#8fcfae', hair: '#4aa3a6', eye: '#2f8a92', lip: '#3d9398' } },
    { name: 'Adam and Steve', finish: { body: fade('z', '#3a78c8', '#3c9cc4', '#50bca8', '#b8d070', '#f4dc58', '#f0b468'), hair: '#e23c80', eye: '#d8b24a', lip: '#d82a5c' } },
    { name: 'Poser Zion', art: 'vorrhzion', finish: { body: '#d42a2e', hair: '#1f7a62', eye: '#232428', lip: '#26282c' } },
    { name: 'Pa! Tina is a Liar!', finish: { body: marble('#9cb4b0', '#a8aca8', '#84a8a4'), hair: '#a8c0b8', eye: '#1c2a2a', lip: '#86b4ae' } },
    { name: 'Glorious Arqbust', art: 'vorrharqbust', finish: { body: '#b81e34', hair: marble('#a81a30', '#ecdcd8', '#c04050'), eye: '#7c1022' } },
  ],
  // --- Destroyer Caps: Puddy
  kb5ff3d0a: [
    { name: 'Blundermint', finish: { body: '#6cc0bc', eye: '#5a6466', tooth: '#4c5250' } },
    { name: 'Grave Chaser', finish: { body: '#93d3a6', eye: '#58b8c0', tooth: '#4cb4bc', tongue: '#4a6c74' } },
    { name: 'Fake Rössler (GA only)', finish: { body: marble('#8a70e0', '#b8c8f0', '#7058d8'), eye: '#4c2440', tooth: '#e8288c', tongue: '#3a24a8', lip: '#a8d0a0', nose: '#f0d428' } },
    { name: "Kissin’ Cuz", finish: { body: marble('#1f1e20', '#e02a20', '#f0eeea'), eye: '#e8e6e2', tooth: '#d8302a', tongue: '#242224', lip: marble('#f0eeea', '#f0eeea', '#222022') } },
    { name: 'Adam and Steve', finish: { body: fade('z', '#5a5cc0', '#48a8c0', '#e8d060', '#e87850'), eye: '#8ad0b8', tooth: '#8cd0cc', tongue: '#5c60b8' } },
  ],
  // --- Destroyer Caps: Chuck
  k91d071d2: [
    { name: 'GooseFrumpz', finish: { body: marble('#3c5450', '#4c6864', '#34484a') } },
    { name: 'Splarika', art: 'chucksplarika', finish: { body: marble('#eeeae0', '#e8c42a', '#f0ede6'), eye: '#44464c', tooth: '#404248', nose: '#3a3c42', lip: '#44464c' } },
    { name: 'Grave Chaser', finish: { body: '#8fd0a4', eye: '#48aab0', tooth: '#48aab0' } },
    { name: 'Poser Zion', art: 'chuckzion', finish: { body: '#d42a2c', eye: '#2a2e38', tooth: '#2a2e38' } },
    { name: 'Adam and Steve', finish: { body: fade('x', '#48b8b4', '#a8cc80', '#ecd868', '#a0cc98', '#58a8d8', '#8a68c8'), eye: '#a8e0cc', tooth: '#d8f0ec' } },
  ],
  // --- Anomaly Caps: Novuz
  k716f26ca: [
    { name: 'No Face', art: 'novuznoface', finish: { body: '#26262a', frame: '#d9e0da', glass: '#f0f0ea', ear: '#2c2c30', hub: '#d9e0da', hand: '#f0efea', mark: '#3a3a40' } },
    { name: 'Pumpkin', art: 'novuzpumpkin', finish: { body: '#ee7a18', frame: '#1d6b33', glass: '#f69a34', ear: '#232326', hub: '#38383c', hand: '#237a38', mark: '#1e1d20' } },
    { name: 'Witch', art: 'novuzwitch', finish: { body: '#5a2a9c', frame: '#d08a3a', glass: '#7a44b8', ear: '#eceaf2', hub: '#e09a40', hand: '#f2f1f6', mark: '#f2f1f6' } },
    { name: 'Analog Dream', art: 'novuzanalog', finish: { body: '#38b8a4', frame: '#d87ca4', glass: '#efe0a0', ear: '#6a3a80', hub: '#48c4b4', arm: '#d07ca0', hand: '#e8cc70', mark: '#e8d870' } },
    { name: 'Mictlan', art: 'novuzmictlan', finish: { body: '#262325', frame: '#d42c34', glass: '#2a272b', ear: '#e8a820', hub: '#f0b828', arm: '#48b0a8', hand: '#ecebe8', mark: '#ea7424' } },
  ],
  // --- Zorbcaps: Entling v2
  kaefa8df9: [
    { name: 'Alabaster', finish: { body: '#efeae2', end: '#dcd5cc', eye: '#1b1a1d' } },
    { name: 'Mirkwood', finish: { body: marble('#2c7a64', '#3f3a2e', '#348a72', '#2f6a58'), eye: '#c4e058', twig: '#48a8a0', lid: '#3c9484', mouth: '#24352e' } },
    { name: 'Moonlight', finish: { body: '#38373c', eye: { c: '#3cf04c', glow: '#3cf04c' }, lid: '#3fae4c', twig: '#74cc5c', mouth: '#1e1d20' } },
    { name: 'Pumpkin Orange', finish: { body: '#d9781e', eye: '#e08a30', mouth: '#8a4410' } },
    { name: 'Frostbite', finish: { body: '#3f9ccc', eye: '#2f86c4', lid: '#58b0d8' } },
  ],
  // --- Nubbinator: Cycap
  k56abeb53: [
    { name: 'Cyan', finish: { body: '#28b4c0' } },
    { name: 'Hot Pink', finish: { body: '#f23c9c' } },
    { name: 'Purple', finish: { body: '#8450b8' } },
    { name: 'Orangesicle', finish: { body: '#f0954a' } },
    { name: 'Fiery Owl Nebula', finish: { body: flaked('#9a2e2a', '#d86a5a', 0.18) } },
  ],
  // --- Lilith Project: Kill4
  k119a018f: [
    { name: 'Japan', finish: { body: '#eeeae4', plate: '#d81e26', eye: '#f0ece6', nose: '#d81e26' } },
    { name: 'Carbon', finish: { body: '#e8641c', plate: '#1e1c1f', eye: '#efece8', nose: '#1e1c1f' } },
    { name: 'Joker', art: 'kill4joker', finish: { body: '#e6c4ae', plate: '#eef0ee', eye: '#1c1a1e', nose: '#d02430', lip: '#e6c4ae', horn: '#2c3a40' } },
    { name: 'Violet Surgee', finish: { body: fade('z', '#5a2a9c', '#2c3cc0', '#2440c8'), eye: '#1c1a28', nose: '#8a2c78', lip: '#8a3a9c', horn: '#a83c5c' } },
    { name: 'acid', finish: { body: '#7cdc3c', eye: '#3a4438', lip: '#6cc03c', base: clear('#d4dccc', 0.45) } },
  ],
  // --- Bogan Caps: Goonbag
  k7125cca0: [
    { name: 'Oh Jee, Health Conscious', finish: { body: '#a89a84', eye: '#f0ece8', tooth: '#f4ece4', gum: '#dc8c90', throat: '#b85060', tongue: '#dc8c94' } },
    { name: 'Sickelodeon', art: 'goonbagsickelodeon', finish: { body: '#f4d61c', eye: '#8c3c94', tooth: '#f2efe8', gum: '#f08428', throat: '#6cd028', tongue: '#e0489c' } },
    { name: 'Dapper Noir', finish: { body: '#36353a', eye: '#a49aa8', tooth: '#d4ccc8', gum: '#6c6672', throat: '#77707c', tongue: '#d8d0ca', lower: '#a8a0a4' } },
    { name: 'Flesh bag', art: 'goonbagflesh', finish: { body: '#94b096', eye: '#b4d860', tooth: '#ece4bc', gum: '#54404c', throat: '#5a2430', tongue: '#a87484' } },
    { name: 'Magic Girl', finish: { body: fade('z', '#e4a8ea', '#dc9ce4', '#9a62c8', '#6a44ac'), eye: '#1e1a20', tooth: '#f0ecf0', gum: '#a04cb0', throat: '#7c2c8c', tongue: '#c04cb4' } },
  ],

  // --- Grimey as Fuck: Fvccboi
  kc9566a28: [
    { name: 'Puddle Peon', finish: { body: '#1c7cc0', hat: '#24242a', brim: '#d0d4d6', frame: '#1f1f25', lens: '#dcecf2', iris: '#40a8e0', tooth: '#e4ecf6', mouth: '#1a1a20' } },
    { name: 'Oval Engine', finish: { body: '#6a4cb4', hat: '#5a40a0', brim: '#f0a22c', frame: '#9adc98', lens: '#b8764c', iris: '#eccc9c', tooth: '#d8d0e4', mouth: '#40281c', gum: '#647858' } },
    { name: 'Sun of a Beach （1/1）', finish: { body: '#34a4d4', brim: '#ec3c60', frame: '#d42c68', lens: '#a8dc2c', iris: '#8cc020', tooth: '#a8dc2c', mouth: '#2880b0' } },
    { name: 'Hype Refused (Lightning Strikes Twice)', art: 'fvccboibolt', finish: { body: '#5c5650', hat: '#7c4ca8', brim: '#34b4d8', frame: '#8a4cac', lens: '#8a8490', tooth: '#e4dcdc', mouth: '#3a2430', gum: '#5c8c9c' } },
    { name: 'Lvrboi', art: 'fvccboiheart', finish: { body: '#f4c81c', hat: '#24b08c', brim: '#34c09c', frame: '#9a5820', lens: '#ecd8a8', tooth: '#f4dcc0', mouth: '#241c18' } },
  ],

  // --- Grimey as Fuck: Fvccboi v3
  k2afd40e9: [
    { name: 'OG (MX/T)', finish: { body: '#dccc30', hat: '#d4d4da', brim: '#5c5e68', frame: '#c0282c', lens: '#f1efec', pupil: '#28b440', tooth: '#f4f1f4', gum: '#7c50a0', mouth: '#6c6c74', brow: '#7c4c98', drip: '#30c050' } },
    { name: 'Fictitiouz (MX/T)', finish: { body: '#efece4', hat: '#20222c', frame: '#1e2028', lens: '#d8d6cc', pupil: '#1c1c22', tooth: '#e8e2d4', mouth: '#1c1e28', drip: '#1e2028' } },
    { name: 'Acid Punk (MX/T)', art: 'fvccboislime', finish: { body: '#45434a', hat: '#b8b8bc', brim: '#f01c80', frame: '#b4f01c', lens: '#e4e4e0', pupil: '#e8288c', tooth: '#c8c4c4', gum: '#ec2084', mouth: '#7c7c80', brow: '#a8a6a8', drip: '#b4f01c' } },
    { name: 'Fujin (MX)', art: 'fvccboibolts', finish: { body: '#40b0c0', hat: '#9494a4', brim: '#eeea9c', lens: '#dcdc9c', pupil: '#dcdc9c', tooth: '#f4eef0', gum: '#e08c9c', mouth: '#1f2024', brow: '#9c989c' } },
    { name: 'Dignity Dolsshh (MX/T)', art: 'fvccboichin', finish: { body: '#9a989a', hat: '#d42c24', brim: '#55565c', frame: '#cc2420', lens: '#e8d8d0', pupil: '#cc2c2c', tooth: '#ece4dc', gum: '#b42c24', mouth: '#4c4648', brow: '#4c4a50' } },
  ],

  // --- Grimey as Fuck: Grimace v2
  k27990dcf: [
    { name: 'CMYPwade', finish: { body: '#b87cd4', bone: '#6cc8e8', eye: '#c4b41c', tooth: '#f0d82c', throat: '#f42c90', gum: '#a8dce0', web: '#f060a8' } },
    { name: 'GS PRO II', finish: { body: '#58585c', bone: '#9a9a9e', eye: '#f1f1f1', tooth: '#e8e8ea', throat: '#1c1c1f', ear: '#7c7c80', web: '#38383c' } },
    { name: 'Grand Hydrake', finish: { body: '#2494c4', bone: '#dcd0d0', eye: '#ece8e8', tooth: '#efe8e0', throat: '#40302e', gum: '#6c5450' } },
    { name: '8008', finish: { body: '#9cd8a0', bone: '#b8acb0', eye: '#eca0bc', tooth: '#f1efec', throat: '#e8a8b4', ear: '#a8969c', web: '#8c7880' } },
    { name: '6th Element', finish: { body: '#2c2c34', bone: '#e4e4cc', eye: '#e87420', tooth: '#f0ecdc', throat: '#b8582c', tuft: '#e88034', web: '#e09058' } },
  ],

  // --- Grimey as Fuck: Trash Panda v4
  k6defc7a1: [
    { name: 'Gringo (MX)', art: 'trashpandaclean', finish: { body: '#ec7434', mask: '#d8542c', blaze: '#ece0cc', chin: '#ece0cc', inner: '#e89870', ear: '#d8542c', white: '#f3f1ec', tongue: '#ec90c8' } },
    { name: 'Diluted Acid Punk (MX)', art: 'trashpandalow', finish: { body: '#c4e870', mask: '#34343c', blaze: '#cce890', muzzle: '#a8a6a8', chin: '#a8a6a8', inner: '#ec3080', white: '#a4a2a6', eye: '#a0e81c', nose: '#ec2c80', tongue: '#e4287c', goo: '#a8e424' } },
    { name: 'Fictitiouz (MX)', finish: { body: '#f1eee6', mask: '#1f1f25', ear: '#1f1f25', inner: '#c8c6c4', white: '#dcdad4', goo: '#1c1c22', tongue: '#1c1c22' } },
    { name: 'Tainted Tanuki (MX)', art: 'trashpandabrow', finish: { body: '#b8622c', mask: '#6c5450', muzzle: '#f1ece4', chin: '#ece6dc', ear: '#ece6dc', inner: '#7c6858', white: '#ece8e4', eye: '#74706c', goo: '#a4c08c', tongue: '#ec9c9c' } },
    { name: 'Nuclear NightSight (MX)', finish: { body: '#4c5c38', mask: '#2e3028', muzzle: '#62704c', inner: { c: '#54f07c', glow: '#54f07c' }, white: '#26281f', eye: '#9c9c7c', goo: { c: '#6cf08c', glow: '#54f07c' }, tongue: { c: '#54f45c', glow: '#54f45c' } } },
  ],

  // --- Grimey as Fuck: Trash Panda v2
  k848c6294: [
    { name: 'OGTP', finish: { body: '#8a8494', mask: '#34323a', blaze: '#e4e0ea', ear: '#e4dcec', inner: '#8c8894', nose: '#1b1a1f', eye: '#7c7c88', goo: '#a0c8b4', tongue: '#e0506c' } },
    { name: 'Contaminated Corgi', art: 'trashpandacorgi', finish: { body: '#a86034', mask: '#8c4c28', blaze: '#f0e8dc', inner: '#6c4430', ear: '#a05c34', nose: '#1c1a1c', eye: '#2c2422', goo: '#7cd0b8', tongue: '#e4606c' } },
    { name: 'Shapeshitter', finish: { body: '#7c6cd0', eye: '#e88c70', tongue: '#7060c4', mouth: '#4a3c94', tooth: '#9080dc' } },
    { name: 'Prototype', art: 'trashpandashag', finish: { body: '#e83c8c', mask: '#f04c98', eye: '#a8acb4', tongue: '#d83080', mouth: '#2a1420', tooth: '#e86ca4' } },
    { name: 'Nookie Monster', art: 'trashpandapupil', finish: { body: '#2850c0', eye: '#e4e4ec', nose: '#1c3c98', tongue: '#2448b0', mouth: '#142050', tooth: '#ecebf0' } },
  ],

  // --- Bad and Booj Keys: Qoala
  k5de08222: [
    { name: 'Qoala', finish: { body: '#8c847c', ear: '#d4ccc0', leaf: metal('#a47c30'), eye: '#1a171a', nose: '#1c1a1e', fur: '#b4aca0' } },
    { name: 'Bubble Qoala-Tea', finish: { body: '#ac90d4', leaf: '#f0cc3c', eye: '#58c0b4', nose: '#74ccc0', fur: '#8c74b4' } },
    { name: 'Qoala #3', finish: { body: metal('#d8982c'), leaf: '#38281c', eye: '#ec5038', fur: '#7c4c1c' } },
    { name: 'BAD Batch #6', finish: { body: flaked('#28242e', '#c8c4d8', 0.2), ear: '#483490', leaf: '#2c9c8c', eye: '#ece8e8', fur: '#443088' } },
    { name: 'Shiner', art: 'qoalashiner', finish: { body: '#7c7064', leaf: '#ccb078', eye: '#74c0c4', nose: '#2c2624', fur: '#6c6054' } },
  ],

  // --- Sludgekidd: Bub v2
  ke3eb81c7: [
    { name: 'OG', finish: { body: '#d8789c', eye: '#f1efec', gum: '#a84c70', wart: '#34343c', horn: '#a0c42c', tooth: '#f3f1ec' } },
    { name: 'Nightmare', finish: { body: '#26242a', eye: '#cc2420', gum: '#1a181c', tooth: '#c82824', socket: '#141216' } },
    { name: 'Irish Luck', finish: { body: flaked('#2c9c24', '#c8ec5c', 0.3), gum: '#1c6c1c', eye: '#f1efec', wart: metal('#a8a8a4'), tooth: '#f1efec', socket: '#1c6c1c' } },
    { name: 'Bell Collector', art: 'bubblues', finish: { body: metal('#b4603c'), face: metal('#8c5430'), gum: '#5c3420', eye: '#dce4f4', tooth: '#e8e6f0', wart: '#dcdce4', socket: '#3c281c' } },
    { name: 'Heavy Machinery', finish: { body: '#7c8280', gum: '#e8d830', eye: '#8c9290', wart: '#26282c', horn: '#e0c828', tooth: '#efede8', socket: '#54585a' } },
  ],

  // --- Sludgekidd: Skidd
  k15f2faa: [
    { name: 'Creature of the Night (Variant 2)', finish: { body: '#6c3c98', limb: '#74747a', inner: '#d86c74', tooth: '#f1ece2', tongue: '#e47078', mouth: '#38204c' } },
    { name: 'Max Repel', finish: { body: '#2c78dc', inner: '#6c2c68', tongue: '#24202a', mouth: '#1a1820', tooth: '#f0d8dc', claw: '#ccc0e0' } },
    { name: 'Blood Alter', finish: { body: '#8c2424', limb: '#c43430', inner: '#481c20', tooth: '#b03030', tongue: '#b43030', mouth: '#381418' } },
    { name: 'Enchanted Gold', finish: { body: metal('#a87424'), limb: metal('#d89c34'), inner: '#40280c', tooth: metal('#d8a440'), tongue: metal('#a87424'), mouth: '#30200c' } },
    { name: 'Ghostface', finish: { body: '#4c4640', limb: '#e8e0d4', inner: '#342e2c', tooth: '#ece4d8', tongue: '#dcd4c8', mouth: '#262020' } },
  ],

  // --- Lividity: Viscera v2
  k26d1553a: [
    { name: 'Hellfire', finish: { body: '#941e08', rib: '#f8542c', gut: '#30181a' } },
    { name: 'Rebirth', finish: { body: '#38424c', rib: '#8c98a4', gut: '#d42020' } },
    { name: 'S(k)IN', art: 'visceraskin', finish: { body: '#7c5648', rib: '#e4b8a4', sternum: '#f08c24', gut: '#4c4a58' } },
    { name: 'Glacier', art: 'visceraspots', finish: { body: '#182474', rib: '#4064e4', gut: '#4c9cdc', bead: '#64b0ec' } },
    { name: 'Clay Master', finish: { body: '#583424', rib: '#bc8064' } },
  ],

  // --- Artkey: Esc-Ape
  kfe51945c: [
    { name: 'Tamarins 2', finish: { body: '#ec7424', lip: '#5c5c60', lid: '#f49438', eye: '#f1ece4', tooth: '#c4bcb0', tongue: '#eca870', mouth: '#38302e', ear: '#34323a', crest: '#4c3024' } },
    { name: 'Gibon 1', finish: { body: '#34343a', lip: '#2a2a30', lid: '#dcdce0', eye: '#e8388c', tooth: '#c8c0b8', tongue: '#ec4090', mouth: '#1a181c', ear: '#ececec', crest: '#f04ca0' } },
    { name: 'Nasalis 1', finish: { body: '#f4c020', lip: '#ecd47c', lid: '#f8d048', eye: '#4cb428', tooth: '#f0dc8c', tongue: '#34b430', mouth: '#a48018', ear: '#4c2c18', crest: '#4cb428' } },
    { name: 'Azure 2', finish: { body: '#30309c', lip: flaked('#1c5cb0', '#6cc0ec', 0.2), lid: '#4848b8', eye: '#ec5434', tooth: '#a4dcec', tongue: '#f4542c', mouth: '#181c40', ear: '#f46c30' } },
    { name: 'Albino 1', finish: { body: '#ece6d4', lid: '#f3efe2', eye: '#2cc050', tooth: '#f1ecdc', tongue: '#34d048', mouth: '#b8ac94', ear: '#2c2a30', crest: '#38c050' } },
  ],

  // --- Bad Habit Caps: The Nar
  k95a1cef9: [
    { name: 'Dark Dolch', finish: { body: '#2c2c30', face: '#f0f0f0', goggle: '#4a4a50', lens: '#7cd0e8', mask: '#4c4a50', filter: '#f04860', grille: '#5a5054' } },
    { name: 'Frostbite', finish: { body: clear('#2c64e0', 0.3), face: '#f6f8fc', goggle: '#f090ac', mask: '#f49cb4' } },
    { name: 'Royal Saint', finish: { body: '#5c2c94', face: '#f2eef6', goggle: '#6cd8bc', mask: '#74726e' } },
    { name: 'Matcha', finish: { body: '#6c4c24', face: '#8ce088', goggle: '#7c5c34', mask: '#b08c50' } },
    { name: 'GMK Hammerhead', finish: { body: '#28343c', face: '#f1efec', goggle: '#2c6c78', lens: '#5ccccc', mask: '#4cdcb8' } },
  ],
  // --- P.Craft Studio: Limited Raffle: LeOni
  kfb56c42e: [
    { name: 'Scandi', art: 'leoniscandi', finish: { body: '#5ca0c4', braid: '#d4d4e4', lock: '#e4bcd0', cuff: '#f0a444', horn: '#f0a040', crest: '#e8eef0', brow: '#5a9cc4', face: '#ecdce8', eye: '#f0a040', lip: '#f0a040', roll: '#e8bcd0', tuft: '#e4b4cc' } },
    { name: 'Awaken', art: 'leoniawaken', finish: { body: '#24385c', braid: '#24385c', lock: '#283c60', cuff: '#8cc8e0', horn: '#ec3058', crest: '#a8dcec', brow: '#9cd4e8', face: '#f4dc40', eye: '#ec3058', lip: '#ec3058', roll: '#ec3058' } },
    { name: 'Laser', finish: { body: '#6068b4', braid: '#40bcd0', lock: '#2c2838', cuff: '#f4445c', horn: '#f4445c', crest: '#64ccd4', brow: '#6068b4', face: '#64d0d4', eye: '#f4445c', lip: '#f4445c', roll: '#f4445c' } },
    { name: 'GMK Blot', finish: { body: '#cc2c34', braid: '#343034', lock: '#343034', cuff: '#f1efec', horn: '#f1efec', crest: '#d8342c', brow: '#3c383e', face: '#f1efec', eye: '#fbf9f4', lip: '#343034', roll: '#383438', tuft: '#f1efec' } },
    { name: 'ePBT BeTheOne', art: 'leonibetheone', finish: { body: '#245c70', braid: '#64cc68', lock: '#24607c', cuff: '#f4b058', horn: '#f45c34', crest: '#f0b058', brow: '#f0a850', face: '#f0c078', eye: '#e83c2c', lip: '#f4502c', roll: '#f4502c', tuft: '#c480d0' } },
  ],
  // --- MelonKeys: SS DMG
  k698be0c2: [
    { name: 'Kiwi', art: 'ssdmgkiwi', finish: { body: '#24ccb4', rib: '#e8e8e4', ring: '#d8d4d0', mane: '#9470d0', face: '#fff2f0', lash: '#e03c48', eye: '#e84c64', cheek: '#dc78d0', book: '#acd420', collar: '#34303c' } },
    { name: 'Distinguished', art: 'ssdmgdistinguished', finish: { body: '#6c3c94', rib: '#7c4ca4', ring: '#9c98a4', mane: '#fc8484', face: '#fcd4b4', lash: '#3c2440', eye: '#c8405c', cheek: '#f47c30', book: '#5c3478', collar: '#c8c0d0' } },
    { name: 'Rem', art: 'ssdmgrem', finish: { body: '#2c2c30', rib: '#f1efec', ring: '#5c3cb4', mane: fade('z', '#dcd4f0', '#64acec', '#5ca4e8'), face: '#fee6da', lash: '#f07430', eye: '#2c90c4', cheek: '#f47434', book: '#38363a', candy: '#f1efec', collar: '#4c34a0' } },
    { name: 'Rin', art: 'ssdmgrin', finish: { body: '#2c50c0', top: '#4c4838', ring: '#2c58cc', mane: '#6c4030', face: '#fff0ea', lash: '#30302c', eye: '#d8a44c', cheek: '#b438c0', book: '#dcccd8', candy: '#f88030', collar: '#383838' } },
    { name: 'The Grid', art: 'ssdmggrid', finish: { body: '#2c4458', top: '#283c4c', ring: '#7c90a0', mane: '#28b4b8', face: '#d8e8cc', lash: '#1c5468', eye: '#2c8ca0', cheek: '#2c98b0', book: '#24405c', collar: '#24405c' } },
  ],
  // --- T-Art Universe: Drake
  k20c4ae42: [
    { name: 'Taro (rerun)', art: 'draketaro', finish: { body: '#b084e8', frame: '#fcc414', visor: '#38c8a4', horn: '#b488ec', badge: '#24ccac', mouth: '#f0b820', pit: '#5c3c9c' } },
    { name: 'Blue Samurai', art: 'drakesamurai', finish: { body: '#2868d8', frame: '#383a40', visor: '#1c2c48', horn: '#2c64d0', badge: '#f8b820', fang: '#404248', mouth: '#163c8c', pit: '#0c2454' } },
    { name: 'Kami', art: 'drakekami', finish: { body: '#6c6e74', frame: '#e8301c', visor: '#24202c', horn: '#3a383c', badge: '#f1ece0', gem: '#e8341c', mouth: '#34343a' } },
    { name: 'Venom', art: 'drakevenom', finish: { body: '#4c4852', frame: '#f074d8', visor: '#e888dc', horn: '#38343c', badge: '#f07cd8', fang: '#f1efec', gem: '#dcd8dc', mouth: '#f08cdc' } },
    { name: 'LunarNewYear', art: 'drakelunar', finish: { body: '#5838cc', frame: '#4c2cb8', visor: '#9c74e8', horn: '#e4b44c', badge: '#5030bc', fang: '#e8b84c', gem: '#e8b84c', mouth: '#34208c', pit: '#1c1050' } },
  ],
  // --- Crystal Pieces: Shenrong
  k46159355: [
    { name: 'Eternal', art: 'shenrongstars', finish: { body: '#3cc42c', belly: '#f0ecb8', eye: '#fc4048', crest: '#6c3cd8', antler: '#a85c30', ear: '#6438b8', claw: '#f4f0e6', collar: '#e8ecf0', orb: clear('#f49420', 0.3) } },
    { name: 'Porunga', art: 'shenrongstars', finish: { body: '#1c6848', belly: '#f6e8c0', eye: '#fc4048', crest: '#2c2c38', antler: '#2c9c4c', ear: '#343040', claw: '#2c2a34', collar: '#f4e0b4', orb: clear('#f49420', 0.3) } },
    { name: 'Black Smoke', art: 'shenrongstars', finish: { body: '#3464d0', lip: '#8c84d4', belly: '#7484e0', eye: '#fc4040', crest: '#2858c4', antler: '#2c5c4c', ear: '#283468', claw: '#d4d4dc', collar: '#5c3498', orb: clear('#ec7c1c', 0.3) } },
    { name: 'Ultimate', art: 'shenrongstars', finish: { body: '#e42c1c', lip: '#f09cb0', belly: '#f0a4b0', eye: '#f8dc28', pupil: '#fcf4b0', crest: '#e0ac34', antler: '#dca830', ear: '#f0e8b0', claw: '#f4c02c', collar: '#58b0cc', orb: clear('#e8481c', 0.3) } },
    { name: 'Super', art: 'shenrongstars', finish: { body: flaked('#dca42c', '#fce880', 0.2), lip: '#f4a024', belly: '#f09c1c', eye: '#f4ece4', pupil: '#d83428', crest: '#e0b038', antler: '#d49c2c', ear: '#f4822c', claw: '#ece4d8', collar: clear('#ec3c20', 0.3), orb: clear('#ec3c1c', 0.3) } },
  ],
  // --- Zy.cap: Herold
  k91a9fee5: [
    { name: 'Marshmallow', art: 'heroldmarshmallow', finish: { body: '#84d8a8', strap: '#44bcd8', face: '#f8b8c4', mask: '#fce094', button: '#26262a', horn: '#2c9c60', hair: '#ec6c84', mane: '#f0889c', ear: '#f4a0a8', bead: '#fcf6ec' } },
    { name: 'Noface', art: 'heroldnoface', finish: { body: '#5c5c62', strap: '#34343a', face: '#f1f0ee', mask: '#38383e', button: '#26262a', horn: '#6c6e76', hair: '#a4a6ae', mane: '#8c8e96', ear: '#d8d4dc', bead: '#6c5880' } },
    { name: 'Dracula', art: 'herolddracula', finish: { body: '#c42448', strap: '#44444c', face: '#ece8fa', mask: '#6c40bc', button: '#26262a', horn: '#dc3850', hair: '#ec2c30', mane: '#dc2c3c', ear: '#d4ccf0', bead: '#8c80a8', eye: '#2c2420' } },
    { name: 'Jade', art: 'heroldjade', finish: { body: '#188c60', strap: '#54302c', face: '#f0d4c0', mask: marble('#3c4c40', '#5c3834', '#24503c'), button: '#26262a', horn: '#1c7c50', hair: '#28cc5c', mane: '#1c9454', ear: '#f0ccb8', bead: '#2c5c48' } },
    { name: 'Na’vi', art: 'heroldnavi', finish: { body: '#4cb4e0', strap: '#6434b0', face: '#5cc4e8', mask: '#7030a8', button: '#26262a', horn: '#fca430', hair: '#68b8dc', mane: '#a0f070', ear: '#94d8f0', bead: '#b0f49c', stitch: '#a8f484' } },
  ],
  // --- Animech: Ricko
  kff1f7ee0: [
    { name: 'Carbon', art: 'rickocarbon', finish: { body: '#f48c28', ear: '#58544e', tip: '#f8a04c', lamp: '#f4ece0', snout: '#d8c0a4', nose: '#f48428', face: '#f0cca0', brow: '#4c4844', eye: '#f08c20', guard: '#f4ac84', pad: '#44403c', chest: '#5c564e' } },
    { name: 'Bushido', art: 'rickobushido', finish: { body: '#dc2c28', ear: '#2878b0', tip: '#f1efec', lamp: '#58b0dc', snout: '#4c4a50', nose: '#e8443c', face: '#f4c48c', brow: '#d42c2c', eye: '#8c4038', guard: '#dc2c2c', pad: '#2c80b4', chest: '#2c74a4' } },
    { name: 'Mictlan', art: 'rickomictlan', finish: { body: '#3c3a40', ear: '#ece8e8', tip: '#f4a040', lamp: '#58bcd8', snout: '#e454b4', nose: '#c890dc', face: '#76747a', brow: '#8cd0e0', eye: '#d468cc', guard: '#a868cc', pad: '#b87cd8', chest: '#dc4cac' } },
    { name: 'Sweeties', art: 'rickosweeties', finish: { body: '#1ca4dc', ear: '#f470a4', tip: '#f4ecec', lamp: '#64c8bc', snout: '#f4689c', nose: '#ecb058', face: '#f8d4d4', brow: '#f07cac', eye: '#6460b4', guard: '#ec4c88', pad: '#f0b058', chest: '#2888c0' } },
    { name: 'Winter Warriors', art: 'rickowinter', finish: { body: '#e8eaee', ear: '#6c3428', tip: '#f0a430', lamp: '#f0a430', snout: '#e4e6ec', nose: '#8c3c34', face: '#e4e8f0', brow: '#2c60a4', eye: '#f0a030', guard: '#2c60a4', pad: '#2c5c9c', chest: '#7c3c2c' } },
  ],
  // --- LandCaps: Capruda
  k7b2cd5ef: [
    { name: 'Dirgahayu', finish: { body: '#d83420', crown: '#f0ece8', band: '#d8702c', brow: '#f1efec', eye: '#e8e4dc', pupil: '#3c5058', cheek: '#dc3820', beak: '#fcc818', tongue: '#d8402c', scroll: '#f0e8e4' } },
    { name: 'Yellowlime', finish: { body: '#74b820', crown: '#dcdc28', band: '#ccd42c', brow: '#dcdc24', eye: '#eef0e4', pupil: '#eef0e4', cheek: '#b4cc24', beak: '#fcd41c', tongue: '#f4f0dc', scroll: '#d4d828' } },
    { name: 'Nightfog', finish: { body: '#38363a', crown: '#eeece8', band: '#e4e2de', brow: '#f1efec', eye: '#e8342c', pupil: '#f04838', cheek: '#6c6a6e', beak: '#f6f2ee', tongue: '#e8382c', scroll: '#eae8e4' } },
    { name: 'Joker', art: 'caprudajoker', finish: { body: '#7c48b4', crown: '#8c54c4', band: '#7c4cb8', brow: '#b4d838', eye: '#c8dcf0', pupil: '#2c6cac', cheek: '#f1efee', beak: '#f0e8e8', lower: '#d8403c', tongue: '#a82c34', scroll: '#9058c8' } },
    { name: 'Dragonleaf', finish: { body: '#28b8a0', crown: '#2cd8b8', band: '#28ccb0', brow: '#2cdcbc', eye: '#6c2c94', pupil: '#4c2470', cheek: '#24b8a4', beak: '#2ce0bc', tongue: '#982c84', scroll: '#2cd4b8' } },
  ],

  // --- KBK-KWK: Vandal: Chopped and Screwed
  k85f18eaa: [
    { name: 'Galentines', finish: { body: '#ee6a9c', eye: '#9a3cc0', slit: '#b4687a', pit: '#4a3480', mouth: '#5a4498', tooth: '#dcd2ee' } },
    { name: 'Lizard Wizard', finish: { body: '#1f7a42', mid: '#e8e8e4', eye: '#b8442c', pit: '#4a2420', mouth: '#e8d8cc', tooth: '#e8d8cc' } },
    { name: 'Klowny', art: 'vandalspiral', finish: { body: '#34333a', eye: '#e6dccc', slit: '#f0e6de', pit: '#17161a', mouth: '#6a666c', tooth: '#ece2d2' } },
    { name: 'Hexagram', finish: { body: '#4c5654', eye: '#e2432c', pit: '#201618', mouth: '#8a2a26', tooth: '#d8cfc0' } },
    { name: 'Pusha Man', art: 'vandalpink', finish: { body: '#2f8fd4', eye: '#f0e8ec', slit: '#3a6c9c', pit: '#1c3c66', mouth: '#ece6e2', tooth: '#ece6e2' } },
  ],
  // --- Matae Keycaps: Goerita
  k3284148d: [
    { name: 'Cucumber', finish: { body: '#1fa07c', eye: '#f2f0ea', pupil: '#3a3c40', mouth: '#0f5a48' } },
    { name: 'Red Apple', finish: { body: '#b41c1c', eye: '#f4ece8', mouth: '#5a0e10' } },
    { name: 'Red Beard', finish: { body: '#34343a', eye: '#e8442c', beard: '#ea4a30', mouth: '#19181c' } },
    { name: 'Neon Terong', finish: { body: '#5a3cc0', eye: '#e2ee3a', beard: '#dcea34', mouth: '#2a1c60' } },
    { name: 'Baby Pink', finish: { body: '#f4a4c0', eye: '#3a2630', mouth: '#a85a78' } },
  ],
  // --- Ato Works: Kobutsu
  kbe9987c5: [
    { name: 'Avoidance', finish: { body: '#c02638', eye: '#e2f0f2', iris: '#4a3438', plug: '#dceef2' } },
    { name: 'Don’t Spill The Taro', art: 'kobutsutaro', finish: { body: '#c2aeea', eye: '#eee23c', iris: '#3c8a4c', plug: '#e6d63a' } },
    { name: 'Evil Eye', art: 'kobutsuevil', finish: { body: '#6cc0e4', eye: '#f0f4f6', iris: '#1c54a8', plug: '#eef2f4' } },
    { name: 'You’ll Float Too', art: 'kobutsufloat', finish: { body: '#e4dce8', eye: '#f0dcd0', iris: '#d2452c', plug: '#c8283a', mouth: '#c8303e' } },
    { name: '49 problems', finish: { body: '#8c8478', eye: '#c82c42', iris: '#3a2024', plug: '#cc3248' } },
  ],
  // --- Bludgeoned Kaps: jAnus v1.5
  k34a51984: [
    { name: 'Pumpkin Snatch', art: 'janus15cross', finish: { body: '#f4701c', eye: '#f0e2dc', pupil: '#241c1c', tooth: '#f6f0e4', crack: '#a83c10' } },
    { name: 'HellStar', art: 'janus15star', finish: { body: '#35323a', eye: '#d6e02c', tooth: '#d2dc2c', brain: '#dce82c', crack: '#17151a' } },
    { name: 'ButtPunch', finish: { body: '#6f86ea', eye: '#f0eef4', pupil: '#2c2a58', tooth: '#4cc0dc', brain: '#f07cc0', crack: '#4048a4' } },
    { name: 'The Witnesses', art: 'janus15blood', finish: { body: '#e4dfdc', eye: '#f2ecea', pupil: '#2c2624', tooth: '#e8773a', brain: '#d4481e', crack: '#8a8280' } },
    { name: 'Skin Wrap', finish: { body: '#eb9a62', eye: '#f2ece4', pupil: '#4a3428', tooth: '#f4eee0', brain: '#b82844', crack: '#a8323c' } },
  ],
  // --- Booper-Omniclectic: Lilith v2
  k794d185c: [
    { name: 'Hyperfuse - Ghost', finish: { body: '#eceef0', horn: '#7a3cac', spike: '#4cc4cc', eye: '#8248ac', lip: '#3cc4cc', ring: '#a8a89c' } },
    { name: 'Kirsche', art: 'lilith2kirsche', finish: { body: '#f8823a', hood: '#e02c34', horn: '#4cb04c', spike: '#7a5cc0', eye: '#f8d81c', lip: '#1c4cc0', ring: '#2c9458' } },
    { name: 'Familiar', art: 'lilith2tears', finish: { body: '#15906a', hood: '#127a5a', horn: '#3c4a3a', spike: '#a8885a', eye: '#f04c2c', pupil: '#1c1618', lip: '#e2907a', ring: '#c8a24a' } },
    { name: 'Shipwreck', finish: { body: '#62606a', hood: '#504e58', horn: '#9c5c2c', eye: '#f28a2c', pupil: '#3a1c14', lip: '#a4642e', ring: '#b4562c' } },
    { name: 'First Cast', art: 'lilith2kohl', finish: { body: '#c49ad0', hood: '#a878b0', horn: '#8a6470', spike: '#7a4660', eye: '#f4e6c4', lip: '#7a3ca0', ring: '#e8b83c' } },
  ],
  // --- Dalifu Caps: Frank
  k4b52b1d4: [
    { name: 'Gold in the Forest (OG)', finish: { body: '#1f8a4c', hair: '#2c2c30', clamp: '#eab03a', eye: '#0f3c24' } },
    { name: 'deCipher “FU”', finish: { body: '#3cb8a0', hair: '#8c9298', clamp: '#9a52b8', eye: '#1c5c54' } },
    { name: 'Put A Smile On', art: 'franksmile', finish: { body: '#ecebea', hair: '#1f9a44', clamp: '#f0b428', eye: '#1c1a1e', lip: '#b82844' } },
    { name: '34,969 (count)', art: 'frankgoatee', finish: { body: '#b488d4', hair: '#36343a', clamp: '#ecb438', eye: '#3c2a48', lip: '#6a4488' } },
    { name: 'Bold as Brass', finish: { body: metal('#a08444'), clamp: '#86a49c', bolt: metal('#8a7038'), eye: '#2e2618' } },
  ],
  // --- Backward Caps: RMF (Resting Meh Face)
  kb16f74ae: [
    { name: 'Pepe', finish: { body: '#5cae50', eye: '#efe6d8', pupil: '#241c1a', mouth: '#d2342c' } },
    { name: 'Yuwatch', art: 'rmfdots', finish: { body: fade('z', '#a07c50', '#6c5640', '#5a4a3c'), eye: '#f4e8dc', mouth: '#33281f' } },
    { name: 'Spray Tan', art: 'rmfrim', finish: { body: '#c8683a', eye: '#1f7ce8', mouth: '#7a3620' } },
    { name: 'Pink Meh-lonade', finish: { body: { c: ['#ee8ca0', '#f0a040', '#ecc030', '#e8a83c'], mix: 'fade', axis: 'z' }, brow: '#f0c838', eye: '#e08c3c', mouth: '#a8582c' } },
    { name: 'Tru No Face', art: 'rmfnoface', finish: { body: '#30333a', eye: '#f4f4f2', mouth: '#15161a' } },
  ],
  // --- PrimeCaps: TRDL2
  kf73ba92a: [
    { name: 'Breaker Fun', finish: { body: '#6c44b0', eye: '#1fb0a8', base: '#4a3080' } },
    { name: 'Cyanocorax', finish: { body: '#2f9c84', lid: '#58d078', beak: '#38b4e8', eye: '#1d1b22', neck: '#3aa860' } },
    { name: 'Flameborn', art: 'trdlflame', finish: { body: '#c4442c', lid: '#f0a42c', beak: '#f8d430', eye: '#ece4e0', lip: '#d8582c', neck: '#4a7c98', base: '#c43040' } },
    { name: 'Pale Dangler', finish: { body: '#6cace4', lid: '#c4def4', beak: '#d2e6f4', eye: '#f4f0ec', lip: '#5a9ee0', neck: '#6a6e78', base: '#5aa4ea' } },
    { name: 'Gonzo', finish: { body: '#2f8cf0', eye: '#f4d228', pupil: '#1c1a1c' } },
  ],
  // --- Artkey: Jack Bald
  ke27dfebc: [
    { name: 'Original', finish: { body: '#f0b88c', beard: '#94331c', brow: '#7c2c1a', eye: '#28343a' } },
    { name: 'Hyperfuse', finish: { body: '#3cc4dc', beard: '#6440b0', eye: '#eaf2f2' } },
    { name: 'Carbon', finish: { body: '#3c3e44', beard: '#f47c1c', eye: '#f2ece0' } },
    { name: 'Terminal', finish: { body: '#3a3d42', beard: '#62b82c', eye: '#eef0e8' } },
    { name: 'Blue Santa', finish: { body: '#3c9cc4', beard: '#ecebe8', eye: '#e8d8a0' } },
  ],
  // --- BladeMX: Strider
  ka464faf5: [
    { name: 'Taro', finish: { body: '#38407c', band: '#4cd8ec', slot: '#2c3260', eye: '#fcf23c', mask: '#b8b8f0' } },
    { name: 'iPapi', finish: { body: '#ecd6cc', band: '#ee3c5c', eye: '#3c3638', mask: '#4c4a50' } },
    { name: 'Ocean Dolch', finish: { body: '#5a5e66', band: '#62bcdc', slot: '#33363c', eye: '#24262a', mask: '#84878c' } },
    { name: 'Vape', finish: { body: '#6460b8', band: '#f03c84', slot: '#544ea8', eye: '#5a54b0', mask: '#3c3088' } },
    { name: 'Kunoichi', art: 'striderstare', finish: { body: '#36363c', band: '#dcc4b0', slot: '#cdb09c', eye: '#f4f0ec', mask: '#2c2b30' } },
  ],
  // --- Goldenstar Keycap: El Tiga
  k2120fcd1: [
    { name: '1976', finish: { body: '#4a2a22', pelt: '#7c4630', tuft: '#f4761c', tigereye: '#ecd07a', nose: '#f4761c', fang: '#3cc4b4', face: '#d42c2c', eye: '#ecc868', lip: '#4a241c', plate: '#f0cc74', ear: '#d23a34' } },
    { name: 'MossyStone', finish: { body: '#4a4a50', pelt: '#c2bfca', tuft: '#8ed41c', tigereye: '#54565c', fang: '#94d42c', face: '#bcb0b4', eye: '#9cd830', lip: '#3a3a40', lobe: '#46464c' } },
    { name: 'Gloom', finish: { body: '#28384c', pelt: '#3f5a78', tuft: '#f07c94', tigereye: '#ec4a3c', nose: '#ee8494', fang: '#ecb878', face: '#ec4c3c', eye: '#f2a03c', lip: '#28323e', beard: '#ec6a64', plate: '#ee7c9c', ear: '#ecb878' } },
    { name: 'Kaiju', finish: { body: '#3c2a2c', pelt: '#6a4c4c', tuft: '#1f6a62', tigereye: '#f0641c', nose: '#286e62', fang: '#eccb74', face: '#f0e0a4', eye: '#f0641c', lip: '#33282a', plate: '#2a7468', ear: '#f0641c' } },
    { name: 'Caramel', finish: { body: '#4c2c24', pelt: '#de7c22', tuft: '#4cbcec', tigereye: '#3c2a24', fang: '#4cb8e4', face: '#ece6dc', eye: '#c8a83c', lip: '#4a2c24', beard: '#f2c42c', plate: '#e88a28', ear: '#f2c42c' } },
  ],

  // --- Unknown Keycaps: Agent “the OG”
  kfafa5a2e: [
    { name: 'Original', finish: { body: '#a89c78', hat: '#5c4c40', glass: '#84e0c4', lens: '#c4bc94', stache: '#f0eee8', sleeve: '#5c3c98' } },
    { name: 'Jokir', art: 'agentjokir', finish: { body: '#eceae8', hat: '#5c4888', glass: '#f4f2ee', lens: '#4c4850', stache: '#4ca428', lip: '#d82c20', sleeve: '#ece8f0' } },
    { name: 'Doramon', finish: { body: '#e6e6e8', hat: '#2c78d4', glass: '#f4f4f4', lens: '#e4e8ec', nose: '#e02c20', stache: '#2c2a30', hair: '#c4dcf0', beard: '#d42c24', sleeve: '#2c84dc' } },
    { name: 'Piccoli', finish: { body: '#2c8c1c', hat: '#5c3498', glass: '#f4f2ee', lens: '#84d020', nose: '#f04c98', stache: '#f2f0ec', beard: '#c0d888', sleeve: '#f43c98' } },
    { name: 'Grink', finish: { body: '#f42c60', hat: '#f08c9c', glass: '#2ca43c', lens: '#f43c68', stache: '#f4f0ec', hand: '#f0e8e4', sleeve: '#34b43c' } },
  ],

  // --- Doohickeys: Catsby
  k5a7a42bd: [
    { name: 'OG', finish: { body: '#6c4a34', fur: '#76767a', band: '#2c2826', eye: '#f0c020', muzzle: '#ece8e2', nose: '#e89098', tie: '#b8202c' } },
    { name: 'Pumpkin Patch', finish: { body: '#f45428', fur: { c: ['#b8684c', '#8c5644', '#4c3c38'], mix: 'marble' }, band: { c: ['#e85c30', '#5c4038'], mix: 'marble' }, eye: '#f0cc20', muzzle: '#38302e', nose: '#e8d434', shirt: '#e85c34', tie: '#2c7c3c', ear: '#4c3830' } },
    { name: 'Sparked Sleuth', finish: { body: '#8c5c40', fur: '#f8cc14', band: '#2c2624', eye: '#6c4030', pupil: '#f0ece4', muzzle: '#f4c818', nose: '#2c2422', cheek: '#e43424', tie: '#2c2624', shirt: '#f0ede6', ear: '#342a26' } },
    { name: 'Christmas Thief', finish: { body: '#d4242c', fur: '#5ca430', band: '#f2eeea', eye: '#e8d42c', pupil: '#b82424', muzzle: '#6cb03c', nose: '#2c5c24', tie: '#282426' } },
    { name: 'Midnight Blues', finish: { body: '#6c6c72', fur: '#2e2c32', band: '#1c94e4', eye: '#f0c81c', muzzle: '#34323a', nose: '#ec94a4', tie: '#2c84d0' } },
  ],

  // --- Just Another Keymaker: Cuddles
  k133b7259: [
    { name: 'Fiji Water', finish: { body: '#3c98dc', fin: '#4cd450' } },
    { name: 'Yellow Tang', finish: { body: '#f8b810', fin: '#8c8488' } },
    { name: 'Algal Bloom', finish: { body: { c: '#c41c30', flake: '#ec5c60', density: 0.12 }, fin: '#f8bc28' } },
    { name: 'H. Pink Lovecraft', finish: { body: '#f87c98', fin: '#7c98dc' } },
    { name: 'Purpureal Abyss', finish: { body: '#6c3ca4', fin: '#2cb0b0' } },
  ],

  // --- Bogwitch Brie: Anopthia
  kaf018c95: [
    { name: 'Origins', finish: { body: '#b83c2c', horn: '#d84430' } },
    { name: 'Kitty', art: 'anopthiakitty', finish: { body: '#20b0c4', horn: '#ece4a0' } },
    { name: 'Topogayfic', art: 'anopthiatopo', finish: { body: '#4840a8', nose: '#e83c24', lip: '#f05024', lower: '#e83420', horn: '#f0ece8' } },
    { name: 'Ye’Shi', finish: { body: '#f8bc10', nose: '#2c68c8', lip: '#d42c38', horn: '#2c7058' } },
    { name: 'Waifu 02', art: 'anopthiawaifu', finish: { body: '#ec9ca4', nose: '#f4e4dc', lip: '#f4e8e0', horn: '#a4202c' } },
  ],

  // --- Fraktal Kaps: Halvar
  k5351be69: [
    { name: 'Kokomo', art: 'halvarkokomo', finish: { body: { c: ['#f2f0ec', '#2cb4c8', '#f2f0ec'], mix: 'marble' }, helm: '#2cb4c8', ball: '#f4f0e8', face: '#28a8c0' } },
    { name: 'Tokyo Drop', art: 'halvartokyo', finish: { body: '#2c2632', helm: '#9834b0', ball: '#6cd8dc', stache: '#8cdce4' } },
    { name: 'Day-glo-na Beach', finish: { body: '#f03c24', ball: '#d8f02c', brow: '#3ca49c', stache: '#2ca49c' } },
    { name: 'Intergalactic Strange-ulations', finish: { body: { c: '#38304c', flake: '#b88ce0', density: 0.3 }, ball: '#f2efe8', brow: '#eceae4', stache: '#f0ede6', eye: '#24202c' } },
    { name: 'Sir-Icka', art: 'halvarsiricka', finish: { body: '#e8eaec', helm: '#f8d414', ball: '#f0f0ee', pupil: '#24262e', eye: '#2c2824' } },
  ],

  // --- Gaia’s Creature: Pepper
  k76f058b1: [
    { name: 'Happy Farm', finish: { body: '#3cb4bc', spine: '#2c2a2e', hair: '#d8442c', hat: '#9cac24', bead: '#e44830', bead2: '#f0ece4', bead3: '#3c9cd4', sash: '#343034', leaf: '#4c6c34', pet: { c: ['#f4b820', '#f4b820', '#ec8428'], mix: 'marble' }, top: '#7c9c24', petblush: '#e8782c' } },
    { name: 'Picnic', finish: { body: '#f8ac5c', spine: '#6c9488', hair: '#f8a8a4', hat: '#a4c0d4', bead: '#f0dc7c', bead2: '#3c7c54', bead3: '#d8342c', sash: '#f4e8a8', leaf: '#a4c484', pet: '#f8b87c', top: '#a4c09c', petblush: '#ec4c30' } },
    { name: 'Watermelon', art: 'peppermelon', finish: { body: '#b4d074', spine: '#d83444', hair: '#3c805c', hat: '#e02c44', bead: '#b4d870', sash: '#f4ead4', leaf: '#94bc5c', shroom: '#f07c8c', pet: '#cce0a0', top: '#7cac54', petblush: '#f0505c' } },
    { name: 'Demon Slayer', finish: { body: '#3c3a3e', spine: '#f0a0bc', face: '#f6e0c0', eye: '#2c2624', blush: '#f0a4a4', hair: '#f4a0bc', hat: '#f0eeec', bead: '#f0eeec', sash: '#343236', leaf: '#8cb03c', shroom: '#ec84a8', pet: '#f4a4b8', top: '#6c9c2c', petblush: '#e85c74', cape: '#343236' } },
    { name: 'Takoyaki', finish: { body: '#f8e45c', spine: '#4c8c34', hair: '#8c3424', hat: '#b83428', bead: '#f0c838', bead2: '#5c9c3c', bead3: '#e86c28', sash: '#e8642c', leaf: '#4c8c3c', pet: '#f4eedc', top: '#74ac3c', petblush: '#ec6c58', cape: '#d8542c' } },
  ],

  // --- Gaia’s Creature: Glossa
  kf729057a: [
    { name: 'Honey Bee', finish: { body: '#f4d860', brain: { c: '#c8bc2c', clear: 0.35, flake: '#f8f4a8', density: 0.2 }, rim: '#e8b81c', jaw: '#d88c24', tongue: '#7c5c40', lid: '#e8a824', ear: '#ecc448', web: '#ec9c2c' } },
    { name: 'Cotton Candy', finish: { body: '#f4a4bc', brain: { c: '#f04c8c', clear: 0.35, flake: '#f8c4dc', density: 0.15 }, rim: '#a8c4ec', jaw: '#f4b8c8', tongue: '#94bcf0', lid: '#a4c0ec', ear: '#f4c8d4', web: '#f090a8' } },
    { name: 'Christmas', art: 'glossasnow', finish: { body: '#a86438', brain: { c: '#b41c2c', clear: 0.3 }, rim: '#f4e0b4', jaw: '#c42428', tongue: '#3c6c30', lid: '#b46c34', ear: '#9c5430', web: '#2c5830' } },
    { name: 'Halloween', finish: { body: '#8c74b0', brain: { c: '#302c34', clear: 0.15 }, rim: '#b8a0d4', jaw: '#f08c20', tongue: '#ec7820', lid: '#7c64a0', ear: '#6c5890', web: '#c0b8c4' } },
    { name: 'Pool Party', finish: { body: '#f8c41c', brain: { c: '#24a8d4', clear: 0.35, flake: '#c4f0f8', density: 0.15 }, rim: '#28b0dc', jaw: '#2cbcc4', tongue: '#ec5428', lid: '#f07828', ear: '#f07c24', web: '#e8542c' } },
  ],

  // --- Gaia’s Creature: Paddle
  k15350b9b: [
    { name: 'GMK Earth Tones', finish: { body: '#1cacb4', fur: '#b06430', muzzle: '#f8dcc0', nose: '#a05838', ear: '#c87c48', paw: '#d08440', tuft: '#187880', back: '#5c3424', ring: '#8c7c58' } },
    { name: 'Pool Party', art: 'paddlepool', finish: { body: '#24bcc4', fur: '#f4a824', muzzle: '#f8dcb4', nose: '#f0602c', ear: '#f47c24', paw: '#f89838', tuft: { c: ['#e8d02c', '#28b0c4'], mix: 'bands', axis: 'y', scale: 6 }, back: '#a8a048', ring: '#7ca83c' } },
    { name: 'Cotton Candy', finish: { body: '#a4c8f0', fur: '#f8a4bc', muzzle: '#f8d4dc', nose: '#f47c98', ear: '#a8c4f0', paw: '#f8a8bc', tuft: '#94b8ec', back: '#f4b4cc', ring: '#c4d8f4' } },
    { name: 'Christmas', finish: { body: '#4c7c3c', fur: '#b87448', muzzle: '#f4dcb8', nose: '#c8242c', ear: '#c88454', paw: '#c4804c', tuft: '#3c6838', back: '#7c4030', ring: '#a46444' } },
    { name: 'Happy Farm', art: 'paddledaisy', finish: { body: '#84ccd8', fur: '#5c7c34', muzzle: '#b4cc1c', nose: '#f0b81c', ear: '#ec6c3c', paw: '#9cc024', tuft: { c: ['#ec6440', '#f4e4d0'], mix: 'bands', axis: 'y', scale: 6 }, back: '#7c4c34', ring: '#6c5c50' } },
  ],

  // --- haoN: Carapace
  ke1db839f: [
    { name: 'Hunter', finish: { body: { c: '#d02430', metal: true }, plate: { c: '#44464c', metal: true }, lid: '#343438', horn: '#ece6cc', eye: '#e8941c' } },
    { name: 'jauz', art: 'carapacejauz', finish: { body: '#e8ecf4', plate: '#2c94e4', horn: '#3ca0ec', lid: '#74b4e8', tooth: '#f0f0f2', eye: '#e02428', gullet: '#d89ca4' } },
    { name: 'Dragon', finish: { body: { c: '#d8283c', metal: true }, lid: '#2c2024', horn: '#f0ead0', eye: '#4c2024' } },
    { name: 'MetalGreymon', art: 'carapacestripe', finish: { body: '#e08438', plate: '#34343a', lid: '#2c4468', horn: '#3c3c42', eye: '#2c6484' } },
    { name: 'Garchomp', finish: { body: '#c8303c', plate: { c: '#3450a0', metal: true }, lid: '#2c3c78', horn: '#f0c42c', eye: '#f0cc2c' } },
  ],

  // --- Jusherhoe: Sleeping Beastie
  kce3499fc: [
    { name: 'Lagoon Part 1', finish: { body: '#6cb4e4', eye: '#d42c3c', belly: '#ecd0a0', claw: '#f0e4c8' } },
    { name: 'Lagoon Part 2', finish: { body: '#28c4dc', eye: '#8cb83c', belly: { c: ['#28bcd4', '#8c98a4', '#28bcd4'], mix: 'fade', axis: 'x' }, claw: '#f0dcc4', spot: '#d8683c' } },
    { name: 'Untaroble', finish: { body: '#c8b4d0', eye: '#1cb4d0', tooth: '#ecdc18', belly: '#2c2a30', spot: '#20b4cc' } },
    { name: 'Juster [Jester Collaboration]', finish: { body: '#3c3c42', eye: '#a4a4ac', tooth: '#f0dcd0', claw: '#4c4a50', belly: '#c42c28' } },
    { name: 'Slime Sour', art: 'beastiedots', finish: { body: '#98dca8', eye: '#b0e4bc', tooth: '#f0eed8', belly: '#c4b42c', spot: '#2c84c8' } },
  ],

  // --- Bro Caps: BroBot: BBV3
  ka0cfe16c: [
    { name: 'Patriot', finish: { body: '#2458b4', ear: '#efeef2', eye: '#a8241c' } },
    { name: 'Circuit One', finish: { body: { c: '#f83a64', clear: 0.3 }, ear: '#24264c', eye: '#d02048', hex: '#c0204c' } },
    { name: 'Unit 01', finish: { body: '#6a3ab4', ear: '#2c2838', crest: '#6a3ab4', mouth: '#3ce04c', eye: '#7c1c24', hex: '#d02c2c', mask: '#64a4ec' } },
    { name: 'Handarbeit', finish: { body: '#e0281e', ear: '#7a3c9c', crest: '#f4bc1c', mouth: '#16905a', eye: '#f0eae0', hex: '#f4c01c', mask: '#f07428', brow: '#74c42c' } },
    { name: 'Heavy Metal', finish: { body: metal('#a8a8b0'), eye: '#ee2c1c', hex: metal('#a8a8b0') } },
  ],
  // --- Lilith Project: MECHA 03: V2
  ka012d86b: [
    { name: 'Quack', finish: { body: '#a9b6ac', crown: '#dcd62c', loop: '#22242a', brow: '#b2beb8', eye: '#1e2024', band: '#f07a28', under: '#d2d42c', mouth: '#b2beb8' } },
    { name: 'MedaBot', finish: { body: '#f4a01c', loop: '#22285c', eye: '#2cd44c', under: '#b4c4ec', mouth: '#22285c' } },
    { name: 'Darling', finish: { body: '#c0203c', crown: '#ecd8d6', brow: '#ecd8d6', eye: '#40c4c0', under: '#a4b4a4', mouth: '#f08030' } },
    { name: 'BRONZE V2', finish: { body: metal('#9a6248'), eye: '#f4dc8c', under: '#2f5c50', mouth: metal('#7a4a38') } },
    { name: 'Yellow (Neon)', finish: { body: clear('#e2dc20', 0.35) } },
  ],
  // --- Pixart Valley: Spaceboi
  kd7436eab: [
    { name: 'OG', finish: { body: '#eceae6', frame: '#2e3642', screen: '#e2e2e0', eye: '#343c48', box: '#2e3642', btn: '#2a7cc4', knob: '#e03440' } },
    { name: 'N.A.S.A', finish: { body: '#f0eeea', frame: '#2464cc', screen: '#eceae6', eye: '#34363a', panel: '#ee7a34', box: '#f0eeea', btn: '#d42c44', knob: '#2c7cdc', ear: '#ee7434', tab: '#d42c44', foot: '#ee7434' } },
    { name: 'Mictlan (Orange)', finish: { body: '#fa7e1c', frame: '#a45cd0', gap: '#d82c24', screen: '#f4ece4', eye: '#f434d4', eyeb: '#f8a41c', panel: '#4cc4d8', box: '#2a2430', btn: '#f0a828', knob: '#f060d0', ear: '#a45cd0', tab: '#f8b02c', foot: '#f4ece4' } },
    { name: 'Pastel - Yellow', finish: { body: '#f8e4a8', frame: '#74c0e4', gap: '#5aa4cc', screen: '#f4e4e8', eye: '#a89ae0', panel: '#ee86b4', btn: '#f2ecf0', knob: '#f6dc6c', ear: '#ee86b4', tab: '#74c0e4', foot: '#ee86b4' } },
    { name: 'T-Ro', finish: { body: '#3a3a40', frame: flaked('#b4b4b8', '#f0f0f4', 0.3), screen: '#4a4a50', eye: '#c43c34', panel: flaked('#a4a4a8', '#f0f0f4', 0.3), box: '#4a4cb4', btn: '#5cb0c8', knob: '#f0f0ee', ear: '#b8b8bc', tab: '#5458c4', foot: '#b4b4b8' } },
  ],
  // --- Mastonon.kaps: KeyBob
  ke28165c6: [
    { name: 'Houhai OG', finish: { body: '#343c50', meat: '#5a3c30', stick: '#ecd884', coal: '#8c2420', brick: '#16161c' } },
    { name: 'Houhai red', finish: { body: '#e03c24' } },
    { name: 'Houhai blue', finish: { body: '#1f62b8' } },
    { name: 'Houhai green', finish: { body: '#1a9c74' } },
    { name: 'Houhai yellow', finish: { body: '#f0ac14' } },
  ],
  // --- PrimeCaps: Al Bumen: Sunny Side
  kf3701ce5: [
    { name: 'Natsu Blue', art: 'albumenpocari', finish: { body: '#1c34b4', face: '#d2dcec', eye: '#2494ec' } },
    { name: 'Larry in the sky with Diamonds', finish: { body: flaked('#8cb4b8', '#d0b4ec', 0.2), rim: '#b8a4d4', face: '#f2cf9c', eye: '#2ca4dc' } },
    { name: '\\ Charles Renown', art: 'albumencharles', finish: { body: '#f8b81c', face: '#3cb894', eye: '#fa4c64' } },
    { name: 'Radioactive Grandpa', finish: { body: marble('#1c3c6c', '#2c8c4c', '#f0802c', '#4c9c3c', '#e8a02c'), face: '#aaa8bc', eye: '#4ce41c' } },
    { name: 'The Last pack', art: 'albumenpack', finish: { body: '#ece8e8', rim: '#a41820', face: '#efe6de', eye: '#a81c2c' } },
  ],
  // --- Creasi Workshop: TOR07
  kbf0b27ba: [
    { name: 'Laser', finish: { body: '#403c48', glass: { c: '#f8588c', clear: 0.3 }, band: '#e83850', num: '#3cc4d0', pod: '#44349c', lens: '#8ce4f0', frame: '#34343c', skull: '#f45c74', cheek: '#4c3cac', cuff: '#ee3c50', chin: '#44349c', ear: '#f04c5c' } },
    { name: 'Taro', finish: { body: '#34303a', glass: { c: '#f0502c', clear: 0.3 }, band: '#d4c4e0', num: '#34b4c4', pod: '#2ca4b4', lens: '#f4cc34', frame: '#2c2a30', skull: '#7c7a80', cheek: '#d4c4e0', cuff: '#2ca4b4', chin: '#d0b8dc', ear: '#f4b820' } },
    { name: 'Redi', finish: { body: '#28406c', glass: { c: '#a01c34', clear: 0.3 }, band: '#e83c54', num: '#2c4c9c', pod: '#dce0e4', lens: '#38d06c', frame: '#26365c', skull: '#dcd2c0', cheek: '#f0a834', cuff: '#ee3c58', hose: '#26304c', chin: '#f0b030', ear: '#f04c60' } },
    { name: 'Hyperfuse', finish: { body: '#8cc4a0', glass: { c: '#6ce0b4', clear: 0.3 }, band: '#7e4c98', num: '#5ce0b8', pod: '#54d8b0', lens: '#ecc04c', frame: '#7c8478', skull: '#8c2c84', cheek: '#c4d8b0', cuff: '#4cd0a8', hose: '#4c3c58', chin: '#b4c0a8', ear: '#6cd8b0' } },
    { name: 'Whimsy', finish: { body: '#6438a8', glass: { c: '#a424c4', clear: 0.3 }, band: '#f07040', num: '#f4d8d0', pod: '#1c8c94', lens: '#d8b4d8', frame: '#6438a8', skull: '#dc7c30', cheek: '#ee4c74', cuff: '#1c98a0', hose: '#583094', chin: '#f07840', ear: '#ee6c44' } },
  ],
  // --- B.o.B Handcraft: Space Marine
  k78a89d79: [
    { name: 'Beige mask with Orange suite', finish: { body: '#fa7c1c', mask: '#ecdfc4', eye: { c: '#3c3e46', matte: true } } },
    { name: 'Orange mask with Carbon suite', finish: { body: '#5a5e68', mask: '#fa7a14', eye: { c: '#e8d8cc', matte: true } } },
    { name: 'White mask with Jukebox green suite', finish: { body: '#84ecd0', mask: '#f0ebd4', eye: { c: '#f01c20', matte: true } } },
    { name: 'EVA purple mask with green suite', finish: { body: '#34d870', mask: '#4c1ca0', eye: { c: '#d4f480', matte: true } } },
    { name: 'Calm Depth blue mask & suite', finish: { body: '#2c3c64', mask: '#5c8ccc', eye: { c: '#dca80c', matte: true } } },
  ],
  // --- Booper-Omniclectic: Cosmonaut v3
  k80db30a9: [
    { name: 'OG', finish: { body: '#e6d8cc', visor: '#1a1a1e', hose: '#b0aeb4', hole: '#e8482c' } },
    { name: 'Koni', art: 'cosmonautcat', finish: { body: '#223450', visor: '#1c74dc', hose: flaked('#a8acb4', '#f0f0f8', 0.3), hole: '#2858a8' } },
    { name: 'Cherry Skelly', art: 'cosmonautskelly', finish: { body: '#b42424', visor: '#1c181c', hole: '#6c6468' } },
    { name: 'Sugar Plum', finish: { body: '#b0a0e4', visor: flaked('#40c8a8', '#d8f8e8', 0.25), ring: '#ece8f0', pad: '#d4dce8', hose: '#2c9c94', hole: '#e8b050' } },
    { name: 'Sidewalk Chalk', art: 'cosmonautstars', finish: { body: '#f2efec', visor: '#ece6d4', helm: '#f2efec', pad: '#7cb8e4', hose: { c: ['#f084b4', '#7cb4e4', '#f8d83c'], mix: 'bands', axis: 'x', scale: 1.4 }, hole: '#7cd4b0' } },
  ],
  // --- CozCaps: No Escape v3
  ka522fbf: [
    { name: 'Watery Depths', finish: { body: '#3aa4ec', hand: '#2c2c80' } },
    { name: 'Chilled Greenery', finish: { body: '#2ca448', hand: '#2494bc', lock: '#eeeeee' } },
    { name: 'Midnigth T', finish: { body: '#2c2c30', hand: '#7cf05c', lock: '#5cd848' } },
    { name: 'Metal Houses', finish: { body: '#a09ca4', hand: '#26262a' } },
    { name: 'Prime Marb', finish: { body: marble('#b478cc', '#c898d8', '#a468c0'), hand: '#f2eeec' } },
  ],
  // --- Bro Caps: Stump II
  k64d97c5b: [
    { name: 'Hack’d by Geeks', finish: { body: '#6c8cac', eye: { c: '#ff8a24', matte: true }, mouth: '#34465c' } },
    { name: 'Dubble Bubble', finish: { body: '#f684bc', eye: '#fcd8e2', mouth: '#b03c78' } },
    { name: 'Chem Dub', finish: { body: '#6cb830', eye: '#9cecb0', mouth: '#386c1c' } },
    { name: 'Analog Dreams', finish: { body: '#e6dcc0', eye: '#4c2468', hollow: '#84dccc', knob: '#ecdc5c', mouth: '#a45c98' } },
    { name: 'Sparkler Blue', finish: { body: { c: '#1c4cb8', flake: '#74b4f8', density: 0.08 }, eye: '#eef0f8', mouth: '#0c2468' } },
  ],

  // --- Nubbinator: Heart
  k5eb26380: [
    { name: 'Master', finish: { body: '#20345e', heart: '#d0a03c' } },
    { name: 'Bleeding Heart', finish: { body: '#e23c6c' } },
    { name: 'Gaia Grey', finish: { body: '#6480ac', vessel: '#38cc80' } },
    { name: 'Toxic Crude', art: 'heartoil', finish: { body: '#98e028', vessel: '#20223a' } },
    { name: 'Miami', art: 'heartpink', finish: { body: '#bcd8ac', vessel: '#ee4c8c' } },
  ],
  // --- KBK-KWK: Wrapped
  k46952780: [
    { name: 'Stay Gold', finish: { body: metal('#d0a458'), gap: '#6c4818' } },
    { name: 'Proper Copper', finish: { body: metal('#ec7438'), gap: '#8c2810' } },
    { name: 'Chicken Little', finish: { body: '#f0e35c', gap: '#a08a20' } },
    { name: 'Plagued Purple', finish: { body: metal('#6a4a94'), gap: '#2c1c44' } },
    { name: 'Master', finish: { body: '#74a08a', gap: '#ec5c54' } },
  ],
  // --- Artkey: Gift Caps v2
  k61e46e78: [
    { name: 'Lunar', art: 'giftsnow', finish: { body: '#1c3c8c', ribbon: '#f0c81c', leaf: '#2fae48', berry: '#ee6220' } },
    { name: 'Finer Things', finish: { body: '#38c4b8', ribbon: '#eceaf0', leaf: '#5c9a30', berry: '#ee6428' } },
    { name: 'Emerald', art: 'giftsnow', finish: { body: '#1c5c38', ribbon: '#d82434', leaf: '#34a854', berry: '#f2c01c' } },
    { name: 'Santa Sweet', art: 'giftstripes', finish: { body: '#f2ece6', ribbon: '#f4b020', leaf: '#1f7038', berry: '#dc2c24' } },
    { name: 'Winty Minty', art: 'giftmint', finish: { body: '#5cc8e4', ribbon: '#ee6464', leaf: '#8ce0dc', berry: '#e02858' } },
  ],
  // --- BG Caps: Captured
  k2ecb5f4f: [
    { name: 'Lady Fingers', finish: { body: '#8c8c80', finger: '#e2dcd6', nail: '#dc2024' } },
    { name: 'Taro', art: 'capturednails', finish: { body: '#34343c', finger: '#aaa4e4', nail: '#f0cc1c' } },
    { name: 'Whiskey Grip', finish: { body: { c: '#cdb884', clear: 0.3 }, finger: '#2a2a30', nail: '#d8d8dc' } },
    { name: 'Proto WOB', finish: { body: '#38383c', finger: '#f4f4f6', nail: '#5c5c60' } },
    { name: 'Purploiner (Casted By HWS)', finish: { body: '#ac84dc' } },
  ],
  // --- Hunger Work Studio: Hand-e-Cap
  k48cc1c8c: [
    { name: 'V2 - Cyan', finish: { body: '#2ea4c0' } },
    { name: 'Hot Lips', finish: { body: '#c82c3c', hand: '#e04454' } },
    { name: 'Cheesey', art: 'cheeseypalm', finish: { body: '#f47c38', hand: '#f8dc30' } },
    { name: 'Mint Chocolate', finish: { body: marble('#5c3426', '#8c5440', '#42241c'), hand: '#80f078' } },
    { name: 'Primer', finish: { body: '#74808c' } },
  ],
  // --- KBK-KWK: Death Lives v2
  k23294236: [
    { name: 'ReFried', finish: { body: '#e4a0a0', socket: '#7c4448' } },
    { name: 'Real Deal Teal', finish: { body: '#48cc9c', socket: '#14503c' } },
    { name: 'Nightmare', finish: { body: '#5c5c60', face: metal('#c8c8cc'), socket: '#2c2a2e', eye: '#e42038' } },
    { name: 'The Genie (1/1)', finish: { body: '#46687c', face: metal('#d8a880'), socket: '#3c2420' } },
    { name: 'Slimer', finish: { body: '#b4e040', socket: '#3e5c14' } },
  ],
  // --- KeyForge: Spook
  k62d18adb: [
    { name: 'Dryer Lint', finish: { body: '#5c98d0', face: '#f2f0ec', eye: '#4c84bc' } },
    { name: 'White Widow', finish: { body: '#2c2e40', face: '#b4e01c', eye: '#1c1e2c' } },
    { name: 'Taro', finish: { body: '#302e42', face: '#c49ae0', eye: '#1c1a26' } },
    { name: 'Volcanic', finish: { body: '#3c3a38', face: '#f47414', eye: '#262422' } },
    { name: 'Lead Belly', art: 'spooktears', finish: { body: '#5a7a74', eye: '#26302e' } },
  ],
  // --- LandCaps: Throne
  ke191627b: [
    { name: 'Kings Landing (Handpainted)', finish: { body: '#a4b8c0', hilt: '#e07c2c' } },
    { name: 'Patina Bronze (Handpainted)', finish: { body: { c: ['#c88468', '#bc7458', '#d08c70', '#8cb0a0'], mix: 'marble', scale: 3 }, hilt: '#d8906c' } },
    { name: 'Golden', finish: { body: { c: '#f8b41c', clear: 0.3 } } },
    { name: 'Night King', finish: { body: { c: '#80dcdc', clear: 0.25 } } },
    { name: 'Lannister', finish: { body: { c: ['#f4c41c', '#c82424'], mix: 'marble', scale: 1.1 } } },
  ],
  // --- CYSM: Boba
  ka239470d: [
    { name: 'OG', finish: { body: { c: ['#eceef6', '#c4c6d6'], mix: 'marble', clear: 0.4 }, small: '#2c2834', eye: '#f8f0f4', cheek: '#e0a4cc' } },
    { name: 'White Rabbit', finish: { body: { c: ['#e8f0ea', '#c8d6ce'], mix: 'marble', clear: 0.4 }, small: '#ec4c48', big: '#2c7c94', cheek: '#e8483c', mouth: '#381820' } },
    { name: 'Classic Blue', finish: { body: { c: ['#5ca4ec', '#2c6cc4'], mix: 'marble', clear: 0.4 }, small: '#24489c', eye: '#e8ecf4', cheek: '#f0a4b0' } },
    { name: 'Spilled Bingsu', finish: { body: { c: '#a85858', clear: 0.35, flake: '#e0b848', density: 0.12 }, small: '#74343c', eye: '#e8b83c', cheek: '#f8dcd0' } },
    { name: 'Greasy Hand', finish: { body: { c: ['#34343c', '#8c8c94'], mix: 'marble', clear: 0.2 }, small: '#f2f2f0', big: '#6cb42c', eye: '#1c1a1e', cheek: '#eef4e4' } },
  ],
  // --- CYSM: Avo
  kb6ab6498: [
    { name: 'OG Fresh', finish: { body: { c: '#5c9c84', matte: true }, flesh: { c: '#d8e4ac', matte: true }, pit: '#c890b0', cheek: '#ecb4dc', eye: '#3c1c28' } },
    { name: 'Tamago', finish: { body: { c: '#f0c0b0', matte: true }, flesh: { c: '#ccd0f8', matte: true }, pit: '#f8c878', cheek: '#d8a0dc', eye: '#8c4c24' } },
    { name: 'Kiwi', art: 'avokiwi', finish: { body: { c: '#806050', matte: true }, flesh: { c: '#5c9434', matte: true }, pit: '#e4ecc4', cheek: '#f0a4a4', eye: '#7c8c50' } },
    { name: 'Orange', art: 'avoorange', finish: { body: { c: '#f48a34', matte: true }, flesh: { c: '#f8f0e4', matte: true }, pit: '#f4f4dc', cheek: '#f4a49c', eye: '#b09c74' } },
    { name: 'Dragon Fruit', art: 'avodragon', finish: { body: { c: '#e85c74', matte: true }, flesh: { c: '#e0e4e4', matte: true }, pit: '#ecece8', cheek: '#f08ca0', eye: '#4c4c54' } },
  ],
  // --- Goldenstar Keycap: Froggo
  kb724f920: [
    { name: 'Marley', finish: { body: '#58c8c0', throat: '#f08018', lip: '#f49428', eye: '#f49c18', pupil: '#f4e8d8', arm: '#f8c42c', crown: '#7c4c40' } },
    { name: 'Kaiju', finish: { body: { c: ['#2c6450', '#5c9c84'], mix: 'marble', scale: 2 }, throat: '#dce0de', eye: '#e4e6e2', pupil: '#2c5c4c', arm: '#f4701c', spur: '#f8a424', crown: '#c4ccd4' } },
    { name: 'T-Bone', finish: { body: '#cccac8', throat: '#cccac8', eye: '#ee5450', pupil: '#f4d8d4', arm: '#ec4c44', toe: '#4c9cc8', spur: '#6cacd0', crown: '#45434c' } },
    { name: 'Tropicana', finish: { body: { c: ['#3c7c1c', '#74a820'], mix: 'marble', scale: 2 }, throat: '#dcc494', eye: '#f0e4d0', arm: '#f8782c', toe: '#ee5030', spur: '#f4d0b0', crown: '#54302c' } },
    { name: 'Tobi', finish: { body: '#4a4a54', throat: '#4a4a54', lip: '#94b41c', eye: '#f0e8f4', pupil: '#ee7c20', arm: '#a4a2b0', toe: '#ec9420', spur: '#f07c20', crown: '#f4ac18', wart: '#5c94dc', lid: '#f0b024' } },
  ],

  // --- Bad and Booj Keys: Warbl
  kcc2d4cab: [
    { name: 'Unkie White', art: 'warblstar', finish: { body: '#24262c', face: '#d6dfe0', mouth: '#17171b', eye: '#a4b0b2' } },
    { name: 'Unit-02', art: 'warbldots', finish: { body: '#f0943a', face: '#ff6c58', mouth: '#1c1a1e', tooth: '#eceae6', eye: '#ecece6', pupil: '#5cc83c' } },
    { name: 'No Face', art: 'warblnoface', finish: { body: '#1f1e22', face: '#e8e8e2', mouth: '#161518', eye: '#1c1b1f' } },
    { name: 'Piccolo', art: 'warblbrows', finish: { body: '#543a82', face: '#70b46c', mouth: '#5648b8', tooth: '#e0d8f0', eye: '#dccff0', pupil: '#17161a' } },
    { name: 'Carnage', art: 'warblcarnage', finish: { body: '#c42420', face: '#c82a24', mouth: '#1a181b', eye: '#eceae8' } },
  ],
  // --- Level caps: Rat King
  ke6e8f0b1: [
    { name: 'Rat King', finish: { body: '#a49c90', rat: '#aaa5b0', gap: '#5c5862', eye: '#c42a2a', crown: '#3a3a42' } },
    { name: 'Green with Envy', finish: { body: '#e49c4c', rat: '#8cc46a', gap: '#2c4a2a', eye: '#1c2418', crown: '#c8243a' } },
    { name: 'Swamp Rat', finish: { body: '#34342e', rat: '#a0ac34', gap: '#4c5418', eye: '#b42c24', crown: '#4cba58' } },
    { name: 'Deadbeaut', art: 'ratkingdeadbeaut', finish: { body: '#8c8c84', rat: '#8ca4e4', kin: '#cc2834', cub: '#dccc34', gap: '#3c2c34', eye: '#1c1a1e', crown: '#ececec' } },
    { name: 'Black Heart', art: 'ratkingdapple', finish: { body: { c: '#30208a', clear: 0.3 }, rat: '#8a84b4', gap: '#34304e', eye: '#1c1a24', crown: '#2c2c32' } },
  ],
  // --- Booper-Omniclectic: Zombie Kitty
  k8430d83f: [
    { name: 'Hyperfuse - Cyan', finish: { body: '#3cc4cc', eye: '#8a50a8', rim: '#f0f0ea', hole: '#5cb0c0', nose: '#a09488' } },
    { name: 'Hyperfuse - Purple', finish: { body: '#8a4cae', eye: '#3cc0cc', rim: '#f0eee8', hole: '#9a62c0', nose: '#a09488' } },
    { name: 'Griseann - guest cast', finish: { body: '#38383e', eye: '#d4a038', rim: '#f0f2f6', hole: '#33373f', nose: '#26262b', stitch: '#101013' } },
    { name: 'Royal Alpha - guest cast', finish: { body: '#e6dedc', eye: '#2ca088', rim: '#fbfbfa', hole: '#7ac0a8', nose: '#84e440', ear: '#a4e048', stitch: '#8c8686' } },
    { name: 'Trick or Treat: WereCat', art: 'zombiekittygore', finish: { body: '#6c7072', eye: '#f47c60', rim: '#c02630', hole: '#4c1a1e', nose: '#8c6258', fang: '#e8b89c' } },
  ],
  // --- Nubbinator: Visitor
  k2f94b008: [
    { name: 'Visitor', finish: { body: '#75655e', face: '#d2c448', hole: '#8a7c20' } },
    { name: 'Skeletor', finish: { body: '#8e78c4', face: '#e4dce0', hole: '#a89ca8' } },
    { name: 'Miami', finish: { body: '#1c98a0', face: '#f050b4', hole: '#a02470' } },
    { name: 'El Diablo', finish: { body: '#1c3632', face: '#e42430', hole: '#5c0c14' } },
    { name: 'Blood and Bone', finish: { body: '#dce2c4', face: '#b41c24', hole: '#4a0a10' } },
  ],
  // --- Bro Caps: Pandaboo
  k31d93775: [
    { name: 'Hyperlight', finish: { body: '#9a9ea6', ear: '#1d1c20', hair: '#5a24a4', eye: '#28b894', pupil: '#1c6c5c', zip: '#7c8088' } },
    { name: 'Dark Beige', finish: { body: '#b0b094', patch: '#e8e6d4', hair: '#222126', eye: '#1c1b1f', paw: '#e6e6dc', zip: '#74767c' } },
    { name: 'Handarbeit', art: 'pandaboohandarbeit', finish: { body: '#e02420', patch: '#3440c0', ear: '#4cc030', hair: '#f4b41c', face: '#dcc4c0', eye: '#2c54c4', zip: '#9a1a18' } },
    { name: 'Kariginu Chihiro', art: 'pandabooblush', finish: { body: '#dc4050', patch: '#efe8dc', hair: '#5a3226', face: '#e0ac98', eye: '#1c1b1f', paw: '#ece4d8' } },
    { name: 'Hyperdark', finish: { body: '#62666e', ear: '#1d1c20', nose: '#4c5058', hair: '#2cc8a8', eye: '#7a38b4', pupil: '#3c1a6c', zip: '#4c5058' } },
  ],
  // --- Rubrehose: Mona Lucy
  k16361664: [
    { name: 'OG', art: 'monalucyland', finish: { body: flaked('#8a6a26', '#e0b850', 0.25), rim: flaked('#b48c34', '#f4d880', 0.5), back: '#58a888', suit: '#26252a', skin: '#f0ece6', horn: '#dcdc9c' } },
    { name: 'Landlubber', finish: { body: '#c4d0ba', rim: '#e4e0cc', back: { c: ['#3cc89c', '#5cc8f4'], mix: 'fade', axis: 'y' }, suit: '#26252a', skin: '#f0ece6', horn: '#e0d670' } },
    { name: 'Desk-Oh', finish: { body: '#c4c4cc', back: '#222126', suit: '#c0b8bc', skin: '#eae2e0', horn: '#a8bca4' } },
    { name: 'Toy Machine', art: 'monalucystripes', finish: { body: '#a8a49c', back: '#3a3c42', suit: '#dc2830', skin: '#dc2830', horn: '#bccc30', eye: '#c4d838', glove: '#f0ece8' } },
    { name: 'Sunrise', art: 'monalucyclouds', finish: { body: { c: ['#f87a48', '#f87a48', '#f460b8'], mix: 'fade', axis: 'z' }, rim: '#f45cc0', back: '#3c6ce4', suit: '#24284a', skin: '#d8e6ea', horn: '#a8c4c0', eye: '#4c9c3c' } },
  ],
  // --- Alpha Keycaps: Lickely
  ke625ee97: [
    { name: 'OG', art: 'lickelyclouds', finish: { body: '#26262b', hand: '#ecccb0', nail: '#1f1e22', lip: '#e0384c', tongue: '#ec3854' } },
    { name: 'Santa Cruz', finish: { body: '#2a2b31', hand: '#1c9cdc', tongue: '#e4302c' } },
    { name: 'Necropolis', finish: { body: { c: ['#38249a', '#322e50'], mix: 'fade', axis: 'z' }, hand: '#6a4488', nail: '#1c1a24', tooth: '#7cc470', tongue: '#5cf02c' } },
    { name: 'Pot of Greed (T)', art: 'lickelypot', finish: { body: '#b0583c', hand: '#1ca43c', nail: '#2c5cd0', lip: '#d82848', tooth: '#ecdc84', tongue: '#e83050', tip: '#2468d8' } },
    { name: 'Jester', art: 'lickelyjester', finish: { body: '#aca89c', hand: '#dcd0c8', nail: '#28262b', tongue: '#dc2028' } },
  ],
  // --- Hellbent Caps: the golden boy
  kaa48a51e: [
    { name: 'OG', art: 'goldenboyblush', finish: { body: flaked('#a87a1e', '#f0c040', 0.22), hair: flaked('#9c7018', '#d8a830', 0.15), eye: '#f2f0ec', pupil: '#17161a', crease: '#4c340c' } },
    { name: 'Heady Daze', finish: { body: '#1eaa88', hair: '#1c5648', eye: '#eceae6', crease: '#0c5444' } },
    { name: 'Marshmellow', finish: { body: '#ccccca', hair: '#4a4c54', eye: '#3c3e46', crease: '#76767a' } },
    { name: 'Blossom', finish: { body: '#f0526e', hair: '#1c8c6c', eye: '#f2e8e6', crease: '#8c2438' } },
    { name: 'Color of Your Energy', finish: { body: { c: ['#eab48c', '#de8448', '#de8448'], mix: 'fade', axis: 'z', clear: 0.35 }, hair: { c: '#d8804c', clear: 0.3 }, eye: '#e09a68', crease: '#944c24' } },
  ],
  // --- Inkblot Caps: Manic Jack V3
  k94c0fa12: [
    { name: 'Striker', finish: { body: '#2444c8', pupil: '#141a4c', nose: '#f4f2ee', lip: '#141c54', collar: '#1a1a24' } },
    { name: 'Rubber', finish: { body: '#ac9c74' } },
    { name: 'Botanical', finish: { body: '#84b09c', brow: '#3c4a50', pupil: '#3c4a50', nose: '#3c4a50', lip: '#34424a', tie: '#46565c', collar: '#f0eeee' } },
    { name: 'Jacksaw', art: 'manicjackswirl', finish: { body: '#f0e6e2', brow: '#f2e8e4', eye: '#1c1a1e', pupil: '#e83840', nose: '#f2e8e4', lip: '#e03440', tie: '#dc3440', collar: '#1c1a1e' } },
    { name: 'D’oh', art: 'manicjackinitials', finish: { body: '#f0d420', nose: '#f0c81c', lip: '#dccc7c', tie: '#f2f0ea', collar: '#f2f0ea' } },
  ],
  // --- Rath: Grom
  ke3edf9f6: [
    { name: 'Carbon', finish: { body: '#2c5a78', pit: '#1c3446', face: '#c4e0e4', eye: '#e8981c' } },
    { name: 'Reaper', art: 'gromreaper', finish: { body: '#26262a', pit: '#161518', face: '#ece6de', eye: '#1b1a1e' } },
    { name: 'Release 1 V2', finish: { body: '#5a2878', pit: '#241232', face: '#4c5a56', eye: '#f0c81c' } },
    { name: 'Shy', art: 'gromshy', finish: { body: '#b81c34', pit: '#6c1020', face: '#f0e6e2', eye: '#1b1a1e' } },
    { name: 'Meta', finish: { body: flaked('#8c8a88', '#d4d0c8', 0.28), pit: flaked('#5c5a58', '#a8a49c', 0.15), face: '#2c2826', eye: '#ecd028' } },
  ],

  // --- Hunger Work Studio: Hoot
  k414f3267: [
    { name: 'Grape Frhoot', finish: { body: clear('#f0941c', 0.3), eye: '#c81c34' } },
    { name: 'Absinthe', art: 'hootabsinthe', finish: { body: '#5c6058', eye: '#7c1c18' } },
    { name: 'Very Very Purple', finish: { body: '#5a40b0', eye: '#c0205c' } },
    { name: 'Warm Marble', finish: { body: marble('#d8441c', '#e86424', '#b02c1c', '#f08c38'), eye: '#8cd4ec', pupil: '#c86c3c' } },
    { name: 'Lemon Ice', finish: { body: '#d8d2cc', eye: '#7cc4ec' } },
  ],
  // --- EzKeys: Dragon Eye
  ka5acf796: [
    { name: 'Dora', finish: { body: '#48a4ec', eye: '#2c50a8', streak: '#94b8d8', pupil: '#1a181c', strap: '#e03848', button: '#f1efec', hose: '#f4cc20', cuff: '#f4cc20', plate: '#f1efec', fin: '#d83040', pipe: '#d83040', buckle: '#f4cc20' } },
    { name: 'Fire Breaker', finish: { body: '#d82c34', eye: '#b87414', streak: '#e8c834', pupil: '#1a181c', strap: '#f0982c', button: '#f4b444', hose: metal('#dca434'), cuff: '#f0a438', plate: '#e8bc50', fin: '#f09028', pipe: metal('#d8a83c'), buckle: '#f0982c' } },
    { name: 'Celtic Luck', finish: { body: '#3c6c58', eye: '#e0d024', streak: '#88a020', pupil: '#1a181c', strap: '#6cc0a0', button: '#eca83c', hose: '#eca83c', cuff: '#6cc0a0', plate: '#f0b04c', fin: '#58b08c', pipe: '#eca83c', buckle: '#6cc0a0' } },
    { name: 'Panda', finish: { body: '#34343a', eye: '#7c7c84', streak: '#5c5c64', pupil: '#1d1c20', strap: '#ececf0', button: '#34343a', hose: '#ececf0', cuff: '#ececf0', plate: '#34343a', fin: '#ececf0', pipe: '#ececf0', buckle: '#8c8c94' } },
    { name: 'Pharaoh', art: 'dragonpharaoh', finish: { body: '#343236', eye: '#26242a', strap: '#e8c028', button: '#2c2a2e', hose: '#e8c028', cuff: '#e8c028', plate: '#2c2a2e', fin: '#e8c44c', pipe: '#e8c028', buckle: '#2c2a2e' } },
  ],
  // --- Lividity: Astird
  k2682e46e: [
    { name: 'Tird (?)', finish: { body: '#bcbcc0', ear: flaked('#2c8cd8', '#9cd4f8', 0.12), horn: '#4c3080', eye: '#1d1c20', tooth: '#f1efec' } },
    { name: 'Cyan', finish: { body: '#1c84a8', ear: '#4c4c52', horn: '#2c2a2e', eye: '#6c6468', nose: '#2c2a2e', tooth: '#e4dce0' } },
    { name: 'Dance the Night Away', finish: { body: '#5c5c62', ear: '#6438b4', horn: '#ec5470', eye: '#f1efec', nose: '#222024', tooth: '#f0e0d4' } },
    { name: 'Sacrifice', art: 'astirdblood', finish: { body: '#f4aca6', horn: '#48383c', eye: '#1d1c20', nose: '#4c4448', tooth: '#f1efec' } },
    { name: 'Green Machine', art: 'astirdgreen', finish: { body: '#5cac48', horn: '#3c3428', eye: '#e8e0c0', nose: '#9c9088', tooth: '#f0dcc4' } },
  ],
  // --- KeyKollectiv: Key-Wala/Kill-Wala
  k7c91b963: [
    { name: 'Purple Drank', finish: { body: clear('#d4c0e8', 0.5), head: clear('#8c50b8', 0.5), nose: clear('#7438a4', 0.45), arm: clear('#6c2c9c', 0.5), belly: clear('#9c68c4', 0.5) } },
    { name: 'Frozen Flame', finish: { body: clear('#1c7484', 0.35), head: { c: '#b4a084', clear: 0.35, flake: '#fff4e0', density: 0.08 }, ear: clear('#2c98a8', 0.4), nose: clear('#84a09c', 0.35), arm: { c: ['#b8a88c', '#6ca4a0'], mix: 'fade', axis: 'x', clear: 0.35, flake: '#fff4e0', density: 0.06 }, leg: { c: '#4c9ca0', clear: 0.35, flake: '#fff4e0', density: 0.06 }, belly: { c: '#ec8440', clear: 0.3, flake: '#fff4e0', density: 0.06 } } },
    { name: 'Sunburst Citrus', finish: { body: { c: ['#f8c088', '#f8f0a0'], mix: 'fade', axis: 'x', clear: 0.5 }, head: { c: ['#f8a830', '#f8dc20', '#f8e828'], mix: 'fade', axis: 'x', clear: 0.45 }, nose: clear('#f0c414', 0.4), arm: { c: ['#f48418', '#f48c18', '#fce044', '#fce044'], mix: 'fade', axis: 'x', clear: 0.4 }, leg: { c: ['#f47c20', '#f48c18', '#f4cc10', '#f4cc10'], mix: 'fade', axis: 'x', clear: 0.4 }, belly: clear('#f8c050', 0.5) } },
    { name: 'Sour Ecto-Cooler', finish: { body: clear('#d4f0d4', 0.4), head: clear('#30cc3c', 0.4), nose: clear('#1cb82c', 0.4), arm: clear('#1cc42c', 0.4), belly: clear('#3cd048', 0.4) } },
    { name: 'Exosphere', finish: { body: { c: ['#c4d8ec', '#d4c4f0'], mix: 'fade', axis: 'x', clear: 0.5 }, head: { c: ['#a8cce4', '#b8d0e8', '#a498dc'], mix: 'fade', axis: 'x', clear: 0.45 }, nose: clear('#a4b4e4', 0.45), ear: { c: ['#8cb8dc', '#8cb8dc', '#7058c8', '#6448c0'], mix: 'fade', axis: 'x', clear: 0.45 }, arm: { c: ['#b8d4e8', '#a4bce4', '#7020d0', '#6c1cc8'], mix: 'fade', axis: 'x', clear: 0.35 }, leg: { c: ['#9cb4e0', '#a4a8e0', '#6c18c8', '#6414c0'], mix: 'fade', axis: 'x', clear: 0.35 }, belly: clear('#a078d8', 0.4) } },
  ],
  // --- MFC: Coqui v2
  k9a643ca: [
    { name: 'Aogaeru’s Greed', art: 'coquistripe', finish: { body: '#2a2a30', frog: '#3cb464', belly: '#dce8d8', eye: '#f1efec', pupil: '#1d1c20' } },
    { name: 'Toad Oil', art: 'coquiink', finish: { body: clear('#f0a424', 0.55), frog: '#4c7478', belly: '#587c7c', eye: '#1d1c20' } },
    { name: 'Toadstool', art: 'coquispots', finish: { body: '#dc1c38', frog: '#8cbc88', belly: '#f1efe4', eye: '#9c5430', pupil: '#1d1c20' } },
    { name: 'One-Shot (진로)', art: 'coquijinro', finish: { body: '#1c98d0', frog: '#3ca8e4', belly: '#a8dcf4', eye: '#f1efec', pupil: '#1d1c20' } },
    { name: 'Dahlia', art: 'coquimask', finish: { body: { c: ['#ec4cb0', '#ec5488', '#ec5c44'], mix: 'fade', axis: 'x' }, frog: '#4cb4a4', eye: '#d8a424', pupil: '#1d1c20' } },
  ],
  // --- Ritual Master: Caffeinated Watcher
  kbb154a47: [
    { name: 'Coookie!', art: 'caffeinecookie', finish: { body: '#2c68e0' } },
    { name: 'Mocha Joe', finish: { body: '#9c7c64', foot: '#3a2c26' } },
    { name: 'Calcifer', art: 'caffeinecalcifer', finish: { body: '#dc4c24' } },
    { name: 'Neighbor Totoro', art: 'caffeinetotoro', finish: { body: '#6c6064' } },
    { name: 'Doraemon (HP)', art: 'caffeinedoraemon', finish: { body: '#2c80cc' } },
  ],
  // --- Simulacra Caps: Kheyno
  k71bfec5f: [
    { name: 'MrGray', finish: { body: '#8c8480', eye: '#b0a698', hollow: '#4c4644' } },
    { name: 'Hartwood', finish: { body: '#9c309c', head: { c: ['#fc5c34', '#f85838', '#d84450', '#9c309c'], mix: 'fade', axis: 'y' }, horn: '#fc6038', ear: '#fc6c44', eye: '#f8d43c', hollow: '#a42c50' } },
    { name: 'Coffe bon bon', finish: { body: '#38424c', head: { c: ['#f1ecf0', '#f1ecf0', '#c8c8d0', '#38424c'], mix: 'fade', axis: 'y' }, horn: '#e4d8dc', ear: '#ece4e8', eye: '#c83c44', hollow: '#8c8890' } },
    { name: 'Lemongrass', finish: { body: '#2c98a4', head: { c: ['#a8c824', '#a0c424', '#6cac40', '#2c98a4'], mix: 'fade', axis: 'y' }, horn: '#a8cc28', ear: '#b4d030', eye: '#f08c3c', hollow: '#547c28' } },
    { name: 'IronHeart', finish: { body: '#6c7c84', head: { c: ['#a02444', '#a02444', '#84344c', '#6c7c84'], mix: 'fade', axis: 'y' }, horn: '#9c2440', ear: '#a02444', eye: '#f0dc20', hollow: '#4c1c2c' } },
  ],
  // --- Wheat Keys: Slug Menace
  kfa4448b9: [
    { name: 'Proto Bee', art: 'slugbee', finish: { body: '#f4c41c', ear: '#3a363a', eye: '#1d1c20', foot: '#2a282c' } },
    { name: 'Depth Dweller', art: 'slugdepth', finish: { body: '#5434c0', ear: '#30246c', eye: '#a4e46c', foot: '#4cc484' } },
    { name: 'B-Boy', art: 'slugboy', finish: { body: '#902c94', ear: '#2a282c', eye: '#f1efec', foot: '#e8e4da' } },
    { name: 'Recked', finish: { body: '#2c2a2e', eye: '#d82c50', foot: '#a4243e' } },
    { name: 'Primetime Slime', art: 'slugslime', finish: { body: '#5cd060', ear: '#d0dc38', eye: '#d84cb0', foot: '#3c7c70' } },
  ],
  // --- Zorbcaps: Orxplorer v2
  k550d892: [
    { name: 'Narrator', finish: { body: '#7cac34', strap: '#b8642c', rim: metal('#a88c50'), lens: '#6c5c44', eye: '#1d1c20', tooth: '#f0e8d4' } },
    { name: 'Dimlit', finish: { body: '#6c3228', strap: '#d07428', rim: '#cc7c38', lens: '#f4bc1c', tooth: '#f0e4d0' } },
    { name: 'Sparkling', finish: { body: { c: ['#1468bc', '#1c8cd4', '#24b4e4'], mix: 'fade', axis: 'z', flake: '#7cd8f4', density: 0.05 }, strap: '#1c80cc', rim: '#1c68c0', lens: '#6cc4ec', eye: '#4cb4e4' } },
    { name: 'Nana', finish: { body: '#f8c81c', strap: '#2c282c', rim: '#f8cc28', lens: '#3c5464', eye: '#4c6c7c', tooth: '#f8ecc4' } },
    { name: 'Fusion', finish: { body: { c: ['#e0e4dc', '#e0e4dc', '#e0e4dc', '#e0e4dc', '#e0e4dc', '#e0e4dc', '#f07820', '#f07820', '#f07820', '#f07820'], mix: 'fade', axis: 'x' }, rim: '#e4e8e0', lens: '#f48c28', eye: '#e4ecdc' } },
  ],
  // --- KUG: Monarch v2
  k2d472d00: [
    { name: 'Pandowo', finish: { body: '#4c4c50', crown: '#58585c', lid: '#48484c', eye: '#f1efec' } },
    { name: 'Holy Ghost', finish: { body: '#2a2a2e', crown: '#c8c4d0', lid: '#d8d4dc' } },
    { name: 'Give Up the Grape Galaxy (Goldbag 2/2)', finish: { body: '#c480c4', crown: { c: '#a070ac', flake: '#d8b0e0', density: 0.15 }, lid: '#a878b4', eye: '#f1ecf4' } },
    { name: 'It Was All a Dream', art: 'monarchrainbow', finish: { body: '#2c2c32', crown: '#e83c2c', lid: '#302e34', eye: '#d8d8dc' } },
    { name: 'Coppers and Robbers', finish: { body: metal('#b47454'), crown: metal('#bc8064'), lid: metal('#b8744c'), eye: metal('#e0a888') } },
  ],

  // --- Nightcaps: Half-Shell v2
  k2a371de2: [
    { name: 'Carbonized', finish: { body: '#55403c', scute: '#f47a44', side: '#e87040', rim: '#b8583c' } },
    { name: 'Cobalt', finish: { body: '#2f649a', scute: metal('#d8bc84'), side: '#3f6e9c', rim: '#356aa0' } },
    { name: 'Terminus', finish: { body: '#3c3a46', scute: '#7cd46c', side: '#484654' } },
    { name: 'Rosette', finish: { body: '#f050a4', scute: metal('#f0b890'), side: metal('#eca898'), rim: '#f06cac' } },
    { name: 'Meteor', finish: { body: { c: ['#37335c', '#7a48a8', '#8c50b0'], mix: 'fade', axis: 'z' }, scute: metal('#d4c49c'), side: '#8450ac' } },
  ],

  // --- Pixart Valley: Nyanko
  k87970fb6: [
    { name: 'N.A.S.A', finish: { body: '#f4f0ec', earL: '#e0283c', earR: '#1f64d8', sideL: '#1f64d8', sideR: '#d8283c', hair: '#f47a2c', eye: '#244a94', nose: '#f48434', mouth: '#8c8c90', paw: '#f47428', bar: '#2458b4' } },
    { name: 'Laser', finish: { body: '#38348c', earL: '#1c9ccc', earR: '#f43c60', sideL: '#1c9ccc', hair: '#f03c5c', eye: '#24203c', shine: '#f04868', nose: '#28a0d4', mouth: '#f43c60', paw: '#f43c60', bar: '#20a4cc' } },
    { name: 'Cybernight', finish: { body: '#43307c', earL: '#e45490', sideL: '#f0dcc0', hair: '#f4e2c4', eye: '#e060c4', shine: '#b8a4f0', nose: '#f0dcc0', mouth: '#dc5088', paw: '#58c8c4', bar: '#f0dcc4' } },
    { name: 'Mecha', finish: { body: '#54389c', earL: '#2e2c3c', earR: '#44e07c', sideL: '#2e2c3c', hair: '#4ce480', eye: '#f47040', shine: '#f8a468', nose: '#34b4bc', mouth: '#f0703c', paw: '#48dc80', bar: '#343040' } },
    { name: 'Miku', finish: { body: '#f8dcb0', earL: '#20a0ac', hair: '#24a4b0', eye: '#1c98a8', shine: '#8cd8dc', nose: '#28a4b0', mouth: '#f08058', paw: '#28a4ac', bar: '#f0508c' } },
  ],

  // --- CozCaps: Lil Boss
  k87d21aca: [
    { name: 'Midnight', finish: { body: flaked('#3c4058', '#6484d8', 0.08), eye: '#3c50e4', nose: '#30363e', patch: '#a4dcf8', pill: '#d85070' } },
    { name: 'Blood Rush', finish: { body: '#b03a2c', eye: '#30a0f4', nose: '#262e34', patch: '#7a54cc', pill: '#1c7864' } },
    { name: 'Sky High', finish: { body: '#2490ec', eye: '#b8e4f0', nose: '#242c38', patch: '#7c3484', pill: '#f0f2ee' } },
    { name: 'WarBerry', art: 'lilbosswarberry', finish: { body: '#c894ec', eye: '#48b4dc', nose: '#262c30', patch: '#f0f2ea', pill: '#c4c048', fur: '#2c2850', ear: '#2c2850' } },
    { name: 'Pitch’n’Patch', finish: { body: '#343840', eye: '#f4e02c', nose: '#f4643c', patch: '#3e424c' } },
  ],

  // --- Frumpzkeys: Ninja Turtle v1
  k9b0e97a9: [
    { name: 'MICHAELANGELO', finish: { body: '#1c9450', shell: '#34363c', band: '#e06428' } },
    { name: 'MIAMI 1', finish: { body: '#2a2830', shell: '#f8aab4', band: '#5cc8b8' } },
    { name: 'MIAMI 2', finish: { body: '#2a2830', shell: '#74dccc', band: '#f8a4b4' } },
    { name: 'MINT CHIP', finish: { body: { c: ['#4cc0d8', '#253a84', '#1c2c6c'], mix: 'fade', axis: 'x' }, shell: '#4cc0dc' } },
    { name: 'COLORSPLASH', art: 'ninjaturtlesplash', finish: { body: '#26242c', shell: '#d4dc38', band: '#8c50c4' } },
  ],

  // --- alheckz: Goji
  kec21ae85: [
    { name: 'OG', finish: { body: '#3a3634', iris: '#d8dc4c', ridge: '#4a4440' } },
    { name: 'On Patrol', finish: { body: '#5ccca4', iris: '#e8402c' } },
    { name: 'Indecent Irradiance - HWS Guest Cast', art: 'gojiirradiance', finish: { body: '#20c8b4', iris: '#e88c2c' } },
    { name: 'Wisteria', finish: { body: { c: ['#a88ce0', '#c8b4f0', '#ecd0f4'], mix: 'marble' }, iris: '#d8a42c', white: '#f4ecec', tooth: '#f4e8f0', ridge: '#b49ce8' } },
    { name: 'Anger Points', art: 'gojianger', finish: { body: '#d8202c', iris: '#6c7048' } },
  ],

  // --- Fraktal Kaps: Daisy
  k40676a5f: [
    { name: 'Frosty', art: 'daisypatches', finish: { body: '#f4f2ec', face: '#f4f1ea', eye: '#2c2c32', cross: '#141418', nose: '#f07c2c', lip: '#26262a', tooth: '#5c5c60', horn: '#f4f0e6' } },
    { name: 'Dual Citizenship', finish: { body: '#f6f4f4', face: '#dc1c40', eye: '#f8f4f4', cross: '#d81c40', mouth: '#a01030', tooth: '#fcf4f4', horn: '#dc1c40' } },
    { name: 'Karbon', finish: { body: marble('#e8542c', '#e8542c', '#f4e0c0'), face: '#4a484e', eye: '#f8e8cc', cross: '#e8602c', tooth: '#f4e4c4', horn: '#4c4a50' } },
    { name: 'Pennywise', art: 'daisyclown', finish: { body: { c: ['#f4f0ea', '#f4f0ea', '#f07434'], mix: 'fade', axis: 'y' }, face: '#f8f2ec', eye: '#f0a028', cross: '#241c1c', nose: '#d82440', lip: '#d82440', horn: '#f07434', ear: '#f4ece4' } },
    { name: 'Poseidon’s Poison', art: 'daisyposeidon', finish: { body: '#2494c0', face: '#1c5cac', eye: metal('#d0a868'), cross: '#4c3420', tooth: '#b8b0a8', horn: '#f0eeec', ear: '#2890bc' } },
  ],

  // --- Level caps: Betchi
  k4dc840f8: [
    { name: 'WCE', finish: { body: flaked('#34363c', '#b0b4bc', 0.06), face: '#f46c2c', neck: '#f0642c' } },
    { name: 'Taro', art: 'betchibindi', finish: { body: '#2c2440', face: '#d0a8d4', neck: '#94dcac' } },
    { name: 'Chockskraw', art: 'betchichocolate', finish: { body: '#dc1c34', neck: '#4c2430' } },
    { name: 'Betchi’s berries', art: 'betchiberries', finish: { body: '#f49ca0' } },
    { name: 'Flesh & Blood', art: 'betchiflesh', finish: { body: { c: '#74383a', clear: 0.15 } } },
  ],

  // --- Artkey: Carpagon
  k67b843fc: [
    { name: 'Kohaku', finish: { body: '#b4c0cc', lip: '#d82c3c', band: '#e04850', core: '#3c2c38', eye: '#2c2c38', scale: '#c83c44', gill: '#d4d8e0', head: '#ece8ec', lip2: '#e03840', core2: '#a02434', pad: '#d0303c', star: '#f0ecec' } },
    { name: 'Chagoi', finish: { body: '#8c8434', lip: '#b4ac4c', band: '#eceadc', core: '#a4583c', eye: '#f08840', scale: '#c8582c', gill: '#9c9440', head: '#f09040', lip2: '#f8bc80', core2: '#f4a458', pad: '#94722c', star: '#e87028' } },
    { name: 'Buzoku', finish: { body: '#4c3834', lip: '#ecc848', band: '#e0482c', core: '#30b4b0', eye: '#f4b42c', scale: '#5c4844', gill: '#e4502c', head: '#34c4c0', lip2: '#e8c448', core2: '#f06c2c', pad: '#d8482c', star: '#f4b040' } },
    { name: 'Hageshiro', finish: { body: '#1c6c94', lip: '#60d0dc', band: '#2c90b0', core: '#20647c', eye: '#80d0d8', scale: '#2ca0b8', gill: '#1c6484', head: '#ecf4f0', lip2: '#68ccd8', core2: '#a4e4e8', pad: '#f0f6f2', star: '#24849c' } },
    { name: 'Kinkoi', finish: { body: '#d8cc88', lip: '#f4f0e8', band: '#ccac44', core: '#262c58', eye: '#24305c', scale: '#dccc80', gill: '#f0e4b4', head: '#f4f2ec', lip2: '#f0eeea', core2: '#9ca0ac', pad: '#28386c', star: '#ecead8' } },
  ],

  // --- Dreadkeys: The Gravel Knight
  k9758882: [
    { name: 'Dark Lord', finish: { body: '#4c4a54', helm: '#4a4c5a', face: '#d4c4cc', eye: '#f47468', pupil: '#f8a898', tooth: '#f4e8dc', top: '#c42c3c', gum: '#c4303c' } },
    { name: 'A.Sol', finish: { body: { ...flaked('#2c6ce0', '#8cc8f8', 0.12) }, helm: metal('#b8a43c'), face: '#2c78dc', eye: '#24c8a8', tooth: '#7c58b4', top: '#e03cb8', gum: '#3464d4' } },
    { name: 'Hyperfuse Origin (Comission)', finish: { body: '#54585c', helm: '#50555a', face: '#dcd8d4', eye: '#80dcbc', pupil: '#a4ecd0', tooth: '#e8dcec', hole: '#7c4490', top: marble('#8cdcc0', '#8cdcc0', '#8c50a0'), gum: '#7c4888' } },
    { name: 'Spear of Vengeance', finish: { body: '#9c5030', helm: '#985034', face: '#2cb8b4', eye: '#f4d4c8', pupil: '#241c1c', tooth: '#74503c', top: '#8c4830', gum: '#3c2c28' } },
    { name: 'Pride 2022', art: 'gravelknightpride', finish: { body: '#2c84e4' } },
  ],

  // --- Artkey: Pumpskull
  kad3156b6: [
    { name: 'Roger', finish: { body: '#f88c24', vine: '#2cb028', bone: '#6430ac', socket: '#28183c', glint: '#f4c42c', tongue: '#f4bc30' } },
    { name: 'Bonie', finish: { body: '#4c546c', vine: '#3c4458', bone: '#f0e8c0', socket: '#5c3028', tongue: '#c02c34' } },
    { name: 'Haunter', finish: { body: '#e42420', vine: '#38302c', bone: '#2c5c9c', socket: '#1c2c48', tongue: '#a4e4f0' } },
    { name: 'Crimson', finish: { body: '#6430b8', vine: '#4c2494', bone: '#8cd42c', socket: '#3c6c20', tongue: '#2ca498' } },
    { name: 'Satyr', art: 'pumpskullspots', finish: { body: '#8c4824', vine: '#b87028', bone: '#34bca4', socket: '#1c6c64', glint: '#f0d85c', tongue: '#f8d880' } },
  ],
};
