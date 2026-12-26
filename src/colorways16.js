// Colorways matched by eye to archive photos, for the sculpts in models30.js and
// models31.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const scoopsSatin = (c) => ({ c, matte: true, clear: 0.3, ...(Array.isArray(c) && { mix: 'fade', axis: 'z' }) });

export const MATCHED16 = {
  // --- Goldenstar Keycap: Manecorn
  k929d117d: [
    { name: 'Fluffy', art: 'manecornblue', finish: { body: '#f6f3f0', muzzle: '#f8c49c', nose: '#ee6c84', hair: { c: ['#8c58b8', '#a070cc'], mix: 'marble', metal: true }, lock: { c: ['#7cb4ec', '#6c9ce0', '#c84870'], mix: 'marble' }, horn: '#dc9430', ear: '#f6f3f0', inner: '#d42c34', eye: '#2c84dc', brow: '#5c3c94', button: '#c88024', bell: '#a83420' } },
    { name: 'Galarian', art: 'manecorndark', finish: { body: '#f4f1ee', muzzle: '#b8b4b4', nose: '#6c8cd0', hair: { c: ['#d4a4d0', '#b890c8'], mix: 'marble' }, lock: { c: ['#7490d4', '#90dcc4', '#c8a0d4'], mix: 'marble' }, horn: { c: ['#54406c', '#ece8ec'], mix: 'bands', axis: 'z', scale: 5 }, ear: '#f4ecd4', inner: '#54406c', eye: '#54405c', brow: '#7c98d4', button: '#f0e4c4', bell: '#8098d0' } },
    { name: 'Shogun', art: 'manecornglint', finish: { body: '#f4f1ee', muzzle: '#38363c', nose: '#7c2020', hair: metal('#8494a0'), horn: '#8c3028', ear: '#38363c', inner: '#a8a4a4', eye: '#1c1a1e', brow: '#28262a', pad: '#a82c24', button: '#cc3028', bell: '#c02c28' } },
    { name: 'Imperia', art: 'manecornimp', finish: { body: '#f4f1e8', muzzle: '#cc2c24', nose: '#2c9c8c', hair: metal('#c02c34'), horn: metal('#a82830'), ear: '#3c4860', inner: '#e4d8cc', eye: '#e44c20', brow: '#a02420', pad: '#38a0a4', button: '#2ca08c', bell: '#2ca08c' } },
    { name: 'Mictlan', art: 'manecornskull', finish: { body: '#f4eaf0', nose: '#e8e0e4', hair: '#28262c', lock: '#7c2c94', horn: { c: ['#f0307c', '#f4dc24', '#30b8cc'], mix: 'bands', axis: 'z', scale: 4 }, ear: '#28262c', inner: '#f08428', eye: '#1c1a1e', brow: '#8c2c9c', pad: '#d4cc30', button: '#f08428', bell: '#ec3080' } },
  ],

  // --- Grimey as Fuck: Grimace v1
  kbe905c75: [
    { name: 'CMYPwade III', finish: { body: '#a03498', bone: '#30a4cc', eye: '#ecdc18', tooth: '#e8d81c', gum: '#d42c4c', throat: '#d0305c', lining: '#d05070' } },
    { name: 'Mr.Donuts', finish: { body: '#2470e4', bone: '#e0ec44', eye: '#7044dc', tooth: '#a8b8f4', gum: '#6c38c4', throat: '#6434c0', lining: '#94a8f0' } },
    { name: 'Zipnotyzed', finish: { body: '#6654a8', bone: '#ec7430', eye: '#f4ac90', tooth: '#f0a88c', gum: '#5080ec', throat: '#4c80ec', lining: '#5488ec' } },
    { name: 'Unit 02', finish: { body: '#dc2420', bone: '#fc9034', jaw: '#dc2420', lip: '#f4ecec', eye: '#a8b07c', tooth: { c: ['#b4b87c', '#f09440'], mix: 'split', axis: 'x' }, gum: '#dc3028', throat: '#f4e8ec', lining: '#e44034', ear: '#dcd8ec' } },
    { name: 'RocketGruntJade', finish: { body: '#70c454', bone: '#dcd0c0', eye: '#eeece2', tooth: '#f4f1ea', gum: '#f0b4a4', throat: '#f4b8a0', lining: '#5cb044', ear: '#6c4c58' } },
  ],

  // --- Grimey as Fuck: Garbo Puss v4
  k1c89abcb: [
    { name: 'Derpy (MX)', art: 'garbo4derpy', finish: { body: '#2090dc', mask: '#94e8f4', cheek: '#2090dc', muzzle: '#2090dc', nose: '#f450b0', eye: '#f8b428', third: '#1c7cc4', goo: '#ff94b0', ring: '#38bce4', ear: '#a0ecf8', inner: '#f050b0', tooth: '#f4f1ec' } },
    { name: 'Melon-cholia (MX)', art: 'garbo4melon', finish: { body: '#f0a0c0', muzzle: '#f4eef0', nose: '#1b181c', eye: '#f1eeea', goo: '#60d8a0', ring: '#f1f4f1', inner: '#e88cb0' } },
    { name: 'Acid Punk (MX/T)', art: 'garbo4acid', finish: { body: '#5c5a64', muzzle: '#b0aeb2', nose: '#f42084', eye: '#a8e81c', third: '#f42084', goo: '#c8ff30', ring: '#f42c84', inner: '#a8a6ac', tooth: '#a4a2a6' } },
    { name: 'LivingNutHoney (MX/T)', art: 'garbo4honey', finish: { body: '#efece8', mask: '#848286', muzzle: '#f1eeea', nose: '#747276', eye: '#f1eeea', third: '#a02c24', goo: '#b83028', ring: '#8c8a8c', ear: '#848286', inner: '#a02c24' } },
    { name: 'Clout9 (MX/T)', art: 'garbo4clout', finish: { body: '#a8cccc', muzzle: '#e8dce4', nose: '#54424e', eye: '#f1eef0', third: '#f4e89c', goo: '#fff0b8', ring: '#f05080', inner: '#d8e8a8', tooth: '#d8ccdc' } },
  ],

  // --- Grimey as Fuck: Grimace v4
  kcefaa8fa: [
    { name: 'Grimace (MX)', finish: { body: '#84508c', fur: '#2c2430', eye: '#a89cac', tooth: '#f1eef0', tongue: '#ec84b0' } },
    { name: 'Acid Punk (MX)', finish: { body: '#b4f01c', fur: '#50545c', bone: '#f42084', fold: '#f42084', eye: '#f42c84', tooth: '#a8a6aa', tongue: '#f42c84', stripe: '#f42084' } },
    { name: 'Fictitiouz (MX)', finish: { body: '#f1ede2', fur: '#22222a', bone: '#22222a', eye: '#1b1a20', tooth: '#f1ede2', tongue: '#dcd8d0', stripe: '#1c1c24' } },
    { name: 'Melon-cholia (MX)', finish: { body: '#60c498', fur: '#4c4c54', bone: '#f1e4e2', cheek: '#f4e2e4', eye: '#e89cb8', tooth: '#dce8e0', tongue: '#e890b0', stripe: '#eca0c0' } },
    { name: 'Grand Hydrake (MX/T)', finish: { body: '#2494d0', fur: '#242228', bone: '#f1dcc8', eye: '#ece8e4', tooth: '#f4f0ec', tongue: '#e8e0dc', stripe: '#201e24', patch: '#e8cca8' } },
  ],

  // --- Grimey as Fuck: Garblank v2
  kc1fbfa2f: [
    { name: 'Acid Punk (MX)', art: 'garblankacid', finish: { body: '#5c5a64', muzzle: '#b0aeb2', nose: '#e02480', eye: '#a8e81c', third: '#f42084', goo: '#c8ff30', ring: '#f42c84', inner: '#f42084', tooth: '#b4b2b6' } },
    { name: 'Derpy (MX)', art: 'garblankderpy', finish: { body: '#2090dc', mask: '#94e8f4', nose: '#f450b0', eye: { c: ['#f08020', '#e85420'], mix: 'marble' }, third: '#1c7cc4', goo: '#ff9cb8', ring: '#4cbce4', ear: '#a0ecf8', inner: '#f050b0', tooth: '#f4f1ec' } },
    { name: 'OTG (MX)', art: 'garblankotg', finish: { body: '#ccc0b4', muzzle: '#f1efea', nose: '#4c4444', eye: '#f1efe8', goo: '#706c74', ring: '#ecebe4', inner: '#8c8480' } },
    { name: 'N67 (Atomic Purple)', art: 'garblankatom', finish: { body: '#4c4c4c', muzzle: '#b0aeac', nose: '#2c7ce4', eye: '#f0ec34', goo: { c: '#5030b8', clear: 0.3 }, ring: '#e42444', inner: '#34d08c', tooth: '#efece6' } },
    { name: 'Garbus (MX)', art: 'garblankbus', finish: { body: '#e49c6c', nose: '#f0a8d0', eye: '#eceadc', third: '#6c5044', goo: '#fcbce0', ring: '#ece8dc', ear: '#6c5044', inner: '#a48c80', tooth: '#f4f1ec' } },
  ],

  // --- Grimey as Fuck: Grimblank v2
  k7bfc26c2: [
    { name: 'Acid Punk (MX)', finish: { body: '#b4f01c', fur: '#50545c', bone: '#f42084', fold: '#f42084', gap: '#b0aeb2', eye: '#f42c84', tooth: '#b8b6ba', tongue: '#f42c84', stripe: '#f42084' } },
    { name: 'OTG (MX)', finish: { body: '#8c848c', fur: '#746e78', bone: '#e4dec0', cheek: '#e4dec0', eye: '#dce4dc', tooth: '#eff0e8', tongue: '#c8c4c8', mouth: '#4c464c', stripe: '#dce4dc', patch: '#8c848c' } },
    { name: 'Grimace (MX)', finish: { body: '#b080bc', fur: '#2c2228', eye: '#f1eef0', tooth: '#f4f1f2', tongue: '#ec84b0', stripe: '#2c2228', patch: '#4c3844' } },
    { name: 'Grand Hydrake (MX)', finish: { body: '#2494d0', fur: '#2c2a30', bone: '#f1dcc0', eye: '#f1dcc8', tooth: '#f4e4d0', tongue: '#dcc8b0', stripe: '#201e24', patch: '#e8f0f4' } },
    { name: 'MWYMI (MX)', finish: { body: '#ece8e4', fur: '#2c2a34', bone: metal('#cc9434'), fold: '#e8e4e0', gap: metal('#cc9434'), eye: metal('#dcac3c'), tooth: '#f1efec', tongue: metal('#dcac3c'), mouth: '#2c2c54', stripe: metal('#cc9434') } },
  ],

  // --- Grimey as Fuck: Fvccboi v2 & 2.1
  kabf2fd1c: [
    { name: 'OG (Prototype MX)', art: 'fvccboi2slime', finish: { body: '#f4e88c', hat: '#b8ccd8', brim: '#6c9ce0', frame: '#dc1c2c', lens: '#f1efea', pupil: '#90e070', tooth: '#f4f1f2', gum: '#7c68a8', mouth: '#6c5c84', brow: '#ecd878', drip: '#6cf084' } },
    { name: 'EVA-01 (MX/T)', art: 'fvccboi2eva', finish: { body: '#8464d8', hat: '#6c4cb8', brim: '#fc8418', frame: '#30e02c', lens: '#ece0c0', pupil: '#70504c', tooth: '#f4ecec', gum: '#f08430', mouth: '#2c1c30', brow: '#28222c' } },
    { name: 'Checkered Past (MX/T)', art: 'fvccboi2check', finish: { body: '#d8d8da', hat: '#dcd4d0', brim: '#26262a', frame: '#1f1f23', lens: '#8c8c90', tooth: '#f4f1f0', mouth: '#1c1b1f', brow: '#ecebea' } },
    { name: 'Grape Gape (MX)', art: 'fvccboi2grape', finish: { body: '#d0c0f4', hat: '#58a044', brim: '#d42cc0', frame: '#582c9c', lens: '#d8ecc8', pupil: '#b43c9c', tooth: '#b0c890', mouth: '#3c2458', brow: '#4c2c84' } },
    { name: 'What You Dessert (MX/T)', art: 'fvccboi2choc', finish: { body: '#fcf8f0', hat: '#5c3828', brim: '#f48cac', frame: '#f490ac', lens: '#f4d8d8', tooth: '#f8f4ee', mouth: '#5c3020', gum: '#5c3020', brow: '#6c4430', drip: '#6c3c28' } },
  ],

  // --- Grimey as Fuck: Dead Flipper (MX)
  k41b72341: [
    { name: 'OG', finish: { body: '#8c8c8e', top: '#38383c', line: '#f4f4f4', fish: '#a4a4a6', cross: '#38383a' } },
    { name: 'JAV', finish: { body: '#e08090', line: '#6c4424', fish: '#e4b074', cross: '#d05c50' } },
    { name: 'KLAWS', finish: { body: '#dc2c8c', line: '#f1eef0', fish: '#90ecc8', cross: '#a83468' } },
    { name: 'Capsule', finish: { body: '#a01c1c', line: '#28201f', fish: '#f08ca0', tail: '#74a4ec', cross: '#c04c5c' } },
    { name: 'MWYMI', finish: { body: metal('#18346a'), line: '#f1efec', fish: metal('#e4ac28'), cross: '#8c5c1c' } },
  ],

  // --- Grimey as Fuck: Typebeast v3
  k31adf70f: [
    { name: 'Acid Punk (MX)', finish: { body: '#565c64', face: '#a8ec1c', eye: '#f42084', nose: '#e81c74', tooth: '#a4a2a6', tongue: '#fc1c84', ear: '#a8a6a8', inner: '#8c8a8e' } },
    { name: 'Gluey (MX)', art: 'typebeast3look', finish: { body: '#3c78cc', face: '#b4a498', rim: '#203c84', eye: '#f1efec', nose: '#1b1a1e', tooth: '#f4f1ee', tongue: '#e094dc', ear: '#203c84', inner: '#b4a08c' } },
    { name: 'Dishonor Dolsshh (MX)', art: 'typebeast3teal', finish: { body: '#8c847a', rim: '#ece0d4', eye: '#f1ece6', nose: '#4c4848', tooth: '#f1e8dc', tongue: '#1c9c9c', ear: '#544c48', inner: '#443c3a' } },
    { name: 'Fictitiouz (MX)', art: 'typebeast3chin', finish: { body: '#26262c', rim: '#f1ede4', eye: '#f1ede4', nose: '#f1ede4', tooth: '#f1ede4', tongue: '#1c1c22', ear: '#f1ede4', inner: '#dcd8d0' } },
    { name: 'KON (MX)', art: 'typebeast3swirl', finish: { body: '#f1efec', eye: '#f48c94', nose: '#1b191d', tooth: '#f4f1ea', tongue: '#d01c30', ear: '#d42c3c', inner: '#f1efec', lip: '#28262a' } },
  ],

  // --- Grimey as Fuck: Garbo Puss v2
  kf5ea0efe: [
    { name: 'Stimpson', art: 'garbo2red', finish: { body: '#ece4e0', muzzle: '#a8b4c8', rim: '#9cb0c8', nose: '#1c9ce0', eye: '#f4f1ec', goo: '#94e0c0', bead: '#a8604c', ear: '#ece0dc', inner: '#c82438', mouth: '#7c1c24' } },
    { name: 'Tartar Buildup', art: 'garbo2black', finish: { body: '#b8a090', mask: '#38302c', muzzle: '#f1ebe4', nose: '#f48ca4', eye: '#38b0d8', goo: '#40a0dc', bead: '#6c4038', ear: '#38302c', inner: '#6c5430' } },
    { name: 'Garbield (imsorryjon edition)', art: 'garbo2black', finish: { body: '#f08440', muzzle: '#f4dc70', nose: '#f48c8c', eye: '#f1eeea', goo: '#f1e8d8', bead: '#dc2c2c', ear: '#28241f', inner: '#e08048' } },
    { name: 'Serikat', art: 'garbo2spots', finish: { body: '#f4c828', muzzle: '#f4f1ee', nose: '#22283c', eye: '#f1efec', goo: '#f0b820', bead: '#28283c', ear: '#22283c' } },
    { name: 'Minty Mange', art: 'garbo2mint', finish: { body: '#38c498', muzzle: '#f1eaea', nose: '#f48ca4', eye: '#f1efec', goo: '#a0c8d4', bead: '#f1e4e4', inner: '#6cdcb8' } },
  ],

  // --- Grimey as Fuck: Trash Panda v3
  kf38b5202: [
    { name: 'OG', finish: { body: '#a09ea4', mask: '#3c3a42', blaze: '#dcdade', bib: '#e8e6e4', ear: '#26242a', white: '#e4e4ea', eye: '#55535c', tongue: '#f08490', goo: '#a0e468' } },
    { name: 'Contaminated Corgi', finish: { body: '#c48c50', mask: '#a4682f', blaze: '#f1ece6', bib: '#f1eee8', white: '#84705c', eye: '#1c1a20', inner: '#ece0d4', tongue: '#e8788c', goo: '#54b8ec', foot: '#8c6c50' } },
    { name: 'EVA-01', finish: { body: '#6c40b0', mask: '#4c3060', inner: '#48cc30', white: '#3c2848', eye: '#ecec70', nose: '#28222c', tongue: '#48cc34', goo: '#a83420', foot: '#d04c20' } },
    { name: 'EVA-02', finish: { body: '#ec7420', mask: '#c4282c', bib: '#f8bcb4', ear: '#ec7c24', inner: '#f0b8a8', white: '#d43c34', eye: '#48cc3c', nose: '#3c2428', tongue: '#28181c', goo: '#f47c20', foot: '#cc1c20' } },
    { name: 'Lunar Raccooner', finish: { body: metal('#e4b434'), blaze: '#c42448', white: '#f1ece0', eye: '#203c6c', nose: '#20345c', tongue: '#283c5c', goo: '#cc2024', inner: '#4c3c20', foot: '#bc1c20' } },
  ],

  // --- Grimey as Fuck: Garbo Puss v3
  k82ed3e68: [
    { name: 'Old Timey Grimey', finish: { body: '#c6c8b2', mask: '#34343a', guts: '#3a3a42', cup: '#a4a8ac', nose: '#1e1d22', eye: '#d4d8d4', star: '#66666a', mouth: '#17151a', ear: '#4a4a4e' } },
    { name: 'Klaws Redux', finish: { body: '#34343a', mask: '#28282e', muzzle: '#ddd4bf', guts: '#b01c68', cup: '#a4dcc0', nose: '#1a191d', eye: '#7cc8a8', star: '#c02060', tooth: '#f2efe8', mouth: '#1a1418', ear: '#4a484e' } },
    { name: 'EVA-01', finish: { body: '#a860b8', mask: '#9a50b4', muzzle: '#5c40a4', guts: '#f07818', cup: '#8ce03c', nose: '#201c24', eye: '#f4ecb0', star: '#4c50a8', tooth: '#f2e8f0', mouth: '#181222', ear: '#6a46ac' } },
    { name: 'Menthol Mange', finish: { body: '#4cb892', muzzle: '#f0f2ec', guts: clear('#8cc4c0', 0.4), cup: '#d4ecea', nose: '#f0aabc', eye: '#f4f4f0', star: '#4a4c50', mouth: '#3c8478', ear: '#a4dcc8' } },
    { name: 'Mendis’ Madness', finish: { body: '#9a78a8', mask: '#2c4446', guts: fade('x', '#f0a818', '#f06a1c', '#8c2c94'), cup: '#e8b0a8', nose: '#1c2e30', eye: '#f4f0ea', star: '#a07890', mouth: '#1c181e', ear: '#5c4c6c' } },
  ],
  // --- Grimey as Fuck: Grimace Cubed (MX)
  kee2208a1: [
    { name: 'Klaws Redux', finish: { body: '#48484e', side: '#a81c68', ear: '#e4e2dc', plate: '#e8e6e0', rib: '#3c3c42', eye: '#84dcb8', mouth: '#8c1454', tongue: '#7cdcb4', tooth: '#f4f1ea', gum: '#c02878', robe: '#b01c6c', beard: '#64c8a4' } },
    { name: 'L-Train Mold Fvcker', finish: { body: '#5c8cbc', plate: '#4470a0', eye: '#ecf0f4', mouth: '#1c3c6c', tongue: '#2c548c', tooth: '#f0f2f4', gum: '#446ea0', rib: '#4c7cae' } },
    { name: 'JAV', finish: { body: '#d8b48c', side: '#2c343a', ear: '#e8a0b0', plate: '#a4845c', rib: '#e8a8a8', eye: '#f08ca0', mouth: '#e08898', tongue: '#d87088', tooth: '#f6eee0', gum: '#f0a0a8', robe: '#ecaaa4', beard: '#2c343a' } },
    { name: 'EVA-01 [Berserk]', finish: { body: '#6c48a8', side: '#4c4854', ear: '#54dc3c', plate: '#7450b4', rib: '#5a3c50', eye: '#f0d470', mouth: '#3c2038', tongue: '#84e858', tooth: '#f2d8cc', gum: '#8c2430', robe: '#7a2c6c', beard: '#8c9c20' } },
    { name: 'Fakira', art: 'grimacefakira', finish: { body: '#f2dca4', side: '#c01c34', ear: '#f0d89c', plate: '#a058c0', rib: '#f4c8b4', eye: '#f6e4dc', mouth: '#b81828', tongue: '#e03038', tooth: '#fbf3e8', gum: '#e05040', robe: '#d890a0', beard: '#9450b0' } },
  ],
  // --- Grimey as Fuck: Fvccblank
  k8c5bfdea: [
    { name: 'Switchpls (MX)', finish: { body: '#34343a', hat: '#2c2c32', brim: '#fc5a54', strap: '#e84c4c', glasses: '#3cb8cc', brow: '#c8c4c4', pupil: '#28a8c0', gum: '#a02840', goo: '#40c4d8', mouth: '#701c30' } },
    { name: 'Fictitiouz (MX)', finish: { body: '#e8e4d8', hat: '#24283a', brim: '#1e2130', glasses: '#1c1e2a', brow: '#20222e', pupil: '#1a1a20', gum: '#1c1c22', goo: '#1b1c24', mouth: '#17171c' } },
    { name: 'Dilhouse (MX)', finish: { body: '#f4d43c', hat: '#24407c', brim: '#1c2c5c', strap: '#22386c', glasses: '#d02c30', brow: '#24306c', eye: '#f4eef4', pupil: '#201c22', gum: '#e088a0', goo: '#f4d43c', shirt: '#b89cd0', tooth: '#efe8f0' } },
    { name: 'Turd Burglar (MX)', finish: { body: '#ecd8c0', hat: '#2c2e36', brim: '#1f2128', strap: '#a8cc3c', glasses: '#1b1c22', brow: '#e87030', pupil: '#1b1c22', gum: '#d88880', goo: '#ecd8c0', shirt: marble('#8c2028', '#8c2028', '#24242a'), nose: '#f0b8a4' } },
    { name: 'Fujin (MX)', finish: { body: '#d02c68', hat: '#a4a2a4', brim: '#f2eab8', strap: '#e8dca4', glasses: '#f4ecc0', brow: '#98969a', eye: '#f6f6f2', pupil: '#90d8e0', gum: '#a81848', goo: '#d02c68', shirt: '#a8a6aa', mouth: '#401020' } },
  ],
  // --- Lo-Ki Caps: KaiBuu
  kd644cd4a: [
    { name: 'PikaBuu', art: 'kaibuupika', finish: { body: '#fae41c', eye: '#1c1a1c', mouth: '#f43040', tongue: '#fcb0c0' } },
    { name: 'BuuSkull', finish: { body: '#7a2ca8', eye: '#5cc4ec', mouth: '#a4f43c', tongue: '#38c8f4', hole: '#28103c' } },
    { name: 'Raibuu', art: 'kaibuurai', finish: { body: '#fa9a1c', eye: '#2a201c', mouth: '#3c2a24', tongue: '#f04028', ear: '#4a3420', hole: '#6c3410' } },
    { name: 'Red, White & Buu', art: 'kaibuuflag', finish: { body: '#eef0ea', eye: '#d02c34', mouth: '#3468e0', tongue: '#f43040', horn: { c: '#64acc4', flake: '#e0f6ff', density: 0.2 } } },
    { name: 'Orcish', art: 'kaibuuorc', finish: { body: flaked('#1c5c3c', '#58a068', 0.1), eye: '#103020', mouth: '#2a2426', tongue: '#fc5038', hole: '#0c2418' } },
  ],
  // --- Lo-Ki Caps: Sushi the Sluggo
  k5f94dd00: [
    { name: 'Test', finish: { body: '#2c28d8', eye: '#d0d430', tongue: '#f0ec28' } },
    { name: 'Meetup', finish: { body: '#3ca0c4', eye: '#e4eef4', tongue: '#f0f4f4' } },
    { name: 'Hairless', finish: { body: '#f0985c', eye: '#4c88b4', nose: '#f48484', tongue: '#f43c34', blaze: '#f4c4a8' } },
    { name: 'Tuxedo', finish: { body: '#2c2c32', eye: '#38b068', nose: '#c8c8cc', tongue: '#f2efe6', blaze: '#c4c4c8' } },
    { name: 'Slimer', art: 'sushislime', finish: { body: clear('#3cd82c', 0.2), eye: '#1c1c20', tongue: '#54e83c' } },
  ],
  // --- Lo-Ki Caps: SonBuu
  k1b26cb64: [
    { name: 'Raibuu', art: 'sonbuurai', finish: { body: '#fca01c', eye: '#1c1a1c', mouth: '#f2f0ec' } },
    { name: 'Hisoka', art: 'sonbuujoker', finish: { body: '#f2efe8', eye: '#94d4e8', mouth: '#8c1c30' } },
    { name: 'Orcish', art: 'sonbuuorc', finish: { body: flaked('#1c5c3c', '#58a068', 0.1), eye: '#c8ccc8', mouth: '#102418' } },
    { name: 'OG', art: 'sonbuuglow', finish: { body: metal('#e0707c'), eye: '#1c181c', mouth: '#6c2c34' } },
    { name: 'Monochrome', art: 'sonbuudots', finish: { body: '#303034', eye: '#e4e2e0', mouth: '#a8a8ac' } },
  ],
  // --- Lo-Ki Caps: KiBuu V2
  kad5e4534: [
    { name: 'OG', finish: { body: flaked('#f0606c', '#ffa8ac', 0.15), eye: '#1c1a1e', pupil: '#c83c2c', tongue: '#1c8c94', tooth: '#f6f4f0', mouth: '#d04c5c' } },
    { name: 'Canary', finish: { body: '#fce420', eye: '#1c1a1c', tooth: '#f8f6ee', mouth: '#e4c41c', tongue: '#f0d024' } },
    { name: 'Blue Onyx', finish: { body: '#2088d8', eye: '#1c1c20', tooth: '#f4f4f2', mouth: '#1868b0', tongue: '#1c78c4' } },
    { name: 'Baneful', finish: { body: metal('#4c2c5c'), eye: '#b4c49c', tooth: '#ccd4b0', mouth: '#2c1838', tongue: '#3a2048', base: marble('#a4b890', '#a4b890', '#3c2448'), ear: '#9cb088' } },
    { name: 'Final Form', art: 'kibuu2tears', finish: { body: '#f4f1ee', eye: '#dc1420', tooth: '#fbf9f6', mouth: '#dcd8d8', tongue: '#2430b0', horn: '#2c2c90' } },
  ],
  // --- Lo-Ki Caps: Metall Cap (Met)
  k84b02b9a: [
    { name: 'OG', finish: { body: '#34333c', helmet: '#f4d420', cross: '#1c9c44', eye: '#e0e2f6', pupil: '#2c58e0', mouth: '#b4b070' } },
    { name: 'Compressed Papaya', finish: { body: '#f0cc1c', helmet: { c: ['#ecc834', '#a89498', '#c0acaa'], mix: 'fade', axis: 'z', clear: 0.3 }, cross: '#26222a', knob: '#d8d0cc', eye: '#d8f4ec', pupil: '#28242a', mouth: '#c4f0ec' } },
    { name: 'Cyber Bruised', finish: { body: metal('#38383e'), helmet: { c: '#a8a8aa', metal: true, flake: '#ffffff', density: 0.4 }, cross: '#90dc30', knob: '#3450c8', eye: '#2874e4', pupil: '#b4e46c', mouth: '#2c80ec' } },
    { name: 'Fool’s Gold', finish: { body: metal('#d8ac44'), helmet: metal('#e4b848'), cross: metal('#5c3a30'), knob: metal('#6c4c30'), eye: metal('#c89c3c'), pupil: '#4c1c14', mouth: metal('#8c9094') } },
    { name: 'Razor Reef', finish: { body: '#f4605c', helmet: '#f25c58', cross: '#f8f0ec', knob: '#f8ece8', eye: '#fbf4f0', mouth: '#fbf4f0', pupil: '#f0605c' } },
  ],
  // --- Lo-Ki Caps: SkullCap
  k8e455181: [
    { name: 'Fly Amanita', art: 'skullcapfly', finish: { body: '#d8201c', stem: '#ece8da', eye: '#1a181c', pupil: '#737a84', nose: '#a81814' } },
    { name: 'Goombaya', art: 'skullcapgoom', finish: { body: '#8a5a44', stem: '#fac49c', eye: '#f2f2f4', pupil: '#17151a', nose: '#3c241c' } },
    { name: 'Old Man of the Woods', art: 'skullcapash', finish: { body: '#ece8de', stem: '#38342e', eye: '#1a181c', pupil: '#737a84', nose: '#d0cabc' } },
    { name: 'Carved PumpShroom', art: 'skullcaptiger', finish: { body: '#ec6c1c', stem: '#d8ccc4', eye: '#1a181c', pupil: '#737a84', nose: '#1c1818' } },
    { name: 'CuppedCake', art: 'skullcapcake', finish: { body: '#e85c94', stem: { c: ['#ecc0d4', '#d8a8cc'], mix: 'marble', flake: '#5a50b0', density: 0.4 }, eye: '#38a498', pupil: '#38a498', nose: '#c4386c' } },
  ],
  // --- Lo-Ki Caps: Potion
  kac469407: [
    { name: 'Health', finish: { body: { c: '#d8202c', clear: 0.35, flake: '#f49a8c', density: 0.07 } } },
    { name: 'Mana', finish: { body: { c: '#1c50b8', clear: 0.35, flake: '#8cb4f0', density: 0.07 } } },
    { name: 'Marbled Miami', finish: { body: { c: ['#38b0a4', '#48bcb0', '#b85c9c', '#8cb4cc'], mix: 'marble', flake: '#d8f0f4', density: 0.04 } } },
    { name: 'Chrono', art: 'potiongears', finish: { body: { c: '#b86840', clear: 0.25, flake: '#f0b48c', density: 0.2 } } },
    { name: 'Bottled Love', art: 'potionhearts', finish: { body: clear('#fc6c90', 0.35) } },
  ],
  // --- Lo-Ki Caps: ScreenCap
  k1e23b8a9: [
    { name: 'Pigeon', art: 'screencapmoth', finish: { body: '#ec9cc0', frame: clear('#e0c8d0', 0.3), screen: '#6c5854' } },
    { name: 'You’ll Float Too', art: 'screencapfloat', finish: { body: '#2a2a30', frame: clear('#3a3c4c', 0.2), screen: '#1c1c22' } },
    { name: 'WAAA', art: 'screencapwaaa', finish: { body: marble('#8c9cdc', '#7488cc'), frame: { c: '#3c50cc', flake: '#b4c4ff', density: 0.3 }, screen: '#849cdc' } },
    { name: 'All Hail Hellmo', art: 'screencaphell', finish: { body: clear('#a87c7c', 0.4), frame: { c: '#c87028', flake: '#ffe45c', density: 0.4 }, screen: '#c8321c' } },
    { name: 'What?', art: 'screencapmouse', finish: { body: '#4c3454', frame: { c: '#84b83c', flake: '#e0f080', density: 0.3 }, screen: '#eee9e2' } },
  ],

  // --- Lo-Ki Caps: Purr
  kca170cd2: [
    { name: 'Full Hearts', art: 'purrhearts', finish: { body: '#f4ccd0', ear: '#e0487c', eye: '#1c2224', nose: '#26262a', paw: '#dc3480', tusk: '#fbf6f6' } },
    { name: 'Lolly', art: 'purrlolly', finish: { body: '#a4cae8', ear: '#ec94b8', eye: '#1b1b20', nose: '#1b1b20', muzzle: '#f4f4f6', paw: '#26242a' } },
    { name: 'Punchy', art: 'purrpunchy', finish: { body: '#eceae2', ear: '#e89ab0', eye: '#181a20', nose: '#1c1b20', paw: '#26305c' } },
    { name: 'Tangy', art: 'purrtangy', finish: { body: '#ee8450', ear: '#f4b4d8', eye: '#f6f6f8', nose: '#f8b868', paw: '#f6b070' } },
    { name: 'EVA-01', art: 'purreva', finish: { body: '#50309c', ear: '#ee3830', eye: '#30e050', nose: '#1e1c20', paw: '#40e058' } },
  ],
  // --- Lo-Ki Caps: Majin Blank
  k87c10321: [
    { name: 'Buubble Gum', finish: { body: '#d83460', top: flaked('#e87ca4', '#fbd4e0', 0.3), mark: '#1c1418' } },
    { name: 'Red, White & Buu', art: 'majinflag', finish: { body: '#eeeee6', top: '#40a0c0', mark: '#2450b8' } },
    { name: 'Raibuu', art: 'majinamber', finish: { body: { c: '#f49414', clear: 0.2 }, mark: '#241420' } },
    { name: 'BuuSkull', art: 'majinskull', finish: { body: '#9a34c8', top: '#28b8ea', mark: '#a8d818' } },
    { name: 'OG', art: 'majincrust', finish: { body: '#ec4866', top: '#3a3a40', mark: '#e0401c' } },
  ],
  // --- Lo-Ki Caps: Duality
  k7fb102ab: [
    { name: 'BoW (?)', finish: { body: '#f0eeea', yin: '#26262a' } },
    { name: 'Shaolin', art: 'dualityblood', finish: { body: { c: '#34343a', matte: true }, yin: '#f0eeec' } },
    { name: 'Feknicolor', finish: { body: { c: ['#8064c8', '#b0a448', '#9078d0', '#d0c054', '#bc5c98', '#7060c8'], mix: 'marble', scale: 1.1 }, yin: { c: ['#f0c4d8', '#f6ecdc', '#acd0ec', '#f4d4e4'], mix: 'marble', scale: 1.4 } } },
    { name: 'All Hallow’s Even (variant 2)', finish: { body: flaked('#2c2c58', '#a8a8d8', 0.16), yin: flaked('#ee9834', '#fbd890', 0.3) } },
    { name: 'All Hallow’s Eve (variant 3)', finish: { body: { c: '#84cc5c', clear: 0.35, flake: '#f0ec48', density: 0.1 }, yin: '#eeeef4' } },
  ],
  // --- Bro Caps: Lycan
  k94a0a2ee: [
    { name: 'Arctic', finish: { body: '#d4d4d6', eye: '#2c78d0', nose: '#1c1b20', mouth: '#6c686c' } },
    { name: 'Feast of Blood', finish: { body: '#d8242c', eye: '#1c1014', mouth: '#64101a' } },
    { name: 'Midnight Stalker', finish: { body: '#4a3e4c', eye: '#d8c828', nose: '#2c262c', jaw: '#b4aeb4', tooth: '#f8f6f0', mouth: '#1a1418' } },
    { name: 'Vicious Violet', finish: { body: '#5c3cac', eye: '#c8b8fa', nose: '#f0b4ec', mouth: '#1e1430' } },
    { name: 'Heavy Metal II', finish: { body: '#7c8a8c', eye: '#ee3420', mouth: '#24282a' } },
  ],
  // --- Bro Caps: Cherokey
  k3227c7e8: [
    { name: 'OG Sculpt', finish: { body: { c: '#a09c94', matte: true } } },
    { name: 'Silver', finish: { body: metal('#a4a6ac') } },
    { name: 'Golden', finish: { body: metal('#b88850') } },
    { name: 'Traditional', finish: { body: '#5c4030', face: '#b87444', eye: '#2a1812', feather: '#f0eeee', fluff: '#d82430', band: '#2c78d4', rosette: '#b0243c', plume: '#f2f0ee', stone: '#2c8cdc' } },
    { name: 'Black', finish: { body: '#34343a' } },
  ],
  // --- Bro Caps: Reaper V2
  k2ee34289: [
    { name: 'Eerie Mist (GID)', finish: { body: { c: '#58e04c', clear: 0.35, glow: '#7cfc6c' }, socket: '#2ca82c' } },
    { name: 'Bro-Ho-Ho', finish: { body: '#c01c30', rim: '#eceaea', hollow: '#a41428', skull: metal('#9a9ca4'), lens: '#ee2c1c', socket: '#17151a' } },
    { name: 'OG', finish: { body: '#34305c', skull: '#7c8488', lens: '#e01c34', hollow: '#1a1824', clasp: '#c81c30' } },
    { name: 'Pink & Black', finish: { body: '#34343a', skull: '#ee3464', lens: '#f0382c', hollow: '#1c1b20' } },
    { name: 'TR8-0R', art: 'reaperseam', finish: { body: '#f0eee6', hollow: '#1a1a1e', lens: '#232228', clasp: '#232228' } },
  ],
  // --- Bro Caps: Ribbit
  k6ecb8ee7: [
    { name: 'OG', finish: { body: '#3c9440', eye: '#e01c30', nostril: '#173c1c' } },
    { name: 'Golden Poison Dart', finish: { body: '#fcc820', eye: '#e0205c', nostril: '#c4680c' } },
    { name: 'Blue Poison Dart', art: 'ribbitdart', finish: { body: '#2080f4', eye: '#16161c', nostril: '#123c90' } },
    { name: 'Galactus', art: 'ribbitgalactus', finish: { body: '#8c2464', eye: '#b0f018', nostril: '#4c1034' } },
    { name: 'High ‘C’', art: 'ribbithighc', finish: { body: '#fc5c1c', eye: '#1c1a1c', nostril: '#c02c0c' } },
  ],
  // --- Bro Caps: Zombro II
  kf77b5747: [
    { name: 'Nosferatu', finish: { body: '#34343a', eye: '#d82420', pupil: '#16141a', tooth: '#f2f0ec' } },
    { name: 'Blood Pact', finish: { body: '#cc201c', eye: '#1e1216', pupil: '#481014', gum: '#b01818' } },
    { name: 'Frozen Waste', finish: { body: '#94a8ae', eye: '#3c78d4', pupil: '#a8c8ec', gum: '#8498a0', stump: '#5c6a70' } },
    { name: 'Wretched', finish: { body: '#98d820', eye: '#fae020', pupil: '#fae020', tooth: '#fae030' } },
    { name: 'Freshly Ded', art: 'zombrofresh', finish: { body: '#d0a08c', eye: '#f0eee8', pupil: '#17151a', tooth: '#d8d49c', gum: '#b41420', stump: '#4c1016' } },
  ],
  // --- Bro Caps: Bronin
  k7c3ff22c: [
    { name: 'Celestial Blue', finish: { body: { c: '#2464e0', clear: 0.25, flake: '#a8e4fc', density: 0.05 } } },
    { name: 'Celestial Pink', finish: { body: { c: '#d434b0', clear: 0.25, flake: '#fcc0f0', density: 0.05 } } },
    { name: 'Interstellar Green', finish: { body: { c: ['#6cb834', '#54982c', '#34602c', '#2c3c2c', '#28282c'], mix: 'fade', axis: 'z', clear: 0.2, flake: '#c8f0fc', density: 0.05 }, wrap: { c: '#303234', flake: '#d8c8fc', density: 0.08 }, slit: '#28302a' } },
    { name: 'Star Cluster', finish: { body: { c: '#28282e', flake: '#60d8dc', density: 0.16 } } },
    { name: 'HFO Oddball', finish: { body: { c: ['#585868', '#a01c80', '#b41c74', '#a82060'], mix: 'fade', axis: 'z', flake: '#fcb0c8', density: 0.06 }, wrap: '#60ecc8', slit: '#4c1438', eye: { c: '#fc4c64', glow: '#fc4c64' } } },
  ],
  // --- Bro Caps: Smooth Blanks
  kf3b522ab: [
    { name: 'Frigid', finish: { body: '#34b8c4', top: flaked('#b4e4e8', '#ffffff', 0.5) } },
    { name: 'Blazered', art: 'blazeredblob', finish: { body: { c: '#9c5ccc', clear: 0.25, flake: '#c8f0f4', density: 0.25 } } },
    { name: 'Chartreuse', art: 'broblankfist', finish: { body: '#b4e41c' } },
    { name: 'C6-5431', finish: { body: '#eee4c8', top: { c: '#ee7410', clear: 0.3 } } },
    { name: 'Skelekrew II', art: 'skelekrewface', finish: { body: { c: '#6c6e74', clear: 0.3 } } },
  ],
  // --- Bro Caps: BroBot: BBV2: Trios
  kf02979eb: [
    { name: 'CMY', finish: { body: '#fadc20' } },
    { name: 'Powder Puff Trio', finish: { body: '#fa98ac' } },
    { name: 'Blue Cosmos Set', finish: { body: { c: '#2c8ce4', clear: 0.35, flake: '#d8f0fc', density: 0.08 } } },
    { name: 'Liberator Set II', finish: { body: { c: '#d41c20', clear: 0.4 } } },
    { name: 'Easter Set v2.5', finish: { body: '#8c3ca4', eye: '#eeecf4' } },
  ],

  // --- Bro Caps: Zombro
  k76e8eb0a: [
    { name: 'OG Sculpt', finish: { body: { c: '#74737a', matte: true }, socket: { c: '#36353a', matte: true }, eye: metal('#a4a8b0') } },
    { name: 'Skunk Shake', finish: { body: '#2f8a3c', socket: { c: '#123c18', matte: true }, eye: '#e894c8', tooth: '#dfe2b4' } },
    { name: 'Grolch', finish: { body: marble('#6f8896', '#56707e', '#8ba0aa'), socket: { c: '#283a44', matte: true }, eye: '#f4f6f6' } },
    { name: 'Toxic', finish: { body: '#7ce41a', socket: { c: '#3c8c10', matte: true } } },
    { name: 'Purple Haze', finish: { body: '#4034c4', socket: { c: '#1c1464', matte: true }, eye: '#f0a0cc', tooth: '#ccd0f6' } },
  ],
  // --- Bro Caps: Jolly Roger
  kc9f971bd: [
    { name: 'OG Sculpt', finish: { body: { c: '#7a7a7e', matte: true }, socket: { c: '#3c3c40', matte: true } } },
    { name: 'Purple Passion', finish: { body: { c: '#3c3450', flake: '#8a80a8', density: 0.08 }, skull: '#a860d0', socket: { c: '#1c1826', matte: true } } },
    { name: 'The Joker', finish: { body: { c: '#5e9c2a', flake: '#b4cc6c', density: 0.12 }, skull: '#8c3cc0', socket: { c: '#24380f', matte: true } } },
    { name: 'Nitty Gritty', finish: { body: '#484448', skull: '#a09a96', socket: { c: '#1e1a1c', matte: true } } },
    { name: 'THC2', finish: { body: '#54cc24', socket: { c: '#22700c', matte: true } } },
  ],
  // --- LazyCaps: Arthur Wiz-Bang!
  ka3685305: [
    { name: 'Arthur Wiz-Bang!', art: 'arthurdots', finish: { body: '#eac4aa', brow: '#f47c1e', tongue: '#f4d4b8', iris: '#4cae5c', ring: '#d8e08c', mouth: '#a87860', tie: '#5c2a1c', knot: '#c4dcec' } },
    { name: 'St. Nick', finish: { body: '#ecbea4', brow: '#eef2f8', hair: '#eef2f8', tongue: '#f6d2b4', iris: '#2c80e0', ring: '#a4d8f8', mouth: '#a87058', tie: '#c4242c', knot: '#eef2f8' } },
    { name: '1987', art: 'arthurheart1987', finish: { body: '#2c2a30', brow: '#1cb0c4', hair: '#f0387c', iris: '#d83cb4', ring: '#f4a4d0', tie: '#8c3ce0', knot: '#f0dc3c', tongue: '#3a3640' } },
    { name: 'The Crew 1', art: 'arthurrainbow', finish: { body: '#8c4c30', brow: '#4c2420', tongue: '#a86444', iris: '#a4d83c', ring: '#ece4b8', mouth: '#4c2018', tie: '#3c4cd0' } },
    { name: 'Cupid’s Crossing', art: 'arthurheart', finish: { body: '#f8e4c4', brow: '#e42c24', tongue: '#fdf0d8', iris: '#f0a4a4', ring: '#f8ccc4', mouth: '#d8a890', tie: '#e8402c' } },
  ],
  // --- Archetype: :pepekolk: varients
  k302045e2: [
    { name: 'Dr. Peptavius', finish: { body: '#4e9c54', hair: '#7a5038', frame: '#2c2424', lens: '#2a2220', lip: '#e03c2c', coat: '#6a4540', arm: metal('#a4a2a6'), joint: '#3a3638', button: '#3c3234', base: '#7c7878' } },
    { name: 'Dr. Peptavius [Pyre]', finish: { body: metal('#3e3e44'), hair: metal('#4c4c52'), frame: metal('#66666e'), lip: metal('#606068'), coat: metal('#38383e'), arm: metal('#606068'), lens: '#2cc8b4', joint: '#1c1c20' } },
    { name: 'Dr. Peptavius [Ember]', finish: { body: metal('#7a5244'), hair: metal('#865a4a'), frame: metal('#a87864'), lip: metal('#a87460'), coat: metal('#6e483c'), arm: metal('#a87460'), lens: '#38bca8', joint: '#33221e' } },
    { name: 'Dr. Peptavius [Oxide]', finish: { body: metal('#565240'), hair: metal('#625e48'), frame: metal('#88826a'), lip: metal('#7e785a'), coat: metal('#4a4636'), arm: metal('#7e785a'), lens: '#4a4a56', joint: '#24221c' } },
    { name: 'Dr. Peptavius [Prime]', finish: { body: metal('#948650'), hair: metal('#a4965a'), frame: metal('#c8b878'), lip: metal('#bcac68'), coat: metal('#84763e'), arm: metal('#bcac68'), lens: '#22242c', joint: '#3c3620' } },
  ],
  // --- Archetype: Thump!
  kf9efd208: [
    { name: '808 BOOM - Red', finish: { body: '#403c40', panel: '#29272b', ring: '#c43438', hole: '#17151a' } },
    { name: 'Pop', finish: { body: '#dc2c84', ring: '#38303c', cone: '#e84c98', dome: '#f4d424', hole: '#8c1c54', knob: '#38303c', port: '#8c1c54' } },
    { name: 'Mix Tape', finish: { body: '#f2cc14', ring: '#38343e', cone: '#e8bc18', dome: '#e44c74', hole: '#e8842c', knob: '#38343e', port: '#b48c10' } },
    { name: 'CLU', finish: { body: '#bce02c', ring: '#383648', cone: '#a8d824', hole: '#8cbc18', port: '#88b018' } },
    { name: 'DS Blue', finish: { body: '#7c7f88', ring: '#3c94e8', cone: '#71747e', hole: '#24252b', port: '#3c3e46' } },
  ],
  // --- Archetype: Endokolk
  kac00a66d: [
    { name: 'Titanex', finish: { body: '#50408c', edge: '#a898dc', core: metal('#b08040') } },
    { name: 'Aquavolt', finish: { body: '#20649c', edge: '#7cbce4', core: metal('#b4704c') } },
    { name: 'Nectronix', finish: { body: '#8c2c54', edge: '#dc8098', core: metal('#4c4c54') } },
    { name: 'Vorteks', finish: { body: '#8c88a4', edge: '#dcd8ea', core: metal('#b48c48') } },
    { name: 'Deepstrike', finish: { body: '#206850', edge: '#74c4a4', core: metal('#9c9aac') } },
  ],
  // --- Archetype: Klō
  k17152962: [
    { name: 'Etherium', finish: { body: '#37353a', claw: '#f0eeec', skull: '#a2a0a4', hole: '#26242a', base: '#343238' } },
    { name: 'Lreap', art: 'klospots', finish: { body: '#ac94dc', claw: '#2a2a32', orb: '#28acc4', skull: '#34bcd0', hole: '#1c6474', base: '#44425a' } },
    { name: 'Omen', finish: { body: '#a01c28', claw: '#2a282e', orb: '#a82430', mouth: '#4c1018', tooth: '#f0702c', skull: '#5c6266', hole: '#26282c', base: '#9c1c2a' } },
    { name: 'Razzle Dazzle', finish: { body: '#f0b4bc', claw: '#3ca484', orb: '#2c9a8c', mouth: '#c47c8c', tooth: '#3ca48c', skull: '#d4e6b0', hole: '#8cac84', base: '#e8a0ac' } },
    { name: 'Chéri', art: 'kloeye', finish: { body: '#5c9ce8', claw: '#2c68d4', orb: '#5c9ce8', mouth: '#2c5cac', skull: '#e4e6ee', hole: '#74809c', base: '#2c54ac' } },
  ],
  // --- Archetype: Jinx
  ke1c83bf9: [
    { name: 'Dóntia', finish: { body: '#eceef2', horn: '#245cd0', lid: '#245cd0', eye: '#3c74dc', iris: '#8cb4ec', pupil: '#15151c', mouth: '#1c4ca4', tooth: '#7ca4e8', tongue: '#2c5cb4' } },
    { name: 'Snips', art: 'jinxbands', finish: { body: '#f08450', horn: '#2c5484', tip: '#ecece4', lid: '#1c1c20', iris: '#1c8c80' } },
    { name: 'Hornibear', finish: { body: '#ee4c94', horn: '#f4f0ec', lid: '#f4b0c8', iris: '#5c4ca4', tongue: '#d42c3c' } },
    { name: 'Easy Peasy', finish: { body: '#f0b8c0', horn: '#3c9c8c', eye: '#48b888', lid: '#2c8874', iris: '#a4e4b4', pupil: '#246450', mouth: '#2c8878', tooth: '#e88c94' } },
    { name: 'Ecliptica', finish: { body: '#6480d0', horn: metal('#c89448'), lid: '#3c4c94', iris: '#2c8c84', mouth: '#24284c' } },
  ],
  // --- Archetype: Space Peepo variants
  kf96493fa: [
    { name: 'Norman', finish: { body: metal('#94847c'), skin: '#2e9c48', cowl: '#2c4058', eye: '#f49824', tooth: '#f0eee4', arm: '#3c7c64', cup: '#ff8c40', bomb: '#4c5a34', grille: '#4c4240', lamp: metal('#a89c94') } },
    { name: 'Norman [Pyre]', finish: { body: metal('#4c4c52'), eye: '#30c4b0', grille: '#1c1c20', mouth: '#121216' } },
    { name: 'Norman [Ember]', finish: { body: metal('#8a5c4c'), eye: '#34b8a4', grille: '#33221e' } },
    { name: 'Norman [Oxide]', finish: { body: metal('#68644c'), eye: '#2a2c38', grille: '#24221c' } },
    { name: 'Norman [Prime]', finish: { body: metal('#a8985a'), eye: '#1c1e26', grille: '#3c3620' } },
  ],
  // --- Archetype: Kolkrabba (Soldier)
  k1e6d9c21: [
    { name: 'Circle', art: 'soldierring', finish: { body: '#ee2870', mask: '#38363c', strap: { c: '#4a484e', matte: true }, base: '#5c5a62' } },
    { name: 'DS Triangle', art: 'soldiertriangle', finish: { body: '#757983', mask: '#3c3d44', strap: { c: '#54565e', matte: true } } },
    { name: 'DS Square', art: 'soldiersquare', finish: { body: '#70757f', mask: '#36373e', strap: { c: '#4e5058', matte: true } } },
    { name: 'Ripple', art: 'soldierwave', finish: { body: marble('#6c98a8', '#a8c4c8', '#4c7c90', '#c4d4d0'), mask: marble('#7ca4b0', '#b4ccd0', '#5c8c9c') } },
    { name: 'Guardian', art: 'soldiercross', finish: { body: { c: ['#c0d4e4', '#5cb470', '#f0c830', '#f4603c', '#f4503c'], mix: 'fade', axis: 'z', clear: 0.35 }, mask: { c: ['#f0cc34', '#f4b430', '#f47848'], mix: 'fade', axis: 'z', clear: 0.35 }, base: clear('#cce0ec', 0.4) } },
  ],
  // --- Archetype: Kolkrabba (SA Profile)
  kfb849653: [
    { name: 'Luna The Octonaut (Collab with PrimeCaps)', finish: { body: '#d8ccac', head: '#cec09c', eye: '#1f1c1c', cup: '#ece2c8', base: '#9c927c' } },
    { name: 'Calm Depths (HP)', finish: { body: '#56687c', head: '#70808c', eye: '#8cc0e8', slit: '#1c2430', cup: '#94aabc', base: '#a4a4a8' } },
    { name: 'Bliss (HP)', finish: { body: '#4c4a50', head: '#605e62', eye: '#dcb094', slit: '#241c1c', cup: '#ecccc0', base: '#4a484e' } },
    { name: 'Bliss', finish: { body: '#ecd4d2', eye: '#22242c' } },
    { name: 'Leviathan (HP)', finish: { body: '#3a8c3c', head: '#4a9440', eye: '#2c3040', cup: '#a0cc50', base: '#5c6870' } },
  ],

  // --- Archetype: Xiro (Pharaoh)
  ka7a13d2b: [
    { name: 'Horus', finish: { body: '#34343a', head: '#3a3a41', cloth: '#3a3a41', stripe: '#c08a48', rim: '#c08a48', eye: '#1c1c22', beak: '#b87a34', beard: '#c08a48', collar: '#34343a', snake: '#c88e4c', wing: '#a87a38', claw: '#c08a48' } },
    { name: 'Cleo', finish: { body: '#ece6dc', head: '#f0ebe2', cloth: '#ece6dc', stripe: '#2c3036', rim: '#b8803c', eye: '#26262c', beak: '#b8803c', beard: '#c08c48', collar: '#2c3036', snake: '#b07a3c', wing: '#d0a060', claw: '#a8743c' } },
    { name: 'Oddity', finish: { body: metal('#6a4a4c'), head: metal('#75524f'), cloth: metal('#6a4a50'), stripe: metal('#a06a50'), rim: metal('#94604c'), eye: '#2fc0bc', beak: metal('#94604c'), beard: metal('#94604c'), collar: metal('#6a4a50'), snake: metal('#a06a50'), wing: metal('#62454e'), claw: metal('#94604c') } },
    { name: 'Set', finish: { body: '#26303c', head: '#262c36', cloth: '#223444', stripe: '#e8b83c', rim: '#e8b83c', eye: '#1a1d24', beak: '#f0a824', beard: '#2c3440', collar: '#e8b83c', snake: '#f4a828', wing: '#e0962c', claw: '#2c3440' } },
    { name: 'Thoth', finish: { body: '#f0982c', head: '#f4a034', cloth: '#f09a30', stripe: '#24242a', rim: '#24242a', eye: flaked('#857628', '#c8b050', 0.3), beak: '#24242a', beard: '#a89040', collar: '#24242a', snake: '#8f8434', wing: '#a8742c', claw: '#f0982c' } },
  ],
  // --- Artkey: Korizu
  kc6114f79: [
    { name: 'Hydro', finish: { body: '#7f9a7c', lip: '#c8c054', rib: '#eef0e0', eye: '#ee7a2c', pupil: '#5c2410', fin: '#d6e8d4', tail: '#e6eadc', bead: '#f2d8b8', tube: '#d02c2c', brain: '#d6c860', rose: '#a4d8a8', star: '#f2ead8' } },
    { name: 'Azure', finish: { body: '#1c5cc0', lip: '#2a6cd4', rib: '#2864cc', eye: '#e4d2a8', pupil: '#3c3224', fin: '#4cc4dc', tail: '#2474d0', bead: '#58d0e0', tube: '#2c94dc', brain: '#3c9cdc', rose: '#50d0c8', star: '#3cb0d8' } },
    { name: 'Moonlight', finish: { body: { c: '#223c6c', flake: '#4cc0f4', density: 0.16 }, lip: '#3464a8', rib: '#28487c', eye: '#c04a28', pupil: '#8c2c18', fin: '#4c8cc8', tail: '#c4d2e6', bead: '#74c04c', tube: '#c8c42c', brain: '#7cc444', rose: '#5cb84c', star: '#ee7424' } },
    { name: 'Sunrise', finish: { body: '#f88048', lip: '#f4ccac', rib: '#fc9860', eye: '#241c1c', pupil: '#0f0d10', fin: '#f49468', tail: '#f8d06c', bead: '#eceef4', tube: '#ee4c1c', brain: '#f0b840', rose: '#e4e8f0', star: '#f8c85c' } },
    { name: 'Oreo', finish: { body: '#2c9cc4', lip: '#dcc4a0', rib: '#e4d8bc', eye: '#241c1c', pupil: '#0f0d10', fin: '#e8dcc4', tail: '#a87850', bead: '#e8dcc0', tube: '#744c34', brain: '#ddd0b4', rose: '#c8b494', star: '#d8c4a0' } },
  ],
  // --- Artkey: Dragonrider
  kc028b046: [
    { name: 'Firespit', finish: { body: '#6a4a3c', helm: '#9c6a50', visor: '#a87458', trim: '#a87458', hair: '#c0402c', skin: '#d07864', eye: '#f0dccc', glove: '#8a6450', dragon: '#84645c', jaw: '#947870', rein: '#8a5c48', wing: '#a87c68', tusk: '#d8bca8' } },
    { name: 'Moon Knight', finish: { body: '#5a2038', helm: '#a01c38', visor: '#2c3460', trim: '#d09c44', hair: '#38343e', skin: '#d8947c', eye: '#f0e4dc', glove: '#d8a448', dragon: '#665874', jaw: '#b48cbc', rein: '#a01c38', wing: '#b04c88' } },
    { name: 'Supreme Feather', finish: { body: '#2c50a4', helm: '#2c3c74', visor: { c: ['#2c8cd0', '#1c2c54'], mix: 'bands', axis: 'z' }, trim: '#eef0f8', hair: flaked('#1cb0c4', '#a4f4ec', 0.4), skin: '#a8a4e4', eye: '#f0b42c', glove: '#3c5cb8', dragon: '#4888e8', jaw: '#c4b4f4', rein: flaked('#34c4cc', '#b0f8f0', 0.4), wing: '#3c80cc' } },
    { name: 'Aquamarine', finish: { body: '#1c7c9c', helm: '#7c8088', visor: metal('#c8a060'), trim: metal('#d0a868'), hair: '#1484a8', skin: '#e8b498', eye: '#f0f0ec', glove: metal('#b08848'), dragon: { c: '#1c9cc4', clear: 0.3 }, jaw: { c: '#20b4d8', clear: 0.3 }, rein: metal('#a4a8b0'), wing: '#1c84a4' } },
    { name: 'Amethyst', finish: { body: '#4c3440', helm: '#70443a', visor: '#7c64a4', trim: '#b8b4c4', hair: '#3c3c42', skin: '#e0a88c', eye: '#f0a02c', glove: '#8c8c94', dragon: '#8058b0', jaw: '#bcb4e4', rein: '#7c4030', wing: '#6c4c8c' } },
  ],
  // --- Artkey: Cosmo Killer
  kac5e4737: [
    { name: 'Vice City', finish: { body: '#6c2440', strap: '#7c2c48', pad: '#74dcd8', rim: '#f8b8e4', lens: { c: ['#ec5cb8', '#f49cd4', '#c03c98', '#f078c4'], mix: 'marble', scale: 2.6, clear: 0.15, flake: '#ffe4f4', density: 0.08 }, fur: '#a89484', inner: '#7c2c48', ruff: '#9c8878', muzzle: '#c4b4a8', nose: '#88dcd8', paw: '#b4a494', cuff: '#6cd4d0', boot: '#742840' } },
    { name: 'Scarface', art: 'killerscars', finish: { body: '#2c3038', strap: '#33373f', pad: '#343840', rim: '#f88c5c', lens: { c: ['#e8481c', '#3c2018', '#f46424', '#d03c18'], mix: 'marble', scale: 2.6, clear: 0.1, flake: '#ffc48c', density: 0.08 }, fur: '#f0ece8', inner: '#33343c', ruff: '#f0ece8', muzzle: '#e8dcd4', nose: '#f05434', paw: '#f0ece8', cuff: '#c83c34', boot: '#ece8e4' } },
    { name: 'Goblin', finish: { body: '#34386c', strap: '#3c4078', pad: '#2c7c50', rim: '#8cec9c', lens: { c: ['#2cb04c', '#0c4c2c', '#4cd464', '#14783c'], mix: 'marble', scale: 2.6, clear: 0.15, flake: '#c4ffd0', density: 0.08 }, fur: '#c0b8c4', inner: '#4c4470', ruff: '#a89cb0', muzzle: '#e4e0e4', nose: '#2c9c5c', paw: '#d8d4dc', cuff: '#8c6cc0', boot: '#2c6050' } },
    { name: 'Dune', art: 'killertabby', finish: { body: '#3c3032', strap: '#e0944c', pad: '#dc8c50', rim: '#c8e4dc', lens: { c: ['#5c9c98', '#e4dcb4', '#3c6464', '#8cb8a8'], mix: 'marble', scale: 2.3, clear: 0.15, flake: '#ffffff', density: 0.05 }, fur: '#f0c480', inner: '#7c4830', ruff: '#f4c878', muzzle: '#f8dcb8', nose: '#a8dce4', paw: '#f8dca8', cuff: '#4c9cb8', boot: '#c47c44' } },
    { name: 'Stillsuits', art: 'killerstripes', finish: { body: '#2c5068', strap: '#d49058', pad: '#4ca0bc', rim: '#f4ecdc', lens: { c: ['#e8d4ac', '#c88434', '#f0e4c8', '#a4a494'], mix: 'marble', scale: 2.3, clear: 0.15, flake: '#ffffff', density: 0.05 }, fur: '#f4e4c8', inner: '#7c4c34', ruff: '#f4e4c8', muzzle: '#f8ecd8', nose: '#2c5068', paw: '#f8f0e0', cuff: '#48a0bc', boot: '#bc7848' } },
  ],
  // --- Artkey: Bearlot
  k90a8fc1f: [
    { name: 'Original', finish: { body: '#e0dcb8', leather: '#94503c', frame: '#d8a420', lens: { c: '#4c3024' }, face: '#f0f0ee', nose: '#4c4c50', yoke: '#3c443c' } },
    { name: 'Samur', finish: { body: '#38363a', leather: '#b03030', frame: '#f4a424', lens: { c: '#6c1c2c' }, face: '#545256', ear: '#3c3a3e', nose: '#d04438', yoke: '#f4a424' } },
    { name: 'Hyper', finish: { body: '#d8d6dc', leather: '#7850a4', frame: '#7cc8e8', lens: { c: '#5c2450' }, face: '#8c8884', ear: '#6c6868', nose: '#6cb4d8', yoke: '#7cc8e8' } },
    { name: 'Navy', finish: { body: '#6cb0c8', leather: '#58a0dc', frame: '#f4bc20', lens: { c: '#1c5c60' }, face: '#2c3868', ear: '#283258', nose: '#4c7cb0', yoke: '#f8c820' } },
    { name: 'Miam', finish: { body: '#d8c8cc', leather: '#7cd0c8', frame: '#f490c8', lens: { c: '#2c5c64' }, face: '#f0eeec', nose: '#f0586c', yoke: '#f47c9c' } },
  ],
  // --- Artkey: Neuphik
  kb43a6d0d: [
    { name: 'Master', finish: { body: '#8c7880' , lid: '#907c84', eye: '#94808a', pupil: '#5c4c54', nose: '#8c7880', tooth: '#948088', tongue: '#8c7680', gum: '#8a767e', belly: '#86727c', arm: '#8a767e' } },
    { name: 'Tarocco 2', finish: { body: { c: '#f4705c', clear: 0.22 }, lid: { c: '#f8806c', clear: 0.22 }, eye: '#f6f2ee', nose: '#f47c68', tooth: '#fbf8f4', tongue: { c: '#f8947c', clear: 0.22 }, gum: '#b08878', belly: { c: '#f8806c', clear: 0.22 }, arm: '#f0604c', bump: '#f88c70', spot: '#f48448' } },
    { name: 'Tarocco 3', finish: { body: { c: '#f4a450', clear: 0.22 }, lid: { c: '#f8b068', clear: 0.22 }, eye: '#f6f2ea', nose: '#f0a058', tooth: '#fbf8f2', tongue: { c: '#f4a854', clear: 0.22 }, gum: '#a48c7c', belly: { c: '#f8a85c', clear: 0.22 }, arm: '#f4a450', bump: '#f8b858', spot: '#f08438' } },
    { name: 'Tarocco 6', finish: { body: { c: '#f07040', clear: 0.22 }, lid: { c: '#f48858', clear: 0.22 }, eye: '#f6f2ee', nose: '#ee7044', tooth: '#fbf8f4', tongue: { c: '#f48450', clear: 0.22 }, gum: '#74645c', belly: { c: '#f07c44', clear: 0.22 }, arm: { c: ['#f07040', '#5c5450'], mix: 'spots', scale: 0.8 }, bump: '#f48c54', spot: '#5c5450' } },
    { name: 'Element of Life', finish: { body: '#9c949c', lid: '#dcb8a4', eye: '#e4e8ee', nose: '#8c7468', tooth: '#c4ccd8', tongue: '#f4a47c', gum: '#7c7480', belly: { c: ['#c8b478', '#d4ccb0', '#a88430'], mix: 'marble', flake: '#f8f0d0', density: 0.25 }, arm: '#a49ca4', bump: '#6c5434' } },
  ],
  // --- Artkey: Ursa
  kf7c0e0f9: [
    { name: 'EVA-01', art: 'ursabranches', finish: { body: '#34323a', band: '#74409c', cup: '#74409c', pad: '#4cb45c', tuft: '#38363e', ear: '#38363e', lens: { c: '#a02c34' }, muzzle: '#d8d0c0', nose: '#2c2a30', comb: '#f0881c' } },
    { name: 'Skog-Reboot', art: 'ursaskog', finish: { body: '#e8e6e8', band: '#4c6cb8', cup: '#4c6cb8', pad: '#e8402c', tuft: '#a4a6ac', ear: '#f0482c', lens: { c: '#30343c', flake: '#d4e0f0', density: 0.05 }, patch: '#f4806c', muzzle: '#f4f2f2', nose: '#f0442c', claw: '#b4b8c0', comb: '#4060a8' } },
    { name: 'Spectrum', finish: { body: '#b43044', band: '#6c3c98', cup: '#1c7c4c', pad: '#b83444', tuft: { c: ['#f0b428', '#e8502c'], mix: 'marble' }, ear: '#e8402c', lens: { c: ['#2c78b8', '#d4eaf8', '#1c5490', '#7cc0e8'], mix: 'bands', axis: 'z', scale: 4 }, patch: '#f49428', muzzle: '#e8b434', nose: '#1c9c5c', claw: '#ecc43c', comb: '#74409c' } },
    { name: 'Cyberpunk', finish: { body: '#8074d4', band: '#28262c', cup: '#28262c', pad: '#e42c6c', tuft: '#7c70d8', ear: '#e0387c', lens: { c: ['#a42c98', '#5c1c5c', '#c84cb8', '#7c2478'], mix: 'marble', scale: 2.6, flake: '#f4c8f4', density: 0.07 }, patch: '#cc2c74', muzzle: '#ece8f0', nose: '#f03460', claw: '#d8d8ec', comb: '#a02ca0' } },
    { name: 'Matcha Mocha', finish: { body: '#a4d85c', band: '#6c3420', cup: '#6c3420', pad: '#b8dc7c', tuft: '#a8dc64', ear: '#a8dc64', lens: { c: ['#6c8c34', '#4c3018', '#94b850', '#5c5c20'], mix: 'marble', scale: 2.6, clear: 0.2 }, muzzle: '#eef0dc', nose: '#844028', claw: '#c4e48c', comb: '#74402c' } },
  ],
  // --- Artkey: Feather'born
  kb30bbca: [
    { name: 'Amerigo', art: 'nestflag', finish: { body: '#28406c', coil: '#f0ecec', rim: '#f0ecec', inner: '#28406c', bird: '#28406c', breast: '#f0ecec', beak: '#e03034', egg: '#f0ecec', bloom: '#4c78a8', berry: '#d83038' } },
    { name: 'Crossbill', finish: { body: '#5c5c64', coil: '#f07c5c', rim: '#b8b4b8', inner: '#64606c', bird: '#ec6c64', breast: '#f8b4a8', beak: '#f4a840', egg: { c: '#989a94', flake: '#c8e8d0', density: 0.3 }, bloom: '#f4c494', berry: '#f49c5c' } },
    { name: 'Sunrise', art: 'nestspeckle', finish: { body: '#302c30', coil: '#f47c30', rim: '#f8e0a4', inner: '#f0ac70', bird: '#f47838', breast: '#f4ece8', beak: '#ec5424', egg: '#f8dca0', bloom: '#ece4c0', berry: '#f4a050' } },
    { name: 'Chocomint', finish: { body: '#2c5454', coil: '#54d0c4', rim: '#f0dcd0', inner: '#c08064', bird: '#64ccac', breast: '#dca488', beak: '#2c4c4c', egg: { c: ['#e4b49c', '#8cdccc'], mix: 'fade', axis: 'z' }, bloom: '#58c4b4', berry: '#d8987c' } },
    { name: 'Finer Things', finish: { body: '#74c4d4', coil: '#94d8e4', rim: '#e8f4f8', inner: '#2464a4', bird: '#e8ecf4', breast: '#e4e4ee', beak: '#a8803c', egg: '#34b4d0', bloom: '#64ac38', berry: '#4c9434' } },
  ],
  // --- Artkey: Screamson
  k1200f8b3: [
    { name: 'Buzzkill', art: 'screampolice', finish: { body: '#5c6878', pack: '#2c3854', strap: '#3c4450', button: '#5c6878', face: '#ecc8a0', hair: '#6c3428', tape: '#f0cc20', arm: '#6ca4dc', hand: '#ecc8a0', trousers: '#384866', foot: '#384866' } },
    { name: 'Suit&Tie', art: 'screamsuit', finish: { body: '#2c2c32', pack: '#2c2c32', strap: '#34343a', button: '#2c2c32', face: '#f0a478', hair: '#74342c', tape: '#2c2c34', arm: '#2e2e34', hand: '#f0a478', trousers: '#2a2a30' } },
    { name: 'Notika', art: 'screambasket', finish: { body: '#2ca0e0', pack: '#243c84', strap: '#243c84', button: '#f4e8d4', face: '#f8e4c8', hair: '#6c342c', tape: '#263474', arm: '#f8e8d0', trousers: '#2ca0e0', foot: '#f4e4cc' } },
    { name: 'The Beach', art: 'screambeach', finish: { body: '#f4f0ec', pack: '#f88434', strap: '#f88434', button: '#f4f0ec', face: '#b06c44', hair: '#fcc020', tape: '#f41c98', arm: '#b46c44', trousers: '#3cc8a8', foot: '#b06c44' } },
    { name: 'Punchan', art: 'screampunch', finish: { body: '#f4ece0', pack: '#f0ead8', strap: '#f4ece0', button: '#2c2c30', face: '#e8a868', tape: '#c42434', arm: '#f0b424', hand: '#b82430', trousers: '#f4b828', foot: '#c42c34' } },
  ],
  // --- Artkey: Gift Caps
  kbd772248: [
    { name: 'Red/Pink Photo Credit: Venichee', finish: { body: { c: '#cc1c24', flake: '#f49050', density: 0.06 }, ribbon: '#ecb0b0', tag: '#a8a4a4' } },
    { name: 'Gold/Blue Photo Credit: LightningXI', finish: { body: '#d0b478', ribbon: '#2c449c', tag: '#ecd020' } },
    { name: 'Red/Green Photo Credit: Kimschulz', finish: { body: { c: ['#e43c3c', '#d42850', '#ec5838'], mix: 'marble' }, ribbon: '#5cb82c', tag: '#f0eeee' } },
    { name: 'Green/Pink Photo Credit: DarthTater', finish: { body: { c: '#1c8440', clear: 0.35 }, ribbon: '#f4bca0', tag: '#b46c28' } },
    { name: 'Yellow/Brown Photo Credit: Telfire', finish: { body: { c: '#f0cc3c', flake: '#fff0a0', density: 0.1 }, ribbon: { c: '#74402c', flake: '#d89460', density: 0.12 }, tag: '#f4d858' } },
  ],

  // --- Nightcaps: Grim Cloves
  kb968954e: [
    { name: 'Rotten Ice', finish: { body: clear('#8c8a94', 0.5), skull: { c: '#dcdae0', flake: '#ffffff', density: 0.08 }, gap: '#34323c', low: clear('#5c5a64', 0.4), neck: clear('#b4b2ba', 0.4) } },
    { name: 'Lake Erie', finish: { body: clear('#4c9cbc', 0.4), skull: { c: ['#e8743c', '#e8743c', '#ec8c54', '#ece4dc', '#dce4e4', '#8cc8e0'], mix: 'fade', axis: 'z' }, gap: '#16181f', low: clear('#8c96a0', 0.6), neck: clear('#4cb8e0', 0.4) } },
    { name: 'Bog Witch', finish: { body: clear('#3c7c48', 0.4), skull: { c: ['#5c9c5c', '#3c7c44'], mix: 'marble', flake: '#a4d494', density: 0.15 }, eye: '#1c3454', glint: { c: '#38c8c0', flake: '#f4d040', density: 0.4 }, gap: '#1c4c28', low: clear('#2c6838', 0.4), neck: clear('#6cac74', 0.4) } },
    { name: 'Humperdinck’s Velvet Cloak', finish: { body: clear('#6c6468', 0.4), skull: { c: '#b8b4b0', flake: '#a49cf0', density: 0.14 }, eye: '#a4602c', glint: '#d08c44', gap: '#3c3838', low: clear('#9c1c5c', 0.4), neck: clear('#b0a4a4', 0.4) } },
    { name: 'Grumpy Pumpkin', art: 'grimpumpkin', finish: { body: clear('#e07830', 0.3), skull: { c: '#ee8430', flake: '#ffcc60', density: 0.25 }, gap: '#241814', low: '#2c1c16', neck: clear('#d4a084', 0.4) } },
  ],
  // --- Nightcaps: Eggface v1
  k9b0940bf: [
    { name: 'Milk', finish: { body: '#dfe6da', eye: '#f49cc8' } },
    { name: 'Nameless King', finish: { body: metal('#8c6c34'), eye: '#5c9850' } },
    { name: 'Snackman', art: 'eggsnackman', finish: { body: '#2a2829', eye: '#e8542c' } },
    { name: '420 No-Scope', finish: { body: '#6cb82c', eye: '#8c2438' } },
    { name: 'PoW', finish: { body: '#50285c', eye: '#f4f0f6' } },
  ],
  // --- Nightcaps: Dreaming Clown Eggface. The artwork brings its own face, so the painted one takes the body's colour.
  kf50edd73: [
    { name: 'The Clown with the Tear-Away Face 3', art: 'eggtearaway', finish: { body: '#c8dcec', face: '#c8dcec', ink: '#c8dcec', lip: '#c8dcec', nose: '#dc1c30' } },
    { name: 'The Funny Bone (Coco Fundraiser) 08', art: 'eggfunnyheart', finish: { body: '#8c8888', face: '#8c8888', ink: '#8c8888', lip: '#8c8888', nose: '#b41424' } },
    { name: 'The Funny Bone (Coco Fundraiser) 07', art: 'eggfunnystar', finish: { body: '#a09c98', face: '#a09c98', ink: '#a09c98', lip: '#a09c98', nose: '#d42028' } },
    { name: 'The Revelers 3', art: 'eggrevelstar', finish: { body: '#d47cb0', face: '#d47cb0', ink: '#d47cb0', lip: '#d47cb0', nose: '#b81828' } },
    { name: 'The Revelers 5', art: 'eggrevelsad', finish: { body: marble('#1c7484', '#2c5ca4', '#4ca46c'), face: marble('#1c7484', '#2c5ca4', '#4ca46c'), ink: marble('#1c7484', '#2c5ca4', '#4ca46c'), lip: marble('#1c7484', '#2c5ca4', '#4ca46c'), nose: '#a81824' } },
  ],
  // --- Nightcaps: Gelatinous V2
  k1424d08d: [
    { name: 'Silver Tear', finish: { body: metal('#9cb4c8') } },
    { name: 'Poison Grease', finish: { body: { c: '#84d418', clear: 0.5, flake: '#e4f490', density: 0.08 } } },
    { name: 'Event Horizon', art: 'gelhorizon', finish: { body: '#ece6dc' } },
    { name: 'Dream Ooze', art: 'gelooze', finish: { body: '#6c48cc' } },
    { name: 'Queen of Slime', finish: { body: { c: ['#7c6424', '#845c24', '#8c5424', '#ac4030', '#cc3c4c', '#d8485c'], mix: 'fade', axis: 'z', clear: 0.3, flake: '#8cbc8c', density: 0.06 }, dish: clear('#d03c50', 0.3), dent: { c: ['#7c5c24', '#8c5424', '#a4442c'], mix: 'fade', axis: 'z', clear: 0.3, flake: '#a4d0a0', density: 0.1 } } },
  ],
  // --- Nightcaps: Bigu
  kc6689d67: [
    { name: 'Brine Hammer', finish: { body: fade('z', '#8c7454', '#8c7454', '#84705c', '#5c6068', '#40546c', '#3c5068'), tip: '#d0ccc8', fin: '#4c7084', eye: { c: '#1c9cc4', flake: '#6cf0e4', density: 0.3 }, rim: '#c0a88c' } },
    { name: 'Makes You Stranger', art: 'bigustranger', finish: { body: '#ece8e4', fin: '#8cdc94', eye: '#1c1a1e', mouth: '#1c1a1e', rim: '#c02030' } },
    { name: 'Concussion', art: 'biguconcussion', finish: { body: '#242326', eye: '#f0e8d8' } },
    { name: 'You Can’t Do That On Television', art: 'bigutelevision', finish: { body: '#54409c', eye: '#bce04c' } },
    { name: 'Snowfyre (Bigu set)', finish: { body: '#dcdad8', eye: { c: '#e8d0c0', flake: '#f0a838', density: 0.4 }, mouth: '#6c6866' } },
  ],
  // --- Nightcaps: Skeletal Numbskull
  ka81cc950: [
    { name: 'Blacklight', art: 'numbblacklight', finish: { body: '#28262a', rim: '#4c484c', lens: '#1c1b1e', iris: '#e8e6e4', pupil: '#1c1b1e', nose: '#b0a8a0' } },
    { name: 'Quickling', finish: { body: { c: ['#1c3444', '#2c5464', '#5c7464'], mix: 'marble', flake: '#9cc4b4', density: 0.2 }, jaw: { c: '#24303c', flake: '#d060d0', density: 0.25 }, rim: '#3c5c6c', lens: '#10181c', iris: '#0c8c3c', pupil: '#3ce068', nose: '#0f1216' } },
    { name: 'Area 51 B', art: 'numbarea', finish: { body: '#2c2a30', rim: '#54484c', lens: '#122420', iris: { c: '#187848', flake: '#a4f060', density: 0.35 } } },
    { name: 'Muertos', art: 'numbmuertos', finish: { body: marble('#e0dcd4', '#ece8e0', '#4c484a'), rim: '#232126', lens: '#19181c', nose: '#19181c' } },
    { name: 'Urban Decay Viaduct B', finish: { body: marble('#e8765c', '#f08c6c', '#2c2430', '#e8765c'), jaw: marble('#8c78cc', '#a48cd0', '#3c3044'), rim: '#e08068', lens: '#5ca4bc', iris: '#e4a83c' } },
  ],
  // --- Nightcaps: Witchblank
  kcf062321: [
    { name: 'Aetherskull', art: 'witchaether', finish: { body: '#2a282c', edge: '#8c888c', glass: '#17161a', skull: { c: ['#3c3084', '#4c44a4', '#2c2458'], mix: 'marble', flake: '#9c8cf0', density: 0.2 }, eye: '#f4f0ec', nose: '#5448a0' } },
    { name: 'Betta', art: 'witchbetta', finish: { body: clear('#3c3a40', 0.3), edge: '#a09ca0', glass: '#151418', skull: metal('#a8a4a4'), eye: '#4c94d8', nose: '#d8d4d0' } },
    { name: 'Cerulean Siren', art: 'witchsiren', finish: { body: clear('#143c7c', 0.3), edge: '#6cacd8', glass: '#0c1c34', skull: { c: '#2c94b4', flake: '#a4f0e8', density: 0.3 }, eye: '#4c9cf0', nose: '#8cdce0' } },
    { name: 'Quercus Ignotum', art: 'witchquercus', finish: { body: marble('#2a2224', '#3c2454', '#242022'), edge: '#94786c', glass: '#171214', skull: metal('#b06c44'), eye: '#e0b428', nose: '#d08c64' } },
    { name: 'Green Leshen', art: 'witchleshen', finish: { body: '#16201f', edge: '#6c8484', glass: '#0f1518', skull: { c: '#34547c', flake: '#8cc4dc', density: 0.3 }, eye: '#7cd44c', nose: '#94a8b8' } },
  ],
  // --- Nightcaps: Bombking v1
  k50e03f84: [
    { name: 'OG', finish: { body: '#dc3c24', brow: { c: ['#dc3420', '#ec5c34'], mix: 'marble' }, maw: '#a81c18', tooth: '#e8c040', eye: '#e8a030' } },
    { name: 'Army Green', finish: { body: fade('z', '#6c8440', '#6c8448', '#64805c', '#5c7464'), brow: '#5c7450', maw: '#54685c', tooth: '#b8c4bc', eye: '#a8b8ac' } },
    { name: 'Rust', finish: { body: fade('z', '#6c4840', '#6c5450', '#706460'), brow: { c: ['#7c3c34', '#94503c', '#a86c4c'], mix: 'marble' }, maw: '#544c4c', tooth: '#a8a4a4', eye: '#8c4c3c' } },
    { name: 'Meteor', finish: { body: '#747278', brow: { c: ['#6c4c94', '#7c60a4'], mix: 'marble' }, maw: '#504e54', tooth: '#b8b6bc', eye: '#8c78a4' } },
    { name: 'Irradiated Grape', finish: { body: '#9080d8', maw: '#6c54bc', tooth: '#c0b8f0', eye: '#b8acec' } },
  ],
  // --- Resin Party: Birdman
  kc2c2fed7: [
    { name: 'Amethyst', finish: { body: { c: '#7058bc', matte: true, flake: '#a08ce8', density: 0.09 } } },
    { name: 'Man Pyabba', finish: { body: { c: '#58ac80', matte: true, flake: '#a4e0bc', density: 0.09 } } },
    { name: 'America - America', art: 'birdamerica', finish: { body: { c: '#1c54d0', matte: true } } },
    { name: 'Copper (Patinated)', finish: { body: { c: ['#94705c', '#7c5848', '#8c6854', '#84604f', '#3c7c80'], mix: 'marble', scale: 1.6 } } },
    { name: 'Dummy Gummy', finish: { body: { c: ['#c8dc3c', '#e8c43c', '#e89c34', '#e0502c', '#dc3428', '#dc3428'], mix: 'fade', axis: 'y', matte: true, flake: '#fce48c', density: 0.12 } } },
  ],
  // --- Resin Party: Marturin (the turtle)
  k59d00182: [
    { name: 'Agave', finish: { body: '#8cb4dc', eye: '#7ca4cc', groove: '#5c84b0' } },
    { name: 'Pink Nightmare', finish: { body: { c: '#dc4c94', flake: '#fcb4d8', density: 0.1 }, eye: '#6484cc' } },
    { name: 'Prototype', finish: { body: { c: '#208868', flake: '#7ce0a4', density: 0.1 }, eye: '#141c1a', groove: '#0f3c30' } },
    { name: 'Full Collapse', art: 'turtlecollapse', finish: { body: '#e0dccf', eye: '#9c988e', groove: '#242222', shell: '#6c6862' } },
    { name: 'Icebreakers', finish: { body: { c: '#dcd4d0', flake: '#ffffff', density: 0.09 }, eye: '#4c88bc', shell: '#7cacd0' } },
  ],

  // --- Resin Party: Gripsters
  k233ae628: [
    { name: 'Amethyst', finish: { body: '#7a62d0' } },
    { name: 'Man Pyabba', finish: { body: '#34b46c' } },
    { name: 'Dummy Gummy', art: 'gripstergummy', finish: { body: '#ecca30' } },
    { name: 'Game Boy Grey', finish: { body: '#c6b8a2' } },
    { name: 'Cinnabar', finish: { body: '#d0203c' } },
  ],
  // --- Resin Party: Wilson v1
  k6adcb3c6: [
    { name: 'OG', finish: { body: '#f0eeec', hand: '#d8182c', eye: '#f26a74', mouth: '#f49aa0' } },
    { name: 'Rainbow Connection', art: 'wilsonrainbow', finish: { body: clear('#ccd2d6', 0.4), hand: '#48a8a8', eye: '#d0dce0', mouth: '#ece8b0' } },
    { name: 'Sap Green', finish: { body: clear('#b4d0c8', 0.4), hand: flaked('#20a878', '#6cd4a8', 0.08), eye: '#c0ecdc', mouth: '#ccf0e0' } },
    { name: 'Permanent Mauve', finish: { body: clear('#d0ccd8', 0.4), hand: flaked('#7c3cd0', '#b088ec', 0.08), eye: '#dccaf6', mouth: '#e6d8f8' } },
    { name: 'Plum', finish: { body: '#683c80', hand: '#ece2ac', eye: '#cdbf86', mouth: '#4a2a62' } },
  ],
  // --- Resin Party: Nope.
  kab6fbe8b: [
    { name: 'TWCKM’24', finish: { body: '#8edce6', ink: '#d8203c' } },
    { name: 'Hocus Pocus', finish: { body: fade('z', '#5c2c70', '#2c2830', '#2a2628', '#2a2628', '#2a2628'), ink: '#e8f0f4' } },
    { name: 'Pachuca Sunrise', finish: { body: fade('z', '#f2c064', '#f0a850', '#ec8c4c', '#e06c44'), ink: '#b01c1c' } },
    { name: 'Copper', finish: { body: metal('#c48468'), ink: '#2c1c1a' } },
    { name: 'Party Man', finish: { body: flaked('#8a40bc', '#a864d4', 0.2), ink: '#f0e8f4' } },
  ],
  // --- Resin Party: Scoops
  k3aa2b49c: [
    { name: 'Lemon', finish: { body: scoopsSatin('#f8ee98'), rim: scoopsSatin(['#f8ee98', '#f8ee98', '#f8f2c4', '#f8f6f4', '#f8f6f4']), scoop: scoopsSatin('#f8ee98'), edge: scoopsSatin('#f8f4d0') } },
    { name: 'Grasshopper', finish: { body: scoopsSatin('#98d0d0'), rim: scoopsSatin(['#98d0d0', '#98d0d0', '#c4e2e0', '#f6f8f4', '#f6f8f4']), scoop: scoopsSatin('#98dcd4'), edge: scoopsSatin('#c8eae4') } },
    { name: 'Strawberry', finish: { body: scoopsSatin('#f094b2'), rim: scoopsSatin(['#f094b2', '#f094b2', '#f4c4d0', '#faf4f4', '#faf4f4']), scoop: scoopsSatin('#fab4c6'), edge: scoopsSatin('#fad6de') } },
    { name: 'Party Parrot', art: 'scoopsparrot', finish: { body: scoopsSatin('#fc8cd4'), rim: scoopsSatin(['#fc8cd4', '#fc8cd4', '#fc8cd4', '#f8a878', '#fce050']), scoop: scoopsSatin('#ec78e0'), edge: scoopsSatin('#f07cd4') } },
    { name: 'Glitterati', art: 'scoopsswirl', finish: { body: { c: '#f0bcde', flake: '#fbf4fb', density: 0.16 }, rim: '#f8a4d0', scoop: { c: '#c874a8', flake: '#ecd8ec', density: 0.3 }, edge: '#f49ccc' } },
  ],
  // --- Resin Party: Podling
  k3783d657: [
    { name: 'Chowder', finish: { body: '#9478f8', gap: '#6448c8' } },
    { name: '2% Milk', finish: { body: '#78bcc4', gap: '#3c747c', eye: '#8c9890' } },
    { name: 'Fruit Punch', finish: { body: '#f84470', gap: '#b41c44' } },
    { name: 'Godspeed', art: 'podlingpatina', finish: { body: '#3460b4', eye: '#5cc0f4', lip: '#c4b888', gap: '#1c3468' } },
    { name: 'Sweet Tooth', finish: { body: '#ffcc54', gap: '#cc8c28' } },
  ],
  // --- Resin Party: Puffkey
  k9acc7468: [
    { name: 'Proto', finish: { body: '#c4aae4' } },
    { name: 'Cosmos', finish: { body: { c: '#453c48', flake: '#8c7c8c', density: 0.1 } } },
    { name: 'Cold-Cast Copper (MX)', finish: { body: metal('#c88c74') } },
    { name: 'Diamond Jack', finish: { body: '#2098a8' } },
    { name: 'Idol', finish: { body: metal('#dcb850') } },
  ],
  // --- Nubbinator: Scully
  kbbb4c645: [
    { name: 'Ocean Blue', finish: { body: clear('#1c54cc', 0.5), skull: '#e4ca90', gap: '#8c7448' } },
    { name: 'Emily Blunt', finish: { body: clear('#c48474', 0.3), skull: '#262a30', gap: '#121418', socket: '#d49484' } },
    { name: 'Heavy Water', finish: { body: clear('#28607c', 0.4), skull: '#dce89c', gap: '#98a458' } },
    { name: 'Rustic Badass', finish: { body: clear('#4c4058', 0.3), skull: '#ec7cc0', gap: '#a04484' } },
    { name: 'Slime Green', finish: { body: clear('#30b438', 0.5), skull: '#c0ec9c', gap: '#78b458' } },
  ],
  // --- Nubbinator: Andre the Fly
  k1dcb92: [
    { name: 'Blood Red', finish: { body: '#e8202a', gap: '#8c1018' } },
    { name: 'Bone White', finish: { body: '#f0e2b0', gap: '#a48c58' } },
    { name: 'Purplesaurus Rex', finish: { body: '#a05cac', gap: '#54285e' } },
    { name: 'Emily Blunt', finish: { body: clear('#bc7c6c', 0.25), eye: '#1c2c34', tooth: '#20343c', gap: '#4c2c2a' } },
    { name: 'Slime Green', finish: { body: clear('#2cac4c', 0.5), eye: '#cce8b4', gap: '#187030' } },
  ],
  // --- Nubbinator: Ba'man
  k862a2b7: [
    { name: 'Ocean Blue', finish: { body: clear('#1c58c8', 0.5), tooth: '#e8c890', lip: '#90a8a0', eye: '#e8dcb4', gap: '#1c48a0' } },
    { name: 'Emily Blunt', finish: { body: clear('#cc8c78', 0.3), tooth: '#20242a', gap: '#b87464' } },
    { name: 'Bubble Blast', finish: { body: '#e06c74', gap: '#a83c48' } },
    { name: 'Presidential', finish: { body: clear('#1860a4', 0.3), tooth: '#cc1c28', lip: '#eceef0', eye: '#f0ece4', gap: '#124880' } },
    { name: 'Rustic Badass', finish: { body: clear('#54485c', 0.35), tooth: '#ec7cc4', gap: '#2c2434' } },
  ],
  // --- Nubbinator: Hard Knock Waz
  k93f884af: [
    { name: 'Orangesicle', finish: { body: '#f89c4c', gap: '#c06a24' } },
    { name: 'Traffic Cone Orange', finish: { body: '#f44424', gap: '#b02810' } },
    { name: 'Banana Yellow', finish: { body: '#fcd424', gap: '#c89810' } },
    { name: 'Turquoise', finish: { body: '#18a076', gap: '#0e6448' } },
    { name: 'Miami Magenta', finish: { body: '#f05cc0', gap: '#b03488' } },
  ],
  // --- Nubbinator: Derp Caps v2
  k532a5cfb: [
    { name: 'Green', finish: { body: '#28a86a', gap: '#187a4c' } },
    { name: 'Pink', finish: { body: '#e06cc8', gap: '#ac449c' } },
    { name: 'Dark Grey', finish: { body: '#58595c', gap: '#303234' } },
    { name: 'Yellow/Pink', art: 'derpsplash', finish: { body: '#f8d498', tooth: '#f8ec9c', gap: '#d88c60' } },
    { name: 'Dark Yellow', finish: { body: '#fcbc24', gap: '#d08c14' } },
  ],

  // --- Nubbinator: Trooper Cap
  k3f32b090: [
    { name: 'Hack Orange', finish: { body: '#e44420', helmet: '#e8431f', visor: '#8c1c10' } },
    { name: 'Goldenrod', finish: { body: '#e0ac34', helmet: '#e8b834', visor: '#8c5c10' } },
    { name: 'Candy Corn v2', art: 'troopercandy', finish: { body: '#ecb424', helmet: '#eef0f2', visor: '#7c8494' } },
    { name: 'Fiery Owl Nebula', finish: { body: { c: ['#1c5474', '#38406c', '#24405c'], mix: 'marble', clear: 0.35, flake: '#6c9cc0', density: 0.08 }, helmet: flaked('#a8342c', '#d8644c', 0.12), visor: '#5c1a20' } },
    { name: 'Jellyfish Nebula', finish: { body: { c: ['#0f5c74', '#15486c', '#127c74'], mix: 'marble', clear: 0.4 }, helmet: flaked('#3c7ca4', '#78b0d0', 0.14), visor: '#1c4060' } },
  ],
  // --- Nubbinator: Yag Dur
  kd2b57b32: [
    { name: 'Gaia', finish: { body: { c: ['#4c8034', '#5c8438', '#9c5430', '#94402c'], mix: 'fade', axis: 'x', metal: true }, crack: '#2c3018', eye: '#ec2c74' } },
    { name: 'Manaus', finish: { body: metal('#a04a2c'), crack: '#54241a', eye: '#a8dce4' } },
    { name: 'Bowie', art: 'yaghole', finish: { body: { c: ['#4094a0', '#44984c', '#44984c', '#5c8c48', '#a85444'], mix: 'fade', axis: 'x', metal: true }, crack: '#1c4024', eye: '#2c6034' } },
    { name: 'Magdamn', art: 'yaghole', finish: { body: metal('#d42c5c'), crack: '#741430', eye: '#94203c' } },
    { name: 'Solis', art: 'yaghole', finish: { body: metal('#b4a024'), crack: '#5c5010', eye: '#7c6c14' } },
  ],
  // --- Nubbinator: Shadow Stalker
  k70665a1d: [
    { name: 'Styx', finish: { body: '#2a282e', face: '#98a4e0', nose: '#a878c8', eye: '#b0202c', tooth: '#d4dcf4', mouth: '#4c4470' } },
    { name: 'Elphaba', finish: { body: metal('#5c34b0'), face: '#7cd048', nose: '#30b828', eye: '#241c2c', tooth: '#dcf0a4', mouth: '#24542c' } },
    { name: 'Jove', finish: { body: '#1c3440', face: '#d8b844', nose: '#ecb414', eye: '#9c1c24', tooth: '#f4e8a8', mouth: '#5c4418' } },
    { name: 'Pontianak', finish: { body: '#cce0dc', face: '#bca4d0', nose: '#8c64b0', eye: '#d8882c', tooth: '#e8dcf0', mouth: '#745c94' } },
    { name: 'Grizelda', finish: { body: flaked('#74868a', '#a0b0b2', 0.12), face: '#8c4c98', nose: '#742c6c', eye: '#24944c', tooth: '#d4a8d8', mouth: '#401c4c' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Kaimurai
  k8de1327a: [
    { name: 'ePBT BeTheOne', art: 'kaimuraibetheone', finish: { body: '#24465c', disc: '#f0543a', horn: '#f0502e', antler: '#78c07c', bead: '#f0a868', leaf: '#a870b4', plate: '#f0ac70', face: '#f0d8b0', eye: '#a8283c', collar: '#ec4c2c', beast: '#eca060', orb: '#f07038', pad: '#e8a874', logo: '#e03c3c' } },
    { name: 'Analog Dreams', art: 'kaimuraianalog', finish: { body: '#3c9c9c', disc: '#94305c', horn: '#983460', antler: '#e098ac', bead: '#f0e090', leaf: '#e898b0', plate: '#44a09c', face: '#f4d8c0', eye: '#a82c50', collar: '#943058', beast: '#f0dc88', orb: '#983860', pad: '#f0e498', logo: '#8c2c58' } },
    { name: 'Laser', art: 'kaimurailaser', finish: { body: '#403c74', disc: '#d43058', horn: '#e8385c', antler: '#5cc4d4', leaf: '#5c5c9c', bead: '#60c0d0', plate: '#34305c', face: '#5cc0d0', eye: '#e0305c', collar: '#e43058', beast: '#4c5c94', orb: '#e03458', pad: '#302c58', logo: '#e43c60' } },
    { name: 'Aka Haiiro', art: 'kaimuraihaiiro', finish: { body: '#34343a', disc: flaked('#d43038', '#f4a48c', 0.2), horn: '#e8342c', antler: '#b0b0b6', bead: '#9c9ca4', leaf: '#94949e', plate: '#8c8c94', face: '#dcdce2', eye: '#e03830', collar: '#e8342c', beast: '#3c3c42', orb: flaked('#cc3438', '#f49c84', 0.2), pad: '#84848e', logo: flaked('#d83840', '#f4a48c', 0.2) } },
    { name: 'Panels', art: 'kaimuraipanels', finish: { body: '#2450a4', disc: '#ec3834', horn: '#ec3a30', antler: '#f08c2c', bead: '#f4bc30', leaf: '#2878b8', plate: '#24949c', face: '#f4b838', eye: '#2c4ca0', collar: '#ec3834', beast: '#2c5cac', orb: '#ec6430', pad: '#2454a0', logo: '#ec3c34' } },
  ],
  // --- P.Craft Studio: A2_Limited Raffle: Shino
  ke1cbd7d0: [
    { name: 'Civilization', finish: { body: '#d4d4d6', helm: '#eaeaea', panel: '#e8a838', horn: metal('#e4a02c'), trim: '#eca83c', eye: '#f0bc50', rim: '#e49c2c', muzzle: '#eeeeee', teeth: '#dc9428', bar: '#ececec', knuckle: '#ecd8a8', collar: '#e4a030' } },
    { name: '9009', finish: { body: '#34343e', helm: '#a8a29c', panel: '#c4beb6', horn: '#e0587c', trim: '#3c9c74', eye: '#b83454', rim: '#3c946c', muzzle: '#eceae8', teeth: '#e06888', bar: '#e8e6e4', knuckle: '#40a078', collar: '#f0eeec' } },
    { name: 'Halloween 2023', finish: { body: '#34407c', helm: { c: ['#983c90', '#6c4494', '#3c4c94'], mix: 'fade', axis: 'y' }, panel: '#b04ca4', horn: '#ec3838', trim: '#ec3c40', eye: '#e8323c', rim: '#34448c', muzzle: '#80d4e8', teeth: '#4468a8', bar: '#84c8e4', knuckle: '#84408c', collar: '#3c4c94' } },
    { name: 'Copper', finish: { body: '#54302c', helm: '#7c4440', panel: '#ec7c5c', horn: '#5cc8dc', trim: '#60ccdc', eye: '#6cd0e0', rim: '#6c3834', muzzle: '#d06444', teeth: '#58c0d0', bar: '#d46848', knuckle: '#643832', collar: '#d8684a' } },
    { name: 'Mecha-01', finish: { body: '#2e2c34', helm: '#5c4884', panel: '#5ce43c', horn: '#e83c2c', trim: '#f08830', eye: '#f0a030', rim: '#544080', muzzle: '#58d844', teeth: '#d83838', bar: '#5c4888', knuckle: '#6c549c', collar: '#54d83c' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Geineko
  kc84f5fb3: [
    { name: 'Kabuki', art: 'geinekokabuki', finish: { body: '#1f3450', face: '#f0cc64', mask: '#ec9440', eye: '#f0546c', mark: '#22324e', bun: '#2c9ca4', lion: '#b83a50', flower: '#cc4458', ear: '#f4bc54', knot: '#34a4ac', ribbon: '#243854', paw: '#f0a44c', tag: '#b04054' } },
    { name: 'UnderGround', art: 'geinekounderground', finish: { body: '#2c2434', face: '#3cb8d0', mask: '#6c44b0', eye: '#d88440', mark: '#25222a', bun: '#28262c', lion: '#8c44c8', flower: '#d42ca4', ear: '#f0983c', knot: '#2a282e', ribbon: '#9040c0', paw: '#38b0c8', tag: '#6c44a8' } },
    { name: 'Maple', art: 'geinekomaple', finish: { body: '#2f6c8c', face: '#54acd0', eye: '#e44c38', mark: '#2c6c94', bun: '#e4e8ec', lion: '#eca438', flower: '#f0a434', ear: '#e44830', knot: '#e8ecf0', ribbon: '#3c94bc', paw: '#4ca4c8', tag: '#e0e6ea' } },
    { name: 'Mendy', art: 'geinekomendy', finish: { body: '#3c2c26', face: '#eab890', mask: '#e8b48c', eye: '#c47440', mark: '#2c2424', bun: '#28262a', lion: '#7c4430', flower: '#f8dcc8', ear: '#f0c4b0', knot: '#2c2a2e', ribbon: '#dce0e8', paw: '#e8b48c', tag: '#c8b8d8' } },
    { name: 'Indigo', finish: { body: '#1c2c4c', face: '#4c90c8', eye: '#f4f6fa', mark: '#1f3c74', bun: '#b8d4ec', lion: '#2058d0', flower: { c: ['#8ca8c8', '#25365c', '#a4bcd8'], mix: 'marble', scale: 5 }, ear: '#5ca0cc', knot: '#d4e4f0', ribbon: '#d0dff0', paw: '#2c5c9c', tag: '#5c98c4' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Don Pizzza
  kc0b5d34b: [
    { name: 'Scandi', art: 'donscandi', finish: { body: '#94523e', hat: '#94503c', band: '#f8d4e0', face: '#eef0f6', muzzle: '#d4d4e0', brow: '#2c2a30', eye: '#f0a838', cigar: '#8c4a38', ember: '#f0a840', collar: '#8c4838', spike: '#6ca4c4', ear: '#e4e4ea', ring: '#f0a840', pad: '#74b8bc' } },
    { name: 'Underground', art: 'donunderground', finish: { body: '#6c44b8', hat: '#38363e', band: '#a464f0', face: '#f49034', muzzle: '#e4b41c', brow: '#4c3478', eye: '#d8d824', cigar: '#3c3438', ember: '#ec8428', collar: '#2c2a30', spike: '#ec3c94', ear: '#e07018', ring: '#f03c98', pad: '#40bccc' } },
    { name: 'Picton - Limited Raffle', finish: { body: '#1c4c9c', hat: '#1c74cc', band: '#fc7c30', face: '#2c74c8', muzzle: '#1c70c8', brow: '#f07828', eye: '#f4f0ec', cigar: '#dcdce0', ember: '#f4f4f4', collar: '#ec6428', spike: '#1c70cc', ear: '#f4683c', ring: '#f0f0f0', pad: '#2c8cdc' } },
    { name: 'Greenie', finish: { body: '#2c5c34', hat: '#2c6c34', band: '#84c44c', face: '#f6f4e6', muzzle: '#dce0cc', brow: '#4c8c34', eye: '#dc4058', cigar: '#2c6434', ember: '#e44460', collar: '#38743c', spike: '#e4486c', ear: '#dc4058', ring: '#dc4058', pad: '#30683a' } },
    { name: 'Mictlan', art: 'donmictlan', finish: { body: '#6448b4', hat: '#2a2a34', band: '#9068e4', face: '#fc4ca4', muzzle: '#dcd4f0', brow: '#30a8c0', eye: '#f4b43c', cigar: '#e88c34', ember: '#f4a444', collar: '#28262e', spike: '#f0a03c', ear: '#f04898', ring: '#f0c848', pad: '#38bccc' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Tribe
  k3c96ef6a: [
    { name: 'Firefly - Limited Raffle', art: 'tribefirefly', finish: { body: '#26242a', feather: '#34b45c', quill: '#26242a', flag: '#b89cd8', crown: '#ec3090', skull: '#2a282e', socket: '#f0f4d0', tooth: '#ec3090', face: '#b494d8', hood: '#28262c', mini: '#d83ca8', tusk: '#b498d8', bead: '#ecf0dc' } },
    { name: 'Lava', art: 'tribelava', finish: { body: '#34343c', feather: '#4c4e5a', quill: '#c4c8d0', flag: '#d8dade', crown: '#e8c43c', skull: '#c43038', socket: '#1c1a1e', tooth: '#5c5e6c', face: '#dcdee2', hood: '#44454f', mini: '#44464f', tusk: '#d4d6dc', bead: '#e4c448' } },
    { name: 'Scandi', art: 'tribescandi', finish: { body: '#8c4c3c', feather: '#94523f', quill: '#e4bcd4', flag: '#5ca4cc', crown: '#f0a840', skull: '#8c4a3a', socket: '#2c1a1a', tooth: '#f4a83c', face: '#dce4ec', hood: '#dcb4d0', mini: '#90503e', tusk: '#94523f', bead: '#e8b4d0' } },
    { name: 'Norman', art: 'tribenorman', finish: { body: '#24344c', feather: '#5c6c8c', quill: '#2c3c58', flag: '#2c4460', crown: '#eceadc', skull: '#1f4a70', socket: '#141a24', tooth: '#4c5c78', face: '#dce4d4', hood: '#26405c', mini: '#2c3c58', tusk: '#ecead8', bead: '#dcdcd0' } },
    { name: 'Greenie', art: 'tribegreenie', finish: { body: '#38542c', feather: '#8cb43c', quill: '#dce4b4', flag: '#d83c50', crown: '#e04454', skull: '#4c8438', socket: '#1a2016', tooth: '#dc3c50', face: '#ecece0', hood: '#406c34', mini: '#8cb43c', tusk: '#d8344c', bead: '#4c7834' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Athen Sculli
  kc15a2ebd: [
    { name: 'Mictlan', art: 'scullimictlan', finish: { body: '#24222a', helm: '#24222a', visor: '#e8408c', blade: '#9450c0', skull: '#e4e0f0', eye: '#e03c80', jaw: '#38c0c8', fang: '#e8408c', wing: '#d84498', braid: '#f0a42c', plume: '#e44488', pad: '#6c44b0', rivet: '#f0a42c', skirt: '#f0b030' } },
    { name: 'Kanketsu', art: 'scullikanketsu', finish: { body: '#2c2e36', helm: '#ece6cc', visor: '#ece6cc', blade: '#30323a', skull: '#ece6cc', eye: '#2a2024', jaw: '#ece6cc', fang: '#b02830', wing: '#b02830', braid: '#a0222a', plume: '#b02830', pad: '#ece6cc', rivet: '#b02830', skirt: '#a0222a' } },
    { name: 'Kitsune', art: 'scullikitsune', finish: { body: '#24407c', helm: '#f0eaf0', visor: '#24407c', blade: '#24407c', skull: '#a4b0e8', eye: '#d02838', jaw: '#f0a8a4', wing: '#f0b0ac', braid: '#f0b0ac', plume: '#f0a8a4', pad: '#8ca4e0', rivet: '#24407c', skirt: '#f0b0ac' } },
    { name: 'Hyperfuse', art: 'scullihyper', finish: { body: '#5c5a62', helm: '#66646c', visor: '#40ccc0', skull: '#dcdadf', eye: '#7c4494', jaw: { c: '#7c4494', flake: '#c49cd4', density: 0.12 }, wing: { c: '#7c4494', flake: '#c49cd4', density: 0.12 }, braid: '#a8a6ae', plume: '#40ccc0', pad: '#40ccc0', rivet: '#7c4494', skirt: '#a8a6ae' } },
    { name: 'Aka Haiiro', art: 'scullihaiiro', finish: { body: '#26252a', helm: '#a8a8ae', visor: '#d82c2c', skull: '#e4e2e0', eye: '#e02424', jaw: '#d4d2d0', fang: '#d82c2c', wing: '#d4d4d6', braid: '#c0c0c4', plume: '#c42840', pad: '#d82c2c', rivet: '#ecebea', skirt: '#a8a8ae' } },
  ],
  // --- P.Craft Studio: Unlimited Store: Tanuki
  k764a6548: [
    { name: 'Independence', finish: { body: '#b02428', yoke: '#6c1c34', mane: '#ecc818', horn: '#781c38', crest: '#781c38', rim: '#781c38', gem: '#f4d410', brow: fade('y', '#d42c20', '#d42c20', '#ec701c', '#f4d010', '#f4d010', '#f4d010', '#f4d010', '#f4d010'), muzzle: '#d42c20', nose: '#9c1c24', eye: '#f0b81c', tusk: '#f8d80c', chin: '#c82824', beak: '#6c1c34' } },
    { name: 'Mictlan', finish: { body: '#2a2830', yoke: '#30bcd4', mane: '#7044b4', horn: '#f09c28', crest: '#f09430', rim: '#e8e6ee', gem: '#48a8b8', brow: fade('y', '#7044b4', '#8440b4', '#e42c74', '#f03070', '#f03070', '#f03070', '#f03070', '#f03070'), muzzle: '#6c44ac', nose: '#1e1c22', eye: '#e8e6ee', tusk: '#ec2c6c', chin: '#ecebee', beak: '#f0a028' } },
    { name: 'Scandi', finish: { body: '#8c4c30', yoke: '#ecb4c4', mane: '#5c5460', horn: '#78acd0', crest: '#78a8cc', rim: '#ecb8c0', gem: '#eca040', brow: '#94502f', muzzle: '#b4b0c4', nose: '#2a2830', eye: '#eca040', tusk: '#eca43c', chin: '#ecebec', beak: '#8c4c30' } },
    { name: 'UnderGround', finish: { body: '#5c3c94', yoke: '#26252c', mane: '#7444b0', horn: fade('y', '#ecc020', '#ecc020', '#ecc020', '#ecc020', '#ecb020', '#ec6c20', '#ec6c20', '#ec6c20'), crest: '#ecc420', rim: '#7c40b4', gem: '#e0602c', brow: fade('y', '#7c40b4', '#7c40b4', '#a848b8', '#ec60a0', '#ec60a0', '#ec60a0', '#ec60a0', '#ec60a0'), muzzle: '#2cb0c8', nose: '#26252c', eye: '#dc5c28', tusk: '#ec7424', chin: '#2cb0c8' } },
    { name: 'The Greenie', finish: { body: '#3c8c54', yoke: '#58ac5c', mane: '#ecebe4', horn: '#cc3c68', crest: '#cc3c68', rim: '#24644c', gem: '#e4e8e4', brow: fade('y', '#24644c', '#2c7450', '#6cb04c', '#a8cc50', '#a8cc50', '#a8cc50', '#a8cc50', '#a8cc50'), muzzle: '#f0efe8', nose: '#b4d85c', eye: '#e4e8e4', tusk: '#cc3464', chin: '#ecebe4', beak: '#9ccc48' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Master Rua Resculpt
  kf7338c4f: [
    { name: 'Eminence', finish: { body: '#2a2830', patch: '#6c5090', hair: '#38d840', knob: '#8c50c4', face: '#8c50c4', eye: '#fc9438', band: '#302e36', scroll: '#58dc58', beard: '#38d860', sleeve: '#6c5884', bar: '#8458b8', pipe: '#a88cc4' } },
    { name: 'UnderGround', art: 'ruaunder', finish: { body: '#25242b', patch: '#6440a8', hair: '#ec9420', knob: '#38b4cc', face: '#38b4cc', eye: '#f88c38', band: '#2c2a32', scroll: fade('y', '#8848c0', '#8848c0', '#a044b8', '#ec3c90', '#ec3c90', '#ec3c90', '#ec3c90', '#ec3c90'), beard: '#ecb420', sleeve: '#c42cb0', bar: '#8450bc', pipe: '#34323a' } },
    { name: 'Gladiator', finish: { body: '#2c343c', patch: '#2c7488', hair: '#f0ecc4', knob: '#c42c24', face: '#30809c', eye: '#f04c34', band: '#2888cc', scroll: '#38a0e4', helm: '#2c343c', beard: '#f0e8b8', sleeve: '#28708c', bar: '#30809c', pipe: '#3088ac' } },
    { name: 'OG', finish: { body: '#1c3c68', patch: '#849c64', hair: '#b8c08c', knob: '#c8b8a8', face: '#c8b8a8', eye: '#dcd8c0', band: '#1c3c68', scroll: '#a8bc64', beard: '#b4bc8c', sleeve: '#a4bc6c', bar: '#1c3c68', pipe: '#8c78cc' } },
    { name: 'Riptide', finish: { body: '#30343a', patch: '#40464c', hair: '#ecebe8', knob: '#148070', face: '#8c8a98', eye: '#e8504c', band: '#2c3036', scroll: '#f0efec', beard: '#f0efec', sleeve: '#28d0b4', bar: '#3a4046', pipe: '#94929e' } },
  ],
  // --- Frumpzkeys: Omen v1
  k571f8011: [
    { name: 'OG', finish: { body: '#211d20', gear: flaked('#bc3424', '#f07050', 0.25), hole: '#1a1618' } },
    { name: 'FROSTBITE', finish: { body: '#34363c', gear: '#e4e8ee', well: '#2c50a0', skull: '#ecebec' } },
    { name: 'NIGHTRUNNER', finish: { body: '#40309c', gear: '#26242a', well: '#40309c', skull: '#d4dc20', hole: '#6c7018' } },
    { name: 'TERMINAL', finish: { body: '#48464e', gear: '#50d81c', well: '#222126', skull: '#58dc20', hole: '#206c14' } },
    { name: 'CANDY CORN', finish: { body: '#f07818', gear: fade('y', '#f4c81c', '#f4c81c', '#f0e0a0'), well: '#f4a83c', skull: '#f4ece0', hole: '#e89060' } },
    { name: 'Pink Stardust', finish: { body: '#f2e4e0', gear: '#f6b4c8', well: '#f090b0', skull: flaked('#ee5c94', '#fcb0cc', 0.25), hole: '#d8487c' } },
  ],
  // --- Frumpzkeys: Cherry Blank v2
  k206ce6d5: [
    { name: 'DHARLEY QUINN', art: 'cherryquinn', finish: { body: '#e8e4e4' } },
    { name: 'FOURTH 2020', art: 'cherryfourth', finish: { body: '#a41c34', top: '#eceaee' } },
    { name: 'FALL JAM LEAF', finish: { body: '#ecebe4', top: '#1c8c30' } },
    { name: 'FALL JAM SUSHI', finish: { body: '#2468bc', top: '#ec8c94' } },
    { name: 'FALL JAM HORNET', finish: { body: '#232226', top: '#d8c41c' } },
  ],
  // --- Frumpzkeys: Leafkey v2
  k26e47205: [
    { name: 'Wake and Bake', finish: { body: clear('#b0a458', 0.3), block: '#b4a650', leaf: '#26241c' } },
    { name: 'Gold Rush', art: 'leafkeygold', finish: { body: clear('#c4c8cc', 0.5), block: '#222226', leaf: '#eeeef0' } },
    { name: 'Stoned in Vice City', finish: { body: { ...marble('#d0589c', '#d0589c', '#b85ca4', '#58a4ac'), clear: 0.4 }, block: flaked('#77747c', '#e0e0e4', 0.35), leaf: '#1c9c90' } },
    { name: 'Sunrise Rips', art: 'leafkeysunrise', finish: { body: clear('#68b8c4', 0.35), block: '#f0a070', leaf: '#74481c' } },
    { name: 'Starblast - Ink Splash', art: 'leafkeystar', finish: { body: clear('#f470b8', 0.4), block: '#b8dcc8', leaf: '#f4d010' } },
  ],
  // --- Frumpzkeys: Cherry Blank v4
  kc90f43e0: [
    { name: 'CANDY BUU', art: 'cherrybuu', finish: { body: { c: '#f0a4a0', flake: '#fce0dc', density: 0.08 } } },
    { name: 'CAPSULE CORP', art: 'cherrycapsule', finish: { body: '#2a262c', top: '#e4e4ea' } },
    { name: 'DBZ LOGO', art: 'cherryzee', finish: { body: clear('#f4a81c', 0.3) } },
    { name: 'RASPBERRY SKY', finish: { body: { c: ['#c42c54', '#d03c62', '#b8264c'], mix: 'marble', flake: '#f08ca4', density: 0.06 } } },
    { name: 'MIAMI BEACH BOD', seed: 7, finish: { body: { c: ['#0c8c8c', '#189c98', '#b4aca8', '#dca898'], mix: 'marble', scale: 0.55, flake: '#e8f0ec', density: 0.08 } } },
  ],
  // --- Frumpzkeys: Keychompa v1
  kf8afac0b: [
    { name: 'LUIGI', finish: { body: '#ecebea', fur: '#20ac24', spot: '#ecebe8', eye: '#147018' } },
    { name: 'YELLOW 1/1', finish: { body: '#a8a8b4', fur: '#f8dc08', spot: '#f8e440', eye: '#b89408' } },
    { name: 'RED', finish: { body: '#77767a', fur: '#a82c40', spot: '#6c2c38', eye: '#4c1420' } },
    { name: 'GHOSTY', art: 'chompaghost', finish: { body: '#242328', fur: '#f0efec', eye: '#b0aeac' } },
    { name: 'HYPERFUSE', finish: { body: '#2a282e', fur: '#3cccc0', spot: '#7c34b8', eye: '#1c7c78' } },
  ],
  // --- Frumpzkeys: Serenity v1
  k42170556: [
    { name: 'Blossom', finish: { body: clear('#e4ccd4', 0.5), block: flaked('#f084ac', '#d0f0e8', 0.22), sign: '#f4ecee' } },
    { name: 'Hyperpop', finish: { body: clear('#d8dcde', 0.5), block: flaked('#1cb4b8', '#8ce8e8', 0.2), sign: '#6c28ac' } },
    { name: 'Peace of Mind', finish: { body: clear('#ccccca', 0.5), block: '#bcac5c', sign: '#29272a' } },
    { name: 'Bumble', finish: { body: clear('#ccc8a8', 0.5), block: '#201f1e', sign: '#ecd824' } },
    { name: 'Pride', art: 'serenitypride', finish: { body: clear('#dcdcde', 0.5), block: clear('#ecebea', 0.3), sign: '#e8d41c' } },
  ],
  // --- Frumpzkeys: Leafkey v3
  k51e34293: [
    { name: 'Monochrome', art: 'leafkeydots', finish: { body: clear('#dcd8dc', 0.45), block: '#eae6ea', leaf: '#222024' } },
    { name: 'Terror', finish: { body: clear('#5c2ca8', 0.3), block: '#5024a0', leaf: '#7ccc18' } },
    { name: 'Snow-Shift', finish: { body: clear('#dce0e6', 0.45), block: { c: '#ccc8e0', flake: '#ecebf8', density: 0.15 }, leaf: '#1c78bc' } },
    { name: 'Blue-Shift', finish: { body: { c: '#308c98', clear: 0.35, flake: '#84d8d8', density: 0.12 }, block: flaked('#242858', '#7c84c8', 0.12), leaf: '#e4e4ec' } },
    { name: 'Lakers OG', art: 'leafkeylakers', finish: { body: clear('#f48c24', 0.3), leaf: '#5c1450' } },
  ],
  // --- Level caps: Harvester
  k32b2e0f2: [
    { name: 'Power Stance', art: 'harveststance', finish: { body: '#ecc81c', face: '#f0c8c8', jaw: '#b81c2c', lid: '#ecc420', eye: '#a81c28' } },
    { name: 'Dank Embrace', art: 'harvestdank', finish: { body: '#2a272a', face: '#8c84dc', lid: '#483c6c', eye: '#ec2824' } },
    { name: 'Hammerhead', finish: { body: fade('z', '#e8ecee', '#e8ecee', '#4c5a64', '#3c4a54', '#3c4a54'), face: '#c4dcec', jaw: '#e88c90', lid: '#c0909c', eye: '#221e24' } },
    { name: 'Beach Bum', art: 'harvestspots', finish: { body: '#b8288c', face: '#ecc0ac', jaw: '#d8a498', lid: '#d8b09c', eye: '#e8e4b0' } },
    { name: 'Starry Night', finish: { body: marble('#28387c', '#28387c', '#344890', '#202c64'), face: '#bcd8e4', lid: '#a8c4d8', eye: '#dcdca0' } },
  ],
  // --- Level caps: Level x Rubrehose: Loosquatch
  kecc3d950: [
    { name: 'BoR', finish: { body: '#34322f', pit: '#c42c48', fur: '#1c90b0', horn: '#242226', face: '#b8dcec', eye: '#f0dc14', glove: '#f0ece0' } },
    { name: 'RoB', finish: { body: '#34322f', pit: '#1c88a4', fur: '#d02c40', horn: '#242226', face: '#f4b8c0', eye: '#f0dc14', glove: '#f0ece0' } },
    { name: 'High Times', finish: { body: '#a8ae9c', pit: '#8cdc24', fur: '#1c7040', horn: '#22282c', face: '#f0eeec', eye: '#d82444', glove: '#2c3444' } },
    { name: 'Blurple', finish: { body: '#8c927c', pit: '#9c90e4', fur: '#2c3c9c', horn: '#22223a', face: '#f0eeec', eye: '#d82434', glove: '#28304c' } },
    { name: 'Sweet Cheeks', art: 'looscheeks', finish: { body: '#c02c40', pit: '#2c282c', fur: '#f09cac', horn: '#e0a434', face: '#b8a4d8', eye: '#ecdc50', glove: '#f0eeec', shoe: '#e0a434' } },
  ],

  // --- Level caps: N’yar
  k9a6540f6: [
    { name: 'Grave Digger', finish: { body: '#6c717a', cave: '#1c1c22', skull: BONE, jaw: '#7c7a7e', tooth: '#d8d4c8', gem: '#e8803a', bone: BONE, heap: '#b4b0ac' } },
    { name: 'Oh Geez: Urban Emerald', finish: { body: { c: '#12805e', clear: 0.3 }, cave: '#0c4a38', skull: WHITE, jaw: '#0f6a50', tooth: WHITE, gem: '#e8c81c', bone: '#a4c8b8', heap: '#a8a6aa' } },
    { name: 'Die-ami', finish: { body: '#38b4ec', cave: '#1c78a8', skull: '#26262c', jaw: '#38b4ec', tooth: '#f49cd4', gem: '#f49cd4', bone: '#38b4ec', heap: '#f49cd4' } },
    { name: 'Name Brand Pew', finish: { body: '#3a30b4', cave: '#16104a', skull: '#f23c68', tooth: '#f8587c', gem: '#a4f83c', bone: '#e83c78', heap: '#b8347c' } },
    { name: 'Tinged Terror', finish: { body: '#f0702c', cave: '#a8180c', skull: '#3a383e', jaw: '#f08840', tooth: '#55525a', gem: '#8a8c92', bone: '#f0702c', heap: '#46444a' }, art: 'nyartinged' },
  ],
  // --- Level caps: ‘Nati Bear
  ke12fcd2a: [
    { name: 'FNG', finish: { body: WHITE, hat: '#96202a', ear: '#2a282c', tri: '#e4cc48', band: '#e8b428', pupil: '#2c2820', muzzle: WHITE, nose: '#242226', mouth: '#8a5a62', tongue: '#eeb4c0' }, art: 'natipatch' },
    { name: '9009', finish: { body: '#a8a08a', hat: '#66907e', ear: '#7c9a86', inner: '#d49a88', tri: '#ec9c90', band: '#9cb8ac', pupil: '#4c4644', muzzle: '#bcae94', nose: '#d89088', mouth: '#6c4a42', tongue: '#e08a86' } },
    { name: 'Mordhau', finish: { body: '#2c2a2c', hat: metal('#4c5058'), ear: '#c89448', inner: '#f0c8c0', tri: metal('#5c6068'), band: '#ecdc94', muzzle: '#d09c50', nose: '#242226', mouth: '#8c3c40', tongue: '#f0a8b4' }, art: 'natimordhau' },
    { name: 'Hello Nati', finish: { body: WHITE, hat: '#b8d8ec', ear: '#f4ece8', inner: '#f0a0a0', tri: '#b0e0c4', band: '#f08c94', pupil: '#3c4840', muzzle: '#f6eee4', nose: '#eee094', mouth: '#a86a68', tongue: '#f0807c' }, art: 'natihello' },
    { name: 'Taro', finish: { body: '#524a78', hat: '#2c2838', ear: '#a8b83c', inner: '#5cb08c', tri: '#b4c03c', band: '#7c70b8', pupil: '#3cb078', muzzle: '#b0bc38', nose: '#44b078', mouth: '#2c4438', tongue: '#48b89c' } },
  ],
  // --- Level caps: Nice Kream
  k6821c0d7: [
    { name: 'Vibe Rant', finish: { body: '#ee2c70', cup: '#4c3490', pit: '#30206c', hand: '#f0c430', eye: '#a4d048', slit: '#2a2628', nose: '#a8a0a0' } },
    { name: 'Gregory', finish: { body: '#f8cc40', drip: '#f8cc40', low: '#f8cc40', cup: '#34343c', pit: '#1c1c22', hand: WHITE, eye: '#eef6fc', slit: '#4c9ce4', nose: '#242226' }, art: 'kreamgregory' },
    { name: 'Dipped', finish: { body: '#5a3028', low: '#f0e4cc', drip: '#4c2822', cup: '#f0c490', pit: '#cc9458', hand: '#f8e8d4', eye: '#2c1a18', slit: '#ecdc34', nose: '#3c201c' } },
    { name: 'Neapolitan', finish: { body: '#6a3a30', cup: '#a86c7c', pit: '#7c4858', hand: WHITE, eye: '#4cc834', slit: '#e8ec4c', nose: '#f4e02c' }, art: 'kreamneapolitan' },
    { name: 'Blue Alert', finish: { body: '#2c50c4', drip: '#2c4488', cup: '#dcdcd0', pit: '#a8a898', hand: '#3464d8', eye: '#203868', slit: '#b8d4ec', nose: '#3c70d8' } },
  ],
  // --- Level caps: Pantera
  k763c7b10: [
    { name: 'Gregory', finish: { body: '#eca02c', face: WHITE, eye: '#5c94c8', nose: '#26242a', gum: '#b02048', palate: metal('#b8a4b4'), tongue: '#e89cac', tooth: WHITE, lip: '#2c2a30' }, art: 'panteragregory' },
    { name: 'Familiar', finish: { body: '#46484c', face: '#4a4e52', eye: '#bcd42c', nose: '#34505c', gum: '#74566a', palate: metal('#a8a4ac'), tongue: '#e890a0', tooth: '#e4e8c0', lip: '#403c44' } },
    { name: 'Felix', finish: { body: '#3c3a3e', face: WHITE, eye: '#c4d468', nose: '#dc1c3c', gum: '#b41838', palate: '#7c2834', tongue: '#e02440', tooth: '#ece8e8', lip: '#3a383c' } },
    { name: 'Blue Alert', finish: { body: '#d4d4c0', face: '#e8e8d8', eye: '#3468b8', nose: '#284888', gum: '#2c5cb0', palate: '#2850a0', tongue: '#3470d0', tooth: '#f0f0e0', lip: '#dcdcc8' }, art: 'panterablue' },
    { name: 'Calico', finish: { body: '#f0e0c4', face: '#f4e6cc', eye: '#e8dc3c', nose: '#f0a090', gum: '#c06c78', palate: '#dc7880', tongue: '#f09498', tooth: '#f8eed8', lip: '#e89ca0' }, art: 'panteracalico' },
  ],
  // --- Level caps: Kobold Khan
  k4e2e8920: [
    { name: 'First Khan', finish: { body: '#e0922c', side: metal('#8c9cac'), face: '#dc9434', hair: '#e84c2c', brow: '#ecb848', muzzle: '#f0ece4', nose: '#6c9894', gum: '#1c5c6c', tooth: WHITE, beard: '#c4c8c8' }, art: 'koboldfirst' },
    { name: 'Bluntkhan', finish: { body: '#eca838', side: '#e8e4dc', face: WHITE, hair: '#d8b03c', brow: '#e03838', muzzle: '#f0ece0', nose: '#26242a', gum: '#a49cc0', tooth: '#e8e4f0', beard: '#dcb840' } },
    { name: 'Vermillion Heir', finish: { body: '#34844c', side: '#2c4038', face: '#a4a480', hair: '#34343a', brow: '#b4b48c', muzzle: '#b0b08c', nose: '#5ca08c', gum: '#2a2830', tooth: '#d4cce8', beard: '#a8a87c' } },
    { name: 'Cocogoat', finish: { body: '#4c7cd8', side: '#e03c2c', face: '#94c4e4', hair: '#8cbce0', brow: '#a8d4ec', muzzle: '#a0cce8', nose: '#3c70cc', gum: '#e44030', tooth: '#d0e8f4', beard: '#e8503c' }, art: 'koboldcoco' },
    { name: 'Beastbop', finish: { body: metal('#5c5a6c'), side: '#d49c2c', face: '#8c6444', hair: '#5434a8', brow: '#5434a8', muzzle: '#94684a', nose: '#d09ca4', gum: '#b088b0', tooth: '#d4c0dc', beard: '#e8b48c' } },
  ],
  // --- B.o.B Handcraft: Boxing Monkey
  k3f903465: [
    { name: 'H003', finish: { body: '#d4d8e0', glove: '#f88434', nose: '#f88434', tusk: '#dcdce0' } },
    { name: 'H009', finish: { body: '#3c9458', glove: '#94283c', nose: '#ece8e0' } },
    { name: 'H017', finish: { body: '#6440bc', glove: '#d4dce4', nose: '#eca484', eye: '#d42c3c', pupil: '#f0c428', tusk: '#c48c5c' } },
    { name: 'H014', finish: { body: '#f8d014', glove: '#3c8ce0', nose: '#f0d0c4', tusk: '#c0bcdc' } },
    { name: 'H005', finish: { body: '#38383c', glove: '#a48cc8', nose: '#e4dce8', tusk: '#d8d4e0' } },
  ],
  // --- B.o.B Handcraft: Weezing
  kfa320786: [
    { name: 'OG', finish: { body: '#8464ac', mark: '#ece8f4', hole: '#3c2c58' } },
    { name: 'W005 Pikachu', finish: { body: '#f4c428', mark: WHITE, hole: '#8c6018' }, art: 'weezingpika' },
    { name: 'W003 EVA-01', finish: { body: '#8c34ec', mark: '#4c9c2c', hole: '#3c1470' } },
    { name: 'W008', finish: { body: '#dcd8d4', mark: '#34383f', hole: '#4c4440', eye: '#c4bcb0', tooth: '#e8e4dc' } },
    { name: 'W012', finish: { body: '#24986c', mark: '#d8ece8', hole: '#0c4c38', eye: '#d42c50', tooth: '#e4f0ec' } },
  ],
  // --- B.o.B Handcraft: Yasha
  kd945c271: [
    { name: 'Murasakino/Takoizu', finish: { body: '#84e0cc', face: '#5c38a0', horn: '#6c44b0', knife: WHITE } },
    { name: 'Aka/Transparent', finish: { body: { c: '#98908a', clear: 0.35 }, face: '#e0282c', horn: '#e0282c', knife: '#3c3a3c' } },
    { name: 'Y001', finish: { body: '#b0b0ac', face: '#f0ead0', horn: '#302e32', knife: '#363438', eye: '#e42c50', tooth: '#f4f0e0' } },
    { name: 'Y002', finish: { body: '#5c9cc0', face: '#5c9cc4', horn: '#6cacc8', knife: '#f47cc0', eye: '#f060b0', tooth: '#a8d0e0' } },
    { name: 'Kuro/Gorudo', finish: { body: '#4a484a', face: '#3a383a', horn: metal('#d0a850'), knife: '#e0343c', eye: '#4c9c4c' } },
  ],
  // --- B.o.B Handcraft: Little Astronaut
  k74954b7e: [
    { name: 'White', finish: { body: '#f0e8cc', visor: '#26262e' }, art: 'bobstars' },
    { name: 'Yellow', finish: { body: '#f8b020', visor: marble('#c83c4c', '#5c3484', '#d85860') }, art: 'bobstars' },
    { name: 'Blue', finish: { body: '#2c7ce4', visor: marble('#f05c5c', '#f47c78', '#e44858') } },
    { name: 'Black', finish: { body: metal('#4c443c'), visor: '#8c8478' }, art: 'bobstarsgold' },
    { name: 'Green', finish: { body: '#149474', visor: { c: '#8c8c78', flake: '#f0e4b0', density: 0.12 } } },
  ],
  // --- B.o.B Handcraft: Skull King
  k16b7bfca: [
    { name: 'Terracotta', finish: { body: '#d46c38', hole: { c: '#241a1a', matte: true } } },
    { name: 'Silver', finish: { body: metal('#c8c8cc'), hole: { c: '#443836', matte: true } } },
    { name: 'Blue', finish: { body: '#2c3ca4', crown: metal('#a49a64'), hole: { c: '#121848', matte: true } } },
    { name: 'Green', finish: { body: '#28a438', crown: metal('#98a498'), hole: { c: '#0a4018', matte: true } } },
    { name: 'Plum Translucent', finish: { body: { c: '#d42cb0', clear: 0.4 }, hole: { c: '#980c7c', matte: true } } },
  ],
};
