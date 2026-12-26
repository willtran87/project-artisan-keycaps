// What the venues are coloured with. No DOM in here.

import { LOOKS, colours, lightAt, mix } from '../../room/room-paint.js';

// What a venue always looks like, whatever the week's keyset is.
const OWN = {
  coffee: { floor: '#8c5a3a', wall: '#b5644a', wallB: '#d9b79c', skirting: '#a05640', trim: '#5a3a2c', bark: '#4d3426', wood: '#d8a06a', curtain: '#3f6b58' },
  store: { floor: '#c9d2dc', wall: '#e8edf0', wallB: '#cfd8de', skirting: '#5fb3a8', trim: '#ffffff', bark: '#6b5140' },
  library: { floor: '#3f6b57', wall: '#a9764a', wallB: '#7d5131', skirting: '#8a5a37', trim: '#6f452a', bark: '#6b4027', wood: '#b98250', curtain: '#8d2f3c', books: '#3d5a8f' },
  arcade: { floor: '#2f2a58', wall: '#3a3470', wallB: '#2b2756', skirting: '#2a2550', trim: '#58509c', plinth: '#1b1838', pot: '#8a5bd0' },
  campus: { floor: '#6fae4e', wall: '#b9604a', wallB: '#dfb9a0', skirting: '#a95440', trim: '#efe6d6', path: '#c98f6b', stone: '#ece2d0', plinth: '#5b4030' },
  hall: {},
  ballroom: { floor: '#b9824f', wall: '#7c3b57', wallB: '#8d4a66', skirting: '#f0e2cb', trim: '#e5c36e', runner: '#5b2547', runnerB: '#8f3b5b', bark: '#5a3424', curtain: '#b03a4e' },
  convention: { floor: '#7f8aa3', wall: '#dfe4ee', wallB: '#b9c1d2', skirting: '#4a5478', trim: '#f4f6fb', plinth: '#3a4160' },
  // backA to backF are what is behind the place, from the lightest to the darkest unless it says otherwise. toneA to toneD are for its furniture.
  laundromat: { floor: '#f4e9e2', floorB: '#ec9fb0', wall: '#86c5df', wallB: '#6aa9c6', skirting: '#f6f2ea', trim: '#ffffff', toneA: '#2f8fb5', toneB: '#f0859b', toneC: '#e8566f', neonA: '#ff6f9c', neonB: '#6fe3ff', plinth: '#3b4c6b' },
  records: { floor: '#a5683f', wall: '#2f6a68', wallB: '#24534f', skirting: '#1f4744', trim: '#e2b45c', bark: '#5a3a2c', wood: '#c98a52', curtain: '#c8553d', toneA: '#e5793d', toneB: '#7a3f33', plinth: '#2a2030' },
  noodles: { floor: '#4a4a5c', wall: '#7d4630', wallB: '#4c2a20', skirting: '#3d6a62', trim: '#3a211a', bark: '#5c3322', wood: '#d79b5e', toneA: '#c93b32', toneB: '#f2d9a0', toneC: '#b98138', toneD: '#8c5238', neonA: '#ff7a45', neonB: '#ffd15a', neonC: '#ffbf5a', plinth: '#231a26', cap2: '#ffc45a' },
  makerspace: { floor: '#a3a7ad', wall: '#ece6d8', wallB: '#cfc8b8', skirting: '#3e8f8b', trim: '#f0b83a', plinth: '#30323f', wood: '#d3a673', curtain: '#f0b83a', toneD: '#7fb6c9', shade: '#3b7f5a' },
  bowling: { floor: '#d9a063', wall: '#f5e4c3', wallB: '#e8c78f', skirting: '#8a4a34', trim: '#6b3a2b', bark: '#7a3f2c', wood: '#efc98c', toneA: '#e2572f', toneB: '#f0a22e', toneC: '#2f8d8a', toneD: '#dcae6c', neonA: '#ff5d4a', neonB: '#4fe0d4', neonC: '#ffd84a', plinth: '#3c2430' },
  rooftop: { floor: '#9a7a62', wall: '#7c5a58', wallB: '#5d4346', skirting: '#6b4d4e', stone: '#a9a7b4', path: '#77748a', toneA: '#8f5f47', toneB: '#4d5f78', toneD: '#8d8a9c', neonA: '#ff6a8a', neonB: '#ffd27a', backA: '#1b1d4a', backB: '#33306e', backC: '#7a4a8c', backD: '#e8ecff', backE: '#453f7a', backF: '#262450', plinth: '#2a2438' },
  glasshouse: { floor: '#c9c2ae', wall: '#a9785c', wallB: '#8a5d46', skirting: '#b98a6c', trim: '#f4f6ee', stone: '#d8d0bc', path: '#a99a78', bark: '#7d5b41', wood: '#c99a63', shade: '#2f7d55', leafB: '#86cc62', pot: '#c9704a', backA: '#dff3ee', backB: '#b9e3e4', backC: '#8fcbd8', backD: '#7fbf63', backE: '#4f9a58', backF: '#2f7350', plinth: '#4d5a44' },
  pier: { floor: '#c79c72', wall: '#e9dcc6', stone: '#efe4d2', path: '#b98e66', bark: '#7a5540', wood: '#d3a06a', toneB: '#3f86a8', warm: '#fff3cf', backA: '#ffd77a', backB: '#ffb27a', backC: '#f0869a', backD: '#a878b8', backE: '#4f86b8', backF: '#355a94', plinth: '#6a4a3c' },
  aquarium: { floor: '#2a4470', floorB: '#4774a8', wall: '#24355e', wallB: '#1b2849', skirting: '#1a2646', trim: '#3f5a92', stone: '#7f9cc0', steel: '#5c78a8', toneB: '#2f5f94', neonA: '#ff7fae', neonB: '#6fe6ff', runner: '#1f3560', runnerB: '#274273', backA: '#8fe6f0', backB: '#4fc0e0', backC: '#2f94cc', backD: '#246cae', backE: '#2f9f8a', backF: '#1d4a86', plinth: '#141d38', pot: '#3f6a9c' },
  museum: { floor: '#ebe2d0', floorB: '#8f9a92', wall: '#7f9f8c', wallB: '#64846f', skirting: '#5a7866', trim: '#efe4cc', bark: '#6b4530', stone: '#ece2cf', curtain: '#8f3a3f', wood: '#a9744a', runner: '#8f3140', runnerB: '#a8434f', toneA: '#7a4a34', toneB: '#4e6a5e', neonA: '#c9a5ff', bone: '#efe3c4', plinth: '#443a38' },
  catcafe: { floor: '#c08a5c', wall: '#f4e4cb', wallB: '#dfc6a2', skirting: '#6f9f8a', trim: '#fff8ea', wood: '#dba868', bark: '#7a5138', toneA: '#e8875a', toneB: '#5f8f86', toneC: '#f4bdb0', toneD: '#d6b78c', plinth: '#5a4038' },
  sorting: { floor: '#a3a8b0', wall: '#ece2cf', wallB: '#cfc3ae', skirting: '#a8352f', trim: '#f6efe0', wood: '#cb9d66', bark: '#6b4a35', steel: '#c5cbd6', toneA: '#c93a31', toneB: '#3f5f8a', toneC: '#e9b94a', toneD: '#8590a0', plinth: '#3d3a48', gold: '#e6bd5a' },
  funfair: { floor: '#5c8a58', path: '#c7a06f', wall: '#d9485a', wallB: '#fff1dc', skirting: '#8d3450', wood: '#d79b5e', bark: '#6a4438', stone: '#c9bfc4', toneA: '#e5473f', toneB: '#2f8d9a', toneC: '#ffc04f', toneD: '#7f5fb8', neonA: '#ff6f9c', neonB: '#ffe27a', neonC: '#ffd25a', warm: '#ffdf9c', backA: '#ff9e8a', backB: '#c86a9c', backC: '#7a4f9c', backD: '#4b3b86', backE: '#2f2a66', backF: '#221f4c', plinth: '#2b2438' },
  nightmarket: { floor: '#6d6a80', wall: '#8f5a52', wallB: '#69403f', skirting: '#a56a5c', stone: '#b5a9a8', bark: '#5f3d34', wood: '#d79b5e', toneA: '#d8483a', toneB: '#2f5f6c', toneC: '#3f9a8c', neonA: '#ff6a4a', neonB: '#ffce5a', neonC: '#ffc04f', warm: '#ffd98f', plinth: '#2b2438' },
  station: { floor: '#c9bfae', wall: '#b5694c', wallB: '#8d4d39', skirting: '#c27a5b', trim: '#2f5f4c', stone: '#ead9bd', curtain: '#2f5f4c', bark: '#6b4027', wood: '#c08a58', shade: '#2f6b50', toneA: '#2f6b50', toneB: '#36594c', neonC: '#ffb84a', neonD: '#8fe06a', backA: '#fff0c4', backB: '#ffdca0', backC: '#f7c08a', plinth: '#3f3038' },
  train: { floor: '#5a3b3a', wall: '#8a5636', wallB: '#5f3724', skirting: '#6e4229', trim: '#b98a45', bark: '#5a3423', wood: '#b9793f', curtain: '#8c2f3c', runner: '#7d2b3a', runnerB: '#93394a', toneA: '#a8434a', toneB: '#4a2c22', toneD: '#c9a46a', warm: '#ffdc94', plinth: '#241a26', backA: '#e4eaff', backB: '#4a5794', backC: '#333f78', backD: '#252e5e', backE: '#1c2348', backF: '#131833' },
  garage: { floor: '#8f8d90', wall: '#d9d3c6', wallB: '#b9b2a4', skirting: '#a9a294', trim: '#5f6f86', path: '#5b575f', stone: '#8b8895', bark: '#6b4a35', wood: '#c79a63', plinth: '#33313d', backA: '#d5def0', backB: '#7d88ab', backC: '#626d92', backD: '#505a80', backE: '#3b4364', backF: '#343a58' },
  workshop: { floor: '#c4b8b0', wall: '#f6dcc6', wallB: '#e2bfa6', skirting: '#3f9c9c', trim: '#fff6ea', wood: '#d6a066', bark: '#7a5038', steel: '#c9ced8', toneA: '#ff9fb0', toneB: '#4a6f8f', toneC: '#7fd6c8', toneD: '#aab4c4', neonA: '#ff6fae', neonB: '#7fe9e0', neonC: '#b08aff', plinth: '#4a3f52' },
  studio: { floor: '#a87446', wall: '#5a5478', wallB: '#484266', skirting: '#b0774a', trim: '#7a4e30', bark: '#5f3b2a', wood: '#cb925a', gold: '#ecc062', steel: '#c2c4d2', toneA: '#e2662f', toneB: '#3f7f86', toneC: '#c7a06a', toneD: '#e0ac86', neonA: '#ff4b46', cap1: '#d8433f', runner: '#7f2f45', runnerB: '#a8485a', plinth: '#241d30', backC: '#5b6796', backD: '#454c74', backE: '#2d3154', backF: '#1f2140' },
  treehouse: { floor: '#b98352', wall: '#a56f43', trim: '#8a5a38', bark: '#75503a', wood: '#d6a56c', toneB: '#5b3c2b', shade: '#3f8a45', leafB: '#9bd45f', plinth: '#5d3f2d', backA: '#e8f8ff', backB: '#bfe6f7', backC: '#97d2ee', backD: '#6fae52', backE: '#4d9048', backF: '#356f43', runner: '#d8574a', runnerB: '#f0c56a' },
  observatory: { floor: '#5d4a6a', floorB: '#46587f', wall: '#3f4d78', wallB: '#2f3a60', skirting: '#33406a', trim: '#c9a45a', steel: '#8f9dbd', bark: '#5a3e36', wood: '#a87a54', gold: '#dcb260', toneA: '#efe7d6', toneB: '#4a6a86', toneC: '#56628c', toneD: '#6a77a4', runner: '#2b3767', runnerB: '#3f4d86', plinth: '#1d1b36', warm: '#ffd28a' },
  pool: { floor: '#bfe3e6', wall: '#d9f0f0', wallB: '#a9cdd2', skirting: '#c3e2e6', trim: '#f2f6f4', stone: '#ece6d8', toneA: '#27416b', toneB: '#2f86b0', toneC: '#58aecb', toneD: '#b1dde2', cap2: '#ffd43f', neonA: '#ff8a3a', steel: '#d6dde6', plinth: '#4d6f7d', wood: '#d3a673' },
  skilodge: { floor: '#a5693e', wall: '#b57a45', wallB: '#6f4527', skirting: '#9a6335', trim: '#6b4128', stone: '#a9a19b', toneB: '#8a5a38', toneC: '#8b8480', toneD: '#c98d55', bark: '#5c3a28', wood: '#d09a5e', curtain: '#a83a3a', runner: '#a83a3a', runnerB: '#c95a4a', paper: '#fbfdff', shade: '#2d6b4b', plinth: '#3c281f', warm: '#ffcf7a', neonA: '#ff7a3a', backA: '#ffe9e4', backB: '#f3c1c4', backC: '#b6a3cf', backD: '#8a86ba', backE: '#5e6aa3', backF: '#2f4f5e' },
  castle: { floor: '#8d8794', wall: '#a39c9a', wallB: '#7a7376', skirting: '#b3aba4', trim: '#8b8383', stone: '#c3bab0', path: '#c2a57c', bark: '#5f4334', wood: '#a9774a', shade: '#4e7a4c', leafB: '#7ea35a', toneA: '#8a4a3e', toneB: '#33517f', toneC: '#8f8888', toneD: '#dcb85e', gold: '#e2b24e', plinth: '#4a4450', backA: '#ffe2b0', backB: '#f6b9a0', backC: '#c79bbd', backE: '#7488a4', backF: '#33506a' },
  theatre: { floor: '#7d5a42', wall: '#4b3f4c', wallB: '#372e3a', skirting: '#554857', trim: '#6b5a52', bark: '#5a3a2c', wood: '#b98250', steel: '#a5a2b0', gold: '#e4b455', cap1: '#d83a48', toneA: '#b02c3c', toneB: '#7d2233', toneC: '#571b2c', toneD: '#c98f4c', runner: '#3a2c48', runnerB: '#4f3a5e', plinth: '#241a24', backB: '#8fc7dd', backE: '#33182a', backF: '#29131f', warm: '#ffdf9c' },
  cruise: { floor: '#c79561', wall: '#f3f1ea', wallB: '#cfd3d6', skirting: '#e2e4e4', trim: '#ffffff', stone: '#e6e4da', bark: '#8a5a3a', wood: '#d3a06a', toneA: '#d8433c', toneB: '#24477a', neonA: '#ff7a3a', plinth: '#2c4a78', shade: '#2f9a86', backA: '#e2fbff', backB: '#a6e4f4', backC: '#6cc3ea', backD: '#36a8c6', backE: '#2488b2', backF: '#1a6a9a' },
  hangar: { floor: '#a9adb3', wall: '#9fb0b8', wallB: '#7c8d97', skirting: '#6b7a86', trim: '#5d6b78', stone: '#8c919a', path: '#777d88', steel: '#c9d0d8', toneA: '#f2b632', toneB: '#2f4f7d', toneC: '#c58f58', toneD: '#b3c2c8', plinth: '#3a4350', wood: '#c79a63', backA: '#eaf7ff', backB: '#c0e3f6', backC: '#93cbee', backE: '#6a9a86', backF: '#3a5a70' },
  arena: { floor: '#4a5272', wall: '#8fa3c0', wallB: '#38456b', skirting: '#6b7fa3', trim: '#e6eef8', steel: '#b9c9dc', toneA: '#3f7fd0', toneB: '#e4574f', toneC: '#f0b63c', toneD: '#7f8cab', plinth: '#28304c', ice: '#dcf1fa', iceB: '#c3e2f2', neonC: '#ffc64a', neonD: '#7dff9a', cold: '#e6f6ff' },
};
const BACKS = { backA: '#dff3ff', backB: '#a9d6ee', backC: '#6fb7ea', backD: '#4a86c8', backE: '#3b5a9c', backF: '#28366c' };
const NEON = { neonA: '#ff5fa8', neonB: '#4fd8ff', neonC: '#ffe25a', neonD: '#7dff9a', warm: '#ffd892', cold: '#8fd0ff' };

/** Every venue is hung with the week's keyset, like everything else in the game. */
export function hallColours(kit, id = 'hall') {
  const all = colours(kit, LOOKS[0]), { wall } = { ...all, ...OWN[id] };
  return {
    ...all, signA: kit.panel, signB: kit.alpha, runner: kit.mod, runnerB: mix(kit.mod, kit.alpha, 0.16), cloth: kit.mat[0], cloth2: kit.accent, cap1: '#ff5d73', cap2: '#ffb13d', cap3: '#4fc08c', cap4: '#45a8ff', cap5: '#a76bff', cap6: '#fff1e6',
    night: '#2a2752', steel: '#c3c7d6', skirting: mix(wall, kit.panel, 0.22), wallB: mix(wall, '#000000', 0.15), floorB: '#8f5c3b', paper: '#fffaf0',
    stand: '#e9dfd0', drapeA: kit.accent, drapeB: mix(kit.accent, '#ffffff', 0.35), stage: mix(kit.panel, kit.mat[0], 0.4),
    path: '#c98f6b', leafB: '#7cc06a', bark: '#6d4a35', stone: '#e6dccb', gold: '#e9bd57', chalk: '#f3efe4', shade: '#2f8f5f', books: '#3d5a8f', cart: '#f4f2ee', bone: '#efe3c4', toneA: '#e2572f', toneB: '#3f86a8', toneC: '#4fa89a', toneD: '#b9a58c', ice: '#dcf1fa', iceB: '#c3e2f2', ...BACKS, ...NEON, ...OWN[id],
  };
}
// Lamps that aren't the usual warm ones.
const LAMPS = { aquarium: '#d2e8ff', makerspace: '#fff1d6', observatory: '#ffdcd0', arena: '#e4f0ff', pool: '#eef8ff' };
/** The light in a venue at a time of day, as room-paint.js wants it. */
export const hallLight = (id, time) => lightAt(time).map((l, i) => (i === 3 && LAMPS[id] ? { ...l, tint: [1, 3, 5].map((k) => parseInt(LAMPS[id].slice(k, k + 2), 16) / 255) } : l));
/** What people's shadows fall on. */
export const GROUND = ['floor', 'floorB', 'runner', 'runnerB', 'path', 'stage', 'ice', 'iceB', 'cap1', 'cap2', 'cap3', 'cap4', 'cap5'];
