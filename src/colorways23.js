// Colorways matched by eye to archive photos, for the sculpts in models44.js and
// models45.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED23 = {
  // --- BKM Caps: Slice of Life: Collab w/ Maison of the West
  kb5c5672b: [
    { name: 'Creamsicle', finish: { body: { c: '#f48818', clear: 0.2 }, bone: '#f4e4c0', eye: '#f8f4ee', iris: '#a85c24', pupil: '#201a1c', tooth: '#f8f4ee' } },
    { name: 'Ocean Spray', finish: { body: { c: ['#58c8dc', '#48b8d8', '#4090cc', '#3c58b4', '#3444a4'], mix: 'fade', axis: 'x', flake: '#2c50ac', density: 0.3 }, bone: '#f4f0dc', eye: '#a4d884', tooth: '#9cd4d0', wart: '#a8ecd0' } },
    { name: 'Alloy Patina', finish: { body: metal(['#b06c48', '#b87850', '#c08058', '#b87850', '#8c9484'], '#e4a884', 0.08), bone: metal('#9c9c98'), eye: metal('#7c5444'), tooth: '#6c9484', gap: '#1c2c28', ring: metal('#b06c48') } },
    { name: 'Slice of Real Life', finish: { body: '#f0ccc0', bone: '#ccd8b8', edge: '#d0303c', eye: '#f8f6f4', iris: '#7cb848', pupil: '#201a1c', tooth: '#f8f6f4', ring: '#ecb4ac', wart: '#f4d8cc' } },
    { name: 'Dirty Beige', art: 'slicespecks', finish: { body: '#ccc8b4', bone: '#ece8dc', eye: '#f4f2ee', iris: '#6c6c68', pupil: '#1c1a1c', tooth: '#f0f0ec', wart: '#d8d4c0' } },
  ],
  // --- Black Mage Caps: Mana Toad V1: Retired
  kc4b78af5: [
    { name: 'Fire', finish: { body: marble('#e04814', '#ec6c14', '#f4a424', '#e85814'), tongue: '#201c1e', eye: '#201c1e', mouth: '#5c1410', gem: clear('#b01828', 0.4) } },
    { name: 'Poison', finish: { body: '#148048', belly: '#3c2058', tongue: '#6838b8', eye: '#8454cc', mouth: '#0c3420', gem: clear('#2c2430', 0.3) } },
    { name: 'Haste', art: 'toadgear', finish: { body: metal('#a06a38', '#e0ac70', 0.15), tongue: '#e8dcf0', eye: '#e8e4e4', mouth: '#3c2010', gem: clear('#dcd8d4', 0.4) } },
    { name: 'Love Potion', finish: { body: marble('#f0bcbc', '#f4d4d0', '#e89ca0', '#f4ccc8'), belly: '#f8f2f2', tongue: '#f4f2f2', mouth: '#b86470', gem: clear('#ec2c24', 0.4) } },
    { name: 'Antidote', finish: { body: marble('#2c58b4', '#3c6cc8', '#8cacdc', '#2c54ac'), belly: '#dce8f4', tongue: '#f0f2f4', mouth: '#142c64', gem: clear('#ccdce8', 0.4) } },
  ],
  // --- Black Mage Caps: Mage Hat V2: Retired
  k49c2cd77: [
    { name: 'Greater Blessing of the Druids', finish: { body: clear(['#0c7c2c', '#108a34'], 0.3), edge: clear('#58d884', 0.4), hat: flaked('#b8801c', '#f8d060', 0.5) } },
    { name: 'Rainbow Wind', finish: { body: { c: '#201e2c', clear: 0.25, flake: '#6a7cd8', density: 0.1 }, edge: '#a8a4b8', hat: fade('y', '#6430ac', '#6430ac', '#6430ac', '#5434b8', '#2c78e0', '#34ac70', '#f4d824', '#f48c1c', '#e42c20', '#e42c20', '#e42c20', '#e42c20') } },
    { name: 'Abyssal Flames', finish: { body: { c: '#1c2444', clear: 0.25, flake: '#4c7ce8', density: 0.22 }, edge: '#8c9ccc', hat: '#eeecf4' } },
    { name: 'Shadowflame', finish: { body: { c: '#e8e2da', clear: 0.2, flake: '#ffffff', density: 0.2 }, edge: '#fcf8f4', hat: flaked('#201e22', '#c05060', 0.1) } },
    { name: 'Moon Wraith', finish: { body: clear(['#4a28b8', '#5630cc', '#3c1ea0'], 0.3), edge: clear('#a48cf0', 0.4), hat: '#e8e2f4' } },
  ],
  // --- Black Mage Caps: Corrupted Mage Cap
  k88bd0ff2: [
    { name: 'Corpse Fiend', finish: { body: { c: ['#ecc8c0', '#e8c0bc', '#a03048'], mix: 'spots', scale: 1.6 }, crease: '#a03850', hat: '#ecdcb4' } },
    { name: 'Sanguine Idol', finish: { body: metal('#c89c54', '#f4dc98', 0.2), crease: metal('#80582c'), hat: flaked('#b01428', '#f04858', 0.3) } },
    { name: 'Fog of War', finish: { body: marble('#ecebec', '#e0dee2', '#f2f0f2', '#b0aeb4'), crease: '#6c6a74', hat: '#1d1c20' } },
    { name: 'C.T.E. Speedrun', finish: { body: { c: ['#f0a0a8', '#ec949e', '#d43850'], mix: 'spots', scale: 1.9, clear: 0.35 }, hat: clear('#f8bcc0', 0.35) } },
    { name: 'Gysahl Greens', finish: { body: '#78c084', crease: '#3c8058', hat: '#2c2450' } },
  ],
  // --- Black Mage Caps: Ahriman
  kb9f5a880: [
    { name: 'Ahriman', finish: { body: '#f4b01c', eye: '#d8c0cc', iris: '#c06c84', pupil: '#c81c2c', mouth: '#40205c', goo: '#ec6418', foot: { c: ['#4c2484', '#ece4f0'], mix: 'bands', axis: 'x', scale: 2.4 }, wing: '#ece4dc' } },
    { name: 'Toxic', finish: { body: marble('#a080cc', '#9470c4', '#b494d8'), eye: '#4c1c20', iris: '#8c2c30', pupil: '#e02030', tooth: '#a05cc4', mouth: '#38204c', goo: flaked('#94dc1c', '#d4f45c', 0.25), foot: '#6440a0', wing: '#249c5c' } },
    { name: 'MM 20 - Clockwork', finish: { body: metal('#a45c3c', '#e09c78', 0.15), eye: '#4c4024', iris: '#94802c', pupil: '#1c181a', tooth: '#34343c', mouth: '#24181a', goo: '#ece0dc' } },
    { name: 'Test cast 1', art: 'ahrimanmint', finish: { body: '#d0242c', eye: '#f4eeee', mouth: '#5c1418', wing: '#ecebe8' } },
    { name: 'Test Cast 2', art: 'ahrimanmint', finish: { body: marble('#8cc0dc', '#9ccce4', '#7cb4d4', '#28384c'), eye: '#f4eeee', tooth: '#f0ecd0', mouth: '#1c2c3c', goo: marble('#e4581c', '#f0a030', '#d43c1c'), wing: '#e04c1c' } },
  ],
  // --- KB Keycraft: Shmootie
  k6f6329de: [
    { name: 'Jason', art: 'shmootiejason', finish: { body: '#ece4c4', lid: '#2e2c2c', eye: '#383634', pupil: '#5a5650', beak: '#242224', arm: '#3c2c22' } },
    { name: 'Jack', art: 'shmootiejack', finish: { body: '#ece8d4', lid: '#2e2c2c', eye: '#383634', pupil: '#5a5650', beak: '#ece8d4' } },
    { name: 'Mictlán', art: 'shmootiemictlan', finish: { body: '#2a282c', lid: '#f8a838', eye: '#fc7c24', pupil: '#8458b4', beak: '#f47c1c' } },
    { name: 'Love Ender', art: 'shmootieheart', finish: { body: '#d8c8e0', lid: '#6c4c94', eye: '#f4f0f4', pupil: '#8cdc1c' } },
    { name: 'Fast Foodies', art: 'shmootiegrimace', finish: { body: '#6c489c', lid: '#7c58ac', eye: '#dcdcee', pupil: '#242024' } },
  ],
  // --- KB Keycraft: Unseen
  keed8856: [
    { name: 'Bayou Beast', art: 'unseenbayou', finish: { body: { c: '#54b880', flake: '#7cd0a0', density: 0.06 }, eye: '#f8a828', pupil: '#1d1c20', slit: '#1d1c20' } },
    { name: 'Big Red', finish: { body: '#cc2830', eye: '#26242a' } },
    { name: 'Taro’d', art: 'unseentaro', finish: { body: '#8868e0', eye: flaked('#262434', '#e8e8f4', 0.2) } },
    { name: 'Gilded Eye', finish: { body: marble('#d4d4e4', '#dcdce8', '#c4c8dc'), eye: flaked('#4c4e58', '#7c808c', 0.2), gold: metal('#c09428', '#f4d870', 0.2) } },
    { name: 'Green Singleshot', finish: { body: '#8cdcac', eye: '#94e0b4' } },
  ],
  // --- KB Keycraft: Xelena
  kbe92290a: [
    { name: 'Lost Voyager', finish: { body: '#6c6c78', skin: '#fcdcc0', hair: '#54b8cc', jewel: '#7cc8dc', eye: '#4cacc4', iris: '#98a8b0', pupil: '#4c5c68', lip: '#d8947c', gem: '#48b4cc' } },
    { name: 'Stranded', art: 'xelenaglint', finish: { body: '#38304c', skin: '#dcdce4', hair: '#dc9ca8', jewel: '#f0eef0', eye: '#2c2844', pupil: '#5c587c', brow: '#c8c8d4', lip: '#a8a4b4' } },
    { name: 'Catbus', art: 'xelenacat', finish: { body: '#dcac3c', skin: '#e0b04c', hair: '#ecc250', tiara: '#94401c', jewel: '#b4c4dc', eye: '#f0dc1c', brow: '#b8882c', lip: '#a87c28', gem: '#94401c' } },
    { name: 'Love Ender (One-Off)', art: 'xelenaglint', finish: { body: '#8c78c0', skin: '#dcdce4', hair: marble('#2c2438', '#2c2438', '#5c4c78'), jewel: '#f0eef0', eye: '#7c68b0', iris: '#9c88c8', pupil: '#3c2c5c', brow: '#7c6488', lip: '#b48ca4', gem: '#2c9c2c' } },
    { name: 'Little Sister (One-Off)', art: 'xelenabamboo', finish: { body: '#dc5468', skin: '#f8e4d0', hair: '#28242a', tiara: '#28242a', jewel: '#e07c8c', eye: '#f090a8', iris: '#f8c4d0', pupil: '#cc2c48', brow: '#28242a', collar: '#f0e0e0', gem: '#e8687c' } },
  ],
  // --- KB Keycraft: Mutato
  k48582dd0: [
    { name: 'No Face', art: 'mutatonoface', finish: { body: '#2c2c30', face: '#f0eef0', eye: '#242226', pupil: '#5c5a60' } },
    { name: 'Boar Head', finish: { body: marble('#bc7434', '#ac642c', '#cc8844'), face: marble('#7c8088', '#6c7078', '#8c9098'), stem: '#c46c84', eye: '#d4e8f8', pupil: '#3c78cc', nose: '#d46c84', tooth: '#dcdcd8' } },
    { name: 'Yellow Boy', art: 'mutatodots', finish: { body: marble('#f4b01c', '#f0901c', '#ec7818'), face: '#f0c490', eye: '#a4602c', pupil: '#5c3018', tooth: '#f4f2ee' } },
    { name: 'Love Ender', finish: { body: marble('#5c4c84', '#4c3c74', '#3c3060', '#8c84b0'), face: '#e4e2e8', stem: '#58c828', eye: '#7058a0', pupil: '#2c2044', tooth: '#70d420' } },
    { name: 'Mictlán', art: 'mutatomictlan', finish: { body: '#28262a', face: '#f4ecc8', stem: '#38363a', eye: '#2c282c', pupil: '#8c5cac', tooth: '#e8b838', knot: '#ec5c94' } },
    { name: 'Gimme Gold', art: 'mutatonoface', finish: { body: flaked('#1f1e20', '#c89838', 0.12), face: '#f3f1f3', stem: '#232226', eye: '#1f1d22', pupil: '#55525a', nose: '#f3f1f3', tooth: '#1f1d22', hand: flaked('#5c4820', '#e0b048', 0.4), knot: '#232226' } },
    { name: 'Melting Face', art: 'mutatonoface', finish: { body: '#1f1e22', face: '#f5f3f5', stem: '#f0eef2', eye: '#1f1d22', pupil: '#55525a', nose: '#f5f3f5', tooth: '#1f1d22', hand: '#f2f0f3', knot: '#232226' } },
  ],
  // --- Amano Studio: Glitch
  ka734d4cb: [
    { name: 'Matrix (MX)', art: 'glitchmatrix', finish: { body: clear('#2c3c9c', 0.25), rim: { c: '#3c78e4', clear: 0.5, glow: '#2c6cf0' } } },
    { name: 'Matrix (T)', art: 'glitchmint', finish: { body: clear('#3c3a30', 0.2), rim: clear('#a8a48c', 0.4) } },
    { name: 'Hacked (MX)', art: 'glitchhacked', finish: { body: clear('#26262a', 0.15), rim: clear('#8c8e94', 0.3) } },
    { name: 'Windbreaker (MX)', art: 'glitchwind', finish: { body: clear('#d83c94', 0.25), rim: clear('#ec70b4', 0.4) } },
    { name: 'Sculpt (Print, Topre)', art: 'glitchresin', finish: { body: '#7c7f86', rim: '#8c8f96' } },
    { name: 'Sculpt (File, MX)', art: 'glitchfile', finish: { body: '#6a6b6e', rim: '#77787b' } },
    { name: 'Hacked (T)', art: 'glitchhacked', finish: { body: clear('#1f1e22', 0.15), rim: clear('#5c5c62', 0.3) } },
    { name: 'Windbreaker (T)', art: 'glitchwind', finish: { body: clear('#c42c84', 0.25), rim: clear('#e868ac', 0.4) } },
  ],

  // --- Amano Studio: Husk
  k526ba179: [
    { name: 'Memento Mori', finish: { body: { c: ['#8c7c62', '#c8b898', '#ddd0b4'], mix: 'marble' }, skull: { c: ['#e6dac0', '#d8c8a8', '#efe6d0'], mix: 'marble' }, tooth: '#cbb48e' } },
    { name: 'Remnant', finish: { body: marble('#3a3428', '#8c7a3c', '#2a2620'), skull: marble('#b89c4c', '#8c7838', '#4a4230'), tooth: '#8c7c54', fang: '#a48e58' } },
    { name: 'Corrosive', finish: { body: '#ccc884', skull: '#e2dfa6', socket: '#98945a', eye: '#a8a864' } },
    { name: 'Magma', finish: { body: marble('#7c5a44', '#9a8c84', '#a85c20'), skull: marble('#a89c96', '#8c7466', '#b0683a'), fang: '#f09824', eye: '#5c3420' } },
    { name: 'Geekin', finish: { body: marble('#2c2622', '#3a2e24', '#c4641c'), skull: '#f4741c', eye: '#c4c8d4' } },
  ],
  // --- Amano Studio: Toppy
  ke3943c97: [
    { name: 'OG', finish: { body: '#2a2a78', top: '#f8d84c', fur: '#f4f0ea', skin: '#f07c1c', coat: '#1c9440' } },
    { name: 'Windbreaker', finish: { body: '#d82c84', top: '#f0d41c', line: '#c43c84', fur: '#8c50ac', skin: '#fc8c24', coat: '#0c8c84', trim: '#f4b090', boot: '#4c70b4' } },
    { name: '10th AE', finish: { body: '#6ca4d0', fur: '#dce4f8', skin: '#b8a48c', coat: '#2c2c32', trim: '#ece8e4' } },
    { name: 'Beige', finish: { body: '#c4c0b4', fur: '#f0eef0', skin: '#bcb8b0', coat: '#a4a29c' } },
    { name: 'Charcoal', finish: { body: '#4c4c52', fur: '#ece8e4', skin: '#a89c8c', coat: '#333338', line: '#121215' } },
  ],
  // --- Amano Studio: Puppeteer
  k19cb51b7: [
    { name: 'OG (MX)', finish: { body: '#26262a', sign: '#dcdfdf', string: '#bcc4ca' } },
    { name: 'Peccatore (MX)', finish: { body: '#2a2a2e', sign: '#e6dcc4', string: '#c4bca8' } },
    { name: 'Sculpt (File, MX)', finish: { body: { c: '#a8abad', matte: true }, sign: '#1c1d1f', string: '#5c5f62' } },
  ],
  // --- ARKEYS: ST-03
  k8a27419d: [
    { name: 'As You Seen On Screen', finish: { body: '#f0eff2', base: metal('#4c5458'), eye: '#2c2a2a', band: '#1e1d20', mouth: '#1e1d20', vent: '#3c4a5c' } },
    { name: 'DELUXE - Golden Yellow', finish: { body: '#f0ac14', eye: '#5c4c3c', band: '#2a2624', mouth: '#2a2624', vent: '#c4840c' } },
    { name: 'DELUXE - Blue Sky', finish: { body: '#84b4b4', eye: '#7c6c5c', band: '#3a3432', mouth: '#36383a', vent: '#64908f' } },
    { name: 'DELUXE - Crimson Red', finish: { body: '#cc2c24', eye: '#4a3c36', band: '#2a2224', mouth: '#2a2224', vent: '#981c1c' } },
    { name: 'StorymynatoR', finish: { body: metal('#74707a'), base: metal('#4a4a50'), eye: '#c0142c', band: metal('#5c5862'), mouth: metal('#3c3a40'), vent: '#3c3a40' } },
  ],
  // --- ARKEYS: DV-03
  kf2eec284: [
    { name: 'All Black - Original', finish: { body: '#34383e', base: '#3c4044', eye: '#4c5258', grille: '#50555b' } },
    { name: 'All Black - Matte', finish: { body: { c: '#4a4a4c', matte: true }, eye: '#2a2a2e', grille: { c: '#606062', matte: true } } },
    { name: 'VadernatoR', finish: { body: metal('#444250'), base: metal('#3c3c42'), face: metal('#54525e'), eye: '#d01c34', grille: metal('#78767e') } },
    { name: 'Gold Chrome', finish: { body: metal('#f4b41c'), eye: '#16302a', hollow: '#5c3808' } },
    { name: 'Black Chrome', finish: { body: metal('#8c8494'), eye: '#1c3434', hollow: '#1c1a20' } },
  ],
  // --- ARKEYS: GT-03
  k1f4770df: [
    { name: 'Grave Trooper Classic', finish: { body: '#dcc4a0', base: metal('#6c5a50'), skull: { c: '#9c9c9c', matte: true }, hole: '#2a1814', stud: metal('#8c8884'), cord: '#3c3c40' } },
    { name: 'Yellow Pumpkin', finish: { body: '#ccb8a4', base: metal('#8c8c90'), skull: clear('#fc9c2c', 0.5), socket: '#c4640c', hole: '#3c2018', stud: metal('#8c98a4'), cord: '#4c5460' } },
    { name: 'Red Hydra', finish: { body: '#e0c4a8', base: metal('#8c7c6c'), skull: clear('#fc3c30', 0.5), socket: '#c41c1c', hole: '#4c2018', stud: metal('#8c98a4'), cord: '#4c5460' } },
    { name: 'Green Jade', finish: { body: '#dcc4ac', base: metal('#8c7c6c'), skull: clear('#1c9c44', 0.5), socket: '#0c6028', hole: '#4c2018', stud: metal('#8c98a4'), cord: '#4c5460' } },
    { name: 'Blue Sapphire', finish: { body: '#dcc8b0', base: metal('#8c8074'), skull: clear('#1c84ec', 0.5), socket: '#0c4cac', hole: '#4c2018', stud: metal('#8c98a4'), cord: '#4c5460' } },
  ],
  // --- ARKEYS: ST-02
  kfd20710b: [
    { name: 'As You See on Screen', finish: { body: '#f0eff2', base: metal('#4c5458'), eye: '#2c2a2a', band: '#1e1d20', mouth: '#1e1d20', vent: '#3c4a5c' } },
    { name: 'Stealth Trooper - Clear', finish: { body: clear('#c4ccc8', 0.5), eye: clear('#a4aca8', 0.4), mouth: '#8c9490' } },
    { name: 'Stealth Trooper - Frosted', finish: { body: { c: '#dcdedc', clear: 0.3, matte: true }, eye: '#c4c8c6', mouth: '#b4b8b6' } },
    { name: 'Steel Trooper', finish: { body: metal('#5c5c60'), eye: metal('#48484c'), mouth: metal('#3c3c40') } },
    { name: 'Gold Chrome', finish: { body: metal('#f4b41c'), eye: metal('#9c6c10'), mouth: metal('#a87410') } },
  ],
  // --- Bludgeoned Kaps: Kevin
  k728d2381: [
    { name: 'The Doomed', art: 'kevindoomed', finish: { body: '#5c34b0', eye: flaked('#2c2c28', '#b0b0a0', 0.3), ear: '#f4e01c', muzzle: '#f0e020', nose: '#1c1c20' } },
    { name: 'The Damned', finish: { body: '#34c81c', eye: clear('#a80c2c', 0.3), ear: '#d8d0c0', muzzle: '#e8e0d8', nose: '#c4202c' } },
    { name: 'Snipe in The Kevin', art: 'kevinsnipe', finish: { body: fade('y', '#e04cbc', '#a050c0', '#3c98b8'), rim: '#1c90c8', eye: '#1e1d22', ear: '#1c40c0', muzzle: '#f48414', nose: '#2a2024', crown: marble('#4cb4b4', '#7060b8', '#3c8cb8') } },
    { name: 'Creeper', art: 'kevincreeper', finish: { body: marble('#8c4cac', '#bcd0b0', '#7a3c9c'), rim: '#8444a8', eye: '#241a34', ear: '#5c5860', muzzle: '#7c7880', nose: '#fc7c60' } },
    { name: 'Watermelon Massacre', art: 'kevinmelon', finish: { body: '#24808c', rim: '#84d8d0', eye: '#f0f0ee', ear: '#8468cc', muzzle: '#8060b8', nose: '#58c878', crown: '#ec3048' } },
  ],
  // --- Bludgeoned Kaps: Blanks
  k1e2a4fc1: [
    { name: 'Purple Human Eater Blank', finish: { body: '#5c389c' } },
    { name: 'The Red Red Kroovy Blank', finish: { body: '#a8141c' } },
    { name: 'Time Shatter Blank', art: 'blanksshatter', finish: { body: '#1c80c0' } },
    { name: 'Windbreaker Blank', art: 'blankswind', finish: { body: { c: ['#3c3c84', '#6c3c90', '#c448b0', '#f060d0', '#f86cd8'], mix: 'fade', axis: 'z' } } },
    { name: 'Blud Milk', art: 'blanksmilk', finish: { body: '#f4b4b4' } },
  ],
  // --- Bludgeoned Kaps: Dante v2
  k36728b40: [
    { name: 'A fool’s errand', finish: { body: '#4c4448', eye: '#f4d41c', horn: '#f8dc1c' } },
    { name: 'Decimate', finish: { body: '#c084b8', eye: '#fcd0a0', horn: '#f8a490' } },
    { name: 'Polished ingot', finish: { body: metal('#7c8288') } },
    { name: 'Raw ingot', finish: { body: '#6c767c', horn: '#5c666c' } },
    { name: 'Taropathy', finish: { body: '#20bccc', eye: '#d4e81c', horn: '#2c2c8c', mouth: '#1888a0' } },
  ],

  // --- Bludgeoned Kaps: Attila
  k165eb78b: [
    { name: 'DisStain Camo', finish: { body: { c: ['#38343c', '#a8a2ac', '#443e48'], mix: 'marble', scale: 0.55 }, mask: '#dcc8cc', nose: '#2a272c', lip: '#6c6670', tooth: '#e4e420' } },
    { name: 'Mato Tipila', finish: { body: '#342a28', nose: '#54463f', mask: '#1cc4a8', tooth: '#28ccb4' } },
    { name: 'Archangel', finish: { body: '#2e2a2e', nose: '#4c444c', mask: '#e8321e', tooth: '#f04c34' } },
    { name: 'HellStar', finish: { body: '#30282a', nose: '#504448', mask: '#c4d818', tooth: '#d4d428' } },
    { name: 'Requiem', finish: { body: '#4c4c5a', nose: '#6c6c7c', mask: flaked('#f08420', '#f8e070', 0.3), tooth: '#f45c28' } },
  ],

  // --- haoN: Herald
  k177f57ff: [
    { name: 'Impish', finish: { body: '#4c505c', rim: '#a4aab4', visor: '#23252e', glow: '#d8204c', gum: '#e8281e', tooth: '#f0ecb8' } },
    { name: 'Furnace', finish: { body: '#6c7078', rim: '#a8acb0', visor: '#5c5a56', glow: '#f08820', gum: fade('z', '#f07818', '#70727a', '#70727a'), tooth: '#8c8e94', spike: '#c4bcac' } },
    { name: 'Dragon', finish: { body: '#5c2c78', rim: '#8c78a8', visor: '#7c2860', glow: '#f0c440', gum: flaked('#a81840', '#f05c78'), tooth: '#b8a8ec' } },
    { name: 'Gigan', finish: { body: '#8c7038', rim: '#b0a898', visor: '#a81c24', gum: '#2c6440', tooth: '#f0e4c8', mail: '#8c6c30' } },
    { name: 'Brothers', finish: { body: '#5c545c', rim: '#8c7c74', visor: '#647484', glow: '#e83c94', gum: '#a81c88', tooth: '#eef0b0', mail: '#4c5058' } },
  ],

  // --- haoN: Herald V2
  k68e2a764: [
    { name: 'Impish', finish: { body: '#5c5868', gum: '#ec5444', throat: '#c42820', tooth: '#f4dcd0', collar: '#d8d4cc', eye: '#e03434' } },
    { name: 'Dark Mage', finish: { body: '#2c2434', gum: '#a498e4', throat: '#7868c0', tooth: '#e8ecdc', collar: '#a4a8a8', eye: '#ece8d8' } },
    { name: 'Brute', finish: { body: '#48545a', gum: '#a82848', throat: '#582c38', tooth: '#d8c4c4', collar: '#a09c98', eye: '#f02828' } },
    { name: 'Poutine', finish: { body: '#3c2c5c', gum: '#dc9ce4', throat: '#b064c4', tooth: '#e4c4ec', collar: '#a49cb0', eye: '#f04c6c' } },
    { name: 'Zaku Red', finish: { body: '#c83444', gum: '#f0607c', throat: '#cc2c4c', tooth: '#f4d4d4', collar: '#a83440', eye: '#f8b0b0' } },
  ],

  // --- haoN: Herald V2: Elite
  kc19f63f9: [
    { name: 'Brute', finish: { body: '#4c5a5e', gum: '#a42c48', throat: '#6c2838', tooth: '#dcc8c4', collar: '#8c8a88', gem: '#841420', facet: '#e83c48' } },
    { name: 'OG', finish: { body: '#4c3498', gum: '#ec5c48', throat: '#cc2c2c', tooth: '#e4dcd8', collar: '#b4b4b0', gem: '#80141c', facet: '#e04048' } },
    { name: 'Poutine', finish: { body: '#342c50', gum: '#dc98e4', throat: '#b464c8', tooth: '#ecd0f0', collar: '#9c9aa4', gem: '#b01440', facet: '#f05478' } },
    { name: 'Zaku Green', finish: { body: '#4c7450', gum: '#a87c8c', throat: '#747858', tooth: '#dcd0c8', collar: '#3c5c44', gem: '#701428', facet: '#c83850' } },
    { name: 'Zaku Blue', finish: { body: '#2c5c94', gum: '#c04460', throat: '#8478a4', tooth: '#f0e0cc', collar: '#2c5484', gem: '#7c1420', facet: '#cc3840' } },
  ],

  // --- haoN: Apawstle
  k8775d335: [
    { name: 'OG', finish: { body: '#5c3488', ear: '#f0dca4', gem: '#d42c30', stud: '#dcc8b0', face: '#e8dccc', eye: '#d83028', paw: '#8c3048', pad: '#e8303c', belly: '#8c3c50', robe: '#4c2c78', bead: '#c82428' } },
    { name: 'Necropolis', finish: { body: '#943c8c', ear: { c: ['#6ca02c', '#a48cc8', '#6ca02c'], mix: 'bands', axis: 'x', scale: 2 }, gem: '#6c9c3c', stud: '#c4b0dc', face: '#9068b8', eye: '#84b038', paw: '#d0e890', pad: '#a880c8', belly: '#a0c454', robe: '#dcd8b8', bead: '#6c9c30' } },
    { name: 'Wyvern', finish: { body: '#3c4860', ear: fade('z', '#2c8cac', '#3ca4c0', '#3ca4c0', '#f0f4f0'), gem: '#3c7880', stud: '#e8e0d4', face: '#e4e4dc', eye: '#2c3440', paw: '#68c8bc', pad: '#e4f4ec', belly: '#68b4ac', robe: '#e0e0d8', bead: '#2c94a0' } },
    { name: 'Ayanami', finish: { body: '#8ca8e0', ear: '#f0e8ac', gem: '#d42c24', stud: '#ccd8f0', face: '#f0ecc8', eye: '#e03428', paw: '#849cd8', pad: '#dce0f0', belly: '#90a8dc', robe: '#98b0e4', bead: '#c42c28' } },
    { name: 'Gamer', finish: { body: '#3c3c4a', ear: '#f0e4c4', gem: '#5c8474', stud: '#74cc3c', face: '#54cc38', eye: '#ece4cc', paw: '#e0d4e8', pad: '#8ce43c', belly: '#dcd0e4', robe: '#f0e8d0', bead: '#3c9c3c' } },
  ],

  // --- Nightcaps: Skeletal Dreaming Egg
  kca0416dd: [
    { name: 'Hagstone', art: 'egghagstone', finish: { body: '#c81c30', face: '#b8a4e8', lid: '#d4ccf0', lip: '#ec7460' } },
    { name: 'Danse Macabre', art: 'eggmacabre', finish: { body: '#189c8c', face: '#c45878', lid: '#6c4480', lip: '#8c2440' } },
    { name: 'Glimmer of Truth', art: 'eggglimmer', finish: { body: '#3c2c54', face: '#1cb8dc', lid: '#a0dcec', lip: '#1c94bc' } },
    { name: 'Moon Queen', art: 'eggmoonqueen', finish: { body: '#4c7ccc', face: '#28262e', lid: '#34303c', lip: '#a87cac' } },
    { name: 'Heartrender', art: 'eggheart', finish: { body: '#1c1a20', face: '#4c90d0', lid: '#b07ccc', lip: '#c82c48' } },
    { name: 'Alchemical Dream (Midday)', art: 'eggmidday', finish: { body: '#1c84b8', face: '#7c84d4', lid: '#8c9ce0', lip: '#5c74cc' } },
    { name: 'Alchemical Dream (Dusk)', art: 'eggdusk', finish: { body: { c: ['#3c2c98', '#5c34a0'], mix: 'marble' }, face: '#8468d0', lid: '#a484dc', lip: '#6c4cb4' } },
    { name: 'Alchemical Dream (Midnight)', art: 'eggmidnight', finish: { body: { c: ['#1c58a8', '#2c6cc0'], mix: 'marble' }, face: '#48bcdc', lid: '#8cdcec', lip: '#2c8cbc' } },
  ],

  // --- Nightcaps: Skeletal Gelatinous
  ka4c15589: [
    { name: 'Nasal Amber', finish: { body: clear('#78b01c', 0.4), dish: clear('#84b828', 0.4), skull: '#ccd038', socket: '#3c5c10', lens: '#4c7414', base: '#6c9c1c', front: clear('#78b01c', 0.4), hollow: clear('#78b01c', 0.4) } },
    { name: 'Wishing Well', art: 'gelstars', finish: { body: clear('#9ca4b0', 0.6), dish: clear('#8c92a0', 0.6), skull: '#5c4868', socket: '#1c1a24', lens: '#2c5c60', base: marble('#b83cb0', '#d454b8', '#8c3890'), front: '#a43c9c' } },
    { name: 'Deathly Coronation', art: 'geldots', finish: { body: clear('#d49c84', 0.5), dish: clear('#c4a494', 0.5), skull: '#d88458', socket: '#4c2c30', lens: '#5c5ca8', base: marble('#1c3c58', '#28587c', '#1c3040') } },
    { name: 'Eternal Change', art: 'gelleaves', finish: { body: clear('#e0a070', 0.6), dish: clear('#d8a478', 0.6), skull: '#c88430', socket: '#5c3018', lens: '#845020', base: marble('#a8c878', '#98b868', '#c8c868') } },
    { name: 'Friendly Ghost', finish: { body: clear('#dcd4dc', 0.7), dish: clear('#e4d0d0', 0.7), skull: '#e0ccc4', socket: '#1c8468', lens: '#28a884', base: clear('#b8b4cc', 0.6), front: clear('#e0d4d8', 0.7), hollow: clear('#c4b8c8', 0.6) } },
  ],

  // --- Nightcaps: Moonblanks (Beveled)
  kde6e6539: [
    { name: 'The White Phial', finish: { body: { c: ['#6c6e74', '#c8cacc', '#8c8e94', '#d8dadc', '#50525a'], mix: 'marble', scale: 0.8 }, window: metal('#d8a83c', '#fce890', 0.4), frame: metal('#c89830', '#fce890', 0.3) } },
    { name: 'Hollandaise Diamond', art: 'moonpearl', finish: { body: '#ccd470', window: clear('#c0c890', 0.4), frame: clear('#d8dc9c', 0.4) } },
    { name: 'Dot-Dot B.P.', art: 'moonclaw', finish: { body: '#3c3c40', window: '#34343a' } },
    { name: 'Ice Blind', art: 'moonice', finish: { body: '#d4d8dc', window: '#e0e4e8' } },
    { name: 'Taupist', art: 'moonopal', finish: { body: '#d0b098', window: '#1c2838', frame: clear('#dcc4b0', 0.4) } },
  ],

  // --- Nightcaps: Haunted Castle
  k235ed4da: [
    { name: 'Grey Ruins', finish: { body: '#a4a29e', top: '#b4b2ae', mortar: '#4c4a4a', pool: flaked('#3c4250', '#b0b8c8', 0.2), skull: '#a8acb4', socket: '#444a58' } },
    { name: 'Frozen Ruins', finish: { body: flaked('#b8d0d8', '#e8fcff', 0.16), top: flaked('#d4e4e8', '#8ce0ec', 0.2), mortar: '#5c8c9c', pool: '#8c8880', skull: '#bcb4ac', socket: '#3c4c48', lens: '#30a888', nose: '#302c2c' } },
    { name: 'Pit of Despair', finish: { body: '#3c78c8', top: '#4484d0', mortar: '#1c3c74', pool: '#3c4450', skull: '#acb4b8', socket: '#44445c', lens: '#7464a0', nose: '#2c2a34' } },
    { name: 'Deathly Caretaker', finish: { body: '#847c78', top: '#d4d0cc', mortar: '#2c2626', pool: '#2c2420', skull: '#ac9480', socket: '#54423f', lens: '#b49ca0' } },
    { name: 'Witch’s Ruins', finish: { body: '#6cac44', top: '#84c854', mortar: '#2c5c28', pool: '#2c2438', skull: '#44409c', socket: '#241c34', lens: '#f0ac84', nose: '#1c1830' } },
  ],

  // --- 2Tcraft: TheSink
  ka9cd30ff: [
    { name: 'Pink.', finish: { body: '#f090a8', drain: '#f0e4e8', hole: '#d0b4c0', knob: '#f4d050' } },
    { name: 'Cyan', finish: { body: '#2ca4c4', drain: '#7c9cb0', hole: '#587488', knob: '#d49cdc' } },
    { name: 'Dark Blue', finish: { body: '#2840a0', drain: '#6c7888', hole: '#4c5464', knob: '#ecd428' } },
    { name: 'Purple', finish: { body: '#a48ce4', drain: '#a4a8b8', hole: '#7c8094', knob: '#30c8dc' } },
    { name: 'Yellow', finish: { body: '#f4b428', drain: '#d0c4b8', hole: '#a49c90', knob: '#f4f0ec' } },
  ],

  // --- 2Tcraft: Record player
  kd21bae3a: [
    { name: 'White', finish: { body: '#ecebe6', disc: '#24262c', groove: '#50545c', label: '#f0efec', arm: '#f0efea', base: '#24262c', knob: '#24262c' } },
    { name: 'Pink', finish: { body: '#e8a4dc', disc: '#24262c', groove: '#50545c', knob: '#f2f0ea' } },
    { name: 'Cyan', finish: { body: '#38b4cc', disc: '#24262c', groove: '#50545c', knob: '#f2f0ea' } },
    { name: 'Orange', finish: { body: '#f48c74', disc: '#24262c', groove: '#50545c', label: '#ec5838', knob: '#f2f0ea' } },
    { name: 'Noel', finish: { body: '#f48c80', disc: '#48c4c4', groove: '#30a0a8', knob: '#f4f2ec' } },
  ],

  // --- 2Tcraft: Doca
  kd178c337: [
    { name: 'Carbon', finish: { body: '#4a4e5a', patch: '#e87a1c', fur: '#4e525e', skin: '#e6e4d8', flap: '#444854', ear: '#ec7c1c', skull: '#e8eaf0', hole: '#f08a20', collar: '#ec7c1c', stud: '#f1ece2' } },
    { name: 'Taro', finish: { body: '#a88ad0', patch: '#3a3440', fur: '#b094d8', skin: '#f0e0d2', flap: '#4a3c4e', ear: '#38303c', skull: '#36b8a2', hole: '#f0ac1c', eye: '#48c8b0', button: '#40c0a8', collar: '#332c38', stud: '#f0e8dc' } },
    { name: 'Dark Taro', finish: { body: '#4a4850', patch: '#a88cd4', fur: '#eceae6', skin: '#36343c', flap: '#3a3842', ear: '#34323a', skull: '#34b8a0', hole: '#f0b41c', eye: '#4a4a56', dark: '#38c0a4', button: '#3a3448', nose: '#38c0a4', tooth: '#26242a', collar: '#e4e2de', stud: '#2a282e' } },
    { name: 'Beige', art: 'docabeige', finish: { body: '#c4b4aa', fur: '#c8b8ac', skin: '#ccbcb0', skull: '#d2c4b8', hole: '#262226', eye: '#2a262a', button: '#c8b8ac', nose: '#ccbcb0', tooth: '#ddd0c4', stud: '#2e2a2e' } },
    { name: 'Monochrome', art: 'docared', finish: { body: '#33313a', patch: '#eceaea', fur: '#34323a', skin: '#efedec', ear: '#2e2c33', skull: '#f1efee', hole: '#d8202a', dark: '#dc2430', button: '#efedec', collar: '#cc1e2a', stud: '#f4f0ea' } },
  ],
  // --- 2Tcraft: Mechaduck
  kbfeaf028: [
    { name: 'Gray', finish: { body: '#8b8f9c', beak: '#ec4c1c' } },
    { name: 'Yellow', finish: { body: '#f6c220', beak: '#dc2c22' } },
    { name: 'Pink', finish: { body: '#f2a8bc', beak: '#f4c224' } },
    { name: 'White', finish: { body: '#eae9ea', beak: '#ec4a24' } },
    { name: 'Red', finish: { body: '#dc3a30', beak: '#e4cc58', eye: '#3a3a40' } },
  ],
  // --- alheckz: Punk (Alheckz x Level Caps)
  kd228003d: [
    { name: 'Irredeemable', finish: { body: '#d0203c', jaw: '#50283c', eye: '#ece8ee', tooth: '#ecdc4c', tongue: '#a4a6ec', mouth: '#4c48b4', gum: '#4c44b0', ring: '#5c5a62', stone: '#eceaee' } },
    { name: 'From Nothing', finish: { body: '#bcb8a6', eye: '#aebccc', tooth: '#eceef4', tongue: '#e4a0c0', mouth: '#c05088', gum: '#f05898', ring: '#2c2a2c', stone: '#e8e8e8' } },
    { name: 'Apophis', finish: { body: flaked('#6c7432', '#e4e4a8', 0.1), jaw: flaked('#6c7c84', '#e8f0f0', 0.12), eye: '#2c3020', tooth: '#e4e8f0', tongue: '#fc5c44', mouth: '#a02c2c', gum: '#c43c34', stone: '#76868e' } },
    { name: 'Chicago Mentioned (Keycon 2026 Exclusive)', finish: { body: '#cc1c1c', jaw: '#5ca0b0', eye: '#7c1c20', tooth: clear('#c8a0a0', 0.25), tongue: '#f0a0a0', mouth: '#d86870', gum: '#e88088', stone: '#a4a8a4' } },
    { name: 'Simple Machine (Keycon 2026 Exclusive)', finish: { body: '#5a5e6c', eye: '#1e1c22', tooth: '#eceaec', tongue: '#e06480', mouth: '#a83450', gum: '#e8943c', ring: '#c8702c', stone: '#f0b478' } },
  ],
  // --- alheckz: Hafu
  k668809a: [
    { name: 'Hoax', finish: { body: '#4c80c8', mane: '#2c4678', eye: '#eceef0', nose: '#b04c5c', lip: '#e4cc48', tooth: '#a8c4e0', tusk: '#a4bcd8', mouth: '#26345c', fang: '#c4d4e4' } },
    { name: 'Irredeemable', finish: { body: '#b0221c', mane: '#7c1c1a', eye: '#9ca0c4', nose: '#fc7484', lip: '#c4b0ec', tooth: '#d8cc88', tusk: '#dcd08c', mouth: '#4c1418' } },
    { name: 'Kokobo', art: 'hafucandy', finish: { body: '#f898ac', eye: '#f8b0bc', nose: '#2a262c', lip: '#dc2450', tooth: '#f8c4cc', tusk: '#f0dc4c', mouth: '#d02c54' } },
    { name: 'Null', finish: { body: '#a49a9c', mane: '#5a5458', eye: '#f0ecd4', nose: '#5c5058', lip: '#4c444a', tooth: '#d0c8c0', tusk: '#ece6cc', mouth: '#2c282c' } },
    { name: 'Glycerine', finish: { body: '#8cdcc8', eye: flaked('#b8e0d8', '#f8f8f0', 0.2), nose: '#f4a0c0', lip: '#e048b0', tooth: '#d0ecdc', tusk: '#c8e4d8', mouth: '#d844a8', fang: '#f0dcd4' } },
  ],
  // --- alheckz: Gobblin v2
  ke02e38d2: [
    { name: 'Irredeemable', finish: { body: '#c41c20', eye: '#c8c4dc', tooth: '#e0d8a0', tongue: '#5c5484', mouth: '#541420' } },
    { name: 'Eon', finish: { body: '#74767c', ridge: '#54565e', ear: '#4c4e54', eye: '#d8d8dc', tooth: '#b4b078', tongue: '#dca488', mouth: '#3a383c' } },
    { name: 'The Sminch', art: 'sminchglint', finish: { body: '#c0d85c', eye: '#1c1a1e', tooth: '#f0dcd8', tongue: '#e09ca4', mouth: '#7c3c44' } },
    { name: 'Simple Machine (Keycon 2026 Exclusive)', finish: { body: '#566470', ridge: '#5e6c78', eye: '#b4683c', tooth: '#eceae8', tongue: '#e88c94', mouth: '#2c3038' } },
    { name: 'Dong ( Keycon 2026 Exclusive )', finish: { body: '#5c2444', ridge: '#c43484', eye: '#ccc43c', tooth: '#882858', tongue: '#7c2c5c', mouth: '#381428', ear: '#8c2c60' } },
  ],
  // --- alheckz: Loose-ass
  k2c758203: [
    { name: 'Wazzup!', finish: { body: '#38363c', mask: '#dce4f4', tongue: '#ec4860', mouth: '#a4a8b4' } },
    { name: 'OG', finish: { body: '#343338', mask: '#eeeaea', tongue: '#f0a4b0', mouth: '#8c8488' } },
    { name: 'Necropolass', art: 'looseslime', finish: { body: flaked('#5a3c64', '#8a6890', 0.1), mask: '#e8e4ea', eye: '#4c3868', nostril: '#262028', tongue: '#a49ca0', mouth: '#6c6470' } },
    { name: 'Nu', finish: { body: '#eee8d8', mask: '#ececf0', eye: '#3a383e', nostril: '#c4c0c4', tongue: '#fc4c9c', mouth: '#c8c0c8' } },
    { name: 'Zu', finish: { body: '#e2d2b6', mask: '#f4e8d8', tongue: '#f4606c', mouth: '#b8a488' } },
  ],
  // --- Azi Keycaps: Blanks
  kb79cfc15: [
    { name: '420/23', art: 'azihalf', finish: { body: clear(['#5a1c94', '#7c30b8'], 0.35) } },
    { name: 'Dark Side', art: 'aziember', finish: { body: clear('#2c1a1c', 0.25) } },
    { name: 'Crimson', art: 'azicrimson', finish: { body: clear(['#a02450', '#b83464'], 0.35) } },
    { name: 'Cyan', art: 'azicyan', finish: { body: clear(['#2cacc4', '#48c4d8'], 0.4) } },
    { name: 'Cocogoat', art: 'azigoat', finish: { body: clear(['#5c7cc8', '#7c98d8'], 0.3) } },
  ],
  // --- Azi Keycaps: Topre Blank
  k2129e5be: [
    { name: 'Toxic', art: 'topretoxic', finish: { body: '#eee83c', upper: '#3a3740' } },
    { name: 'Pitaya', art: 'toprepitaya', finish: { body: '#fc6494' } },
    { name: 'Swamp Decay', art: 'topreswamp', finish: { body: clear('#b0b650', 0.4) } },
    { name: 'Cosmos', finish: { body: { c: '#34343c', clear: 0.15, flake: '#4c90e0', density: 0.34 } } },
    { name: 'Strange Fruit', finish: { body: { ...marble('#6434a4', '#7c48bc', '#a07cd8'), clear: 0.12 } } },
  ],
  // --- Azi Keycaps: Devil Box
  kd308922d: [
    { name: 'Toxic', finish: { body: '#34323a', core: '#f4ec48', cross: '#e0ec48' } },
    { name: 'Sexta 13', art: 'devilsexta', finish: { body: '#d4c4b4', core: '#38363e', base: '#3c3a42', cross: '#1a181b' } },
    { name: 'Demonic', art: 'devildemon', finish: { body: '#38363a', core: '#e02c34', cross: '#d42830' } },
    { name: 'Pitaya', art: 'devilpitaya', finish: { body: '#ece4f0', core: '#f4bcd4', base: '#fc6494', cross: '#201c20' } },
    { name: 'He Hates Being Beige', finish: { body: '#a89c94', core: '#e0dad4', base: '#a0948c', cross: '#1a181b' } },
  ],
  // --- Azi Keycaps: Lumber v2
  k313b8269: [
    { name: 'Explorer (MX/T)', finish: { body: '#6c8c4c', top: '#c4b8a0', gap: '#3c2420' } },
    { name: 'Lost City (MX/T)', finish: { body: clear('#9cdcbc', 0.15), top: '#d0b48c', gap: '#94744c' } },
    { name: 'Oathbreaker (MX/T)', finish: { body: clear(['#70665f', '#988c84'], 0.4), top: '#34323a', gap: '#17151a' } },
    { name: 'Thick-Ego (MX)', finish: { body: clear('#f8a0bc', 0.12), top: '#f4b0c4', gap: '#cc4474' } },
    { name: 'Aerial (MX)', finish: { body: '#7cd8c8', top: '#80c4b8', gap: '#3c8c84' } },
  ],
  // --- Grimey as Fuck: Typebeast v2
  k46aac799: [
    { name: 'OG', finish: { body: '#8c868e', face: '#bcb4bc', snout: '#a8a0a8', eye: '#d4e47c', lip: '#2a282e', tongue: '#f490a8', crest: '#8a848c' } },
    { name: 'Klaws Klassic', finish: { body: '#a4a2a4', face: '#b0aeb0', snout: '#8c8a8c', eye: '#84dcb0', lip: '#d42c80', tongue: '#48b85c' } },
    { name: 'TarHound', finish: { body: marble('#2c5450', '#4c7c74', '#94bcb0'), eye: '#f0eae8', iris: '#d02c2c', pupil: '#2c2a30', lip: '#2c5c54', tooth: '#d8423c', tongue: '#c02430' } },
    { name: 'EVA-01 [Berserk]', art: 'beasteva', finish: { body: '#e47420', face: '#7c40ac', snout: '#6c48c4', eye: '#6c1c24', iris: '#f0e4a0', lip: '#6c4474', tooth: '#dca0a8', tongue: '#d8303c', ear: '#ec7c24', crest: '#d46c2c' } },
    { name: 'LuvrBeast', finish: { body: '#ecdc2c', eye: '#f0e8ec', iris: '#e8a8dc', lip: '#e4d420', tongue: '#f07c94', ear: '#1c9c84', crest: '#8c5c34' } },
  ],
  // --- Grimey as Fuck: Grimace v3
  k509e3d59: [
    { name: 'Klaws Redux', finish: { body: '#4a4a50', nose: '#c4c0be', post: '#56565c', eye: '#8cd8b0', gum: '#c43070', ear: '#a0909c', hide: '#b82c68', tooth: '#d8ccbc', mouth: '#5c1838' } },
    { name: 'Old Timey Grimey', finish: { body: '#8c8c92', nose: '#b4b4a8', post: '#a4a4a8', eye: '#34363e', gum: '#48464e', ear: '#acaca4', hide: '#4c4854', tooth: '#dcd6c4', bead: '#b4b8a4' } },
    { name: 'Akira', art: 'grimaceblood', finish: { body: '#e8d8b0', nose: '#8c68d0', post: '#f0e4c4', eye: '#eceadc', gum: '#e88c98', ear: '#7c6c7c', hide: '#8c2030', bead: '#48a0c8', cheek: '#8468bc', mouth: '#5c1820' } },
    { name: 'The Lich', finish: { body: '#84989a', nose: '#8ca09c', post: '#a0d4bc', chin: '#d84868', jaw: '#88ccb0', eye: '#8cecac', gum: '#d02c40', ear: '#88c4a4', hide: '#28a464', tooth: '#d0f4e0', cheek: '#b03040' } },
    { name: 'EVA-01', finish: { body: '#6c3cac', nose: '#6444bc', post: '#6c48c0', chin: '#90348c', eye: '#ecdcc4', gum: '#a82038', ear: '#4cc83c', hide: '#e8841c', tooth: '#f4b8bc', bead: '#6cb044', cheek: '#783898' } },
  ],

  // --- Grimey as Fuck: Logo Blank
  ka4ba560c: [
    { name: 'KLAWS', finish: { body: '#e0327f', top: '#eef2ee', low: '#7fe2c2', topmark: '#7fe2c2', mark: '#98204f' } },
    { name: 'Klaws Redux', finish: { body: '#76847d', top: '#a6e0cb', mark: '#6a4a56' } },
    { name: 'Mendis’ Madness', art: 'logomendis', finish: { body: '#2b2a31', top: '#b8cc26', low: '#7a45e0', topmark: '#3f7a2c', mark: '#cdb4f2' } },
    { name: 'Swampass Orange', finish: { body: '#77777b', top: '#f4601e', mark: '#1d181a' } },
    { name: 'Old Timey Grimey', finish: { body: '#4c4e5b', top: '#c2c7c4', mark: '#8b918f' } },
  ],
  // --- Keyzen: Yongsu V1
  k5b662e42: [
    { name: 'OG', art: 'yongsuone', finish: { body: '#93674f', ear: '#f2dcc0', eye: BLACK, glint: WHITE, nose: '#2c2624', tongue: '#f0a4b0', cheek: '#e2bcc4', chin: '#f0dfc6', mouth: '#6e4836' } },
    { name: 'WOB', art: 'yongsuwob', finish: { body: '#2b292c', ear: WHITE, eye: '#0f0f12', glint: WHITE, nose: '#f8a392', cheek: '#f3b3a4', mouth: '#0f0f12' } },
    { name: 'Lavender', art: 'yongsulav', finish: { body: '#bda3d4', ear: '#2b2733', eye: '#1e1b24', glint: WHITE, nose: '#35303c', tongue: '#f3eff6', cheek: '#e4dcf2', mouth: '#7e6496' } },
    { name: 'Sin', art: 'yongsusin', finish: { body: '#cc2a26', ear: '#1f1a1c', eye: '#17151a', glint: WHITE, nose: '#262022', mouth: '#74120f' } },
    { name: 'Frozen', art: 'yongsufrozen', finish: { body: clear('#1e9ede', 0.5), ear: '#eef6fb', eye: '#1a3fae', glint: '#f4f9ff', nose: '#173fb0', tongue: '#c9e6f8', cheek: '#eef6fb', mouth: '#0f5f9c' } },
  ],
  // --- Keyzen: Chibi
  k49a45a7e: [
    { name: 'EVA01', finish: { body: '#2358ac', mask: '#f3f1ee', eye: '#8f1a22', cross: '#1f9a4c', wing: '#f3f1ee', mouth: '#a9a6a6' } },
    { name: 'Halloween 2022 (Spectral)', art: 'chibispectral', finish: { body: '#b4e2a6', eye: BLACK, cross: BLACK, fang: '#262a26', mouth: '#83b179' } },
    { name: 'Frost Witch', finish: { body: '#aaa7d4', mask: '#f4f2f4', eye: '#97a4ea', cross: '#7a72c2', fang: '#7a72c2', mouth: '#b3aec8' } },
    { name: 'Serika', finish: { body: '#cbbeac', eye: '#edb91a', cross: '#29272a', badge: '#edb91a', fang: '#edb91a', mouth: '#8d8172' } },
    { name: 'IV Kanketsu', finish: { body: '#f2e6c8', eye: '#8c1c24', cross: '#a01e28', badge: '#22252e', wing: '#5a1a22', fang: '#22252e', mouth: '#bfae8c' } },
  ],
  // --- Keyzen: Francis
  k81ac3854: [
    { name: 'OG', finish: { body: '#f6f1d6', beret: '#b98d74', eye: BLACK, beak: '#f6ae22', cheek: '#f3c4c4', scarf: '#f0bfc4', foot: '#f0b25c' } },
    { name: 'MyMelody', art: 'francismelody', finish: { body: '#f6f2f2', beret: '#f3b9b8', eye: BLACK, beak: '#f4e08c', cheek: '#f6c6c4', scarf: '#e6787f' } },
    { name: 'Dragonfruit', art: 'francisdragon', finish: { body: '#e81c62', beret: '#8ed23a', eye: '#28141c', cheek: '#f7dde2', beak: '#7cc832', scarf: '#72c22c' } },
    { name: 'Lav Latte', finish: { body: { c: ['#b497e0', '#c0b2d8', '#c6c8cc', '#cfc3de'], mix: 'fade', axis: 'z' }, beret: '#f4f1f4', eye: '#f7f4f6', beak: '#e6ebe2', cheek: '#f5a27c', scarf: '#eef0ee' } },
    { name: 'Redacted', art: 'francisredacted', finish: { body: '#ece9cf', beret: '#aab4c6', eye: '#121114', beak: '#17161a', cheek: '#b9c0d0', scarf: '#aeb7ca' } },
  ],
  // --- Namong: Balrog
  k51555678: [
    { name: 'Red', finish: { body: { c: ['#f0a92a', '#ee6a20', '#d8321c'], mix: 'fade', axis: 'z', clear: 0.5 }, flame: { c: '#f02a18', clear: 0.35 }, head: '#686b75', horn: '#7c808a', eye: '#fdf7b4', tooth: '#d2d5da' } },
    { name: 'Dreamy', finish: { body: { c: '#b06ac8', clear: 0.5 }, flame: { c: '#d8505a', clear: 0.35 }, head: metal('#b5a076'), eye: '#8a4fb0', tooth: metal('#dccfa8') } },
    { name: 'Terror Green', finish: { body: { c: '#35b55e', clear: 0.5 }, flame: { c: '#148a6a', clear: 0.35 }, head: metal('#b4b4b8'), eye: '#1fae52', tooth: metal('#dededf') } },
    { name: 'Blue', finish: { body: { c: '#38a4de', clear: 0.5 }, flame: { c: '#1f63c4', clear: 0.35 }, head: metal('#b9bcc4'), eye: '#2f8fd4', tooth: metal('#e2e4e8') } },
    { name: 'Silver', finish: { body: metal('#8f8d85'), flame: metal('#aaa89f'), head: metal('#b5b3aa'), eye: '#1c1a1a' } },
  ],
  // --- Namong: Dokkaebi
  k426c8080: [
    { name: 'Red Wine', finish: { body: '#8c6d74', tusk: '#f04c5a', mouth: '#1f1418' } },
    { name: 'Lazurite', finish: { body: '#2357c0', eye: '#e6a94e', tusk: '#e3a448', horn: '#f2f0f0', bead: '#eeb04e', tooth: '#f2f0ec', mouth: '#0e1c48' } },
    { name: 'Origami', finish: { body: '#43444a', tusk: '#f2eccd', mouth: '#121214' } },
    { name: 'Blue Black', finish: { body: '#3c3f48', tusk: '#2492e0', mouth: '#0f1218' } },
    { name: 'Red', finish: { body: '#d8263e', tusk: '#f6f0f0', mouth: '#57101c' } },
  ],
  // --- Namong: Jujak
  k9384040: [
    { name: 'Red', finish: { body: '#dc2634', beak: '#f5c22c', eye: '#f6f1f0', ring: '#f0b92a', quill: '#f7dcd6' } },
    { name: 'Lazurite', finish: { body: '#2060c4', beak: '#e6a23c', eye: '#f1f4f7', ring: '#ecc74a', quill: '#a9dcf0', dot: '#2a6fd0' } },
    { name: 'Origami', finish: { body: '#43454c', beak: '#f2ead0', ring: '#2a2b30', quill: '#6d7079' } },
    { name: 'Dreambird Yellow', finish: { body: '#f8c51e', beak: '#27335a', eye: '#232c4a', ring: '#f8c51e', lash: '#2453a8', quill: '#2453a8', dot: '#2453a8' } },
    { name: 'Dreambird Navy', finish: { body: '#30323c', beak: '#f8c51e', ring: '#1d1f28', lash: '#2c4fb0', quill: '#2c4fb0', dot: '#2c4fb0' } },
  ],
  // --- Artkey: Noface
  kc103f6c6: [
    { name: 'OG', finish: { body: '#2c2b30', mask: '#f4f3f1', tri: '#5a3c84', eye: BLACK, hand: { c: '#7e8088', clear: 0.4 } } },
    { name: 'Blue & Red', finish: { body: '#ee4e76', hood: '#1f78d6', mask: '#f2f0e4', tri: '#1f6cc8', eye: '#46464c', tear: '#e2432e', lip: '#d9d2c0', hand: '#7d7f86' } },
    { name: 'Red and Silver Photo Credit: JSaints', finish: { body: '#74191d', mask: metal('#a9a6a6'), tri: '#e2352c', eye: '#a03a34', lip: '#b8302a', hand: '#c23028' } },
    { name: 'Pink and Cream Photo Credit: Wane', art: 'nofaceclown', finish: { body: '#4a4648', hood: '#f0e7b4', mask: '#ec6a72', tri: '#168a7c', eye: '#f0ecea', tear: '#c81f20', lip: '#b8434a', hand: '#c4532a' } },
    { name: 'Photo Credit: Ja Bei', finish: { body: '#e6ab14', hood: '#e2601a', mask: '#f7f4f2', tri: '#ece6e2', hand: '#f4f0ec' } },
  ],
  // --- Artkey: Moxie
  k1d23c6ea: [
    { name: 'Star Scavenger', finish: { body: '#c39a68', visor: { c: ['#2b1f9c', '#4a2bd0', '#6a2fc0'], mix: 'marble', flake: '#c08cff', density: 0.15 }, muzzle: '#e9e8ec', nose: '#1b1a20', ear: '#f0ebe6', inner: '#a99c98', cup: '#6b4c2e', fur: '#8d909c', strap: '#a87c48' } },
    { name: 'Forest Trickster', art: 'moxieleaf', finish: { body: '#8d7260', visor: { c: ['#26282c', '#3a3d44'], mix: 'marble', flake: '#8d949c', density: 0.1 }, muzzle: '#ece9e4', nose: '#1b1a1e', ear: '#2e2b2e', inner: '#e0a698', cup: '#3a2c24', fur: '#5a4a3c', strap: '#6e5a3a' } },
    { name: 'Blazing Bandit', finish: { body: '#8d959f', visor: { c: ['#4a1530', '#6e1c3a', '#8a2a3a'], mix: 'marble', flake: '#f08a5a', density: 0.12 }, muzzle: '#efeae6', nose: '#1d1a1c', ear: '#3a3c42', inner: '#17171a', cup: '#33363c', fur: '#b8693a', strap: '#34373e' } },
    { name: 'Neo Bushido', finish: { body: metal('#8c7cac'), visor: '#2c2434', muzzle: '#6c5c74', nose: '#1f1a22', ear: metal('#b4a4cc'), inner: '#6c4c7c', cup: metal('#9484b4'), fur: '#43364c', strap: '#8c5c3c', eye: { c: '#f03c24', glow: '#f03c24' }, plate: metal('#a898c8') } },
    { name: 'Neural Divide', finish: { body: metal('#4c3c2c'), visor: '#1f1812', muzzle: '#2a221c', nose: '#17120f', ear: metal('#6c5438'), inner: '#3a2c20', cup: metal('#5c4a36'), fur: '#2a211a', strap: metal('#a07c4c'), eye: { c: '#e03c28', glow: '#e03c28' }, plate: metal('#6c5438') } },
    { name: 'Neon Rising', finish: { body: '#6c5444', visor: '#e8842c', muzzle: '#4c4642', nose: '#1c1a1c', ear: '#b4aea8', inner: { c: '#34b4a4', clear: 0.2 }, cup: '#2c3c64', fur: '#34302e', strap: { c: '#f08c28', glow: '#f07c18' }, eye: { c: '#f05c2c', glow: '#e84c1c' }, plate: '#94643c' } },
    { name: 'GL4SS', finish: { body: '#34363c', visor: { c: '#6cb4b0', clear: 0.5 }, muzzle: '#3a3a42', nose: '#1a191e', ear: { c: '#2038b8', clear: 0.2 }, inner: '#3c5cd8', cup: '#3c3e46', fur: '#4c5464', strap: '#5c6470', eye: '#8ce0d4', plate: '#3c3e46' } },
    { name: 'Gravjack', finish: { body: '#54545c', visor: '#3c3a44', muzzle: '#6c4434', nose: '#2a1a16', ear: metal('#a49c90'), inner: '#6c665c', cup: metal('#6c6864'), fur: '#4c4644', strap: metal('#c4ac78'), eye: { c: '#a08cf0', glow: '#8c74f0' }, plate: metal('#8c8478') } },
  ],
  // --- Artkey: Saua
  k9a91058a: [
    { name: 'Carbon', art: 'sauacarbon', finish: { body: '#f4671c', eye: '#f3f3f1' } },
    { name: 'Miamir', art: 'sauaspots', finish: { body: { c: ['#6a78c4', '#9a78c0', '#ee6a86', '#f8693a', '#f96a26'], mix: 'fade', axis: 'z' }, eye: '#1d1214', snout: '#ee6c8a' } },
    { name: 'Reddy', art: 'sauareddy', finish: { body: { c: '#c81a1c', clear: 0.35 }, eye: '#17100f' } },
    { name: 'Toxist', art: 'sauatoxist', finish: { body: { c: ['#17181c', '#1a2c30', '#1f7a72', '#48e81e', '#5cf220'], mix: 'fade', axis: 'z' }, eye: '#14201a', snout: { c: '#1d6e6c', flake: '#6ae0d0', density: 0.3 }, glint: '#e2412a' } },
    { name: 'Coppine', art: 'sauacoppine', finish: { body: '#c98a3e', eye: '#1d1716', glint: '#1f9a6c' } },
  ],

  // --- MFC: Dokkaebi
  k1f0c7a20: [
    { name: 'Branded Swag (GA)', finish: { body: '#2c3246', face: '#f2ece2', eye: '#42c8da', bow: '#eceaf0' } },
    { name: 'Tuk', art: 'dokkaebiblush', finish: { body: '#9488ba', face: '#e2e9d2', eye: flaked('#6c4acc', '#b8a4f4', 0.3), bow: '#eceaf0' } },
    { name: 'Hidden Treasure', finish: { body: { c: ['#726a4c', '#5e6c56'], mix: 'marble', metal: true }, face: metal('#7e7654'), eye: '#5c1636', pupil: '#8e2e58' } },
    { name: 'Lily’s Comforter', finish: { body: '#e2a88e', face: '#43434a', muzzle: '#e2a88e', eye: '#2a2a2e' } },
    { name: 'No-Face', art: 'dokkaebimarks', finish: { body: '#3c3b41', face: '#eeedef', eye: '#4c4a51', pupil: '#17161a', bow: '#c8c8ce' } },
  ],
  // --- MFC: Naraka
  k89a11cfa: [
    { name: 'Burning', finish: { body: { c: ['#e23018', '#ee6a1c', '#f08824'], mix: 'fade', axis: 'y', clear: 0.3 }, face: '#f4ac94', brow: '#2c1e2c', lip: '#c81c1c', mouth: '#7a1418' } },
    { name: 'Signal Blue', finish: { body: { c: ['#e8ecee', '#cfe2ec', '#2490cc', '#1f80c4', '#1f80c4'], mix: 'fade', axis: 'z' }, face: '#c69270', pupil: '#2a94c8' } },
    { name: 'Dying Light', art: 'narakadying', finish: { body: '#2c2b31', face: '#e8e9e1', eye: '#333236', pupil: '#0f0f12', teeth: '#55535a' } },
    { name: 'Market Flea Cactus', art: 'narakacactus', finish: { body: '#d01e36', face: '#f6d01a', mouth: '#8a1424' } },
    { name: 'No-Face', art: 'narakanoface', finish: { body: marble('#2b2b30', '#4c4c53'), face: '#eeecee', eye: '#333236', pupil: '#141317', lip: '#803028' } },
  ],
  // --- MFC: R1 Blanks
  k957884cb: [
    { name: 'The Glamorous', art: 'mfcglamorous', finish: { body: { c: '#3db497', clear: 0.35, flake: '#c8f4e8', density: 0.14 } } },
    { name: 'Old Denim', art: 'mfcdenim', finish: { body: '#2c4270' } },
    { name: 'Uaena', art: 'mfcuaena', finish: { body: clear('#d8e88c', 0.5), top: clear('#d2ea62', 0.3) } },
    { name: 'HTown', art: 'mfchtown', finish: { body: { c: '#27509c', clear: 0.35 }, top: { c: '#1d5cac', flake: '#5a9ce0', density: 0.12 } } },
    { name: 'Tex Mechs', art: 'mfctex', finish: { body: '#2f3c5e' } },
  ],
  // --- Psycho Keycaps: Terrie
  k69e3c67b: [
    { name: 'Totoro Terrie', art: 'terrietotoro', finish: { body: '#ab96a9', mask: '#b8a3b5', tuft: '#5ccc34', nose: '#3c2e3a', eye: '#efe6e6', pupil: '#2a1c20', mark: '#2a2228', teeth: '#f4f1ea' } },
    { name: 'Pharaoh Terrie', art: 'terriepharaoh', finish: { body: '#f2b642', paw: '#f6eee2', inner: '#211d1f', tuft: '#f8f1e6', nose: '#261c1c' } },
    { name: 'Lavender Terrie (Purple Eyes)', finish: { body: '#9ca6e6', tuft: '#b8c0f4', mark: '#1f1e34' } },
    { name: 'Snowy Terrie', art: 'terriesnowy', finish: { body: '#eaeaee' } },
    { name: 'Bluegene Terrie', art: 'terriebluegene', finish: { body: '#1f66b4', paw: '#46ccc4', ear: '#62bcdc', tuft: '#4cdcd0', nose: '#e44c6c', eye: '#dc385c', pupil: '#8a1838' } },
  ],
  // --- Psycho Keycaps: Stinkhand
  kb6e502aa: [
    { name: 'Snowy Stinkhand', art: 'stinkhandsnowy', finish: { body: '#ededf0', lip: '#222126', loop: '#ededf0', horn: clear('#a4aab2', 0.5), stud: '#ededf0', stitch: '#222126', scar: '#222126' } },
    { name: 'Nightbreaker Stinkhand', finish: { body: '#ea7a26', lip: '#1e5c72', stud: '#55303c', eye: '#f4cc90', stitch: '#5e2c26', scar: '#f0e8dc' } },
    { name: 'Healing U Stinkhand', finish: { body: '#234cb6', lip: '#eed42e', horn: { c: '#3a90d4', clear: 0.4, flake: '#a0e0ff', density: 0.2 }, stud: '#eed42e', stitch: '#f4f2ec' } },
    { name: 'Old But Gold Stinkhand', finish: { body: '#207072', lip: '#a84c3e', arm: '#a84c3e', scar: '#f0ece6', stitch: '#f4f2ec' } },
    { name: 'Glowing Moss Stinkhand', finish: { body: '#7e7884', lip: { c: '#8ae030', glow: '#8cf03c' }, arm: { c: '#8ae030', glow: '#8cf03c' }, eye: '#cabac6', tooth: '#daced2', stitch: '#b0a4b0' } },
  ],
  // --- Psycho Keycaps: Bone Ryder (BRD)
  k582ebbef: [
    { name: 'OG BRD', finish: { body: '#2f2f34', shell: '#d42834', skull: '#fdfbf8', eye: '#1c1a1e', letter: '#f2f0ec', stud: '#dc343c', bead: '#c02830' } },
    { name: 'Cursed Bog BRD', art: 'brdbog', finish: { body: '#1f6042', shell: '#f0eeea', skull: '#fdfbf6', eye: '#dc5020', slit: '#dc5020', nose: '#1f6e4c', letter: '#f0eeea', bead: '#f2dccc' } },
    { name: 'Joker BRD', art: 'brdjoker', finish: { body: '#cc242c', shell: '#238256', skull: '#fcfcf8', nose: '#dc3034', letter: '#28925e', bead: '#30bcb8' } },
    { name: 'Batman BRD', art: 'brdbatman', finish: { body: '#2b2b30', shell: '#e0e0e4', skull: '#37373c', eye: '#ececee', slit: '#2b2b30', nose: '#37373c', letter: '#e4e4e6', stud: '#eac424', bead: '#dcac24' } },
    { name: 'Gateaux BRD', art: 'brdgateaux', finish: { body: '#f26680', shell: '#54c8c8', skull: '#ffdce0', eye: '#6c4c52', letter: '#fae488' } },
  ],
  // --- Resin Party: Ta-Da
  k6f78b29a: [
    { name: 'Doubleshot Proto', finish: { body: '#da241e' } },
    { name: 'Heat Map', finish: { body: clear('#e65a20', 0.3) } },
    { name: 'Active Algae', finish: { body: { c: ['#bcdc58', '#98c04c', '#6c9c3c'], mix: 'fade', axis: 'z', clear: 0.3 }, top: '#4a8040' } },
    { name: 'Reverse Eclipse', finish: { body: { c: ['#5c2c9c', '#3c2c94', '#8c3490'], mix: 'marble', clear: 0.35, flake: '#f0b0e4', density: 0.2 } } },
    { name: 'Hidden Ocean', finish: { body: clear('#a4b4dc', 0.5), top: { c: ['#3cb8cc', '#5cd0d4'], mix: 'marble', clear: 0.35, flake: '#e4f8c4', density: 0.25 } } },
  ],
  // --- Resin Party: Slicksters
  k879b8b9d: [
    { name: '327', art: 'slicksters327', finish: { body: clear('#b4b8bc', 0.6), top: clear('#c8ccd0', 0.4) } },
    { name: 'Dummy Gummy', finish: { body: { c: ['#e42c20', '#d4d838'], mix: 'split', clear: 0.6 } } },
    { name: 'Amethyst', finish: { body: flaked('#6e54bc', '#8e76d2', 0.35) } },
    { name: 'Man Pyabba', finish: { body: flaked('#5a9e74', '#7cb88c', 0.35) } },
    { name: 'Cinnabar', finish: { body: flaked('#cc2a46', '#da4c62', 0.3) } },
  ],
  // --- Resin Party: Electrostatic Jack
  ka1e42895: [
    { name: 'OG Jack', finish: { body: clear('#e6de62', 0.5), glass: clear('#e2d678', 0.3), jack: '#f26a1c', line: '#4a2018' } },
    { name: 'Bob Gray', finish: { body: clear('#f08a1c', 0.5), glass: clear('#f49a1c', 0.3), jack: '#ffc428', line: '#d85c10' } },
    { name: 'Hocus Pocus', finish: { body: clear('#dcd6e4', 0.5), glass: clear('#d4ccdc', 0.3), jack: '#bc4c9c', line: '#f6e4f2' } },
    { name: 'Active Algae', finish: { body: clear('#c4d8cc', 0.5), glass: clear('#b4c4b8', 0.3), jack: '#2f8c24', line: '#ccf028' } },
    { name: 'Party Man', finish: { body: clear('#d2cedc', 0.5), glass: clear('#c4bed0', 0.3), jack: '#60309a', line: '#eee6f4' } },
  ],
  // --- Slime Scholar: G3RBL3 (gerble)
  k2ed78420: [
    { name: 'Honey Munster Madness (2/2)', art: 'gerblehoney', finish: { body: '#303236', eye: '#f2961f' } },
    { name: 'Chibi-The-13th (2/2)', art: 'gerblethirteen', finish: { body: flaked('#e0e8e6', '#ffffff', 0.25), eye: '#2c2d32' } },
    { name: 'Chibi-The-Proto (1/2)', art: 'gerbleproto', finish: { body: flaked('#e4e1d8', '#ffffff', 0.12), eye: '#2c2d32' } },
    { name: 'F.U.B.A.R. Twinz (2/2)', art: 'gerblefubar', finish: { body: flaked('#ccd0d4', '#ffffff', 0.25), eye: '#8e222c', eyeb: '#2a2a30', pit: '#a83440' } },
    { name: 'Deep Blue Sea (3/3)', art: 'gerblesea', finish: { body: marble('#0f2460', '#143078'), eye: '#48dcc4' } },
  ],
  // --- Slime Scholar: 7 Crowned Princes (Garb/gle v1)
  k7593f5b5: [
    { name: 'Belphegor (1/1)', finish: { body: '#2a2b2e', mouth: marble('#0f7c40', '#1fa45c') } },
    { name: 'Lucifer (1/1)', finish: { body: '#28292c', eye: '#34506e', brow: '#2c4058', lip: '#2a3a4e', mouth: { c: ['#3cd84c', '#6cf070'], mix: 'marble', flake: '#b0f8f0', density: 0.06 } } },
    { name: 'Leviathan (1/1)', finish: { body: '#28292c', eye: '#14a428', brow: '#10942a', lip: '#12a42c', mouth: '#25292c' } },
    { name: 'Asmodeus (1/1)', finish: { body: '#28292c', eye: '#10542c', brow: '#137a34', lip: '#20382c', mouth: '#232527' } },
    { name: 'Beelzebub (1/1)', finish: { body: '#28292c', eye: '#107428', brow: '#16aa36', lip: '#2c3030', mouth: marble('#0f8c40', '#24b45c') } },
  ],
  // --- Slime Scholar: GARBLE V2.0
  k5c8ed9ad: [
    { name: 'DRIPBEAST (1/1)', art: 'garbletwodrip', finish: { body: '#544c44', eye: { c: '#8cf070', glow: '#8cf070' }, mouth: '#756c62', pit: '#3a342e' } },
    { name: 'EternalSaladShooter (1/1)', art: 'garbletwosalad', finish: { body: '#3030a4', eye: { c: '#7cf090', glow: '#7cf490' }, mouth: '#1f2c32', pit: '#20207c' } },
    { name: 'SLURBPLE (1/1)', art: 'garbletwoslurb', finish: { body: { c: '#d2f02c', glow: '#d2f02c' }, eye: '#f85c22', mouth: '#dcec6c' } },
    { name: 'Eternal NytSight (1/1)', art: 'garbletwonyt', finish: { body: '#173429', eye: '#30c878', mouth: '#1c2725', pit: '#101714' } },
    { name: 'Dynamic Break Blues (3/3)', finish: { body: { c: '#6484c8', clear: 0.35, flake: '#9cb8ec', density: 0.08 }, eye: clear('#2c80e4', 0.4), mouth: flaked('#5068c0', '#78ecf8', 0.25) } },
  ],

  // --- trmk: Pelt
  kf01be74: [
    { name: 'Templar', art: 'pelttemplar', finish: { body: '#dcdad8' } },
    { name: 'Teutonic', art: 'peltteutonic', finish: { body: '#eeecee' } },
    { name: 'Iron Maiden', art: 'peltwounds', finish: { body: metal('#223440', '#8cacb8', 0.1) } },
    { name: 'Doge', art: 'peltheart', finish: { body: { c: '#fcac38', clear: 0.3 } } },
    { name: 'Frosty Fluff', finish: { body: { c: ['#74d0d8', '#80d8e4', '#94e4f2', '#a8ecfa'], mix: 'fade', axis: 'z', clear: 0.3 } } },
    { name: 'Hospitaller', art: 'pelthospital', finish: { body: '#1c1b1f' } },
    { name: 'Lazarus', art: 'peltlazarus', finish: { body: '#7c7e7a' } },
  ],
  // --- trmk: Ominous Bighead
  k1175d0e9: [
    { name: 'Roughneck', finish: { body: '#b8401c', brain: '#6c4450', spike: '#1ca068', eye: '#2cb07c', mouth: '#5c5438', jaw: '#5c3438', slot: '#28201c' } },
    { name: 'Gen Mutant', art: 'bigheadmutant', finish: { body: '#2c2a30', brain: '#58c42c', spike: '#5c5a60', eye: '#f4eef4', mouth: '#5c5c60', jaw: '#9c9aa0', slot: '#1c1a1e' } },
    { name: 'Two Layer', finish: { body: '#ccc8d0', brain: clear('#58b4cc', 0.3), spike: '#a8a6ac', eye: '#2c94ac', mouth: '#8cd0a4', jaw: '#38363a', slot: '#64b48c' } },
    { name: 'Gurokawa', art: 'bigheadgore', finish: { body: '#b0e4b0', brain: '#e868a4', spike: '#ac84dc', eye: '#7c1448', mouth: '#a8c0e4', jaw: '#d8b4e4', slot: '#4c6484' } },
    { name: 'Tinsel', art: 'bigheadtinsel', finish: { body: flaked('#b4b4ba', '#f4f4f8', 0.2), brain: clear('#d41c28', 0.35), spike: '#1c5034', eye: clear('#e42430', 0.3), mouth: '#b0b0b4', jaw: metal('#a08444'), slot: '#2c2824' } },
  ],
  // --- trmk: Oak V2
  kf3073c8e: [
    { name: 'Ancient', finish: { body: '#4c8494', base: '#a4989a', pupil: '#f08428', socket: '#3c6470', seam: '#2c505c' } },
    { name: 'Bog Spirit', finish: { body: '#1c8468', base: '#80685c', pupil: '#dce43c', socket: '#203c38', seam: '#145044' } },
    { name: 'Temple Watcher', finish: { body: metal('#d0a43c'), base: '#1c7044', pupil: '#e43c44', socket: metal('#a07828'), seam: '#705018' } },
    { name: 'Moth', finish: { body: '#cc8c4c', base: '#24445c', pupil: '#2c84ac', socket: '#3c3030', seam: '#4c3424' } },
    { name: 'Revenant', art: 'oakskull', finish: { body: '#343844', base: '#4c4a50', pupil: '#2c94b4', socket: '#4c4448', seam: '#1c1e26' } },
  ],
  // --- Avocaps: Gluttony
  k4fec85ab: [
    { name: 'OG', finish: { body: clear('#1484bc', 0.35), rock: { c: '#8c8e98', clear: 0.2 }, moss: '#44883c', eye: '#17151a' } },
    { name: 'Light Elf (MW Alfheim collab)', finish: { body: { c: ['#c064a8', '#b060a8', '#6c70ac', '#3c8ca8', '#2c94a4', '#2c94a4'], mix: 'fade', axis: 'y', clear: 0.3 }, rock: { c: '#f2f6cc', clear: 0.35 }, moss: '#448838', treat: '#d07c24', sweet: '#d88830', eye: '#2c1c20' } },
    { name: 'Blossom', finish: { body: { c: '#f4a8a0', clear: 0.4, flake: '#f8d890', density: 0.12 }, rock: { c: '#fcf4f6', clear: 0.35 }, treat: '#f488a4', sweet: '#6cd4b0', eye: '#fcf8f8' } },
    { name: 'Blue Mojito', finish: { body: clear('#1cb4dc', 0.4), rock: { c: '#f4faf8', clear: 0.35 }, treat: '#f0f4d0', sweet: '#a4dc84', eye: '#e4f6fa' } },
    { name: 'Poyo!', art: 'gluttonpoyo', finish: { body: '#f0b0d0', rock: { c: '#fcd818', clear: 0.3 }, eye: '#241c24' } },
    { name: 'Calcifer', finish: { body: { c: ['#f88c24', '#f4641c', '#ec3818'], mix: 'fade', axis: 'z', clear: 0.3 }, rock: { c: '#9498a0', clear: 0.2 }, moss: '#9c6c3c', treat: '#f4a81c', sweet: '#f6f0e4', eye: '#1f1512' } },
    { name: 'Soot sprites', finish: { body: '#1b1a1e', rock: { c: '#a8b4b0', clear: 0.2 }, moss: '#4c7430', treat: '#f0a8c4', sweet: '#f6f4f2', eye: '#17151a' } },
    { name: 'Unalived Calcifer', finish: { body: { c: ['#28a0a8', '#1c74b4', '#1c44a4'], mix: 'fade', axis: 'z', clear: 0.3 }, rock: '#e4b890', moss: '#a4683c', treat: '#f0a020', sweet: '#f4ecd8', eye: '#141c3c' } },
  ],
  // --- Avocaps: Huxley
  kcaf3a61e: [
    { name: 'Ice bear', finish: { body: clear('#f0f2ec', 0.15), eye: '#f4a880', heart: '#e42440' } },
    { name: 'Ms Sunshine', finish: { body: clear('#58ccdc', 0.35), eye: '#1c7c98', heart: clear('#74dce6', 0.3) } },
    { name: 'Rainbow goo (1/1 giveaway)', finish: { body: { c: ['#e03c24', '#e88c1c', '#2c8450', '#1c4c9c', '#1c2c70'], mix: 'fade', axis: 'z', clear: 0.3 }, eye: '#90a8dc', heart: '#a8b4e4' } },
    { name: 'Inkling (1/1 ThicThacThok stream giveaway)', art: 'huxleyink', finish: { body: clear('#b484d8', 0.2), ear: '#d4506c', eye: '#5c2cb0', heart: '#f8b8c4' } },
    { name: 'Tiramisu (GMK Tiramisu collab)', art: 'huxleycup', finish: { body: clear('#e4d0c0', 0.25), ear: '#5c2c1c', eye: '#b87c50' } },
  ],
  // --- Avocaps: Lilith
  k14ab9f4a: [
    { name: 'Midnight elf', finish: { body: { c: '#8c4cc4', clear: 0.2 }, hand: '#a880d8', skull: { c: '#fcf2e4', clear: 0.3 }, eye: '#1c1a24', bow: '#2c2a38' } },
    { name: 'Blossom', finish: { body: clear('#f8b8d0', 0.3), hand: '#fcdce8', skull: { c: '#fcecf4', clear: 0.3 }, eye: '#f49cbc', bow: '#f4588c' } },
    { name: 'Melon float', finish: { body: clear('#1ca45c', 0.35), horn: '#c8d8cc', skull: { c: '#f8f8f4', clear: 0.3 }, eye: '#a4bcb0', bow: '#c41c2c' } },
    { name: 'Petri splash (DSA Petri Keys collab)', art: 'lilithpetri', finish: { body: '#24262e', horn: '#3c84c4', hand: '#2c4c68', skull: { c: '#faf0de', clear: 0.3 }, eye: '#1c1a24', bow: clear('#345c80', 0.3) } },
    { name: 'Blue Mojito', finish: { body: clear('#1cacc8', 0.35), horn: '#f8f8f4', skull: { c: '#fafaf8', clear: 0.3 }, eye: '#8cc8d4', bow: '#f4e04c' } },
  ],
  // --- Blank Beast Caps: Insider
  k47b6d4d: [
    { name: 'Beloved', art: 'insiderhearts', finish: { body: { c: '#fcf4f4', clear: 0.3 }, lid: '#f49cac', strap: '#fcf8f8', wrap: '#f8d4d8', brain: '#fcf4f4', gore: '#d43474', lip: '#f4a8b0', hand: '#f4a0ac', rim: '#f6f0f0' } },
    { name: 'LightBuzz', art: 'insiderbuzz', finish: { body: { c: '#d4f0c4', clear: 0.3 }, lid: '#70bc1c', strap: '#f4f4f0', wrap: '#7c54a0', brain: '#8cd42c', gore: '#3c6c1c', lip: '#dcd4a8', hand: '#f0f0e8', rim: '#7c54a0' } },
    { name: 'Woodi', art: 'insidercow', finish: { body: { c: '#fcc81c', clear: 0.4 }, lid: '#f4f2ec', strap: '#f8cc20', wrap: '#7c5034', brain: '#f0b4a4', gore: '#5c2c20', lip: '#f4f2ec', hand: '#f0e0a4', rim: '#b4281c' } },
    { name: 'GMD', art: 'insiderdrip', finish: { body: { c: '#d84c9c', clear: 0.3 }, lid: '#a09ca0', strap: '#b4b2b6', wrap: '#e0e4e6', brain: '#c0c0c2', gore: '#54484c', lip: '#a4a0a4', hand: '#c4c4c6', rim: '#8c5478' } },
    { name: 'PS1', art: 'insiderstripe', finish: { body: '#38383c', lid: '#9c9a9e', strap: '#d8d8da', wrap: '#f4b41c', brain: '#7ce0cc', gore: '#c42c2c', lip: '#c4c2c6', hand: '#d8d6d7', rim: '#6c6a6e' } },
  ],
  // --- Blank Beast Caps: SnoOper V.2
  k6265381d: [
    { name: 'Parasite', art: 'snoopspot', finish: { body: '#905c8c', lid: { c: ['#80507c', '#8c5c88', '#a888a8', '#c4b0c4'], mix: 'fade', axis: 'z', clear: 0.3 }, lip: '#c4a8c0', hand: '#c8b0c4', eye: '#eef2ee', pupil: '#5c2c5c', tongue: '#e85870' } },
    { name: 'Foundation', art: 'snoopcross', finish: { body: { c: '#dc3c1c', clear: 0.2 }, lid: { c: ['#2c6474', '#2c6c78', '#4c9484', '#80c898'], mix: 'fade', axis: 'z', clear: 0.3 }, lip: '#f47c2c', hand: '#a4a498', eye: '#f8f8f4', pupil: '#24302c', tongue: '#f4c0c0', dark: '#2c5c60' } },
    { name: 'NoFace', art: 'snoopmask', finish: { body: '#2c2a2e', lid: '#2a282c', lip: '#343236', hand: '#56545a', eye: '#4c4a50', pupil: '#4c4a50', tooth: '#5c5a60', tongue: '#5c5a62' } },
    { name: 'RedAlert', art: 'snoopcrown', finish: { body: { c: '#d8d0c0', clear: 0.35 }, lid: clear('#d83428', 0.3), lip: '#dcd4c4', hand: '#dcd4c4', eye: '#f8f4ee', pupil: '#c42c1c', tongue: '#d8241c', dark: '#5c1c18' } },
    { name: 'SynthWave', art: 'snoopsynth', finish: { body: clear('#dcd4f0', 0.55), lid: { c: ['#8c6cd8', '#7ca4e0', '#6cd4dc'], mix: 'fade', axis: 'x' }, lip: clear('#ecd0e8', 0.5), hand: '#f0eef4', eye: '#f6f4f8', pupil: '#5c3c9c', dark: '#a48cd0', tongue: '#ec5ca8' } },
  ],
  // --- Blank Beast Caps: Insider V.2
  kc840c63b: [
    { name: 'Parasite', art: 'splitcross', finish: { body: clear('#b498b4', 0.35), base: '#7c4c78', lip: '#a07ca0', slab: '#c4acbe', wrap: '#e8dce4', tooth: '#d88890', gum: '#a4385c', hand: '#eee6ea', tongue: '#e4486c' } },
    { name: 'Foundation', art: 'splitheart', finish: { body: clear('#f0702c', 0.25), base: '#2c6470', lip: '#94cc94', slab: '#949c94', wrap: '#f4f0e8', tooth: '#f4ccc4', gum: '#a84440', hand: '#f4f2ea', tongue: '#f0b8b0' } },
    { name: 'NoFace', art: 'splitmask', finish: { body: '#343236', base: '#28262a', lip: '#3c2828', slab: '#28262a', wrap: '#6c6a70', tooth: '#ec4c2c', gum: '#481814', hand: '#4c4a50', tongue: '#5c5a60' } },
    { name: 'RedAlert', art: 'splitalert', finish: { body: clear('#d8d2c8', 0.3), base: { c: '#ccc4b6', clear: 0.3 }, slab: '#dc3c34', wrap: '#f4f0ea', tooth: '#dc4830', gum: '#a02c20', hand: '#ece4d8', tongue: '#d0c8bc' } },
    { name: 'SynthWave', art: 'splitbolt', finish: { body: clear('#c0a4e0', 0.4), base: clear('#a088dc', 0.35), slab: '#64c8e4', wrap: '#f0e4f4', tooth: '#fce8f0', gum: '#f03ca4', hand: '#f8f8f8', tongue: '#f8b4d0' } },
  ],
  // --- DELLA KEY: 7. Nexx (Obeedose)
  kf7c44868: [
    { name: '3. Neon', art: 'nexxneon', finish: { body: '#4c3430', rim: '#e8489c', eye: '#c4e068', pupil: '#c4e068', lip: '#5c3c34', tooth: '#f0dcd0', cheek: '#f0e4e0', ear: '#b4e44c', button: '#1cc458', knob: '#f05c94', bow: '#b8dc50', whisker: '#e4588c', mouth: '#34201c' } },
    { name: '4. Retro', finish: { body: { c: '#ecebe6', matte: true }, rim: '#8c8278', ear: '#a49c94', button: '#c8c2ba', knob: '#a09890', bow: '#8c8680', mouth: '#b4aca4' } },
    { name: '5. flim', finish: { body: '#343238', rim: '#c4c2c6', ear: '#c0bec2', button: '#d4d2d6', knob: '#a8a6aa', bow: '#d0ced2', whisker: '#8c8a90', mouth: '#1c1a1e' } },
    { name: '7. Night runner', finish: { body: '#2a2a32', rim: '#2c40a8', lip: '#c8e02c', ear: '#c4e038', button: '#2c40a8', knob: '#d4e43c', bow: '#c0dc3c', whisker: '#2c44b0', mouth: '#1c1a1e' } },
    { name: '8. lego', finish: { body: { c: '#fcb81c', matte: true, clear: 0.2 }, rim: '#1c6cc0', lip: '#1c9444', ear: '#1c6cc0', button: '#8c44a8', knob: '#f8dc2c', bow: '#d42c2c', whisker: '#d03034', mouth: '#dc8c10' } },
  ],

  // --- DELLA KEY: 9. Global warming [END]
  k2a3f79d0: [
    { name: '2. France(O.G)', art: 'drownedparis', finish: { body: '#232842', glass: clear('#dcebf4', 0.8), water: '#16252f' } },
    { name: '3. France(Green)', art: 'drownedparisgreen', finish: { body: '#23283f', glass: clear('#d8ece6', 0.8), water: '#152b24' } },
    { name: '4. France(Red)', art: 'drownedparisred', finish: { body: '#2a2540', glass: clear('#ece6f0', 0.8), water: '#331a20' } },
    { name: '5. France((Blue)', art: 'drownedparisblue', finish: { body: '#20264a', glass: clear('#d6e4f8', 0.8), water: '#172048' } },
    { name: '6. Japan', art: 'drownedkyoto', finish: { body: '#17302c', glass: clear('#bfe9d2', 0.8), water: '#123a28' } },
    { name: '1. New York', art: 'drownedyork', finish: { body: '#17202c', glass: clear('#8cd4e8', 0.8), water: '#10242c', tower: '#9cacb8' } },
  ],
  // --- DELLA KEY: 4. Mooly
  k3f88255c: [
    { name: '1. (new) O.G', finish: { body: '#f6f4f2', face: '#ffeae2', cheek: '#f28a7c', bow: '#dc2530', bell: '#f5bc2c', hand: '#fbd9cc', horn: '#f8cc90', spot: '#38383e' } },
    { name: '3. Grassland', finish: { body: '#f4f3ee', face: '#ffe6dc', cheek: '#f0887c', bow: '#8edc6a', bell: '#eab04c', hand: '#fbdccf', horn: '#f2c48c', spot: '#a2542a', ear: '#4a4a52' } },
    { name: '4. Black cow', finish: { body: '#3c3b40', face: '#fdf1ec', cheek: '#f2a49c', bow: '#2f86d6', bell: '#efbe50', hand: '#f2eeee', horn: '#c6c4d0', spot: '#56545c', ear: '#f2eeee' } },
    { name: '5. Pastel dream', finish: { body: '#d9c4f0', face: '#fdeeee', cheek: '#f6a4ac', bow: '#a6c0f2', bell: '#e6b256', hand: '#f8f0fa', horn: '#a8c4f6', spot: '#b0b8f4', ear: '#f6eefa' } },
    { name: '2. GMK beloved', art: 'moolylove', finish: { body: '#f6f4f8', face: '#fbe6ec', ear: '#f4a4c0', eye: '#e87ca4', nose: '#f49cbc', ring: '#fbdce6', cheek: '#f490b4', bow: '#f07ca8', bell: '#f8b4cc', hand: '#fbe8ee', horn: '#f6b4cc', spot: '#f29cbc' } },
  ],
  // --- Ritual Master: Protoplasmoid v3 (Un-encapsulated)
  k3b6c5737: [
    { name: 'Tarnished', finish: { body: metal('#6a5a8c'), skull: metal('#a88c4c'), eye: '#e8b078', eyeb: '#a8c8b8', socket: '#30264a', tooth: metal('#c0a460'), tongue: metal('#6c5868') } },
    { name: 'Marble Madness', finish: { body: '#d9d3c6', eye: '#e6e2d8', socket: '#aaa294', nose: '#6e685e' } },
    { name: 'Psychomagnotheric Slime', finish: { body: clear('#c06ab0', 0.6), skull: clear('#e0427c', 0.3), eye: '#e85a90', socket: '#b42c60', nose: '#8e2450', tooth: '#ee7aa6' } },
    { name: 'Cu L8r', finish: { body: metal('#8c3c94'), skull: metal('#a8604c'), eye: '#d08a48', eyeb: '#c89c50', socket: '#3a1838', tooth: metal('#c0709c') } },
    { name: 'Shiner', finish: { body: metal('#4c5494'), skull: metal('#98987c'), eye: '#d85a94', eyeb: '#6a9a8c', socket: '#1c4a4c', tooth: metal('#b0b4a0'), tongue: metal('#4a4478') } },
  ],
  // --- Ritual Master: Bird Watcher (Un-encapsulated)
  ke2c1b72c: [
    { name: 'Halloween Strigidae', finish: { body: '#e8551c', bowl: { c: '#4a454c', matte: true }, eye: '#f2562a', fold: { c: ['#38343a', '#e8551c', '#e8551c'], mix: 'marble', scale: 1.6 } } },
    { name: 'The Heron', art: 'heronpaint', finish: { body: '#f1efea', mask: '#ecca3c', bowl: { c: '#e0406e', matte: true }, eye: '#e2c53a' } },
    { name: 'Very Verdigris', finish: { body: metal('#74463c'), mask: metal('#a0644c'), bowl: { c: '#5cc07a', matte: true }, eye: metal('#b87858'), fold: { c: ['#3f9c5c', '#7c5040'], mix: 'marble' } } },
    { name: 'Rust Bucket', finish: { body: metal('#8c8c90'), mask: metal('#b4b2b0'), bowl: { c: ['#8a8480', '#c4522c'], mix: 'marble', scale: 2.4, matte: true }, eye: metal('#7ec0a0') } },
    { name: 'Brass Algae', finish: { body: metal('#2a5f48'), mask: metal('#64854e'), bowl: { c: '#2f9468', matte: true }, eye: metal('#8c4c40'), fold: { c: ['#2f7452', '#8c5a44'], mix: 'marble' } } },
  ],
  // --- Ritual Master: Husk
  kf18421b3: [
    { name: 'Dried Bones (HP)', finish: { body: { c: ['#e6dcc4', '#d8c8a4', '#a87848'], mix: 'marble', scale: 1.4 }, rim: '#f4eee0', socket: '#4a2014', eye: '#c43a34', nose: '#241410', cheek: { c: ['#d8c49c', '#96602c'], mix: 'marble', scale: 2 }, gum: '#5a2414', tooth: '#dcc88c' } },
    { name: 'Swampy (HP)', finish: { body: { c: ['#4c5c3c', '#64744c'], mix: 'marble' }, rim: '#7a8a5c', socket: '#8c2c50', eye: '#c4e04c', nose: '#5c1c38', gum: '#6c2038', tooth: '#e8e0b4' } },
    { name: 'Orphan of Kos (HP)', finish: { body: { c: ['#8c9888', '#a8b09c'], mix: 'marble' }, rim: '#c4c8b0', socket: '#28304c', eye: '#5c80c0', nose: '#1c1c28', gum: '#6c1018', tooth: '#dcd4c0', jaw: { c: ['#7c8c88', '#98a498'], mix: 'marble' } } },
    { name: 'Scarlet Rot', finish: { body: metal('#c05060'), rim: metal('#d8a848'), socket: '#8c2c44', eye: '#e87c84', cheek: metal('#d86074'), nose: '#7c2038', tooth: metal('#d8806c') } },
    { name: 'Black Ice', finish: { body: metal('#4c5870'), rim: metal('#a08c74'), socket: '#26405c', eye: '#58b4e4', cheek: metal('#4a88b8'), nose: '#1c2838', gum: '#24384c', tooth: metal('#78b0d0') } },
  ],
  // --- Suited Up Keycaps: Firefang
  k1e507689: [
    { name: 'Copperscale', finish: { body: '#54303a', dragon: metal('#a8505c'), eye: '#e4e8ec', mouth: '#3a1820' } },
    { name: 'Blue Steel', finish: { body: '#3f6694', dragon: '#4a76a8', eye: '#2f8cf0', nostril: '#22406a', mouth: '#1f3452' } },
    { name: 'Incarnate', finish: { body: '#38222e', dragon: metal('#5c9a50'), eye: '#f0f2f0', mouth: '#1c3020' } },
    { name: 'Neon Sun', finish: { body: '#2a22c8', dragon: '#f0221c', eye: '#f8d01c', nostril: '#8c0c14', mouth: '#7c0a14' } },
    { name: 'Eclipse', finish: { body: '#3c3634', dragon: '#2f55a4', eye: '#dce4ec', nostril: '#1c2c58', mouth: '#182648' } },
  ],
  // --- Suited Up Keycaps: Spartan
  kbafd8483: [
    { name: 'Make Love, Not War Pink', finish: { body: '#f5a0ae', hollow: '#a84c60' } },
    { name: 'Spear-Mint Green', finish: { body: '#8cc4b4', hollow: '#3f7468' } },
    { name: 'Foot Soldier', finish: { body: '#a4622c', crest: '#2a282c', hollow: '#4a2610' } },
    { name: 'Firelight Red', finish: { body: '#dc1c24', hollow: '#680a14' } },
    { name: 'Immortal Navy Swirl (Transparent)', finish: { body: { c: ['#202a68', '#262c4c', '#2a3f9c'], mix: 'marble', clear: 0.4 }, crest: clear('#2a4cb4', 0.5), hollow: '#141a3c' } },
  ],
  // --- Suited Up Keycaps: Agent 88
  kb1d4c9ab: [
    { name: 'Cyber Core', finish: { body: '#3a2a7c', hair: { c: ['#3a2a7c', '#f83a6c', '#f83a6c'], mix: 'marble', scale: 1.6 }, visor: '#ff4a74', face: '#f83a68', collar: { c: ['#3a2a7c', '#f83a6c'], mix: 'marble', scale: 1.6 } } },
    { name: 'Active Camo', finish: { body: clear('#d82a6c', 0.5), hair: clear('#e0324c', 0.4), visor: '#f84060', face: clear('#dc2c58', 0.4) } },
    { name: 'Synthwave', finish: { body: '#2f2c4c', hair: { c: ['#2f2c4c', '#d03048', '#52a49c'], mix: 'marble', scale: 1.3 }, visor: '#d8344c', face: '#58ac9e', lip: '#c82c44', collar: { c: ['#d03048', '#2f2c4c', '#58ac9e'], mix: 'marble', scale: 1.3 } } },
    { name: 'Android Prime', finish: { body: '#2c2a58', hair: '#dc2230', visor: metal('#b4b8bc'), face: '#e4262e', lamp: { c: '#d8f23c', glow: '#d8f23c' }, tab: '#d8cc2c', collar: { c: ['#2c2a58', '#dc2230', '#dc2230'], mix: 'marble', scale: 1.6 } } },
    { name: 'Wizardstone', finish: { body: { c: ['#4c5258', '#6c727a'], mix: 'marble' }, hair: { c: ['#4c5258', '#747a82'], mix: 'marble' }, visor: '#dfe4d2', face: '#6c747c' } },
  ],
  // --- Doohickeys: Kamenzu
  k4ebdc63d: [
    { name: 'Shy Guy', art: 'kamenzushy', finish: { body: { c: '#ea3a30', matte: true }, vein: '#8c1218', mask: '#eceae8', leafb: { c: '#3a60bc', matte: true } } },
    { name: 'Witch Girl', finish: { body: { c: '#94aea6', matte: true }, vein: '#4c6460', mask: '#6f8886', eye: '#e6ece6' } },
    { name: 'Osterman', art: 'kamenzuatom', finish: { body: { c: '#6fa0c8', clear: 0.4, flake: '#dcecf8', density: 0.04, matte: true }, vein: '#3f6c98', mask: '#2f9cd8', eye: '#f2f2f2' } },
    { name: 'Grape Diesel', art: 'kamenzuhaze', finish: { body: { c: '#6440b8', flake: '#a08cf0', density: 0.05, matte: true }, vein: '#2c165c', mask: '#7c48c8', leafb: { c: '#4cc850', matte: true }, eye: '#5cb488' } },
    { name: 'Jason', art: 'kamenzugoalie', finish: { body: { c: '#2f8a5e', matte: true }, vein: '#103c28', mask: '#ece0b4', leafb: { c: '#3a548c', matte: true } } },
  ],
  // --- Doohickeys: Piyo
  k7f58d58a: [
    { name: 'Rubber Ducky', art: 'piyodot', finish: { body: '#fbd010', beak: '#f2782c' } },
    { name: 'Rubber Ducky (Inverted)', art: 'piyodrop', finish: { body: '#fbc80c', eye: '#241a1c', beak: '#f07c24' } },
    { name: 'Hooded Starling', art: 'piyostar', finish: { body: { c: ['#2f5a80', '#d0ac3c', '#e0c050', '#d0ac3c', '#3a5a6c'], mix: 'marble', scale: 1.3 }, head: { c: '#202228', flake: '#c8d0dc', density: 0.1 }, eye: '#16161a', beak: '#34383e' } },
    { name: 'Lovebirds', finish: { body: { c: ['#2f1c28', '#e0788c', '#f0a0ac', '#e88898', '#4a2838'], mix: 'marble', scale: 1.4 }, head: { c: '#2c1c34', flake: '#a45cc0', density: 0.08 }, eye: '#f2b4b0', beak: '#f8b4b4' } },
    { name: 'Bob-omb', finish: { body: flaked('#1c3060', '#8ca4d4', 0.05), eye: '#f6f4f2', beak: '#ec9c34', charm: metal('#b87c28'), cap: '#5c94c8', fuse: { c: ['#f0ece8', '#2a262c'], mix: 'spots', scale: 3 }, spark: '#2a262c', hole: '#1c2440' } },
    { name: 'Bob-omb Proto', finish: { body: flaked('#3c4454', '#a4b0c4', 0.1), eye: '#f6f4f2', beak: '#f09c2c', charm: metal('#a86828'), cap: '#5c9cc8', fuse: '#f0ece8', spark: '#2a262c', hole: '#2a3040' } },
    { name: 'Ignition', art: 'piyodot', finish: { body: flaked('#1a1a1d', '#c8c8cc', 0.05), eye: '#f6f4f2', beak: '#ec7430', charm: '#f4f2ee', cap: '#26262a', fuse: '#f2ede4', spark: '#f0983c', hole: '#1a1a1d' } },
  ],
  // --- Doohickeys: MX Blanks
  k2d753e17: [
    { name: 'Paleozoic Purp', finish: { body: '#5a3cd0' } },
    { name: 'Wine Stain Prophecy', art: 'mxwine', finish: { body: '#ded8cc' } },
    { name: 'Frostbitten Fossil', finish: { body: '#2c2626', skirt: clear('#1f7ca8', 0.4) } },
    { name: 'Basement Slumber Party', art: 'mxsprinkles', finish: { body: { c: '#22222a', flake: '#6c7088', density: 0.08 }, top: '#22242c' } },
    { name: 'Glep', art: 'mxglep', finish: { body: { c: ['#2f8cb0', '#3f86b4', '#8a64b4'], mix: 'marble' } } },
  ],

  // --- Rath: Lil Sap
  k521cf503: [
    { name: 'OG', finish: { body: '#e6e2da' } },
    { name: 'Lil Bean', art: 'lilsapbean', finish: { body: '#e08cbe', mouth: '#f4d8e0', glint: '#5a5c66' } },
    { name: 'Franky', art: 'lilsapfranky', finish: { body: '#a3b81c', hair: '#3a2023', glint: '#fbe4ea' } },
    { name: 'Pumpkin', art: 'lilsapcheeks', finish: { body: '#ee5a1e', mouth: '#f08a6c', glint: '#fbeecb' } },
  ],
  // --- Rath: Keesacap
  k84fa9314: [
    { name: 'Karin DBZ', art: 'keesakarin', finish: { body: '#dedcd6', nose: '#d9688c' } },
    { name: 'OG', art: 'keesatabby', finish: { body: marble('#6e4a40', '#84594c', '#5a3a34'), ear: '#a06c58', eye: '#141216', nose: '#7c5048', muzzle: '#a88a80' } },
    { name: 'Garfield (1/1)', art: 'keesaspots', finish: { body: '#ec7a20', ear: '#241d1e', eye: '#f1efe9', pupil: '#2b3a78', nose: '#d8643c', muzzle: '#e07030' } },
    { name: 'GMK Copper', finish: { body: { c: ['#a85a44', '#94503e', '#5f8d92'], mix: 'marble', metal: true }, ear: metal('#6ea0a8'), eye: metal('#5e8f98'), nose: metal('#6ea0a8'), muzzle: metal('#6a98a0') } },
    { name: 'Sylvester', art: 'keesasilver', finish: { body: '#33343c', ear: '#a0a3ac', eye: '#101014', nose: '#d48ab4', muzzle: '#c2c4ca' } },
    { name: 'BB Yoda/Keesa', finish: { body: '#c2c898', ear: '#b6bc8a', eye: '#141216', nose: '#aab07e', muzzle: '#cad0a4' } },
  ],
  // --- Rath: Logo
  k6c5a5f0: [
    { name: 'GMK Pink on Navy', finish: { body: flaked('#205ab4', '#5b9be8', 0.07), mark: '#dc6fd0' } },
    { name: 'GMK Deku', finish: { body: '#5cb898', mark: '#c01c30' } },
    { name: 'DBZ', finish: { body: '#1f2c78', mark: '#ef7a1c' } },
    { name: 'GMK Copper', finish: { body: { c: ['#b0644c', '#b0644c', '#9c5a48', '#7c8c84'], mix: 'marble', metal: true }, mark: flaked('#7db4bc', '#cfe8ea', 0.1) } },
    { name: 'GMK Pharaoh', finish: { body: { c: ['#241f14', '#5a4c22', '#b89c48'], mix: 'fade', axis: 'z', metal: true }, base: { c: ['#17150f', '#3a3118'], mix: 'fade', axis: 'z' }, mark: metal('#b89c48') } },
  ],
  // --- DustyCaps: Brain
  k1cd73c74: [
    { name: 'OG', art: 'brainsore', finish: { body: '#e9ebe0', eye: '#ee7f8c', nose: '#a81424' } },
    { name: 'Aesthetic Isolation', finish: { body: '#c6add0', eye: '#58c8ea', pupil: '#5a3ac8', nose: '#fb3f94' } },
    { name: 'Cotton Candy Pink', finish: { body: { c: '#e2708f', clear: 0.2 }, eye: '#f2e3dc', pupil: '#f0d3d0' } },
    { name: 'Cotton Candy Blue', finish: { body: { c: '#1f8fc0', clear: 0.2 }, eye: '#e8edf0', pupil: '#6cb8dc' } },
    { name: 'WoB', finish: { body: '#474f54', eye: '#f1f1ec', pupil: '#3a3d42', nose: '#f1f1ec' } },
  ],
  // --- DustyCaps: Rocco
  k502828c6: [
    { name: 'OG', finish: { body: '#cdb488', nose: '#1d191a', shirt: '#80d0da', patch: '#a45aa8' } },
    { name: 'Aesthetic Isolation', finish: { body: '#bfa9cc', eye: '#5ac8ea', pupil: '#5a3ac8', nose: '#fb3f94', shirt: '#4cc0dc', patch: '#fb3f94' } },
    { name: 'Cotton Candy Pink', finish: { body: { c: '#e2a3b0', clear: 0.25 }, eye: '#ece4e0', pupil: '#dfb0b8' } },
    { name: 'Cotton Candy Blue', finish: { body: { c: '#4fa8cc', clear: 0.25 }, eye: '#e8edf0', pupil: '#7cbcd8' } },
    { name: 'WoB', finish: { body: '#474c50', nose: '#f1f1ec', shirt: '#3e4447', patch: '#f1f1ec' } },
  ],
  // --- DustyCaps: Raptor
  kfaab43d5: [
    { name: 'OG', finish: { body: '#7ad02a', crest: '#3cc4cc', eye: '#b01c34', mouth: '#4f9c18', tooth: '#9fe04c' } },
    { name: 'Aesthetic Isolation', finish: { body: '#c4a8cc', crest: '#fb2f80', eye: '#38a8e0', pupil: '#5a3ac8', mouth: '#a07ca8', tooth: '#dcc8e0' } },
    { name: 'Cotton Candy Pink', finish: { body: { c: '#e8a0b0', clear: 0.25 }, crest: { c: '#ecc4c8', clear: 0.4 }, eye: '#f4eee6', pupil: '#ecd0cc', mouth: '#d4809a', tooth: '#f2c0cc' } },
    { name: 'Cotton Candy Blue', finish: { body: { c: '#1f9cc8', clear: 0.25 }, crest: { c: '#8cc8dc', clear: 0.4 }, eye: '#eef2f2', pupil: '#58b0dc', mouth: '#1478a4', tooth: '#58c0e0' } },
    { name: 'WoB', finish: { body: '#404547', crest: '#f1f1ec', eye: '#f1f1ec', pupil: '#17181a', mouth: '#141517', tooth: '#4c5254' } },
  ],
  // --- KeyForge: Osiris
  k3a7aa090: [
    { name: 'Pyyhric Order', finish: { body: '#1d6a4c', cloth: metal('#a08654'), crown: metal('#c09a5c'), mask: '#5c6478', eye: '#8cd87c' } },
    { name: 'Nightshade', finish: { body: '#c4cef0', cloth: '#d4dcf4', mask: '#e6eafa', groove: '#241a4a' } },
    { name: 'Hemocult', finish: { body: '#8a2446', cloth: '#9c3454', mask: '#b04c64', groove: '#240a18' } },
    { name: 'Chlorium', finish: { body: { c: '#6cd43c', clear: 0.2 }, cloth: '#84e05c', mask: '#a4ec84', groove: '#3c9c24' } },
    { name: 'Sour Diesel', finish: { body: '#2c8448', cloth: '#5cb46c', mask: '#9cdc90', eye: '#8c2c34', groove: '#14502c' } },
  ],
  // --- KeyForge: Blanks
  k86eaa364: [
    { name: 'Seattle Sickness', finish: { body: '#ece9d6', side: '#17251d', rim: '#9fd21c' } },
    { name: 'Sand Spectre', art: 'keyforgesand', finish: { body: '#4c2488' } },
    { name: 'Regolith', art: 'keyforgeregolith', finish: { body: { c: '#ecdcd8', flake: '#ffffff', density: 0.1 }, side: { c: ['#b88a78', '#e0c8c0'], mix: 'fade', axis: 'z', flake: '#ffffff', density: 0.12 } } },
    { name: 'Stilton Blue', art: 'keyforgestilton', finish: { body: { c: ['#ecebe6', '#dcdcda'], mix: 'marble', clear: 0.3 } } },
    { name: 'Poisondart', art: 'keyforgepoison', finish: { body: flaked('#5a2a86', '#9a6cd0', 0.06) } },
  ],
  // --- Lo-Ki Caps: Topeng
  kd16831c7: [
    { name: 'OG', finish: { body: '#454850', bead: '#b89450', eye: '#f4f0ea', pupil: '#141216', nose: '#b41c24', fang: '#f6f3ee', mouth: '#a01c20' } },
    { name: 'Oni', finish: { body: '#d8141c', bead: '#1c1618', eye: '#c4141a', pupil: '#1c1618', nose: '#d8141c', fang: '#f6f1ee' } },
    { name: 'Sweet Dreams', finish: { body: flaked('#8c84cc', '#d8ccf4', 0.05), bead: '#54a8e0', eye: '#3c54c8', nose: '#d05cb8', fang: '#74cce0', mouth: '#c04ca4', ear: '#cc4cb0' } },
    { name: 'Cobalt', finish: { body: '#2c2d34', bead: '#3a3c46', eye: '#3ca8d4', nose: '#3ca8d4', fang: { c: '#3cb0dc', flake: '#bce8f8', density: 0.15 }, mouth: '#24252b' } },
    { name: 'Frost Zombie', finish: { body: '#8e9648', bead: '#3c84e0', eye: '#2c60d8', nose: '#3c80e4', fang: '#2c2040', mouth: '#2c70d0', ear: '#3c80e4' } },
  ],
  // --- Lo-Ki Caps: SMOrca
  k9a80fb61: [
    { name: 'OG Test', finish: { body: '#3c3c40', scar: '#e8e8ea', eye: '#b8402c', ring: metal('#c0a040'), tooth: '#d4d6da' } },
    { name: 'Miami', finish: { body: flaked('#3c9ce4', '#a8dcfc', 0.05), scar: '#c42ca8', ring: '#e03cb8', mouth: '#2464a4' } },
    { name: 'Terminal', finish: { body: '#2c2e38', scar: '#6cd82c' } },
    { name: 'Monochrome', finish: { body: '#eceef4', scar: '#24262c', ring: '#4c505c', mouth: '#c8ccd6' } },
    { name: 'Jebroni', art: 'smorcahair', finish: { body: '#5c34b4', scar: metal('#d0a848') } },
  ],
  // --- Nubbinator: Jonah
  k357d8a64: [
    { name: 'Gothic', finish: { body: '#4c5450', face: '#ddd6a8', mouth: '#2c2c28' } },
    { name: 'Easter', finish: { body: '#5cb898', face: '#e4dcac', mouth: '#4ca488' } },
    { name: 'Jonah and the Jellyfish', finish: { body: '#24282a', face: '#8c8e8a', mouth: '#1c1c1e' } },
    { name: 'Louie Bloo', finish: { body: '#1cacbc', mouth: '#0c6c7c' } },
    { name: 'Pink Panther', finish: { body: '#ec6ca8', mouth: '#a83c70' } },
  ],

  // --- Nubbinator: Textured FN
  kc8586b0f: [
    { name: 'Color U', art: 'fncoloru', finish: { body: clear('#e05c5c', 0.4) } },
    { name: 'Suicide Slushy', art: 'fnslushy', finish: { body: '#e2407a' } },
    { name: 'Champagne', finish: { body: clear('#f48c68', 0.35), dot: '#f6a084' } },
    { name: 'Razz', finish: { body: '#ee7cb2' } },
    { name: 'Squinch', art: 'fnsquinch', finish: { body: clear('#e07a50', 0.25) } },
  ],

  // --- Q Qaps: Quty
  kff0cb62f: [
    { name: 'Devil', finish: { body: flaked('#e4283a', '#f8a4a4', 0.2), eye: '#1d1a1e', mouth: '#54101a', flap: flaked('#ec4450', '#fcc4c4', 0.35) } },
    { name: 'Angel', finish: { body: flaked('#94b4c0', '#e8f4f8', 0.2), eye: '#f4d8c8', mouth: '#c8bcb8', flap: flaked('#b4ccd6', '#ffffff', 0.45) } },
    { name: 'Dirty Money', finish: { body: flaked('#64901f', '#d8ec54', 0.5), eye: metal('#b8a81c'), mouth: '#222c14' } },
    { name: 'Fuchsia', finish: { body: { c: ['#2a1c30', '#cc34c4', '#3a2040', '#e03c44', '#2a1c30'], scale: 2.2, flake: '#f8b0f0', density: 0.2 }, eye: '#a8a0e0', brow: '#9890d4', nose: '#4c2c54', mouth: '#1f1826', flap: '#2c2034' } },
    { name: 'Mystic Water', art: 'qutyswirl', finish: { body: flaked('#f080a4', '#ffe0e8', 0.2), eye: '#74648c', brow: '#7c5c84', nose: '#e4608c', mouth: '#ec7ca0' } },
  ],

  // --- Q Qaps: Morning Star
  kb33307cb: [
    { name: 'REm1xed', art: 'starremix', finish: { body: { c: ['#58ccd0', '#4cc0c4', '#58ccd0', '#222a2e'], mix: 'spots' }, mask: '#ece8ee', hair: '#23262b', horn: '#a858bc', ear: '#58ccd0', eye: '#58c0cc', nose: '#e4dfe6', fang: '#44bcc4', paw: '#58c8cc', fork: '#a858bc' } },
    { name: 'Purson', finish: { body: '#252b44', horn: '#30acf4', eye: '#48b8f8', nose: '#39415c', fang: '#3cb0f4', paw: '#2ca4f0' } },
    { name: 'Strangelove', art: 'starlove', finish: { body: '#ea888c', mask: '#e2ecec', horn: '#98202e', ear: '#a42834', eye: '#24b874', nose: '#b42434', fang: '#e8ecec', fork: '#981c2c' } },
    { name: 'No Face', art: 'starnoface', finish: { body: '#2e2d32', mask: '#f0eeee', horn: '#62656e', ear: '#4a4c54', eye: '#1c1b20', nose: '#1c1b20', fang: '#f0eeee', paw: '#5e616a', fork: '#9050bc' } },
    { name: 'Totoro', art: 'startotoro', finish: { body: '#749cc0', horn: '#50749c', ear: '#6890b4', eye: '#f4f4f2', nose: '#1f1e23', fang: '#f4f2ea', paw: '#80a8cc', belly: { c: ['#dcc050', '#80708c', '#e4cc68', '#6c6078'], mix: 'spots', scale: 2.6 } } },
  ],

  // --- Rubrehose: Awooga
  k1bf658c5: [
    { name: 'OG', finish: { body: '#8c8278' } },
    { name: 'Devil’s Harvest', art: 'awoogaharvest', finish: { body: '#302f34', fur: '#16906e', lip: '#efeeec', ear: '#2c2b30', inner: '#2c7440', stalk: '#6c1a1e', eye: '#e42c30' } },
    { name: 'Zoot Suit Riot', finish: { body: '#6a9068', fur: '#9cc48c', inner: '#547c50', socket: '#7464a0', stalk: '#c098b0', eye: '#f4b0a8', pupil: '#5a4c84', nose: '#262840' } },
    { name: 'Awesome Possum', finish: { body: '#93a3b4', fur: '#444c58', jaw: '#bac6d2', ear: '#2c2c33', socket: '#9caebf', stalk: '#2c2c33', eye: '#24242a', pupil: '#f2f2f2', nose: '#f0849c' } },
    { name: 'Stitch', finish: { body: '#4a60c4', fur: '#40c0dc', jaw: '#3cbce0', ear: '#4254b4', inner: '#2e3c90', socket: '#40b8e0', eye: '#222228', pupil: '#e2e8f0', nose: '#242633' } },
  ],

  // --- Rubrehose: Bad Trip: Collab with Bogan Caps
  k8f6365: [
    { name: 'Prototype', finish: { body: '#cfc2a0', socket: '#c0b28c', zig: '#d8ccac', tooth: '#d6c89c', maw: '#a89a74' } },
    { name: 'Beat Dead', finish: { body: '#868a78', rim: '#c0bda8', socket: '#dcdce0', zig: '#1c1b1f', tooth: '#dedee0', maw: '#4c4c4c' } },
    { name: 'Jason Decreulo', art: 'badtripjason', finish: { body: '#2b292b', rim: '#bc9c80', zig: '#c8b8a0', tooth: '#eadbc0', maw: '#4c1c18', tongue: '#7c2820' } },
    { name: 'Toddler Glover/ Childish Halloweeno (Cast by Bogan)', art: 'badtripstripes', finish: { body: '#626a6e', rim: '#e87470', socket: '#4c8428', zig: '#17171b', tooth: '#dcdcc4', maw: '#42383e', tongue: '#8c1c2c' } },
    { name: 'Necropolis', finish: { body: '#54407c', socket: '#1c1a22', zig: '#84e03c', tooth: '#f4f2ea', maw: '#30264c', tongue: '#48386c' } },
  ],

  // --- TripleNight.Kaps: YAMA
  kec5c16e2: [
    { name: 'OG(Normal)', art: 'yamatips', finish: { body: '#2b2a2f', eye: '#e02c20', horn: '#efebe4', tongue: '#e4301e' } },
    { name: 'Lilith‘s Blood', art: 'yamalilith', finish: { body: '#5444a4', eye: '#5c1c22', squint: '#33222a', horn: '#4cb834', tusk: '#efe9e4', tooth: '#efe9e4', tongue: '#40c434', drop: '#d8842c' } },
    { name: 'Night King', finish: { body: clear('#5490b8', 0.35), eye: '#2050e8', horn: clear('#306490', 0.3), bump: '#5490b8', tusk: clear('#b4c6d0', 0.35), tooth: '#a8c0d0', tongue: '#2444c8', ear: clear('#b8ccd8', 0.4), drop: '#2c80d8' } },
    { name: 'Nightingale', art: 'yamacross', finish: { body: '#dcefe2', eye: '#f2a8a8', horn: '#f2aca8', tooth: '#e6efe2', tongue: '#ec9494', drop: '#eedcd8', bump: '#eccfc8' } },
    { name: 'ALPHA', art: 'yamapatina', finish: { body: { c: ['#a8705c', '#8c5848', '#b47c68'], mix: 'marble', metal: true }, eye: '#3c8ce8', horn: metal('#bc8470'), tongue: metal('#b47c68'), maw: '#287480' } },
  ],

  // --- TripleNight.Kaps: CrasCras
  k4e6ab86c: [
    { name: 'Pandora', finish: { body: '#30295c', collar: '#54408c', bib: '#4c9494', head: '#28343f', wing: '#6484b0', tip: '#5cae80', beak: '#25252a', eye: '#e02820', cap: '#333a3d' } },
    { name: '羽(Feather)', art: 'ravenfeather', finish: { body: '#dad8d2', collar: '#242428', head: '#34363c', wing: '#7c838d', tip: '#c4c8cc', beak: '#f0eeea', eye: '#f4f2ee', cap: '#2b2a2f' } },
    { name: 'Huginn', art: 'ravenhuginn', finish: { body: '#ece9e4', eye: '#2c2b30', cap: '#2b2a2f' } },
    { name: 'OCCULT', art: 'ravenpatina', finish: { body: { c: ['#b07c6c', '#8c5c50', '#bc8c7c'], mix: 'marble', metal: true }, beak: metal('#bc8474'), eye: '#3ca0e0', cap: metal('#c09488') } },
    { name: 'Satan', art: 'ravensatan', finish: { body: '#d03848', collar: '#2a272c', head: '#efe4e2', bib: '#efe4e2', wing: '#2a272c', beak: '#64141c', eye: '#e0241c', cap: '#98181f' } },
  ],

  // --- Varsity Keys: Iki Ryō
  k8666d996: [
    { name: 'Bofw', art: 'ikibones', finish: { body: '#eee8dc', mask: '#29282d', cord: '#29282d', eye: '#1f1e22' } },
    { name: 'IMKG', art: 'ikibuttons', finish: { body: '#2c2b30', face: '#f2eade', ear: '#7450b4', horn: '#f6cc20', cord: '#dc382e', tusk: '#6cd434', eye: '#1f1e22', mouth: '#e03030', bean: '#f6cc20' } },
    { name: 'Zoombie', art: 'ikizoombie', finish: { body: '#aaa2d2', face: '#c0dc64', ear: '#c8e078', tooth: '#d8e48c', eye: '#e8e2f2', glint: '#b0a8d8', nose: '#aaa2d2', bean: '#c4de70', cord: '#c8e078' } },
    { name: 'Darling', art: 'ikihearts', finish: { body: '#f6bcc0', face: '#f6f1ee', ear: '#a8202a', sign: '#b82834', cord: '#b02430', tusk: '#a8202a', eye: '#b42834', glint: '#f8dcdc', mouth: '#d86870', bean: '#a42028' } },
    { name: 'Eva 01', art: 'ikieva', finish: { body: '#7448bc', face: '#8c70d4', ear: '#f6961e', horn: '#312c3a', sign: '#50d878', cord: '#f6961e', tusk: '#f8a428', eye: '#1f1e22', mouth: '#f0962c', bean: '#9c80dc' } },
  ],

  // --- Varsity Keys: Gracia
  k7122f68c: [
    { name: 'WofB', finish: { body: '#28272c', hair: '#54545b', face: '#eeeae4', mask: '#222126', star: '#efece6', neck: '#28272c' } },
    { name: 'IMKG', art: 'graciaimkg', finish: { body: '#28272c', hair: '#505056', face: '#f0c698', mask: '#222126', star: '#f8d01c', horn: '#7450a8', neck: '#c0282c', lip: '#dca47c' } },
    { name: 'Zoombie', art: 'graciazoombie', finish: { body: '#a09cd0', hair: '#c4dc88', face: '#bce068', mask: '#aca8d8', star: '#c4dc78', neck: '#90b444' } },
    { name: 'Darling', finish: { body: '#f2b8bc', hair: '#ac242e', face: '#f6f2f0', mask: '#f2bcc4', star: '#f8ecec', lace: '#f8d4da', flower: '#a4202a' } },
    { name: 'Eva 01', finish: { body: '#7044b8', hair: '#34323a', face: '#8c70d8', mask: '#7048bc', star: '#f8a020', flower: '#50e068' } },
  ],

  // --- Win Keys: Hambone
  k19f083a3: [
    { name: '1930', finish: { body: '#8e9096', tooth: '#efedec' } },
    { name: 'Bloodhound', finish: { body: '#37373d', eye: '#dc2430', pupil: '#1c1a20', tooth: '#b42040', tuft: '#48484f' } },
    { name: 'Gateway', finish: { body: '#f67630', eye: '#f2efec', pupil: '#f6882c', tooth: '#2860cc', tuft: '#6490d8', brow: '#7098dc' } },
    { name: 'Toxic', finish: { body: '#40d420', eye: '#20243a', pupil: '#ece9e4', tooth: '#d6cec8', brow: '#1e2836' } },
    { name: 'Krash', finish: { body: '#6456c0', eye: '#ecc44c', pupil: '#17161a', tooth: '#92929a', tuft: '#e0c450' } },
  ],

  // --- Win Keys: Goon
  k87757a55: [
    { name: 'OG', finish: { body: '#c8542e', slime: '#5cd83e', muzzle: '#eee8dc', track: '#52302b', cheek: '#ebe4d8', tongue: '#ec4cac' } },
    { name: 'Caniac', art: 'goonspecks', finish: { body: '#b8844e', slime: '#f4ac7c', muzzle: '#eee6d6', track: '#4e2c26', cheek: '#e8dece', nose: '#84422c', tongue: '#e840a4' } },
    { name: 'BRed', art: 'goonspecks', finish: { body: '#747688', rim: '#aeb0be', inner: '#50505e', slime: '#e41818', muzzle: '#aaacc4', track: '#484856', cheek: '#7e8096' } },
    { name: 'Doh!nut', art: 'goonsprinkles', finish: { body: '#f4c024', rim: '#f4c024', inner: '#d4a01c', spot: '#ccb48c', eye: '#f2eee6', slime: '#d844bc', muzzle: '#d2ba98', nose: '#f8c828', tongue: '#dc3cb4' } },
    { name: 'Gummies', finish: { body: '#c08a56', slime: { c: '#dc54dc', flake: '#f8c8f8', density: 0.4 }, muzzle: '#eee6d8', track: '#4e2e28', cheek: '#c08a56', eye: '#d86080', nose: '#b47c34', tongue: '#e84cb0' } },
  ],
};
