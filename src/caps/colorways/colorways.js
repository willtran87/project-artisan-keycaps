// Real colorways, named as the Keycap Archivist catalogue names them. Finishes
// are approximations read by eye from the archive photos. See shade.js for the
// finish format and art.js for the painted artwork.

import { SCULPTS } from '../sculpts.js';
import { ORDER } from '../archive.js';
import { FOUND_LISTS } from '../found/founds.js';
import { finishFrom, readName } from './names.js';
import { photoOf, photoFinish } from './photos.js';
import { COLORWAYS as ARCHIVE } from '../../../data/colorways.js';
import { designOf, sizeOf } from '../sizes.js';
import { MATCHED } from './colorways2.js';
import { MATCHED3 } from './colorways3.js';
import { MATCHED4 } from './colorways4.js';
import { MATCHED5 } from './colorways5.js';
import { MATCHED6 } from './colorways6.js';
import { MATCHED7 } from './colorways7.js';
import { MATCHED8 } from './colorways8.js';
import { MATCHED9 } from './colorways9.js';
import { MATCHED10 } from './colorways10.js';
import { MATCHED11 } from './colorways11.js';
import { MATCHED12 } from './colorways12.js';
import { MATCHED13 } from './colorways13.js';
import { MATCHED14 } from './colorways14.js';
import { MATCHED15 } from './colorways15.js';
import { MATCHED16 } from './colorways16.js';
import { MATCHED17 } from './colorways17.js';
import { MATCHED18 } from './colorways18.js';
import { MATCHED19 } from './colorways19.js';
import { MATCHED20 } from './colorways20.js';
import { MATCHED21 } from './colorways21.js';
import { MATCHED22 } from './colorways22.js';
import { MATCHED23 } from './colorways23.js';
import { MATCHED24 } from './colorways24.js';
import { MATCHED25 } from './colorways25.js';
import { MATCHED26 } from './colorways26.js';
import { MATCHED27 } from './colorways27.js';
import { MATCHED28 } from './colorways28.js';
import { MATCHED29 } from './colorways29.js';
import { MATCHED30 } from './colorways30.js';
import { MATCHED31 } from './colorways31.js';
import { MATCHED32 } from './colorways32.js';
import { MATCHED33 } from './colorways33.js';
import { MATCHED34 } from './colorways34.js';
import { MATCHED35 } from '../wide/casts1.js';
import { MATCHED36 } from '../wide/casts2.js';
import { MATCHED37 } from '../wide/casts3.js';
import { MATCHED38 } from '../wide/wide7.js';

/**
 * A colorway nobody has matched by hand. Its colours come from its archive photo if
 * they have been read (see photos.js), or else are guessed from its name. Either way
 * they are worked out when first needed.
 */
class Named {
  constructor(sculpt, name, size, unnamed, photo, at) {
    this.name = name;
    Object.defineProperty(this, 'at', { value: at }); // its place in the archive's list
    this.size = size; // caps made, where the archive says
    Object.defineProperty(this, 'sculpt', { value: sculpt });
    if (unnamed) this.unnamed = true;
    if (photo) Object.defineProperty(this, 'photo', { value: photo });
  }

  get finish() {
    const finish = this.like ? this.like.finish : this.photo ? photoFinish(this.photo, this.unnamed ? '' : this.name) : finishFrom(this.sculpt, this.unnamed ? '' : this.name, this.name);
    Object.defineProperty(this, 'finish', { value: finish, enumerable: true });
    return finish;
  }

  /** There is no photo reading, and nothing in the name says what colour it is. */
  get guessed() { return !this.photo && (this.unnamed || !readName(this.name).colours.length); }
}
Object.assign(Named.prototype, { byName: true });

export const COLORWAYS = {
  skull: [
    { name: 'Painful Red', finish: { body: '#d3202a' } },
    { name: 'Aqua Translucent', finish: { body: { c: '#128e94', clear: 0.35 } } },
    { name: 'Depth White', finish: { body: { c: '#e8e4dc', matte: true } } },
    { name: 'Gumrot', finish: { body: '#4a5130' } },
    { name: 'Machine Green', finish: { body: '#7c9c58' } },
    { name: 'GID (Unknown)', finish: { body: { c: '#b9d43c', clear: 0.35, glow: '#6dff8e' } } },
  ],
  watcher: [
    { name: 'Retro', finish: { body: '#6e1a2a', eye: '#b4dc5a' } },
    { name: 'Rainbow Jelly', seed: 5, finish: { body: { c: ['#cf3a22', '#dc9c1c', '#2f9646', '#2268b4'], mix: 'fade', axis: 'x', clear: 0.7 } } },
    { name: 'Specimen 3', seed: 8, art: 'veins', finish: { body: { c: ['#4a2c26', '#3c4a86', '#5a3630'], mix: 'marble', metal: true }, eye: { c: '#6a3426', metal: true } } },
    { name: 'Voorkey II: The Revenge', seed: 4, art: 'hockey', finish: { body: { c: '#ecdfc8', flake: '#6a6058', density: 0.09 }, eye: '#2a211e' } },
    { name: 'Pride Rainbow - Yellow', finish: { body: '#f6cd16' } },
    { name: 'Shrek (HP)', art: 'ogre', finish: { body: '#5cdc48', eye: '#efeadb', pupil: '#3a2616' } },
  ],
  keyby: [
    { name: 'OG', finish: { body: '#ee86bc', cheek: '#e56fce', smile: '#cf5a9a', eye: '#5a1a28', foot: '#c51d30', arm: '#f29cc6' } },
    { name: 'Redacted (Maroon)', finish: { body: '#c3d0d8', cheek: '#1f2024', smile: '#8f9ea8', eye: '#4a1016', foot: '#1c1c22', arm: '#e4ebef' } },
    { name: 'Silver', finish: { body: { c: '#a9abae', metal: true }, face: { c: '#cdb978', metal: true }, smile: '#8c7c48', eye: '#18171a', cheek: '#2a2828', foot: { c: '#6d7276', metal: true }, arm: { c: '#c0b88c', metal: true } } },
    { name: 'Zimo Orchid Tile', art: 'orchid', finish: { body: '#1f7d48', face: '#f2efe6', smile: '#f2efe6', eye: { c: '#dfe9e4', clear: 0.6 }, cheek: { c: '#e4ece8', clear: 0.6 }, arm: { c: '#cfe0d8', clear: 0.6 }, foot: { c: '#cfe0d8', clear: 0.6 } } },
    { name: 'Nekobasu', seed: 3, art: 'catbus', finish: { body: '#e39c50', face: '#eaa65c', smile: '#eaa65c', eye: '#f6efe2', cheek: '#eaa65c', foot: '#eaa65c', arm: '#eaa65c' } },
  ],
  bongo: [
    { name: 'Teddy', art: 'teddy', finish: { body: '#dd9b54', muzzle: '#fbf0dc', belly: '#f0d8ae', ear: '#c5853a', bean: '#c08236', cheek: '#f3b9ae', eye: '#38201a', nose: '#6a3a2e' } },
    { name: 'Tux', art: 'tuxedo', finish: { body: '#eadfc6', ear: '#1b191d', eye: '#1b191d', glint: '#1b191d', nose: '#eadfc6', bean: '#1b191d' } },
    { name: 'Night owl', art: 'nightOwl', finish: { body: '#552648', ear: '#f5d03a', rim: '#331a32', eye: '#f0d23c', nose: '#c2456a', bean: '#eda066' } },
    { name: 'Porro', art: 'tongue', finish: { body: '#bcd9ee', ear: '#e5b2bf', rim: '#2a1d1c', eye: '#36211d', nose: '#2e1c18', bean: '#f0a3b4', cheek: '#ec7a90' } },
    { name: 'Marble Soda', seed: 9, art: 'soda', finish: { body: { c: ['#5fc9ae', '#74d6bc', '#8fe0c8'], mix: 'marble', clear: 0.45 }, ear: '#4cb2c8', rim: '#c4f0de', eye: '#2c6a66', glint: '#2c6a66', nose: '#3c8a80', bean: '#5cbcae', mark: '#d8f8e8', belly: '#4fb4cc', muzzle: { c: '#92e4cc', clear: 0.4 } } },
    { name: 'Necropolis II', art: 'necropolis', finish: { body: '#4c4654', ear: '#cbc9b8', rim: '#3a3560', eye: '#24212a', nose: '#2e2a34', bean: '#2a2630', mark: '#3a3478' } },
  ],
  keypora: [
    { name: 'Hydropower', art: 'tips', finish: { body: '#a3a6a4', crown: '#b9bbb8', brow: '#1a97cc', mask: '#2aa4d4', rim: '#0f4f9a', eye: '#1f1c20', beak: '#3c3d42' } },
    { name: 'SUPERCOLOR Affair', finish: { body: '#dcc6e4', crown: '#8a45b8', brow: '#f6eef8', mask: '#9a5cc8', rim: '#ecdcf2', plume: '#f0e2f4', eye: '#6a1656', beak: '#8a2478' } },
    { name: 'Moltress', seed: 2, finish: { body: { c: ['#ecd63c', '#ee6a2e'], mix: 'spots', scale: 0.8 }, crown: { c: ['#ecd63c', '#ef7040', '#f3b3b0'], mix: 'spots', scale: 1.1 }, brow: '#f0de48', mask: { c: ['#efd940', '#ef6a34'], mix: 'spots', scale: 1.1 }, rim: '#f3e88a', plume: '#ecd63c', eye: '#33201c', beak: '#c2452a' } },
    { name: 'Archimedes', finish: { body: '#cfc3ae', crown: '#bd8e54', brow: '#85633a', mask: '#dccfb8', rim: '#a5793f', eye: '#f4cc1c', beak: '#ea803a' } },
    { name: 'Baba Yaga', finish: { body: '#202228', crown: '#8ea0b2', brow: '#aebccb', mask: '#4a5663', rim: '#93a3b3', plume: '#98a9ba', eye: '#5d6875', beak: '#eef2f4' } },
    { name: 'Can I Has', seed: 6, art: 'goldDust', finish: { body: '#34184e', crown: '#f1eee8', brow: '#f6f4ef', mask: '#efece6', rim: '#3a1858', plume: '#f6f4ef', eye: { c: '#a9762f', metal: true }, beak: { c: '#b5803a', metal: true } } },
  ],
  brobot: [
    { name: 'Eva 01', art: 'unit01', finish: { body: '#4a2468', plate: '#5a2f80', block: '#7f7ad8', eye: { c: '#3fc258', glow: '#6dff7a' }, ear: '#2c9a4c' } },
    { name: 'Toxic Sludge', finish: { body: { c: '#96dc20', clear: 0.6, matte: true } } },
    { name: 'Tyrian', finish: { body: { c: '#dd1a62', clear: 0.45 } } },
    { name: 'Trizsux', seed: 4, finish: { body: '#5a5c60', plate: { c: '#4a4b50', flake: '#a3a6ae', density: 0.3, matte: true }, block: { c: '#4a4b50', flake: '#a3a6ae', density: 0.3, matte: true }, eye: '#f03c2a' } },
    { name: 'Astral', seed: 7, finish: { body: { c: ['#86c84a', '#7aa864', '#6c598c'], mix: 'fade', clear: 0.5, flake: '#d6f4ff', density: 0.04 }, plate: { c: '#725e92', clear: 0.4, flake: '#c8f7ff', density: 0.07 }, eye: '#8fd05c' } },
    { name: 'Vansbot', finish: { body: '#fb2c72', plate: '#4a6076', eye: '#fb2c72' } },
  ],
  moonblank: [
    { name: 'Cosmic Blister', seed: 3, finish: { body: { c: ['#3b1d4c', '#5c2d66', '#2a1a40'], mix: 'marble', flake: '#e2bff5', density: 0.3 } } },
    { name: 'Acid Reflux', art: 'acid', finish: { body: { c: ['#0f9293', '#fb4759', '#17161b'], mix: 'marble', scale: 0.7 } } },
    { name: 'Blueberry Convulsion', art: 'blueberry', finish: { body: { c: ['#38292f', '#b80f68', '#e6dcd4'], mix: 'marble', scale: 0.75 } } },
    { name: 'Hyperdiffused', art: 'hyper', finish: { body: { c: ['#6a54d6', '#63d9c6', '#7cc4f2'], mix: 'marble', scale: 0.55 } } },
    { name: 'Day 39 - Scales of the Great Ice Drake', seed: 2, finish: { body: { c: ['#53687a', '#8098a8', '#dfe8ee'], mix: 'fade', axis: 'z', metal: true, flake: '#ffffff', density: 0.3 } } },
    { name: 'Sentient Sludge', art: 'sludge', finish: { body: { c: ['#123f3c', '#1c5c58', '#c0586a'], mix: 'marble', scale: 0.8 } } },
  ],
  kolkrabba: [
    { name: 'Candy Apple', finish: { body: '#931329', eye: '#f0eee8' } },
    { name: 'M87', finish: { body: '#2a2a30' } },
    { name: 'Solharth', finish: { body: { c: '#c48e3c', metal: true }, eye: '#d8d6d0' } },
    { name: 'Thorin', seed: 5, art: 'goldLeaf', finish: { body: { c: '#442680', clear: 0.3 }, eye: '#ece8e0' } },
    { name: 'Coyol', finish: { body: '#e01a5c', eye: '#dfe2d4' } },
    { name: 'Royal Crown', seed: 9, art: 'goldLeaf', finish: { body: { c: '#17493f', flake: '#5a9a84', density: 0.2 }, head: { c: '#3c2690', clear: 0.4 }, eye: '#2a62c4' } },
  ],
  rudory: [
    { name: 'Oblivion', finish: { body: '#2a3032', face: '#eceae8', antlerL: '#f28c28', antlerR: '#92d840', belly: '#d2d0cd', ear: '#8d84cc', nose: '#e8603c' } },
    { name: 'Melon', seed: 4, finish: { body: { c: ['#a4dbb6', '#b8e2b2', '#cdeaae'], mix: 'marble' }, face: '#f5e5d1', antlerL: '#f8f4ea', hand: '#f3d9bd', belly: '#efe9b4', ear: '#e0e69c', nose: '#a4d8c4' } },
    { name: 'Cafe Cosmo', art: 'beans', finish: { body: '#d2ab7c', face: '#3a2a26', antlerL: '#f5f2ec', hand: '#f5f2ec', belly: '#f1ede4', ear: '#a78a6c' } },
    { name: 'Zero Two Pink', art: 'bangs', finish: { body: '#eb92a0', face: '#f8e6dc', antlerL: '#8c1a28', ear: '#f6dcd6', nose: '#c8202e', hand: '#f8e2d6', belly: '#8c1a28', eye: '#3a1c1e' } },
    { name: 'Arctic Cyborg', art: 'cyborg', finish: { body: '#384e94', face: '#eceff4', antlerL: { c: '#94979e', metal: true }, belly: '#eceff4', ear: '#b4c2dc', nose: '#4a64ac' } },
    { name: 'Sogurt Moomani', art: 'tiger', finish: { body: '#8fc8f0', face: '#f6f3f0', antlerL: '#27296a', belly: '#f3e6e0', hand: '#e8f2f9', ear: '#ee7a8c', eye: '#27296a' } },
  ],
  skyrat: [
    { name: 'Carved (Snake Eyes)', art: 'pumpkin', finish: { body: '#f0921c', line: '#16202a', bird: '#5e7c80', wing: '#7fb4aa', neck: '#3f6a68', foot: '#ee7a24' } },
    { name: 'Plain Blue', art: 'plainBars', finish: { body: '#143a5c', line: '#dccf9c', bird: '#8f8a6c', wing: '#b3ac8c', neck: '#5f8a80' } },
    { name: 'Caged', art: 'stainedGlass', finish: { body: '#d9d5ca', tile: '#d3e4e6', line: '#f2f2ee', bird: '#8f979c', wing: '#c3c8ca', neck: '#4f9a78' } },
    { name: 'Birds are real', art: 'moonlit', finish: { body: '#25262b', tile: '#96dc46', line: '#c8ccd2', bird: '#6f7884', wing: '#aab0ba', neck: '#5c5f94' } },
    { name: 'Terminator', finish: { body: '#2b292d', line: '#f3f2ec', bird: '#2b292d', foot: '#2b292d', eye: '#e42a2a' } },
    { name: 'Mexica', seed: 5, art: 'swirl', finish: { body: '#1a1922', line: '#e9dc40', bird: '#8c8f94', wing: '#b9bcc0', neck: '#5a3f9c' } },
  ],

  // --- the sculpts in models.js ---
  eggface: [
    { name: 'Master', finish: { body: { c: '#73777c', metal: true } } },
    { name: 'Red Sky At Night', finish: { body: { c: '#8d7e7a', matte: true }, face: '#33343a', eye: '#d9505e', lip: '#4a474c' } },
    { name: 'Dankula', art: 'vampire', finish: { body: '#38265c', face: '#a2dcc0', eye: '#b3161c', lip: '#8f1016' } },
  ],
  menloe: [
    { name: 'Master', finish: { body: { c: '#7d929c', matte: true } } },
    { name: 'Styx', finish: { body: '#24241f', ear: '#6f7f86', eye: '#d8323a', mouth: '#121210' } },
    { name: 'E. Nigma', finish: { body: { c: ['#262036', '#35584e', '#35584e'], mix: 'fade', metal: true } } },
  ],
  logoblank: [
    { name: 'Orange Beacon', finish: { body: { c: '#4c494c', matte: true }, logo: { c: '#c8a565', metal: true } } },
    { name: 'Juniper', finish: { body: '#1f7a78', logo: '#efd7b8' } },
    { name: 'Emberstone', finish: { body: { c: '#dcaa8a', clear: 0.7, flake: '#8a4424', density: 0.08 }, logo: '#e0584a' } },
  ],
  sirius: [
    { name: 'Celestial', seed: 6, finish: { body: '#e6e2da', visor: { c: '#20242e', flake: '#5fd2b8', density: 0.22 }, fur: { c: ['#6d3f96', '#e5402a', '#e5402a'], mix: 'fade', axis: 'z' }, muzzle: '#ee7a34', pad: '#b9b7b2', suit: '#4a3f92', paw: '#4a3f92' } },
    { name: 'Mousquetaires', finish: { body: '#22418e', visor: { c: ['#2c4c9c', '#f0eeea', '#d22a34'], mix: 'fade', axis: 'x' }, mark: { c: '#d6a531', matte: true }, trim: { c: '#7a5210', matte: true }, fur: '#f3b3a4', muzzle: '#f6d3c6', pad: '#22418e', suit: '#cc2832', paw: '#f0a595' } },
    { name: 'Tidal Pink', finish: { body: '#f1e6e4', fur: '#f6d6d6', muzzle: '#e8909c', nose: '#d0586a', pad: '#f6f2ec', suit: { c: ['#f2ecea', '#f2ecea', '#3a3238'], mix: 'marble' }, paw: '#eab4bc', collar: '#e8b8b8', lid: '#f6dcd8', gem: '#c01828', horn: '#6a4636', hair: '#fbf0ee', mark: '#f09aa2', extra: '#2c6a34' } },
  ],
  fugthulhu: [
    { name: 'Amphora', finish: { base: '#111122', body: '#222233' } },
    { name: 'Brittlesprout', seed: 3, finish: { body: { c: ['#55aa99', '#bbbb77', '#dd99aa', '#77ccbb'], mix: 'marble', scale: 1.5 } } },
    { name: 'Ganja', finish: { eye: '#bb2222', tentacle: { c: '#225533', flake: '#77bb44', density: 0.12 }, mark: '#eeeeee', body: { c: '#114422', flake: '#77bb44', density: 0.12 } } },
  ],
  fugu: [
    { name: 'Proto Blue', finish: { body: '#5872dc' } },
    { name: 'Day 89 - Copper Culture', seed: 4, finish: { body: { c: '#7a4a34', metal: true }, face: { c: ['#7a4a34', '#58c4c4', '#9adcd6'], mix: 'marble', clear: 0.3 }, eye: '#bfe4d8', mouth: '#4c2e22' } },
    { name: 'Advent No. 02', art: 'sprinkles', finish: { body: '#6a3a26', face: '#e88cb2', eye: '#e8a79c', mouth: '#8a3a5c' } },
  ],
  smegface: [
    { name: 'Master', finish: { body: { c: '#55585c', matte: true } } },
    { name: 'Mysterian Day 3', finish: { body: { c: ['#b9bfd0', '#d6d3cc'], mix: 'fade', clear: 0.4, flake: '#f4f2ec', density: 0.05 } } },
    { name: 'Jellies', finish: { body: { c: '#7fbf82', clear: 0.7, flake: '#dff2c8', density: 0.1 } } },
  ],
  jamjams: [
    { name: 'Real relax', finish: { body: '#c98a35', face: '#f7f4ee', ear: '#f2c62c', muzzle: '#fbf8f2' } },
    { name: 'Reptilian', finish: { body: { c: '#18a79c', flake: '#8fe8d8', density: 0.08 }, face: '#1fb3a6', ear: '#1fb3a6', eye: '#0f7d76', nose: '#0f7d76' } },
    { name: 'Delftware', seed: 2, finish: { body: { c: ['#ece9e4', '#3f74c8'], mix: 'spots', scale: 2.2 }, eye: '#5c84c4', nose: '#b9c4d6' } },
  ],
  numbskull: [
    { name: 'Ghostface Proto', finish: { body: { c: '#dcdde4', matte: true }, eye: { c: '#5c5e66', matte: true } } },
    { name: 'Firelight Lun', art: 'sunmoon', finish: { body: '#4c4d57', eye: { c: ['#f3e6b4', '#e2c42c'], mix: 'spots', scale: 1.6 } } },
    { name: 'Starlit Sunset', art: 'stars', finish: { body: { c: ['#3d4a9a', '#a02446', '#7e1a28'], mix: 'fade', axis: 'x', flake: '#e88a8a', density: 0.05 }, eye: '#15131a' } },
  ],
  pilgrim: [
    { name: 'Alchemist’s Tears', art: 'tears', finish: { body: '#1b1a1d', face: '#cfcac6', eye: '#4a3a30', bobble: { c: '#a99a8c', clear: 0.5 } } },
    { name: 'Jazz', art: 'jazz', finish: { body: '#e9eaf0', eye: '#17151a', bobble: '#1f9aa6' } },
    { name: 'Mimikyu Static', art: 'mimikyu', finish: { body: { c: ['#eee4b8', '#2a2622'], mix: 'spots', scale: 3 }, face: '#efe5ba', eye: '#1e1b1a', bobble: '#1e1b1a' } },
  ],
  fugkotsu: [
    { name: 'Kobayashi Echo', finish: { body: { c: '#4a382e', metal: true }, half: { c: '#4a7478', metal: true }, slit: '#24b0a4', eye: { c: '#16b89a', clear: 0.6 }, mouth: '#1a1412' } },
    { name: 'Marbled Metals (Jeweled Tones)', finish: { body: { c: ['#1d4c5a', '#25707a', '#2a3440'], mix: 'marble', metal: true }, eye: { c: '#2a8a94', metal: true } } },
    { name: 'Chessman v2', finish: { body: '#f1dcd0', half: '#1a1b20', eye: '#f1dcd0', mouth: '#e0bfae' } },
  ],
  dentalplan: [
    { name: 'Clay sculpt', finish: { body: { c: '#bfa271', matte: true } } },
    { name: 'Raccoon’s Pareil', finish: { body: { c: '#24343c', flake: '#5fbfa0', density: 0.24 } } },
    { name: 'Unbirthday', seed: 5, finish: { body: { c: ['#8a2030', '#4a7a94', '#5a2a4a', '#a83a3a'], mix: 'marble', flake: '#f0e4d8', density: 0.05 }, tooth: { c: '#9a2430', flake: '#f0e4d8', density: 0.1 } } },
  ],
  lessy: [
    { name: 'OG', finish: { body: '#cf5e33', face: '#e58a56', ear: '#fbeedd', cheek: '#fdf3e4', belly: '#7e2c1c', bean: '#f0c9a4', eye: '#27191a' } },
    { name: 'Rainy Day', finish: { body: '#3b3d39', face: '#a9aca0', ear: '#bfd8d2', cheek: '#eceae2', belly: '#bcd6cf', bean: '#eceae2', nose: '#8fb8ae' } },
    { name: 'Oni Ancient', finish: { body: '#262a5e', face: '#8ec1ea', ear: '#eceef4', cheek: '#f2f4fa', belly: '#e6ebf4', bean: '#e6ebf4', nose: '#d8447a' } },
  ],
  lionkeyng: [
    { name: 'Coral Leaf', finish: { body: { c: '#ea4a2c', clear: 0.5, flake: '#f0c050', density: 0.05 } } },
    { name: 'Skidata', finish: { body: { c: '#25252b', matte: true }, eye: { c: ['#2c60b4', '#e0642c'], mix: 'split' } } },
    { name: 'Skiderple', finish: { body: '#8a78e4', eye: '#f0a878', mane: { c: ['#3a8ae0', '#8a78e4', '#8a78e4'], mix: 'fade', axis: 'z' } } },
  ],
  edenflow: [
    { name: 'Yugen -1u / Droplet', finish: { body: { c: ['#2a2e34', '#8d949a', '#1c2026'], mix: 'marble', scale: 1.4, clear: 0.6 }, foam: '#d6d8d8' } },
    { name: 'Sakura -1.5u / SA', finish: { body: { c: ['#d8606a', '#f0ccc8', '#b83a48', '#f0ccc8'], mix: 'marble', scale: 1.4, clear: 0.6 }, spot: '#2a2426', rock: '#a83040', foam: '#f4e6e4' } },
    { name: 'Midori -6.25u / SA', finish: { body: { c: ['#c88a1c', '#bcb82c', '#7cb030'], mix: 'fade', clear: 0.6 }, rock: '#94701c', foam: '#e4dc9c' } },
  ],
  serenewaters: [
    { name: 'Ginrin Grotto - 1u / Cherry', finish: { body: { c: '#aab2b6', clear: 0.85 }, rock: '#d4d6d4', foam: '#25282c' } },
    { name: 'Asagi Twirl - 1u / Cherry', finish: { body: { c: ['#6a3ab8', '#8a6ad0', '#6aa8cc'], mix: 'fade', clear: 0.6 }, fish: '#e0702a', spot: '#c8481c', rock: '#4a2a90', foam: '#c8d4e0' } },
    { name: 'Hi-Utsuri Flame - 1u / Droplet', finish: { body: { c: ['#3a1418', '#1c1a1e', '#77797f'], mix: 'marble', clear: 0.6 }, rock: '#2a1012', foam: '#a8aab0', fish: '#d4d6da', spot: '#d8401c' } },
    { name: 'Hana Wave - 1u / Droplet', finish: { body: { c: ['#3ab0b4', '#d8d4dc', '#dc9cb0'], mix: 'fade', clear: 0.6 }, rock: '#b87890', foam: '#8ce0dc', fish: '#e4e4e8', spot: '#d6401c' } },
    { name: 'Midori Gale - 1u / Droplet', finish: { body: { c: ['#8cb41c', '#c8d684', '#a4c43c'], mix: 'marble', clear: 0.6 }, rock: '#5c8414', foam: '#f0f2e6', fish: '#ccd0dc', spot: '#dc961c' } },
  ],
  pipeline: [
    { name: 'Pipeline Gold - 1u - Naked', finish: { body: { c: ['#2a78c0', '#6fc0dc'], mix: 'bands', axis: 'z', scale: 2, clear: 0.3 }, land: '#58b046', roof: '#d8402c', wall: '#8fd0e8', gear: '#f0b428', path: '#c88a34', tree: '#3a9a44' } },
    { name: 'Rustic Fusion - 2.25u - SA', finish: { body: { c: ['#2a8ca0', '#7a8a94'], mix: 'fade', clear: 0.4 }, land: '#e8a02c', roof: '#f07a24', wall: '#5a5e6a', gear: '#f4c42c', path: '#3aa04a', tree: '#2ab0b8' } },
    { name: 'Neon Dreamscape - 6.5u - Cherry', finish: { body: { c: ['#6a2aa0', '#d850b8'], mix: 'fade', clear: 0.3 }, land: '#7a4ac0', roof: '#38c8a0', wall: '#f060b0', gear: '#f0d030', path: '#30304a', tree: '#50d860' } },
  ],
  mementomori: [
    { name: 'Talismans - Prosperity', art: 'talisman', finish: { body: { c: '#6a6258', metal: true }, eye: '#2a2624', bone: '#d8bf98' } },
    { name: 'Mystery Bone', finish: { body: { c: ['#8a2a94', '#c04a9a', '#2a6ab0'], mix: 'fade', axis: 'y' }, eye: '#ece4d0', bone: { c: '#1d6a62', flake: '#58d0b0', density: 0.12 } } },
    { name: 'Chapter 4', finish: { body: { c: ['#5a2a8c', '#a8304c', '#8a1c34'], mix: 'fade', axis: 'y' }, eye: '#35398a', bone: { c: '#2c54a8', flake: '#8ab4f0', density: 0.1 } } },
  ],
  spacejams: [
    { name: 'Skylab (OG colorway)', finish: { body: { c: '#e9e8e6', matte: true }, ear: '#c4c3c4', knob: '#d8303a', trim: '#3a72c0' } },
    { name: 'Toxic Sludge', seed: 7, finish: { body: { c: ['#202024', '#38c84a'], mix: 'spots', scale: 1.8 }, visor: { c: ['#141a1c', '#2cc8c4', '#4ae05a'], mix: 'spots', scale: 0.8 }, ear: '#2cc8d8', knob: '#48dc4a', trim: '#2cb8c8' } },
    { name: 'Don’t Be My Valentine', art: 'candyheart', finish: { body: { c: '#232026', flake: '#a8a0ac', density: 0.05 }, visor: '#8c838e', ear: '#8c838e', knob: '#e8e2e2', trim: { c: '#8a8a8c', metal: true } } },
  ],
  vandal: [
    { name: 'Give Up the Ghost', finish: { body: { c: ['#d8cfa0', '#d6d6da', '#d6d6da'], mix: 'fade' }, eye: '#4a2ea0', lip: '#ecebea' } },
    { name: 'Tooned-In', finish: { body: { c: '#38424e', metal: true }, eye: '#232830' } },
    { name: 'Riptide Rush', seed: 3, finish: { body: { c: ['#8a68d0', '#a88ae0'], mix: 'marble', clear: 0.35 }, eye: '#d2563a' } },
  ],
  keysune: [
    { name: 'Kitsune', finish: { body: '#d8923c', ear: '#2a201c', tip: '#f4efe6', paw: '#d8923c', bean: '#2a201c' } },
    { name: 'Radar', finish: { body: '#24545a', ear: '#7ae050', bean: '#7ae050', tail: '#33373c', tip: '#7ae050', eye: '#7ae050' } },
    { name: 'Gari', finish: { body: '#e4e2de', ear: '#e87a8a', bean: '#e87a8a', tip: '#ea8a96', tail: '#e4e2de' } },
  ],
  albumen: [
    { name: 'Nimbus Mon', seed: 2, finish: { body: { c: '#cfd8d8', clear: 0.9 }, face: { c: ['#36bcc4', '#dff2f0'], mix: 'marble' }, eye: '#e0489a' } },
    { name: 'Sage of beige', finish: { body: { c: '#cbbcae', clear: 0.9 }, face: '#a8957e', eye: '#2a2018' } },
    { name: 'Rumble Bee', finish: { body: { c: '#6a6a6c', clear: 0.85 }, face: { c: ['#e0bc1c', '#1c1a18'], mix: 'split' }, eye: '#f0d020' } },
  ],
  bigbadwolf: [
    { name: 'Prototype', finish: { body: '#5a34b4', eye: '#5a34b4', pupil: '#2c1a66', nose: '#5a34b4' } },
    { name: 'Chew Face', finish: { body: '#33191a', muzzle: '#ecdfd0', eye: '#ecdfd0', nose: '#1a1214', claw: '#ecdfd0' } },
    { name: '3PO', finish: { body: { c: '#6a5636', metal: true }, muzzle: { c: '#9a8a4c', metal: true }, eye: '#e4e02a', claw: '#d8d0bc' } },
  ],
  salvador: [
    { name: 'Baba Yaga', art: 'blaze', finish: { body: '#1d1d20', mask: '#d8d8da', eye: '#d6d0c4', nose: '#e4e2e0', ear: '#d8d8da' } },
    { name: 'Splinter Cell', finish: { body: '#4c4d50', mask: '#5a5b5e', eye: '#18181a', nose: '#18181a', ear: '#232326' } },
    { name: 'Kursi', finish: { body: '#e8c894', mask: '#f8f0e0', eye: '#1c3a4a', nose: '#1c3a4a', ear: '#1c3a4a' } },
  ],
  sakurablank: [
    { name: 'Matcha', finish: { body: '#a3b088', tile: '#f7dee0', flower: '#ee7a80' } },
    { name: 'Dewlap', finish: { body: '#f2bd8a', flower: '#ea5c50' } },
    { name: 'Pastel Splish Sploosh - Medusa', finish: { body: { c: ['#a8d8e8', '#a6eccb'], mix: 'fade' }, flower: '#c8f2dc' } },
  ],
  castle: [
    { name: 'Sumi-e', art: 'inkwash', finish: { body: '#ded8cf', floor: '#6a6360', gate: '#1c191a' } },
    { name: 'Towers (II) 03', art: 'heartfloor', finish: { body: '#4a42a0', floor: '#6a3a8a', gate: '#d83a90' } },
    { name: 'Snow Fort', finish: { body: { c: '#eaf0f4', matte: true }, floor: '#c4d8e6', gate: '#5a7a94' } },
  ],
  banbani: [
    { name: 'Arcade in Heaven', finish: { body: '#8fa8e4', face: '#f3e7b0', eye: '#7c74dc', beak: '#ee9aa0', cheek: '#f0e46a', foot: '#5a5cd0' } },
    { name: 'Oblivion Red', finish: { body: '#3f4144', face: '#f6f4f0', beak: '#e4603c', cheek: '#ea6a4a', foot: '#e84c34' } },
    { name: 'Sweet Purple', finish: { body: '#c4b8e8', face: '#f0ecf8', beak: '#f0b45a', cheek: '#e8a0c8', foot: '#f0b45a' } },
  ],
  exoboy: [
    { name: 'Stargazer', finish: { body: { c: ['#7a28a0', '#38205e'], mix: 'fade', flake: '#e090e0', density: 0.06 }, rim: '#17151c', face: '#85739a', eye: '#c8c8d2', pad: '#c03ab0' } },
    { name: 'Filipino Fiesta', art: 'fiesta', finish: { body: { c: ['#2a9a8c', '#d8a030', '#2a9a8c'], mix: 'bands', axis: 'z', scale: 1.4 }, rim: '#1c5a5a', face: '#f0e8dc', eye: '#1f8a94', pad: '#d84a34' } },
    { name: 'Dusk Operative', art: 'fringe', finish: { body: '#1c1c1f', rim: '#1c1c1f', face: '#d89a7c', eye: '#d8d8d8', pad: { c: '#c4c4c8', clear: 0.6 } } },
  ],
  trixie: [
    { name: "Cookies n' Cream", finish: { body: '#eceae6', ear: '#1d1c1e', arm: '#eceae6', bow: '#1d1c1e' } },
    { name: 'Cuphead', art: 'cupstripes', finish: { body: '#f0ede2', ear: '#e0523a', nose: '#33383e', mask: { c: ['#d84a34', '#f0ede2', '#3a8ab8', '#f0ede2'], mix: 'bands', axis: 'x', scale: 3 }, muzzle: '#f6f3e8', arm: { c: ['#4a9cb0', '#d84a34'], mix: 'split' }, bow: '#e8b02c' } },
    { name: 'Trixavagant', finish: { body: '#f6ecea', ear: '#e8409a', mask: '#5c2a9a', muzzle: '#f8dcd8', nose: '#e8409a', arm: { c: ['#e84a3a', '#f0c83a', '#3ab85a', '#3a7ae0', '#f6ecea'], mix: 'bands', axis: 'z', scale: 2 }, bow: { c: ['#e84a3a', '#f0c83a', '#3ab85a', '#3a7ae0'], mix: 'bands', axis: 'x', scale: 3 } } },
  ],
  unikorn: [
    { name: 'Rainbow', finish: { body: '#f6eef0', mane: { c: ['#ea5a6a', '#f0a84a', '#f0dc5a', '#6ac87a', '#5a9ae0', '#a070d8'], mix: 'bands', axis: 'x', scale: 1.6 }, ear: '#ee7a34', horn: '#f0902c', muzzle: '#e8682a', hoof: '#ee8cb8' } },
    { name: 'Uta', finish: { body: '#f4c0cc', mane: '#a88ad8', ear: '#e05a6a', muzzle: '#fbeae4', hoof: '#e87a90', horn: '#f0d060' } },
    { name: 'Unirider', art: 'stitchgrin', finish: { body: '#b8b4b8', mane: '#dc9a2c', horn: '#eceaea', muzzle: '#b8b4b8', eye: '#1c1a1c', hoof: '#d8d6d8' } },
  ],
  mummy: [
    { name: 'Murderface', seed: 2, finish: { body: { c: ['#9a3a44', '#b85a62', '#8a2e38'], mix: 'marble', scale: 1.6 } } },
    { name: 'Nightcrawler', finish: { body: { c: ['#17171c', '#2434b0', '#2434b0'], mix: 'fade' }, wrap: '#2a3ac0' } },
    { name: 'Imbued Poison', finish: { body: { c: '#a8d420', clear: 0.7 } } },
  ],
  wooly: [
    { name: '1. O.G', finish: { body: '#f6f3f0', face: '#fbeee6', cheek: '#ea6a84', horn: '#4c2a20', bow: '#e86a88', hoof: '#fbeee6' } },
    { name: '60. 6.25', finish: { body: '#f3f1f0', face: '#fbf2ec', cheek: { c: ['#3a6ac8', '#e05a5a'], mix: 'fade' }, horn: '#c8202c', ear: '#28282c', bow: '#2a5ac0', hoof: '#28282c' } },
    { name: '124. Baby Pink', finish: { body: '#fae6de', face: '#fbefe8', cheek: '#f2b4b4', horn: '#f4b0b4', bow: '#f4a8b0', eye: '#3a3236' } },
  ],
  gmkblank: [
    { name: 'Embers of Yore', art: 'campfire', finish: { body: { c: ['#141316', '#141316', '#b8a89c'], mix: 'fade' } } },
    { name: 'Sonoran Spirit', art: 'cactus', finish: { body: '#bcd8e6' } },
    { name: 'Haunted Headstones', art: 'headstones', finish: { body: '#6a5a94' } },
  ],
  porcus: [
    { name: 'Fourth Of July', art: 'starhelmet', finish: { body: '#eceaea', helmet: '#22305e', snout: '#f0b0a0', arm: '#c82a34', ear: '#22305e' } },
    { name: 'Dewdrop', finish: { body: '#f2c4b4', helmet: { c: '#48b06c', clear: 0.7 }, snout: '#ee8a7c', ear: '#4ab878', arm: { c: '#58bc8c', clear: 0.4 } } },
    { name: 'Deluxe Spade', finish: { body: '#232226', helmet: '#1c1b1f', snout: '#33323a', arm: '#c8883c', ear: { c: '#c8883c', metal: true }, nostril: '#c8883c' } },
  ],
  moomani: [
    { name: ':3ildcat Yellow', finish: { body: '#f7f0e2', patch: '#eeb858', ear: '#f0c878', stripe: '#a8602c' } },
    { name: 'Modern Dolch Gray', finish: { body: '#c8cacc', patch: '#5a5e66', ear: '#c88a94', stripe: '#33363c' } },
    { name: 'Shoko Light', finish: { body: '#f0ece6', patch: '#a8bcc8', ear: '#d8a8a4', stripe: '#6a8494' } },
  ],
  cosmonaut: [
    { name: 'HAM', finish: { body: { c: '#2fae9c', flake: '#a8f0e0', density: 0.06 }, visor: { c: '#5a2a8c', clear: 0.5, flake: '#c890f0', density: 0.12 }, button: '#1f7a70' } },
    { name: 'Pop Smooch', art: 'heartvisor', finish: { body: '#6a1a24', visor: { c: '#c8b8bc', clear: 0.6 }, button: '#c81a3a' } },
    { name: 'Hypercat - Purple', art: 'thirdeyecat', finish: { body: '#8a58c4', visor: '#2a8a84', hose: '#b8aa92', button: '#3ab0a0' } },
  ],
  skulthulhu: [
    { name: 'Polar Ice', finish: { body: '#c2cac8', skull: '#d4d8d6', eye: '#2a86e4', base: { c: '#5c7478', clear: 0.35 } } },
    { name: 'Lantojackerns - Outdoors', finish: { body: { c: ['#4a4b50', '#4a4b50', '#c8501c'], mix: 'marble' }, skull: '#4a4b50', eye: '#ec6420', base: '#dc5a1c' } },
    { name: 'Polaris', finish: { body: '#1a6ad8', skull: '#b8b83a', eye: '#cfd4d0', base: '#1c4488' } },
  ],
  dalbok: [
    { name: 'Winter', finish: { body: '#25305a', face: '#f3ecdc', ear: '#e4e0d6', bean: '#f6f2ea', eye: '#3c4048' } },
    { name: 'Sloth', finish: { body: '#6a574c', face: '#f8f7f4', ear: '#5a3c2e', bean: '#f8f7f4', nose: '#5a2a1c' } },
    { name: 'Beloved', finish: { body: '#d85a80', face: '#fbe6e6', ear: '#f6d4d4', bean: '#fbeeee', eye: '#c83a60', nose: '#e88a9c' } },
  ],
  observer: [
    { name: 'Master', finish: { body: { c: '#9a5a38', matte: true } } },
    { name: 'Sklunk', seed: 4, finish: { body: { c: '#e4e2de', matte: true }, hand: { c: ['#e4e2de', '#1c1b1d'], mix: 'spots', scale: 1.6 } } },
    { name: 'Hagane', finish: { body: { c: '#55565a', metal: true }, eye: '#ecebea', hand: '#232326' } },
  ],
  velites: [
    { name: '1976', finish: { body: '#17a3a4', face: '#35161c', fang: '#f0e04a', nose: '#122a30', lip: '#4a1c24' } },
    { name: 'Aurora Base', finish: { body: { c: ['#0f5a44', '#1fb070'], mix: 'marble', scale: 1.6 }, face: '#24302e', fang: '#26322f', nose: '#14201e' } },
    { name: 'Xmas', finish: { body: { c: ['#1f6a34', '#b8242c'], mix: 'marble' }, face: '#f0d4bc', fang: '#f4e8c8', nose: '#e0401c', lip: '#c84a4a' } },
  ],
  ditto: [
    { name: 'Chrome', finish: { body: { c: ['#8a94a4', '#7ab4c8', '#a4a0c0'], mix: 'fade', metal: true } } },
    { name: 'Great Wave (Ocean Blue)', finish: { body: '#25228c' } },
    { name: 'Green Tea Boba', seed: 3, art: 'boba', finish: { body: { c: '#e8c81c', clear: 0.75 }, smile: '#8a6a14' } },
  ],
  blank: [
    { name: 'Golden Snitch', finish: { body: { c: '#d8a860', matte: true }, tile: { c: '#dcb03a', metal: true } } },
    { name: 'Aqua Mx Esc Fn', finish: { body: { c: '#a8d0dc', clear: 0.85 }, tile: '#1f9a9c' } },
    { name: 'Splattered Snow Mx Esc Fn', seed: 5, finish: { body: { c: ['#eceaea', '#7a8a9a', '#c84a4a'], mix: 'spots', scale: 1.8 } } },
  ],
  deviledegg: [
    { name: 'Metal', finish: { body: { c: ['#3a8a94', '#4a4a80', '#8a5aa8'], mix: 'fade', metal: true }, eye: '#15161a', horn: { c: '#8a5a52', metal: true } } },
    { name: 'Pumpkin Creep', art: 'lantern', finish: { body: '#ec5c1c', eye: '#f6e2a0', lip: '#f6e2a0', horn: '#ec5c1c' } },
    { name: 'Mystery Mono Mimes of May', art: 'mime', finish: { body: '#1d1c1e', face: '#f0eeec', eye: '#1a191b', lip: '#1a191b', horn: '#2a292c' } },
  ],
  fenny: [
    { name: 'Orange Boi', finish: { body: '#ee8a50', face: '#fbf6f0', ear: '#ec6a68', mask: '#ec7068', nose: '#e85a64', toe: '#fbf6f0', skull: '#f6f0ea' } },
    { name: 'Muted', finish: { body: '#a3a59f', face: '#f0eee8', ear: '#c8b4d8', mask: '#c8b4d8', nose: '#8a80a0', skull: '#ecebe6' } },
    { name: 'Coral', finish: { body: '#cf4a30', face: '#f6f4f0', ear: '#8ec8d8', mask: '#9acbd8', eye: '#e8703a', nose: '#5aa0b4', skull: '#f6f0ea' } },
  ],
  nayru: [
    { name: 'No Face', finish: { body: '#17161b', mask: '#eeeef0', mark: '#5a3e9a' } },
    { name: 'Unholy Hand Grenade', seed: 6, finish: { body: { c: ['#6a4a24', '#8a8a8c'], mix: 'marble', metal: true }, eye: { c: '#4ac070', clear: 0.5, glow: '#5aff90' } } },
    { name: 'Chilly Uakari', finish: { body: { c: '#5ac8c4', clear: 0.6 }, mask: '#d02a5a', eye: '#3ad0d0', mark: '#e87a9a' } },
  ],
  puppeteer: [
    { name: 'Master', finish: { body: { c: '#9a6048', matte: true }, mouth: '#7a4a38', eye: '#7a4a38' } },
    { name: 'Takk', finish: { body: '#1c1b1e', skull: { c: '#c4c4cc', flake: '#f4f4f8', density: 0.14 }, finger: '#1f9a5a', mouth: '#8a8a94', eye: '#a8a8b0' } },
    { name: 'Limbo', finish: { body: { c: ['#2a2a8c', '#1fb0a0'], mix: 'spots', scale: 1.2 }, skull: '#eceaf0', finger: '#e0dce0', mouth: '#a89aa8', eye: '#1fb8a0' } },
  ],
  shishi: [
    { name: 'Master', finish: { body: { c: '#7a5450', matte: true } } },
    { name: 'White Widow', finish: { body: '#7ac828', brow: '#a8e05a', eye: '#c8201c', mouth: '#1f3a1a', tooth: '#c8e88a', nose: '#d8f06a' } },
    { name: 'Blue Devil Cough', seed: 2, finish: { body: { c: ['#2434a8', '#e02a78', '#3a5ae0'], mix: 'marble' } } },
  ],
  ghost: [
    { name: 'Shiro', finish: { body: { c: '#efeadb', clear: 0.2 } } },
    { name: 'No Face', art: 'spiritmarks', finish: { body: '#ecedf2', mouth: '#dcdde4' } },
    { name: 'Dawn', seed: 3, finish: { body: { c: ['#7ac8c8', '#8a7aa8', '#a8dcd8'], mix: 'marble', clear: 0.5, flake: '#e8b040', density: 0.05 } } },
  ],
  ...MATCHED,
  ...MATCHED3,
  ...MATCHED4,
  ...MATCHED5,
  ...MATCHED6,
  ...MATCHED7,
  ...MATCHED8,
  ...MATCHED9,
  ...MATCHED10,
  ...MATCHED11,
  ...MATCHED12,
  ...MATCHED13,
  ...MATCHED14,
  ...MATCHED15,
  ...MATCHED16,
  ...MATCHED17,
  ...MATCHED18,
  ...MATCHED19,
  ...MATCHED20,
  ...MATCHED21,
  ...MATCHED22,
  ...MATCHED23,
  ...MATCHED24,
  ...MATCHED25,
  ...MATCHED26,
  ...MATCHED27,
  ...MATCHED28,
  ...MATCHED29,
  ...MATCHED30,
  ...MATCHED31,
  ...MATCHED32,
  ...MATCHED33,
  ...MATCHED34,
  ...MATCHED35,
  ...MATCHED36,
  ...MATCHED37,
  ...MATCHED38,
};

// Those that the archive does not have, with all their colorways.
for (const id in FOUND_LISTS) { COLORWAYS[id] = FOUND_LISTS[id]; SCULPTS[id].count = FOUND_LISTS[id].length; }

// --- the rest of the archive -----------------------------------------------------------
// Every other colorway, painted from its photo (see photos.js) or its name (see
// names.js). Each sculpt's list is unpacked the first time somebody asks for it.

/**
 * A design that is sold for many keys has the same colours on all of them, whatever its photos make of it.
 * Those of the one that was matched by hand count, or else those of the 1u one. One marked `only` was
 * matched for its own size, and says nothing about the rest.
 */
function alike(id, list) {
  const { maker } = SCULPTS[id], u = (cw) => sizeOf(id, cw.name, maker).u;
  if (list.every((cw) => u(cw) === 1)) return;
  const first = new Map();
  for (const cw of [...list].sort((a, b) => !!a.byName - !!b.byName || (u(a) !== 1) - (u(b) !== 1))) {
    const design = designOf(cw.name).toLowerCase(), lead = first.get(design);
    if (!lead) { if (!cw.only) first.set(design, cw); }
    else if (cw.byName && !cw.unnamed && cw.name !== lead.name) {
      Object.defineProperty(cw, 'like', { value: lead });
      for (const k of ['seed', 'art']) if (lead[k] !== undefined) cw[k] = lead[k];
    }
  }
}

/** Every colorway name of each sculpt on one line in small letters, for searching: sculpt id -> line. It unpacks no list. */
export function namesToSearch() {
  const lines = ARCHIVE.toLowerCase().split('\n'), all = new Map(ORDER.map((id, i) => [id, lines[i]]));
  for (const id in FOUND_LISTS) all.set(id, FOUND_LISTS[id].map((cw) => cw.name.toLowerCase()).join('\t'));
  return all;
}

const lists = ARCHIVE.split('\n');
ORDER.forEach((id, i) => {
  const matched = COLORWAYS[id] ?? [];
  SCULPTS[id].count = lists[i].split('\t').length;
  Object.defineProperty(COLORWAYS, id, {
    enumerable: true,
    configurable: true,
    get() {
      const sculpt = SCULPTS[id], seen = matched.map((cw) => cw.name);
      const list = [...matched];
      let unnamed = 0;
      for (const [at, entry] of lists[i].split('\t').entries()) {
        const [name, size] = entry.split('\u001f');
        const known = seen.indexOf(name || `Unnamed ${unnamed + 1}`);
        if (known >= 0) { seen.splice(known, 1); if (!name) unnamed++; continue; } // already matched to its photo
        list.push(new Named(sculpt, name || `Unnamed ${++unnamed}`, size ? +size : undefined, !name, photoOf(id, at), at));
      }
      alike(id, list);
      Object.defineProperty(COLORWAYS, id, { value: list, enumerable: true });
      return list;
    },
  });
});
