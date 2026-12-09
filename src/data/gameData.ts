import { ElementType, FighterClass } from '../utils/battle';
import { SearchableItem } from '../utils/search';
import { COMPANIONS } from './companionsData';
import { FANTOMONS } from './fantomonsData';
import { SKILLS_COMPENDIUM_ALL } from './skillsCompendiumData';

export { COMPANIONS, FANTOMONS, SKILLS_COMPENDIUM_ALL };

export interface GameEvent {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  startOffsetHours: number; // relative to reference anchor so live timers always work
  durationHours: number;
  image: string;
  rewards: string[];
  accentColor: string;
}

export interface GiftCode {
  code: string;
  status: 'working' | 'expired';
  rewards: string;
  addedDate: string;
  note?: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  fighterClass: FighterClass;
  kind: 'Technique' | 'Charm';
  rarity: 'Legendary' | 'Epic' | 'Rare';
  element: ElementType;
  rating: 'S+' | 'S' | 'A' | 'B' | 'C';
  tierReq: string;
  cooldown: string;
  description: string;
  /** 5x5 grid where 1 = caster, 2 = affected tile */
  reachGrid: number[];
}

export interface ClassTierEntry {
  id: string;
  name: string;
  baseClass: FighterClass;
  role: string;
  element: ElementType;
  summary: string;
  coreSkills: string[];
}

export interface RelicEntry {
  id: string;
  name: string;
  setName: string;
  rarity: 'Mythic' | 'Legendary' | 'Epic' | 'Rare';
  slot: 'Crown' | 'Blade' | 'Tome' | 'Sigil';
  bonus: string;
  source: string;
}

export interface MapPin {
  id: string;
  kingdom: 'Aethelburg' | 'Deepwood' | 'The Frostpeaks' | 'Lake Arcanum';
  type: 'Chest' | 'Statue' | 'Portal' | 'Plant';
  name: string;
  xPct: number;
  yPct: number;
  reward: string;
  respawn?: string;
}

export interface DirectorySection {
  id: string;
  title: string;
  subtitle: string;
  accent: 'amber' | 'orange' | 'rose' | 'lime' | 'violet';
  accentHex: string;
  groups: {
    label: string;
    items: {
      title: string;
      description: string;
      route: string;
      badge?: 'UPDATED' | 'NEW';
    }[];
  }[];
}

export const SITE_STATS = [
  { label: 'Skills', value: '376', color: 'text-purple-400', glow: 'from-purple-500/20 to-transparent' },
  { label: 'Relics', value: '1,378', color: 'text-rose-400', glow: 'from-rose-500/20 to-transparent' },
  { label: 'Companions', value: '50', color: 'text-lime-400', glow: 'from-lime-500/20 to-transparent' },
  { label: 'Fantomons', value: '21', color: 'text-amber-400', glow: 'from-amber-500/20 to-transparent' },
];

export const FEATURED_SLIDES = [
  {
    id: 'boss-simulator',
    title: 'Boss Simulator',
    tabLabel: 'Boss Simulator',
    description:
      'Take a party of up to six into the Crucible of Hieromon: pick a boss and its rank, watch the fight, and find the Techniques and Charms that hit it hardest.',
    bullets: [
      'Crucible of Hieromon bosses',
      'A party of up to six',
      'Every tier, T1 to T8',
      'Finds your best loadout',
    ],
    ctaLabel: 'Open Boss Simulator',
    route: '/boss-simulator',
    image: '/src/assets/images/showcase_boss_arena_1796713584654.jpg',
    accent: 'from-amber-500/25 via-orange-500/10 to-transparent',
    ctaClass: 'bg-amber-400 text-[#130b1f] hover:bg-amber-300',
  },
  {
    id: 'arena',
    title: 'Arena Simulator',
    tabLabel: 'Arena Simulator',
    description:
      'Build two teams and watch them fight on the game’s own maps, with its real skills, Charms, effects and AI. Or run up to a thousand fights to see who usually wins.',
    bullets: [
      '1v1, 2v2 and 4v4',
      'The game’s own maps',
      'Dress every fighter',
      'Odds from up to 1,000 fights',
    ],
    ctaLabel: 'Open the Arena Simulator',
    route: '/arena',
    image: '/src/assets/images/showcase_boss_arena_1796713584654.jpg',
    accent: 'from-rose-500/25 via-pink-500/10 to-transparent',
    ctaClass: 'bg-rose-400 text-[#130b1f] hover:bg-rose-300',
  },
  {
    id: 'calendar',
    title: 'Server Calendar',
    tabLabel: 'Calendar',
    description: 'Live events, the daily reset and your server-day roadmap.',
    bullets: ['Live countdowns', 'Every event in full', 'Your server’s roadmap'],
    ctaLabel: 'Open Calendar',
    route: '/calendar',
    image: '/src/assets/images/event_slime_collab_1796713586477.jpg',
    accent: 'from-orange-500/25 via-amber-500/10 to-transparent',
    ctaClass: 'bg-orange-400 text-[#130b1f] hover:bg-orange-300',
  },
  {
    id: 'companions',
    title: 'Companion Codex',
    tabLabel: 'Companions',
    description: 'All 50 companions grouped by stat bonus, class and favorite gifts.',
    bullets: ['All 50 companions', 'Stat boost groups', 'Favorite gifts'],
    ctaLabel: 'Open Companions',
    route: '/companions',
    image: '/src/assets/images/showcase_companions_1796713585353.jpg',
    accent: 'from-lime-500/25 via-emerald-500/10 to-transparent',
    ctaClass: 'bg-lime-400 text-[#130b1f] hover:bg-lime-300',
  },
  {
    id: 'world-map',
    title: 'World Map',
    tabLabel: 'World Map',
    description:
      'Every chest, statue, portal and plant in each kingdom, with a checklist of what you found.',
    bullets: ['Every chest and statue', 'Gathering spots and timers', 'Tick off what you found'],
    ctaLabel: 'Open World Map',
    route: '/world-map',
    image: '/src/assets/images/showcase_world_map_1796713585070.jpg',
    accent: 'from-purple-500/25 via-violet-500/10 to-transparent',
    ctaClass: 'bg-purple-400 text-[#130b1f] hover:bg-purple-300',
  },
  {
    id: 'skills',
    title: 'Skills Compendium',
    tabLabel: 'Skills',
    description: 'Every class skill tree, tier by tier, with reach diagrams.',
    bullets: ['Every class tree', 'Tier by tier', 'Reach diagrams'],
    ctaLabel: 'Open Skills',
    route: '/skills',
    image: '/src/assets/images/showcase_boss_arena_1796713584654.jpg',
    accent: 'from-indigo-500/25 via-purple-500/10 to-transparent',
    ctaClass: 'bg-indigo-400 text-[#130b1f] hover:bg-indigo-300',
  },
];

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'event-72',
    title: 'That Time I Got Reincarnated as a Slime (SEA)',
    subtitle: 'Free Benimaru 7-day login, Rimuru/Milim/Shuna Arcane Wheel & Great Slime Adventure.',
    category: 'SEA Crossover',
    startOffsetHours: -168,
    durationHours: 254,
    image: '/src/assets/images/event_slime_collab_1796713586477.jpg',
    rewards: ['Free Benimaru (7-Day Login)', 'Rimuru & Milim Wheel', 'Great Slime Adventure'],
    accentColor: '#38bdf8',
  },
  {
    id: 'event-75',
    title: 'Chic Chores & Noble Ritual',
    subtitle: 'December SEA parlor outfits & weapons featuring Elegant Uniform and Candlelight Sword.',
    category: 'SEA Event',
    startOffsetHours: -24,
    durationHours: 312,
    image: '/src/assets/images/event_chic_ritual_1796713583596.jpg',
    rewards: ['Elegant Uniform', 'Candlelight Sword', 'Aromatic Teapot'],
    accentColor: '#f5b82e',
  },
  {
    id: 'event-79',
    title: 'KonoSuba! SEA Collaboration (Dec 14)',
    subtitle: 'Upcoming SEA back-to-back collab featuring Aqua, Megumin, Darkness & Kazuma.',
    category: 'Upcoming SEA Collab',
    startOffsetHours: 132,
    durationHours: 336,
    image: '/src/assets/images/event_slime_collab_1796713586477.jpg',
    rewards: ['Aqua & Megumin Companions', 'Crusader Visage', 'Arcane Wheel Emotes'],
    accentColor: '#a855f7',
  },
];

export const GIFT_CODES: GiftCode[] = [];

export const MOST_USED_PAGES = [
  { rank: 1, title: 'Server Calendar', subtitle: 'Live events, the daily reset…', route: '/calendar', accent: 'from-sky-500/20 to-indigo-500/5' },
  { rank: 2, title: 'XP Calculator', subtitle: 'The XP and hours to your…', route: '/xp-calculator', accent: 'from-blue-500/20 to-cyan-500/5' },
  { rank: 3, title: 'Community Loadouts', subtitle: 'Builds shared by players…', route: '/loadouts', accent: 'from-emerald-500/20 to-teal-500/5' },
  { rank: 4, title: 'Am I on right track?', subtitle: 'Power pace, raids & log…', route: '/on-track', accent: 'from-cyan-500/20 to-blue-500/5' },
  { rank: 5, title: 'Class Tier List', subtitle: 'T1–T8 summary & voting…', route: '/class-tier-list', accent: 'from-slate-400/20 to-slate-600/5' },
  { rank: 6, title: 'Primostar Calculator', subtitle: 'Haul & Astral Pact planner…', route: '/primostar-calculator', accent: 'from-purple-500/20 to-fuchsia-500/5' },
];

export const DIRECTORY_SECTIONS: DirectorySection[] = [
  {
    id: 'events-servers',
    title: 'Events & Servers',
    subtitle: 'What is live, when the day resets, and how to prepare for season change.',
    accent: 'orange',
    accentHex: '#fb923c',
    groups: [
      {
        label: 'Live & seasonal',
        items: [
          { title: 'Server Calendar', description: 'Live events, the daily reset and your server-day roadmap.', route: '/calendar', badge: 'UPDATED' },
          { title: 'Before the Season Ends', description: 'What to finish before a season closes, Primostar goals, and Day 1 timeline.', route: '/season-end', badge: 'NEW' },
          { title: 'Guides', description: 'Every mechanic in the game explained cleanly: PvP, relics, dungeons, and systems.', route: '/guides', badge: 'NEW' },
          { title: 'Gift Codes', description: 'Working gift codes, what they give and how to redeem them.', route: '/codes' },
        ],
      },
      {
        label: 'Servers',
        items: [
          { title: 'Nexus Roadmap', description: 'Select your Nexus cluster and launch date to jump straight to your server day.', route: '/calendar' },
        ],
      },
    ],
  },
  {
    id: 'rankings-builds',
    title: 'Rankings & Builds',
    subtitle: 'What is strong right now, and what players actually run.',
    accent: 'rose',
    accentHex: '#f43f5e',
    groups: [
      {
        label: 'Tier lists',
        items: [
          { title: 'Class Tier List', description: 'T1–T8 class breakdown before voting, segregated by tier & region.', route: '/class-tier-list', badge: 'UPDATED' },
          { title: 'Fantomon Tier List', description: 'Codex + community Tier List across Baby & Adult Fantomon forms.', route: '/fantomon-tier-list', badge: 'UPDATED' },
        ],
      },
      {
        label: 'Builds',
        items: [
          { title: 'Community Loadouts', description: 'Fresh builder where players share Technique, Charm, and Fantomon builds.', route: '/loadouts', badge: 'NEW' },
          { title: 'Skills Compendium', description: 'All 376 Techniques and Charms across the 30-class progression tree.', route: '/skills', badge: 'UPDATED' },
        ],
      },
    ],
  },
  {
    id: 'planners',
    title: 'Planners',
    subtitle: 'Work out your pace, season haul, next bonus, or bundle value.',
    accent: 'lime',
    accentHex: '#65e64b',
    groups: [
      {
        label: 'Levels & growth',
        items: [
          { title: 'Am I on right track?', description: 'Compare power vs server day, Rank Dungeon thresholds, and Open Raids.', route: '/on-track', badge: 'NEW' },
          { title: 'Levels & Pace', description: 'The XP and hours to your target level, in any season.', route: '/xp-calculator' },
          { title: 'Primostar Calculator', description: "Your Primostars at Season's End across S1–S5 level floors.", route: '/primostar-calculator', badge: 'UPDATED' },
          { title: 'Astral Pact Planner', description: 'Plot unlocked constellation stars and permanent stat bonuses.', route: '/primostar-planner', badge: 'NEW' },
          { title: 'Cart Upgrades', description: 'What each Cart part makes per hour and what upgrades cost.', route: '/cart' },
        ],
      },
      {
        label: 'Fights',
        items: [
          { title: 'Boss Simulator', description: 'Take a party of up to six into the Crucible of Hieromon across T1 to T8.', route: '/boss-simulator' },
          { title: 'Arena Simulator', description: 'Build two teams and run tactical fights or 1,000 odds simulations.', route: '/arena' },
        ],
      },
      {
        label: 'Spending & hunts',
        items: [
          { title: 'Item Values & Pack Check', description: 'What 40 items are worth in Dawnium, plus an instant pack multiplier check.', route: '/item-values', badge: 'NEW' },
          { title: 'Top-Up Rewards (Stellaris)', description: 'Interactive 75-tier top-up wardrobe & permanent stat reward tracker.', route: '/top-up-rewards', badge: 'NEW' },
          { title: 'Treasure Hunt Planner', description: 'Weekly Grand Treasure Hunt schedule synced with your server day.', route: '/treasure-hunt', badge: 'NEW' },
        ],
      },
    ],
  },
  {
    id: 'game-data',
    title: 'Game Data',
    subtitle: 'Every skill, creature, relic and recipe in the game.',
    accent: 'violet',
    accentHex: '#a855f7',
    groups: [
      {
        label: 'Your hero',
        items: [
          { title: 'Gear & Gems', description: 'Upgrade costs level by level, gear resonance bonuses and every gear set.', route: '/gear' },
          { title: 'Relic Collection Hub', description: 'The 1,378-relic catalog, with your collection and set progress.', route: '/relics' },
          { title: 'Level Caps', description: 'How high your skills, gear, Fantomons and relics can go at your level.', route: '/xp-calculator' },
        ],
      },
      {
        label: 'Fantomons & companions',
        items: [
          { title: 'Fantomons', description: 'All 21 Fantomons with Baby & Adult forms and community tier votes.', route: '/fantomons' },
          { title: 'Companions', description: 'Companion Codex by stat boost group, origin, class, and favorite gifts.', route: '/companions' },
        ],
      },
      {
        label: 'Battles & dungeons',
        items: [
          { title: 'Dungeons & Challenges', description: "Every dungeon's room map, monsters, bonus rooms and rating chests.", route: '/boss-simulator' },
          { title: 'Battle Rules & PvP', description: 'How hits, crits, blocks, elements and realm gaps work, with the game’s own numbers.', route: '/arena' },
        ],
      },
      {
        label: 'World & guild',
        items: [
          { title: 'World Map', description: 'Every chest, statue, portal and plant in each kingdom, with a checklist of what you found.', route: '/world-map' },
          { title: 'Cookbook', description: 'Every cooked dish, and where to find each ingredient.', route: '/cookbook', badge: 'UPDATED' },
        ],
      },
    ],
  },
];

export const CLASS_TIERS: ClassTierEntry[] = [
  {
    id: 'paladin',
    name: 'Paladin',
    baseClass: 'Warrior',
    role: 'Frontline Tank / Counter Bruiser',
    element: 'Light',
    summary: 'Crucible vanguard specializing in block mitigation, Iron Fortress, and Counter Blade retaliation.',
    coreSkills: ['Mountain Collapse', 'Counter Blade', 'Iron Fortress'],
  },
  {
    id: 'archmage',
    name: 'Archmage',
    baseClass: 'Mage',
    role: 'AoE Arcane Burst',
    element: 'Pyro',
    summary: 'Clears dungeon waves quickly with Meteor Tempest and elemental AoE burst rotations.',
    coreSkills: ['Meteor Tempest', 'Astral Nova', 'Insightful Eye'],
  },
  {
    id: 'chronomancer',
    name: 'Arcanist',
    baseClass: 'Mage',
    role: 'Support / Shields & Haste',
    element: 'Hydro',
    summary: 'Supports the squad with barrier walls, cleanse timing, and tactical action-gauge control.',
    coreSkills: ['Astral Nova', 'Radiant Ward', 'Insightful Eye'],
  },
  {
    id: 'windrunner',
    name: 'Windrunner',
    baseClass: 'Ranger',
    role: 'Sustained Single-Target DPS',
    element: 'Aero',
    summary: 'Multi-hit crit chains built for single-target boss rushes and Arena pick-offs.',
    coreSkills: ['Gale Volley', 'Insightful Eye', 'Shadow Step'],
  },
  {
    id: 'oracle',
    name: 'Oracle',
    baseClass: 'Priest',
    role: 'Shields, Cleanse & ATK Aura',
    element: 'Light',
    summary: 'Crucible support staple bringing Radiant Ward barriers and debuff cleansing.',
    coreSkills: ['Radiant Ward', 'Astral Nova', 'Iron Fortress'],
  },
  {
    id: 'shadowblade',
    name: 'Shadowblade',
    baseClass: 'Rogue',
    role: 'Backline Assassin',
    element: 'Shadow',
    summary: 'High-mobility execution bursts backliners in 1v1 and 2v2 Arena formats.',
    coreSkills: ['Shadow Step', 'Blade of Lament', 'Insightful Eye'],
  },
  {
    id: 'berserker',
    name: 'Berserker',
    baseClass: 'Warrior',
    role: 'Lifesteal Cleave',
    element: 'Terra',
    summary: 'Dual-swords duelist scaling sustain and relentless single-target pressure with Blade of Lament.',
    coreSkills: ['Mountain Collapse', 'Blade of Lament', 'Counter Blade'],
  },
];

export const SKILLS_COMPENDIUM: SkillEntry[] = [
  {
    id: 'mountain-collapse',
    name: 'Mountain Collapse',
    fighterClass: 'Warrior',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Terra',
    rating: 'S+',
    tierReq: 'Tier 3',
    cooldown: '2 Turns',
    description:
      'Deals Physical DMG once to all enemies within 2 grids of the caster, knocking them airborne, with a 60% base chance to knock them back by 1 grid.',
    reachGrid: [
      2, 2, 2, 2, 2,
      2, 2, 2, 2, 2,
      2, 2, 1, 2, 2,
      2, 2, 2, 2, 2,
      2, 2, 2, 2, 2,
    ],
  },
  {
    id: 'insightful-eye',
    name: 'Insightful Eye',
    fighterClass: 'Warrior',
    kind: 'Charm',
    rarity: 'Legendary',
    element: 'Aero',
    rating: 'C',
    tierReq: 'Tier 2',
    cooldown: 'Passive',
    description: "Increases the caster's Crit Rate.",
    reachGrid: [
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 1, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
    ],
  },
  {
    id: 'counter-blade',
    name: 'Counter Blade',
    fighterClass: 'Warrior',
    kind: 'Charm',
    rarity: 'Legendary',
    element: 'Pyro',
    rating: 'S+',
    tierReq: 'Tier 4',
    cooldown: 'Passive',
    description:
      "When damaged by an enemy's Technique within 2 grids of the caster, there is a 50% chance to counterattack, dealing Physical DMG once to the attacker.",
    reachGrid: [
      0, 0, 0, 0, 0,
      0, 2, 2, 2, 0,
      0, 2, 1, 2, 0,
      0, 2, 2, 2, 0,
      0, 0, 0, 0, 0,
    ],
  },
  {
    id: 'blade-of-lament',
    name: 'Blade of Lament',
    fighterClass: 'Warrior',
    kind: 'Charm',
    rarity: 'Legendary',
    element: 'Shadow',
    rating: 'A',
    tierReq: 'Tier 3',
    cooldown: 'Passive',
    description:
      "Each time a Technique deals DMG to an enemy, triggers a Lifesteal effect, up to 50% of the caster's max HP.",
    reachGrid: [
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 1, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
    ],
  },
  {
    id: 'iron-fortress',
    name: 'Iron Fortress',
    fighterClass: 'Warrior',
    kind: 'Charm',
    rarity: 'Legendary',
    element: 'Terra',
    rating: 'S',
    tierReq: 'Tier 4',
    cooldown: 'Battle Start',
    description:
      "Before battle starts, increases the DEF of all allied characters within a 3-grid square area of the caster by a percentage of the caster's own DEF. This effect is unique and cannot be dispelled.",
    reachGrid: [
      0, 0, 0, 0, 0,
      0, 2, 2, 2, 0,
      0, 2, 1, 2, 0,
      0, 2, 2, 2, 0,
      0, 0, 0, 0, 0,
    ],
  },
  {
    id: 'meteor-tempest',
    name: 'Meteor Tempest',
    fighterClass: 'Mage',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Pyro',
    rating: 'S+',
    tierReq: 'Tier 4',
    cooldown: '3 Turns',
    description:
      'Calls down 3 burning meteors on a 3x3 zone up to 4 grids away, inflicting Scorch for 2 turns.',
    reachGrid: [
      0, 2, 2, 2, 0,
      0, 2, 2, 2, 0,
      0, 2, 2, 2, 0,
      0, 0, 0, 0, 0,
      0, 0, 1, 0, 0,
    ],
  },
  {
    id: 'astral-nova',
    name: 'Astral Nova',
    fighterClass: 'Mage',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Hydro',
    rating: 'S',
    tierReq: 'Tier 3',
    cooldown: '2 Turns',
    description:
      'Launches a tidal pulse in a cross pattern, stripping 1 buff and reducing enemy Speed by 20%.',
    reachGrid: [
      0, 0, 2, 0, 0,
      0, 0, 2, 0, 0,
      2, 2, 1, 2, 2,
      0, 0, 2, 0, 0,
      0, 0, 2, 0, 0,
    ],
  },
  {
    id: 'gale-volley',
    name: 'Gale Volley',
    fighterClass: 'Ranger',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Aero',
    rating: 'S+',
    tierReq: 'Tier 3',
    cooldown: '2 Turns',
    description:
      'Fires 5 piercing wind arrows in a forward cone, dealing bonus Crit DMG per tile of distance.',
    reachGrid: [
      2, 2, 2, 2, 2,
      0, 2, 2, 2, 0,
      0, 0, 2, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 1, 0, 0,
    ],
  },
  {
    id: 'radiant-ward',
    name: 'Radiant Ward',
    fighterClass: 'Priest',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Light',
    rating: 'S+',
    tierReq: 'Tier 3',
    cooldown: '2 Turns',
    description:
      'Grants all allies within 2 grids a holy barrier equal to 22% Max HP and cleanses 2 debuffs.',
    reachGrid: [
      0, 2, 2, 2, 0,
      2, 2, 2, 2, 2,
      2, 2, 1, 2, 2,
      2, 2, 2, 2, 2,
      0, 2, 2, 2, 0,
    ],
  },
  {
    id: 'shadow-step',
    name: 'Shadow Step',
    fighterClass: 'Rogue',
    kind: 'Technique',
    rarity: 'Legendary',
    element: 'Shadow',
    rating: 'S+',
    tierReq: 'Tier 4',
    cooldown: '2 Turns',
    description:
      'Blinks behind the farthest target within 4 grids, striking for 240% ATK with guaranteed Backstab Crit.',
    reachGrid: [
      0, 0, 2, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 0, 0, 0,
      0, 0, 1, 0, 0,
    ],
  },
];

export const RELICS: RelicEntry[] = [
  { id: 'rel-1', name: 'Crown of Astrea', setName: 'Astral Compass', rarity: 'Mythic', slot: 'Crown', bonus: '+14% All DMG & +8% Speed', source: 'Crucible T6+' },
  { id: 'rel-2', name: 'Whitebark Blade', setName: 'Winter Vanguard', rarity: 'Legendary', slot: 'Blade', bonus: '+18% Physical Crit DMG', source: 'Winter Patch / Chests' },
  { id: 'rel-3', name: 'Obsidian Sword', setName: 'Shadow Pact', rarity: 'Legendary', slot: 'Blade', bonus: '+15% Backstab & Penetration', source: 'Abyssal Shop' },
  { id: 'rel-4', name: 'Galeshear Blade', setName: 'Tempest Crest', rarity: 'Legendary', slot: 'Blade', bonus: '+12% Aero DMG & +1 Move Range', source: 'Deepwood Boss' },
  { id: 'rel-5', name: 'Codex of Hieromon', setName: 'Astral Compass', rarity: 'Mythic', slot: 'Tome', bonus: '+20% Technique Scaling', source: 'Crucible T5+' },
  { id: 'rel-6', name: 'Azure Slime Sigil', setName: 'Tempest Collab', rarity: 'Mythic', slot: 'Sigil', bonus: '+16% Shield Strength & Hydro RES', source: 'Slime Collab Event' },
  { id: 'rel-7', name: 'Sunlit Porcelain Seal', setName: 'Noble Ritual', rarity: 'Epic', slot: 'Sigil', bonus: '+10% Companion Affinity & Healing', source: 'Chic Chores Event' },
  { id: 'rel-8', name: 'Frostpeak Astrolabe', setName: 'Astral Compass', rarity: 'Legendary', slot: 'Tome', bonus: '-1 Turn Cooldown on Battle Start', source: 'Frostpeaks Statue' },
];

export const WORLD_MAP_PINS: MapPin[] = [
  { id: 'pin-1', kingdom: 'Aethelburg', type: 'Chest', name: 'Royal Courtyard Gilded Chest', xPct: 53, yPct: 52, reward: 'Dawnium x120, Relic Shard x5' },
  { id: 'pin-2', kingdom: 'Aethelburg', type: 'Statue', name: 'Statue of the First Compass', xPct: 45, yPct: 57, reward: '+40 Stamina Cap & Teleport' },
  { id: 'pin-3', kingdom: 'Deepwood', type: 'Chest', name: 'Elder Oak Hidden Cache', xPct: 24, yPct: 33, reward: 'Skill Tome x4, Gold x15,000' },
  { id: 'pin-4', kingdom: 'Deepwood', type: 'Portal', name: 'Eldoria Warp Gate', xPct: 33, yPct: 45, reward: 'Fast Travel Unlocked' },
  { id: 'pin-5', kingdom: 'Deepwood', type: 'Plant', name: 'Moonpetal Herb Cluster', xPct: 21, yPct: 60, reward: 'Cookbook Ingredient x3', respawn: '4h' },
  { id: 'pin-6', kingdom: 'The Frostpeaks', type: 'Statue', name: 'Glacier Warden Shrine', xPct: 72, yPct: 20, reward: 'Primostar x80' },
  { id: 'pin-7', kingdom: 'The Frostpeaks', type: 'Portal', name: 'Rift of Astral Ice', xPct: 66, yPct: 14, reward: 'Boss Shortcut' },
  { id: 'pin-8', kingdom: 'Lake Arcanum', type: 'Chest', name: 'Sunken Watchtower Vault', xPct: 68, yPct: 36, reward: 'Legendary Relic Fragment x2' },
  { id: 'pin-9', kingdom: 'Lake Arcanum', type: 'Plant', name: 'Dewdrop Lotus Patch', xPct: 77, yPct: 54, reward: 'Affinity Tea Leaf x4', respawn: '2h' },
];

export const WHATS_NEW = [
  { dateDay: '8', dateMonth: 'Dec', tag: 'Updated', text: 'Server Calendar streamlined to 144-milestone Server Roadmap and 7:00 AM PHT daily reset clock.', route: '/calendar' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'New', text: 'Added Am I on Right Track?, Primostar Planner, Spending Tools & Treasure Hunt.', route: '/on-track' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'New', text: 'Before the Season Ends checklist, Guides hub, and fresh Community Loadouts added.', route: '/season-end' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'Improved', text: 'Class & Fantomon Tier Lists updated with T1–T8 summary & Codex/Tier List split.', route: '/class-tier-list' },
  { dateDay: '7', dateMonth: 'Dec', tag: 'Improved', text: 'Daily server reset calibrated to 7:00 AM Philippine Time (PHT).', route: '/calendar' },
  { dateDay: '6', dateMonth: 'Dec', tag: 'Improved', text: 'Dated events and weekly Grand Treasure Hunts integrated on your server roadmap.', route: '/treasure-hunt' },
  { dateDay: '5', dateMonth: 'Dec', tag: 'Updated', text: 'Full 376-skill Compendium and 21-Fantomon Codex updated.', route: '/fantomons' },
  { dateDay: '4', dateMonth: 'Dec', tag: 'New', text: 'Crucible T8 Boss Simulator damage multipliers calibrated.', route: '/boss-simulator' },
];

export const SEARCH_INDEX: SearchableItem[] = [
  ...DIRECTORY_SECTIONS.flatMap((sec) =>
    sec.groups.flatMap((g) =>
      g.items.map((item) => ({
        id: `page-${item.title}`,
        title: item.title,
        subtitle: item.description,
        category: sec.title,
        route: item.route,
        keywords: `${g.label} ${sec.title}`,
      }))
    )
  ),
  ...SKILLS_COMPENDIUM_ALL.map((s) => ({
    id: `skill-${s.id}`,
    title: s.name,
    subtitle: `${s.className} · ${s.kind} · ${s.rarity}`,
    category: 'Skill',
    route: '/skills',
    keywords: `${s.branch} ${s.element} ${s.rarity} ${s.description}`,
  })),
  ...COMPANIONS.map((c) => ({
    id: `comp-${c.id}`,
    title: c.name,
    subtitle: `${c.statBoost} · ${c.companionClass} · ${c.favoriteGift}`,
    category: 'Companion',
    route: '/companions',
    keywords: `${c.origin} ${c.statBoost} ${c.companionClass} ${c.favoriteGift}`,
  })),
  ...RELICS.map((r) => ({
    id: `rel-${r.id}`,
    title: r.name,
    subtitle: `${r.setName} Set · ${r.bonus}`,
    category: 'Relic',
    route: '/relics',
    keywords: `${r.rarity} ${r.slot}`,
  })),
  ...FANTOMONS.map((f) => ({
    id: `fan-${f.id}`,
    title: f.name,
    subtitle: `${f.role} · ${f.rarity}`,
    category: 'Fantomon',
    route: '/fantomons',
    keywords: `${f.role} ${f.rarity} ${f.babySkills.map((s) => s.name).join(' ')}`,
  })),
];
