// Colorways matched by eye to archive photos, for the sculpts in models40.js and
// models41.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED21 = {
  // --- Bro Caps: Mortal
  k800c510a: [
    { name: 'Taichung', finish: { body: '#22b0b4', crest: '#2c2a34', eye: '#ffdc28', ear: '#f8d81c', skull: '#a488cc', socket: '#6c5494' } },
    { name: 'Taro Milk', finish: { body: '#a490d4', crest: '#28b4a8', eye: '#fcd024', ear: '#2c2a34', skull: '#ece0c0', socket: '#a89470' } },
    { name: 'Poppin', finish: { body: '#2c3248', skirt: { c: '#b88c1c', clear: 0.4 }, crest: '#a48cd8', eye: '#f4d41c', ear: '#a48cd8', skull: flaked('#a070c4', '#e8d0f8', 0.35), socket: '#54407c', gap: '#171a26' } },
    { name: 'HFO', finish: { body: '#c8c8c4', crest: '#84589c', eye: '#58ccac', ear: '#7c8284', skull: '#efe4c0', socket: '#a89a74' } },
    { name: 'Crimson Dusk', finish: { body: '#34343a', crest: '#26262a', eye: '#d8281c', ear: '#c41c1c', chin: '#1e1e22', skull: metal('#7c8490'), socket: '#26282e', gap: '#141418' } },
  ],
  // --- Bro Caps: Space Bunny
  k66454962: [
    { name: 'Trip N Dip', finish: { body: metal('#5c6a68'), face: flaked('#3420a4', '#5c9cf0', 0.35), eye: { c: '#e08c94', matte: true }, lid: '#c43c4c', pupil: { c: '#b01c2c', matte: true }, muzzle: '#5450a8', tooth: '#a0a4b4', ear: '#4c1c68', hose: '#5c809c', cuff: '#4c1c68' } },
    { name: 'Spaceberry', finish: { body: metal('#58706a'), face: '#6c3c28', muzzle: '#a47c64', tooth: '#e8f0ec', ear: '#f84c98', hose: '#6c8c88', cuff: '#f84c98' } },
    { name: 'Orange Suit', finish: { body: '#f47c1c', face: '#4c484c', muzzle: '#d4ac80', tooth: '#f0dcc0', ear: '#3c4450', hose: '#f47c1c', cuff: '#2c2c34' } },
    { name: 'Unit Carbon', finish: { body: '#3c4048', face: '#ece0c4', muzzle: '#f0b468', ear: '#f88c1c', hose: '#8c2c18', cuff: '#f08c24' } },
    { name: 'Crimson Dusk', finish: { body: '#2c2c32', face: '#4c4c54', eye: { c: '#e4dcd8', matte: true }, pupil: { c: '#b81c1c', matte: true }, muzzle: '#28282c', ear: '#3a3a40', hose: '#a81c1c' } },
  ],
  // --- Bro Caps: Sharkgirl
  k35d2d0c6: [
    { name: 'Purple Puff', finish: { body: '#8464c0', spot: '#5c2c94', face: '#e8dcc0', fang: '#f0ecd8', hair: '#3c3454', eye: { c: '#4c1c8c', matte: true }, lash: '#a08c78', mouth: '#c81c24', tag: '#3c3c40' } },
    { name: 'Littie Green', finish: { body: '#58e01c', spot: '#a4e81c', face: '#e0dcc4', fang: '#ecead8', hair: '#28a04c', eye: { c: '#3cac2c', matte: true }, lash: '#b86c64', mouth: '#c02424', tag: '#5c6054' } },
    { name: 'Dracula', finish: { body: '#2c2c38', spot: '#c4e01c', face: '#dcd4d0', fang: '#ece8e0', hair: '#84b8dc', eye: { c: '#e02454', matte: true }, other: { c: '#5c4478', matte: true }, lash: '#8c7880', mouth: '#c4443c', tag: '#6c6860' } },
    { name: 'Zero Two', finish: { body: '#8c1418', spot: '#1c9c70', face: '#ecdcc4', fang: '#ece4d0', hair: '#f090a4', eye: { c: '#1c7c60', matte: true }, lash: '#8c5c54', mouth: '#c4545c', tag: '#c0601c' } },
    { name: 'Grinched', finish: { body: '#c01418', trim: '#f0ece8', spot: '#e8ac1c', face: '#58ac1c', fang: '#f0ece4', hair: '#2c4444', eye: { c: '#b8141c', matte: true }, lash: '#2c6c14', mouth: '#e07090', tag: '#6c5830' } },
  ],
  // --- Bro Caps: The Betrayer
  k637418d6: [
    { name: 'The Betrayer', finish: { body: '#3c4048', hair: '#4c5460', face: '#94589c', ear: '#ac6cb8', horn: '#a8743c', band: '#38343c', eye: '#3cc46c', tooth: '#e8dcb4' } },
    { name: 'Crimson Dusk', finish: { body: '#34343a', hair: '#2c2c32', face: '#48464c', horn: '#d81c1c', band: '#2c2a2e', eye: '#a81c24', tooth: '#e8e4e0' } },
    { name: 'WoB', finish: { body: '#2c2c30', hair: '#343438', face: '#3a3a3e', horn: '#ececec', band: '#242428', eye: '#d0d0d0', tooth: '#f0f0ee' } },
    { name: 'Faceless', art: 'betrayerfaceless', finish: { body: '#28282c', hair: '#2c2c30', face: '#dcdccc', ear: '#2c2c30', horn: '#303034', band: '#dcdccc', eye: '#c8c8b8', tooth: '#d4d4c4', maw: '#1c1a1e' } },
    { name: 'Onama-Sama', finish: { body: '#58b42c', hair: '#dcc41c', face: '#c89c84', ear: '#dcb09c', horn: '#54cc34', band: '#c0947c', eye: '#241c1c', tooth: '#d8ccb4', maw: '#1c1818' } },
  ],
  // --- Bro Caps: Thurrg
  k79920258: [
    { name: 'Proto', finish: { body: '#b8241c', hair: '#b8241c', eye: '#b4281e', staple: '#b8241c' } },
    { name: 'Punkd', finish: { body: '#48309c', hair: '#ec5c1c', eye: '#c4c0c0', staple: metal('#b4b4b8'), bolt: '#3c3c48', gash: '#28185c' } },
    { name: 'Pnkn King', finish: { body: '#dc4c1c', hair: '#3c8c28', eye: '#e4d4c4', staple: metal('#a0a0a4'), bolt: '#3c3c44', gash: '#7c2410' } },
    { name: 'Bloodthirsty', art: 'thurrgblood', finish: { body: '#34343a', hair: '#26262a', eye: '#c8c4c0', staple: metal('#a4a8b0'), bolt: '#38383e', lip: '#c01c1c', gash: '#7c1014' } },
    { name: 'Assembled', finish: { body: '#acb8c4', hair: '#2c2c32', eye: '#a8b494', staple: metal('#5c6068'), bolt: '#3c3c44', gash: '#4c545c' } },
  ],
  // --- Bro Caps: NeckBeard
  k260e7e3f: [
    { name: 'Traitor v2', art: 'necktraitor', finish: { body: '#ecc4a4', beard: '#2c2c32' } },
    { name: 'Saint Neck', art: 'necksaint', finish: { body: '#e8b8b0', beard: '#e8e8e4', white: '#e8e4dc', pupil: '#2c6cbc' } },
    { name: 'Fachless', art: 'neckfachless', finish: { body: '#2c2c30', beard: '#26262a', white: '#e4e4d8' } },
    { name: 'Sisi Light', art: 'necksisi', finish: { body: '#f0c8cc', beard: '#e8508c', white: '#e8e0dc' } },
    { name: 'Sisi Dark', art: 'neckmoon', finish: { body: '#34343a', beard: '#d8c8a4', white: '#34343a', pupil: '#1c1c20' } },
  ],
  // --- Jelly Key: Artifact series: Cities of tomorrow
  k9cbf2f79: [
    { name: 'Sa row 3 - 1', finish: { body: '#7c5c28', line: metal('#dcdcd8'), opal: { c: '#2cc0ec', clear: 0.35, flake: '#b8fcf4', density: 0.35 }, field: clear('#dce01c', 0.3), green: clear('#50bc1c', 0.3), orange: clear('#f09438', 0.3), well: '#94902c', pit: '#4c4a2c', gear: '#b8bcc0', back: '#1c9cc0', glass: '#a4ac8c' } },
    { name: 'Sa row 3 - 2', finish: { body: '#5c3c34', line: metal('#e0dcdc'), opal: { c: '#b848cc', clear: 0.35, flake: '#64e8f4', density: 0.35 }, field: clear('#f438a8', 0.3), green: clear('#d42c8c', 0.3), orange: clear('#f8b088', 0.3), well: '#7c3844', pit: '#443038', gear: '#b8bcc0', back: '#a42c84', glass: '#b0a49c' } },
    { name: 'Sa row 3 - 3', finish: { body: '#5c4434', line: metal('#e0e0dc'), opal: { c: '#34a4f0', clear: 0.35, flake: '#c89cfc', density: 0.4 }, field: clear('#2cacec', 0.3), green: clear('#f0dc1c', 0.3), orange: clear('#f08040', 0.3), well: '#c44428', pit: '#40404c', gear: '#b8bcc0', back: '#4c50c0', glass: '#a4a8b0' } },
    { name: 'Cherry profiles - 1', finish: { body: '#8c6440', line: metal('#e0d8cc'), opal: { c: '#2468dc', clear: 0.35, flake: '#2cb4ec', density: 0.25 }, field: clear('#e8e02c', 0.3), green: clear('#68cc1c', 0.3), orange: clear('#f06c34', 0.3), well: '#a8842c', pit: '#6c6448', gear: '#c4c8c8', back: '#2c64b8', glass: '#8cbc3c' } },
    { name: 'Cherry profiles - 2', finish: { body: '#6c4438', line: metal('#e4d8d4'), opal: { c: '#8450dc', clear: 0.35, flake: '#f868c0', density: 0.4 }, field: clear('#f42c9c', 0.3), green: clear('#ec28a0', 0.3), orange: clear('#f46848', 0.3), well: '#4c3478', pit: '#5c2c54', gear: '#bcbcc0', back: '#5c3ca8', glass: '#9c5ca4' } },
  ],
  // --- Jelly Key: Artifact series: Forbidden Realm
  k4756e181: [
    { name: 'Cyan Lake / SA Row 3', finish: { body: '#f6e4c4', seam: '#d0a474', haze: '#d8d0b4', moss: '#b4c42c', shade: '#74902c', slab: '#ecdcc4', rim: '#b49c84', lake: { c: '#7cb0cc', clear: 0.35 }, deep: { c: '#1c8cc0', clear: 0.35 }, swirl: '#c4dce8' } },
    { name: 'Purple Valley / SA Row 3', art: 'forbiddenvalley', finish: { body: '#f6e4c4', seam: '#d0a474', haze: '#dccca8', moss: '#b0c028', shade: '#748c24', slab: '#f0e4d0', rim: '#a48464', lake: { c: '#48386c', clear: 0.35 }, deep: { c: '#48386c', clear: 0.35 }, swirl: '#48386c' } },
    { name: 'Emerald Cliff / SA Row 3', art: 'forbiddencliff', finish: { body: '#f6e4c4', seam: '#d0a474', haze: '#c8d4b8', moss: '#a4c028', shade: '#5c8c24', slab: '#ecc890', rim: '#a87440', lake: { c: '#1c9084', clear: 0.35 }, deep: { c: '#14a894', clear: 0.35 }, swirl: '#8cd0c4' } },
    { name: 'Cyan Lake / SA Row 1', art: 'forbiddenlake', finish: { body: '#f6e4c4', seam: '#d0a474', haze: '#dcd4bc', moss: '#b8c434', shade: '#7c982c', slab: '#e8dcc4', rim: '#ac9478', lake: { c: '#94bccc', clear: 0.35 }, deep: { c: '#1c80b0', clear: 0.35 }, swirl: '#d4e4ec' } },
    { name: 'Emerald Cliff / SA Row 1', art: 'forbiddenledge', finish: { body: '#f6e4c4', seam: '#d0a474', haze: '#dcdcc4', moss: '#c0c828', shade: '#8ca024', slab: '#ecdcb8', rim: '#7c5c44', lake: { c: '#1c9088', clear: 0.35 }, deep: { c: '#1cb4a4', clear: 0.35 }, swirl: '#1c9088' } },
  ],
  // --- Jelly Key: The rejuvenation ages of lost cities keycaps
  k22cbec70: [
    { name: 'Viridian Checkpoint / SA profile (R1)', art: 'rejuvenationleaf', finish: { body: '#4c8c2c', vein: '#4c8c2c', pool: '#3c8424', moss: '#64b42c', shade: '#2c6c1c', wall: '#e0d4c4', pane: '#4c4034' } },
    { name: 'Indigo Capital / SA profile (R1)', finish: { body: fade('z', '#a43cb4', '#7c34a0', '#28306c', '#1c2c60'), vein: '#a49cdc', pool: '#1c3c8c', moss: '#a8c42c', shade: '#64801c', wall: '#e0d0c0', pane: '#48383c' } },
    { name: 'Crimson Settlement / SA profile (R1)', art: 'rejuvenationlava', finish: { body: '#c42c18', vein: '#c42c18', pool: '#e04c18', moss: '#a88424', shade: '#7c3c1c', wall: '#bc9474', pane: '#4c241c' } },
    { name: 'Glacier Parameter / SA profile (R1)', art: 'rejuvenationfrost', finish: { body: '#dce4e8', vein: '#dce4e8', pool: '#e8ecec', moss: '#8ca044', shade: '#d4d8d4', wall: '#e4dcd0', pane: '#5c4c44' } },
    { name: 'Crimson Settlement / Cherry profile', finish: { body: fade('z', '#dc2414', '#a81c14', '#6c1814'), vein: '#f49028', pool: '#a03018', moss: '#a4c430', shade: '#64841c', wall: '#d4c4a8', pane: '#4c3024' } },
  ],

  // --- Jelly Key: Confectionery Woods series
  kf1e90d58: [
    { name: 'Mint Berry Sundae', art: 'confectionmint', finish: { body: clear('#f0dcdc', 0.3), foot: '#f0bcc4', line: '#f8e4e2', hill: '#d2ece6', arch: '#f0e08c', sweet: '#e8309c', drop: '#f07cb4', gem: '#e04474', lolly: '#fbeef0', swirl: '#ec8ca8', bean: '#8cd018', cane: '#e8a020' } },
    { name: 'Blacmange house', art: 'confectionhouse', finish: { body: clear('#ecdc9c', 0.3), foot: '#dcbc14', line: '#e8d458', hill: '#d6ecea', arch: '#f4a8cc', sweet: '#2468d0', drop: '#f2f0f4', gem: '#e02838', lolly: '#f8f2f4', swirl: '#f0a8c8', bean: '#e85870', cane: '#e44848' } },
    { name: 'Milk Berry Sundae', art: 'confectionmilk', finish: { body: clear('#e0e8ea', 0.3), foot: '#a8dce0', line: '#c8b8ec', hill: '#f6ece4', arch: '#f0e08c', sweet: '#e8cc20', drop: '#f8f4ec', gem: '#ec4c9c', lolly: '#f8ecee', swirl: '#c83c44', bean: '#d83038', cane: '#d83038' } },
    { name: 'Toffee & Choco Fudge Trifle', art: 'confectiontoffee', finish: { body: clear('#f2e4c0', 0.3), foot: '#e8a818', line: '#f8ecd8', hill: '#8c5444', arch: '#f0c828', sweet: '#f4a8c0', drop: '#5cd0d8', gem: '#8cd030', lolly: '#f8f0f0', swirl: '#d83440', bean: '#b088e0', cane: '#c03038' } },
    { name: 'Toffee & Raspberry Trifle (not for sale)', art: 'confectioncustard', finish: { body: clear('#f4e2c4', 0.3), foot: '#e4c44c', line: '#7c3040', hill: '#ec3c44', arch: '#f0dc68', sweet: '#f8f0e8', drop: '#f0a040', gem: '#e83c60', lolly: '#f8e8ec', swirl: '#d83048', bean: '#f098b8', cane: '#c02c34' } },
  ],
  // --- Jelly Key: Syrup & Shaved Ice series
  k63238b94: [
    { name: 'Bloody Orange / Cherry MX', finish: { body: clear('#dc1c2c', 0.6), top: '#8e101c', ink: '#680c16', glow: '#ae1824', ice: clear('#f8dcd0', 0.7), frost: clear('#ec9088', 0.7) } },
    { name: 'Green Mints / Cherry MX', finish: { body: clear('#20c050', 0.6), top: '#118a34', ink: '#0b6628', glow: '#1ca444', ice: clear('#e8f2e0', 0.7), frost: clear('#a4dca4', 0.7) } },
    { name: 'Spiced Brown sugar / Cherry MX', finish: { body: clear('#a85420', 0.5), top: '#602412', ink: '#3e180e', glow: '#88401c', ice: clear('#fae6d4', 0.7), frost: clear('#cc9058', 0.7) } },
    { name: 'Rock Melon Cantaloupe / Cherry MX', finish: { body: clear('#f8b01c', 0.6), top: '#f4961f', ink: '#e47c1a', glow: '#f8a62c', ice: clear('#f0c830', 0.7), frost: clear('#d4ac34', 0.7) } },
  ],
  // --- Jelly Key: Dragons of Eden: the Descendants
  k4b4d1d98: [
    { name: 'Aquatic Nimus', finish: { body: '#9460c0', rock: '#5ca0e0', crack: '#1c4488', moss: '#c4e0f4', slab: '#3c84dc', pool: '#b03044', swirl: '#ec54b8', egg: '#c8dcf4', gap: '#6058b4', splash: '#e878cc', drop: '#f490c8', fall: '#3068b8' } },
    { name: 'Elm Nimus', finish: { body: '#c88440', rock: '#a09c94', crack: '#4c4a42', moss: '#6c9828', slab: '#94928c', pool: '#d87c60', swirl: '#a8dcc8', egg: '#44bc44', gap: '#17602c', splash: '#f48c70', drop: '#f07090', fall: '#5c7c34' } },
    { name: 'Gale Nimus', finish: { body: '#a89048', rock: '#b8a084', crack: '#54442c', moss: '#74862c', slab: '#148c60', pool: '#14a890', swirl: '#60dcc8', egg: '#3088d8', gap: '#102c68', splash: '#5cdcd0', drop: '#48c8d8', fall: '#0c9474' } },
    { name: 'Fiery Nimus', finish: { body: '#c04c18', rock: '#74301c', crack: '#e05c1c', moss: '#a03c18', slab: '#6c2c1c', pool: '#e04c2c', swirl: '#f88c60', egg: '#f47c2c', gap: '#a8200f', splash: '#f8583c', drop: '#f8d4c4', fall: '#4c1c14' } },
    { name: 'Plasmalala', finish: { body: '#c88c4c', rock: '#b8845c', crack: '#5c3c24', moss: '#749434', slab: '#b07c58', pool: '#1c94d0', swirl: '#58d8d0', egg: '#a878bc', gap: '#4c2458', splash: '#40d0bc', drop: '#d0f0d8', fall: '#548c4c' } },
  ],
  // --- Jelly Key: Sphincter Cell Master
  k654712c7: [
    { name: 'Biscuit', art: 'sphincterspots', finish: { body: '#c88038', lip: '#ecb894', gold: '#d8a818', nose: '#5c2c28', cup: '#64c4dc', lens: flaked('#1c60a8', '#7cd4f4', 0.4), strap: '#f0b420', dot: '#3078b8', ear: '#5c2c28' } },
    { name: 'Don', finish: { body: '#dcd8e6', lip: '#e42430', tooth: '#e8c01c', nose: '#5cdc6c', cup: '#38d048', lens: flaked('#70682c', '#e8a83c', 0.4), strap: '#582c70', dot: '#38b04c', ear: '#b440d0' } },
    { name: 'Leo', finish: { body: '#2c84c4', lip: '#6cacd4', gum: '#1c4c7c', tooth: '#50c0e0', nose: '#8cb8d8', cup: '#f0f2f6', lens: flaked('#1890c8', '#6ce0f0', 0.4), strap: '#8ccce0', dot: '#e8f4f8', ear: '#b0c4e0' } },
    { name: 'Raph', art: 'sphincterdrool', finish: { body: '#f0a8a8', lip: '#e01c28', gold: '#f8f4f2', nose: '#f0b8bc', cup: '#f6f4f6', lens: flaked('#a8a4b0', '#f4e8f8', 0.4), strap: '#e01c28', dot: '#f4d8dc', ear: '#ecd0d8' } },
    { name: 'Michel', finish: { body: '#c4ece0', lip: '#f49030', gold: '#d8a818', nose: '#2c6c98', cup: '#f46428', lens: flaked('#6c4c20', '#ecc438', 0.4), strap: '#245c84', dot: '#e85830', ear: '#ecc818' } },
  ],
  // --- Jelly Key: Flag series: USA Flag: Stars and Stripes
  k6957a005: [
    { name: 'Legacy of Freedom', finish: { body: flaked('#2424a4', '#5c7cf0', 0.3), star: '#f0eef0', red: flaked('#8c1820', '#d83c40', 0.3), white: '#f4f0f0' } },
    { name: 'American Spirit', finish: { body: flaked('#2c70d4', '#84c0f8', 0.4), star: '#f0eef0', red: '#f42020', white: flaked('#dcc4c8', '#ffffff', 0.35) } },
    { name: 'Heroic Blood', finish: { body: '#1c5cc8', star: '#ecc8a4', red: marble('#a01c1c', '#a01c1c', '#c04028'), white: marble('#f0dca8', '#f0dca8', '#e0b060') } },
    { name: 'Bright Future', finish: { body: '#1c24c0', star: '#f4f2f2', red: '#f01818', white: '#f8f6f6' } },
    { name: 'Promised Land', finish: { body: flaked('#1c30c4', '#40c8e8', 0.2), star: '#f4f2f2', red: '#74141c', white: '#f4f2f0' } },
  ],
  // --- Jelly Key: Mediterranean Beach Resort
  k9a29be69: [
    { name: 'Marble Suite / Two Story House', finish: { body: clear('#f8f8fa', 0.35), vein: clear('#c4c5ca', 0.3), recess: '#a4a5aa', grass: '#4f8a28', leaf: '#86b83c', moss: '#2f5a18' } },
    { name: 'Deluxe Amber Suite / Two Story House', finish: { body: clear('#f2e34c', 0.6), vein: clear('#eedc44', 0.6), recess: clear('#e6d23c', 0.6), rim: '#f0efcc', grass: '#467428', leaf: '#7ca838', moss: '#284c18' } },
    { name: 'Deluxe Marble Suite / Two Story House', finish: { body: clear('#e6e6e8', 0.5), vein: clear('#dedee2', 0.5), recess: clear('#d4d5da', 0.5), rim: '#f6f6f6', grass: '#549030', leaf: '#90c444', moss: '#2f5a18' } },
    { name: 'Marble Suite / One Story House', finish: { body: '#ecebea', vein: '#b4b4ba', recess: '#8c8c92', rim: '#f4f4f2', grass: '#4f8a28', leaf: '#86b83c', moss: '#2f5a18' } },
    { name: 'Deluxe Amber Suite / One Story House', finish: { body: clear('#eee63c', 0.6), vein: clear('#e6dc38', 0.6), recess: clear('#e0d438', 0.6), rim: '#ecebc8', grass: '#467428', leaf: '#7ca838', moss: '#284c18' } },
    { name: 'Deluxe Marble Suite / One Story House', finish: { body: clear('#e6e6e8', 0.5), vein: clear('#cfcfd4', 0.5), recess: clear('#c4c4ca', 0.5), rim: '#f6f6f6', grass: '#549030', leaf: '#90c444', moss: '#2f5a18' } },
  ],
  // --- Jelly Key: Asteroid Mining
  kb0c7e696: [
    { name: 'Aguas- Blue – 19 Fortuna / Cherry MX', finish: { body: clear('#20bcdc', 0.65), foot: clear('#18b0d0', 0.6), shine: clear('#8ce8f4', 0.6), crystal: '#48bcd4', glint: '#d8f4f8' } },
    { name: 'Frostia- White – 854 Frostia / Cherry MX', finish: { body: clear('#f2e6e0', 0.6), foot: clear('#eadcd2', 0.6), shine: clear('#fcf6f2', 0.6), crystal: '#e0dcd8', glint: '#fbfaf8', fleck: clear('#f2e8dc', 0.6), spark: clear('#f0e48c', 0.6) } },
    { name: 'Krypton- Green – 99942 Apophis / Cherry MX', finish: { body: clear('#1cb43c', 0.6), foot: clear('#14a434', 0.6), shine: clear('#4ccc5c', 0.6), crystal: '#1c9c38', glint: '#c0f0c8', fleck: clear('#40d0b0', 0.6), spark: clear('#dce048', 0.6) } },
  ],
  // --- Jelly Key: Fusion series
  k687343df: [
    { name: 'Cyan / Cherry MX', finish: { body: clear('#48d4cc', 0.5), deep: clear('#30c6be', 0.5), smoke: clear('#a0eae2', 0.7), wood: clear('#fce0b8', 0.4), grain: clear('#e4a458', 0.4), bark: '#a88c5c' } },
    { name: 'Transparent / Cherry MX', finish: { body: clear('#f8e4d8', 0.5), deep: clear('#f4d8c6', 0.5), smoke: clear('#fef6f1', 0.7), wood: clear('#fcd8a4', 0.4), grain: clear('#e09030', 0.4), bark: '#d08430' } },
    { name: 'Orange / Cherry MX', finish: { body: clear('#f8c060', 0.5), deep: clear('#f4b044', 0.5), smoke: clear('#fce0ac', 0.7), wood: clear('#fccc98', 0.4), grain: clear('#e08c34', 0.4), bark: '#d88a3c' } },
  ],

  // --- PrimeCaps: Klacken v2
  k9e93e77c: [
    { name: 'Emerald tide', finish: { body: '#28349c', eye: '#38d468', pupil: '#1c2470', spot: '#30c464', cup: '#30c464' } },
    { name: 'Pink Pearl', finish: { body: '#eae8e4', eye: '#f4a8c4', pupil: '#c85c88', spot: '#f09cbc', base: '#d4d2d4' } },
    { name: 'Treasure of the Deep', finish: { body: '#2a282e', eye: '#f4c030', pupil: '#2a282e', spot: '#f0b828', cup: '#f0b828' } },
    { name: 'Electric Indigo', finish: { body: { c: ['#50289c', '#50289c', '#2c5cc0', '#2484d4', '#2c90dc'], mix: 'fade', axis: 'z' }, base: '#5a2a9c', eye: '#3c9ce0', pupil: '#1c4c94' } },
    { name: 'Miami Nights UV', finish: { body: clear('#f43c90', 0.45), base: clear('#f468b4', 0.6), pupil: '#c01c60' } },
  ],
  // --- PrimeCaps: Nobo
  k243a34ee: [
    { name: 'Brain Dump', art: 'nobonumber', finish: { body: '#c4c4b8', helmet: '#4c8c30', glass: '#c04c24', rim: '#2c3424', lens: '#2c343c', phone: '#a4a4a4', gear: '#8c8c88', skin: '#c08460', brow: '#c8d0dc', stache: '#b4bcd0', band: '#94948c', hose: '#dcdcd0' } },
    { name: 'Betta Tripp3r', art: 'nobostripes', finish: { body: '#38333c', helmet: '#f4b81c', glass: '#26222a', rim: '#2c2830', lens: '#e8dc3c', phone: '#7c7c88', gear: '#54525c', skin: '#a07c78', brow: '#a8a8d0', stache: '#b0b0dc', band: '#5c5a68', hose: '#908ca0' } },
    { name: 'BatterStrap', art: 'nobofangs', finish: { body: '#a8241c', helmet: '#b82820', glass: '#26242a', rim: metal('#c89428'), lens: '#26242a', phone: metal('#c49430'), gear: '#6c3828', skin: '#d0743c', brow: '#2a2426', stache: '#2c2628', band: metal('#b88428'), hose: '#a45c30', collar: '#8c4024' } },
    { name: 'PumpJack', finish: { body: '#d09c24', helmet: '#8c4824', glass: '#2c74b4', rim: '#dcc48c', lens: '#7c4c2c', phone: '#7c4020', gear: '#6c3820', skin: '#45403e', brow: '#e4cc94', stache: '#e4c88c', eye: '#d0c090', band: '#6c3420', hose: '#dcd0a4', collar: '#dca420' } },
    { name: 'Sad Clown', art: 'noboclown', finish: { body: '#6c6a64', helmet: '#8c8a82', glass: '#2468b4', rim: '#9c9a90', lens: '#949c4c', phone: '#7c7a72', gear: '#64625a', skin: '#ccd0d0', brow: '#d4d4d0', stache: '#c4c4c0', band: '#6c6a64', hose: '#7c7a74', collar: '#74726a' } },
  ],
  // --- PrimeCaps: Prime Cruisers
  ka4fbd949: [
    { name: 'Bacon and Eggie - Daffodil', art: 'cruiserbacon', finish: { body: '#f0d43c', nose: '#fce668', lamp: '#fca4a4', side: '#f8f6ee' } },
    { name: 'Bacon and Eggie - Robins Egg', art: 'cruiserbacon', finish: { body: '#8cdcdc', nose: '#a8ecec', lamp: '#bcf884', side: '#f6f8f8' } },
    { name: 'Bacon and Eggie - Bubblegum', art: 'cruiserbacon', finish: { body: '#e8a8dc', nose: '#f4c0ec', lamp: '#44b8fc', side: '#f4f4f8' } },
    { name: 'Flavortown', art: 'cruiserburger', finish: { body: '#26242a', lamp: '#f0ec48' } },
    { name: 'Syrup Showdown Waffles (with strawberries)', art: 'cruiserwaffle', finish: { body: clear('#a87428', 0.45), nose: clear('#c48c3c', 0.5), lamp: clear('#c49040', 0.5), side: clear('#b07c30', 0.5) } },
  ],
  // --- PrimeCaps: Xenotype
  ke9d0b15f: [
    { name: 'Exome Breach', art: 'xenobreach', finish: { body: clear('#30343e', 0.3), dome: clear('#1e2824', 0.3), slot: { c: '#c8f0c0', glow: '#80f080' }, collar: clear('#24442c', 0.3), tooth: '#5c6474', mouth: '#18201c' } },
    { name: 'OG', finish: { body: clear('#5c6080', 0.35), dome: { c: '#b0aea4', flake: '#d4d2c8', density: 0.12 }, slot: '#2cc864', collar: clear('#4c5c70', 0.35), tooth: '#8088a0' } },
    { name: 'Silver Tycho', finish: { body: metal('#b8b09c'), dome: { c: ['#c0c0cc', '#8c88a4', '#5c5480', '#403c5c'], mix: 'fade', axis: 'y', flake: '#e8e8f4', density: 0.2 }, slot: '#6454dc' } },
    { name: 'Skylight', art: 'xenoblooms', finish: { body: { c: ['#58b8e4', '#78ccec', '#a8e0f0'], mix: 'marble' }, dome: { c: '#b0b2b6', flake: '#f0f0f4', density: 0.3 }, tooth: '#d8d4c8', pad: { c: ['#6cc4e8', '#a4dcf0', '#5cb4e0'], mix: 'marble' } } },
    { name: 'Toriyama', art: 'xenocaptain', finish: { body: '#d6d23c', dome: '#f0ece6', hand: '#d8d4bc', pad: '#a8482c', tooth: '#dcdce0' } },
  ],
  // --- PrimeCaps: Fat Cunt
  kd6577e61: [
    { name: 'Tropioke', finish: { body: { c: ['#58bc3c', '#d8e038', '#e8e440', '#ec4c8c', '#e85c94'], mix: 'marble', scale: 0.8 } } },
    { name: 'Wobbleology', finish: { body: { c: ['#b89880', '#dccab4', '#a48468', '#d4bca4', '#bc9c84'], mix: 'marble', scale: 1.1 } } },
    { name: 'Pseudojazz', finish: { body: { c: ['#5c3cc4', '#d8d4e8', '#4c94d0', '#7050cc', '#e4e0f0', '#5c3cc4'], mix: 'bands', axis: 'x', scale: 1.5 }, ear: '#4ca4d0' } },
    { name: 'Code Cracker', finish: { body: { c: ['#4c2c80', '#d8b020', '#dcb41c', '#a49428'], mix: 'marble', scale: 1.7 }, eye: '#30d4dc', ear: '#30ccd8', mouth: '#2c1a4c' } },
    { name: 'Doll’s Eye', art: 'fatcrackle', finish: { body: '#28282c', eye: '#f0f0f2', nose: '#c4c8d0', lip: '#b4b8c0' } },
  ],
  // --- PrimeCaps: Paradise Palm Blank
  k73641870: [
    { name: 'Crimson Paradise', finish: { body: '#2a282c', top: '#3c3a3e', leaf: '#e4302c' } },
    { name: 'Washed Up Paradise', art: 'palmpatches', finish: { body: clear('#5c1cc0', 0.35), top: '#6428bc', leaf: '#20a88c', trunk: '#e4dcc4' } },
    { name: 'Life’s a Beach', art: 'palmsky', finish: { body: '#3c9cd8', top: '#58bcec', leaf: '#c4202c', trunk: '#f8cc18' } },
    { name: 'Kudonectar Palm', finish: { body: '#ac94ec', top: '#c4b4f4', leaf: '#5c30d0' } },
    { name: 'Dolls Eye - White on black', art: 'palmcrackle', finish: { body: '#2a2a2f', leaf: '#dcdfe4' } },
  ],
  // --- PrimeCaps: SA Kizushi
  kae53a090: [
    { name: 'Ebi Nigiri', art: 'kizushiprawn', finish: { body: { c: ['#bc7a4c', '#c4845a'], mix: 'bands', axis: 'z', scale: 3 }, board: '#c08050', fish: '#f4702c' } },
    { name: 'Unagi Nigiri', finish: { body: { c: ['#ac6840', '#b47248'], mix: 'bands', axis: 'z', scale: 3 }, board: '#b47448', fish: '#f0ac80', belt: '#2a2624' } },
    { name: 'Tako Nigiri', art: 'kizushitako', finish: { body: { c: ['#a06c34', '#ac783c'], mix: 'bands', axis: 'z', scale: 3 }, board: '#b07c40', fish: '#f4ece8', belt: '#22261e', glass: { c: '#c4a070', clear: 0.6 } } },
    { name: 'Ebi Nigiri “ Milk Tea', art: 'kizushiprawn', finish: { body: { c: '#e8dcd8', clear: 0.3 }, board: '#f0e0d8', fish: '#f4643c', glass: { c: '#dce0e4', clear: 0.6 } } },
  ],
  // --- PrimeCaps: Klacken v3
  ke994d7ea: [
    { name: 'Silver Spray', finish: { body: metal('#a4a4a4'), base: '#b0aeac', pupil: '#4c4c50' } },
    { name: 'Seaweed - Color change', finish: { body: clear('#3cd43c', 0.4), base: { c: ['#2c8c78', '#3cc84c', '#3cd43c'], mix: 'fade', axis: 'z', clear: 0.4 }, pupil: '#1c8c2c' } },
    { name: 'White Rock', finish: { body: '#ece6dc', base: '#dcdad8', pupil: '#a89c8c' } },
    { name: 'BamBam', finish: { body: { c: ['#2c80d8', '#2c84dc', '#3088e0', '#8048c0'], mix: 'marble', scale: 1.2 }, pupil: '#1c4498' } },
    { name: 'Carbon Dallas', finish: { body: { c: ['#3c4c5c', '#46586a', '#8c6438', '#e88c28'], mix: 'marble', scale: 1.2 }, base: { c: ['#f0902c', '#e88c28', '#5c6464'], mix: 'marble' }, pupil: '#20262e', cup: '#d08838', tip: '#ec9030' } },
  ],
  // --- PrimeCaps: Rexy
  k779b1695: [
    { name: 'Blue', finish: { body: '#2c5cf0' } },
    { name: 'Red-Yellow color change', finish: { body: clear('#f4445c', 0.35), skull: clear('#f8607c', 0.35) } },
    { name: 'Green', finish: { body: '#189cac' } },
    { name: 'Golden', finish: { body: { c: '#b8881c', flake: '#dcb848', density: 0.14 } } },
    { name: 'Shore Crash', finish: { body: '#38c4a4', skull: { c: ['#48c4a8', '#94ccbc', '#c4ccc8', '#c8ccc8'], mix: 'marble' }, ridge: '#8c8088', gum: '#74686c', tooth: '#a49a9c', eye: '#7c7076', pupil: '#2c2628' } },
  ],
  // --- PrimeCaps: Skullvana
  k91fbc87b: [
    { name: 'OG', finish: { body: '#f4eee2', hollow: '#26242a', eye: '#2e2e36', nose: '#26242a', belly: '#34303a', heart: '#2a2630' } },
    { name: 'Lost Idol', art: 'skullvanaidol', finish: { body: '#c8c6cc', mask: metal('#b8882c'), hollow: '#dcdce0', eye: '#2c3cb4', heart: { c: '#dce4e8', flake: '#ffffff', density: 0.3 }, belly: '#b8b8c0' } },
    { name: 'Summoning Salt', art: 'skullvanarainbow', finish: { body: '#c0bcd0', mask: '#ccc8c0', hollow: { c: '#d0ccdc', flake: '#a090f0', density: 0.15 }, eye: '#5030a8', nose: '#a49c98', heart: '#e87424', belly: '#a8a4a4' } },
    { name: 'Star Born', art: 'skullvanameander', finish: { body: { c: '#dce0ec', flake: '#7cc4f0', density: 0.08 }, mask: metal('#b48428'), hollow: '#e4e8ec', eye: '#e4e8f0', heart: { c: '#d4dce4', flake: '#ffffff', density: 0.3 }, belly: '#ccd4e0' } },
    { name: 'Zero Zen', art: 'skullvanazen', finish: { body: '#eeb494', eye: '#f4ece8', third: '#f0b898', nose: '#e0407c', heart: '#ec7ca4' } },
  ],

  // --- Frumpzkeys: Kindred v1
  k73101446: [
    { name: 'Sea Wolf', finish: { body: { c: '#1c5cd4', flake: '#0c2468', density: 0.4 }, shell: clear('#dce4ee', 0.5), rim: '#eceef2', mask: '#f0efee', eye: '#1848a8' } },
    { name: 'Eternal Nebula', finish: { body: { c: '#5c2c9c', flake: '#d8a8f0', density: 0.22 }, shell: clear('#e0dce8', 0.5), rim: '#eae6ee', mask: '#f0eeee', eye: '#38186c' } },
    { name: 'Samurai’s Pet', finish: { body: flaked('#d87c1c', '#f8cc58', 0.25), shell: clear('#e6dccc', 0.5), rim: '#eceae4', mask: '#cc1c28', eye: '#5c1010' } },
    { name: 'Hyper Dread', finish: { body: '#9c58b8', shell: clear('#dcdce0', 0.5), rim: '#e6e4e8', mask: '#90ccc8', eye: '#33204c' } },
    { name: 'Miami Hunter', finish: { body: '#38ac94', shell: clear('#d8e4e0', 0.5), rim: '#e4ece8', mask: '#f0bcd0', eye: '#14584c' } },
  ],
  // --- Frumpzkeys: RuneBlank v1
  kef713149: [
    { name: 'Blood Pool Rune', art: 'runeblood', finish: { body: clear('#d8d6cc', 0.5), stone: '#aeaca6', dome: '#d2d0ca', foot: '#dc3c50', well: clear('#c4c2b8', 0.4) } },
    { name: 'Water Pool Rune', art: 'runewater', finish: { body: clear('#d8d6cc', 0.5), stone: '#aeaca6', dome: '#d2d0ca', foot: '#2ca0d8', well: clear('#c4c2b8', 0.4) } },
    { name: 'Soul Rune', art: 'runesoul', finish: { body: clear('#d6d6c0', 0.5), stone: '#9c9c98', dome: '#a8a8a0', foot: '#a09890', well: clear('#b8b4b0', 0.4) } },
    { name: 'Death Rune', art: 'runedeath', finish: { body: clear('#dcdcda', 0.5), stone: '#8a8a88', dome: '#b4b4b2', foot: '#a4a4a2', well: clear('#c8c8c8', 0.4) } },
    { name: 'Fire Rune', art: 'runefire', finish: { body: clear('#dcdad8', 0.5), stone: '#84807e', dome: '#b0acaa', foot: '#c88c98', well: clear('#d4bcc0', 0.4) } },
  ],
  // --- Frumpzkeys: Sharingan v1
  k78486b08: [
    { name: 'Sasuke Uchiha', finish: { body: flaked('#2880d4', '#8cc4f0', 0.08), shell: clear('#b4ccec', 0.45), iris: '#e0344c', line: '#221c24' } },
    { name: 'Manga', finish: { body: '#dcd6c0', shell: clear('#e2dece', 0.45), iris: '#dcd8c8', line: '#201f1f' } },
    { name: 'Revenge', art: 'sharinganrevenge', finish: { body: '#eeedec', shell: clear('#dcdce0', 0.45), iris: '#e41c44', line: '#201c20' } },
    { name: 'Toxic', art: 'sharingantoxic', finish: { body: '#1c8058', shell: clear('#589c80', 0.4), iris: '#50dc50', line: '#1a2420' } },
    { name: 'Sanguine', art: 'sharingansanguine', finish: { body: '#b0443c', shell: clear('#b89088', 0.4), iris: flaked('#8c888c', '#ecebf0', 0.12), line: '#1c181a' } },
    { name: 'Kaiyō', finish: { body: flaked('#3c94d0', '#a8dcf4', 0.08), shell: clear('#b8cce4', 0.45), iris: '#58b4e4', inner: '#8cd0f0', line: '#e6f2f8' } },
    { name: 'Miami', finish: { body: clear('#1478d4', 0.4), shell: clear('#1c8ce0', 0.4), iris: '#34bce0', inner: '#c4a8dc', line: '#171c2c' } },
  ],
  // --- Frumpzkeys: Cherry Blank v5
  kbe087376: [
    { name: 'HYPERMANS', art: 'cherrydots', finish: { body: '#4c4b4d' } },
    { name: 'RED-DOT', art: 'cherryreddot', finish: { body: { c: '#2c2624', clear: 0.3, flake: '#d8c8c0', density: 0.07 } } },
    { name: 'MIAMI B DRIPPIN', art: 'cherryteal', finish: { body: '#f468a8' } },
    { name: 'MIAMI U HOT', finish: { body: { c: ['#1ca094', '#24a498', '#e494ac'], mix: 'fade', axis: 'x', flake: '#a4ece0', density: 0.2, clear: 0.2 } } },
    { name: 'HYPERGOOPY', art: 'cherrygoop', finish: { body: '#6c1ca0' } },
  ],
  // --- Frumpzkeys: Runeclack v2
  kbb34c68a: [
    { name: 'OG', finish: { body: flaked('#a82420', '#e86450', 0.12), slot: '#1c1b1d', band: '#262527', horn: '#e4e2d8' } },
    { name: "AMERICAN SCAPE'LAND", finish: { body: '#d01c30', slot: '#f2f0ee', band: '#f2f0ee', horn: '#1c68cc' } },
    { name: 'TEX', finish: { body: { c: ['#8c4ca0', '#b490bc', '#d8d0d4'], mix: 'fade', axis: 'z' }, slot: { c: ['#6cac50', '#3c84a0'], mix: 'marble' }, band: { c: ['#8cc83c', '#8cc83c', '#44a4c4'], mix: 'fade', axis: 'x' }, horn: { c: ['#84409c', '#84409c', '#3c94c8'], mix: 'fade', axis: 'z' } } },
    { name: 'WATER MELONE', finish: { body: { c: ['#d41cac', '#d41cac', '#cc2cb0', '#4ca8bc'], mix: 'fade', axis: 'x', clear: 0.35, flake: '#f0c8f0', density: 0.08 }, slot: { c: '#e058c0', clear: 0.3 }, horn: clear('#a86cc8', 0.4) } },
    { name: 'Gold Splash', art: 'clackgold', finish: { body: clear('#a49c98', 0.35), slot: clear('#bcb4b0', 0.3), band: { c: '#e09c1c', metal: true }, horn: { c: '#e08c1c', metal: true } } },
  ],
  // --- Frumpzkeys: Skulb v1
  k3efd8b16: [
    { name: 'Slime City', finish: { body: { c: ['#4c3888', '#5440a0', '#4c3c98', '#54409c', '#5a48a4', '#8cc4a0'], mix: 'marble' }, shell: clear('#8880b8', 0.4), skull: '#d4cede', line: '#1c1b24' } },
    { name: 'Massacre', art: 'skulbmassacre', finish: { body: '#ece2e2', shell: clear('#e8d8d8', 0.45), skull: '#e6dadc', line: '#261c22' } },
    { name: 'Lil Green Man', finish: { body: { c: ['#d45cc0', '#c04cac', '#e07ccc'], mix: 'marble' }, shell: clear('#dc98d0', 0.4), skull: '#1c9484', line: '#1c1b24' } },
    { name: 'Terror', finish: { body: '#5828a8', shell: clear('#9c84c8', 0.4), skull: '#7848b8', line: '#94d820' } },
    { name: 'Rose Gold', finish: { body: '#f2e8de', shell: clear('#f0e6dc', 0.4), skull: '#fc94a8', line: flaked('#c08058', '#f0cc94', 0.22) } },
  ],
  // --- Frumpzkeys: Serenity v2
  kdb1e54ec: [
    { name: 'Peace of Mind', finish: { body: '#b8a848', shell: clear('#ccc48c', 0.45), sign: '#222124' } },
    { name: 'Sunrise At Sea', art: 'serenitysunrise', finish: { body: '#50c8d0', shell: clear('#90dce0', 0.45), sign: '#a07828' } },
    { name: 'Bep Bep', art: 'serenitybep', finish: { body: { c: ['#d868a8', '#2c50b8', '#2448b0', '#2c54bc'], mix: 'fade', axis: 'x' }, shell: clear('#7c94d0', 0.4), sign: '#a89468' } },
    { name: 'Space Bep', art: 'serenityspace', finish: { body: { c: ['#ecb4d4', '#ec4cb8', '#e440ac', '#ec4cb8'], mix: 'fade', axis: 'x' }, shell: clear('#ec9cd0', 0.45), sign: '#f2eeee' } },
    { name: 'Thinkin’ With Portals', art: 'serenityportal', finish: { body: flaked('#a844c0', '#ecc86c', 0.06), shell: clear('#cc94dc', 0.45), sign: '#eeedf0' } },
  ],
  // --- Frumpzkeys: RuneBlank v1.5
  k6c08c4f7: [
    { name: 'Soul', art: 'runesoulv', finish: { body: clear('#bcb9b2', 0.4), stone: '#dcd8d2', well: clear('#a4a19a', 0.3), mark: '#e4e2dc' } },
    { name: 'Nature', art: 'runenature', finish: { body: clear('#bcb9b2', 0.4), stone: '#dcd8d2', well: clear('#a4a19a', 0.3), mark: '#e4e2dc' } },
    { name: 'Fire', art: 'runefirev', finish: { body: clear('#bcb9b2', 0.4), stone: '#dcd8d2', well: clear('#a4a19a', 0.3), mark: '#e4e2dc' } },
    { name: 'Blood', art: 'runeblood', finish: { body: clear('#bcb9b2', 0.4), stone: '#dcd8d2', well: clear('#a4a19a', 0.3), mark: '#e4e2dc' } },
    { name: 'Water', art: 'runewater', finish: { body: clear('#bcb9b2', 0.4), stone: '#dcd8d2', well: clear('#a4a19a', 0.3), mark: '#e4e2dc' } },
  ],
  // --- Frumpzkeys: Runeclack v3
  kcc33f61c: [
    { name: 'HYPERMANS', art: 'clackdots', finish: { body: '#48474b', slot: '#6c2cb4', band: '#6c2cb4', horn: '#4cc0b8' } },
    { name: 'RED-DOT', art: 'clackreddot', finish: { body: { c: '#3e322a', clear: 0.12, flake: '#1c1816', density: 0.2 }, slot: '#dc1c20', horn: '#d82430' } },
    { name: 'MIAMI B DRIPPIN', art: 'clackmiami', finish: { body: { c: '#f07cb8', flake: '#fcd0e8', density: 0.12 }, slot: '#1c9c9c', band: '#1cb8b0', horn: '#1cb8a8' } },
    { name: 'GREEN DEATH', finish: { body: '#2a2a2c', slot: { c: '#18a850', flake: '#90f0a8', density: 0.2 }, band: { c: '#1ca454', flake: '#80e8a0', density: 0.15 }, horn: '#2c2b2d' } },
    { name: 'ALTERNATE HYPERMANS', finish: { body: '#5c5b5d', slot: '#7424c0', band: '#2cb0a8', horn: '#2cb0a4' } },
  ],
  // --- MelonKeys: Suika
  k589e5ed1: [
    { name: 'Taro', finish: { body: '#8850a4', top: '#b8b4bc', mask: '#74ccc4', eye: '#dca04c', nose: '#28242c', muzzle: '#c494cc', fish: '#f09438', iris: '#28242c', tooth: '#4ca4a4', ear: '#8c54a8', inner: '#c8a8d0', claw: '#28242c' } },
    { name: 'Carbon', finish: { body: '#8c8a8c', top: '#46444a', mask: '#38363a', eye: '#f05c2c', muzzle: '#949294', fish: '#343236', iris: '#ec5428', tooth: '#e8e8cc', ear: '#6c6a6e', inner: '#e4e8c8', claw: '#26242a' } },
    { name: 'Metropolis', finish: { body: '#34607c', top: '#34343e', mask: '#2e2e36', eye: '#a4c4b0', nose: '#f05434', muzzle: '#4c7c9c', fish: '#f4d02c', iris: '#e8442c', tooth: '#84c4a8', chin: '#4c84a4', ear: '#f0582c', inner: '#f4c42c' } },
    { name: 'Metro (v1)', finish: { body: '#1c4458', top: '#1c3c50', mask: '#6cc8cc', eye: '#f0cc2c', nose: '#f4c820', muzzle: '#2c9cdc', fish: '#e8301c', iris: '#f4d43c', tooth: '#7cd4c8', chin: '#4cb0dc', ear: '#30a0dc', inner: '#f4c820', paw: '#2c9cd8', claw: '#f4cc24' } },
    { name: 'Camping', art: 'suikacamp', finish: { body: '#388c7c', top: '#4c9c88', mask: '#9c2438', eye: '#dcc8bc', nose: '#28242a', muzzle: '#e8e8dc', fish: '#a02838', iris: '#f0ece4', tooth: '#f0ece0', ear: '#dce4d8', inner: '#d8b4b0', paw: '#c4d4c8', claw: '#28403c' } },
  ],
  // --- MelonKeys: Blasé
  k624ea85c: [
    { name: 'JL Batman', art: 'blasebat', finish: { body: '#3a393d', face: '#38373c', lid: '#333237', eye: '#eceaea', nose: '#3a393e', muzzle: '#f0ac90', lip: '#e89c84', mouth: '#a4604c', ear: '#38373c', inner: '#7c4c40', chest: '#38373a' } },
    { name: 'JL Green Lantern', art: 'blaselantern', finish: { body: '#24483c', face: '#64c044', lid: '#58b438', nose: '#7cbc58', muzzle: '#f0b49c', lip: '#e4948c', mouth: '#a85c54', ear: '#50b43c', inner: '#ecb4a0', chest: '#24483c', pupil: '#2c5c2c' } },
    { name: 'JL Superman', art: 'blasesuper', finish: { body: '#50bce4', muzzle: '#f4cabc', lip: '#e8987c', mouth: '#a85c48', lid: '#f0c0b0', ear: '#f4ccc0', chest: '#c81c28', pupil: '#2c64c0' } },
    { name: 'JL The Flash', art: 'blaseflash', finish: { body: '#d02424', face: '#d42828', lid: '#f0dcd4', nose: '#cc2020', muzzle: '#f6dcd4', lip: '#f8e8e2', mouth: '#c02020', ear: '#d42828', inner: '#f0c83c', chest: '#d02424' } },
    { name: 'Nanaba', art: 'blasenanaba', finish: { body: '#eca41c', face: '#f2f0ee', eye: '#26232a', muzzle: '#f2f0ee', lip: '#e0b48c', mouth: '#6c5c58', ear: '#2c292e', inner: '#c8bca4', chest: '#eca41c' } },
  ],

  // --- MelonKeys: Exodia
  kd2ca7581: [
    { name: 'The Forbidden One', finish: { body: '#cc6c20', crest: '#f0d078', stripe: '#a81824', band: '#f0d084', rim: '#1c74c0', eye: '#a01c24', mouth: '#1c70b8', chin: '#3cbc98', spiral: '#ecc460', scarf: '#7c4018' } },
    { name: 'Horus', finish: { body: '#23594a', wing: '#5c5c64', crest: '#2e7458', cobra: '#54c48c', stripe: '#6cd49c', band: '#26443c', face: '#968c9c', brow: '#54b884', rim: '#6c6474', eye: '#2c4a40', mouth: '#28242c', tooth: '#58d090', chin: '#968c9c', fold: '#968c9c', scarf: '#2c5c4c', spiral: '#a49cac' } },
    { name: 'Roxy', art: 'exodiarouge', finish: { body: '#dc981c', wing: '#4c40bc', crest: '#e0a020', cobra: '#f0eeea', stripe: '#f0eeea', band: '#201e22', rim: '#8c98ec', eye: '#a8d0d0', mouth: '#4c8ce8', chin: '#3c38c0', fold: '#eceaf0', scarf: '#4438a8', spiral: '#7490f4' } },
    { name: 'Hazakura', finish: { body: '#f6b4c4', wing: '#f6eeee', crest: '#f07c94', cobra: '#f8e4e6', stripe: '#f8f0f0', band: '#dc3854', brow: '#f4a0b4', rim: '#f8c8d0', eye: '#f8f4f4', mouth: '#d42c4c', chin: '#f4a8b8', fold: '#dc3854', scarf: '#f4a4b4', spiral: '#dc3c58' } },
    { name: 'Necross', finish: { body: '#2c2d40', wing: '#5c6070', crest: '#5c6880', cobra: '#74809a', stripe: '#c42ca0', band: '#e4e89c', face: '#3c465c', rim: '#4c5468', eye: '#d42c20', mouth: '#1c40a4', tooth: '#aab0bc', chin: '#58bca0', spiral: '#dcac3c', scarf: '#34364c' } },
  ],

  // --- MelonKeys: Suika v2
  kc97a81c4: [
    { name: 'Sasuke', art: 'suikaleaf', finish: { body: '#28306c', ear: '#f4d0b0', inner: '#d43424', plate: '#9490a0', buckle: '#b4502c', face: '#f4c49c', hair: '#28242a', eye: '#f0e4dc', iris: '#dc2c20', nose: '#d84030', rope: '#b05430', lock: '#38343a', tail: '#888494' } },
    { name: 'Encore', art: 'suikastage', finish: { body: '#2c2b31', ear: '#5c5b62', inner: '#8c8a92', plate: '#4cc0a4', buckle: '#4a4950', face: '#83828a', hair: '#48b89c', eye: '#d0ced4', iris: '#3a3940', nose: '#5c5b62', rope: '#4cbca0', lock: '#c088cc', tail: '#4cbca0' } },
    { name: 'Carbon', art: 'suikapatches', finish: { body: '#ee5428', ear: '#e6e2e8', inner: '#3c393a', plate: '#3a3838', buckle: '#4c4a4a', face: '#e8e4ea', hair: '#ee5428', eye: '#f0eeee', iris: '#ee6034', nose: '#383434', rope: '#ee5428', lock: '#e4e0e6', tail: '#ee5428' } },
    { name: 'Pharaoh', art: 'suikaankh', finish: { body: '#302e36', ear: '#f8c81c', inner: '#8c8a92', plate: '#302e36', buckle: '#3c3a42', face: '#d4a468', hair: '#96949c', eye: '#f0c41c', iris: '#2a282e', glint: '#f8cc1c', nose: '#242228', rope: '#f4c41c', lock: '#f8c81c', tail: '#96949c' } },
    { name: 'a', art: 'suikabones', finish: { body: '#2084cc', ear: '#f2efec', inner: '#dc3450', plate: '#2084cc', buckle: '#1c74b8', face: '#f4f1ee', hair: '#dc3850', eye: '#fbf9f6', iris: '#3c8ccc', nose: '#1c3870', rope: '#dc3850', lock: '#1c3870', tail: '#2084cc' } },
  ],

  // --- MelonKeys: Sumo v2
  kef219b5c: [
    { name: 'Uchiha', art: 'sumoleaf', finish: { body: '#2c2a30', face: '#f4c8a0', muzzle: '#f6d8c8', nose: '#d43c30', patch: '#8c8a94', hair: '#34323a', fringe: '#302e34', eye: '#f0e4dc', iris: '#dc2c20', ear: '#f6d8c8', inner: '#dc4438', paw: '#f2c498', claw: '#222026', tuft: '#ccbcb0', bib: '#302e34' } },
    { name: 'Encore', art: 'sumostage', finish: { body: '#3c3b42', face: '#5c5b62', muzzle: '#84838a', nose: '#b48cc4', patch: '#c084cc', hair: '#48474e', fringe: '#504f56', eye: '#48b89c', iris: '#2c2b31', ear: '#48b89c', inner: '#2c2b31', paw: '#4c4b52', claw: '#c084cc', tuft: '#48b89c', bib: '#c084cc' } },
    { name: 'Carbon', art: 'sumohex', finish: { body: '#e2dee6', muzzle: '#eae6ec', nose: '#383434', patch: '#383535', hair: '#ee5428', eye: '#d8d4dc', iris: '#383434', ear: '#eae6ec', inner: '#383434', paw: '#e2dee6', claw: '#383535', tuft: '#4c4848' } },
    { name: 'Pharaoh', art: 'sumoankh', finish: { body: '#2c2a30', face: '#c89458', muzzle: '#f6c01c', nose: '#28262a', patch: '#302e34', hair: '#38363e', fringe: '#908e96', eye: '#908e96', iris: '#28262c', glint: '#f8cc1c', ear: '#f8c81c', inner: '#8c6c24', paw: '#c89458', claw: '#28262a', tuft: '#f8c81c', bib: '#38363e' } },
    { name: 'a', art: 'sumofish', finish: { body: '#2084cc', face: '#f2efec', muzzle: '#f6f3f0', nose: '#1c3c7c', patch: '#2084cc', hair: '#dc3850', eye: '#fbf9f6', iris: '#dc3850', ear: '#f4f1ee', inner: '#dc3450', paw: '#2084cc', claw: '#f6f3f0', tuft: '#1c3c7c' } },
  ],

  // --- MelonKeys: Rush
  k68e07c7e: [
    { name: 'OG', art: 'rushdots', finish: { body: '#cc1c24', ear: '#f294a0', gem: '#f2f0ee', pad: '#f294a4', button: '#f6cc20', mask: '#f6ece8', iris: '#3490cc', nose: '#6c3830', muzzle: '#f4dcb4', tongue: '#ec8490', arm: '#f08c9c', paw: '#c41c28', box: '#f4a0ac', foot: '#eeeaea' } },
    { name: 'Buzz', art: 'rushbuzz', finish: { body: '#8c9034', ear: '#7c34a0', gem: '#dcd6f0', inner: '#d0c4e8', pad: '#29282d', button: '#e4e0f0', mask: '#8c4ca8', iris: '#2c84d0', pupil: '#2c84d0', nose: '#232126', muzzle: '#f6bc9c', tongue: '#f070a0', arm: '#e0dcec', paw: '#dcd6ec', box: '#94a868', knob: '#dc2c30', foot: '#dcd8e6' } },
    { name: 'Eva-01', art: 'rushlines', finish: { body: '#5a40b4', inner: '#f0502c', gem: '#4ccc64', pad: '#48cc6c', button: '#ee3c2c', mask: '#8c94d0', eye: '#46444c', iris: '#eceaf0', pupil: '#eceaf0', nose: '#f49c28', muzzle: '#8890d0', tongue: '#f4442c', arm: '#302e36', paw: '#8c94d0', box: '#f4902c', knob: '#f0502c' } },
    { name: 'Dorae', art: 'rushwhiskers', finish: { body: '#208cd8', inner: '#ece4ec', gem: '#2080c8', button: '#f2f0ee', mask: '#f2f0ee', iris: '#28262c', nose: '#d82c4c', muzzle: '#f6f3f0', tongue: '#f48424', paw: '#f4f1ee', box: '#f4c81c', knob: '#f6d020', foot: '#c42430' } },
    { name: 'Pakkun', art: 'rushstripes', finish: { body: '#bc7034', ear: '#4c3428', inner: '#e8e2dc', gem: '#c47c3c', pad: '#2c509c', button: '#9c9aa8', mask: '#a8602c', iris: '#28242a', nose: '#28262a', muzzle: '#58443c', tongue: '#f0909c', arm: '#bc7034', paw: '#c4c0c4', box: '#2c509c', knob: '#bc7034', foot: '#2c4488' } },
  ],

  // --- MelonKeys: Battle Kid
  k5cb3f9e6: [
    { name: 'OG', art: 'battlepupils', finish: { body: '#2464a4', crest: '#78cce8', gem: '#d01c38', face: '#f6e2c8', iris: '#3c90d0', collar: '#60c4e4', suit: '#22389c', knob: '#3c44a4', stud: '#f4cc24' } },
    { name: 'Buzz', art: 'battlebuzz', finish: { body: '#8c8c30', crest: '#d4cce8', ring: '#e4def2', gem: '#d82034', pad: '#2a292e', button: '#dcd8e8', face: '#f4bca4', iris: '#2c84d0', collar: '#8030a4', clasp: '#74c464', suit: '#ccc8d8', knob: '#dcd6ea', stud: '#f0cc3c' } },
    { name: 'Eva-01', art: 'battleeva', finish: { body: '#5238a8', crest: '#4a34a0', ring: '#4ccc64', gem: '#26242a', pad: '#48c860', button: '#e83428', face: '#8c94c4', collar: '#302c38', clasp: '#58d06c', suit: '#ee7c2c', knob: '#4a34a0', stud: '#58d06c' } },
    { name: 'Dorae', art: 'battlewhiskers', finish: { body: '#208cd8', crest: '#2488d4', lip: '#a8a0a4', ring: '#2084cc', gem: '#d01c34', pad: '#f0f2f2', button: '#e6eaea', face: '#f8f5f2', iris: '#46444a', collar: '#d82038', clasp: '#f4c424', suit: '#eceaea', knob: '#2080c8', stud: '#f0f2f2' } },
    { name: 'Kakashi', art: 'battlemask', finish: { body: '#7c9478', crest: '#b0b0c0', ring: '#acacbc', gem: '#9898ac', pad: '#d45c68', button: '#d86874', face: '#f2dcb8', iris: '#38343c', collar: '#2c3454', clasp: '#b0b0c0', suit: '#2c3454', knob: '#30385c', stud: '#8c8cac' } },
  ],

  // --- MelonKeys: Little One
  kc6ed65c0: [
    { name: 'OG', art: 'littlestars', finish: { body: '#c4c4cc', face: '#f8dccc', brow: '#f4a824', eye: '#54545e', nose: '#f0949c', cheek: '#f8b0a8', cuff: '#f4a828', robe: '#28305c', star: '#262e58', hat: '#ec9828', mark: '#f4a81c', foot: '#f4ac1c' } },
    { name: 'Louise', art: 'littlespots', finish: { body: '#ec2c54', face: '#f8dcd4', eye: '#6c2440', nose: '#f08c8c', cheek: '#f48c88', hand: '#f6c8a8', cuff: '#f2f0f2', robe: '#a4a4ac', star: '#f4f0f4', hat: '#9c9ca8', mark: '#f2f0f4', foot: '#ecd038' } },
    { name: 'Megumin', art: 'littlewitch', finish: { body: '#5c3034', face: '#f8d8cc', brow: '#e4802c', eye: '#c02c44', nose: '#f08494', cheek: '#f48c98', cuff: '#f4dc84', robe: '#b01c2c', star: '#f6e488', hat: '#f4dc88', mark: '#dc7c2c', foot: '#f0d474' } },
    { name: 'Miku', art: 'littlesinger', finish: { body: '#18bca8', face: '#f8dccc', eye: '#107884', nose: '#f47c90', cheek: '#f8c4bc', cuff: '#20445c', robe: '#78748c', star: '#f42c98', hat: '#34282e', mark: '#f8d81c', foot: '#f4d424' } },
    { name: 'Aloy', art: 'littlehunter', finish: { body: '#b43018', face: '#f8d8c4', brow: '#9c2418', eye: '#34b070', nose: '#c4602c', cheek: '#f8d0bc', cuff: '#d8982c', robe: '#a4a0a4', star: '#e09c2c', hat: '#949298', mark: '#f2f0f0', foot: '#2c94c0' } },
  ],

  // --- Resin Party: Microdose V2
  ke03b079d: [
    { name: 'Mentats', finish: { body: flaked('#32323f', '#a8acd8', 0.26), skirt: { c: '#2a2a32', clear: 0.4, flake: '#8c90b0', density: 0.05 }, rim: '#f4f2f2', pill: '#d81c1c', half: '#8cb0e4' } },
    { name: 'Exile', finish: { body: flaked('#32323f', '#a8acd8', 0.26), skirt: { c: '#2a2a32', clear: 0.4, flake: '#8c90b0', density: 0.05 }, rim: '#f4f2f2', pill: '#e4e024', half: '#d81c24' } },
    { name: 'Godspeed', finish: { body: flaked('#32323f', '#a8acd8', 0.26), skirt: { c: '#2a2a32', clear: 0.4, flake: '#8c90b0', density: 0.05 }, rim: '#f4f2f2', pill: '#a0c0ec', half: '#e8e438' } },
    { name: 'Sakura', art: 'microdosering', finish: { body: clear('#f2e8ef', 0.4), rim: '#1d1c20', pill: '#f49cd4', half: '#f4f2f2', gleam: '#fbe6f4' } },
    { name: 'Honey', art: 'microdosewell', finish: { body: clear('#e6da1a', 0.4), rim: '#1f2118', pill: '#f0ec24', half: '#f6f4e4', gleam: '#fbfad0' } },
  ],

  // --- KeyKollectiv: Snackeys Series 1: Fruit
  k3526b2ba: [
    { name: 'Watermelon', art: 'fruitmelon', finish: { body: fade('z', '#5cd8cc', '#5cd8cc', '#5cd8cc', '#58d4c8', '#50bcb4', '#c48cac', '#ec3c84', '#ec3c84', '#e85890', '#e85890') } },
    { name: 'Kiwi', art: 'fruitkiwi', finish: { body: fade('z', '#8c4c38', '#8c4c38', '#8c4c38', '#84502c', '#947c2c', '#84b42c', '#68c82c', '#68c82c', '#74cc3c', '#74cc3c') } },
    { name: 'Dragonfruit', art: 'fruitdragon', finish: { body: fade('z', '#e8243c', '#e8243c', '#e8243c', '#e0303c', '#f0a4ac', '#eeeaee', '#eeeaee', '#eeeaee', '#eeeaee', '#eeeaee') } },
    { name: 'Boysenberry', art: 'fruitberry', finish: { body: fade('z', '#4c3c78', '#4c3c78', '#4c3c78', '#4c3c78', '#4c3068', '#74286c', '#98307c', '#98307c', '#983474', '#983474') } },
    { name: 'Blood Orange', finish: { body: fade('z', '#f8562c', '#f8562c', '#f8562c', '#f0e0e4', '#f0e0e4', '#f0dce0', '#a03050', '#7c1828', '#841c2c', '#841c2c') } },
  ],

  // --- KeyKollectiv: Meowcaps V3
  k67cbfe10: [
    { name: 'Strawberry & Cream', finish: { body: '#e4f0f0', bean: '#ec9cb4' } },
    { name: 'LeNoir', finish: { body: '#26252a', bean: '#ff9cc4' } },
    { name: 'Juicy', finish: { body: '#1cb48c', bean: '#f8a0c4' } },
    { name: 'Calico', art: 'meowvthreecalico', finish: { body: '#f6f2f0', bean: '#f79cb4' } },
    { name: 'Exosphere', finish: { body: fade('z', '#2c78b8', '#3468bc', '#4450b8', '#5c3cb4', '#6430b0'), bean: flaked('#2a282e', '#b8b4c0', 0.12) } },
  ],
  // --- KeyKollectiv: Snackeys Series 2: Bento
  k519faef8: [
    { name: 'Kappamaki', art: 'bentokappa', finish: { body: '#232326', filling: '#f8f8fa' } },
    { name: 'Sriracha', finish: { body: fade('z', '#b82420', '#b82420', '#b82420', '#b82420', '#b82420', '#5c7020', '#3cac2c', '#44b434', '#44b434') } },
    { name: 'Miso', art: 'bentomiso', finish: { body: clear('#e2d6a0', 0.4) } },
    { name: 'Tobiko (Roe)', art: 'bentoroe', finish: { body: '#26262a', filling: { c: ['#d8641c', '#c4541c', '#e07830'], mix: 'marble', scale: 3 } } },
    { name: 'Hanami', art: 'bentohanami', finish: { body: clear('#dcb4c0', 0.4) } },
  ],
  // --- KeyKollectiv: Furt Reborn
  k98186e84: [
    { name: 'Frozen Flame', finish: { body: marble('#f4dca4', '#f0b868', '#f6e4bc', '#eca450'), eye: '#f4ecc8', skirt: clear('#4c90ac', 0.4) } },
    { name: 'Exosphere', finish: { body: fade('z', '#2c74c8', '#3064c8', '#4844c0', '#5c28b8', '#6420b4'), eye: flaked('#2c2c34', '#b4b8c8', 0.08) } },
    { name: 'Endosphere', art: 'furtendo', finish: { body: '#f02c94', eye: clear('#e0488c', 0.3) } },
    { name: 'Bloodclot', finish: { body: marble('#b01c2c', '#a01828', '#a81c2c', '#c0707c'), eye: '#b8142c' } },
    { name: 'Furtive', finish: { body: marble('#7cbccc', '#5ca4b8', '#94ccd8', '#2c8c98'), eye: clear('#3ca4ac', 0.3), skirt: clear('#1c8c90', 0.4) } },
  ],
  // --- KeyKollectiv: Meowcaps V2
  k10ccce86: [
    { name: 'Artemis Black', finish: { body: '#28272b', bean: '#f884b4' } },
    { name: 'Dusty Rose', finish: { body: '#8c8c94', bean: '#fc94c4' } },
    { name: 'Latte', finish: { body: '#f0e0bc', bean: '#fcb0e4' } },
    { name: 'Mint Chocolate', finish: { body: '#98e0ac', bean: '#6c3c34' } },
    { name: 'Calico', art: 'meowvtwocalico', finish: { body: '#f4eeea', bean: '#fc94b8' } },
  ],
  // --- KeyKollectiv: Furt Beta
  k3a200ba3: [
    { name: 'Frozen Flame', art: 'furtflame', finish: { body: clear('#e8d8c0', 0.3), face: clear('#f4ac78', 0.2), eye: clear('#c0b4a8', 0.3), mouth: '#a4785c' } },
    { name: 'Furtive', finish: { body: clear('#6ce4a8', 0.35), face: clear('#b0e8d4', 0.3), eye: clear('#7cdcc0', 0.3), mouth: '#58a890' } },
    { name: 'Bloodclot', art: 'furtclot', finish: { body: '#943048', eye: '#94142c', mouth: '#641828' } },
    { name: 'Juicy', art: 'furtjuicy', finish: { body: '#8c54b4', face: '#48a89c', eye: '#7c4c54', mouth: '#2c6c64' } },
    { name: 'Toilet', finish: { body: clear('#8c9040', 0.4), face: '#5c4430', eye: clear('#64703c', 0.2), mouth: '#3c2c20' } },
  ],
  // --- KeyKollectiv: Purrkeys
  ka6a0978d: [
    { name: 'Mr. Shankley', finish: { body: '#5c6874', eye: '#f4a824', pit: '#30383f' } },
    { name: 'Lenore', finish: { body: '#28282b', eye: '#8cfc6c', pit: '#101012' } },
    { name: 'Mao', art: 'purrmao', finish: { body: '#ecebee', eye: '#94f484' } },
    { name: 'Mr. Bingley', art: 'purrbingley', finish: { body: '#f8925c', eye: '#acf458', muzzle: '#f4b8a0', chin: '#f8d0c0' } },
    { name: 'Poof', finish: { body: '#ecd490', mask: '#8c4c34', muzzle: '#98583c', chin: '#a05c40', pit: '#54281c', nose: '#6c3426', eye: '#90c4f0', ear: '#8c4c34', inner: '#6c3426' } },
  ],
  // --- KeyKollectiv: Akkanbe
  k99086b80: [
    { name: 'V2 (no sale)', finish: { body: '#c0a8e4', eye: flaked('#34343e', '#8c94a8', 0.2), tongue: '#f078b4', fin: '#e07cc0' } },
    { name: 'Jelly Pawms (no sale)', finish: { body: marble('#a8b0e0', '#c0b0dc', '#b0a4d8'), eye: '#f0f0f8', pupil: '#8c74c4', tongue: '#e87c9c', fin: '#f0a0bc' } },
    { name: 'Gemini Gafkanbe', finish: { body: '#e0e8c4', eye: '#5c5438', pupil: '#ccc48c', tongue: '#5c5030' } },
    { name: 'Juiceless Gafkanbe', finish: { body: clear('#a8b8b0', 0.3), hand: '#94ccb0', eye: '#7c8c88', pupil: '#a0c0b0', tongue: '#b4c8c0', fin: clear('#b8a0b4', 0.3), scale: '#a8b4a4' } },
    { name: 'Bloodlust Gafkanbe', finish: { body: marble('#4c444c', '#403a42', '#5c4048', '#a83850'), eye: '#34282e', pupil: '#6c5058', tongue: '#3c2c34', hand: marble('#b83c50', '#843444', '#d46478') } },
  ],
  // --- Girlycaps Studios: Torado
  kd3ca3a8a: [
    { name: 'Mictlan', art: 'toradomictlan', finish: { body: '#34343a', face: '#686874', eye: '#3cb0d8', brow: '#f4b438', fringe: { c: ['#fc8450', '#a458b8'], mix: 'bands', axis: 'x', scale: 1.8 }, lock: '#fc7c48', gem: '#44bce0', lens: '#58c4e4', owl: '#7c8cc4', beak: '#e8409c', ear: '#fc7c40', side: '#a45cc4' } },
    { name: 'Rainbow', art: 'toradorainbow', finish: { body: '#3c3c40', face: '#ffe6c4', eye: '#9c2c5c', brow: '#f8f0e8', fringe: '#f49c3c', lock: '#8cbce0', gem: '#f07c44', lens: '#f8a058', owl: '#5c8cb8', beak: '#f8dcb4', ear: '#3c58b0', side: '#f0f0f0' } },
    { name: 'Aloy', art: 'toradoaloy', finish: { body: '#b49078', face: '#ffe8dc', eye: '#6cb850', brow: '#f48850', fringe: '#f07840', lock: '#fc8c4c', gem: '#d8d4d0', clasp: '#4cb0e0', goggle: '#c4a088', lens: '#4cb0e0', owl: '#68d048', beak: '#48b4e8', ear: '#4c3c38', side: '#c8c0b8' } },
    { name: 'Christmas', art: 'toradonoel', finish: { body: '#2c5440', face: '#ffc8b8', eye: '#5ca03c', brow: '#f4f0ec', fringe: '#f4f0ec', lock: '#f8f4f0', gem: '#f8c43c', clasp: '#3ca45c', goggle: '#34a44c', lens: '#ecc83c', owl: '#e4c044', beak: '#dc3440', ear: '#28483c', side: '#d0343c' } },
    { name: 'Retro', art: 'toradoretro', finish: { body: '#c43c34', face: '#ffc4b0', eye: '#2868b4', brow: '#1c7488', fringe: { c: ['#f8a834', '#f8a834', '#d84434'], mix: 'bands', axis: 'x', scale: 0.8 }, lock: '#205c78', gem: '#f8b03c', clasp: '#28909c', goggle: '#289cb0', lens: '#fcb898', owl: '#fcac88', beak: '#2c4ca4', ear: '#ece8e4', side: '#e8e4e0' } },
  ],
  // --- Girlycaps Studios: Terramon
  kb9bcc531: [
    { name: 'Mocha', art: 'terramocha', finish: { body: '#1c7c6c', leaf: '#7ce8bc', skin: '#ffceb0', beard: '#b06840', wing: '#b8704c' } },
    { name: 'Earthstone', art: 'terraearth', finish: { body: '#90605c', leaf: '#6cd4dc', tip: '#eca03c', fan: '#54c0cc', fanmid: '#f4b850', fanlow: '#e07468', skin: '#f0b088', beard: '#288c98', curl: '#e89c3c', wing: '#dc7064' } },
    { name: 'Carbon', art: 'terracarbon', finish: { body: '#5c6068', leaf: '#eef0e0', vine: '#f48c3c', skin: '#f2f0d0', beard: '#f8742c', wing: '#f88c4c' } },
    { name: 'Christmas', art: 'terranoel', finish: { body: '#24483c', leaf: '#f4dce4', tip: '#dc3440', vine: '#ecc03c', fan: '#ecf0e8', fanmid: '#f0c83c', fanlow: '#e03840', skin: '#ffb4a4', beard: '#f8c02c', curl: '#dc343c', wing: '#3c9448' } },
    { name: 'Retro', art: 'terraretro', finish: { body: '#e4dcd4', leaf: '#f8b448', tip: '#dc4c38', vine: '#1c8c94', fan: '#dc3c3c', fanmid: '#f8b030', fanlow: '#148490', skin: '#ffbca0', beard: '#d83840', curl: '#1c8490', wing: '#f8a434' } },
  ],
  // --- Girlycaps Studios: Doggo
  ka8218939: [
    { name: 'Original', finish: { body: '#844840', face: '#e8ac60', mask: '#fcf4dc', eye: '#2c2624', brow: '#fcf4e4', nose: '#2c2a26', tongue: '#fc8464', lens: '#3c90a8', frame: '#346c84', cup: '#40809c', pad: '#a0b0b4', stud: '#a4aaac' } },
    { name: 'Bento', finish: { body: '#1870b8', face: '#e8f0f2', mask: '#eef2f2', eye: '#1cacd0', brow: '#1cacd0', tongue: '#fc7870', lens: '#fc8078', frame: '#f47470', cup: '#1c84cc', pad: '#f47870', collar: '#ecf0f4', stud: '#f07070' } },
    { name: 'Magic Girl', finish: { body: '#94d8c4', face: '#ece038', mask: '#f8f4e8', eye: '#58c8b4', brow: '#58c8b4', nose: '#f4c4d8', tongue: '#f8c0d8', lens: '#f0ecec', frame: '#f4c8dc', cup: '#f0c4dc', pad: '#eee8ea', collar: '#f4c4dc', stud: '#eceaec' } },
    { name: 'Metro', finish: { body: '#24508c', face: '#f8c01c', mask: '#fcf4cc', eye: '#4c2c24', brow: '#4c2c24', nose: '#f45c44', tongue: '#d8444c', lens: '#48d4c4', frame: '#3cc4b8', cup: '#f0b83c', pad: '#c8404c', collar: '#40ccbc', stud: '#e8d02c' } },
    { name: 'Monochrome', finish: { body: '#4c4c50', face: '#889094', mask: '#eeeeec', eye: '#3c4044', brow: '#f0f0f0', nose: '#30343a', tongue: '#b0b0b0', lens: '#eeeeee', frame: '#4c4c50', cup: '#808a8c', pad: '#ececec', collar: '#7c8688', stud: '#e4e6e6' } },
  ],

  // --- Girlycaps Studios: Prince
  kf3fbc3d5: [
    { name: 'Sale-01', finish: { body: '#1ca89c', coat: '#f07c30', trim: '#e84428', hair: '#f8d030', streak: '#fcec94', face: '#fcd8b4', cheek: '#f47c84', eye: '#33261f', brow: '#94582c', crown: '#74c83c', badge: '#f4e494' } },
    { name: 'Dracula', art: 'princedracula', finish: { body: '#26262a', coat: '#e01c3c', trim: '#f47c8c', hair: '#2c2c30', streak: '#4c4c52', face: '#3c4a50', cheek: '#e8284c', eye: '#b8ec4c', brow: '#17161a', crown: '#f0b82c', star: '#bce044', badge: '#f07c28' } },
    { name: 'Festival', art: 'princefestival', finish: { body: '#c484cc', coat: '#2c48c8', trim: '#dc2c30', hair: '#26262c', streak: '#2c84e4', face: '#fcd0b0', cheek: '#f4585c', eye: '#33282c', brow: '#a8402c', crown: '#f8c828', star: '#e83c24', badge: '#3cb8a8' } },
    { name: 'Noel', art: 'princenoel', finish: { body: '#4cb4e4', coat: '#8c64bc', trim: '#b49cdc', hair: '#58bce8', streak: '#ec9cb0', face: '#f4c0c8', cheek: '#ec5c88', eye: '#5c3c8c', brow: '#2c5ca4', crown: '#f0c838', star: '#e484b0', badge: '#ecd434' } },
    { name: 'Captain American', art: 'princecaptain', finish: { body: '#24589c', coat: '#c42c2c', trim: '#f0ece8', hair: '#b8743c', streak: '#ecebea', face: '#f0ac94', cheek: '#d42c30', eye: '#2c2024', brow: '#1c4484', crown: '#e8e6ec', star: '#24549c', badge: '#f4f2f0' } },
  ],
  // --- Girlycaps Studios: Rose Princess
  kec231690: [
    { name: 'Sale-01', finish: { body: '#e85c74', rim: '#f4a0bc', base: '#d83040', face: '#fcd8b4', hair: '#f8e47c', fringe: '#fcecb0', thorn: '#a4d43c', cheek: '#f48464', eye: '#3c2a24', brow: '#7c4c30', mouth: '#b4604c', bead: '#c4c834' } },
    { name: 'Dracula', finish: { body: '#f4885c', rim: '#f4b43c', base: '#e8706c', face: '#40545c', hair: '#2a2c30', thorn: '#54b8ec', cheek: '#e8488c', eye: '#d4ec5c', brow: '#17161a', mouth: '#e83c80', bead: '#e4c42c' } },
    { name: 'Festival', art: 'rosefestival', finish: { body: '#2c8c94', rim: '#e43c58', base: '#2c38b0', face: '#fcccb4', hair: '#9c6cd0', fringe: '#ec88d4', thorn: '#f4bc24', cheek: '#f47c84', eye: '#7c3c6c', brow: '#7c4070', mouth: '#a45c3c', bead: '#7cd4d4' } },
    { name: 'Noel', finish: { body: '#a47cc0', rim: '#d8c8d8', base: '#2c9cd4', face: '#f4c4c8', hair: '#58b8e0', fringe: '#f48c94', thorn: '#f4d89c', cheek: '#f0889c', eye: '#2c9c9c', brow: '#dc4c64', mouth: '#d85464', bead: '#ecd040' } },
    { name: 'Demon Slayer', art: 'rosebamboo', finish: { body: '#ec8c98', rim: '#7c9c3c', base: '#2a282c', face: '#fcccc4', hair: '#2a2426', thorn: '#e88090', cheek: '#f49ca4', eye: '#dc5c74', brow: '#2a2226', mouth: '#fcccc4', bead: '#ecc42c' } },
  ],
  // --- Girlycaps Studios: Planet
  kd57545ad: [
    { name: 'Sale-01', finish: { body: '#a4e4d8', crater: '#a4d43c', eye: '#2a2826', cheek: '#f4b0c0', mouth: '#f08c94', wave: '#2c9cc8', crest: '#54ccc4', base: '#2468d0', star: '#f4a42c', bead: '#f0b838' } },
    { name: 'Dracula', finish: { body: '#3c4a50', crater: '#f07830', eye: '#dcec4c', cheek: '#3cc840', mouth: '#e83438', wave: '#242428', crest: '#6cb8dc', base: '#242428', star: '#e4dc3c', bead: '#ec3c84', pin: '#8cb8dc' } },
    { name: 'Festival', finish: { body: { c: ['#7c30b4', '#8c38bc', '#f484d4'], mix: 'fade', axis: 'z' }, crater: '#f0782c', eye: '#2c8c84', cheek: '#e87cc0', mouth: '#dc2c5c', wave: '#2ca484', crest: '#ec5430', base: '#d82430', star: '#2c88d8', bead: '#8cd0e8', pin: '#e8f0ec' } },
    { name: 'Noel', finish: { body: { c: ['#f0a4b4', '#f0a4b4', '#8cd0ec'], mix: 'fade', axis: 'z' }, crater: '#e49cb0', eye: '#5c4c9c', cheek: '#6cc4e8', mouth: '#dc3850', wave: '#c06cb4', crest: '#e8c43c', base: '#38a4dc', star: '#ecd43c', bead: '#e4749c' } },
    { name: 'Thanos', art: 'planetgauntlet', finish: { body: '#6c5c9c', crater: '#f0a45c', eye: '#2c6cb8', cheek: '#f08c3c', mouth: '#2c78c8', wave: '#2c4c94', crest: '#ecb82c', base: '#24407c', star: '#a48cc4', bead: '#e04054', pin: '#3cb4b4' } },
  ],
  // --- Girlycaps Studios: Fox
  kd4bd003c: [
    { name: 'Sale-01', finish: { body: '#fcb034', mask: '#fcb440', muzzle: '#fce4bc', eye: '#2a2422', nose: '#2c2a2a', line: '#8c5424', ear: '#fcd89c', star: '#b4d43c', scarf: '#ec5c30', trim: '#f4c040', base: '#24a89c', badge: '#f4cc44', tail: '#e85034' } },
    { name: 'Dracula', finish: { body: '#2c2e32', mask: '#48545a', muzzle: '#2c2e32', eye: '#4cc878', nose: '#1a1a1e', line: '#1a1a1e', ear: '#ec5c94', star: '#7cdc8c', scarf: '#2c2c30', trim: '#5cc4d8', base: '#222226', badge: '#e42c34', tail: { c: ['#f4708c', '#f4cc4c'], mix: 'fade', axis: 'z' } } },
    { name: 'Festival', art: 'foxzigzag', finish: { body: '#a45cc4', mask: '#f05cb0', muzzle: '#f4a030', eye: '#2c5c9c', nose: '#4ca0c4', line: '#f4d02c', ear: '#f4902c', star: '#5cc8e4', scarf: '#e44830', trim: '#f4b42c', base: '#2c9c84', badge: '#5cc8a4', tail: '#f47c2c' } },
    { name: 'Noel', finish: { body: '#c4d8ec', mask: '#d8e0ec', muzzle: '#f4ece8', eye: '#3c7cc4', nose: '#ec7c94', line: '#dc4c64', ear: '#f0a4a8', star: '#d05cb8', scarf: '#9c7ccc', trim: '#c49cdc', base: '#2c94d8', badge: '#ecd43c', tail: { c: ['#f0dcac', '#a47ccc'], mix: 'fade', axis: 'z' } } },
    { name: 'Thor', art: 'foxthunder', finish: { body: '#8c929c', mask: '#d0a070', muzzle: '#e4b8a4', eye: '#2c2628', nose: '#8c3034', line: '#6c4834', ear: '#a4a8b0', star: '#c8ccd4', scarf: '#6c7078', trim: '#a0a4ac', base: '#1c3050', badge: '#6cc4e4', tail: '#c4342c' } },
  ],
  // --- KrakenKap: Daed Owl
  k790e839f: [
    { name: 'Black Pink', finish: { body: '#36343c', brow: '#f484d8', eye: '#f4b0e8', pupil: '#201c24', lid: '#c02c84', beak: '#f07cd4', band: '#e458c4', strap: '#b8186c', arm: '#f054d4', sucker: '#f490e4', claw: '#b81c74' } },
    { name: 'Mid Autumn', finish: { body: '#ec7030', brow: '#f8c020', eye: '#ece4dc', pupil: '#2c2830', lid: '#e08c2c', beak: '#2ca0a4', band: '#f0a01c', strap: '#e8801c', arm: { c: ['#d82c28', '#f0b41c'], mix: 'bands', axis: 'z', scale: 1.4 }, sucker: '#2ca0a4', claw: '#f0941c' } },
    { name: 'Bloody', art: 'daedbloody', finish: { body: '#b82c1c', brow: '#e03c24', eye: '#ece8e4', pupil: '#cc2820', lid: '#64646a', beak: '#efe8e2', band: '#54545a', strap: '#505056', arm: '#74747a', sucker: '#ece8e4', claw: '#66666c' } },
    { name: 'Liberation', art: 'daedliberation', finish: { body: '#ec3c1c', brow: '#f4941c', eye: '#d82c1c', pupil: '#d82c1c', lid: '#e44c1c', beak: '#f4c41c', band: '#ec841c', strap: '#e4a81c', arm: '#f4b41c', sucker: '#ec4430', claw: '#f4b41c' } },
    { name: 'WS Kraken Collab', art: 'daedtips', finish: { body: '#304474', brow: '#5cacf0', eye: '#b0bcc4', pupil: '#2c3440', lid: '#4c80c4', beak: '#486480', band: '#50647c', strap: '#40606c', arm: '#5474a0', sucker: '#cce0f0', claw: '#6488b4' } },
  ],
  // --- KrakenKap: Corrupted Owl
  k46373cac: [
    { name: 'Gateway', art: 'corruptedgateway', finish: { body: '#f4843c', eye: '#f4f2ee', pupil: '#2a2628', beak: '#f0ead8', plaster: '#f4f2f0', patch: '#2c98dc', foot: '#2c94dc' } },
    { name: 'Coldcast', art: 'corruptedpatina', finish: { body: metal('#a07c50'), eye: metal('#6c5030'), beak: metal('#7c5c38'), plaster: metal('#bc9864'), foot: metal('#8c6c48') } },
    { name: 'Taegeukgi', art: 'corruptedflag', finish: { body: '#f0dcd0', eye: '#2c5cc8', beak: '#40343a', plaster: '#dc3438', patch: '#2c54c0', foot: '#2c44b0' } },
    { name: 'Mono', art: 'corruptedmono', finish: { body: '#2a2a2e', eye: '#e4e2e4', pupil: '#2a2a2e', beak: '#f0eeee', plaster: '#2a2a2e', patch: '#f0eeee', foot: '#ecebec' } },
    { name: 'Lazurite', finish: { body: '#2c44a8', eye: '#ecc42c', beak: '#ecbc24', plaster: '#e4e2e4', foot: '#e8c02c' } },
  ],
  // --- KrakenKap: SharkBoy
  k45d2ee97: [
    { name: 'Cốm', art: 'sharkboycom', finish: { body: '#f0b890', hair: '#4cb82c', brow: '#1c5c38', eye: '#ecd02c', pupil: '#1e2c20', tooth: '#f4c420', mouth: '#6c1c1c', pad: '#f4cc20', stud: '#38a440' } },
    { name: 'Halloweeny', art: 'sharkboyhallow', finish: { body: '#2e2c36', hair: '#ec3c2c', brow: '#ec4438', eye: '#f0dc2c', pupil: '#8c701c', tooth: '#f0ece8', mouth: '#a81c1c', pad: '#e4303c', stud: '#7c5cc4' } },
    { name: 'Fright night', art: 'sharkboyfright', finish: { body: '#ffffff', hair: '#26262a', brow: '#1e1d21', eye: '#f2f0f0', pupil: '#1e1d21', tooth: '#f4f2f2', mouth: '#1e1d21', pad: '#8c8886', stud: '#ecebec' } },
    { name: 'Gothic', art: 'sharkboygothic', finish: { body: '#fff4e4', hair: '#28262e', brow: '#d4203c', eye: '#dcd8d8', pupil: '#3c3a40', tooth: '#f4f0e8', mouth: '#b41c30', pad: '#c41c30', stud: '#8058c4' } },
    { name: 'Mid-Autumn', art: 'sharkboymoon', finish: { body: '#fcdc98', hair: '#2a2628', brow: '#241f22', eye: '#f4e4b4', pupil: '#241f22', tooth: '#f8f2e4', mouth: '#2c1c1c', pad: '#e02c24', stud: '#dca024' } },
  ],
  // --- KrakenKap: Gummies
  k2ecbab66: [
    { name: 'Cốm', finish: { body: '#1c6844', strap: '#84d03c', goggle: '#f0ec9c', gear: '#f4d424', skin: '#f4c4a0', brow: '#7cc83c', hair: '#74cc34', eye: '#201f24', shine: '#f4dc2c', cross: '#f4dc24' } },
    { name: 'Halloweeny', art: 'gummieshallow', finish: { body: '#8c4cb8', strap: '#f47c2c', goggle: '#f0402c', gear: '#f4d02c', skin: '#302e3a', brow: '#ec3830', hair: '#ec3830', eye: '#8468cc', shine: '#f4a42c', cross: '#f47c30' } },
    { name: 'Fright night', finish: { body: '#a09a94', strap: '#28272b', goggle: '#f0eeee', gear: '#2c2b2f', skin: '#ffffff', brow: '#222125', hair: '#242327', eye: '#1c1b1f', shine: '#f4f2f2', cross: '#2c2a2e' } },
    { name: 'Gothic', art: 'gummiesgothic', finish: { body: '#84705c', strap: '#28272b', goggle: '#7c5cc4', gear: '#7c60c8', skin: '#fff6ec', brow: '#d42434', hair: '#d8242c', eye: '#1c1b1f', shine: '#f4f2f2', cross: '#cc2030' } },
    { name: 'Mid-Autumn', art: 'gummiesmoon', finish: { body: '#dc2c2c', strap: '#262428', goggle: '#e4a02c', gear: '#e0a02c', skin: '#fcd48c', brow: '#1e1c20', hair: '#242226', eye: '#1c1b1f', shine: '#f4f2ee', cross: '#d82c30' } },
  ],
  // --- KrakenKap: Takeover Cacodemon
  k43e58b5f: [
    { name: 'Jester', art: 'takeoverjester', finish: { body: '#2c2c30', horn: '#f04438', eye: '#e43430', iris: '#f0eeec', pupil: '#1e1c20', arm: '#d43430', sucker: '#f0eeec', spike: '#d42c28' } },
    { name: 'Pharaoh', art: 'takeoverpharaoh', finish: { body: '#2e2c2e', horn: '#f4b834', eye: '#28262a', iris: '#28262a', pupil: '#dcac2c', arm: '#dca020', sucker: '#e8e8ec', spike: '#dca020' } },
    { name: 'Sea Serpent', art: 'takeoverserpent', finish: { body: '#4cd0c4', horn: '#ec4450', eye: '#c82c34', iris: '#f0ecec', pupil: '#c42c34', arm: '#1c6048', sucker: '#cc3440', spike: '#c42c38' } },
    { name: 'Nautilus', art: 'takeovernautilus', finish: { body: '#283c6c', horn: '#ffdc3c', eye: '#dc2c34', iris: '#dc2c34', pupil: '#f4b424', arm: '#38a0dc', sucker: '#f4cc24', spike: '#f4d024' } },
    { name: 'Striker', art: 'takeoverstriker', finish: { body: '#1c6ce4', horn: '#ff5c48', eye: '#e83c2c', iris: '#28201f', pupil: '#f4f0ec', arm: '#1c6ce4', sucker: '#f0f0f4', spike: '#f0f0f4' } },
  ],

  // --- KrakenKap: Tentacle Threadward
  ke7240ed6: [
    { name: 'Pharaoh', art: 'tentacleswirl', finish: { body: '#34343a', arm: '#c8901c', cup: '#eeece6', staple: '#c8942a', eye: '#d69c22', socket: '#1c1b20' } },
    { name: 'Striker', art: 'tentaclestriker', finish: { body: '#1f6fd8', cup: '#f3f2f0', eye: '#3a2420', socket: '#124a9c' } },
    { name: 'Uchiha', art: 'tentacleuchiha', finish: { body: '#3a3736', arm: '#ee3a34', cup: '#ee3a34', staple: '#f1efec', eye: '#e42a28', socket: '#1d1b1c' } },
    { name: 'Nautilus', art: 'tentaclenautilus', finish: { body: '#2c3158', arm: '#2b93e0', cup: '#f3d22a', staple: '#f1efec', eye: '#f4c81e', socket: '#191b34' } },
    { name: 'Threadward', art: 'tentacleteal', finish: { body: '#3fc4c0', arm: '#1f5a3e', cup: '#c02c3c', eye: '#f3efee', socket: '#1f7f80' } },
  ],
  // --- KrakenKap: Keyraline
  k528bb1ca: [
    { name: 'NTD', seed: 3, finish: { body: { c: ['#7648c0', '#8458cc', '#6c42b8'], mix: 'marble', clear: 0.2 }, top: { c: ['#7c50c8', '#c0a8e8', '#7648c4', '#a884dc'], mix: 'marble', scale: 2.4 }, key: '#f0402c', hole: '#7c1818' } },
    { name: 'Matcha Cream', art: 'keyralinematcha', finish: { body: clear('#8cbc38', 0.35), top: '#6c9c24', key: '#f4f4ee', hole: '#8a9468' } },
    { name: 'Taro', art: 'keyralinetaro', finish: { body: clear('#a98cd4', 0.25), top: '#9a6cc4', key: '#54d8bc', hole: '#1f7c70' } },
    { name: 'Transmutation', art: 'keyralineblood', finish: { body: '#dcdccc', key: '#2a2a2e', hole: '#0f0f12' } },
    { name: 'Cultured', art: 'keyralinemoustache', finish: { body: { c: ['#7ca4bc', '#b4b8cc', '#dcdce0', '#e2e2e4', '#dedee2'], mix: 'fade', axis: 'x' }, top: '#e4e4e6', key: { c: ['#5a3c94', '#34508c', '#2c3c74'], mix: 'fade', axis: 'y' }, hole: '#14182c' } },
  ],
  // --- Archetype: Kolkrabba (Cipher)
  kc047a4: [
    { name: 'Cipher', finish: { body: '#47444e', hood: '#2e2c33', rim: '#a9a8ae', mask: flaked('#4a4a54', '#a4a4ae', 0.1), eye: '#9a97a4', base: '#2b2930' } },
    { name: 'Warhound', finish: { body: metal('#94794a'), rim: metal('#a98c5a'), mask: '#2b2d34', eye: metal('#b08c4e'), base: metal('#846c42') } },
    { name: 'Seaglow', art: 'cipherglow', seed: 3, finish: { body: { c: ['#f0609c', '#f47cb0', '#e04c94'], mix: 'marble', clear: 0.35 }, hood: clear('#9c3496', 0.25), rim: clear('#c25ab0', 0.35), mask: clear('#a43a96', 0.3), eye: '#f4bcd8', base: clear('#f47cac', 0.35) } },
    { name: 'Ripplewhip', art: 'cipherwhip', seed: 2, finish: { body: { c: ['#d63c1c', '#8f96c8', '#c4482c', '#e0582c'], mix: 'marble', clear: 0.3 }, hood: clear('#3a72c0', 0.25), rim: clear('#7a86b8', 0.35), mask: clear('#6d72ae', 0.3), eye: '#2c3c74', base: clear('#d83a10', 0.3) } },
    { name: 'Tubeclaw', art: 'cipherclaw', seed: 5, finish: { body: { c: ['#2f5a78', '#93a83c', '#24506e', '#5c8468'], mix: 'marble', clear: 0.3 }, hood: clear('#d8c21c', 0.25), rim: clear('#c89a24', 0.35), mask: clear('#c8b01c', 0.3), eye: '#1f9c8c', base: clear('#127cb0', 0.3) } },
  ],
  // --- Archetype: Kolkrabba (Geode)
  k1a129d75: [
    { name: 'Rubinus', finish: { body: '#6c6e71', rim: '#8c9a82', crystal: clear('#c80f34', 0.25), eye: '#c02448', base: '#3c3d42' } },
    { name: 'Smaragdus', finish: { body: '#665f84', rim: '#756c98', crystal: clear('#17a545', 0.4), eye: '#b9dc30', base: '#3f3c50' } },
    { name: 'Aquamarinus', finish: { body: '#827b8e', rim: '#9a90aa', crystal: clear('#179ee6', 0.4), eye: '#5cc4ea', base: '#514d5a' } },
    { name: 'Aurell', art: 'geodeaurell', finish: { body: '#2a2a30', rim: '#33363a', crystal: clear('#dfe9f0', 0.4), eye: '#d3d3d8', base: '#29282e' } },
    { name: 'Argen', finish: { body: { c: '#a8644c', flake: '#d89878', density: 0.1 }, rim: '#b06e56', crystal: clear('#74c4c0', 0.45), eye: '#0f7484', base: '#8f5644' } },
  ],
  // --- Archetype: HexaKolk
  kf7355da2: [
    { name: 'Lattice', art: 'hexalattice', finish: { body: clear('#12b348', 0.3), lid: '#0f7a4c' } },
    { name: 'Cluster', art: 'hexacluster', finish: { body: clear('#c0203a', 0.2), lid: '#2c1218' } },
    { name: 'Vertex', art: 'hexavertex', finish: { body: clear('#1f7fcc', 0.3), lid: '#a4dcec' } },
    { name: 'Quantum', art: 'hexaquantum', finish: { body: '#2b303c', lid: '#8e8c94' } },
    { name: 'Fusion', art: 'hexafusion', seed: 4, finish: { body: { c: ['#0f93a4', '#1496a0', '#5a4cb8', '#128ca8'], mix: 'marble', clear: 0.25 }, lid: '#7a3ca4' } },
  ],
  // --- Archetype: Kolkrabba (Pharaoh)
  k62d222e8: [
    { name: 'Ra', finish: { body: '#2f2f34', eye: '#1b1b20', rim: '#bd8436', base: '#e6dfd0' } },
    { name: 'Osiris', finish: { body: '#dcd1c2', eye: '#2c2d33', rim: '#b07a3c', base: '#4a4c54' } },
    { name: 'Ringmaster', finish: { body: { c: ['#5c3c38', '#8c5c4a'], mix: 'marble', scale: 2, flake: '#d09078', density: 0.16 }, eye: '#2cc0ae', rim: '#6d4840', base: '#553a3c' } },
    { name: 'Anubis', finish: { body: '#1c3850', eye: '#182c40', rim: '#e0b830', base: '#e4a81e' } },
    { name: 'Aten', finish: { body: '#f3991f', eye: '#93823e', rim: '#2a2e36', base: '#2b2d34' } },
  ],
  // --- Archetype: Tentacore
  k167dc91c: [
    { name: 'Tenebris', finish: { body: { c: '#3c3e42', flake: '#8c8e92', density: 0.05 }, cup: metal('#b8863c'), shell: clear('#8c969c', 0.5) } },
    { name: 'Copper Coil', finish: { body: { c: ['#9c5c44', '#8c4c3a', '#a8684c', '#3a5c58'], mix: 'marble', scale: 1.6 }, cup: '#3c7068', shell: clear('#98a4a8', 0.5) } },
    { name: 'Slime Siren', finish: { body: { c: ['#16b428', '#22c42c', '#58c81c'], mix: 'marble' }, cup: '#f08a90', shell: clear('#b4d8c0', 0.6) } },
    { name: 'Membrane', finish: { body: '#9878cc', cup: '#f2ecf6', shell: clear('#d8cce8', 0.6) } },
    { name: 'Godstone', seed: 2, finish: { body: { c: ['#5c1c40', '#c41c64', '#481834', '#7c2050'], mix: 'marble', scale: 1.5, flake: '#f04848', density: 0.03 }, cup: '#8cd45c', shell: clear('#c890a4', 0.5) } },
  ],
  // --- Archetype: Xiro (Flower)
  k7cda0039: [
    { name: 'Angle', art: 'xiroblue', finish: { body: '#c9ced4', face: '#c3ccd6', eye: '#f6f6f6', beak: '#1f1f23', beard: '#ece4b4', ear: '#ece4b4', leaf: '#6cc4a4', flower: '#f6f7f8', patch: '#dfe3e6', claw: '#1c1c20' } },
    { name: 'Xeno', finish: { body: '#8fb4a8', face: '#f2ecd8', eye: '#f6f6f8', beak: '#212126', beard: '#ece0b0', ear: '#f0e8bc', leaf: '#8cc0b0', flower: '#e4e8f8', patch: '#f4f0dc', claw: '#8fb4a8' } },
    { name: 'Lilac', finish: { body: '#cbbcd8', face: '#d6c8e0', eye: '#f1efe6', pupil: '#4c2c9c', beak: '#2c2850', beard: '#cdbedb', ear: '#d0c2dc', leaf: '#c4b4d4', flower: '#5230a8', patch: '#cfdc94', claw: '#cbbcd8' } },
    { name: 'Magnolia', finish: { body: '#28443f', eye: '#f1f1ec', pupil: '#20443c', beak: '#f2a49c', leaf: '#eef2f4', ear: '#28443f', flower: '#f6f0f4', patch: '#28443f', claw: '#eca8a0' } },
    { name: 'Tsubaki', finish: { body: '#f0dce0', eye: '#e4ece6', pupil: '#ec9c90', beak: '#f29c94', ear: '#f4e0e4', leaf: '#23453a', flower: '#f49c90', patch: '#f4a49c', claw: '#f0dce0' } },
  ],

  // --- Archetype: Runekolk
  k3a897f79: [
    { name: 'Terra Aurum', finish: { body: '#44484a', rune: metal('#f0a040'), eye: metal('#b8683c'), base: '#34383a' } },
    { name: 'Whisper Stone', finish: { body: marble('#ecdcc0', '#d8bc94'), rune: '#a8602c', eye: '#f0e8d0', base: '#d4bc94' } },
    { name: "Kings' Cipher", finish: { body: { c: ['#b87434', '#7c4418'], mix: 'marble', clear: 0.3 }, rune: '#2c1a10', eye: '#1c1614', base: '#6c3c18' } },
    { name: 'Void Lumina', finish: { body: '#26302e', rune: { c: '#3cc468', glow: '#3cc468' }, eye: { c: '#54d880', glow: '#54d880' }, base: '#18201e' } },
    { name: 'Shadow Pyre', finish: { body: '#2a2426', rune: '#a81c24', eye: { c: '#f42c24', glow: '#f42c24' } } },
  ],
  // --- B.o.B Handcraft: Duckie
  k78af3dfb: [
    { name: 'Yellow', finish: { body: '#f4e02c', beak: '#f4541c' } },
    { name: 'Blue', finish: { body: '#2454c4', beak: '#e8e488' } },
    { name: 'Green', finish: { body: '#34a898', beak: '#2c2c30' } },
    { name: 'Black', art: 'duckieember', finish: { body: '#2c2a2c', beak: fade('y', '#c04428', '#40201e'), eye: '#141214' } },
    { name: 'Pink', finish: { body: '#fc40a8', beak: '#3c9cec', eye: '#f0dcd8' } },
  ],
  // --- B.o.B Handcraft: Koffing (Version KPRepublic)
  k500d7d13: [
    { name: 'OG', finish: { body: '#5a30b8', hole: '#28125c' } },
    { name: 'Black', finish: { body: '#5c5c64', hole: '#202024' } },
    { name: 'Blue', finish: { body: '#1c7cdc', hole: '#0c3c78' } },
    { name: 'Orange', finish: { body: '#dc8820', hole: '#7c4408' } },
    { name: 'Fluo', finish: { body: '#e2f840', hole: '#8cac1c', skull: '#1c1c20' } },
  ],
  // --- B.o.B Handcraft: Koffing
  ka6b840ad: [
    { name: 'OG', finish: { body: '#7c6494', hole: '#3c2c50', mouth: '#54406c', skull: '#f4ec24' } },
    { name: 'EVA-01', finish: { body: '#b074f0', hole: '#5c2c9c', mouth: '#7040b4', skull: '#d8f03c' } },
    { name: 'Laser A', finish: { body: '#f42c68', hole: '#8c0c34', mouth: '#a8143c', skull: '#3c2c94' } },
    { name: 'Green', finish: { body: '#64e8b4', hole: '#289470', mouth: '#38a888', skull: '#a83cb0' } },
    { name: 'Orange', finish: { body: '#fc981c', hole: '#a44c04', mouth: '#c46408', skull: '#3c2c24' } },
  ],
  // --- B.o.B Handcraft: Asura
  kc765074f: [
    { name: 'Purple/Teal', finish: { body: '#6a38b4', eye: '#38dcd0', button: '#5c5650' } },
    { name: 'Black/Red', finish: { body: '#3c3a3c', eye: '#e42c28', button: '#d82c2c' } },
    { name: 'Black/Green', finish: { body: '#48484c', eye: '#dce0f0', button: '#5cdc84' } },
    { name: 'Red/Black/White', finish: { body: { c: ['#d42430', '#2c282c'], mix: 'marble', scale: 1.4 }, eye: '#e0d8e8', tusk: '#d42430', button: '#eceaec' } },
    { name: 'Blue/Yellow', finish: { body: '#3c80b0', eye: '#dc9c14', button: metal('#b88c34', '#f4dc8c', 0.3) } },
  ],
  // --- B.o.B Handcraft: Bear Man
  k69dec9d0: [
    { name: 'S006', finish: { body: '#7c4844', face: '#f4c0a8', mouth: '#a85c50' } },
    { name: 'S004', finish: { body: '#b4a81c', face: '#a87868', mouth: '#5c3830' } },
    { name: 'S003', art: 'bearmanmoss', finish: { body: '#a85cd4', face: '#b06cdc', brow: '#2cc884', mouth: '#5c2c88' } },
    { name: 'S001', art: 'bearmanlilac', finish: { body: '#a47cc4', face: '#6ca4b8', eye: '#ecd84c', mouth: '#34586c' } },
    { name: 'S002', art: 'bearmanamber', finish: { body: '#4c6468', face: '#4a6468', brow: '#f89030', mouth: '#1c2c30' } },
  ],
  // --- B.o.B Handcraft: Gaga Duck
  k751e6f91: [
    { name: 'D001', finish: { body: '#f0f0f2', beak: '#fcc41c', foot: '#ffd448', blush: '#e42844' } },
    { name: 'D002', finish: { body: '#fcd80c', ring: '#f4ecd0', beak: '#f89850', foot: '#ffa868', blush: '#e42c2c' } },
    { name: 'D003', finish: { body: '#b0a4ac', ring: '#f0eef0', beak: '#fcc41c', foot: '#ffd448', blush: '#dcec94' } },
    { name: 'D004', finish: { body: '#98dcd4', ring: '#d4f0ec', beak: '#c0bce4', foot: '#d0ccf4', blush: '#f0e08c' } },
    { name: 'D005', finish: { body: '#f4d0d8', ring: '#f8e4e8', beak: '#f48c90', foot: '#fca0a4', blush: '#e81c30' } },
    { name: 'D006', finish: { body: '#9da1b6', ring: '#f2f2f4', eye: '#6c7074', beak: '#f4f4f4', foot: '#f4f4f4', blush: '#d42420' } },
  ],
  // --- B.o.B Handcraft: Orc
  k9042f9be: [
    { name: 'OG', finish: { body: '#b4bc40', muzzle: '#c8cc68', eye: '#f44838' } },
    { name: 'Red', finish: { body: '#d03c28', muzzle: '#dc7050', eye: '#f8c850' } },
    { name: 'Black', finish: { body: '#565240', muzzle: '#b0a474', eye: '#f44848', tusk: '#f6f2e8', ring: '#c06058' } },
    { name: 'Blue', finish: { body: '#548ca0', muzzle: '#84a8a8', eye: '#f04c40' } },
    { name: 'Purple', finish: { body: '#8c5c64', muzzle: '#b88c80', eye: '#ecec34' } },
  ],
  // --- Crystal Pieces: Nixiela
  k194ee268: [
    { name: 'Periwinkle', finish: { body: { c: '#a48cdc', clear: 0.2 }, wave: { c: '#6c34a8', clear: 0.35 }, hair: '#eeecf8', star: '#e0a058', face: '#fcdcb4', iris: '#b4dcec', brow: '#b8a4e0', blush: '#f07038', orb: flaked('#3c2c9c', '#b4a0f4', 0.35), shawl: '#8c5cc8' } },
    { name: 'Rosalia', art: 'nixielahearts', finish: { body: { c: '#d41c24', clear: 0.25 }, wave: { c: '#e4202c', clear: 0.35 }, hair: '#f8e88c', star: '#c89c5c', face: '#f8d4cc', iris: '#3c94ec', brow: '#f4dc84', blush: '#f8d4cc', orb: flaked('#c41c3c', '#f8a0b0', 0.35), shawl: '#c8944c' } },
    { name: 'Marshmallow', art: 'nixielaheart', finish: { body: { c: '#2c98b4', clear: 0.25 }, wave: { c: ['#b060cc', '#6cb4dc', '#8cd4e8'], mix: 'fade', axis: 'y', clear: 0.45 }, hair: { c: ['#4cbccc', '#e498b0', '#f48ca4', '#f4889c'], mix: 'fade', axis: 'y' }, star: '#fce06c', face: '#fcd8c0', iris: '#4c54b4', brow: '#7c6cc0', blush: '#fcd0b4', orb: flaked('#cc1c3c', '#fc9cb4', 0.35), shawl: '#48b4bc', band: '#8cdce0' } },
    { name: 'Cosmicela', finish: { body: { c: '#1c7c98', clear: 0.25 }, wave: { c: ['#34183c', '#7c1c48', '#d0203c'], mix: 'fade', axis: 'y', clear: 0.35 }, hair: { c: ['#6c58b4', '#a44498', '#e83c70', '#f04468'], mix: 'fade', axis: 'y' }, star: '#ccec9c', face: '#fcdcc8', iris: '#e42c94', brow: '#e8406c', blush: '#d88468', orb: flaked('#b41c3c', '#fc9cc4', 0.35), shawl: '#1c8494', band: '#c03c80' } },
    { name: 'The little Mermaid', finish: { body: { c: '#2ca048', clear: 0.25 }, wave: { c: '#2ca048', clear: 0.3 }, hair: '#d41c1c', star: '#a48ce0', face: '#fcd8bc', iris: '#4cb4e8', brow: '#d42c24', blush: '#f47850', orb: flaked('#283c9c', '#a0b4f8', 0.35), shawl: '#8c6cc8', band: '#f48444' } },
  ],

  // --- Crystal Pieces: Coral Bay (1u DOM)
  k81c394d1: [
    { name: 'Crimson', art: 'coralbaycrimson', finish: { body: '#26262c', glass: clear('#4a505c', 0.3) } },
    { name: 'Marmalade', art: 'coralbaymarmalade', finish: { body: '#26262c', glass: clear('#4a4a54', 0.3) } },
    { name: 'Mauve', art: 'coralbaymauve', finish: { body: '#26262c', glass: clear('#4c4860', 0.3) } },
    { name: 'Azure', art: 'coralbayazure', finish: { body: '#26262c', glass: clear('#3c4a62', 0.3) } },
    { name: 'Shamrock', art: 'coralbayshamrock', finish: { body: '#26262c', glass: clear('#3e5650', 0.3) } },
    { name: 'Onyx', art: 'coralbayonyx', finish: { body: '#26262c', glass: clear('#3e4048', 0.3) } },
    { name: 'Rouge', art: 'coralbayrouge', finish: { body: '#26262c', glass: clear('#5a4448', 0.3) } },
    { name: 'Sandy', art: 'coralbaysandy', finish: { body: '#26262c', glass: clear('#4e4c44', 0.3) } },
  ],
  // --- Crystal Pieces: Coral Bay (1u SA)
  kbfdd51e1: [
    { name: 'Crimson', art: 'coralbaycrimson', finish: { body: '#26262c', glass: clear('#4a505c', 0.3) } },
    { name: 'Marmalade', art: 'coralbaymarmalade', finish: { body: '#26262c', glass: clear('#4a4a54', 0.3) } },
    { name: 'Mauve', art: 'coralbaymauvesa', finish: { body: '#26262c', glass: clear('#4c4860', 0.3) } },
    { name: 'Azure', art: 'coralbayazure', finish: { body: '#26262c', glass: clear('#3c4a62', 0.3) } },
    { name: 'Shamrock', art: 'coralbayshamrocksa', finish: { body: '#26262c', glass: clear('#3e5650', 0.3) } },
    { name: 'Onyx', art: 'coralbayonyx', finish: { body: '#26262c', glass: clear('#3e4048', 0.3) } },
    { name: 'Rouge', art: 'coralbayrouge', finish: { body: '#26262c', glass: clear('#5a4448', 0.3) } },
    { name: 'Sandy', art: 'coralbaysandy', finish: { body: '#26262c', glass: clear('#4e4c44', 0.3) } },
  ],
  // --- Crystal Pieces: Cytrinoid
  k1a3b5a35: [
    { name: 'Carbonara', finish: { body: '#b4b8c0', ear: '#33343a', visor: clear('#f4701c', 0.4), gem: '#f0d81c', face: '#b0a092', muzzle: '#eeebca', shoulder: '#3a3b42', clasp: '#f07a1c', armor: '#ec6a1c', paw: '#4a4c54', panel: '#f0d81c' } },
    { name: 'Uveon', finish: { body: '#4a30b8', ear: '#231f44', visor: clear('#ff3a98', 0.5), gem: '#f2c81c', face: '#a59499', muzzle: '#f1eef2', shoulder: '#54aaf4', clasp: '#c03434', armor: '#b43468', paw: '#f6ca1c', panel: '#c8305c' } },
    { name: 'Mictlan', art: 'cytrimictlan', finish: { body: '#2c2c32', ear: '#2c2c32', visor: clear('#f43c24', 0.45), gem: '#a88ae8', face: '#aa9786', muzzle: '#f2f0ec', shoulder: '#7cdcd8', clasp: '#b83028', armor: '#d4242c', paw: '#a0a4a8', panel: '#ecd41c' } },
    { name: 'Lime', finish: { body: '#dfe1e3', ear: '#232428', visor: clear('#34a840', 0.45), gem: '#f46c30', face: '#ac9886', muzzle: '#f4f3f0', shoulder: '#8f9195', clasp: '#46a834', armor: '#58a838', paw: '#96989c' } },
    { name: 'Gundam', finish: { body: '#f1f2f5', ear: '#26283a', visor: clear('#5cec24', 0.5), gem: '#d82430', face: '#aaa3a0', muzzle: '#f6f5f3', shoulder: '#dc3024', bow: '#3478e0', clasp: '#f0c81c', armor: '#d82c2c', paw: '#f2f4f8', panel: '#f2c41c' } },
  ],
  // --- Crystal Pieces: Viridios
  k764fe97b: [
    { name: 'Carbonara', art: 'viridioshex', finish: { body: '#303036', hat: '#b2b5bd', face: '#efecd2', visor: clear('#5a54b8', 0.4), shell: clear('#e07c2c', 0.3), buckle: '#ec6c1c', fin: '#dc7a30', cuff: '#ec741c' } },
    { name: 'Uveon', finish: { body: '#38288c', hat: '#29264a', face: '#f4f0f4', visor: { ...fade('x', '#fc3c88', '#c43cc8', '#4a4cec'), clear: 0.4 }, shell: clear('#d42444', 0.3), fin: clear('#fc3c8c', 0.4) } },
    { name: 'Mictlan', art: 'viridiosmictlan', finish: { body: '#2e2e34', hat: '#93979c', face: '#f3f2ee', visor: { ...marble('#f0481c', '#f47c1c', '#d82c1c'), clear: 0.4 }, shell: '#f46cc4', buckle: '#5ad4e0', fin: '#ec7c24', cuff: '#d8dade' } },
    { name: 'Lime', finish: { body: '#4c9c2c', hat: '#86868a', face: '#f4f4f1', visor: { ...marble('#2c7c2c', '#246424', '#2c7c2c', '#246424', '#c8dcc4', '#2c7c2c', '#246424'), clear: 0.3 }, shell: '#c6cad0', buckle: '#dfe2e4', fin: '#d4dade', cuff: '#c2c8ce' } },
    { name: 'Gundam', finish: { body: '#3478d4', hat: '#6a6a72', face: '#f4f3f1', visor: { ...marble('#f84c1c', '#fc741c', '#f8341c'), clear: 0.5 }, shell: '#cc2424', buckle: '#f2cc1c', fin: '#f2cc1c', cuff: '#38a840' } },
  ],
  // --- Crystal Pieces: Tigo (Website version)
  k2de4d376: [
    { name: 'Cavendish', finish: { body: '#ffc828', patch: '#2a2830' } },
    { name: 'Hydrangea', finish: { body: '#f6c0d0', patch: '#94c6ee', eye: '#8cc0ec' } },
    { name: 'Obsidian', finish: { body: '#2c2b32', patch: '#f4cc1c', eye: '#f4cc1c' } },
    { name: 'Radish', finish: { body: '#f3f1ee', patch: '#dc3034', belly: '#e4343c' } },
    { name: 'Taro', finish: { body: '#cdc4f0', patch: '#7cd454' } },
  ],
  // --- Crystal Pieces: Chiko Chiko
  k2792b1d8: [
    { name: 'Dandelion', finish: { body: '#f8dc1c', comb: '#26252a', wing: '#f4d022' } },
    { name: 'Serenity', finish: { body: '#a2daf6', comb: '#f4f4f2' } },
    { name: 'Alabaster', finish: { body: '#efece7', comb: '#cc2430' } },
    { name: 'Cherry', finish: { body: '#ee3c54', comb: '#f6f2f0', dot: '#b81c38' } },
    { name: 'Amethyst', finish: { body: '#c6baf2', comb: '#26252a', wing: '#ddd4f8' } },
  ],
  // --- Smyleey x Godmade: Junkii
  k71bdc01a: [
    { name: 'Ding Dong', finish: { body: '#f3f3f1', stripe: '#a4d41c', frame: '#e02c34', lens: '#e4c01c', eye: '#f6eec4', nose: '#a4d41c', tongue: '#f0d01c', mouth: '#b81c34', tooth: '#a8d828', ring: '#e02c34' } },
    { name: 'Dong Ding', finish: { body: '#d42020', stripe: '#f0c41c', hair: '#ee9c1c', frame: '#7cd41c', lens: '#b8941c', nose: '#f0c81c', tongue: '#f2cc1c', mouth: '#d8ccd4', tooth: '#7cc81c', inner: '#e8b41c', ring: '#f4c020' } },
    { name: 'Neong', finish: { body: '#f63468', stripe: '#f4f0ee', frame: '#a8ecd4', lens: '#2c3488', nose: '#2c3a94', tongue: '#a4e8d0', mouth: '#2a2868', ring: '#f6f3f0' } },
    { name: 'HYBEE', finish: { body: '#b4b7be', stripe: '#54448c', frame: '#66dcd4', lens: '#50545c', eye: '#a4a8b0', nose: '#54448c', tongue: '#5ed8d2', mouth: '#484a52', ring: '#f1f1f1' } },
    { name: 'LOLLIPOP', finish: { body: '#efe4cc', stripe: '#8adcc0', frame: '#f896c4', lens: '#a848c8', nose: '#84d8bc', tongue: '#f2dc90', mouth: '#8c38a8', ring: '#f4f1ee' } },
  ],
  // --- Smyleey x Godmade: Kaeebi
  k11ea513d: [
    { name: 'Ding Dong', finish: { body: '#f4f4f2', brow: '#a4d41c', pupil: '#dc2430', horn: '#cc2430', tooth: '#f0d01c', ear: '#98cc1c', inner: '#d02430', mark: '#b8dc28', bib: '#98cc1c' } },
    { name: 'Dong Ding', finish: { body: '#d42020', brow: '#f2bc1c', pupil: '#d42020', horn: '#6cc41c', rim: '#f4f2ee', tusk: '#f2bc1c', ear: '#f2bc1c', inner: '#f1eee8', mark: '#f0a01c', bib: '#4cac2c', stripe: '#d42020' } },
    { name: 'Blue Neong', art: 'kaeebidots', finish: { body: '#3446a8', brow: '#f43c78', pupil: '#4460c8', nose: '#f43c78', horn: '#a4e8d0', ear: '#f4f3f1', inner: '#3446a8', bib: '#6cb49c', stripe: '#f43c78' } },
    { name: 'HYBEE', finish: { body: '#b6b9c0', brow: '#54448c', pupil: '#54565e', horn: '#62dcd4', ear: '#f1f2f2', inner: '#54565c', mark: '#f1f2f2', bib: '#9a9da6', stripe: '#54448c' } },
    { name: 'LOLLIPOP', finish: { body: '#f1e6d0', brow: '#92dcc4', pupil: '#a848c8', nose: '#f4dc94', horn: '#f07ca4', ear: '#f4dc94', inner: '#a848c8', mark: '#c48cdc', bib: '#e4d6b8', foot: '#f4e49c', stripe: '#8cd8c0' } },
  ],
};
