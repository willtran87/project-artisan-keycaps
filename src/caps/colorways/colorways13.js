// Colorways matched by eye to archive photos, for the sculpts in models24.js and
// models25.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const split = (l, r) => ({ c: [l, r], mix: 'split' });
const goldBands = (axis, scale, ...c) => ({ c, mix: 'bands', axis, scale });

export const MATCHED13 = {
  // --- Frumpzkeys: Torags v1
  k28754df2: [
    { name: 'MONO WHTE', finish: { body: '#dcd8d2', face: '#eceae6', slit: '#17161a', tusk: '#1e1d22' } },
    { name: 'MONO BLACK', finish: { body: { c: '#4c4a4e', matte: true }, face: '#222228', slit: '#f0ece4', tusk: '#dcd8d0' } },
    { name: 'MARBLED AMERICA', seed: 5, finish: { body: '#b02440', face: marble('#2c80d0', '#2c80d0', '#e4e6ea'), slit: '#8c1428', tusk: marble('#2c80d0', '#dfe4ea') } },
    { name: 'SEPHORA BOREALIS', seed: 3, finish: { body: marble('#e85ca4', '#e85ca4', '#e04c98', '#a83878'), face: { ...marble('#e4489c', '#e4489c', '#48303c'), flake: '#f8e8f4', density: 0.22 }, slit: '#7c1040', tusk: '#ec4c9c' } },
    { name: 'MIAMI KNIGHTS', seed: 4, finish: { body: marble('#2c3034', '#2c3034', '#2c3034', '#6c7476'), face: { c: ['#ec84ac', '#1ca894'], mix: 'split' }, slit: '#17161a' } },
  ],
  // --- Gothcaps: Sunken Brimcap
  k8bbd6755: [
    { name: 'OG Sunken Place', finish: { body: clear('#ccd4d8', 0.5), plate: flaked('#3c4c58', '#a8bcc8', 0.2), seal: '#c4d8ec' } },
    { name: 'Greed', finish: { body: clear('#d8d0c0', 0.5), plate: marble('#14504c', '#1c7468', '#2c605c'), seal: '#5cd048' } },
    { name: 'Nightmare Fuel', seed: 6, finish: { body: { ...marble('#1c181c', '#28182c', '#1c181c', '#6c2468'), flake: '#d0902c', density: 0.12 }, plate: { c: ['#1c2838', '#1c8c9c', '#1c2034', '#8c2c80', '#2c843c', '#2848a0'], mix: 'marble', scale: 3, flake: '#7cdcb0', density: 0.12 }, seal: '#e4e8e4' } },
    { name: 'Stigmata', seed: 2, finish: { body: { c: ['#d83420', '#1c181c', '#d83420'], mix: 'marble', scale: 1.7 }, seal: '#dcdcd0' } },
    { name: 'Beige Bandit', finish: { body: '#b8ae96', seal: '#1c1c22' } },
  ],
  // --- Hunger Work Studio: Topre FNs
  ka8c82f0: [
    { name: 'Arctic', art: 'toprearctic', finish: { body: '#e4e2dc' } },
    { name: 'Blush', seed: 4, finish: { body: fade('z', '#943c6c', '#943c6c', '#8c3474', '#6c2c84'), top: { ...marble('#582478', '#482468', '#702c84'), flake: '#b058b8', density: 0.2 } } },
    { name: 'Orange Crush', finish: { body: { ...marble('#f49c14', '#f4ac10', '#f08c1c'), clear: 0.2 }, top: '#f49024' } },
    { name: 'Penny Candy', finish: { body: { c: ['#c41c34', '#c41c34', '#a83034', '#8c4438', '#8c4c3c'], mix: 'fade', axis: 'z', clear: 0.15 }, top: flaked('#905040', '#d49878', 0.2) } },
    { name: 'Pine', finish: { body: { c: '#3c9c7c', matte: true } } },
  ],
  // --- Lo-Ki Caps: Potion V2
  k6ce78932: [
    { name: 'Mana', seed: 3, finish: { body: { ...marble('#4ca4cc', '#6cc0dc', '#b4e4f0', '#5cb0d0'), clear: 0.35, flake: '#ffffff', density: 0.06 }, lid: clear('#6cb4c8', 0.4) } },
    { name: 'Health', seed: 6, finish: { body: { ...marble('#dc5058', '#e87c80', '#f0a8ac', '#dc5058'), clear: 0.3, flake: '#fff0f0', density: 0.06 }, lid: clear('#dc646c', 0.3) } },
    { name: 'Pumpkin Spice', art: 'potionpumpkin', finish: { body: { c: '#9ca0ac', clear: 0.35, flake: '#e86cc8', density: 0.05 }, lid: clear('#a4a4ac', 0.4) } },
    { name: 'Nug Jug 2021', art: 'potionnug', finish: { body: { c: '#9068b0', clear: 0.3 }, lid: clear('#a07cc0', 0.3) } },
    { name: 'Kwiat Jar', art: 'potionkwiat', finish: { body: clear('#b4b4b8', 0.45), lid: clear('#c4c4c8', 0.45) } },
  ],
  // --- Frumpzkeys: Leafkey v1
  kbfed23bf: [
    { name: 'Bleezed Up', finish: { body: { c: '#84c8b4', clear: 0.5, flake: '#30b0a0', density: 0.06 }, block: flaked('#5c2c8c', '#48c8c8', 0.16), leaf: '#7cc820' } },
    { name: 'Spark Up', seed: 2, finish: { body: clear('#d4c4b8', 0.5), block: marble('#e46814', '#ec7c1c', '#f0a424'), leaf: '#1c1a1c' } },
    { name: 'Adidas', finish: { body: clear('#d8d8da', 0.5), block: '#28282c', leaf: '#ecebea' } },
    { name: 'Sponge OG', finish: { body: clear('#d0dad8', 0.5), block: '#5cbcb0', leaf: '#ccd01c' } },
    { name: 'O’ Cannabis', finish: { body: clear('#d4d4d8', 0.5), block: '#ecebea', leaf: '#c81c44' } },
  ],
  // --- Latrialum: Cosmic(Two-Toned Glitter)
  ke6a0cb71: [
    { name: 'Cosmic Nemesis (GMK Arch Collab)', art: 'cosmicnemesis', finish: { body: { ...marble('#8c8c98', '#a0a0ac', '#74747f'), clear: 0.3 }, glass: flaked('#17181c', '#5cc4b8', 0.05) } },
    { name: 'Cosmic Iliad (GMK Sparta Collab)', art: 'cosmiciliad', finish: { body: { ...marble('#a47470', '#b88c84', '#8c5c5c'), clear: 0.3 }, glass: flaked('#6c1014', '#e0a84c', 0.06) } },
    { name: 'Euphoria (EPBT Dreamscape Collab)', art: 'cosmiceuphoria', finish: { body: { ...marble('#dcdce8', '#ececf4', '#c4d0e4'), clear: 0.3 }, glass: '#e4dce8' } },
    { name: 'Cosmic Flux (GMK Striker Collab)', art: 'cosmicflux', finish: { body: { ...marble('#1c50a4', '#2860b8', '#184490'), clear: 0.3 }, glass: flaked('#183c84', '#8cc0e8', 0.06) } },
    { name: 'Cosmic Osiris (GMK Aegyptus Collab)', art: 'cosmicosiris', finish: { body: { ...marble('#2c7428', '#5c9054', '#1c5c1c'), clear: 0.3 }, glass: flaked('#1c5c1c', '#b0d4a8', 0.06) } },
  ],
  // --- Tokkipee: 3-Star Blanks (MX)
  kb5cd5d37: [
    { name: 'White Dwarf', finish: { body: '#f6f2ec', star: { ...flaked('#26242a', '#64626c', 0.15), matte: true } } },
    { name: 'Black Dwarf', finish: { body: '#232226', top: { c: '#232226', matte: true }, star: metal('#b4b4b8') } },
    { name: 'Cosmic Heliotrope', finish: { body: '#7c60c8', band: '#e4e0f8', top: clear('#8464e0', 0.2), star: '#dcd8f8' } },
    { name: 'Lala', finish: { body: '#f6d4d4', band: '#f4f3f4', star: '#74c8ec' } },
    { name: 'Kiki', finish: { body: '#b4e2f4', band: '#f0f5f8', star: '#f0b8d0' } },
  ],
  // --- Frumpzkeys: Guthans v1
  k365f2c38: [
    { name: 'TERMINAL', finish: { body: '#2c2b2f', face: '#4cc814' } },
    { name: 'LADYBUG', art: 'guthansladybug', finish: { body: clear('#d01c24', 0.25), horn: '#1c181c', slit: '#7c1018' } },
    { name: 'MONO WHITE', finish: { body: '#e4e0da', horn: '#1c1b1f' } },
    { name: 'PURPLE NEBULA', finish: { body: { c: '#8030c4', clear: 0.35, flake: '#e8b4e8', density: 0.18 }, slit: '#481c80', horn: clear('#7c30bc', 0.3) } },
    { name: 'ANALOG DREAMS', finish: { body: '#b4b4a8', face: { c: ['#f078a0', '#f078a0', '#e0a0b4', '#1cb0a4', '#1cb0a4'], mix: 'fade', axis: 'x' }, slit: '#8c5464' } },
  ],
  // --- Black Mage Caps: Mage Hat: Retired
  k8f88501d: [
    { name: 'Fire', seed: 3, finish: { body: marble('#e04c18', '#ec6c18', '#f4a824', '#f0741c'), hat: '#26222a' } },
    { name: 'Blizzard', seed: 5, finish: { body: marble('#1c88c0', '#38a4d4', '#8cd0e4', '#2494cc'), hat: '#e8ece4' } },
    { name: 'Poison', finish: { body: marble('#0c6c40', '#148048', '#0c6c40'), hat: '#6c44ac' } },
    { name: 'Holy', finish: { body: flaked('#d8d4dc', '#ffffff', 0.12), hat: flaked('#b48c14', '#f8dc58', 0.4) } },
    { name: 'Dancer', finish: { body: marble('#8c70cc', '#9c80d8', '#7c60bc'), hat: '#e05c68' } },
  ],
  // --- Frumpzkeys: Cherry Blank v1
  kb965b76f: [
    { name: 'JOKER STACKS', finish: { body: '#d8d6d8', mid: '#b81c2c', top: '#1c68a4' } },
    { name: 'OCEAN SPRAY', finish: { body: '#1438a4', mid: '#e4e0d0' } },
    { name: 'MIAMI KNIGHTS', art: 'cherrymiami', finish: { body: '#1c1b1f' } },
    { name: 'AURORA BOREALIS', seed: 3, finish: { body: { c: '#0c8c88', flake: '#e8f4f0', density: 0.05 }, top: { ...marble('#0c8c8c', '#0c8c8c', '#125c68', '#182c38'), flake: '#f0f4f0', density: 0.2 } } },
    { name: 'SKELETON', art: 'cherryskeleton', finish: { body: '#eceae2' } },
  ],
  // --- Jelly Key: Jelly Eden
  k1fbaf598: [
    { name: 'Nymph of Fern / 3', art: 'edenfern', finish: { body: clear('#4cb82c', 0.3) } },
    { name: 'Siren Chime / 3', art: 'edensiren', finish: { body: clear('#8038a8', 0.3) } },
    { name: 'Cerulean Sylvanus / 3', art: 'edensylvan', finish: { body: clear('#1494c0', 0.3) } },
    { name: 'Flamingo Hive / 2', art: 'edenhive', finish: { body: clear('#f05850', 0.3) } },
    { name: 'Fuchsia Grove / 1', art: 'edengrove', finish: { body: clear('#a02850', 0.3) } },
  ],
  // --- Symbio Keys: Hel
  k47459e18: [
    { name: 'Tumapels Hel Dedes', seed: 3, finish: { body: '#26242a', face: '#ecbca8', lid: '#dc4450', brow: '#1c1a1e', lip: '#c4343c', scar: { ...marble('#b42420', '#d05c34', '#e0a040'), clear: 0.3 }, crown: '#cc9438', jewel: '#2c8c4c', scarf: '#b88c34' } },
    { name: 'Minty Frost', art: 'helmint', finish: { body: '#147058', lock: '#78c8b4', face: '#e8e6e4', lid: '#48b49c', brow: '#5cb8a0', lip: '#dcc8c4', scar: { c: '#0c3828', clear: 0.2, flake: '#3cc890', density: 0.14 }, crown: '#80d0b8', rose: '#8cd8c4', jewel: '#ecebe6', scarf: '#187c60' } },
    { name: 'Gelora', art: 'helgelora', finish: { body: '#e4e2de', lock: '#cc2420', face: '#d02c24', lid: '#e0503c', eye: '#f4d878', pupil: '#a85c14', brow: '#7c1814', lip: '#e0c8c0', scar: '#c03c28', crown: '#d4942c', rose: '#b4642c', jewel: '#d8a03c', scarf: '#bc2420' } },
    { name: 'Mamba', art: 'helmonarch', finish: { body: '#2c3c9c', lock: '#26384c', face: '#ec9468', eye: '#ecebf0', pupil: '#3c4cb0', brow: '#26303c', lip: '#dc7c5c', scar: '#5c343c', crown: '#28404c', rose: '#f4c41c', scarf: '#f0bc1c' } },
    { name: 'Foundation', art: 'helglass', finish: { body: '#8c8880', face: '#ecebe9', eye: '#e8e4e0', pupil: '#74645c', brow: '#a09890', lip: '#d8c4bc', scar: '#dc3c38', crown: '#e4e4e4', jewel: '#38363c', scarf: '#3c3a40' } },
  ],
  // --- Symbio Keys: Mir (Grieving)
  k3ec1c53f: [
    { name: 'Golden Snow', finish: { body: '#c8bca4', beard: '#ece8e0', mop: '#dcd8d0', snout: '#d0c8bc', tooth: '#a8642c', disc: '#8c4420', gear: '#a86830', ring: '#c8944c', lens: '#4c3c40', small: '#e4dcd0', horn: '#a4622c' } },
    { name: 'Beta JS', finish: { body: '#5c5a5e', beard: '#dcd6c4', mop: '#b4b4ac', snout: '#6c6a6c', tooth: '#ecead8', disc: '#d82c3c', gear: '#d8d4c8', ring: '#e8e4d8', lens: '#8c1828', small: '#f05048', horn: '#74747a' } },
    { name: 'Hyperfuse', finish: { body: '#2c8478', beard: '#bcb8b0', mop: '#ccc8c2', snout: '#348c80', tooth: '#eceae4', disc: '#b43c74', gear: '#44d4b8', ring: '#dcd8d0', lens: '#0c7c84', small: '#48d4b8', horn: '#bc4474' } },
    { name: 'XI', finish: { body: '#c81c24', mop: '#d42428', snout: '#ecb898', tooth: '#f0ece6', disc: '#8c1428', gear: '#1c3048', ring: '#24384c', lens: '#e4ecf4', horn: '#a01c28' } },
    { name: 'Unit 03', art: 'mirunit', finish: { body: '#ec7c18', beard: '#f0a81c', mop: '#f4bc20', snout: '#ccccd0', tooth: '#e8e8e8', disc: '#a4a4ac', gear: '#7c7c84', ring: '#9c9ca4', lens: '#a41c1c', small: '#d42c34', horn: '#ccccd4' } },
  ],

  // --- Phage Caps: Cycle
  kbe7841c3: [
    { name: 'Built On Graves', finish: { body: '#2c2d32', blade: '#d6d6da' } },
    { name: 'xD Rawr', finish: { body: '#ee3079', blade: '#29272c' } },
    { name: 'Fool’s Fruit', finish: { body: { c: ['#8f54c2', '#a56cd2', '#c08ce2'], mix: 'marble', clear: 0.3 }, blade: metal('#d8b23c') } },
    { name: 'U238', finish: { body: clear('#62e04a', 0.5), blade: '#eef04c' } },
    { name: 'Antique PBJ', finish: { body: { c: ['#31286c', '#43306c', '#574070'], mix: 'marble', scale: 1.6 }, blade: metal('#80603e') } },
  ],
  // --- rtg_caps_: Fuji
  k94d363f6: [
    { name: 'Full Chrome Jacket', finish: { body: { c: ['#c8d8e4', '#a8b4d4', '#5c6c98', '#7c98ac'], mix: 'fade', axis: 'z', metal: true }, skirt: metal('#9cd0dc'), eye: '#23232c' } },
    { name: 'Lemon Jello Mold', art: 'fujilemon', finish: { body: clear('#f0d83a', 0.5), skirt: clear('#f6ea62', 0.6) } },
    { name: 'Joker', art: 'fujijoker', finish: { body: '#ecebf0', mouth: '#cc2430' } },
    { name: 'Harvest Apple Top', art: 'fujiapple', finish: { body: '#bc2034' } },
    { name: 'Galactic Irish Cream', finish: { body: { c: ['#ece2d4', '#22c4aa'], mix: 'split', flake: '#f6fbf8', density: 0.05 }, skirt: { c: ['#e6d8c6', '#1cb49a'], mix: 'split' }, eye: '#4a2c22' } },
  ],
  // --- Klaykaps: Pudding
  ke98a68b6: [
    { name: 'Caramel', finish: { body: clear('#fbe298', 0.4), sauce: '#92301e' } },
    { name: 'Matcha', finish: { body: clear('#e8ee7c', 0.4), sauce: '#4e6e28' } },
    { name: 'KAM Sewing Tin', finish: { body: clear('#f8e2a4', 0.35), sauce: '#3c58ba' } },
    { name: 'Christmas', art: 'puddingholly', finish: { body: '#452a20', sauce: '#f2f3f2' } },
    { name: 'Moo Moo', art: 'puddingcow', finish: { body: '#ecebf0', sauce: '#26252a' } },
  ],
  // --- CYSM: Lickiton
  kf69ef100: [
    { name: 'Classic Blue', finish: { body: '#23448a', brow: '#62a8e2', eye: '#4a8ad4', mouth: '#13234a', tongue: '#f3f0ee' } },
    { name: 'Jalapeño Pepper', finish: { body: '#74b240', eye: '#f2f0e8', mouth: '#336020' } },
    { name: 'Nantes Carrot', finish: { body: '#e48a3c', eye: '#ece8de', mouth: '#8a3812' } },
    { name: 'Purple Cabbage', finish: { body: '#6050aa', eye: '#f0eef2', mouth: '#2e2362' } },
    { name: 'Vanilla', finish: { body: '#eeebdc', eye: '#e28a8c', mouth: '#cfae34' } },
  ],
  // --- Fraktal Kaps: Roz (SA)
  k72e45fd0: [
    { name: 'OG', finish: { body: clear('#bcc6ce', 0.5), head: '#34e484', hollow: '#3a4c48' } },
    { name: 'Day-glo-na Beach*', finish: { body: clear('#cac4c4', 0.5), head: '#fa5c30', eye: '#ece63e', pit: '#8c7448', hollow: '#4a3c3c' } },
    { name: 'Intergalactic Strange-ulations', finish: { body: clear('#b8c0dc', 0.5), head: flaked('#4c3a86', '#d8c8f6', 0.14), eye: '#e4e7ee', hollow: '#4c5478' } },
    { name: 'Colorblind*', finish: { body: clear('#888c96', 0.3), head: '#f6f7fa', pit: '#55565e', hollow: '#3c3e46' } },
    { name: 'Bubbleglam*', art: 'rozglam', finish: { body: clear('#d6c6c8', 0.5), head: '#f67884', eye: '#2e1c26', hollow: '#64464e' } },
  ],
  // --- Alpha Keycaps: Matapora
  kab69390e: [
    { name: 'Golden Eye', finish: { body: '#ecebe8', base: '#232226', lid: flaked('#b48c3e', '#f2dc98', 0.3) } },
    { name: 'Dark Magician', finish: { body: '#9062c8', lid: '#3a2a8c' } },
    { name: 'Hongbao', finish: { body: '#cc2028', lid: flaked('#c49a50', '#f0d8a0', 0.25) } },
    { name: 'Hacker Dark', finish: { body: '#444548', lid: '#7cf22e' } },
    { name: 'Pasuteru', finish: { body: '#dfdbcc', lid: '#6cd2b6', brow: '#64388e', iris: '#eee28e', tear: '#f08eb4' } },
  ],
  // --- Alpha Keycaps: Tutre
  k76fd0525: [
    { name: 'Antoine Tutré (T)', finish: { body: '#ccd4e2', brow: '#f0f1f4', face: '#dcdfe6', wrap: '#eceef2', eye: '#7c8298' } },
    { name: 'Gaston Tutré (T)', finish: { body: '#4a3284', brow: '#6c4ab4', band: '#9870d8', face: '#8c64d0', wrap: '#b89ae4', fold: '#e8e0f2', eye: '#28a6d2', spiral: '#2a2676' } },
    { name: 'Alain Tutré (T)', finish: { body: '#d8dce4', brow: '#34b8e0', band: '#c8dc2c', face: '#ec4456', wrap: '#34b8e0', fold: '#c8dc2c', eye: '#eceef0', spiral: '#d83a56' } },
    { name: 'C-3PO Tutré (T)', finish: { body: '#a4814e', brow: '#b8935c', eye: '#8c7c64', spiral: '#33271c' } },
    { name: 'Hugo Tutré (T)', art: 'tutrespots', finish: { body: '#f44a92', brow: '#58e028', band: '#8a44c4', face: '#24202a', wrap: '#58e028', fold: '#8a44c4', eye: '#7cd03c', spiral: '#ec7c30' } },
  ],
  // --- FromScratch Caps: Geoheart
  k70c8dbf: [
    { name: 'True Love', finish: { body: clear('#f2e8e6', 0.2), heart: '#ec2c26' } },
    { name: 'Purple Witch', finish: { body: { c: '#6a4cc0', matte: true }, heart: '#d8c8f2' } },
    { name: 'Lazurite Ore', finish: { body: '#e6e6e8', heart: '#1c50c4' } },
    { name: 'Soul of Justice', finish: { body: { c: '#30262a', matte: true }, heart: '#e8cc30' } },
    { name: 'Red Lantern', finish: { body: { c: '#c01c40', matte: true }, heart: '#eeae50' } },
  ],
  // --- Q Qaps: Q-Blank
  kb609a2da: [
    { name: 'Paranoid Mystic Water', art: 'qblanktarget', finish: { body: flaked('#dc5c94', '#f6bcd6', 0.1), mark: '#4a2a4c' } },
    { name: 'Splatter', art: 'qblanksplatter', finish: { body: clear('#a8a6a4', 0.4), top: '#f2f1f0', mark: '#f45cb0' } },
    { name: 'Fugazi', art: 'qblankfugazi', finish: { body: flaked('#2c2458', '#a49cd8', 0.14), mark: '#fbe466' } },
    { name: 'Light Purp', finish: { body: '#9a84d4', top: { c: ['#c494d8', '#e4a4d0', '#a0b0e0', '#b4e0c4'], mix: 'marble', scale: 3, flake: '#f6f2b8', density: 0.22 }, mark: '#26252a' } },
    { name: 'Shanghai Sunset', art: 'qblanksunset', finish: { body: '#e4563c', top: { c: ['#d8402c', '#ec7a3c', '#f0b85c'], mix: 'marble', scale: 3.4, flake: '#fbe6a0', density: 0.2 }, mark: '#201d20' } },
  ],
  // --- Resin Party: Hermes
  k4ab10e5c: [
    { name: 'Tethys', finish: { body: flaked('#2c3c94', '#6c8ce0', 0.25), wing: '#f4f4f8', gap: '#5c6aa8' } },
    { name: 'America - America', finish: { body: '#1c38cc', wing: '#ec3434', twin: '#f0f0f2', gap: '#50101c' } },
    { name: 'Full Collapse', finish: { body: metal('#4a4c50'), edge: metal('#c0c4c8'), wing: '#d8dade', gap: '#1e1f22' } },
    { name: 'Hypersleep', finish: { body: '#7a5cb0', edge: '#6cb4bc', wing: '#74c4ca', gap: '#46306c' } },
    { name: 'Copper (Burnished)', finish: { body: metal('#94604c'), edge: metal('#c89278'), wing: '#c88a6c', gap: '#4e2a20' } },
  ],
  // --- Jelly Key: The Terix
  k39d480cb: [
    { name: 'Rainbow Grid / 1u / Cherry', finish: { body: clear('#e2dfd4', 0.3) } },
    { name: 'Galaxy Blocks / 1u / Cherry', finish: { body: '#20212a', red: '#c8303c', orange: '#d89a5c', yellow: flaked('#b8b46c', '#f0ecb0', 0.3), green: '#2cbc48', cyan: '#c4ccc8', blue: flaked('#2c64c4', '#7cc0f4', 0.3), purple: '#7a68b8', pink: flaked('#8c7470', '#d8c4bc', 0.3) } },
    { name: 'Neon Stack / 1u / Cherry', finish: { body: clear('#ebe4c8', 0.3), red: '#f4604c', orange: '#fa9438', yellow: '#f2ee3c', green: '#a4ea4c', cyan: '#2cbcac', blue: '#1f6ca0', purple: '#5a5ea8', pink: '#fa8a3c' } },
    { name: 'Pastel Rain / 1u / Cherry', finish: { body: clear('#f0ddc8', 0.3), red: '#e03a4c', orange: '#fba46c', yellow: '#fbca50', green: '#92e06c', cyan: '#3cb4d4', blue: '#2a70b8', purple: '#fbb48c', pink: '#fa8cb0' } },
    { name: 'Neon Stack / 1u / SA', finish: { body: clear('#f0d8d0', 0.4), red: '#c02c4c', orange: '#f88a48', yellow: '#ecec38', green: '#5cdc4c', cyan: '#9cc4d4', blue: '#3c70b4', purple: '#a48cc0', pink: '#f4646c' } },
  ],
  // --- Dreadkeys: The New Wormhole
  kb8564009: [
    { name: 'Zooted', art: 'newwormspecks', finish: { body: '#cfe884', ridge: '#54437c', groove: '#bcd872', pit: '#4a3a6c', skirt: '#54466e' } },
    { name: 'CopperRose - HGSP3', finish: { body: metal('#a8603c'), ridge: metal('#cc8a5c'), groove: '#a43a34', pit: '#a82036', skirt: { c: ['#8a4a36', '#9a4438', '#d02c40'], mix: 'fade', axis: 'x' } } },
    { name: 'Cookie & Cream', art: 'newwormcookie', finish: { body: '#d8d2cc', ridge: '#f2efe9', groove: '#b8b0a8', skirt: '#a89c90' } },
    { name: 'DCS Paperwork - Green', finish: { body: '#84dc20', ridge: '#a4f03c', groove: '#4fae10', pit: '#1f6008', skirt: '#9cb47c' } },
    { name: 'Maelstrom', finish: { body: '#b8dcdc', ridge: '#d4ecea', groove: '#1f84b8', pit: '#2c9c4c', skirt: marble('#1596b4', '#1c7cac', '#28acc4') } },
  ],

  // --- Jelly Key: Coral Oases
  k1e5c2369: [
    { name: 'Mazurkas Habour 1u / Naked', finish: { body: '#8c8c88', sponge: '#a83c94', pearl: '#e8c43c', bead: '#f47c5c', berry: '#e8509c', bud: '#20b8b4', plank: '#b87c44', bulb: '#2444b0', frond: { c: ['#6cc8f4', '#ffffff'], mix: 'fade', axis: 'z' }, cup: '#1c88d8', tube: '#f0d430', sprig: '#30b8d8' } },
    { name: 'Hojuelas Ville 1u / Naked', finish: { body: '#1c4c98', pearl: '#f0a4c8', bead: '#a89cdc', bud: '#f484b4', sponge: '#2454a4', plank: '#e07498', bulb: '#d85c94', frond: '#dce890', cup: '#f0b43c', tube: '#f4a83c', sprig: '#8878cc' } },
    { name: 'Moroccan Hill 1u / Naked', finish: { body: '#1c6470', sponge: '#24807c', pearl: '#74b04c', bead: '#f09c44', berry: '#d83c5c', bud: '#94b844', plank: '#b8a878', bulb: '#ec5c34', frond: { c: ['#f07850', '#f8d8cc'], mix: 'fade', axis: 'z' }, cup: '#7ca044', tube: '#f0843c', sprig: '#e8b0b8' } },
    { name: 'Neon garden of oblivion 1u / Naked', finish: { body: '#84848c', sponge: '#d84c30', pearl: '#3444a8', bead: '#e83c88', berry: '#7434a4', bud: '#cc2c7c', plank: '#2898b4', bulb: '#d43c54', frond: '#7cd048', cup: '#d4502c', tube: '#38c060', sprig: '#48b858' } },
    { name: 'Hojuelas Ville 2.25u Enter,Shift / Naked', finish: { body: '#2c54a8', sponge: '#5c4ca8', pearl: '#8cc8dc', bead: '#d878b8', berry: '#9cdcc4', bud: '#7484cc', plank: '#c0b0a8', bulb: '#ec5c78', frond: '#f4a0b0', cup: '#f0dc9c', tube: '#f0b8c8', sprig: '#ecd85c' } },
  ],
  // --- Jelly Key: The Immense Ocean series: Coral Odyssey
  k81f1fe48: [
    { name: 'Emerald Forest - 1u - Naked', finish: { body: '#2c6cb0', moss: '#3ca04c', coral: '#80d42c', tip: '#c4f060', beast: '#7cd4dc', spot: '#ec3c94', bead: '#e8582c', tuft: '#f4a03c', sprig: '#c02c48', ring: { c: '#9c9484', metal: true } } },
    { name: 'Aurora Borealis - 1u - Naked', art: 'odysseybloom', finish: { body: '#7c5cc4', moss: '#d8481c', coral: '#e83c20', tip: '#fc8c24', beast: '#48b8c8', spot: '#1c2c3c', bead: '#ec5420', tuft: '#30b4bc', sprig: '#b4d02c' } },
    { name: 'Reef Amethyst - 1u - Naked', finish: { body: '#8464c0', moss: '#e85c88', coral: '#fc9cd4', tip: '#f0e484', beast: '#f4eadc', spot: '#e0501c', bead: '#d83484', tuft: '#f4a04c', sprig: '#54a8dc', ring: { c: '#7c7874', metal: true }, glass: '#2c1c3c' } },
    { name: 'Emerald Forest - 1u - Droplet', finish: { body: '#1c8c94', moss: '#e4542c', coral: '#58c43c', tip: '#a4e85c', beast: '#a4dce4', spot: '#e8548c', bead: '#f07c34', tuft: '#f8bc54', sprig: '#c42c54' } },
    { name: 'Reef Amethyst - 1u - Droplet', finish: { body: '#c84c88', moss: '#8c4ca8', coral: '#ec7cb8', tip: '#f4d0a8', beast: '#f4e4d4', spot: '#ec6c2c', bead: '#e84c74', tuft: '#f0a45c', sprig: '#9c74cc', glass: '#3c2458' } },
  ],
  // --- Jelly Key: Eden reimagined: Butterscotch Planet
  k9b497b54: [
    { name: 'Butterscotch Asteroid Voyager / SA profile R1 - 1u', finish: { body: '#f0402c', streak: '#b81c28' } },
    { name: 'Newton’s Observatory / SA profile R1 - 1u', finish: { body: '#6ce438', streak: '#1c9c5c' } },
    { name: 'Roman Space Satellite / SA profile R1 - 1u', finish: { body: '#d4d0d8', streak: '#908c98' } },
    { name: 'Poseidon Loophole / SA profile R1 - 1u', finish: { body: '#40bcf4', streak: '#2090d0' } },
    { name: 'Stardust Pathfinder / SA profile R1 - 1u', finish: { body: '#c424a0', streak: '#6c2894' } },
  ],
  // --- Jelly Key: Lost cities 2: City of Catastrophe
  k930395d: [
    { name: 'Green Underwood / 1u SA R1', finish: { body: '#5c4c40', rust: '#7c5c40', sea: '#1c7cb4', foam: '#7cc4dc', turf: '#789c30' } },
    { name: 'Bloody Meteorite / 1u SA R1', finish: { body: '#6c5444', rust: '#94583c', sea: '#dc3410', foam: '#f47c20', turf: '#5c2418', moss: '#c8401c' } },
    { name: 'Caramelized Dryland / 1u SA R1', finish: { body: '#74583c', rust: '#a4682c', sea: '#30b4c4', foam: '#dcf0f0', turf: '#dce0dc', wall: '#e4e4e0', pane: '#8c9494', moss: '#6c8c44' } },
    { name: 'Ghosted Blizzard / 1u SA R1', finish: { body: '#6c5440', rust: '#a4622c', sea: '#d89c48', foam: '#ecc88c', turf: '#b47c34', wall: '#c4b8a4', pane: '#54483c' } },
    { name: 'Ghosted Blizzard / 2.25u Enter, Left-shift R3', finish: { body: '#94643c', rust: '#c08044', sea: '#ecb03c', foam: '#fcdc94', turf: '#dc9c30', wall: '#dcd4c8', pane: '#746450', moss: '#8c8434' } },
  ],
  // --- Jelly Key: Born of Forest
  kecd65ac8: [
    { name: 'Printemps / 1u', finish: { body: '#d8804c', moss: '#34a840', tree: '#1c9450', fir: '#2cac54', cliff: '#9ca0a8', peak: '#c8ccd0' } },
    { name: 'Samhradh / 1u', finish: { body: '#d07840', moss: '#e4a42c', tree: '#c0d434', fir: '#f0c834', cliff: '#94989c', peak: '#c0c0bc', path: '#e4ac48' } },
    { name: 'Herbts / 1u', finish: { body: '#d8844c', moss: '#84bc3c', tree: '#34b850', fir: '#64cc44', cliff: '#94989e', peak: '#c0c4c4' } },
    { name: 'Inverno / 1u', finish: { body: '#d07840', moss: '#e8ecea', tree: '#4c8c68', fir: '#ecf4f0', cliff: '#9ca0a6', peak: '#f8fafa', path: '#e0c898', roof: '#f0f0ee' } },
    { name: 'Inverno / 2.25u (enter, left-shift)', finish: { body: '#cc7840', moss: '#c0e4e8', tree: '#34949c', fir: '#9cdcdc', cliff: '#989ca0', peak: '#ecf4f4', path: '#e0c08c', roof: '#e4f0f0' } },
  ],
  // --- Jelly Key: Lost Cities 3: The Mad Future
  k57f67588: [
    { name: 'Lunatic Waves - 1u - SA R1', finish: { body: '#a03450', earth: '#b0905c', seam: '#ecdca8', vein: '#d8384c', rubble: '#dcc4b8', pond: '#2ca480', leaf: '#5cb43c', wall: '#c03850', trim: '#ecdcd4', roof: '#d83440' } },
    { name: 'Lava Craze - 1u - SA R1', finish: { body: '#8cbc1c', earth: '#8c6450', seam: '#c4b498', vein: '#349cd0', rubble: '#c4ccb8', pond: '#1ca088', leaf: '#84b824', wall: '#e08c1c', trim: '#f0b43c', roof: '#2c3834', mark: '#dce4dc' } },
    { name: 'Extreme Heat - 1u - SA R1', finish: { body: '#d83418', earth: '#94bc40', seam: '#ecbc7c', vein: '#985034', rubble: '#dcc49c', pond: '#24a47c', leaf: '#e0b41c', wall: '#e05c14', trim: '#f4e0b4', roof: '#ec5418' } },
    { name: 'Ice Rage - 1u - SA R1', finish: { body: '#1c5c94', earth: '#886048', seam: '#e49c40', vein: '#24a4ac', rubble: '#d4dcd4', pond: '#8cac2c', leaf: '#1c9c80', wall: '#2484d0', trim: '#ccdcdc', roof: '#1c84d4', mark: '#e0c43c', van: '#c8342c' } },
    { name: 'Lunatic Waves - 2.25u - SA R3', finish: { body: '#2c5cac', earth: '#98604a', seam: '#ecc898', vein: '#2c78d4', rubble: '#dcd4cc', pond: '#34a04c', leaf: '#3cb434', wall: '#d83c44', trim: '#f0e4dc', roof: '#ec3c3c' } },
  ],
  // --- Jelly Key: Crystal Veil Series: Space Odyssey
  k62bc3d24: [
    { name: 'Red Nebula - 1u', finish: { body: { c: ['#e05c1c', '#c43018', '#f0942c'], mix: 'marble' }, moon: '#ec3c30', pit: '#b01c24', trim: '#b4d42c', visor: '#1c2c4c', globe: '#d8341c', land: '#acd434', dot: '#f0a03c' } },
    { name: 'Purple Wormhole - 1u', finish: { body: { c: ['#5c1c9c', '#a4249c', '#2c2488'], mix: 'marble' }, moon: '#a080dc', pit: '#6c4cb0', trim: '#2c74c4', visor: '#1c1c34', globe: '#2454c4', land: '#6cb43c', dot: '#ec5c2c' } },
    { name: 'Celestial Aurora - 1u', finish: { body: { c: ['#1c7c3c', '#5cb42c', '#14645c'], mix: 'marble' }, moon: '#24c0d8', pit: '#1888ac', trim: '#dc2c3c', visor: '#f08cb4', globe: '#a87c2c', land: '#8ccc2c', dot: '#e8d050' } },
    { name: 'Spiral Galaxy - 1u', finish: { body: { c: ['#1c2c8c', '#2454c4', '#5c2c9c'], mix: 'marble' }, moon: '#fc9430', pit: '#d85420', trim: '#ec7424', visor: '#f4f0ec', globe: '#2c5cc4', land: '#64b840', dot: '#e03c5c' } },
    { name: 'Red Nebula - 2u', finish: { body: { c: ['#f0ac1c', '#b42418', '#f4c838'], mix: 'marble' }, moon: '#e43428', pit: '#a41c24', trim: '#7ca4dc', visor: '#a41c3c', globe: '#ecc02c', land: '#8c1c1c', dot: '#9cd43c' } },
  ],

  // --- Jelly Key: Lunar Delicacies
  k71993342: [
    { name: 'Golden Seal', art: 'mooncakeseal', finish: { body: '#f0a42c', rim: '#d07420', frame: '#c86a1c' } },
    { name: 'Autumn Kanji', art: 'mooncakeautumn', finish: { body: '#f4e4d0', rim: '#d8a45c', frame: '#f4e4d0' } },
    { name: 'Nightfall Seal', art: 'mooncakenight', finish: { body: '#2a2a2e', rim: '#a8783c', frame: '#b88848' } },
    { name: 'Violet Seal', art: 'mooncakeviolet', finish: { body: '#8c84bc', rim: '#9c86a8', frame: '#b87c50' } },
    { name: 'Autumn Blossom', art: 'mooncakeblossom', finish: { body: '#f0aa34', rim: '#c4601c', frame: '#f0aa34' } },
  ],
  // --- Jelly Key: Dawn Hoofbeats
  k5f3cfd25: [
    { name: 'Crimson Sovereign - 1u', finish: { body: '#c42824', sun: metal('#b88850'), cloud: metal('#a88460'), horse: '#f0605c', mane: '#f07c78', far: '#e4483f', flower: metal('#c4643c'), heart: '#d8b088', ground: '#8c1418' } },
    { name: 'Sterling Opulence - 1u', finish: { body: '#2c2420', sun: metal('#d08c30'), cloud: '#2a2420', horse: '#f0e4d0', mane: '#ecd4b8', far: '#ecdcc4', hoof: '#c88c54', flower: '#3c2e22', heart: metal('#c89040'), ground: '#241c1a' } },
    { name: 'Emerald Vitality - 1u', finish: { body: '#1c9430', sun: metal('#c07828'), cloud: '#f1f4ee', horse: '#5c9c70', mane: '#88a894', far: '#4c9060', hoof: '#b0b8b0', flower: '#8cb430', heart: '#ecc43c', ground: '#1c7c2c' } },
    { name: 'Zenith Radiance - 1u', finish: { body: '#c8c8cc', sun: '#ec2c34', cloud: '#b4bcc0', horse: '#eeeae6', mane: '#4c545e', far: '#e4e0dc', hoof: '#3a3e46', flower: '#ec2c34', heart: '#f05058', ground: '#5c2c24' } },
    { name: 'Verdant Genesis - 1u', finish: { body: '#2c3040', sun: '#b4d42c', cloud: '#ecd49c', horse: '#8cd024', mane: '#4c9c2c', far: '#2cb0d4', farmane: '#1c94c0', hoof: '#443448', flower: '#f4901c', heart: '#f8b03c', ground: '#26283a' } },
    { name: 'Golden Triumph - 2.25u (enter) / (left-shift)', finish: { body: '#2c5c9c', sun: '#f0c864', cloud: '#ecc850', horse: '#eadccc', mane: '#e04438', far: '#ecdfcc', farmane: '#e8b434', hoof: '#d8582c', flower: '#ec9428', heart: '#f4b04c', ground: '#1c1a20' } },
    { name: 'Ivory Harmony - 2.25u (enter) / (left-shift)', finish: { body: '#ecdcb8', sun: '#e8c878', cloud: '#cc9c34', horse: '#54382c', mane: '#3c2a24', far: '#efe4d2', farmane: '#d8a434', hoof: '#2c201c', flower: '#f0e6d4', heart: '#d8943c', ground: '#a42c24' } },
  ],
  // --- Jelly Key: Retro TV series: Disco hustle
  ka779532b: [
    { name: 'Iconic Gogglebox / Staying Hustle / 1u', art: 'discoparty', finish: { body: clear('#d4ecf8', 0.3), hood: '#7cc4e8', rear: flaked('#1c48b8', '#6c9cf0', 0.15), block: '#e4e8f4', base: '#1c4cb4', bar: '#dce4f4', ear: '#e8eef2' } },
    { name: 'Indigo Telly / Staying Hustle / 1u', art: 'discoparty', finish: { body: clear('#e4e0f4', 0.3), hood: flaked('#2820a0', '#5c58dc', 0.2), rear: '#8878d4', block: '#c8b8d4', base: '#b8b0e8', bar: '#3c70d0', ear: '#e8e8f2' } },
    { name: 'Box of Shamrock / Staying Hustle / 1u', art: 'discoparty', finish: { body: clear('#d4f0e0', 0.3), hood: '#24a064', rear: flaked('#5cb48c', '#1c7c7c', 0.25), block: '#a4dcb8', base: '#b8e4c4', bar: '#2c8c50', ear: '#dcece4' } },
    { name: 'Midnight Tube / Staying Hustle / 1u', art: 'discoparty', finish: { body: clear('#dcdedc', 0.3), hood: flaked('#24222a', '#8c7440', 0.08), rear: '#2a2a2e', block: '#e4dca4', base: '#8c9094', bar: '#e8dc9c', ear: '#e4e8ea' } },
    { name: 'Red Apple TV / Staying Hustle / 1u', art: 'discoparty', finish: { body: clear('#f4dcdc', 0.3), hood: flaked('#b0141c', '#e84448', 0.2), rear: '#c0242c', block: '#f0dcdc', base: '#f0b4b4', bar: '#d43c40', ear: '#f0e8e8' } },
  ],
  // --- Jelly Key: Sweet Theory
  k2c83bd4d: [
    { name: 'Blue Choco Pop - Naked', art: 'sweetdrizzle', finish: { body: '#f0e2cc', dough: '#cc7830', icing: '#6c98d4', well: '#e4d0b4' } },
    { name: 'Strawberry Kiss - Naked', art: 'sweetstrawberry', finish: { body: '#f2e4c8', dough: '#c4502c', icing: '#f0b0b4', well: '#f0b0b4' } },
    { name: 'Matcha Sprinkle - Naked', art: 'sweetsprinkle', finish: { body: '#f0e2cc', dough: '#c0622c', icing: '#90cc34', well: '#dcb088' } },
    { name: 'Choco Nutty - Naked', art: 'sweetnuts', finish: { body: '#f2e4b0', dough: '#e4b450', icing: marble('#f4d478', '#e4b04c'), well: '#54302a' } },
    { name: 'Berry Heart - Naked', art: 'sweetjam', finish: { body: '#f2e4b4', dough: '#a8683c', icing: marble('#d89c64', '#a8683c'), well: '#d81c34' } },
  ],
  // --- Jelly Key: Pillow Craft
  k12e3cb46: [
    { name: 'Pure Elegance', finish: { body: '#eeeeee' } },
    { name: 'Checkered Grace', art: 'pillowcheck', finish: { body: '#f0f0ee' } },
    { name: 'Polka Noir', art: 'pillowpolka', finish: { body: '#2a2a2e' } },
    { name: 'Ruby Riddle', art: 'pillowplaid', finish: { body: '#a01c28' } },
    { name: 'Lagoon\'s Dream', art: 'pillowlagoon', finish: { body: '#1c5cbc' } },
  ],
  // --- Jelly Key: Dragon Sigil
  k59f7d3cc: [
    { name: 'Scarlet Wisdom - 1u', finish: { body: metal('#a49c98'), mane: '#ec5c20', horn: metal('#a8804c'), face: metal('#c0b4ac') } },
    { name: 'Azure Mystic - 1u', finish: { body: metal('#2c54b4'), mane: '#dcecf4', horn: metal('#94785c'), face: metal('#c8ccd4'), claw: metal('#2c74c0') } },
    { name: 'Emerald Guardian - 1u', finish: { body: metal('#5ca42c'), mane: '#2c9cac', horn: metal('#b87c3c'), face: metal('#d0c4bc') } },
    { name: 'Cobalt Sage - 1u', finish: { body: metal('#ec6c1c'), mane: '#1c84a8', horn: metal('#a0744c'), face: metal('#c4bcc0'), claw: metal('#c87038') } },
    { name: 'Crimson Emperor - 1u', finish: { body: metal('#b06860'), mane: metal('#c8a088'), horn: metal('#c0a07c'), face: metal('#d4b8a4'), claw: metal('#b44844') } },
    { name: 'Abyssal Shimmer - 2.25u', finish: { body: metal('#3c4c94'), mane: metal('#5c90a0'), horn: metal('#a89c94'), face: metal('#a8a098'), claw: metal('#2c5ca8'), talon: metal('#b0a89c'), eye: '#d42c28', bed: '#1c4c94', cloud: metal('#2c94b0') } },
    { name: 'Jade Serpent - 2.25u', finish: { body: metal('#3c7434'), mane: metal('#6c9048'), horn: metal('#b0a474'), face: metal('#a89c74'), claw: metal('#8c8068'), talon: metal('#b8ac90'), eye: '#d42c28', bed: '#1c9c20', cloud: metal('#5c9840') } },
  ],
  // --- Jelly Key: Enchanted Expedition Series
  k5208ef5: [
    { name: '“AdvenBear Duo” - Golden Horizon', finish: { body: '#2080cc', strap: '#f4b42c', buckle: '#2a3450', band: '#28305c', bear: '#f1efec', hat: '#cc2430', brim: '#2c50b0', shirt: '#d42c34', belt: '#e8c43c', pad: '#ec7080', patch: '#30a0d8', roll: '#d42c30', cup: '#d42830' } },
    { name: '“AdvenBear Duo” - Spectrum', finish: { body: '#74787c', strap: '#f4b820', buckle: '#b42030', band: '#2c2c32', bear: '#f1efec', hat: '#b43030', brim: '#2a2a30', shirt: '#c42830', belt: '#f0b020', pad: '#f08ca0', patch: '#f0b428', roll: '#1c9cc4', cup: '#d42c34' } },
    { name: '“AdvenBear Duo” - Carbon Canyon', finish: { body: '#48484c', strap: '#f07428', buckle: '#2a2a2e', band: '#262629', bear: '#f8e8d0', hat: '#f07828', brim: '#2a2a2e', shirt: '#e85c24', belt: '#e85c24', pad: '#fcecd8', nose: '#f47c30', patch: '#2a2a2e', roll: '#303034', cup: '#f4dcc0' } },
    { name: '“AdvenBear Duo” - Pink Paradise', finish: { body: '#f078a8', strap: '#54bcd4', buckle: '#8c60c8', band: '#f04c5c', bear: '#f4ecd8', hat: clear('#1c8c90', 0.4), brim: '#2c9c9c', shirt: '#f0505c', belt: '#7c50b8', pad: '#f49cb8', patch: '#8c64c4', roll: clear('#3cb0a0', 0.4), cup: '#2c78d0' } },
    { name: '“AdvenBear Duo” - Magical Christmas Journey', art: 'advenreindeer', finish: { body: '#c8202c', strap: '#f0b824', buckle: '#2c9c5c', band: '#f0b824', bear: '#a4602c', hat: '#f4f2ee', brim: '#a4602c', shirt: '#a4602c', belt: '#2a2a2e', pad: '#6c3420', nose: '#e8242c', patch: '#a4602c', roll: '#f4f0ec', cup: metal('#e0a438') } },
  ],
  // --- Dwarf Factory: Astrovert: Adventure of Worlds
  kffff49c4: [
    { name: 'PicklE Earth', finish: { body: '#249c4c', sea: '#64307c', land: '#4c4c5c', grid: '#e03c80', rig: '#34343e', knob: '#4cc450', stripe: '#e44c94', badge: '#2c7c4c' } },
    { name: '94B Earth', finish: { body: '#ec5a20', sea: '#1c8c98', land: '#d8b48c', rig: '#34343a', badge: '#e86030', stripe: '#c8b494' } },
    { name: 'T-800 Earth', finish: { body: '#a4a4ac', sea: '#dc2424', land: '#38343a', grid: '#2a1c20', rig: '#34343a', badge: '#b0b0b8', stripe: '#dcdce0' } },
    { name: '14512f Earth', finish: { body: '#1c9cb4', sea: '#ec8020', land: '#24b4cc', rig: '#34343a', badge: '#4c98a8', stripe: '#f07028' } },
    { name: 'PicklE Space-Drifter', art: 'astrocrew', finish: { body: '#249c4c', sea: '#40386c', land: '#40386c', grid: '#40386c', rig: '#34343e', knob: '#ec4ca0', stripe: '#ec4ca0', badge: '#ec4ca0' } },
  ],
  // --- Latrialum: Retired: CrystalMine
  k40ecb3e0: [
    { name: 'Dolch Mine', finish: { body: '#7c7c80', crystal: clear('#2cb0b4', 0.6), chip: clear('#8cdce0', 0.4) } },
    { name: 'Neon Lime', finish: { body: '#94948e', crystal: clear('#5cc83c', 0.6), chip: clear('#a8e080', 0.4) } },
    { name: 'Lapis', finish: { body: '#4c9cc8', crystal: clear('#8c3ca8', 0.6), chip: clear('#a478cc', 0.4) } },
    { name: 'Sunstone', finish: { body: '#201c1e', crystal: clear('#ec7c10', 0.6), chip: clear('#a8501c', 0.4) } },
    { name: 'Ocean Mine', finish: { body: clear('#145cc8', 0.3), crystal: clear('#5cb8cc', 0.6), chip: clear('#3c9cdc', 0.4) } },
  ],
  // --- Alpha Keycaps: Kerebro
  kccc54568: [
    { name: 'OG', finish: { body: '#2a2a2d', brain: '#ff8cc0' } },
    { name: 'Friend or Foe', art: 'kerebrofoe', finish: { body: '#26262a', brain: '#4a505c', right: '#ff94c0' } },
    { name: 'Living Dead', art: 'kerebrodead', finish: { body: '#84c484', brain: '#ffb0bc' } },
    { name: 'Linguistic-Verbal', finish: { body: '#d83cb8', brain: '#6ca4e4', crown: '#8c80d0', lobe: '#f4d44c', right: '#40bca0', brow: '#acdc60', tail: '#f09c70' } },
    { name: 'Synapse', finish: { body: '#84888e', brain: '#8c80d0', right: '#c0ec2c' } },
  ],

  // --- Goldenstar Keycap: Unibot
  kf66a2d45: [
    { name: 'Carbon', art: 'unibotcarbon', finish: { body: '#e0622c', mane: '#403d43', horn: '#f0922c', inner: '#dc502c', visor: '#3c3a3f', eye: '#f0a030', nose: '#2c2a2e', latch: '#c8c4c0', base: '#2f2d31', phone: '#e8e4e0' } },
    { name: 'Ronald', finish: { body: flaked('#e09c2c', '#f8dc7c', 0.2), mane: '#d8342c', horn: goldBands('z', 3.6, '#d8302c', '#f2eeea'), ear: '#f0ece8', inner: '#d8302c', eye: '#d8cc40', socket: '#40484c', nose: '#e04048', base: '#a82824', phone: '#f0eeec' } },
    { name: 'Nebula', finish: { body: '#c4b0e8', mane: marble('#7cb0e8', '#b4c0f0', '#f0f0f8'), horn: '#e0a848', ear: '#8898e0', inner: '#34366c', visor: fade('z', '#e8b038', '#e8b038', '#5c4c90', '#5c4c90'), face: fade('z', '#eee8f8', '#e0d4f4', '#b8a0e4'), eye: '#e8d030', nose: '#ece6f8', jaw: fade('z', '#bca8e8', '#d4c4f0', '#ece8f8'), latch: '#98cce8', base: flaked('#2e2e60', '#f0d048', 0.1), phone: '#e8b038' } },
    { name: 'Optimus', art: 'unibotoptimus', finish: { body: '#8c8e94', mane: flaked('#2858c0', '#6c94e0', 0.12), horn: '#dcd4c8', ear: '#d84038', inner: '#f0ece8', visor: flaked('#34343c', '#c8c8d0', 0.16), face: '#dcdcde', eye: '#5c9c98', nose: '#2c4ca0', jaw: '#8a8c92', latch: '#2850b0', base: '#5c5e64', phone: '#d83c34' } },
    { name: 'EVA-01', art: 'unibotevangelion', finish: { body: '#7c60b4', mane: '#6438a8', horn: '#c89c5c', ear: '#7048b8', inner: '#3c2c5c', visor: '#6840b0', face: '#8c70c0', eye: '#f0b828', nose: '#5c4488', jaw: '#8890b0', latch: '#84d43c', base: '#e8802c', phone: '#84d43c' } },
  ],

  // --- Goldenstar Keycap: Ace
  k1cc021b9: [
    { name: 'Carbon', art: 'acecarbon', finish: { body: '#38353a', cap: '#3c393e', panel: '#ec622c', brim: '#ec622c', ear: '#f0e2d0', inner: '#e0a080', face: '#f0e4d0', nose: '#ec7430', mouth: '#8c3420', tongue: '#ec7430', bean: '#ec622c', sleeve: { c: ['#e4602c', '#343136'], mix: 'spots', scale: 1.2 }, cuff: '#e8a030' } },
    { name: 'iCandy', art: 'acecandy', finish: { body: '#f0ece8', cap: '#f4b8d0', brim: '#a8c8f0', ear: '#f6f2f0', inner: '#f0dce0', face: '#f6f1ee', nose: '#f0843c', mouth: '#b0545c', tongue: '#f4a4a4', bean: marble('#e03c3c', '#3cb04c', '#3c68d8'), sleeve: goldBands('x', 2.4, '#e84038', '#f0a030', '#f0dc40', '#48b050', '#3c68d0', '#7c44b0'), cuff: '#f0b430' } },
    { name: 'Laser', art: 'acelaser', finish: { body: '#302e6c', cap: '#322f78', brim: '#40389c', ear: '#ec3468', inner: '#3c74a8', face: '#ec2f70', nose: '#5cd4e0', eye: '#5cd4e0', mouth: '#5c1844', tongue: '#5cc8d8', paw: '#a8b8f0', bean: '#34307c', sleeve: '#40389c', cuff: '#5cd4e0' } },
    { name: 'World Cup 2022', art: 'aceworldcup', finish: { body: '#4888c8', cap: '#68b4e8', panel: '#f0f2f4', brim: '#2f609c', face: '#f2e0d2', nose: '#ecacb4', tongue: '#dc7084', bean: '#f0b0b8', sleeve: marble('#78bcec', '#f0f4f8', '#78bcec'), cuff: '#e8b430' } },
    { name: 'Tet', art: 'acetet', finish: { body: '#c82a2a', cap: '#d8292c', brim: '#e43434', face: '#f2dfc4', nose: '#2a262b', mouth: '#8c2428', tongue: '#ec7474', bean: '#dc3034', sleeve: '#dc302c', cuff: '#2f2b2f' } },
  ],

  // --- Goldenstar Keycap: Scoot
  k9a0d88e9: [
    { name: 'Carbon', art: 'scootcarbon', finish: { body: '#38353a', cap: '#39363b', panel: '#ec602c', brim: '#3c393e', horn: '#f07430', face: '#f0e4d4', rim: '#ec7838', eye: '#3c2a28', bill: '#ea6a2c', beard: '#f2eadc', hand: '#ec702c', can: '#3a373c' } },
    { name: 'iCandy', art: 'scootcandy', finish: { body: '#b4d2f2', cap: '#b8d4f2', panel: '#f4c2d6', horn: '#f08c3c', face: '#f6f3f1', bill: '#f2943c', beard: goldBands('x', 3, '#7c48b8', '#3c68d8', '#48b450', '#f0d83c', '#f08c30', '#e84848'), hand: '#f08838', can: '#f4bcd0', nozzle: '#7cbce8' } },
    { name: 'Laser', art: 'scootlaser', finish: { body: '#302e6c', cap: '#343180', brim: '#403c94', horn: '#ec3870', face: '#ec3064', rim: '#5cd4e4', eye: '#343184', glint: '#5cd4e4', bill: '#98b0ec', beard: '#ec306c', hand: '#88d8e4', can: '#40389c', nozzle: '#2f2b64' } },
    { name: 'World Cup 2022', art: 'scootworldcup', finish: { body: '#4090d4', cap: '#64b2e8', panel: '#f0f2f4', brim: '#38527c', horn: '#8cccf0', face: '#f2dfd0', rim: '#f4eee8', eye: '#2c4c78', bill: '#ee703c', beard: '#80ccec', hand: '#f2ede8', can: '#d4a444', nozzle: '#2f3744' } },
    { name: 'Tet', art: 'scoottet', finish: { body: '#e4ac30', cap: '#d62d2d', brim: '#e03434', horn: '#ecb634', face: '#f2dec4', rim: '#f2ead8', eye: '#3c3234', bill: '#f0b22c', beard: '#2f2b2f', hand: '#f0b234', can: '#d83034', nozzle: '#2f2b2f' } },
  ],

  // --- Goldenstar Keycap: Zed
  k2deefa38: [
    { name: 'Freedom', finish: { body: '#9ca09c', hood: '#6a706c', gaze: '#e03030', beak: '#d0a45c', mask: '#d0d0ce', slit: '#4c1c1c', eye: '#e0d0a8', stud: '#d02834', plume: marble('#c42c34', '#c42c34', '#8c908c'), wrap: '#6c4c38', fang: '#ccc6bc', wing: '#a8aca8' } },
    { name: 'Celestial', finish: { body: '#5c90c8', hood: marble('#8c6844', '#a8845c', '#c4a474'), gaze: '#64bce8', beak: '#ac8054', mask: '#344668', slit: '#1c2438', eye: '#b08c5c', stud: '#a87c50', plume: '#70a4d8', wrap: '#304264', fang: '#8cb8e4', wing: '#548cc4', collar: '#3c5478' } },
    { name: 'Laser', finish: { body: '#302e50', hood: '#343258', gaze: '#50d8c0', beak: '#60dcc0', mask: '#50308c', slit: '#271a3c', eye: '#e03060', stud: '#5cdcc4', plume: '#ec4070', wrap: '#3c2c60', fang: '#5cdcc4', wing: '#302e50', collar: '#50308c' } },
    { name: 'Kaiju', finish: { body: '#30746c', hood: '#54483c', gaze: '#f0b434', beak: '#eedf98', mask: '#eee6cc', slit: '#302820', eye: '#d0d4ac', stud: '#ee7c2c', plume: '#eedb8c', wrap: '#2f6058', wing: '#307468', collar: '#ee9834' } },
    { name: '1976', finish: { body: '#b8582f', hood: '#704834', gaze: '#f0b434', beak: '#f2bc30', mask: '#ee7834', slit: '#4c2c20', eye: '#f2cc40', stud: '#603c2c', plume: '#58d4c0', wrap: '#e87034', fang: '#58ccb8', wing: '#ac502c', collar: '#eee2c0' } },
  ],

  // --- Goldenstar Keycap: Mandril
  k49f8a243: [
    { name: 'Freedom', finish: { body: '#484a4f', hide: '#6c7075', lip: '#969a95', nose: '#3a3231', swirl: '#dcbc7c', eye: '#d03038', gum: '#dcc8a0', face: '#dcd0b4', bar: '#a47858', gem: '#d43038' } },
    { name: 'Celestial', finish: { body: '#365472', hide: '#3f6184', lip: '#70b0e0', nose: '#2f3744', swirl: '#eebc4c', eye: '#5498d0', gum: '#eeac30', face: '#f2b434', bar: '#b48850', link: '#b48c64', gem: '#e4ac54' } },
    { name: 'Octopus', art: 'mandriloctopus', finish: { body: '#323439', hide: '#5f7c9e', lip: '#587490', nose: '#90a8b8', swirl: '#a4b0b0', eye: '#d83860', gum: '#d43464', face: '#eeedee', fang: '#d84470', bar: '#a8b4b0', gem: '#d0305c' } },
    { name: 'Laser', finish: { body: '#302c60', hide: '#343056', lip: '#3c3664', nose: '#68d8c8', swirl: '#ec5c64', eye: '#60d4d0', gum: '#e4345c', face: '#e0345c', tooth: '#68e0cc', bar: '#60d8d0', link: '#40347c', gem: '#60d0d0' } },
    { name: '1976', finish: { body: '#c83030', hide: '#603828', lip: '#70402c', nose: '#ee8034', swirl: '#f2bc40', eye: '#ee7c2c', gum: '#ee7c2c', face: '#f2b82c', tooth: '#58d4c0', bar: '#54d0bc', gem: '#eeb834' } },
  ],

  // --- Goldenstar Keycap: Anatomy Unikorn
  k3a19065b: [
    { name: 'All Hallow\'s Eve', art: 'aunihallow', finish: { body: '#b8a4ec', right: '#f2f0ee', mane: marble('#e83c3c', '#f0a030', '#f0d840', '#48b058', '#4868d0'), curl: goldBands('x', 3.4, '#f2f0ee', '#2c2a30'), horn: goldBands('z', 4, '#f09030', '#7048b4'), ear: split('#ec7034', '#f2f0ee'), inner: split('#7c48b8', '#4cc070'), muzzle: '#ec6c2c', snout: '#302e33', ring: '#a8a8ac', button: '#3c3a40', cross: '#3c3a40', hoof: split('#a04cb0', '#ee7434'), line: '#28242a' } },
    { name: 'Miami Pop', finish: { body: '#68dcc4', right: '#f2dfc4', mane: marble('#ace440', '#54cc60', '#ace440'), curl: marble('#58bce0', '#ec449c', '#a8e4e4'), horn: '#f0b444', ear: '#ee6c38', inner: '#3c4c6c', muzzle: '#ee5088', snout: '#ace440', ring: '#dce440', button: '#646c70', hoof: split('#ace440', '#ee5098'), line: '#5c3c38' } },
    { name: 'Monokumi', finish: { body: '#f2e2d6', right: '#343136', mane: '#ee98b4', curl: goldBands('x', 3, '#f2f0ee', '#302e33'), horn: '#94508c', ear: split('#343136', '#f2ece6'), inner: split('#ee98b4', '#a04458'), muzzle: '#ecb8ac', snout: '#38353a', ring: '#e43040', button: '#3f3b3f', cross: '#e43040', hoof: '#f2dfd4', line: '#4c3038' } },
    { name: 'Pride', art: 'aunipride', finish: { body: '#f4eee6', right: '#48b050', mane: marble('#e83c30', '#f0a030', '#48a848', '#3c60c0', '#7c3ca0'), curl: marble('#f4e6d4', '#f4e6d4', '#ec8434', '#8c3c9c'), horn: '#9050a8', ear: '#f4e6d8', inner: '#302e33', muzzle: '#ee902f', snout: '#48b050', eye: '#ec9630', ring: '#302c30', button: '#302c30', cross: '#e43434', hoof: '#3c383e', line: '#3c2a24' } },
    { name: 'Porcelain', art: 'auniporcelain', finish: { body: '#f0f3f8', right: '#4070cc', mane: marble('#f0f3f8', '#f0f3f8', '#f0f3f8', '#4070d0'), horn: '#406cc8', ear: '#f0f3f8', inner: '#4070d0', muzzle: '#f0f3f8', snout: '#2f54b0', ring: '#e8ecf6', button: '#2c3462', cross: '#9cb8e8', hoof: '#6090dc', eye: '#2c3458', line: '#2f54b0' } },
  ],

  // --- Goldenstar Keycap: Nawa
  k7905c1a1: [
    { name: 'Milk', art: 'nawamilk', finish: { body: '#f4f2f0', horn: goldBands('z', 3.4, '#f4f0ec', '#a03cb8', '#e8404c', '#f0a438'), bow: '#f29084', shell: goldBands('x', 3.2, '#3c68d8', '#48b450', '#f0dc40', '#f08c30', '#e83c48', '#c040a8'), flower: '#f29084', pistil: '#f0bc34', leaf: '#6c4834', skirt: '#eae4de', mark: '#b49c98' } },
    { name: 'Baby', finish: { body: '#eeb024', horn: '#c8405a', rim: '#f2eeea', eye: '#3a363c', bow: '#dc5460', knot: '#70ac40', shell: '#6caed4', flower: '#e06076', pistil: '#f0b434', leaf: '#4c98a4', skirt: '#60943f', mark: '#94601c' } },
    { name: 'Sonoran Days', finish: { body: marble('#8cc0ee', '#8cc0ee', '#8cc0ee', '#e6f0f8'), horn: '#ecbc2c', eye: '#f0a434', glint: '#f4c068', bow: '#ea70a4', knot: '#f0bc34', shell: '#94bc3c', flower: '#ee70a0', pistil: '#f0bc34', leaf: '#80b034', skirt: '#74442e', mark: '#4c7cb0' } },
    { name: 'Rem', art: 'nawarem', finish: { body: '#80b4f0', horn: goldBands('z', 3.6, '#2f2d33', '#f2f0ee'), eye: '#2f54c0', bow: '#ee80a4', shell: '#f2f0ee', flower: '#ee6080', pistil: '#f6f2f0', leaf: '#609ce0', mark: '#3f68b0' } },
    { name: 'Mictlan', art: 'nawamictlan', finish: { body: '#3c3a3f', horn: goldBands('z', 3.6, '#ee60a4', '#6cbce0', '#f0d444'), eye: '#f2802c', glint: '#f6b880', rim: '#7050b0', bow: '#7440ac', knot: '#ee8034', shell: goldBands('x', 3.6, '#64bce0', '#f0d84c', '#ec64a0'), flower: '#844cc8', pistil: '#f08434', leaf: '#ee8034', skirt: '#94943a', mark: '#e494b4' } },
  ],

  // --- Goldenstar Keycap: Anatomy Nawa
  k8678feb6: [
    { name: 'All Hallow\'s Eve', art: 'anawahallow', finish: { body: '#f4f2f0', right: '#f2efec', rim: '#342c5c', horn: goldBands('z', 3.4, '#e83c3c', '#7040b0', '#3c60d0', '#3ca860'), shell: goldBands('x', 3.4, '#f0a030', '#48b050', '#3c60d0', '#e8dc40'), scallop: '#ee8434', flower: '#eca0b0', pistil: '#f0d050', leaf: '#649444', rib: '#48a058', roll: '#d0343c', hem: '#7c3c94', mark: '#28242a' } },
    { name: 'Halloween Photo Contest', art: 'anawacontest', finish: { body: '#de302c', right: '#dc342f', rim: '#38353a', horn: goldBands('z', 3.4, '#7040b0', '#3c60d0', '#f0a030', '#48b050'), shell: goldBands('x', 3.4, '#48b050', '#3c60d0', '#e84038', '#f0dc40'), scallop: '#ee7f34', flower: '#f0b0a8', pistil: '#ecd45c', leaf: '#8c643c', rib: '#50a858', roll: '#3c3a3f', hem: '#e8743c', mark: '#28242a' } },
    { name: 'B&W', art: 'anawabw', finish: { body: '#d8d8d8', right: '#3a393e', rim: '#302f34', horn: goldBands('z', 3.6, '#ececec', '#2f2e33'), socket: '#e0e0e0', pupil: '#e4e4e4', shell: goldBands('x', 3.8, '#ececec', '#37363b'), scallop: goldBands('x', 3.8, '#ececec', '#37363b'), flower: '#3c3b40', pistil: '#f2f2f2', leaf: '#949494', rib: '#dcdcdc', mark: '#8c8c90' } },
    { name: 'Miami Pop', art: 'anawamiami', finish: { body: '#5cc8d0', right: '#f2dfc4', rim: '#ee7838', horn: goldBands('z', 3.4, '#f0d43c', '#ee5094', '#a4dc3c'), socket: '#ee7034', pupil: '#444c58', shell: goldBands('x', 3.6, '#ee509c', '#ace040'), scallop: goldBands('x', 3.6, '#302e33', '#ee8034'), flower: '#ee5098', pistil: '#f0a834', leaf: '#4ca454', rib: '#a4e044', roll: '#f294b4', hem: '#a4e044', mark: '#6c4c44' } },
    { name: 'Pride', art: 'anawapride', finish: { body: '#f2e6da', right: '#7a48b4', rim: '#f2dfc8', horn: goldBands('z', 3.4, '#f0a434', '#f0dc40', '#48b050', '#3c68d0', '#7c44b0'), eye: '#f0b42c', glint: '#f8e0a0', socket: '#302c30', pupil: '#dc383c', shell: goldBands('x', 3.6, '#f0b030', '#e84a38', '#48a048'), scallop: goldBands('x', 3.8, '#f2f0ee', '#302e33'), flower: '#e03038', pistil: '#f0c434', leaf: '#408440', rib: '#48a84c', roll: '#f0dc3c', hem: '#f08c30', mark: '#38302f' } },
  ],

  // --- Archetype: Skullkrabba (Stitches)
  ke2bddd7a: [
    { name: 'Stitches', art: 'stitchespink', finish: { body: '#1f8468', head: '#1f8468', skull: '#f2efec', socket: '#cfc6bc', tentacle: '#f1efe8', base: '#d6ccd0', thread: '#1c2436' } },
    { name: 'Ishigami', finish: { body: '#e6d6b4', head: '#eadcbc', skull: '#f4f4f6', socket: '#d4d2d0', tentacle: '#f2f4f4', base: '#a4d4c8', thread: '#cdbb8c' } },
    { name: 'Torrent', finish: { body: { c: ['#1c2c5c', '#2c4a84'], mix: 'fade', axis: 'z' }, head: '#2a2438', skull: metal('#a88438'), socket: '#4c3c24', tentacle: metal('#b08c3c'), base: '#2c4478', thread: '#4cc4c8' } },
    { name: 'Breaker', seed: 3, finish: { body: marble('#8cbcc0', '#b4d0d0', '#5c6c78'), head: marble('#a4c4c8', '#d8b4ac', '#7c98a0'), skull: '#66788a', socket: '#2c3440', tentacle: '#94b8bc', base: '#a8d0d0', thread: '#f0501c' } },
    { name: 'Rotflare', finish: { body: '#1c6424', head: { c: '#7ccc30', clear: 0.3 }, skull: { c: '#6cbc3c', clear: 0.2 }, socket: '#143c18', tentacle: '#2c8c34', base: '#123c18', thread: '#4cdc50' } },
  ],

  // --- Archetype: Kolkrabba varients
  k1b90b868: [
    { name: 'Spider-Kolk', finish: { body: '#34588c', head: '#e23c34', web: '#231c20', rim: '#1f1c20', eye: '#f4f4f6', band: '#1c1c22', tip: '#c83430', base: '#8c8c90' } },
    { name: 'Manhattan-Mayhem', finish: { body: '#2c2c34', head: '#34343c', web: '#d82c38', rim: '#dc2c38', eye: '#e8e8f0', band: '#d42c38', tip: '#a8242e', base: '#5c5c66' } },
    { name: 'Spider-Kolk [Oxide]', finish: { body: metal('#444c50'), head: metal('#48483e'), web: metal('#c4ac60'), rim: metal('#7c7450'), eye: '#2c4450', band: metal('#a89454'), tip: metal('#8c7c48'), base: metal('#4c4c40') } },
    { name: 'Spider-Kolk [Pyre]', finish: { body: metal('#54382f'), head: metal('#4c3630'), web: metal('#b08470'), rim: metal('#7c5c50'), eye: '#1cd4b8', band: metal('#a87c64'), tip: metal('#7c5848'), base: metal('#5c4438') } },
    { name: 'Spider-Kolk [Prime]', finish: { body: metal('#a49858'), head: metal('#948a50'), web: metal('#d4c884'), rim: metal('#b4a864'), eye: '#1c2224', band: metal('#d0c480'), tip: metal('#948850'), base: metal('#847c4c') } },
  ],

  // --- Archetype: NeuroKolk
  kdbc98444: [
    { name: 'Metus', finish: { body: { c: '#6c746c', clear: 0.6 }, core: { c: '#2c8428', clear: 0.3 }, brain: { c: '#8cac18', clear: 0.3 }, fold: '#4c6410', eye: { c: '#7c8c4c', clear: 0.5 } } },
    { name: 'Neurallum', finish: { body: { c: '#145c60', clear: 0.5, flake: '#f0b84c', density: 0.1 }, core: '#c4287c', brain: { c: '#e01c6c', clear: 0.3, flake: '#f4c054', density: 0.08 }, fold: '#7c1040', eye: '#2c2434' } },
    { name: 'Biotether', finish: { body: { c: '#a48cc4', clear: 0.6 }, core: '#ecc8d4', brain: { c: '#ecccd4', clear: 0.2 }, fold: '#c094a4', eye: '#1c1420' } },
    { name: 'Luminaire', finish: { body: { c: '#ece4e0', clear: 0.5 }, core: metal('#b8924c'), brain: metal('#b48c44'), fold: '#6c4c1c', eye: { c: '#d8c8b0', clear: 0.4 } } },
    { name: 'Glitchwave', finish: { body: { c: '#0c8c80', clear: 0.5 }, core: '#f43c94', brain: { c: '#fc2c8c', clear: 0.2 }, fold: '#b4145c', eye: '#241c4c' } },
  ],

  // --- Archetype: Kolkrabba V2
  kee109e81: [
    { name: 'Lilac Lullaby', finish: { body: { c: '#9c6cd0', clear: 0.3 }, head: { c: '#b48cdc', clear: 0.3 }, cup: { c: '#a87cd8', clear: 0.3 }, base: { c: '#8c50c8', clear: 0.4 }, eye: '#1c1a20' } },
    { name: 'Vista', finish: { body: '#2c5464', head: '#eca494', cup: '#e8b4ac', base: '#1c3440', eye: '#d8d4dc', slit: '#a49ca8' } },
    { name: 'Eldricor', finish: { body: { c: '#3c4c7c', clear: 0.35, flake: '#8c9cf0', density: 0.15 }, head: { c: '#54648c', clear: 0.35, flake: '#a08cf0', density: 0.15 }, cup: metal('#c48848'), base: { c: '#3c4870', clear: 0.4 }, eye: metal('#c88c48'), slit: '#4c2c18' } },
    { name: 'Half-Life', finish: { body: '#c4501c', head: '#e0641c', cup: '#ec7c34', base: '#3c2418', eye: '#1c1a1c' } },
    { name: 'Somnus', finish: { body: '#d02c58', head: '#dc5c74', cup: '#7cb83c', base: '#c02450', eye: '#6cc83c', slit: '#2c3418' } },
  ],

  // --- Archetype: Deathkrabba
  k94f9da2b: [
    { name: 'Dredd', finish: { body: '#2c2858', skull: '#bce020', socket: '#94b414', arm: '#b4dc1c', bead: '#bce424' } },
    { name: 'Spike', finish: { body: { c: '#5c7888', clear: 0.35 }, skull: '#dce4ec', socket: '#24262c', arm: '#e4d4dc', bead: '#a42c38' } },
    { name: 'Catacombs', finish: { body: { c: '#4c1c44', clear: 0.35 }, skull: '#e8d0ac', socket: '#c8a880', arm: '#dcc8a0', bead: '#e8d8b0' } },
    { name: 'Abyss', finish: { body: { c: '#24305c', clear: 0.3 }, skull: '#e4e0e4', socket: '#a8a8b8', arm: '#5cacc4', bead: '#6cbccc' } },
    { name: 'Rose', finish: { body: { c: '#3c94d4', clear: 0.35 }, skull: '#fc84c4', socket: '#e44c9c', arm: '#e88cd0', bead: '#f4a4dc' } },
  ],

  // --- Archetype: Hux
  kc8cdb727: [
    { name: 'Varis', finish: { body: { c: ['#6c4034', '#7c4c3c', '#4c4440'], mix: 'marble' }, eye: '#58b4dc', pupil: '#7c4838', bolt: '#54acd4', staple: '#6cbcd4', lip: '#54acd0' } },
    { name: 'Fuzzy', finish: { body: '#f0e4c0', eye: '#f8f8fa', pupil: '#1c1a1c', bolt: '#a48c68', staple: '#a4ccc8', lip: '#bcd4d0', nostril: '#c4a468' } },
    { name: 'Ding Dong', finish: { body: '#f4b8c8', eye: '#2c9490', pupil: '#d4ece0', bolt: '#4cb0a8', staple: '#5cb8ac', lip: '#3ca090', nostril: '#d88ca0' } },
    { name: 'Glaris', finish: { body: metal('#625850'), eye: '#5cbcc0', pupil: '#a4583c', bolt: '#64c0bc', staple: '#9cd4d4', lip: '#54483c' } },
    { name: 'Toad', finish: { body: '#5c9430', eye: '#303440', pupil: '#d8643c', bolt: '#5c6464', staple: '#747c7c', lip: '#6c3c5c' } },
  ],

  // --- Archetype: Milo
  ka24d5c4c: [
    { name: 'Watney', finish: { body: '#dc7834', plate: '#26222a', face: '#e8e4e4', lamp: '#a43844', eye: '#241f24', mouth: '#b04450', trim: '#ece4dc', gear: '#e08038', box: '#2c282c', base: '#302c30', pack: '#38343a' } },
    { name: 'Banasel', finish: { body: '#d8182c', plate: '#d41c30', face: '#f0dcd4', lamp: '#5c80c0', eye: '#5478bc', mouth: '#c42c38', trim: '#f0d8cc', gear: '#7c88d0', box: '#5c4c94', base: '#8ca4dc', pack: '#f0c42c' } },
    { name: 'Synapse', finish: { body: '#20347c', plate: '#1c2c6c', face: '#f0b830', lamp: '#f0c03c', eye: '#2858c0', mouth: '#c88c1c', trim: '#2c50b4', gear: '#f0b830', box: '#e8b434', base: '#1c2448' } },
    { name: 'Seen', finish: { body: '#74767c', plate: '#6c6e74', face: '#2cc4b0', lamp: '#8cc4b8', eye: '#1c2024', mouth: '#1c8c80', trim: '#2cb4a4', gear: '#2ca89c', box: '#2c9c94', base: '#3c3e44' } },
    { name: 'Pwned', finish: { body: '#5c58a8', plate: '#5450a0', face: '#a49484', lamp: '#f0c434', eye: '#201c20', mouth: '#c47c6c', trim: '#5450a0', gear: '#2c8c78', box: '#b83440', base: '#6460b0', pack: '#e8c044' } },
  ],

  // --- Goldenstar Keycap: Wojtek
  kfb3b30ad: [
    { name: 'Po', art: 'wojtekpo', finish: { body: '#ece4d0', muzzle: '#f4f0e4', nose: '#1f1c1e', eye: '#f4f4f4', pupil: '#f4f4f4', ear: '#242226', beret: '#4c7c2c', badge: '#e4e4e8', cigar: '#7c4c2c', ember: '#6c9c3c', base: '#26262a' } },
    { name: 'Rambear', art: 'wojtekrambear', finish: { body: '#f08c1c', muzzle: '#f4ece0', nose: '#dc9c78', eye: '#e8d83c', pupil: '#2c2820', ear: '#2c2622', beret: '#a42420', badge: '#dcdce4', cigar: '#b8202c', ember: '#c8283c', base: '#8c9c94' } },
    { name: 'Comedian', art: 'wojtekcomedian', finish: { body: '#f0ece0', muzzle: '#f2eee4', nose: '#d8241c', eye: '#d8c84c', pupil: '#2c2420', ear: '#40542c', beret: '#50682c', badge: '#8c3c28', cigar: '#7c4c34', ember: '#4ca4a4', base: '#2c5c4c' } },
    { name: 'Pink Panther', art: 'wojtekpink', finish: { body: '#ec4c78', muzzle: '#f8c4d0', nose: '#d83c50', eye: '#ecd43c', pupil: '#3c2c24', ear: '#ec8ca4', beret: '#f4ece8', badge: '#d8d4d8', cigar: '#8c2c38', ember: '#c43c50', base: '#2c8c80' } },
    { name: 'Puffs', art: 'wojtekpuffs', finish: { body: '#ec5424', muzzle: '#f4884c', nose: '#1f1c1e', eye: '#ecc83c', pupil: '#2c2420', ear: '#d84c28', beret: marble('#3cb4b8', '#d46cc0', '#5c9c5c'), badge: '#c49cd4', cigar: '#c47c4c', ember: '#e8a43c', base: '#6c2c84' } },
  ],

  // --- Goldenstar Keycap: Leo
  ka297fc72: [
    { name: '1976', finish: { body: '#c42028', cat: '#6c342c', nose: '#ec641c', eye: '#4cd4cc', fang: '#ec5c1c', mane: '#4cccc4', crown: '#d0242c', frame: '#1cbca8', face: '#f4b428', side: '#f4b830' } },
    { name: 'Laser', finish: { body: '#3c2c84', cat: '#2c2844', nose: '#74d4c4', eye: '#3cb4bc', fang: '#2a2640', mane: '#e8405c', crown: '#44308c', frame: '#5cc8bc', face: '#dc2c50', side: '#e4385c' } },
    { name: 'Gloom', finish: { body: '#ecb888', cat: '#2c4460', nose: '#f0cc9c', eye: '#f45c64', fang: '#f0d0a0', mane: '#f0c494', crown: '#e87c8c', frame: '#d45c84', face: '#f06470', side: '#ec5c68' } },
    { name: 'Kaiju', finish: { body: '#28483c', cat: '#5c3c38', nose: '#f0dca8', eye: '#f4742c', fang: '#f0dcb0', mane: '#f06424', crown: '#2c5444', frame: '#ec5420', face: '#ecd4a4', side: '#ecd8ac' } },
    { name: 'Underrated', finish: { body: '#cc1c5c', cat: '#50307c', nose: '#d43c74', eye: '#e84c78', fang: '#ec5c8c', mane: '#ecdcc4', crown: '#fcd81c', frame: '#34b8dc', face: '#e4dcd0', side: '#f4e04c' } },
  ],

  // --- Gooey Keys: 20XX
  k90aae900: [
    { name: 'Cyberwar', finish: { body: { c: ['#6438a8', '#d45cb4', '#fc6c98'], mix: 'fade', axis: 'z' }, jaw: { c: ['#5430a0', '#a44cac', '#f86494'], mix: 'fade', axis: 'z' }, hole: '#4c2478', ground: '#5c34a4' } },
    { name: 'Contrast', finish: { body: { c: ['#5c6c80', '#c0c8d0', '#eceef0'], mix: 'fade', axis: 'z' }, jaw: { c: ['#4c5868', '#a4b0bc', '#e0e4e8'], mix: 'fade', axis: 'z' }, hole: '#16181c', ground: '#24282e' } },
    { name: 'Profits', finish: { body: metal('#c89c34', '#f4dc84', 0.12), jaw: metal('#b48c2c'), hole: '#4c3810', ground: metal('#a07c28') } },
    { name: 'Sinners', finish: { body: '#ec1c2c', jaw: '#cc1c28', hole: '#1c1618', ground: '#2c2426' } },
    { name: 'Bubbleyurm', seed: 2, finish: { body: { c: ['#e048b8', '#dc48b4', '#1ca4a8', '#1ca4a4'], mix: 'fade', axis: 'x', flake: '#e8e44c', density: 0.07 }, hole: '#4c3470', ground: { c: ['#c83ca4', '#c43ca0', '#148c90', '#14888c'], mix: 'fade', axis: 'x' } } },
  ],

  // --- Pretty Petite Crafty: Nakama
  k51361e08: [
    { name: 'Nakama Sky Blue', finish: { body: '#5aa8ee', ear: '#f4f1ec', blush: '#f08a8c' } },
    { name: 'Nakama Sunshine', finish: { body: '#fbd21c', ear: '#f4f1ec', blush: '#f58a60' } },
    { name: 'Nakama Glass Cherry', finish: { body: clear('#d8202a', 0.35), ear: '#f4f1ec', blush: '#f29a96' } },
    { name: 'Nakama Glass Violet', finish: { body: clear('#7a4cc0', 0.35), ear: '#f4f1ec', blush: '#f58a9a' } },
    { name: 'Nakama Blackpink', finish: { body: '#f7a8b0', rim: '#201d22', ear: '#201d22', muzzle: '#f4f1ec', blush: '#f7a8b0' } },
  ],
  // --- Klaykaps: Melly
  kd8d1f97f: [
    { name: 'Original', finish: { body: '#f0ebe8', blush: '#f0a08c' } },
    { name: 'Moo Moo', art: 'mellymoo', finish: { body: '#f2f1f4', belly: '#dba6c8', blush: '#f2bcc4' } },
    { name: 'Café Latte', finish: { body: '#dfc8a2', arm: '#ecdcc0', foot: '#6a3a22', blush: '#ece0cc' } },
    { name: 'Melon Ramune', finish: { body: '#a6dcae', foot: '#62b43a', belly: '#f1f4ee', blush: '#e8807a', eye: '#12303c' } },
    { name: 'Grape Ripple', finish: { body: { c: ['#f5f1f6', '#ecdcee', '#c08ccb'], mix: 'marble', scale: 1.7 }, arm: '#f3eef4', foot: '#84149c', eye: '#a03cb8' } },
  ],
  // --- Rath: Keyriboh
  k84178f44: [
    { name: 'OG V2', finish: { body: '#6e4a32', eye: '#1b1a1e', pupil: '#f6f4f2', paw: '#5cc050', claw: '#e89a3c' } },
    { name: 'Keyribohrn V2', finish: { body: '#f0eeea', eye: '#1b1a1e', pupil: '#cfcfd2', paw: '#4cae3c', claw: '#e0b040' } },
    { name: 'GMK Pink on Navy V2', finish: { body: '#2e4684', eye: '#ee7cc0', pupil: '#f4e8f0', paw: '#ee7cc0', claw: '#f2f0f0' } },
    { name: 'Grinch V2', finish: { body: flaked('#52d63a', '#a8f68c', 0.2), eye: '#f8d818', pupil: '#1b1a1e' } },
    { name: 'Jigglypuff V2', finish: { body: '#f7a59a', eye: '#3f8a90', pupil: '#59a4a8' } },
  ],
  // --- Yu.Keys: Rami
  kc111f32f: [
    { name: 'Fledgling', art: 'ramiheart', finish: { body: '#34325e', face: '#f4f2f2', horn: '#f6788e', blush: '#f8a0ac' } },
    { name: 'Lavender', finish: { body: '#9cb0f0', face: '#ebebf4', horn: '#5232c0', foot: '#dfe2f0' } },
    { name: 'Pilot', finish: { body: '#f0efee', face: '#a8d6f4', horn: '#cdaaac', arm: '#f0efee', foot: '#b0a8b4', eye: '#5a86a4' } },
    { name: 'Yip Yip', finish: { body: '#f0efee', face: '#96929c', horn: '#34506a', arm: '#33404e', foot: '#33404e' } },
    { name: 'Ti-Rami-Su', finish: { body: '#6a3622', face: '#f0e8e0', horn: '#e6cc98', foot: '#e8c49a', blush: '#dfa48c' } },
  ],
  // --- Blank Works: Mooing
  kf9ff5cc8: [
    { name: 'OG', art: 'mooingspots', finish: { body: '#f3f2f0', muzzle: '#f8b4b4', horn: '#f0b8b4', collar: '#cc2430', bell: '#f8c820' } },
    { name: 'Daisy', art: 'mooingdaisy', finish: { body: '#6cc8e6', muzzle: '#eef3f6', eye: '#eef3f6', horn: '#f4dc28', collar: '#eef3f6', bell: '#ecd820' } },
    { name: 'Caramel', art: 'mooingcaramel', finish: { body: '#f4ebc8', muzzle: '#f2a844', eye: '#d8662a', horn: '#ee9a34', collar: '#f3f0ea', bell: '#b8683a' } },
    { name: 'Tiffany', art: 'mooingtiffany', finish: { body: '#48c0b0', muzzle: '#f0f3f2', eye: '#f0f3f2', horn: '#f0f3f2', collar: '#f0f3f2', bell: '#f0f3f2', slot: '#8a9a98' } },
    { name: 'Pocket', art: 'mooingpocket', finish: { body: '#2f9cd2', muzzle: '#f3f3f4', horn: '#2f9cd2', collar: '#b8202c', bell: '#f4c41c' } },
  ],
  // --- Craftkey: Dolly
  k296acfc1: [
    { name: 'Otis', art: 'dollyotis', finish: { body: '#f0eeec', trim: '#5cb4b4', face: '#f3f0ee', iris: '#8cc8ec', nose: '#f0889c', ear: '#f0eeec', inner: '#f0889c', collar: '#c07098', badge: '#5a2c30', knot: '#5cb4b4', clip: '#f07898' } },
    { name: 'Samhain', art: 'dollysamhain', finish: { body: '#f8762a', trim: '#1f9a44', face: '#9a4cb0', iris: '#f4e01c', ear: '#9a4cb0', inner: '#5c3468', collar: '#f8762a', knot: '#1f9a44', clip: '#f07898' } },
    { name: 'Milli', art: 'dollymilli', finish: { body: '#2a272c', trim: '#ecd4dc', face: '#b4b4c8', iris: '#cfe04c', ear: '#2a272c', inner: '#f0a0b4', collar: '#5c5c6c', badge: '#d8dc84', knot: '#ecd4dc', clip: '#b8bcd0' } },
    { name: 'Creep', art: 'dollycreep', finish: { body: '#7a4a98', trim: '#a08cdc', face: '#48c886', iris: '#e87cb0', ear: '#54dc94', inner: '#1f9a60', collar: '#c03c74', badge: '#48c886', knot: '#e8407c', clip: '#f46cac' } },
    { name: 'Dreamy', art: 'dollydreamy', finish: { body: '#c4a4e6', trim: '#c088dc', face: '#f8e0ec', iris: '#8ca0d8', nose: '#f46c94', ear: '#2a272c', inner: '#ee4c8c', collar: '#e84484', badge: '#38a4a8', knot: '#ecc040', clip: '#8cc4ec' } },
  ],
  // --- Matae Keycaps: Pompokey
  kde70ca36: [
    { name: 'OG', finish: { body: '#cdb8a4', mask: '#a89684', patch: '#7c6858', inner: '#6c5a4c', tail: '#7c6654', stripe: '#ece0d6', paw: '#dccab8', pad: '#7c6c5e' } },
    { name: 'Peppermint', finish: { body: '#7cd4b8', mask: '#f1f1ef', ear: '#f1f1ef', eye: '#3c4648' } },
    { name: 'Red Velvet', finish: { body: '#8e3440', mask: '#f1eeec', ear: '#f1eeec', tail: '#f1eeec', stripe: '#8e3440', eye: '#3c4648' } },
    { name: 'Weird', finish: { body: '#2c2b2f', mask: '#d4f83c', ear: '#d4f83c' } },
    { name: 'Lakers', finish: { body: '#4a356e', mask: '#f6b83c', ear: '#f6b83c' } },
  ],
  // --- 2Tcraft: Leo
  k318443fa: [
    { name: 'Noel', finish: { body: '#8cccf0', face: '#eef4f7', ear: '#f4a898' } },
    { name: 'Rosie', finish: { body: '#fa9c84', face: '#fab4a4', eye: '#2c8c64', iris: '#2c8c64', nose: '#fa8c78' } },
    { name: 'Rainbow', art: 'leorainbow', finish: { body: '#f0f0f0', face: '#f2f2f2', ear: '#f0f0f0', eye: '#3c3c42', nose: '#4a3a34' } },
    { name: 'Carbon', art: 'leocarbon', finish: { body: '#34363c', mane: '#f8842a', face: '#f6efd0', ear: '#34363c', eye: '#34363c', iris: '#e8701c', nose: '#f8842a', toe: '#f6efd0' } },
    { name: 'Yellow Magic', finish: { body: metal('#e6d01c'), face: '#dcecf4', ear: '#f4b4c8', nose: '#f09cb4' } },
  ],
  // --- Sandun: Sugar
  k47e72f42: [
    { name: 'White', finish: { body: '#f2f1ee' } },
    { name: 'Shoko Sky', finish: { body: '#b4dcee', belly: '#f4f6f5', beak: '#8aa4b4', foot: '#a4bccc' } },
    { name: 'Olivia Pink', finish: { body: '#f2ccc0', beak: '#ea7466' } },
    { name: 'Brown', finish: { body: '#b87c5e' } },
    { name: 'Olivia Black', finish: { body: '#3a393c', eye: '#605e66', beak: '#e8a89c', foot: '#d8d4d0' } },
  ],
  // --- Matae Keycaps: Nezukey
  k3ad125fa: [
    { name: 'OG', finish: { body: '#a87858', hood: '#34404e', face: '#f8dccc', scarf: '#d8222c', paw: '#8c7a58', arm: '#f4d4c0' } },
    { name: 'Fischl', finish: { body: '#46356e', hood: '#a07cc4', face: '#f1edea', nose: '#6c5498', scarf: '#a07cc4', paw: '#46464c' } },
    { name: 'Melody', finish: { body: '#f1f0ee', hood: '#f8a8b8', face: '#efe6d0', nose: '#a4948a', paw: '#a4948a' } },
    { name: 'Pika', art: 'nezukeypika', finish: { body: '#fcd01c', hood: '#33353a', face: '#fcd01c', paw: '#a88a62' } },
    { name: 'Cloudy', finish: { body: '#7e868a', hood: '#a8e0d0', face: '#eeece6', scarf: '#8c9498', paw: '#5c6468' } },
  ],

  // --- Namong: Phantory
  k2b640d87: [
    { name: 'White', finish: { body: '#ececf0', eye: '#1c1b20' } },
    { name: 'Black', finish: { body: '#34353b', rim: '#e4e6ec', face: '#2e2f35', eye: '#8c94a0', mouth: '#6c727c' } },
    { name: 'Chaos Theory (Purple)', finish: { body: '#8c6cc8', face: '#dcd8e6', eye: '#1d1b22' } },
    { name: 'Chaos Theory (Mint)', finish: { body: '#3cb498', face: '#dcdce4', eye: '#1d1b22' } },
    { name: 'Cubed Red', finish: { body: '#cc2028', eye: '#201a1e' } },
  ],
  // --- Kuco: Zero
  ke7b9772: [
    { name: 'OG', finish: { body: '#7cc8ec', hair: { c: '#f07cc8', matte: true }, band: '#b4dc20', skin: '#f2d6be', trim: '#d4dc24', pants: '#5a5466', shoe: '#f0f0ee', sole: '#d8dc24' } },
    { name: 'Vietnam (19 Aug 2022)', art: 'zerostar', finish: { body: '#e4301c', hair: { c: '#f43c20', matte: true }, band: '#f4c420', skin: '#f2d0a4', pants: '#44506c', shoe: '#f0eeea', sole: '#e43424' } },
    { name: 'Badminton (14 Oct 2022)', art: 'zerobadminton', finish: { body: '#1c84d4', hair: { c: '#1c7cd0', matte: true }, band: '#1c3c94', skin: '#ecdccc', eye: '#2c5ca4', trim: '#f0dc2c', pants: '#1c4c90', shoe: '#3cc0cc', sole: '#2898b8', tuft: '#2048a4' } },
    { name: 'Mictlan (16 Sep 2022)', art: 'zeromictlan', finish: { body: '#48b0a4', hair: { c: '#f07c1c', matte: true }, band: '#7cc8bc', skin: '#2c2b30', eye: '#f2f0ec', trim: '#f07c2c', pants: '#2c2a30', shoe: '#f0eeea', sole: '#f0801c', tuft: '#2c2b30' } },
    { name: 'Taro', art: 'zerotaro', finish: { body: '#8450c4', hair: { c: '#7c50b4', matte: true }, band: '#f0a424', skin: '#2ca890', eye: '#4c2c74', trim: '#f0a024', pants: '#4c3474', shoe: '#f4a81c', sole: '#e4ccf0' } },
  ],
  // --- Kuco: Tina
  ke671697f: [
    { name: 'OG', finish: { body: '#7cccec', crown: '#f0f2ea', right: '#8cd414', brim: '#a0dc24', stud: '#e4e8d4', scarf: '#f078bc', skin: '#eed0b4', stripe: '#e0e02c', zip: '#dce0d8', hem: '#2e2e36', pants: '#5e5a6a', shoe: '#f0f2f0' } },
    { name: 'Nike (4 Nov 2022)', art: 'tinanike', finish: { body: '#dc2434', crown: '#f0f2f8', left: '#e4242c', right: '#e4242c', brim: '#e02834', stud: '#f0f0f4', scarf: '#2e2e34', skin: '#ece4de', stripe: '#f0eef0', hem: '#eeecea', pants: '#2e2c32', shoe: '#e02438' } },
    { name: 'Badminton (14 Oct 2022)', art: 'tinabadminton', finish: { body: '#1c84d4', crown: '#38c0e4', left: '#1c7cd8', right: '#1c6cc8', brim: '#f0e440', stud: '#38c0e4', scarf: '#24489c', skin: '#dccbbf', eye: '#2c5ca4', stripe: '#4cb8e4', zip: '#e8e060', hem: '#1c60b0', pants: '#1c4880', shoe: '#38bccc', sole: '#2494c4' } },
    { name: 'Seika (17 Mar 2023)', art: 'tinaseika', finish: { body: '#f0cc1c', crown: '#f4d01c', right: '#32343c', brim: '#363842', stud: '#f2f0ea', scarf: '#f0cc1c', skin: '#eee6d6', stripe: '#f0ede4', hem: '#eeebe0', pants: '#36363e', shoe: '#f0cc1c' } },
    { name: 'BLink (31 Mar 2023)', art: 'tinablink', finish: { body: '#3c343c', crown: '#f8b0c4', right: '#322c32', brim: '#f43c84', stud: '#f48cb0', scarf: '#f45894', skin: '#f4b0bc', stripe: '#f45890', zip: '#f43c80', hem: '#3a3038', pants: '#3e343c', shoe: '#f86c9c', sole: '#f4d4dc' } },
  ],
  // --- meof: BUNN
  kedd8958d: [
    { name: 'Origami', art: 'bunncrane', finish: { body: '#34353c', bolt: '#ece0c4', hand: '#ece4d8', screen: { c: ['#1a1428', '#2e1c54'], mix: 'marble', flake: '#8c7cec', density: 0.16 } } },
    { name: 'Lunar Tiger', art: 'bunntiger', finish: { body: '#f4b420', ear: '#f4b420', bolt: '#f8e488', hand: '#f8e0a0', screen: '#f8bc2c' } },
    { name: 'Gengar', art: 'bunngengar', finish: { body: { c: ['#7c2cc4', '#4c2084', '#2e1c44'], mix: 'fade', axis: 'z', clear: 0.35 }, rim: '#2e2438', ear: '#28222e', bolt: '#f47868', hand: { c: '#3c2468', clear: 0.3 }, foot: { c: '#7c38c0', clear: 0.4 }, screen: { c: '#341c34', flake: '#8c3c6c', density: 0.2 } } },
    { name: 'Bouquet', art: 'bunnbouquet', finish: { body: '#f4b8a8', bolt: '#f8ece4', hand: '#f8eee6', screen: '#f4b0a0' } },
    { name: 'Cookie Monster', art: 'bunnmonster', finish: { body: '#1c60bc', bolt: '#f4d470', hand: '#f4d880', screen: '#2068c4' } },
  ],
  // --- Omega Keycaps: Oreo
  k68b21986: [
    { name: 'Ninja.O', finish: { body: '#f08828', helmet: '#646a72', face: '#f4daa8', patch: '#c46828', brow: '#94401c', white: '#f6ece0', eye: '#30283a', muzzle: '#f4e6d0', nose: '#3a2a28', goggle: '#4058a0', lens: '#a4e0d0', badge: '#f2efe8', skull: '#6cc4d8', tape: '#cce8e0' } },
    { name: 'Harley Quinn', art: 'oreoharley', finish: { body: '#f0e4b4', helmet: '#34385c', face: '#f2e8de', patch: '#1c40a0', brow: '#ac7c5c', white: '#e8e4ea', eye: '#1c4c94', muzzle: '#e0dcea', goggle: '#1c40a0', lens: '#6c9cd0', badge: '#f2f0ec', skull: '#f4d81c', tape: '#28305c', line: '#7c7488' } },
    { name: 'Silent', finish: { body: '#3e4046', helmet: '#2e2f35', face: '#dcdee0', patch: '#54565c', brow: '#3e4046', white: '#e6e8ea', eye: '#17171b', muzzle: '#d8dce0', goggle: '#2a2b30', lens: '#e8ecee', badge: '#eceef0', skull: '#5c6066', tape: '#f0f2f4' } },
    { name: 'Matcha Espresso', finish: { body: '#98d060', helmet: '#e48434', face: '#f0f0e4', patch: '#348434', brow: '#3c882c', eye: '#3a2a24', muzzle: '#f6f6ee', nose: '#64381e', goggle: '#84502e', lens: '#bce8c0', badge: '#f2f0e4', skull: '#50b4e0', tape: '#8cd0ec' } },
    { name: 'D.Va', finish: { body: '#98c4e8', helmet: '#5c88d0', face: '#f490b8', patch: '#9040bc', brow: '#5c44c4', white: '#f0ecf4', eye: '#4c24a4', muzzle: '#f6eee6', nose: '#ec306c', goggle: '#5834bc', lens: '#50bce0', badge: '#5c48c8', skull: '#f4f2f0', tape: '#f4f0d0' } },
  ],
  // --- SodieCaps: Catnap
  k1d8abb7f: [
    { name: 'Black Hypersleep', art: 'catnapblack', finish: { body: '#2e2c30', ear: '#f4ccd0', eye: '#f8b42c', blanket: { c: ['#8cd4e0', '#8cd4e0', '#6450bc'], mix: 'marble', scale: 3.4 } } },
    { name: 'Nine Iota', art: 'catnapiota', finish: { body: '#f4f2f0', ear: '#f2ece8', eye: '#48ccb4', pupil: '#48ccb4', nose: '#943030', blanket: '#b82a26' } },
    { name: 'Excite', art: 'catnapexcite', finish: { body: '#9498a2', ear: '#b8b0a6', eye: '#8c5c38', pupil: '#2a2322', nose: '#3a3036', blanket: '#a49cec' } },
    { name: 'Depresso', art: 'catnapdepresso', finish: { body: '#4c9ce0', ear: '#4c34a4', eye: '#f0eef6', pupil: '#f0eef6', nose: '#4c70b8', blanket: '#3a3a40' } },
    { name: 'Jiji', art: 'catnapjiji', finish: { body: '#2a2a2f', ear: '#54449c', eye: '#f6f3ee', pupil: '#f6f3ee', nose: '#f48098', blanket: '#f87c5c' } },
  ],
  // --- Jibii: Ung Ing'
  k4373f715: [
    { name: 'Pika Pika', finish: { body: '#f4bc1c', head: '#eef4ec', earl: '#262a34', eye: '#20263a', blush: '#dc2c44', nose: '#e4c050', dot: '#e8dca8', toe: '#d82c44', collar: '#94645a', bell: '#cc1c38', sole: '#bc3030', tip: '#b08c64' } },
    { name: 'MW-Paws', finish: { body: '#7c48b4', head: '#f0eafa', earl: '#8850bc', eye: '#4c1c3c', blush: '#bc8cec', nose: '#6c4c6c', dot: '#c8b8cc', toe: '#9060c8', collar: '#c8b4ea', bell: '#643048', sole: '#dcd4f0', tail: '#d8ccf2' } },
    { name: 'Cotton Candy', finish: { body: '#f49898', head: '#f6ead8', earl: '#f4949a', earr: '#7cc0e8', eye: '#ec9c4c', blush: '#f4d8c0', nose: '#eccca4', dot: '#f0d4b4', toe: '#f4a4a8', collar: '#f08c9c', bell: '#88c8f0', sole: '#7cc4e8', tail: '#f8b8b0', tip: '#f8b880' } },
    { name: 'KBM-Fairy', finish: { body: '#f098b0', head: '#f2eaca', earl: '#3c98c8', earr: '#a86cc4', eye: '#1e1e26', blush: '#f49cb4', nose: '#d4ac50', dot: '#e4d49c', toe: '#b88ce0', collar: '#3ca4cc', bell: '#44c8b0', sole: '#3c98c8', tail: '#3ca0d0' } },
    { name: 'Strawberry Cheesecake', finish: { body: '#f4eac0', head: '#f6e4ca', earl: '#cc1c30', eye: '#20181c', blush: '#e02838', nose: '#e8a040', dot: '#eccca8', toe: '#dc2430', collar: '#f4b4b4', bell: '#d02034', sole: '#ec9c9c', tail: '#dc2844' } },
  ],
  // --- Namong: Tory
  kb1661d44: [
    { name: 'Red Alert', finish: { body: '#b8b6a8', face: '#eae6e0', ear: '#ebe9e3', inner: '#e4482c', phone: '#e8e6e0', eye: '#6c2424', muzzle: '#f4f2ee' } },
    { name: 'Lunch box', finish: { body: '#1e6284', face: '#f2d8b4', visor: '#1e6284', ear: '#f46044', inner: '#f2d8b4', core: '#1e6284', eye: '#205c78', nose: '#f46044', muzzle: '#f8e8cc', belly: '#f46048' } },
    { name: 'Cafe', finish: { body: '#403a3c', face: '#d8b884', visor: '#987850', ear: '#bc9a60', inner: '#ccc8c4', phone: '#e0dcd4', core: '#987850', eye: '#2c2624', nose: '#9c7850', muzzle: '#f4f1ec', belly: '#b89460' } },
    { name: 'Hazakura', finish: { body: '#f6a8b4', face: '#f6e8ca', visor: '#f44460', ear: '#f6eee6', inner: '#ec344c', eye: '#c43c50', muzzle: '#f8f0e0', belly: '#ecdfc4', phone: '#f44c64', core: '#f6eee6' } },
    { name: 'Oni', finish: { body: '#202c78', face: '#bcd2f6', visor: '#70b4f4', ear: '#ece8f6', inner: '#bc3080', phone: '#e8e8f6', eye: '#28387c', nose: '#e8509c', muzzle: '#e8f0fa', belly: '#90c4f6', pad: '#ecedf8' } },
  ],
  // --- Jibii: Mr. Apache
  kec6ddcae: [
    { name: 'Lollipop', finish: { body: '#80c8cc', face: '#ecaab2', ear: '#f2e0e4', brow: '#f4f0f0', frame: '#1f1d22', lens: '#2a282e', nose: '#242226', stache: '#f4f2f2', tip: '#80ccd0', bib: '#eee6e2', paw: '#ec90a4' } },
    { name: 'Carbon', finish: { body: '#f4701c', face: '#e0e0e4', ear: '#707884', brow: '#707a88', frame: '#1f1e22', lens: '#34353c', nose: '#2c2c32', stache: '#707884', tip: '#f4741c', bib: '#545a64', paw: '#444c58' } },
    { name: 'Mango Sticky Rise', finish: { body: '#acb02c', face: '#f6f4e8', ear: '#d4a864', brow: '#f4d840', frame: '#f0dc50', lens: { c: '#f4ec84', clear: 0.3 }, nose: '#d8a878', stache: '#f8bc20', bib: '#cc942c', paw: '#c0b03c' } },
    { name: 'Ember', finish: { body: '#c82024', face: '#f6eee8', ear: '#d8503c', brow: '#c42024', frame: '#f09870', lens: { c: '#f8b088', clear: 0.3 }, nose: '#c82824', stache: '#c41c24', bib: '#f4902c', paw: '#f4d020' } },
    { name: 'Pink Gray', finish: { body: '#707080', face: '#dc9296', ear: '#d0ccd0', brow: '#ece0e4', frame: '#4c3034', lens: '#5c3438', nose: '#94909a', stache: '#ece8ec', tip: '#9494a0', bib: '#b0acb4', paw: '#dcd8dc' } },
  ],
  // --- T-Lab: Ki
  k40b54bea: [
    { name: 'Krypto', art: 'kikrypto', finish: { body: '#eedfcc', mask: '#f8f4f0', inner: '#ec3464', eye: '#1e1b22', pupil: '#1e1b22', nose: '#e43024', tongue: '#b8302c', pad: '#ec4c7c', belly: '#ecb424' } },
    { name: 'Carbon', art: 'kicarbon', finish: { body: '#e0e8e0', mask: '#eaf0ea', ear: '#34405f', inner: '#34405f', eye: '#2c2c36', pupil: '#2c2c36', nose: '#f4501c', tongue: '#f8801c', paw: '#f4541c', sleeve: '#384a70', belly: '#383a42' } },
    { name: 'Shiba', art: 'kishiba', finish: { body: '#e48c3c', mask: '#f6f2ee', inner: '#ec90a4', eye: '#f2eae2', pupil: '#f2eae2', nose: '#201c1e', tongue: '#ec7484', pad: '#ec808c' } },
    { name: 'Padfoot', art: 'kipadfoot', finish: { body: '#343a3c', eye: '#f8dc20', nose: '#262a2c', tongue: '#f47058', paw: '#303436', pad: '#24282a', sleeve: '#a8a430', belly: '#26282b' } },
    { name: 'Cupid', art: 'kicupid', finish: { body: '#f458a4', mask: '#fbe8f2', ear: '#ec3090', inner: '#fbdcea', eye: '#fbf6f8', pupil: '#fbf6f8', nose: '#e42828', tongue: '#f8309c', pad: '#f83098', sleeve: '#f4a4d0' } },
  ],

  // --- PrimeCaps: Nuther Skull
  k94cec8cc: [
    { name: 'OG', finish: { body: '#bfa294', hole: '#4c3a34', crack: '#5c4640' } },
    { name: 'Nautical Abyss', finish: { body: metal('#b09438'), hole: '#3c3014', crack: '#4c3c18' } },
    { name: 'Mr.Calaca', art: 'nuthercalaca', finish: { body: '#f4f2ee', hole: '#1b191c', eye: '#e8285c', tooth: '#2c90cc', crack: '#b4b0ac' } },
    { name: 'Infernal Gaze', art: 'nuthergaze', finish: { body: { c: '#3c3e44', clear: 0.35 }, hole: '#1c1c20', eye: { c: ['#f08020', '#20b06c', '#2878c8'], mix: 'marble', scale: 2 }, tooth: '#d83c30', crack: '#24242a' } },
    { name: 'Sanity Lost', art: 'nutherclown', finish: { body: '#f2f0ec', hole: '#9ca8ac', eye: '#e8e8e4', tooth: '#dcd8a8', crack: '#c0342c' } },
  ],

  // --- ProjectKey: Void Mask
  ka1d13c2: [
    { name: 'Evictor', finish: { body: '#dcd8d0', dome: { c: '#1c2438', clear: 0.25, flake: '#3c5490', density: 0.15 }, eye: '#0c0d14', tooth: '#ece8e0', can: '#e0a41c', ring: '#c88c14', hole: '#2c2a2c' } },
    { name: 'Skeleton', finish: { body: '#e6ded0', dome: clear('#f0ece4', 0.35), eye: '#8c8c88', can: '#e8e2d6', plug: '#d8d0c0', hole: '#6c5c4c' } },
    { name: 'Lunar New Year', finish: { body: '#d0202c', dome: { c: '#f0b41c', clear: 0.4, flake: '#fff0a0', density: 0.25 }, eye: '#b8740c', tooth: '#f4f2ee', can: flaked('#d8a43c', '#fff0b0'), hole: '#5c0c14' } },
    { name: 'Sprint', finish: { body: '#5ca4cc', dome: clear('#e8eaee', 0.35), eye: '#c4ccd4', rim: '#b82820', tooth: '#e8e8ec', can: '#b82c28', ring: '#3c4048', plug: '#e4c42c', hole: '#1c3c54' } },
    { name: 'Happy Halloween 2025', finish: { body: '#f0781c', dome: clear('#5c6c4c', 0.5), eye: '#1c1e20', tooth: '#f0e4c4', can: '#2c3850', ring: '#a4a8b0', plug: '#8c949c', hole: '#542408' } },
  ],

  // --- Hunger Work Studio: Smiling Jack
  kcd9c6ed9: [
    { name: 'Arctic', finish: { body: '#d8d2ca', skull: '#1c74c4', hole: '#0c3870' } },
    { name: 'Brass', finish: { body: metal('#968434'), hole: '#3c3410' } },
    { name: 'Hot Lips', finish: { body: '#f0465c', hole: '#a01c30' } },
    { name: 'Orange on Grey', finish: { body: '#46526c', skull: '#f08024', hole: '#303a50' } },
    { name: 'Absinthe', finish: { body: { c: ['#5c8c34', '#3c4038', '#38383c'], mix: 'fade', axis: 'z' }, skull: metal('#54545a'), hole: '#202024' } },
  ],

  // --- DCcaps: Mini Reaper v2
  k3a0a11d1: [
    { name: 'Kurenai', finish: { body: '#2c2c30', skull: '#e42840' } },
    { name: 'Deep Sea', finish: { body: '#143c84', skull: '#f0b81c', socket: '#b87c10' } },
    { name: 'Minty-Strawberry', finish: { body: '#5cdcc8', skull: '#f07cb8' } },
    { name: 'Patriot', finish: { body: fade('y', '#c01c30', '#c01c30', '#2434a0'), rim: '#c01c30', skull: '#f4f2f0' } },
    { name: '1976', finish: { body: '#3cc4bc', skull: '#5c5654', socket: '#4c4644' } },
  ],

  // --- Suited Up Keycaps: Legion II
  kedad4a49: [
    { name: 'Red Dead', finish: { body: '#4c1418', skull: '#a01c28', mark: metal('#e0a434'), eye: '#f4d878', mouth: '#5c3414', hair: '#8c1c24' } },
    { name: 'Think Different', finish: { body: '#1c2c64', skull: '#c03c30', eye: '#f2f0ec', mouth: '#8c8478', tooth: '#f0c42c', jaw: '#f0c42c', hair: '#ecc030' } },
    { name: 'Lion Dance', finish: { body: '#c02010', skull: '#f0b04c', eye: '#e8a890', mouth: '#b8302c', hair: '#ecac48' } },
    { name: 'Pig’s Pearl', finish: { body: '#a82818', skull: '#f0e8dc', eye: '#e8b838', mouth: '#8c4c14', hair: '#e0b8b0' } },
    { name: 'Ikari', finish: { body: '#5c54c8', skull: '#7468dc', mark: '#f08028', eye: '#7cac24', mouth: '#1c1830' } },
  ],

  // --- Hot Keys Project: Astronskull
  kb5e3c0a1: [
    { name: 'Darkness', finish: { body: '#2c2c32', skull: '#f0e4bc', eye: '#4c4440', pad: '#d82030', visor: clear('#d82434', 0.5) } },
    { name: 'White', finish: { body: '#eceef0', skull: '#f0e4b4', eye: '#1c7c8c', pad: '#3c4450', buckle: '#f0c42c', visor: metal('#6c3c34') } },
    { name: 'Miami', finish: { body: '#38a8e0', skull: '#6c6c74', eye: '#d0243c', pad: '#f05cb4', buckle: '#f0d024', visor: clear('#f8a0d8', 0.6) } },
    { name: 'HKP x Mito - Laser Pink', finish: { body: '#f82c6c', skull: '#f4e8c0', eye: '#e02030', pad: '#24308c', visor: clear('#d088f0', 0.6) } },
    { name: 'Blue / Purple / Purple', finish: { body: '#1c68dc', skull: '#a42cc0', eye: '#e4dcec', pad: '#5cc4e8', nose: '#3c5c8c', visor: clear('#8c2cb0', 0.5) } },
  ],

  // --- LazyCaps: Grimm
  k59446947: [
    { name: 'Eat My Brass', finish: { body: metal('#b8a044'), socket: '#6c5820', nose: '#3c3010' } },
    { name: 'Handsome Boi', art: 'grimmhandsome', finish: { body: '#3c3c42', socket: '#1c1c20', patch: '#f2f0ec' } },
    { name: 'El Diablo', art: 'grimmdiablo', finish: { body: '#e42c1c', socket: '#a01810', patch: '#242428', nose: '#4c1010' } },
    { name: 'CuCO3', finish: { body: { c: ['#b48c90', '#a8bc9c', '#b48c90'], mix: 'marble', flake: '#b8f0d0', density: 0.12 }, brow: '#b0643c', socket: '#8c9488', jaw: '#ac7058', patch: '#a4643c' } },
    { name: 'Freezer Burn', art: 'grimmfreezer', finish: { body: flaked('#2c5cb0', '#a8d0f8', 0.2), brow: '#e4ecf4', socket: flaked('#1c3c84', '#a8d0f8', 0.3), jaw: flaked('#24509c', '#a8d0f8', 0.2) } },
  ],

  // --- Unknown Keycaps: Stoner “the OG”
  kd302a506: [
    { name: 'Hellboi', art: 'stonerhellboi', finish: { body: '#d82c1c', face: '#d42418', glass: '#e03020', eye: '#f0e06c', lid: '#a81820', stache: '#5c1410', smoke: '#f4e8a0', hand: '#b41c18', sleeve: '#7c1c18', collar: '#f0d864' } },
    { name: 'Frank', art: 'stonerfrank', finish: { body: '#2c2e2c', face: '#7cb828', glass: '#90d030', eye: '#34363c', pupil: '#101014', lid: '#5c7c28', stache: '#4c6428', smoke: '#ece4a8', hand: '#94c43c', sleeve: '#90803c', collar: '#a8c068' } },
    { name: 'DeadBeige', art: 'stonerdead', finish: { body: '#c0c0b4', face: '#b4b8ac', glass: '#c4c8bc', eye: '#e4e4dc', pupil: '#e4e4dc', lid: '#dcdcd4', stache: '#d4d4cc', smoke: '#dcdcd4', hand: '#b8bcb0', sleeve: '#c0c4b8' } },
    { name: 'NoFeez', art: 'stonernofeez', finish: { body: '#c484e0', face: '#dcdce4', glass: '#e8e8ee', eye: '#2c2830', lid: '#cc80e4', stache: '#e4e4ea', smoke: '#d08ce8', sleeve: '#bc70d8' } },
    { name: 'Doraemon', finish: { body: '#38a8e4', face: '#eceef0', lid: '#b4bcc4', nose: '#d82420', stache: '#28282c', sleeve: '#1c78c4', collar: '#d02420' } },
  ],

  // --- Fraktal Kaps: SkEarleton
  kbab55634: [
    { name: 'Karbon', finish: { body: '#e0502c', skin: '#2c2c30', bone: '#f0e4c4', eye: '#f4f0e4', socket: '#e04820', stache: '#ec7428', tooth: '#f0e8d0', tie: '#28282c' } },
    { name: 'Deep-Fried Fortune', finish: { body: { c: '#e4e6ea', flake: '#ffffff', density: 0.15 }, skin: metal('#cca45c'), bone: '#2c2c32', socket: '#1c1c20', stache: '#ece4d4', hollow: '#101014', tooth: '#34343a', fang: '#2c2c32' } },
    { name: 'Green With Envy', finish: { body: '#0c6c38', skin: '#50b42c', bone: '#e0e2d0', eye: '#f0f0e8', socket: '#8cb0a4', stache: '#107848', hand: '#48ac28', line: '#8cc4a4' } },
    { name: 'Poseidon’s Passion Project', finish: { body: '#34a8c8', skin: '#1c6cac', bone: metal('#b89464'), eye: '#f0f0ec', socket: '#7c6048', stache: '#bc9c6c', tooth: '#f2f2f0', line: '#b0b4b4' } },
    { name: 'Goldmember', finish: { body: { c: ['#98702c', '#6c4c18', '#b88c38'], mix: 'marble', scale: 0.5, flake: '#f8e08c', density: 0.3 }, skin: { c: ['#98702c', '#6c4c18', '#b88c38'], mix: 'marble', scale: 0.5, flake: '#f8e08c', density: 0.3 }, bone: { c: ['#98702c', '#6c4c18', '#b88c38'], mix: 'marble', scale: 0.5, flake: '#f8e08c', density: 0.3 }, eye: '#f4f4f4', socket: '#f0f0f2', tooth: '#f2f2f6', hand: '#ececf2', tie: '#e4e4f0' } },
  ],

  // --- Hot Keys Project: Deadhead
  kee620c40: [
    { name: 'Gloomy (Translucent orange eyes)', finish: { body: '#c4c0be', brain: '#1c8c90', eye: '#ffb030', hem: { c: ['#d8d8dc', '#d88434', '#a8d4d8'], mix: 'marble' } } },
    { name: 'Pink Brain', finish: { body: '#38383c', brain: '#f028a0', eye: '#40f490' } },
    { name: 'Octopus (Translucent red eyes and blue brain)', finish: { body: '#5c24d8', brain: clear('#6cc4f0', 0.3), eye: '#3c1c20', stitch: '#d42420', hem: { c: ['#5c24d8', '#d4e430'], mix: 'marble' } } },
    { name: 'Winter Wonderland', finish: { body: '#78a4bc', brain: '#f0a8c4', eye: '#f0dc24', stitch: '#a8a890' } },
    { name: 'Halloween Edition', finish: { body: '#1c9c4c', brain: { c: ['#8c2cb4', '#e42c28'], mix: 'split', axis: 'x' }, eye: '#f06cd0', stitch: { c: ['#5c2ca0', '#e06c2c'], mix: 'split', axis: 'x' }, hem: { c: ['#1c9c4c', '#6c2ca0'], mix: 'marble' } } },
  ],

  // --- MelonKeys: Kamikaze
  k53bb8e39: [
    { name: 'Olympus - Zeus', finish: { body: '#6a6a74', brow: '#ece6e2', brow2: '#2c9a58', jewel: '#f4a41c', crest: '#2a8c50', horn: '#2f9a58', beak: '#f6a71c', lid: '#f0a020', eye: '#4a9c6c', cheek: '#b8a8a4', chin: '#d89a24', braid: '#d8d0cc' } },
    { name: 'Carbon', finish: { body: '#5a5654', brow: '#d8d0bc', jewel: '#a49a90', crest: '#4c4a4a', beak: '#a08c84', lid: '#cfc6b2', eye: '#d8582c', cheek: '#b0a898', chin: '#cc4c28', braid: '#d8542c' } },
    { name: 'Taro', finish: { body: '#5c4a78', brow: '#8c62ac', jewel: '#eba04c', crest: '#54b4b0', horn: '#eaa254', beak: '#a87cc4', lid: '#54b0b0', eye: '#e8983c', cheek: '#7c589c', chin: '#4caaa8', braid: '#eba85c' } },
    { name: 'Metro', finish: { body: '#34363c', brow: '#4478a4', jewel: '#f0502c', crest: fade('z', '#f0502c', '#f8c83c'), horn: '#f2582c', beak: '#4676a0', lid: '#5a9cb0', eye: '#f0cc3c', cheek: '#d8b430', chin: '#ea4c2c', braid: '#e84c2c' } },
    { name: 'Cocoa Prince', finish: { body: '#6c4434', brow: '#ecc49a', jewel: '#f0bc90', crest: '#6a4030', beak: '#ecbc8c', lid: '#e4b88c', eye: '#c4dccc', cheek: '#74463a', chin: '#8c3c40', braid: '#7cdcc4' } },
  ],
  // --- Lividity: Wormhog
  k29852343: [
    { name: 'Ariel', finish: { body: '#84e4e4', ear: '#ee2c34', worm: '#4a2c8c', ring: '#25242a', eye: '#f6f4f2', nose: '#25242a', tongue: '#ec2830' } },
    { name: 'Green Tea', finish: { body: '#a4a8ac', ear: '#2a292c', worm: '#2cb058', ring: '#2a292c', eye: '#f4f2f0', nose: '#2a292c', mouth: '#2e2c30', tongue: '#eec0c8' } },
    { name: 'Cavity Filling', art: 'wormhogpatch', finish: { body: '#fcd42c', ear: '#f6f2ec', worm: '#ec3c28', ring: '#ea3824', eye: '#f8f4f0', nose: '#f8f2ee', tusk: '#f8f4f0', tongue: '#ea3626' } },
    { name: 'Turdalicious', finish: { body: '#10807c', ear: '#25262c', worm: flaked('#6c4a4c', '#f04cd0', 0.35), ring: '#26262c', eye: flaked('#74504c', '#f04cd0', 0.3), nose: '#f8c0dc', tusk: '#26262c', mouth: '#1c4448', tongue: '#f6bcd4' } },
    { name: 'Oni 1', art: 'wormhogsmudge', finish: { body: '#b41c24', ear: '#f4ece8', worm: '#26242a', ring: '#a81a22', eye: '#f6f2f0', nose: '#27252a', tusk: '#f6f2f0', tongue: '#e42830' } },
  ],
  // --- Suited Up Keycaps: Flex
  k131cb4d3: [
    { name: 'Hip Drive Purple', finish: { body: '#5a38b4', face: '#bcaee0', eye: '#f6f4fa', mouth: '#5c4a90' } },
    { name: 'Cardio-Free Verde', finish: { body: '#2c8c3c', face: '#a4d07c', chest: '#78b878', eye: '#f6f6ec', mouth: '#3c7438' } },
    { name: 'Nanograph', finish: { body: '#f4682c', face: '#f4cfc0', chest: '#8c8880', belly: '#4a4846', eye: '#f6f4f0', mouth: '#a45448' } },
    { name: 'Infinitum', finish: { body: flaked('#2c2b2e', '#e8c878', 0.1), face: '#8a8a90', chest: '#7c7c84', eye: '#f6f6f6', mouth: '#34343a' } },
    { name: '‘Murican Pride', finish: { body: '#2c34b8', face: '#ec3844', eye: '#f6f4f2', mouth: '#7c1c30' } },
  ],
  // --- Suited Up Keycaps: Duke v1
  k5ad58e68: [
    { name: 'Full Breed (Dark)', finish: { body: '#6a4034', ear: '#3a3032', socket: '#2e2628', eye: '#5a4038', flew: '#f4eeea', nose: '#2c2628', chin: '#3e3230', lip: '#2c2426', blaze: '#f0e8e4' } },
    { name: 'French Breed', finish: { body: '#3a3e48', flew: '#f2ecea', nose: '#2a282c', chin: '#e8dcd8', lip: '#3a3438', socket: '#2a2a30', blaze: '#eee8e6' } },
    { name: 'Best Friend Blue', finish: { body: '#3c94e4', eye: '#e8f0f8', lip: '#2c74c4' } },
    { name: 'Loverpup Pink', finish: { body: '#f4a8bc', eye: '#e86c90', lip: '#d87c94' } },
    { name: 'Tiffany Tone', finish: { body: '#74bccc', ear: '#26282c', socket: '#26282c', flew: '#f6f4f2', nose: '#26262a', chin: '#f4f2f0', lip: '#4c484c', blaze: '#f4f2f0' } },
  ],
  // --- CozCaps: Growler
  k1084305b: [
    { name: 'Neon Glow', finish: { body: '#4cea74', eye: { c: '#4c2468', flake: '#c49ae0', density: 0.12 }, patch: '#8a9498', strap: '#7a8488', nose: '#2c9cd8' } },
    { name: 'Zested', finish: { body: '#1c94ec', eye: { c: '#34245c', flake: '#b49ad8', density: 0.12 }, patch: '#9a9698', strap: '#8c8a90', nose: '#f4702c' } },
    { name: 'Royal Guard', finish: { body: '#3c3a40', eye: metal('#94aac4'), patch: '#8c34ac', strap: '#8c3ca4', nose: '#d0c4e4' } },
    { name: 'Albino', finish: { body: '#f0ecea', eye: '#dc1c34', patch: metal('#4c4a48'), strap: '#5a5654', nose: '#e2e0d6' } },
    { name: 'RGB Bling', finish: { body: '#c41c34', eye: metal('#2c8cd4'), patch: '#dce8cc', strap: '#e4dcd4', nose: metal('#2cac4c') } },
  ],
  // --- Alpha Keycaps: Alpha Ape
  k879cbdc7: [
    { name: 'Major Lazer', finish: { body: '#5a4a9c', brow: '#f45c70', socket: '#2c2648', eye: '#6cc0c4', tusk: '#64d8e4' } },
    { name: 'Carbon', finish: { body: '#6a685e', brow: '#f4682c', socket: '#2c2a26', eye: '#f0d8b4', tusk: '#f6f0dc' } },
    { name: 'Submariner (Revised Aquanaut)', finish: { body: '#3a4660', brow: '#20609c', socket: '#1a2234', eye: '#f0bc2c', tusk: '#f8cc34' } },
    { name: 'DK’s Banana', finish: { body: '#f8d834', brow: '#8cd85c', eye: '#4c3c38', tusk: '#4c3a38', socket: '#dcc02c' } },
    { name: 'Yeti', finish: { body: '#a8dcf4', brow: '#5c9cc4', socket: '#5488b0', eye: '#e43c30', tusk: '#f4f6f8' } },
  ],
  // --- Keyzen: Ari
  k1c7f504d: [
    { name: 'OG', art: 'ariwink', finish: { body: '#c4b8dc', moon: '#f8ecac', eye: '#26242a' } },
    { name: 'Melona S', finish: { body: '#f0b4bc', moon: '#ecc0a4', eye: '#f0f0f8', mouth: '#f4eef0' } },
    { name: 'Starpaw', art: 'aripair', finish: { body: '#dce0f4', horn: '#7cd0e8', moon: '#25243c', eye: '#f8d4dc', mouth: '#f49ca4', claw: '#3cb8dc' } },
    { name: 'Cafe', art: 'ariclaw', finish: { body: '#dca468', horn: '#8c6850', moon: '#f8f4ec', eye: '#f8f6f0' } },
    { name: 'Mint', finish: { body: '#4cc8b0', horn: '#f0bca4', moon: '#f0c0a8', eye: '#f2f4f2', mouth: '#f2f2ee' } },
  ],
  // --- Bro Caps: Rustler
  k5bfdd6a2: [
    { name: 'Vicious Violet', finish: { body: '#6c5478', face: '#c89cf0', eye: '#8c74e0', pupil: '#1c1824', hollow: '#38264c' } },
    { name: 'Grinched', finish: { body: '#5cd04c', face: '#94ec7c', eye: '#dc2c20', hollow: '#2c6c28' } },
    { name: 'Yeti', finish: { body: '#ecebea', face: '#e4a084', eye: '#dc3028', hollow: '#8c6458' } },
    { name: 'Purple Drank', finish: { body: '#64487c', face: '#8c80e4', eye: '#ec4c9c', hollow: '#3a2850' } },
    { name: 'Bubble Trouble', finish: { body: '#ff5c9c', hollow: '#d8306c' } },
  ],
  // --- Bro Caps: Toadster
  k6fa83482: [
    { name: 'Toadtoro', art: 'toadstertoro', finish: { body: '#5c564c', eye: '#f0ece4', pupil: '#1c1a1c', mouth: '#2c2a26' } },
    { name: 'Huttster', finish: { body: '#1c9468', belly: '#d8d0c0', eye: '#e42c2c', lip: '#d4ccbc', lid: '#ccc4b4', mouth: '#4c5c50' } },
    { name: 'Skyfade', art: 'toadstercamo', finish: { body: '#84b4f4', eye: '#1c1c24', mouth: '#2c50a8' } },
    { name: 'Roadkill', art: 'toadsterwound', finish: { body: '#90c428', eye: '#f0ece8', mouth: '#4c6c1c' } },
    { name: 'One in the Pink', finish: { body: '#f880bc', eye: '#e4302c', mouth: '#c04c88' } },
  ],
  // --- KrakenKap: Brox
  kd769057d: [
    { name: 'Pur pureous', finish: { body: '#7c3cac', eye: '#ecf0ec', tusk: '#ece8dc', beard: '#6ca49c', ring: '#2c84c8', mouth: '#2c1840' } },
    { name: 'Serik', art: 'broxmark', finish: { body: '#4c4a48', eye: '#fcd42c', tusk: '#e4d8c4', beard: '#f0b42c', ring: '#ead8a8', mouth: '#1c1a1a' } },
    { name: 'Assimov', art: 'broxasiimov', finish: { body: '#eceae8', snout: '#2a292c', eye: '#3a3636', tusk: '#f47c24', beard: '#2c2a2c', ring: '#f47820', mouth: '#c8c0bc', nostril: '#19181a' } },
    { name: 'Deadpool', art: 'broxmask', finish: { body: '#b8242c', eye: '#f0eae4', tusk: '#ece6dc', beard: '#d4c8c0', ring: '#f2ece4', mouth: '#401418' } },
    { name: 'Carb-on', finish: { body: '#fc8c24', eye: '#f4e0cc', tusk: '#dcecc8', ring: '#f4dcd0', mouth: '#a83418', nostril: '#d44418', ear: '#f87c20' } },
  ],
};
