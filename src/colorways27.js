// Colorways matched by eye to archive photos, for the sculpts in models52.js and
// models53.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED27 = {
  // --- Lo-Ki Caps: Grim Hipster
  k72084773: [
    { name: 'Proto', finish: { body: flaked('#5c6468', '#c4ccd0', 0.08), hole: '#24282c' } },
    { name: 'Meetup', finish: { body: '#3c9cc4', face: '#f0f0f4', band: '#8c8898', glasses: '#8cc4e0', eye: '#f4f4f6', beard: '#84809c', tooth: '#d8d4e0', hole: '#8c8ca4' } },
    { name: 'Miami', finish: { body: flaked('#5cb8ec', '#b4e4fc', 0.1), band: '#f0309c', beard: '#ec349c', hole: '#1c6cac' } },
    { name: 'Terminal', finish: { body: { c: '#38343c', flake: '#8c8494', density: 0.08 }, band: '#74d42c', beard: '#7cd83c', hole: '#141216' } },
    { name: 'Monochrome', finish: { body: '#f4f1f0', band: '#201e22', beard: '#4c4a54', hole: '#8c8a94' } },
  ],
  // --- Lo-Ki Caps: Pixie Blank
  k7145f414: [
    { name: 'Navi', art: 'pixienavi', finish: { body: clear('#8c949c', 0.35), wing: '#c4dcf0', core: '#5cb0d8' } },
    { name: 'Tatl', art: 'pixietatl', finish: { body: clear('#c4c8c0', 0.4), wing: { c: '#c4c8c0', clear: 0.4 }, core: '#b4d438' } },
    { name: 'Tael', art: 'pixietael', finish: { body: clear('#ccd0d0', 0.4), wing: { c: '#ccd0d0', clear: 0.4 }, core: flaked('#5c2c9c', '#a87ce0', 0.2) } },
    { name: 'Valentine’s', art: 'pixieheart', finish: { body: clear('#8480b0', 0.35), wing: '#f45094', core: flaked('#dc2c7c', '#f49cc8', 0.15) } },
  ],
  // --- Lo-Ki Caps: Pixie Potion
  k6df99f37: [
    { name: 'Hey! Listen!', art: 'pixielisten', finish: { body: clear('#f03c5c', 0.35), wing: clear('#3428b4', 0.2), core: '#241c98', lip: clear('#7c58d0', 0.35) } },
    { name: 'Glacial Whisp', art: 'pixieglacial', finish: { body: { c: '#c4c0bc', clear: 0.4, flake: '#2c2c30', density: 0.03 }, wing: flaked('#58b49c', '#8cf4b0', 0.35), core: flaked('#48a894', '#8cf4b0', 0.4), lip: { c: '#ccc8c4', clear: 0.4, flake: '#2c2c30', density: 0.03 } } },
    { name: 'Bubblegum Sprite', art: 'pixiebubble', finish: { body: { c: '#c0c4b8', clear: 0.4, flake: '#f8f0a0', density: 0.02 }, wing: flaked('#f03ca0', '#fca4d4', 0.15), core: flaked('#ec3498', '#fcb4dc', 0.2), lip: clear('#ccd0c8', 0.4) } },
    { name: 'Firefly', art: 'pixiefirefly', finish: { body: clear('#b4bcc0', 0.4), wing: flaked('#dceef0', '#ffffff', 0.25), core: flaked('#d8ecdc', '#ffffff', 0.25), lip: clear('#c8ced2', 0.4) } },
  ],
  // --- Lo-Ki Caps: Pixie Potion V2
  kf0a61bb5: [
    { name: 'Navi', art: 'pixienavijar', finish: { body: clear('#a4acb0', 0.4), wing: '#d0e4f4', core: '#5cb0d8', lid: clear('#c0c8cc', 0.4) } },
    { name: 'Tatl', art: 'pixietatljar', finish: { body: clear('#c0c4b8', 0.4), wing: clear('#c0c4b8', 0.4), core: flaked('#9cc044', '#ecf49c', 0.25), lid: clear('#ccd0cc', 0.4) } },
    { name: 'Tael', art: 'pixietaeljar', finish: { body: clear('#c4c4c4', 0.4), wing: clear('#c4c4c4', 0.4), core: flaked('#2c2c7c', '#6c84dc', 0.25), lid: clear('#d4d4d8', 0.4) } },
    { name: 'Valentine’s', art: 'pixieheartjar', finish: { body: clear('#a8a0b0', 0.35), wing: '#f45094', core: flaked('#dc2c7c', '#f49cc8', 0.15), lid: clear('#ccbcc8', 0.4) } },
  ],
  // --- Lo-Ki Caps: SA Blanks
  kd930e36: [
    { name: 'Barnacle', art: 'sabarnacle', finish: { body: clear('#a4bcbc', 0.4), base: flaked('#3ca4a8', '#a4e4dc', 0.1) } },
    { name: 'Clover', art: 'saclover', finish: { body: { c: '#4cc83c', clear: 0.3, flake: '#e4f06c', density: 0.1 }, base: { c: '#44b030', clear: 0.3, flake: '#e4d04c', density: 0.2 } } },
    { name: 'Bismuth', art: 'sabismuth', finish: { body: { c: '#6868b0', clear: 0.25, flake: '#8ce4f0', density: 0.35 }, base: { c: '#584c84', clear: 0.3, flake: '#84a8e8', density: 0.15 } } },
  ],
  // --- Lo-Ki Caps: Cherry Blanks
  kb7998d7b: [
    { name: 'Clover', art: 'cherryclover', finish: { body: { c: '#8ccc2c', clear: 0.3, flake: '#f8f478', density: 0.4 }, base: { c: '#c8a420', clear: 0.25, flake: '#f8e468', density: 0.35 } } },
    { name: 'Hyperfuse', art: 'cherryhyper', finish: { body: '#f0ecf6' } },
    { name: 'Ghost in the Tube', art: 'cherryghost', finish: { body: flaked('#201e22', '#c8b48c', 0.08) } },
  ],
  // --- MelonKeys: Sumo
  k9a79b167: [
    { name: 'First Meet', finish: { body: '#34323c', face: '#d8c8b0', visor: '#34343c', frame: '#ecb42c', lens: '#c4f4e4', button: '#dcd8c8', nose: '#4c2830', tusk: '#eca428', bone: '#4c80ac', paw: '#dccdb4', claw: '#2c2a30', gum: '#2c1c18' } },
    { name: 'Metropolis', finish: { body: '#2c3038', face: '#3c6890', visor: '#30343c', lens: '#c4f4e4', button: '#f0cc2c', nose: '#fc5c30', tusk: '#f4d030', bone: '#f8542c', ear: '#fc6c2c', claw: '#8ccca8' } },
    { name: 'Carbon', finish: { body: '#3c3e40', face: '#585a5c', visor: '#3a3c3e', lens: '#ff7c3c', nose: '#e8e4bc', tusk: '#ece8c0', bone: '#343436' } },
    { name: 'Invaders (Laser)', finish: { body: '#2c2464', face: '#3c3cc4', visor: '#30285c', lens: '#ff4c6c', button: '#8cdce4', nose: '#7cd4e4', tusk: '#f43454', fang: '#8cdce4', tooth: '#ec2c50', bone: '#84d4d8', claw: '#90e0e4' } },
    { name: 'Oblivion', finish: { body: '#44667c', visor: '#48708a', lens: '#6cf43c', button: '#dc3444', nose: '#9c84f4', lip: '#7868e4', tusk: '#2c2834', fang: '#f4d42c', tooth: '#ccd4bc', bone: '#ccd0c4', ear: { c: ['#f0d030', '#ccd0c4'], mix: 'split' }, claw: '#54d42c' } },
  ],
  // --- MelonKeys: Mr.UtUt
  kfa36383: [
    { name: 'Christmas', finish: { body: '#f0e8dc', snout: '#f4e4e4', hole: '#c8a8a8', eye: '#6c2420', spot: '#dc3c34', plaster: '#dc3430', pad: '#7c1c1c', band: '#1c5c54', ear: '#e4443c', phone: '#48b8a8' } },
    { name: 'Blue Pill', finish: { body: '#2444ac', snout: '#e02c48', hole: '#7c1024', eye: '#f4f2f0', spot: '#84c0f0', plaster: '#84c0f0', pad: '#f4f4f4', band: '#f0eeec', ear: '#24262c', phone: '#cc2c34' } },
    { name: 'Seriblack', art: 'ututchin', finish: { body: '#343438', snout: '#a4a4a8', hole: '#4c4c54', eye: '#f0c42c', spot: '#f4f2ee', plaster: '#f0c42c', pad: '#a0a0a4', band: '#f4c02c', ear: '#343438', joint: '#9c9ca0' } },
    { name: 'Serigrey', art: 'ututdots', finish: { body: '#8c8c94', snout: '#f4bc28', hole: '#a86c10', eye: '#2c2a30', spot: '#2c2c32', plaster: '#2c2c32', pad: '#f0c42c', band: '#2e2e34', ear: '#f0b828', phone: '#f0eeea' } },
    { name: 'Soju', finish: { body: '#e49c84', snout: '#187430', hole: '#0c3c18', eye: '#ecf0ec', spot: '#6cec24', plaster: '#1c2420', pad: '#24904c', band: { c: ['#186c30', '#48e41c'], mix: 'split' }, ear: '#17502c', phone: '#eef0e4', joint: '#54e824' } },
  ],
  // --- MelonKeys: R.Sensei
  k951cefec: [
    { name: '10 Billion Percent', art: 'senseistone', finish: { body: '#f4bca0', lens: '#4c2428', beard: '#f2f2ee', robe: '#c8c48c', strap: '#b4b47c', shell: '#d4d09c', staff: '#ec7430' } },
    { name: 'OG', art: 'senseinose', finish: { body: '#f8c8b0', beard: '#f4f2f2', lens: '#1c5044', shine: '#38b474', bridge: '#dc2c3c', robe: '#f08c20', strap: '#5c3ca4', shell: '#a464cc', staff: '#a4522c' } },
    { name: 'Perv AF OG', art: 'senseibleed', finish: { body: '#f8c8b0', beard: '#f4f2f2', lens: '#1c5044', shine: '#38b474', bridge: '#dc2c3c', robe: '#f08c20', strap: '#5038a0', shell: '#a85cd0', staff: '#a8542c' } },
    { name: 'Namekian', finish: { body: '#24d468', lens: '#ec2424', beard: '#f2eef4', robe: '#5c2c84', strap: '#64309c', shell: '#f48c74', staff: '#54b0e0' } },
  ],
  // --- MelonKeys: Windbreaker
  ka7f0eea2: [
    { name: 'Ember', finish: { body: '#ec5420', beak: '#f8eccc', slit: '#a88858', eye: '#f8f0e0', swirl: '#a4a4a8', feather: '#55504f', tip: '#6c6866', crown: '#f8c420', chin: '#f4b824', dot: '#3c2c24' } },
    { name: 'Metal', finish: { body: '#6c6660', beak: '#f0eeee', slit: '#6c6868', eye: '#f6f4f2', feather: '#4a4644', tip: '#ccc8c4', crown: '#f8e8b8', gem: '#f4c01c', chin: '#f0b420', dot: '#dc2c24' } },
    { name: 'Mystique', finish: { body: '#5c44b8', cheek: '#cc3c80', braid: '#c42c6c', beak: '#fcc014', slit: '#8c6414', eye: '#64ccbc', feather: '#6450cc', tip: '#8cbcf0', crown: '#e42c40', gem: '#84dcc8', chin: '#c43444', dot: '#8cdccc' } },
    { name: 'Olivia', finish: { body: '#343034', cheek: '#4c4648', beak: '#f8a08c', slit: '#7c3c34', eye: '#c4bcb8', swirl: '#d8c8cc', feather: '#d0bcb8', tip: '#e8d8d0', crown: '#ec7c80', gem: '#f4d4cc', chin: '#38343a', dot: '#f0b4a8' } },
  ],
  // --- MelonKeys: Minotaurs
  kef79a4ca: [
    { name: 'RedNose', finish: { body: '#ecc088', muzzle: '#f4e4bc', nose: '#d42434', rim: '#d42434', nostril: '#5c1418', lip: '#f8ecd0', brow: '#f4e4bc', lid: '#2c2628', eye: '#f0e8d8', horn: '#322e30', ear: '#d42c38', hair: '#322e30', wrap: '#f4ead4', glove: '#dc2838', belly: '#2c282a' } },
    { name: 'Tokyo Night', finish: { body: '#3c2c5c', muzzle: '#4050b4', nose: '#5c64d0', rim: '#fc6048', nostril: '#17142c', lip: '#a4dcd0', brow: '#6450b8', lid: '#fc6850', eye: '#b8e4d8', horn: '#fc6438', ear: '#9cd4c4', hair: '#5444a8', wrap: '#a8dcd0', glove: '#34285c', belly: '#f85c40' } },
    { name: 'Jokertaur', art: 'minotjoker', finish: { body: '#c8e0f4', nostril: '#6c88b0', lip: '#94142c', chin: '#b4203c', brow: '#d4e8f8', lid: '#8c1c30', eye: '#f0f4f8', horn: '#4438c0', ear: '#3c94dc', hair: '#3ce02c', wrap: '#44e030', glove: '#3c94e0', belly: '#48e42c' } },
    { name: 'Bloodline', finish: { body: flaked('#dc383c', '#ec7470', 0.05), horn: '#dc383c', nostril: '#6c1014' } },
  ],

  // --- MelonKeys: Aviator
  kac2db02: [
    { name: 'SummerWarp', finish: { body: '#5a7440', rim: '#dcdca8', strap: '#584038', goggle: '#f0e4c0', ring: '#f4c42c', lens: '#ec7828', skin: '#f6e8a4', hair: '#ec7434', teeth: '#eca488', cigar: '#54302c', beard: '#5c4440', ball: '#f8f0d0' } },
    { name: 'MetroMan', finish: { body: '#1c5470', rim: '#3cc4b0', strap: '#2a2c34', goggle: '#4cc8b8', ring: '#d0482c', lens: '#fcc42c', skin: '#fca41c', hair: '#e04824', teeth: '#7c44b0', cigar: '#28241f', beard: '#26323c', ball: '#fce4a8' } },
    { name: 'Phantom', finish: { body: '#2c6c8c', rim: '#4cb8d0', strap: '#33383e', goggle: '#2c98c0', ring: '#f0c828', lens: '#fcd43c', skin: '#f4f2ec', hair: '#dc3438', teeth: '#8ca4a4', cigar: { c: ['#4c5c5c', '#e8b828', '#5c6c68'], mix: 'marble', scale: 2 }, beard: '#3c4c54', ball: '#fbfaf6' } },
  ],
  // --- ARKEYS: DV-02
  k85e9f212: [
    { name: 'All Black - Original', finish: { body: '#34383e', base: '#3a3e43', face: '#40444c', eye: '#747c86', grille: '#50565e', hollow: '#141317' } },
    { name: 'Stealth Vader - Frosted', finish: { body: { c: '#d4d6d2', clear: 0.35, matte: true }, base: clear('#bcc0bc', 0.5), face: { c: '#c8ccc8', clear: 0.35, matte: true }, eye: '#b4b8b4', grille: '#dcdeda', hollow: '#9ca09c' } },
    { name: 'Holo Vader', finish: { body: { c: ['#5c5468', '#4c4860', '#6c5c6c'], mix: 'marble', clear: 0.2, flake: '#5cb8e8', density: 0.08 }, base: clear('#6c6464', 0.4), face: { c: ['#565470', '#4c5c80'], mix: 'marble', clear: 0.2, flake: '#58c8f0', density: 0.14 }, eye: clear('#a49c98', 0.3), grille: flaked('#4c4c5c', '#6ce0e0', 0.2), hollow: '#26222c' } },
    { name: 'Gold Chrome', finish: { body: metal('#f4b41c'), eye: metal('#e0a01c'), hollow: '#4c3008' } },
  ],
  // --- ARKEYS: MN-03
  k6a53df85: [
    { name: 'This is The Way - First Edition', finish: { body: { c: '#8c9298', metal: true, flake: '#b4bcc4', density: 0.06 }, base: '#6e5846', visor: '#151315' } },
    { name: 'Second Edition-Beskar Matte', finish: { body: { c: '#cfc6b6', metal: true, matte: true }, base: '#84583c', visor: '#1c1210' } },
    { name: 'Second Edition-Mirror Gloss', finish: { body: { c: ['#8c7a62', '#f4ead8', '#c0a478', '#fbf6ea', '#b8b4b0'], mix: 'fade', axis: 'z', metal: true }, base: '#84583c', visor: '#1c1210' } },
  ],
  // --- ARKEYS: FO-03
  ka53f89f1: [
    { name: 'You Can’t Go Wrong', finish: { body: '#eeeeea', base: { c: ['#24488c', '#1e2026', '#2c5cac', '#1e2026'], mix: 'marble', scale: 2 }, eye: '#2a2a2e', band: '#1c1b1e', vent: '#5c5450', bolt: '#3c3836' } },
    { name: 'FN-2187', art: 'fo03blood', finish: { body: '#eeeef0', base: metal('#3c444c'), eye: '#33333a', band: '#1e1d20', vent: '#2a2a2c', bolt: '#3c3836' } },
  ],
  // --- ARKEYS: SC-03
  k47e92ebb: [
    { name: 'Agent Biker', finish: { body: '#eef0f2', base: metal('#4c5054'), face: '#d4d8dc', eye: '#33363a', slot: '#1c1c1f', pipe: '#34353a' } },
    { name: 'Dusty Biker', art: 'sc03dust', finish: { body: '#ece0c8', base: metal('#9c8870'), face: '#a87c54', eye: '#2a2422', slot: '#3c2418', pipe: '#744c34' } },
  ],
  // --- ARKEYS: KR-03
  kffdcc202: [
    { name: 'Original Version', finish: { body: { c: '#3c4046', matte: true }, base: '#33373a', rim: metal('#9c9c9c'), eye: '#2c2f34', cheek: metal('#b4b8bc'), mask: { c: '#363a40', matte: true } } },
    { name: 'DAMNED Ren', art: 'kr03cracks', finish: { body: { c: '#404248', matte: true }, base: '#33373a', rim: metal('#94949a'), eye: '#3c4046', cheek: metal('#b4b8bc'), mask: { c: '#36383e', matte: true } } },
  ],
  // --- Fraktal Kaps: Fraktal Blank (DSA)
  kd96d488f: [
    { name: 'Black Ice', art: 'fraktaldsaice', finish: { body: clear('#c8c4ce', 0.5) } },
    { name: 'Frozen Fjord*', art: 'fraktaldsafjord', finish: { body: clear('#8cb0c4', 0.5) } },
    { name: 'No Dice, Tiffany*', art: 'fraktaldsadice', finish: { body: flaked('#22a8a8', '#7cdcd8', 0.035) } },
    { name: 'Blue Lagoon', art: 'fraktaldsalagoon', finish: { body: clear('#0c4c9c', 0.4) } },
  ],
  // --- Fraktal Kaps: Zouwu (v1)
  kbcf3a3ec: [
    { name: 'Clay Master', finish: { body: '#e4d8b4', mouth: '#d0c094' } },
    { name: 'Highway Robbery*', art: 'zouwurobbery', finish: { body: '#2a2a34', brow: flaked('#a87034', '#e8c078', 0.24), eye: '#8c6038', nose: flaked('#b0743c', '#e8c078', 0.2), pad: flaked('#24283a', '#7088b8', 0.12), mouth: '#2a2420', tooth: '#a07048', tongue: flaked('#c07c30', '#f0c878', 0.24) } },
    { name: 'Black Attack', art: 'zouwublack', finish: { body: '#2c2c32', brow: flaked('#a4b0ae', '#dce4e4', 0.08), eye: '#f0ece8', mouth: '#1c1b1e', tooth: '#eeebe6', tongue: '#303035' } },
  ],
  // --- Fraktal Kaps: Aweigh! (SA)
  kd05fe199: [
    { name: '‘Tucket °', art: 'aweightucket', finish: { body: '#e0eaf8', anchor: '#dc4448', shell: clear('#a8c4dc', 0.5) } },
    { name: 'Penny For Your Thoughts', art: 'aweighpenny', finish: { body: flaked('#7c5048', '#b07c6c', 0.05), anchor: '#33221f', shell: clear('#7c5a5a', 0.4) } },
    { name: 'Caustic Coppertone', art: 'aweighcopper', finish: { body: { c: ['#a05c44', '#8a4c3a', '#b46c50'], mix: 'marble', metal: true }, anchor: '#74dcd4', shell: clear('#94604c', 0.4) } },
  ],
  // --- Fraktal Kaps: Sunken Ankura
  k6b47520b: [
    { name: 'S00perman', art: 'ankurared', finish: { body: { c: ['#1c3498', '#2850bc', '#2c2078'], mix: 'marble', scale: 1.6, flake: '#5c84e4', density: 0.05 }, anchor: '#cc1c28' } },
    { name: 'Cobalty', finish: { body: { c: ['#1650a4', '#1e68c0', '#143474'], mix: 'marble', scale: 1.6, flake: '#4c98e4', density: 0.06 }, anchor: '#c8285c' } },
  ],

  // --- Fraktal Kaps: Tree of Life (KAT)
  ka2389c02: [
    { name: 'Clay Master', finish: { body: { c: '#a4644c' }, vein: '#6c3a2c', zig: '#7c4634' } },
    { name: 'Prototype', finish: { body: '#a9b4b1', tree: '#c2ccc6', vein: '#8f9b96', zig: '#c6cfcb', shell: clear('#b4bcbc', 0.6) } },
    { name: 'Oasis', finish: { body: '#8cb8d8', tree: flaked('#4a4248', '#7c727c', 0.14), vein: '#4a4248', zig: '#eef4f4', shell: clear('#bcd0d8', 0.55) } },
  ],
  // --- Fraktal Kaps: Mortem (SA)
  k7d5ed9be: [
    { name: 'Totally Tiff* (Prototype)', finish: { body: flaked('#7cccc0', '#2c8c90', 0.4), shell: clear('#cfeadc', 0.6), skull: '#f4faf4', socket: '#a4d4c8', bone: flaked('#7cccc0', '#2c8c90', 0.4) } },
    { name: 'Penny For Your Thoughts', finish: { body: { c: ['#7c4040', '#603038', '#4c8898'], mix: 'marble', scale: 2, flake: '#c07c78', density: 0.16 }, shell: clear('#8a7c88', 0.5), skull: '#2c181c', socket: '#4cc0dc' } },
    { name: 'Caustic Coppertone', finish: { body: { c: ['#a8583c', '#c07450', '#8c4430'], mix: 'marble', scale: 2, flake: '#e8a480', density: 0.18 }, shell: clear('#b49488', 0.5), skull: '#5cdcdc', socket: '#1c6470' } },
  ],
  // --- Fraktal Kaps: Dragonscale Aweigh!
  k8d748108: [
    { name: 'BoW', finish: { body: '#f8fcfa', pit: '#dfe8e6', anchor: '#15171a', bar: '#24282c', ghost: '#17181a' } },
    { name: 'Copper Depths*', finish: { body: { c: '#8c5038', metal: true, flake: '#b87858', density: 0.12 }, scale: { c: '#b06858', metal: true, flake: '#e8a89c', density: 0.2 }, pit: '#48282c', anchor: '#64b8ec', bar: { c: '#b06858', metal: true, flake: '#e8a89c', density: 0.2 } } },
    { name: 'Sunset', finish: { body: clear('#c4dce0', 0.5), scale: fade('y', '#f4942c', '#ec5c3c', '#dc3c48', '#c03448'), pit: fade('y', '#f8a850', '#ee7050', '#e05058', '#c84458'), anchor: '#1c2844', bar: '#2c3a5c' } },
  ],
  // --- ALMONDcaps: Glibi
  k3474b8de: [
    { name: 'Pinku Dinku', finish: { body: '#f49ca0', face: '#cda68e', lip: '#f05c68', blush: '#dcbcb8' } },
    { name: 'Toothpaste Eater', finish: { body: '#7cd0b4', face: '#dcbc9c', lip: '#10c09c', blush: '#e46874' } },
    { name: 'Labender', finish: { body: '#c4b8dc', face: '#bc9070', lip: '#8468d8', blush: '#e09c9c' } },
  ],
  // --- ALMONDcaps: Gypsy
  ke2ab4f8: [
    { name: 'Master', finish: { body: '#e8e4cc' } },
    { name: 'OG', finish: { body: '#ccaca0', turban: marble('#20b8b4', '#6cd8d4', '#b4ecec'), ring: '#1c1c20', gem: '#dce0f0', brow: '#1a191c', eye: '#eceaf4', lip: '#b8a0ec', hair: '#1e1e24', bead: '#d8d0c4' } },
    { name: '(unknown)', art: 'gypsystripe', finish: { body: '#c4c4c8', turban: '#80828a', ring: '#dcdcdc', gem: '#5c5e66', brow: '#1e1d20', eye: '#d4d4d8', pupil: '#74767e', hair: { c: ['#1c1c20', '#1c1c20', '#2c2c30', '#d4d4d4'], mix: 'marble' }, bead: '#8c8e94' } },
  ],
  // --- ALMONDcaps: Beezus
  k9918a78f: [
    { name: 'Master', finish: { body: '#aca69e' } },
    { name: 'OG', finish: { body: '#fcec54', stripe: '#262830', collar: '#a084e0', mouth: '#f49c8c', eye: '#17161a', pupil: '#f2f4f4', wreath: '#1cac74', feeler: '#80604e', wing: '#74c4ec' } },
  ],
  // --- ALMONDcaps: Dwermy
  k39bca08f: [
    { name: 'Master', finish: { body: '#ecd8c0' } },
    { name: 'OG', finish: { body: '#f08c8c', horn: fade('y', '#1480a8', '#1494b0', '#14bc94'), eye: '#1c6ca4', tooth: '#fcd8d4', fang: '#f4f0f0', pad: '#e47878', spot: '#4ca4ac', mouth: '#c45c60' } },
  ],
  // --- ALMONDcaps: Captain Almond
  k7b0a3b24: [
    { name: 'Master', finish: { body: '#3ca4c8' } },
    { name: 'OG', finish: { body: '#f4c096', mask: '#4466ac', letter: '#f8d0ac', eye: '#f4bc8c', pupil: '#4c4238', lip: '#f49c90' } },
  ],
  // --- ALMONDcaps: Alpacalypse
  k5831fd7d: [
    { name: 'Master', finish: { body: '#dcc8b8' } },
    { name: 'OG', finish: { body: '#8cb4ec', wool: '#dcdce0', eye: '#d8f0f0', third: '#4cc8c0', cross: '#d0e0fa', nose: '#1c4858', muzzle: '#587cbc', mask: '#2494c8', sign: '#8cd8ec', string: '#38b8dc' } },
  ],
  // --- Rath: Girlscout
  k139f9dbe: [
    { name: 'Giveaway (1/1)', finish: { body: '#f4641c', hem: '#f0e8e0' } },
    { name: 'GMK Deku', finish: { body: '#48b494', ear: marble('#5c2034', '#5c2034', '#8c5c68', '#48b494'), hem: '#5c2438', eye: '#f4ece8', nose: '#f4f0ec' } },
    { name: 'GMK Pink On Navy', art: 'girlscoutheart', finish: { body: { c: ['#20407c', '#2c60a0', '#1c2c5c'], mix: 'marble', metal: true }, eye: flaked('#e470b0', '#f8b8dc', 0.3), nose: '#f4f0f0' } },
    { name: 'GMK Copper', finish: { body: { c: ['#4c8c8c', '#5ca09c', '#a8604c', '#a8604c'], mix: 'marble', metal: true }, ear: { c: ['#a86450', '#b87460', '#6c5c5c'], mix: 'marble', metal: true }, hem: metal('#a06050'), eye: '#a87468', nose: '#6cb0ac', tooth: '#8c7c74' } },
    { name: 'Chef’s Special', finish: { body: { c: ['#dc7c24', '#e08828', '#cc6c1c'], mix: 'marble', clear: 0.15 } } },
  ],
  // --- Rath: Jason
  kb1031d54: [
    { name: 'Hellish', finish: { body: '#2a292e', brow: '#e8284c', eye: '#f4a43c' } },
    { name: 'Bloody', art: 'jasonblood', finish: { body: '#f0ecea', brow: '#e8344c', eye: '#151417', hole: '#18171a', mark: '#e8203c', strap: '#1c1b1e' } },
    { name: 'Glow', finish: { body: '#f4b894', brow: '#f46c94', eye: '#151417', hole: '#e09870', strap: '#1c1b1e' } },
    { name: 'Black Friday', finish: { body: '#2c2c31', hole: '#1a1a1d', eye: '#1c1c20', brow: '#1f1f23' } },
  ],

  // --- Rath: Grim
  kb5b75e70: [
    { name: 'Carbon', finish: { body: '#4b444a', hole: '#2f2a30', skull: '#cfc8b8', eye: '#f0a01c' } },
    { name: 'Taro', finish: { body: '#24222b', hole: '#1a1822', skull: '#8f8fe0', eye: '#dfe21c' } },
    { name: 'Grayscale', finish: { body: '#7d8086', hole: '#66696f', skull: '#d3d5d8', eye: '#17151a' } },
    { name: 'Master', finish: { body: '#1478e6', eye: '#0f5fc4' } },
  ],
  // --- Rath: KidBuu
  k319b15a5: [
    { name: 'OG', finish: { body: '#f28a9c', eye: '#1b191d', teeth: '#f1efec', tongue: '#3f9c98', mouth: '#d0687c' } },
    { name: 'Taro', finish: { body: '#9a9cec', eye: '#1b191d', teeth: '#d8dc2c', tongue: '#35b4c0', mouth: '#7274c4' } },
    { name: 'Grayscale', finish: { body: '#6f7174', eye: '#1b191d', teeth: '#a2a4a6', tongue: '#26252a', mouth: '#505255' } },
    { name: 'Mica Dark', finish: { body: { c: '#45423c', flake: '#8c8468', density: 0.06 }, eye: { c: '#34322e', flake: '#8c8468', density: 0.06 }, mouth: '#24221f' } },
  ],
  // --- Rath: Freddie
  k23b68f8: [
    { name: 'OG', finish: { body: '#e2ab9a', spot: '#d83c74', eye: '#e2decc', teeth: '#ece8cc', mouth: '#8a4a44' } },
    { name: 'Franken Freddie', finish: { body: '#24806a', spot: '#34cc54', eye: '#123c30', teeth: '#efe9e4', mouth: '#0f3428' } },
    { name: 'Nightmare', finish: { body: '#26242a', spot: '#ff9040', eye: '#ff8c38', teeth: '#e4e2ee', mouth: '#141318' } },
    { name: 'Black Friday', finish: { body: '#3a3a40', spot: '#26262a', eye: '#54545a', teeth: '#5c5c62', mouth: '#1c1c20' } },
  ],
  // --- Zorbcaps: Goblin
  kb62043fc: [
    { name: 'Carbon', finish: { body: '#5a5c62', eye: '#f27a1c', teeth: '#efece4', mouth: '#3c3e44' } },
    { name: 'Servant', finish: { body: '#5f4c9e', eye: '#3fc8a4', teeth: '#f1efec', mouth: '#40306f' } },
    { name: 'Alloy', finish: { body: '#fb8428' } },
    { name: 'Graphite', finish: { body: '#54565c' } },
    { name: 'Fallen Star', finish: { body: { c: '#e6d8a0', clear: 0.15 } } },
  ],
  // --- Zorbcaps: Lamm
  k4f9cccfb: [
    { name: 'Sapphire', finish: { body: '#c4dbe4', head: '#2c2e3c', eye: '#38b4c8' } },
    { name: 'Emerald', finish: { body: '#465366', head: '#8793a0', eye: '#7cc41e' } },
    { name: 'Citrine', finish: { body: '#98302a', head: '#b09a96', eye: '#e0603a' } },
    { name: 'Lapidary', finish: { body: '#bd8f7a', eye: '#1b191d' } },
    { name: 'Musculus', finish: { body: '#2a2c34', eye: '#f1efec' } },
  ],
  // --- Zorbcaps: Golem v1
  kfcc2f092: [
    { name: 'Molten', finish: { body: '#ffc266', plate: '#6a645c', band: '#ffba5a', eye: '#a8692a' } },
    { name: 'Ice', finish: { body: fade('z', '#92c4d4', '#98c8d4', '#bcd2c8', '#e0dcc0'), plate: '#dcd8bc', band: '#5f9aa8', eye: '#3f7480' } },
    { name: 'Fusion', finish: { body: fade('x', '#8db0d0', '#a8b4c0', '#ffbc90', '#ffb880'), plate: '#a3a09a', band: fade('x', '#7fb4e0', '#ffb074'), eye: '#5c5650' } },
    { name: 'Festive', finish: { body: fade('z', '#84bc98', '#90c4a0', '#d4c49c', '#f6ba90'), plate: '#f4b48a', band: '#f0e4b0', eye: '#c8ac7c' } },
  ],
  // --- Zorbcaps: Entling v1
  k37f3dc43: [
    { name: 'Blazing', finish: { body: '#dedccb', eye: '#f6b440', smile: '#a09e90' } },
    { name: 'Chilly', finish: { body: '#cdbf88', eye: '#4f96a4', smile: '#a0945e' } },
    { name: 'Fusion', finish: { body: { c: ['#efe6c4', '#8f8b8c', '#8f8b8c'], mix: 'marble' }, eye: '#7fb8dc', other: '#f08c44', smile: '#4c4a4c' } },
    { name: 'Christmas', finish: { body: fade('z', '#dca888', '#dca888', '#7cc49c', '#7cc49c'), eye: '#b4604c', smile: '#4c9470' } },
  ],
  // --- Zorbcaps: Zparkey
  kacf9a2f8: [
    { name: 'Grave Blue', finish: { body: '#5f7f9f', bone: '#fbf2ee', hollow: '#56687f' } },
    { name: 'Pumpkin Orange', finish: { body: '#ee8424', bone: '#b8f0f6', hollow: '#7c5c50' } },
    { name: 'Olive Green', finish: { body: '#5f7434', bone: '#e8fafb', hollow: '#4a5c56' } },
  ],
  // --- Atelier Rng: Eddy
  kb3f91169: [
    { name: 'Chili Pepper', finish: { body: '#dc2a2c', eye: '#f6e4ea', ink: '#1b191d', lip: '#f2982c', mouth: '#b81a24', fang: '#f6ece4', tongue: '#f48c80', ear: '#f2982c' } },
    { name: 'White', finish: { body: '#e8e9eb', ink: '#c4c7cb', mouth: '#c8cbcf' } },
    { name: 'Gray', finish: { body: '#5c616b', ink: '#4a4e57', mouth: '#3e424a' } },
    { name: 'Black', finish: { body: '#303136', ink: '#26272b', mouth: '#1c1d20' } },
  ],
  // --- Atelier Rng: Mechssenger
  kb15e9daa: [
    { name: 'Beige Camo', finish: { body: '#dcd2ac', visor: { c: ['#6c7420', '#a8a02c', '#c8b83c', '#8a4c1c'], mix: 'marble' }, face: '#f2be9a', patch: '#5c2c28', hose: '#b08c30', gear: '#5c2824', collar: '#6c6434' } },
    { name: 'Green Camo', finish: { body: '#b4c02c', visor: { c: ['#4c9428', '#8cc020', '#c8d428', '#3c7c34'], mix: 'marble' }, face: '#f2be9a', patch: '#6c9c78', hose: '#a4b028', gear: '#4c7448', collar: '#6c7c24' } },
  ],

  // --- Atelier Rng: Space Rabbit
  ka7911027: [
    { name: 'Neptune', finish: { body: '#eceeee', face: '#1c9cce', eye: '#54bce4' } },
    { name: 'Mars', finish: { body: metal('#d81c3a'), face: '#f6dc10', eye: '#fcee70' } },
    { name: 'Navy Blue', finish: { body: { c: '#3862b0', matte: true }, face: { c: '#4470c0', matte: true }, eye: '#34383c', tongue: '#5a8ad0' } },
  ],
  // --- Atelier Rng: ZKU
  kc4b9ebbd: [
    { name: 'Imperial Gold', finish: { body: metal('#e2a63a'), groove: '#a87428', eye: '#d83040' } },
    { name: 'Empire Red', finish: { body: { c: ['#d02420', '#a81a20'], mix: 'marble', scale: 0.8 }, groove: '#7a161c', eye: '#c8202c' } },
  ],
  // --- Atelier Rng: Chubby Beaver
  kb6abbd54: [
    { name: 'Natural', finish: { body: '#ac5626', tan: '#dca83a', belly: '#c8922c', pad: '#7a4a1a', tooth: '#f0e4c4', tail: '#33211a' } },
    { name: 'B&W', finish: { body: '#837874', tan: '#e0deda', belly: '#ccc8c2', pad: '#a8a4a0', tooth: '#f2f0ec', tail: '#242326' } },
  ],
  // --- Bhomass Caps: Tantrum
  k2cb9c101: [
    { name: 'Space Baby', art: 'tantrumflakes', finish: { body: '#242830', skin: { c: ['#8c2458', '#4c2468', '#2c2434'], mix: 'marble', clear: 0.35 }, hair: { c: '#c03060', clear: 0.35 }, horn: { c: '#a87c98', clear: 0.4 }, mouth: '#4a1c48' } },
    { name: 'Gold Mine', finish: { body: '#ebe9e6', skin: { c: ['#d8a848', '#a87428', '#ecc878'], mix: 'marble', scale: 2.2, metal: true }, horn: { c: '#c89060', clear: 0.4 }, mouth: '#6a4420' } },
    { name: 'Vday 2021', art: 'tantrumhearts', finish: { body: '#ea78cc', skin: { c: '#ee9cc4', clear: 0.45 }, horn: '#f080cc', mouth: '#a02c60' } },
    { name: 'Antique', finish: { body: { c: ['#776a5c', '#695e52', '#72766c'], mix: 'marble', scale: 2 }, skin: '#75675a', hair: '#6a5c4e', mouth: '#2e2824' } },
  ],
  // --- Bhomass Caps: Corn on the cAHHHb
  k3dfdcda1: [
    { name: 'Gum', finish: { body: { c: '#0f5c4c', clear: 0.35 }, base: '#15241f', splat: '#f8647e', hollow: '#c03c5c', gap: '#0c3c34' } },
    { name: 'Mono', finish: { body: '#f0f0f0', base: '#1c1c20', splat: '#2c2c32', hollow: '#0e0e12', gap: '#c4c6ca' } },
    { name: 'Roasted', finish: { body: { c: '#fa9418', clear: 0.4 }, splat: { c: '#f4684c', clear: 0.2 }, hollow: '#cc4430', gap: '#d86c10' } },
    { name: 'rust bucket', finish: { body: metal('#5a5044'), base: '#4a3828', splat: metal('#5a5a50'), hollow: '#2c2a24', gap: '#a8602c' } },
  ],
  // --- Bhomass Caps: Mumi v2
  k1caa487b: [
    { name: 'jade-esque', finish: { body: '#86c8b8', wrap: '#94d2c4' } },
    { name: 'aurora', finish: { body: '#34343a', wrap: '#2c2c30', face: { c: ['#3c3450', '#6c5ca0', '#30505c'], mix: 'marble', scale: 1.6, clear: 0.3, flake: '#c0a8f0', density: 0.25 } } },
    { name: 'its chrismin 22’', finish: { body: '#ea3048', wrap: { c: '#3cae86', flake: '#8ad8b8', density: 0.05 }, face: '#d82840', stone: '#48b48c' } },
  ],
  // --- Bhomass Caps: Cornom
  k29a84c7c: [
    { name: 'Burnt', finish: { body: metal('#2e3142'), mouth: '#121318', tooth: '#4a4e60' } },
    { name: 'Roasted', finish: { body: { c: ['#fca81c', '#f87c1c'], mix: 'fade', axis: 'x', clear: 0.4 }, mouth: '#c85810' } },
    { name: 'OG', finish: { body: '#26262a', eye: '#f2f2f0', tongue: '#e26e68', base: '#34363c', mouth: '#0f0f12', gum: '#c83c44' } },
  ],
  // --- Bhomass Caps: SQSH
  k71fcf05f: [
    { name: 'Rust bucket', art: 'sqshrust', finish: { body: { c: ['#6e4c30', '#543a28', '#7e5834'], mix: 'marble', scale: 1.4 }, top: metal('#d6d0c6'), fold: '#4c3420' } },
    { name: 'zombi', art: 'sqshzombi', finish: { body: { c: ['#cfcabc', '#bdb8aa', '#d8b8b0'], mix: 'marble', clear: 0.25 }, top: '#f0f0ea', fold: '#a8b098' } },
  ],
  // --- Creasi Workshop: Naha
  ke09ebf28: [
    { name: 'Fixsi', finish: { body: '#94623e', skin: '#f8c69c', hat: '#3cb876', lips: '#f4eee2', brim: '#ec9a3a', goggle: '#ec6a20', hair: '#3ea2d8', stripe: '#ea3c6c', shirt: '#e4561e', bird: '#f4ae20', comb: '#e41e26', beak: '#dc3c18', cone: '#f6f2e8', sleeve: '#1ea456', bottle: '#aacc74', sock: '#3c94d0', shoe: '#b4bc48', lace: '#c02424', patch: '#e08c38' } },
    { name: 'WOB', finish: { body: '#262a34', skin: '#f8c6a4', hat: '#2e3648', lips: '#f0eee8', brim: '#f2f0ea', goggle: '#f4f2ec', hair: '#f0eee8', stripe: '#30405a', shirt: '#38587a', bird: '#f0eeea', comb: '#363c46', beak: '#44464e', cone: '#f6f4ee', sleeve: '#262a34', sock: '#2c3444', shoe: '#efede8', lace: '#2c3646', patch: '#2e3e52' } },
    { name: 'Lizi', finish: { body: '#2c3688', skin: '#fac4a6', hat: '#3c3a94', lips: '#f43070', brim: '#f63e7c', goggle: '#f2f4ee', hair: '#80d8d8', stripe: '#443494', shirt: '#ea3e7c', bird: '#78d4d0', comb: '#ec2c5c', beak: '#dc562e', cone: '#f4f0ea', sleeve: '#f2a428', bottle: '#e43038', sock: '#443a92', shoe: '#ec3860', lace: '#f2a428', patch: '#d88a4c' } },
    { name: 'Mictlan', finish: { body: '#2c2a32', skin: '#ea9a6c', hat: '#e4582c', lips: '#f48e26', brim: '#ec3462', goggle: '#e43454', hair: '#f28e2e', stripe: '#7648bc', shirt: '#7040be', bird: '#f4ac28', comb: '#603eb6', beak: '#d8622c', cone: '#f4f2ee', sleeve: '#2ea8c6', bottle: '#eae6ea', sock: '#565a74', shoe: '#e42e4c', lace: '#f49e28', patch: '#3aaccc' } },
  ],

  // --- Creasi Workshop: Mirage
  kd97e14f5: [
    { name: 'Desert', finish: { body: '#54403e', skin: clear('#f4ac8c', 0.35), hair: '#f08c30', eye: '#1a9cb4', lid: '#f4e6da', lip: '#dc4454', cobra: '#ec7c2c', core: '#f6efe4', ear: '#22a4b8', band: '#f0983c', collar: '#1e98ac', wing: clear('#e0502e', 0.4) } },
    { name: 'Mictlan', art: 'miragemictlan', finish: { body: '#33333a', skin: clear('#f2a488', 0.35), hair: { c: ['#e8305c', '#2498d8'], mix: 'split' }, eye: '#2456a0', lid: '#d8ecf0', lip: '#d8304c', cobra: '#e83c8c', core: '#1c9c9c', ear: { c: ['#8a5ad8', '#2a78d0', '#e08a3c'], mix: 'bands', scale: 2.4 }, band: { c: ['#ee9a3c', '#d83a7c'], mix: 'bands', axis: 'z', scale: 1.6 }, collar: '#e6dcc8', wing: { c: ['#2a74d8', '#7a4cd0', '#d83c8c'], mix: 'marble', clear: 0.4 } } },
    { name: 'WoB', art: 'miragewob', finish: { body: '#514f48', skin: clear('#f8a878', 0.35), hair: '#ece8e2', eye: '#241c1c', lid: '#e8c4a0', lip: '#d8584a', cobra: '#f2eee8', core: '#dcd8d0', ear: '#a89480', band: '#e8e4dc', collar: '#6c6a58', wing: clear('#868a96', 0.4) } },
  ],
  // --- Creasi Workshop: Chitara
  kcf239726: [
    { name: 'Mictlan', finish: { body: '#34323c', skin: clear('#f8a04c', 0.35), lip: '#e04a34', tooth: '#e0d0b4', crest: '#f4502c', tusk: '#f65c30', jaw: '#2c5c4c', horn: '#ec2c64', cord: '#4a3cc0', disk: clear('#48a8d8', 0.45), star: clear('#e8a83c', 0.45), fringe: clear('#ecb440', 0.45) } },
    { name: 'Eva', art: 'chitaraeva', finish: { body: '#39343c', skin: clear('#eca084', 0.35), lip: '#d8586a', tooth: '#d8c0a0', crest: '#5c3490', tusk: { c: ['#8a7098', '#d0c0cc', '#6a4c84'], mix: 'marble', scale: 2 }, jaw: '#2c9440', horn: '#644098', cord: '#34b83c', disk: clear('#e4d4b4', 0.45), star: clear('#d8583c', 0.45), fringe: clear('#e88838', 0.45) } },
    { name: 'Watel', finish: { body: '#3e404c', skin: clear('#f4b094', 0.35), lip: '#d8404a', tooth: '#d4d4d8', crest: '#8c8e98', tusk: '#5c5e6a', jaw: '#464854', horn: '#6434a8', cord: '#5a2ca4', disk: clear('#3c84d8', 0.45), star: clear('#1e2c5c', 0.45), fringe: clear('#2c5088', 0.45) } },
  ],
  // --- Creasi Workshop: Liora
  k636a49e: [
    { name: 'Mictlan', art: 'lioramictlan', finish: { body: '#3c3a48', skin: clear('#f8b496', 0.35), eye: '#c42c50', ink: '#28202c', lip: '#dc4040', skull: '#d8bc9c', horn: '#cdae8c', band: { c: ['#ec4488', '#5c38b4', '#6a3cc4'], mix: 'bands', axis: 'x', scale: 1.4 }, plait: { c: ['#f43868', '#4c3cc8'], mix: 'split' }, blade: { c: ['#5c3cb8', '#3cc4dc'], mix: 'split' }, collar: '#ec9430', feather: { c: ['#ec8c30', '#1c9cac', '#d83c50'], mix: 'bands', axis: 'x', scale: 1.7 } } },
    { name: 'Symbiote', finish: { body: '#5a4878', skin: clear('#f4b0a0', 0.35), eye: '#8c3cb4', ink: '#54306c', lip: '#d85464', skull: '#d4b498', horn: '#c8a488', band: '#e07ca0', plait: '#ec84ac', blade: '#8458c0', collar: '#6c5490', feather: '#7c64a0' } },
    { name: 'Xmas', finish: { body: '#d8743c', skin: clear('#f8b088', 0.35), eye: '#4c2424', ink: '#24202c', lip: '#d8483c', skull: '#e0c49c', horn: '#c49468', band: { c: ['#1c7458', '#1c7458', '#d03c34'], mix: 'bands', axis: 'x', scale: 2 }, plait: '#c02c30', blade: '#1c7058', collar: '#b88860', feather: '#a4683c' } },
  ],
  // --- Creasi Workshop: Miki Nudira
  k4d953797: [
    { name: 'Mictlan', finish: { body: '#2c2c38', fan: { c: ['#7cb8c0', '#a83c54', '#c88c98', '#3c7c8c'], mix: 'marble', scale: 2.2 }, frill: '#e03c84', rim: '#f0943c', skin: clear('#f4a89c', 0.35), lip: '#ec7484', lock: '#4cc4cc', horn: '#5c38b8', scarf: '#26262e', collar: '#c85c24', strap: '#ec7c2c' } },
    { name: 'WoB', finish: { body: '#66708a', fan: { c: ['#7c7a5c', '#4c4a3a', '#a4a49a'], mix: 'marble', scale: 2 }, frill: '#2c2c34', rim: '#34343c', skin: clear('#f8a070', 0.35), lip: '#e4664e', lock: '#a4a4aa', horn: '#eceae8', scarf: '#34322e', collar: '#84888e', strap: '#dcdad6' } },
    { name: 'Laser', finish: { body: '#343c94', fan: { c: ['#8cc4ac', '#b4dcc0', '#6ca890'], mix: 'marble', scale: 2 }, frill: '#f03c44', rim: '#f4344c', skin: clear('#f8a47c', 0.35), lip: '#f07058', lock: '#4c44a0', horn: { c: ['#2838c0', '#5a34b4', '#b42c78'], mix: 'fade', axis: 'z' }, scarf: '#3c8c84', collar: '#d0b09c', strap: '#e0342c' } },
  ],
  // --- Dwarf Factory: The Haunted 4
  k7048954c: [
    { name: 'SA The Miracle Island Infected', art: 'hauntedisland', finish: { body: clear('#2e3064', 0.5) } },
    { name: 'SA The Lighthouse Infected', art: 'hauntedlight', finish: { body: clear('#3a3064', 0.5) } },
    { name: 'SA The Hippo Infected', art: 'hauntedhippo', finish: { body: clear('#3c3468', 0.5) } },
    { name: 'SA The Anura Infected', art: 'hauntedanura', finish: { body: clear('#403c7c', 0.5) } },
  ],
  // --- Dwarf Factory: The Camper Badge
  k1223edb3: [
    { name: 'The Fireside', art: 'camperfireside', finish: { body: '#a8553a', lower: '#a04c34', rim: '#38302e', patch: '#64141e' } },
    { name: 'The Savage', art: 'campersavage', finish: { body: '#962a2c', lower: '#3a5a40', rim: '#30343e', patch: '#1e4a32' } },
    { name: 'The Supporter', art: 'campersupporter', finish: { body: '#3c6c4a', lower: '#38644a', rim: '#30343e', patch: '#661620' } },
    { name: 'The Compass Master', art: 'campercompass', finish: { body: '#3f7c58', lower: '#8e4430', rim: '#32343a', patch: '#1e4430' } },
  ],
  // --- Dwarf Factory: G2 Esports Keycap
  kf18bad17: [
    { name: 'Elite', finish: { body: metal('#74777f'), back: '#8e2a28', brim: metal('#a4a7ae'), hex: metal('#5c5f68'), horn: metal('#c98a34'), mask: metal('#aeb8c2'), trim: '#a02c2a', flap: metal('#9b9ea6') } },
    { name: 'Outburst', finish: { body: metal('#6a6c74'), back: '#5a5a62', brim: '#ac2624', hex: '#962220', horn: metal('#cf8430'), mask: metal('#a8b2bc'), trim: metal('#d8883a'), flap: '#a42422' } },
    { name: 'Shadow', finish: { body: '#4c4c55', back: '#3c3b43', brim: '#45454e', hex: '#8a2428', horn: metal('#6c6d76'), mask: metal('#98a2ac'), trim: metal('#a2a5ac'), flap: '#54545d' } },
  ],
  // --- Dwarf Factory: ArtiSanta Factory
  k6c4a401b: [
    { name: 'Père Noel', art: 'santapere', finish: { body: clear('#a8643c', 0.6) } },
    { name: 'Frosty', art: 'santafrosty', finish: { body: clear('#a8b8c4', 0.6) } },
    { name: 'Yule Tree', art: 'santayule', finish: { body: clear('#1f9c5c', 0.6) } },
  ],

  // --- Dwarf Factory: ArtiSanta Factory: Sweetmas
  k1081004: [
    { name: 'Santa', art: 'sweetmassanta', finish: { body: '#b82434', trim: metal('#c89858'), coat: '#d82420', skin: '#f0bc94', hat: '#dc2420', cookie: '#74a848', sweeta: '#d08c34', sweetb: '#e8ac4c', sweetc: '#a8642c' } },
    { name: 'Gingy', art: 'sweetmasgingy', finish: { body: '#1c5c48', trim: metal('#c89858'), coat: '#c87428', skin: '#d07c2c', beard: '#d07c2c', hat: '#dc2824', cookie: '#e03028', sweeta: '#6c3420', sweetb: '#f4ece4', sweetc: '#5ca440', ink: '#3c1c14' } },
    { name: 'Nutcracker', art: 'sweetmasnut', finish: { body: '#24447c', trim: metal('#c08c4c'), coat: '#28509c', skin: '#f4c8a4', beard: '#f4f0ec', brim: '#241c24', hat: '#2c549c', cookie: '#d89434', sweeta: '#b86c30', sweetb: '#dca05c', sweetc: '#2c8450' } },
  ],
  // --- shirouu.kaps: Blobby Seal
  kd5a949e3: [
    { name: 'White', finish: { body: '#f6f5f4', muzzle: '#949aa8' } },
    { name: 'Gray', finish: { body: '#a6b2c0', muzzle: '#f8f6f4' } },
    { name: 'Pink', finish: { body: '#f0acd4', muzzle: '#eef2f6', cheek: '#e4648c' } },
    { name: 'Light pink', finish: { body: '#f8d0c2', muzzle: '#f8f4f2', cheek: '#ec8490' } },
  ],
  // --- shirouu.kaps: Blobby Mochi Bunny
  k5d6eeb78: [
    { name: 'Pink', finish: { body: '#faf7f6', ear: '#f0c4bc', fold: '#fae4e4' } },
    { name: 'Green', finish: { body: '#faf8f6', ear: '#b0d88c', fold: '#d8ecec' } },
    { name: 'Blue', finish: { body: '#faf8f8', ear: '#a0dcf0', fold: '#dcf2fa' } },
    { name: 'Purple', finish: { body: '#faf8f8', ear: '#c0acec', fold: '#e0dcfa' } },
  ],
  // --- shirouu.kaps: Blobby Cat
  kd3f5f5f7: [
    { name: 'White blep', art: 'blobbyblep', finish: { body: '#faf8f4' } },
    { name: 'White', finish: { body: '#faf8f4' } },
    { name: 'Gray on white', finish: { body: '#f8f8f8', earl: '#b0b8c4' } },
    { name: 'Calico', art: 'blobbycalico', finish: { body: '#f8f8f8', earl: '#5c6878', earr: '#ecc894' } },
  ],
  // --- shirouu.kaps: UV Resin Cherry Caps
  k7d7bf686: [
    { name: 'Off-white + gold flake', art: 'uvcherrygold', finish: { body: { c: ['#dcd0dc', '#eae0e6'], mix: 'marble', clear: 0.3 } } },
    { name: 'Gray and light gray + silver flake', art: 'uvcherrysilver', finish: { body: { c: ['#7c7c88', '#a4a4b8'], mix: 'marble', clear: 0.25 }, top: { c: '#7088a4', clear: 0.3 } } },
    { name: 'Red and black + gold flake', art: 'uvcherryspeck', finish: { body: { c: ['#b83c94', '#4c547c', '#8c3c84'], mix: 'marble', flake: '#e4b4dc', density: 0.1 } } },
    { name: 'Aqua + gold flake', art: 'uvcherrydust', finish: { body: { c: ['#1c7898', '#2494b8', '#145c78'], mix: 'marble' }, top: metal('#2490bc', '#7cd0e8', 0.2) } },
  ],
  // --- shirouu.kaps: Shiny Kitsune Mask
  kee05ffca: [
    { name: 'Light jade', finish: { body: { ...fade('z', '#68b058', '#8cc074', '#bcd49c'), flake: '#c8dca8', density: 0.08 } } },
    { name: 'Jade', finish: { body: { ...fade('z', '#30a060', '#4cb074', '#90cc9c'), flake: '#a0dcb4', density: 0.08 } } },
    { name: 'Dark jade', finish: { body: { ...fade('z', '#187c98', '#2890a8', '#4cacbc'), flake: '#74c4d0', density: 0.08 } } },
  ],
  // --- Sinpra Caps: Kappa
  k870c8099: [
    { name: 'OG', finish: { body: '#148464', dish: '#ec8c1c', hair: '#2c2c32', beak: '#f0b428', eye: '#f4f2ec' } },
    { name: 'Pohpoh*', art: 'kappaspots', finish: { body: '#ece494', hair: '#1c6cd4', beak: '#1ca070', eye: '#58a8e0' } },
    { name: '65% Bad*', art: 'kappabad', finish: { body: '#f2f0ea', hair: '#982c38', beak: '#f2f0ea', eye: '#f8f6f2', nostril: '#d0ccc4' } },
    { name: 'Copper', finish: { body: '#a86454', hair: '#a86454', beak: '#a86454', eye: '#a86454', nostril: '#542820' } },
  ],
  // --- Sinpra Caps: Tengu V1
  kdf77dda7: [
    { name: 'OG', finish: { body: '#cc2c54', brow: '#28262c', eye: '#f2efea' } },
    { name: 'Negative', finish: { body: '#2a282e', brow: '#f0eeea', eye: '#c4304c' } },
    { name: 'Albino', finish: { body: '#eeeeec', brow: '#28282e', eye: '#c4304c' } },
  ],
  // --- Sinpra Caps: Kitsune
  kda0d7491: [
    { name: 'Red', finish: { body: '#dc2428', eye: '#241c1c', spot: '#e4dcd0', whisker: '#241c1c' } },
    { name: 'White', finish: { body: '#ece0cc', eye: '#2c2624', spot: '#c42430', whisker: '#c42430' } },
    { name: 'Black', finish: { body: '#2c2a2c', eye: '#e43c34', spot: '#f4dc1c', whisker: '#f4e41c', tooth: '#e8a428' } },
  ],
  // --- Sinpra Caps: Tsukumogami
  kd6b20b93: [
    { name: 'Beige', finish: { body: '#d8c8a8', eye: '#f4f2ee', pupil: '#1c1a1e', tongue: '#cc8484' } },
    { name: 'Dimple', finish: { body: '#38b468', eye: '#f4f4f2', pupil: '#1c1a1e', lip: '#7450d0', tongue: '#d8a8b0', cheek: '#c03c50' } },
    { name: 'Copper', finish: { body: '#ac6050', eye: '#ac6050', tongue: '#a45648' } },
  ],

  // --- Sinpra Caps: Oni
  k79749b4a: [
    { name: 'OG', finish: { body: '#b4281f', horn: '#f0ede6', brow: '#26242a', eye: '#dcd6d0', tusk: '#f4f1ea', curl: '#26242a', gap: '#8c1c18' } },
    { name: 'Copper', finish: { body: '#9c5e4c', horn: '#9c5e4c', brow: '#94584a', eye: '#a0624e', tusk: '#a26450', curl: '#9c5e4c', gap: '#6e3c30' } },
    { name: 'Handarbeige', finish: { body: '#d2c8a8', horn: '#2468c0', horntwo: '#ecbc1c', brow: '#4ce024', browtwo: '#5c38a8', eye: '#c4c0bc', tusk: '#f0f0f2', curl: '#cc2026', gap: '#8c8064' } },
  ],

  // --- T-Art Universe: Catronaut
  kd51b769: [
    { name: 'LunarNewYear', art: 'catronautfoil', finish: { body: '#5a34bc', band: '#eab04c', visor: { c: ['#3c2c9c', '#2c3cbc', '#5834ac'], mix: 'marble', clear: 0.2, flake: '#7ab4ff', density: 0.2 }, toe: '#eab04c', belt: '#4c2ca4', dot: '#eab04c' } },
    { name: 'Tài', art: 'catronauttai', finish: { body: '#5834b8', band: '#eab04c', visor: { c: ['#342888', '#4c34b4', '#2c2470'], mix: 'marble', clear: 0.2 }, toe: '#eab04c', belt: '#4c2ca4', dot: '#eab04c' } },
    { name: 'Gong Xi Fa Cai', art: 'catronautburst', finish: { body: '#dc241c', band: '#c4c8d4', ear: '#f0b040', pad: '#f4b03c', visor: { c: '#e8281a', clear: 0.2 }, paw: '#d4d6de', belt: '#eca83c', dot: '#f4cc74' } },
    { name: 'Carbon', art: 'catronautswirl', finish: { body: '#565c62', band: '#f4701c', ear: '#7c848c', pad: '#f4701c', visor: { c: '#7c665a', clear: 0.15 }, paw: '#6c757c', belt: '#d85c20', dot: '#f4a060' } },
  ],

  // --- T-Art Universe: King
  k627f8d15: [
    { name: 'Glorious', finish: { body: '#b81c1c', crown: '#cc201c', gem: '#e8b024', skin: '#f2dc58', beard: '#424a54', foot: '#e4b43c', hair: '#4a505a', mouth: '#c8a030' } },
    { name: 'Midnight Realm', finish: { body: '#24262a', crown: '#2cb45c', band: '#26282c', gem: '#d4e4ec', lion: '#9cd8cc', skin: '#a4aab4', nose: '#ccd8e0', beard: '#34c464', stud: '#d0dce4', foot: '#24262a', hair: '#8c94a0', mouth: '#1c7038' } },
    { name: 'Bankaiii', art: 'kingpatches', finish: { body: '#26282c', crown: '#2c3034', gem: '#eceef2', lion: '#c0d4e8', skin: '#8890a0', beard: '#d83024', stud: '#c42c24', foot: '#c42c24', hair: '#b8bcc4', mouth: '#7c1814' } },
    { name: 'Neon Demon', finish: { body: '#223878', crown: '#26407c', gem: '#f43c7c', lion: '#6c8494', skin: '#646c78', beard: '#2c9ce0', foot: '#f43c7c', hair: '#2c94d8', mouth: '#1660a0' } },
  ],

  // --- T-Art Universe: Sentinel
  kb322d4a5: [
    { name: 'Glorious', finish: { body: '#5a2024', helm: '#b81e1c', slot: '#6c6e78', horn: '#e4ac28', plume: '#6a6c74', face: '#f2e484', teeth: '#f6f4ee', strap: '#565c66', block: '#cc2020' } },
    { name: 'Midnight Realm', finish: { body: '#1e2228', helm: '#28323a', slot: '#2cc468', horn: '#28cc6c', plume: '#ccdce4', face: '#7488a4', teeth: '#94acc8', strap: '#28cc6c', block: '#5c6c7c', collar: '#8cb0d0' } },
    { name: 'Bankaiii', finish: { body: '#26262a', helm: '#2c3034', slot: '#141518', horn: '#eceae6', plume: '#eceae6', face: '#767c88', teeth: '#f0f0f2', strap: '#d02c22', block: '#30343a', collar: '#c82c24' } },
    { name: 'Neon Demon', art: 'sentineldrip', finish: { body: '#202c58', helm: '#24346c', slot: '#141c40', horn: '#389ce4', plume: '#f4487c', face: '#4c5060', teeth: '#f43c74', strap: '#f4487c', block: '#5c6878', collar: '#24305c' } },
  ],

  // --- T-Art Universe: Bull
  kafaf2381: [
    { name: 'Taro', art: 'bullfirstwaves', finish: { body: '#a87cdc', frame: '#f4b41c', visor: { c: '#c8bc50', clear: 0.25 }, horn: '#34c4a0', ring: '#f4b41c', side: { c: ['#34c4a0', '#f4b41c'], mix: 'bands', axis: 'z', scale: 3 }, badge: '#a87cdc', nostril: '#6c48a0' } },
    { name: 'Raging', art: 'bullfirstflame', finish: { body: '#a82420', frame: '#34353a', visor: { c: '#6c2a2a', clear: 0.2 }, horn: '#f0a03c', ring: '#f0a850', foot: '#3a3c42', side: '#e4e4ea', badge: '#d4d6de', nostril: '#4c1214' } },
    { name: 'Akatsuki', art: 'bullfirstleaf', finish: { body: '#484b54', frame: '#26262c', visor: { c: ['#241c28', '#5c161c', '#201a26'], mix: 'marble', clear: 0.2 }, horn: '#d8242a', ring: '#3c3e48', foot: '#c4242a', side: '#b42024', badge: '#1e1e24', nostril: '#b8241e' } },
  ],

  // --- T-Art Universe: Skele Huskey
  k27baf0: [
    { name: 'Venom', art: 'skelevenom', finish: { body: '#f090d0', half: { c: ['#f090d0', '#f090d0', '#ee54c4', '#2c2830'], mix: 'fade', axis: 'x' }, shell: '#2c2a30', frame: '#e4ded4', inner: '#b880b8', visor: '#1e1a22', nose: '#d8a4dc', nosetwo: '#2a2430', tongue: '#f4a4d8', pawtwo: '#2c2830', pod: '#e88cc8' } },
    { name: 'Taro', art: 'skelelotus', finish: { body: '#b088f4', half: '#d4d2b8', shell: '#f8b41c', frame: '#30c49c', inner: '#a890c8', visor: { c: ['#5cbc9c', '#a8d4b4', '#4cac90'], mix: 'marble', clear: 0.2 }, nose: '#f8b81c', nosetwo: '#28b48c', tongue: '#20b896', pod: '#30c49c' } },
    { name: 'Hyperfuse', art: 'skelerose', finish: { body: '#c4c0b8', half: '#9c84c4', shell: '#20b08c', frame: '#5c3cb8', inner: '#189878', visor: { c: ['#8c74b8', '#4ca898', '#8068b0'], mix: 'marble', clear: 0.2 }, nose: '#eeece8', nosetwo: '#7c68a8', tongue: '#28c8a0', pod: '#5c3cb0' } },
  ],

  // --- Amano Studio: Persona
  kb477a2ef: [
    { name: 'Theater Night', finish: { body: '#3c3230', mask: '#bcc4cc', hole: '#5c1c20' } },
    { name: 'Miami Nights', finish: { body: '#231c30', mask: '#4cc4bc', masktwo: '#f4709c', hole: '#1a1620' } },
    { name: 'Sculpt', finish: { body: '#d0d0ce', mask: '#dededc', hole: '#a8a8a8' } },
  ],

  // --- Amano Studio: Persona Begins
  keac86f0b: [
    { name: 'Sunken Treasure', art: 'personagranite', finish: { body: '#eae8e6', hole: '#1ea48c' } },
    { name: 'Mermaid’s Curse', art: 'personaglow', finish: { body: '#5a44b0', hole: '#1c9c80' } },
    { name: 'Sculpt', finish: { body: '#dededc', hole: '#a8a8a8' } },
  ],

  // --- Amano Studio: Pumpkin
  k9f532c43: [
    { name: 'OG Beige (Alpha)', finish: { body: '#ebe6de', pumpkin: '#f8ae20', fold: '#ffc654', stem: '#1c8c48' } },
    { name: 'OG Beige (Mod)', finish: { body: '#bcb8b0', pumpkin: '#f8ae24', fold: '#ffc85c', stem: '#1c8c4c' } },
    { name: 'Sculpt', finish: { body: '#b8a6b0', pumpkin: '#94705c', fold: '#a88470' } },
  ],

  // --- Amano Studio: Alps Blanks
  kd0266755: [
    { name: 'Dark RGB', finish: { body: { c: '#8c3638', matte: true } } },
    { name: 'Soyjak Pair', art: 'alpsblankssoyjak', finish: { body: '#f0eff0' } },
    { name: 'KeyCon 2026', art: 'alpsblankskeycon', finish: { body: { c: '#30333c', matte: true } } },
  ],

  // --- Amano Studio: H’ween Mask
  kd0a79036: [
    { name: 'OG Trio (U9)', finish: { body: '#cfc0a8', mask: '#1c6e42', horn: '#ebe8e4', tooth: '#f4f2ee' } },
    { name: 'Sculpt', finish: { body: '#2c2a5c', mask: '#b07050', eye: '#6e3c2a', line: '#5c3022' } },
  ],

  // --- Hello Caps: Plague Doctor
  k8e008bb2: [
    { name: 'Homecoming', finish: { body: '#1480e0', face: '#f0eee6', goggle: '#c42c5c', lens: '#d8ec5c' } },
    { name: 'Retro', finish: { body: '#8cd878', face: '#f4cc78', goggle: '#84dcac', lens: '#e0346c' } },
    { name: 'Ghost town', finish: { body: '#b88c84', face: '#b4d8ce', goggle: '#2c3044', lens: '#b0e43c' } },
    { name: 'Waterworks', art: 'plaguetears', finish: { body: '#403850', face: '#cfd8ce', goggle: '#363c54', lens: '#3c9cec' } },
    { name: 'Raven', finish: { body: '#343246', face: '#eeece2', goggle: '#2c2e3e', lens: '#d82c60' } },
  ],

  // --- Hello Caps: No face bongo cat
  kc917eb71: [
    { name: 'Ditto', art: 'nofaceditto', finish: { body: '#dc8cec' } },
    { name: 'Ramen', finish: { body: clear('#a8a29c', 0.7), head: { c: ['#a8a0b8', '#c8a0c8', '#dcb0c4', '#e4dcdc'], mix: 'marble', scale: 1.6, clear: 0.3, flake: '#f4f0f0', density: 0.3 }, ear: { c: ['#a8a29c', '#b0a8c0'], mix: 'fade', axis: 'z', clear: 0.6 } } },
    { name: 'Gamer fuel', finish: { body: { c: ['#1c6c28', '#2c8c34', '#48a040'], mix: 'marble', clear: 0.4, flake: '#c8ec9c', density: 0.08 } } },
    { name: 'Henohenomoheji', art: 'nofaceheno', finish: { body: '#ebebf0' } },
  ],

  // --- Hello Caps: Bongo Splat
  k4ea4af56: [
    { name: 'OG', finish: { body: '#f4ebdb', ear: '#f2a4b0', line: '#d2c4ac' } },
    { name: 'Misprint', art: 'bongosplatmisprint', finish: { body: '#eceae0', ear: '#f08cac', line: '#cac6b8' } },
    { name: 'Chi Town', art: 'bongosplatchitown', finish: { body: '#ecece4', ear: '#ecece4', eye: '#d42c3c', line: '#c8c6b6' } },
  ],

  // --- Hello Caps: Skullcandy
  kb8e44cb7: [
    { name: 'Ruby', finish: { body: { c: ['#a41420', '#d42422', '#e83c28'], mix: 'fade', axis: 'z', clear: 0.4 }, socket: clear('#6c0c18', 0.3), teeth: clear('#c02028', 0.4) } },
    { name: 'Emerald', finish: { body: { c: ['#5c9c20', '#84c42c', '#a4dc44'], mix: 'fade', axis: 'z', clear: 0.4 }, socket: clear('#3c7414', 0.3), teeth: clear('#74b428', 0.4) } },
    { name: 'Sapphire', finish: { body: { c: ['#0c48b4', '#1468dc', '#2c8cf0'], mix: 'fade', axis: 'z', clear: 0.4 }, socket: clear('#0c2c84', 0.3), teeth: clear('#1458cc', 0.4) } },
  ],

  // --- MFC: Coqui
  ka7f4d17c: [
    { name: 'Dat Boi', finish: { body: '#2a2a2e', frog: '#0ea472', eye: '#3a3a3e', pupil: '#2a2a2e' } },
    { name: 'Triple Black', finish: { body: '#2a282a', frog: { c: ['#242226', '#302c30', '#463a36'], mix: 'fade', axis: 'z' }, eye: '#4c4a4e', pupil: '#4c4a4e' } },
    { name: 'Grayscale', finish: { body: '#565c66', frog: { c: ['#b8bcc4', '#e4e6ea', '#eceef0'], mix: 'fade', axis: 'z' }, eye: '#f8f8f6', pupil: '#f8f8f6' } },
    { name: 'Codeine', art: 'coquifirstspots', finish: { body: '#f0f0f6', frog: { c: ['#8450e4', '#5c18dc', '#5410d0'], mix: 'fade', axis: 'z', clear: 0.2 }, eye: '#e8e4ec', pupil: '#1a181c' } },
    { name: 'Biochemical Equation', finish: { body: '#4a302c', frog: { c: ['#26302a', '#3c4428', '#788030', '#98983c'], mix: 'marble', scale: 0.9 }, eye: '#e2e6d8', pupil: '#e2e6d8' } },
  ],

  // --- MFC: Toadstool
  kf896816b: [
    { name: 'Dat Boi', art: 'toadstooldots', finish: { body: '#dc1430', toad: '#14985a' } },
    { name: 'GIVE Culture', art: 'toadstoolculture', finish: { body: '#3a1c94', toad: { c: '#8468cc', flake: '#c8b8f0', density: 0.1 }, eye: '#2c1048' } },
    { name: 'Thackery', art: 'toadstoolletters', finish: { body: { c: ['#8c8898', '#948c94'], mix: 'marble', matte: true }, toad: '#28282e', eye: '#a8dc4c', pupil: '#1a1a1c' } },
    { name: 'Trumpet', finish: { body: metal('#8c8250'), eye: metal('#948a58'), pupil: metal('#948a58') } },
    { name: 'Humidity', art: 'toadstoolhumid', finish: { body: { c: ['#5c6c78', '#6c7880', '#6c8894'], mix: 'marble', scale: 1.6 }, eye: '#6494a4', pupil: '#6494a4' } },
  ],

  // --- MFC: Monolith
  k35e1f280: [
    { name: 'Test cast', finish: { body: '#b4a464', window: '#54481c', disc: { c: '#f8d020', clear: 1 } } },
    { name: 'Golden Sarcophagus', art: 'monolithhorus', finish: { body: '#c49450', window: '#94681c', disc: { c: '#d0a030', clear: 0.9 } } },
    { name: 'Beige*', finish: { body: '#c8bcaa', wing: '#f0ece6', window: '#40302c', disc: '#201e24' } },
    { name: 'Change of Heart', art: 'monolithheart', finish: { body: '#20c4b0', wing: '#dcece8', left: { c: '#6c5a44', flake: '#a08c60', density: 0.15 }, ring: '#c8dcd8', window: '#503078', disc: '#a41c2c' } },
  ],

  // --- MFC: Recluse
  k4872ecae: [
    { name: 'WoB (Red)', art: 'recluseesc', finish: { body: { c: '#2a2b33', matte: true }, crab: '#ee2440', crease: '#7c0c24' } },
    { name: 'WoB (Orange)', art: 'recluseesc', finish: { body: { c: '#2a2b33', matte: true }, crab: '#fa5a44', crease: '#9c2820' } },
    { name: 'WoB (White)', art: 'recluseesc', finish: { body: { c: '#2a2b33', matte: true }, crab: '#d4e6ee', crease: '#7898a8' } },
  ],

  // --- MOZIcaps: Neissus
  k650cc6e3: [
    { name: 'Prime (Discord limited raffle)', art: 'neissusprime', finish: { body: { matte: true, c: ['#0c6c84', '#1490a8', '#2cacc4'], mix: 'marble', clear: 0.3 } } },
    { name: 'Cacao', art: 'neissuscacao', finish: { body: { matte: true, c: ['#7c3414', '#8c4814', '#a05c18'], mix: 'fade', axis: 'z', clear: 0.3 } } },
    { name: 'Bryo', art: 'neissusbryo', finish: { body: { matte: true, c: ['#205018', '#2c6420', '#387828'], mix: 'marble', clear: 0.25 } } },
    { name: 'Haze', art: 'neissushaze', finish: { body: { matte: true, c: ['#404046', '#4c4c54'], mix: 'marble', clear: 0.35 } } },
    { name: 'Rime', art: 'neissusrime', finish: { body: { matte: true, c: ['#20384c', '#28485c'], mix: 'marble', clear: 0.35 } } },
  ],

  // --- MOZIcaps: Davallia
  kf75e68dd: [
    { name: 'Solaris', art: 'davalliasolaris', finish: { body: clear('#18202e', 0.25) } },
    { name: 'Argon', art: 'davalliaargon', finish: { body: clear('#1b2230', 0.25) } },
    { name: 'Phthalo', art: 'davalliaphthalo', finish: { body: clear('#10202f', 0.3) } },
    { name: 'Pyrite', art: 'davalliapyrite', finish: { body: clear('#25272c', 0.25) } },
  ],
  // --- MOZIcaps: Olyra
  kaaa9d6e8: [
    { name: 'Sterling', art: 'olyrasterling', finish: { body: '#4b4d53', foil: '#c3c5ca' } },
    { name: 'Champagne', art: 'olyrachampagne', finish: { body: '#4a4640', foil: '#cfc6ae' } },
    { name: 'Antique', art: 'olyraantique', finish: { body: '#5c4038', foil: '#dcb45a' } },
    { name: 'Venetian', art: 'olyravenetian', finish: { body: '#5e3c32', foil: '#cf8048' } },
  ],
  // --- MOZIcaps: Jiahu
  ked5575c4: [
    { name: 'Garnet', art: 'jiahugarnet', finish: { body: flaked('#6e2126', '#e0665a', 0.12) } },
    { name: 'Onyx', art: 'jiahuonyx', finish: { body: flaked('#35343a', '#c08a78', 0.12) } },
    { name: 'Lapis', art: 'jiahulapis', finish: { body: flaked('#1c3a58', '#4a96d8', 0.2) } },
  ],
  // --- Q Qaps: Meowo
  kdfd8eea8: [
    { name: 'Light Purp', art: 'meowoglow', finish: { body: clear('#a78be0', 0.35), dome: clear('#c3aeea', 0.35), ear: clear('#b7a2e8', 0.4), eye: '#5a5a60', bean: '#3c3a44' } },
    { name: 'Prom Queen', art: 'meowospangle', finish: { body: clear('#cc3f92', 0.3), dome: clear('#d08ab4', 0.3), ear: clear('#e08cc0', 0.4), eye: '#3a3440', bean: '#241c26' } },
    { name: 'The Beautiful', art: 'meowoflag', finish: { body: '#23315f', dome: clear('#4d86cc', 0.2), ear: '#f2f0ee', eye: '#1a1a26', bean: '#221c30' } },
    { name: 'Sin City', art: 'meowocross', finish: { body: '#33271f', dome: flaked('#b0601e', '#f0a84a', 0.3), ear: clear('#8a7a6a', 0.3), horn: clear('#7a5a40', 0.3), eye: '#ece8e4', bean: '#6a6868' } },
    { name: 'Shanghai Sunset', art: 'meowogrin', finish: { body: clear('#cc2a1c', 0.3), dome: clear('#d8421f', 0.3), ear: clear('#e06a4a', 0.4), inner: '#1b1418', horn: clear('#e88a70', 0.4), eye: '#17151a', bean: '#5e1a18' } },
  ],
  // --- Q Qaps: Rebirth
  ka5b15938: [
    { name: 'Evolution', finish: { body: flaked('#303137', '#c8ccd4', 0.08), skull: '#5f616c', eye: '#ff7a4a', point: '#ff6a14' } },
    { name: 'Strangelove', art: 'rebirthrose', finish: { body: clear('#dc7470', 0.25), skull: '#c02028', point: '#17905e', fork: '#17905e', butt: '#17905e' } },
    { name: 'Wild Love', finish: { body: { c: ['#c8507c', '#d66a94', '#e49ab6'], mix: 'marble', clear: 0.25 }, skull: '#a8142c', point: '#138a5a', fork: '#138a5a', butt: '#138a5a' } },
    { name: 'Totoro', art: 'rebirthtotoro', finish: { body: clear('#c6cac4', 0.25), skull: '#ecc44c', eye: '#77745e', point: '#2cb67c' } },
  ],
  // --- Q Qaps: Spear of Destiny
  kcb5ea1d6: [
    { name: 'Shining Ashes', art: 'destinyashes', finish: { body: flaked('#3a3c40', '#b8bcc2', 0.12), shaft: '#efebe7' } },
    { name: 'Hades', art: 'destinyhades', finish: { body: flaked('#1c2c4a', '#5a8cc0', 0.12), shaft: '#c4e2f4' } },
    { name: 'No Face', finish: { body: flaked('#1d1c21', '#8a8490', 0.05), shaft: '#efece8', prong: '#8656a4' } },
    { name: 'Light Purp', art: 'destinyopal', finish: { body: clear('#9a34c4', 0.35), top: '#7a62d8', shaft: { c: '#17161b', matte: true } } },
  ],
  // --- Q Qaps: The Harbinger
  kce5f07fe: [
    { name: 'Evolution', finish: { body: { c: '#6c6866', clear: 0.3, flake: '#e4e4ea', density: 0.08 }, skull: flaked('#474851', '#a0a2ac', 0.05), eye: '#ff6c40' } },
    { name: 'No Face', art: 'harbingermask', finish: { body: flaked('#1c1b20', '#9a94a8', 0.08), skull: '#e9e7e2', eye: '#121115' } },
    { name: 'Disarray', art: 'harbingerrainbow', finish: { body: '#1b1c22', top: flaked('#1a1b22', '#7484a8', 0.08), skull: '#eae6ee', eye: '#121115' } },
  ],
  // --- Raw Studio: Unicorn
  k134aa296: [
    { name: 'Copper', finish: { body: metal('#80594a'), horn: metal('#8c6250'), nostril: '#3c2219' } },
    { name: 'BoW', finish: { body: '#e6e5d2', nostril: '#7c755c', horn: '#1c1b20', eye: '#1a191d', plate: '#1e1d22', rib: '#e6e5d2', braid: '#1c1b20' } },
    { name: 'WoB', finish: { body: '#352f30', nostril: '#141113', horn: '#efece4', eye: '#f2efe6', plate: '#efece6', rib: '#2f2a2b', braid: '#eae0cf' } },
    { name: 'Carbon', finish: { body: '#454a60', nostril: '#17181f', horn: '#ff8416', eye: '#ff7c12', plate: '#f0ede8', rib: '#f0861c', braid: '#b9bcc4', lip: '#c07a1e' } },
    { name: 'Mictlan', art: 'unicornmictlan', finish: { body: '#eee9d6', horn: '#201e22', eye: '#1c1a1e', nostril: '#1f1c1e', mane: '#e9782a', plate: '#8a52b4', rib: '#f0a028', braid: '#ec6a9c', lip: '#1c1b1f', base: '#26242a' } },
  ],
  // --- Raw Studio: Dormammu
  kf7dda068: [
    { name: 'Cosmic', finish: { body: flaked('#2a222c', '#a88cf0', 0.1), eye: '#e07cf4', pupil: '#fff4c0' } },
    { name: 'Blue Alert', finish: { body: '#1668dc', eye: '#e6f6fa', pupil: '#3f8fc8' } },
    { name: '420', art: 'dormammusmoke', finish: { body: '#2f8f3c', comb: '#48cc58', brow: '#2c5c38', lid: '#e01c2a', cheek: '#2c7a3a', tooth: '#2c7a3a', eye: '#e8701c', pupil: '#17181a' } },
    { name: 'Hypergangsta', finish: { body: '#6c1c86', comb: '#52d4b0', brow: '#d8ccd8', lid: '#56525c', cheek: '#56525c', tooth: '#dccfe0', eye: '#e4d8e4', pupil: '#e4d8e4' } },
  ],
  // --- Raw Studio: Ducky
  k6d116c0e: [
    { name: 'Duckpool', finish: { body: '#e23a22', rim: '#2b2a30', panel: '#232227', line: '#f4f0ec', duck: '#e23a22', wing: '#1c1b20', eye: '#f4f0ec' } },
    { name: 'Quakerine', art: 'duckyclaws', finish: { body: '#f4b412', rim: '#2b2a30', panel: '#232227', line: '#f6efd8', duck: '#f6bc18', wing: '#2c4878', eye: '#1c1b20' } },
    { name: 'Mictlan - Black', art: 'duckydusk', finish: { body: '#221f25', edge: '#8456c4', line: '#8f66cc', duck: '#f2efe8', beak: '#f0a828', wing: '#c04a94', eye: '#2a2630' } },
    { name: 'Mictlan - White', art: 'duckydawn', finish: { body: '#f2efe9', edge: '#f29a1c', line: '#f2a02a', duck: '#2a262c', beak: '#f2a828', wing: '#b06cc4', eye: '#c8b8d8' } },
  ],
  // --- Raw Studio: Quetzalcoatl
  keb98c828: [
    { name: 'OG', finish: { body: '#e8641e', nose: '#c0381e', loop: '#2f9ec4', plume: '#eef0f0', lid: '#f07c24', cheek: '#ffd01c', lip: '#f07a20', rim: '#eceef0', chin: '#d89a24', tuft: '#c83c20', side: '#7f9450', stripe: '#6b7f42' } },
    { name: '420', finish: { body: '#1f5a30', nose: '#245c38', loop: '#1f5232', plume: '#2f9a48', lid: '#e02030', cheek: '#2fa04a', lip: '#e01e2e', rim: '#2c4a38', chin: '#2c9a3a', tuft: '#e02430', side: '#e01e2e', stripe: '#c01828' } },
    { name: 'Hyergangsta', finish: { body: '#e0d6e2', nose: '#e0d2de', loop: '#55525c', plume: '#58ccb0', lid: '#5ccfb4', cheek: '#74208e', lip: '#5ad2b4', rim: '#55525c', chin: '#6e1e8a', tuft: '#56c4aa', side: '#74208e', stripe: '#6a1c84' } },
  ],
  // --- Wheat Keys: Claxe
  k76ece6a6: [
    { name: 'Dangerous', art: 'claxelilac', finish: { body: '#5638b0', head: '#2a5cae', edge: '#8cc0ec', haft: '#e4bc92' } },
    { name: 'Seaing Things', art: 'claxesea', finish: { body: '#1f6ea4', head: '#b42440', edge: '#5a2c80', haft: '#d4b47c', neck: '#ff7a3a' } },
    { name: 'Rising Reds', art: 'claxereds', finish: { body: '#4a2c3c', head: flaked('#24607c', '#4a94b0', 0.2), edge: '#84d8ee', haft: '#dcb878' } },
    { name: 'Testing', finish: { body: flaked('#5a4c72', '#7e7298', 0.12), head: '#5a6278', edge: '#6c758c', haft: '#bc7c48' } },
    { name: 'Polar Vortex', art: 'claxevortex', finish: { body: '#262a38', head: '#5f8cb0', edge: '#c6d6e2', haft: '#94796a' } },
  ],

  // --- Wheat Keys: FUNction Key
  k1d0c4516: [
    { name: 'Blind Bag 1.1', finish: { body: '#7a5cc4', scrap: '#52ea3c' } },
    { name: 'Blind Bag 1.2', finish: { body: { c: ['#26262a', '#5c5e64', '#8c9096'], mix: 'fade', axis: 'z', clear: 0.3 }, scrap: '#ec2c4a' } },
    { name: 'Blind Bag 1.3', finish: { body: '#ece4cc', scrap: '#f6ec1e' } },
    { name: 'Blind Bag 1.4', finish: { body: '#e8e6e6', scrap: '#7cd0d8' } },
  ],
  // --- Wheat Keys: The Baron
  k189e368e: [
    { name: 'Creature', art: 'baronblood', finish: { body: { c: ['#b89c74', '#a08e6e', '#7e7966'], mix: 'fade', axis: 'z' }, eye: '#5fe03c', pupil: '#5c1418', tooth: '#dccba6', mouth: '#4c1e18', socket: '#3a3428' } },
    { name: 'Brain Scramblies', finish: { body: '#d6b878', eye: '#bcaa84', pupil: '#8c7c5c', tooth: '#6ed8c6', mouth: '#a06c2c', socket: '#96793f' } },
    { name: 'Brain Scramblies Gold Bag', finish: { body: { c: ['#f4e8d0', '#ecdabc', '#b8a490'], mix: 'fade', axis: 'z' }, eye: '#b4c2b4', tooth: '#f8e4c0', mouth: '#f0842a', socket: '#40342e' } },
    { name: 'Cosmos', finish: { body: { c: '#343a37', flake: '#a4b8b4', density: 0.08 }, eye: '#5c58a8', pupil: '#1c1a28', tooth: '#4a4658', mouth: '#141a18', socket: '#161a18' } },
  ],
  // --- Wheat Keys: Drophead
  k3e3de805: [
    { name: 'StopDrops2024 Prototype', finish: { body: { c: ['#2cd890', '#38e49c', '#50e8a8', '#7cdca8'], mix: 'fade', axis: 'z', glow: '#3cffae' }, tip: { c: ['#8cd4a4', '#8cd4a4', '#8cd4a4', '#a8d0a4', '#d8bc9c', '#f4a48c'], mix: 'fade', axis: 'y', glow: '#ff9c84' }, hole: '#141216' } },
    { name: 'Greed', finish: { body: { c: ['#6c8878', '#93ab9a', '#b8c8b4'], mix: 'marble', clear: 0.2 }, lip: metal('#c8842c'), hole: '#2c1c38' } },
    { name: 'Dropouts', finish: { body: { c: ['#4c3a62', '#5e3a46', '#3a4670'], mix: 'marble' }, lip: '#6c54a8', hole: '#1e1a34' } },
  ],
  // --- ACkeys: AmaranthineDragon
  ke0877cd8: [
    { name: 'AmaranthineDragon (Ver.G)', finish: { body: '#6440a4', lid: '#7450a8', flesh: '#fa86b2', thorn: '#f0ecf0', gum: '#f4c8cc', eye: '#58ff40' } },
    { name: 'AmaranthineDragon (Ver.P)', finish: { body: '#6440a4', lid: '#7450a8', flesh: '#fa86b2', thorn: '#f0ecf0', gum: '#f4c8cc', eye: '#ff34d0' } },
    { name: 'AmaranthineDragon (Ver. Cosmos)', finish: { body: '#6440a4', lid: '#7450a8', flesh: '#fa86b2', thorn: '#f0e8dc', gum: '#f4d4cc', eye: { c: ['#3a34c8', '#6a48e4', '#4a7cf0'], mix: 'marble', scale: 2.5, flake: '#e4a4f4', density: 0.3 } } },
    { name: 'ZapdosDragon', finish: { body: '#f08c1c', lid: '#f6f0e4', flesh: '#f6d83a', thorn: { c: '#f4ac1c', clear: 0.3 }, gum: '#2a2216', eye: '#ffea3c', round: '#131116' } },
  ],
  // --- ACkeys: BearCat
  k63935695: [
    { name: 'B BearCat V1', finish: { body: '#cc6418', snout: '#dca04c', nose: '#5c1a1c', face: '#ecebe8', cheek: '#fbf8f4', lip: '#a84c14' } },
    { name: 'PolarbearCat', finish: { body: { c: '#c4dcea', clear: 0.2 }, ear: '#5cc8e4', nose: '#5c1c26', face: '#7c8896', cheek: '#f4f6f8', lip: '#a8c4d4' } },
    { name: 'IronbearCat', finish: { body: metal('#6c6e74'), snout: metal('#84868c'), nose: metal('#7c7e82'), ear: metal('#7c7e82'), face: metal('#ccced2'), cheek: metal('#e0e2e6'), tooth: metal('#aeb0b4'), tongue: metal('#5c5e62'), lip: metal('#3c3e42'), eye: '#121214' } },
  ],
  // --- ACkeys: ForestDrake
  k605fb039: [
    { name: 'Forest Drake V1', finish: { body: '#2c7040', hide: '#4c7c58', crust: '#dce6e4', scale: '#b4c86c', eye: '#ecd828', rim: '#7c8c2c' } },
    { name: 'Forest Drake V1 Berserk', finish: { body: '#2c7040', hide: '#4c7c58', crust: '#dce6e4', scale: '#b4c86c', eye: '#ff6c26', rim: '#cc3a1e' } },
    { name: 'ArticunoDrake', finish: { body: '#2c50e0', hide: '#7090bc', crust: { c: '#9cb8f4', clear: 0.3 }, scale: '#d4eae8', gap: '#58a0dc', eye: '#f47418', rim: '#d85c14' } },
  ],
  // --- ACkeys: EnderDragon
  kf0565f8d: [
    { name: 'EnderDragon', finish: { body: '#a4967e', plume: '#ecdcc2', tooth: '#c4b498', hide: '#38363a', eye: '#e84428', rim: '#b02c20' } },
    { name: 'MoltresDragon', finish: { body: '#e0b428', plume: { c: '#f4602c', clear: 0.4 }, tooth: '#f8f4ee', hide: '#d87c34', eye: '#ecc8f0', rim: '#dcb0e4' } },
  ],
  // --- Dreadkeys: Wormhole V1.2
  kf9d13f86: [
    { name: 'Lagoon', finish: { body: { c: ['#23486e', '#2f6c9c', '#5490b0', '#2a5a84'], mix: 'marble' }, slope: { c: ['#33607a', '#6c6c3a', '#7c5c28'], mix: 'fade', axis: 'y' }, crest: { c: ['#6ca4c0', '#a8a868', '#d0a854'], mix: 'fade', axis: 'y' }, pit: '#8c6428' } },
    { name: 'Party Crasher', art: 'wormholeconfetti', finish: { body: { c: ['#5c3050', '#3f5424', '#6c4826'], mix: 'fade', axis: 'x', clear: 0.2 }, slope: { c: ['#4c2c44', '#33441f'], mix: 'marble' }, crest: '#ece8e2', pit: '#3c1c28' } },
    { name: 'Purplelicious', finish: { body: { c: ['#2c1440', '#32164a', '#a030b8', '#241034'], mix: 'marble', clear: 0.2 }, crest: { c: ['#8c3cb8', '#6c30a0'], mix: 'marble', flake: '#f0a070', density: 0.35 }, slope: { c: '#3c1858', flake: '#6c80f0', density: 0.3 }, pit: { c: '#2a1038', flake: '#f0a070', density: 0.3 } } },
    { name: 'Melany & Co', finish: { body: { c: ['#b0d4d8', '#a0c8d0', '#444a58', '#8cb4bc', '#3a3e4a'], mix: 'marble' }, slope: { c: ['#7cb0b8', '#54b0b8', '#6c94a0'], mix: 'marble' }, crest: '#bce4e4', pit: '#4c7c88' } },
  ],
  // --- Dreadkeys: Rock’n’Blank
  kc23bf813: [
    { name: 'Copper', finish: { body: { c: ['#b06c4c', '#8c7464', '#3ca090', '#24a894'], mix: 'fade', axis: 'x', flake: '#f0b040', density: 0.12 } } },
    { name: 'Ignorance is Bliss', finish: { body: '#eeeeea', skirt: '#d02c80' } },
    { name: 'Source Code', finish: { body: '#b0c85c', skirt: { c: '#1e201e', flake: '#a4c060', density: 0.12 } } },
    { name: 'Undeniable Truth', finish: { body: '#f0f0ee', skirt: '#14606c' } },
  ],
  // --- Dreadkeys: Altered Ego v1.5
  k456bd2c7: [
    { name: 'Cursed', finish: { body: { c: ['#9468bc', '#a880c8', '#b8947c'], mix: 'marble', clear: 0.3 }, skull: '#c8b4e0', ring: '#ece4f4', eye: '#eae6f4', socket: '#6c3ca0', drip: '#7c40b4', tear: '#f0ecf6', tooth: '#e4dcf0', jaw: '#b094cc' } },
    { name: 'Father Creepmas', art: 'creepmasbeard', finish: { body: '#d42824', skull: '#ecdcae', ring: '#ece8e4', eye: '#ecdc28', socket: '#221e1c', drip: '#b4a4a8', tooth: '#f4f0e4', jaw: '#f0ece4', cheek: '#d83a24' } },
    { name: 'Nightrunner', art: 'nightrunnerspatter', finish: { body: { c: '#2c3c94', clear: 0.2 }, skull: '#8c90a4', ring: '#c4c4d0', eye: '#e4ec1c', socket: '#23262e', drip: '#dcd4e4', tooth: '#c8c8c0', jaw: '#6c7288', cheek: '#c8d428' } },
  ],
  // --- Dreadkeys: Ashmo
  k61ae2638: [
    { name: 'I Love Beige', finish: { body: '#c4b8a4', fur: '#b0a088', eye: '#ece8e0', socket: '#8c806e', nose: '#ece6dc' } },
    { name: 'Redrum', finish: { body: '#ecedf0', fur: '#34343a', horn: '#e01c1c', stump: '#a81c1e', eye: '#d42428', pupil: '#ac1218', socket: '#24242a', chin: '#3a3a40', ear: '#34343a', nose: '#dcdcdc' } },
    { name: 'Zooted', finish: { body: '#b4e078', fur: '#6c5c88', eye: '#7a70a4', pupil: '#1a1628', socket: '#8cbc60', nose: '#d4f0a8' } },
  ],
};
