import { ElementType, FighterClass } from '../utils/battle';
import { SearchableItem } from '../utils/search';
import { COMPANIONS } from './companionsData';
import { FANTOMONS } from './fantomonsData';
import { SKILLS_COMPENDIUM_ALL } from './skillsCompendiumData';
import { RELICS_CATALOG } from './relicsData';
import { GEM_FAMILIES } from './gemsData';
import { COOKBOOK_DISHES, COOKBOOK_INGREDIENTS } from './cookbookData';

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
  { label: 'Skills', value: '376', color: 'text-sky-300', glow: 'from-sky-500/20 to-transparent' },
  { label: 'Relics', value: '1,130', color: 'text-rose-400', glow: 'from-rose-500/20 to-transparent' },
  { label: 'Companions', value: '50', color: 'text-emerald-300', glow: 'from-emerald-500/20 to-transparent' },
  { label: 'Fantomons', value: '21', color: 'text-teal-300', glow: 'from-teal-500/20 to-transparent' },
];

export interface FeaturedSlide {
  id: string;
  title: string;
  tabLabel: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  route: string;
  image: string;
  displayKind: 'image' | 'gantt';
  accent: string;
  ctaClass: string;
}

export const FEATURED_SLIDES: FeaturedSlide[] = [
  {
    id: 'fantomons',
    title: 'Fantomon Codex',
    tabLabel: 'Fantomons',
    description:
      'All 21 Fantomons with Baby & Adult forms, cooldowns, stat curves, and community tier rankings.',
    bullets: [
      'All 21 Fantomons',
      'Baby & Adult skills',
      'Stat growth preview',
      'Community tier votes',
    ],
    ctaLabel: 'Open Fantomon Codex',
    route: '/fantomons',
    image: 'https://swordxstaff-compass.com/assets/pet-1611-Dv1MOx1x.png',
    displayKind: 'image',
    accent: 'from-teal-500/20 via-sky-500/10 to-transparent',
    ctaClass: 'bg-teal-400 text-[#06151c] hover:bg-teal-300',
  },
  {
    id: 'top-up-rewards',
    title: 'Top-Up Rewards',
    tabLabel: 'Top-Up Rewards',
    description:
      'Every Stellaris Top-Up Reward tier from ~₱320 to ~₱9,600,000 (est. PHP) with full reward icons and wardrobe sets.',
    bullets: [
      '75 Stellaris tiers',
      'Wardrobe & Stat Dishes',
      'Spend progress tracker',
      'Set previews',
    ],
    ctaLabel: 'Open Top-Up Rewards',
    route: '/top-up-rewards',
    image: 'https://swordxstaff-compass.com/assets/stellaris-reward-37431-CaD2yOS0.webp',
    displayKind: 'image',
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    ctaClass: 'bg-rose-400 text-[#06151c] hover:bg-rose-300',
  },
  {
    id: 'calendar',
    title: 'Server Calendar',
    tabLabel: 'Calendar',
    description: 'Live events, the daily reset and your server-day roadmap.',
    bullets: ['Live countdowns', 'Every event in full', 'Your server’s roadmap'],
    ctaLabel: 'Open Calendar',
    route: '/calendar',
    image: '',
    displayKind: 'gantt',
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    ctaClass: 'bg-sky-400 text-[#06151c] hover:bg-sky-300',
  },
  {
    id: 'companions',
    title: 'Companion Codex',
    tabLabel: 'Companions',
    description: 'All 50 companions grouped by stat bonus, class and favorite gifts.',
    bullets: ['All 50 companions', 'Stat boost groups', 'Favorite gifts'],
    ctaLabel: 'Open Companions',
    route: '/companions',
    image: 'https://swordxstaff-compass.com/assets/companion-10608-z_Nq_e_e.webp',
    displayKind: 'image',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    ctaClass: 'bg-emerald-400 text-[#06151c] hover:bg-emerald-300',
  },
  {
    id: 'relics',
    title: 'Relic Collection Hub',
    tabLabel: 'Relics',
    description:
      'All 1,130 relics across 8 kingdoms with set bonuses, elemental orbs, and drop sources.',
    bullets: ['All 1,130 relics', '8 kingdom checkpoints', 'Set bonus & drop sources'],
    ctaLabel: 'Open Relic Hub',
    route: '/relics',
    image: 'https://swordxstaff-compass.com/assets/gear-treasure_61301-D8d8LzkW.webp',
    displayKind: 'image',
    accent: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    ctaClass: 'bg-indigo-400 text-[#06151c] hover:bg-indigo-300',
  },
  {
    id: 'skills',
    title: 'Skills Compendium',
    tabLabel: 'Skills',
    description: 'Every class skill tree, tier by tier, with reach diagrams.',
    bullets: ['Every class tree', 'Tier by tier', 'Reach diagrams'],
    ctaLabel: 'Open Skills',
    route: '/skills',
    image: 'https://swordxstaff-compass.com/assets/skill-86-B0Ml-yj3.webp',
    displayKind: 'image',
    accent: 'from-cyan-500/20 via-indigo-500/10 to-transparent',
    ctaClass: 'bg-cyan-400 text-[#06151c] hover:bg-cyan-300',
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
  { rank: 6, title: 'Primostar Calculator', subtitle: 'Haul & Astral Pact planner…', route: '/primostar-calculator', accent: 'from-teal-500/20 to-sky-500/5' },
];

export const DIRECTORY_SECTIONS: DirectorySection[] = [
  {
    id: 'events-servers',
    title: 'Events & Servers',
    subtitle: 'What is live, when the day resets, and how to prepare for season change.',
    accent: 'orange',
    accentHex: '#38bdf8',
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
    accentHex: '#34d399',
    groups: [
      {
        label: 'Levels & growth',
        items: [
          { title: 'Am I on right track?', description: 'Compare power vs server day, Rank Dungeon thresholds, and Open Raids.', route: '/on-track', badge: 'NEW' },
          { title: 'Levels & Pace', description: 'The XP and hours to your target level, in any season.', route: '/xp-calculator' },
          { title: 'Primostar Calculator', description: "Your Primostars at Season's End across S1–S5 level floors.", route: '/primostar-calculator', badge: 'UPDATED' },
          { title: 'Astral Pact Planner', description: 'Plot unlocked constellation stars and permanent stat bonuses.', route: '/primostar-planner', badge: 'NEW' },
          { title: 'Cart Upgrades', description: 'What each Cart part makes per hour, storage cap, and exact upgrade costs.', route: '/cart', badge: 'UPDATED' },
          { title: 'Dungeons & Challenges', description: 'Every daily dungeon room map, monster count, and rating chest tables across kingdoms.', route: '/dungeons', badge: 'NEW' },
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
    accentHex: '#818cf8',
    groups: [
      {
        label: 'Your hero',
        items: [
          { title: 'Gems', description: 'All 8 gem families, gear slots, Tier 1–15 scaling percentages, and merge costs.', route: '/gems', badge: 'UPDATED' },
          { title: 'Relic Collection Hub', description: 'The 1,130-relic catalog across 8 kingdoms, with your collection, set bonuses, and sources.', route: '/relics', badge: 'UPDATED' },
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
          { title: 'Dungeons & Challenges', description: 'Every daily dungeon room map, monster count, and rating chest tables across kingdoms.', route: '/dungeons' },
        ],
      },
      {
        label: 'Kitchen & cooking',
        items: [
          { title: 'Cookbook', description: 'All 95 cooked dishes, combat & permanent buffs, pantry planner, and ingredient drop locations.', route: '/cookbook', badge: 'UPDATED' },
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

export const WHATS_NEW = [
  { dateDay: '8', dateMonth: 'Dec', tag: 'Updated', text: 'Relic Collection Hub upgraded with all 1,130 relics, Gems database, and 95-dish Cookbook.', route: '/relics' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'Updated', text: 'Server Calendar streamlined to 144-milestone Server Roadmap and 7:00 AM PHT daily reset clock.', route: '/calendar' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'New', text: 'Added Am I on Right Track?, Primostar Planner, Spending Tools & Treasure Hunt.', route: '/on-track' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'New', text: 'Before the Season Ends checklist, Guides hub, and fresh Community Loadouts added.', route: '/season-end' },
  { dateDay: '8', dateMonth: 'Dec', tag: 'Improved', text: 'Class & Fantomon Tier Lists updated with T1–T8 summary & Codex/Tier List split.', route: '/class-tier-list' },
  { dateDay: '7', dateMonth: 'Dec', tag: 'Improved', text: 'Daily server reset calibrated to 7:00 AM Philippine Time (PHT).', route: '/calendar' },
  { dateDay: '6', dateMonth: 'Dec', tag: 'Improved', text: 'Dated events and weekly Grand Treasure Hunts integrated on your server roadmap.', route: '/treasure-hunt' },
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
  ...RELICS_CATALOG.map((r) => ({
    id: `rel-${r.id}`,
    title: r.name,
    subtitle: `${r.rarity}${r.kingdom ? ` · ${r.kingdom}` : ''} · ${r.stats.join(', ')} ${r.statValue}`,
    category: 'Relic',
    route: '/relics',
    keywords: `${r.rarity} ${r.element ?? ''} ${r.kingdom ?? ''} ${r.stats.join(' ')}`,
  })),
  ...GEM_FAMILIES.map((g) => ({
    id: `gem-${g.name.toLowerCase()}`,
    title: g.name,
    subtitle: `${g.slots.join(' · ')} · ${g.effect}`,
    category: 'Gem',
    route: '/gems',
    keywords: `${g.slots.join(' ')} ${g.effect} ${g.about}`,
  })),
  ...COOKBOOK_DISHES.map((d) => ({
    id: `dish-${d.id}`,
    title: d.name,
    subtitle: d.buff
      ? `${d.buff.kingdom} · ${d.buff.combat.map((c) => `${c.stat} ${c.value}`).join(', ')}`
      : 'Cooked healing dish',
    category: 'Cookbook',
    route: '/cookbook',
    keywords: `${d.buff?.kingdom ?? ''} ${d.buff?.combat.map((c) => c.stat).join(' ') ?? ''} ${d.buff?.ingredients?.join(' ') ?? ''}`,
  })),
  ...COOKBOOK_INGREDIENTS.map((ing) => ({
    id: `ing-${ing.id}`,
    title: ing.name,
    subtitle: `${ing.rarity} · ${ing.regions.join(', ') || 'Shop / Special'}`,
    category: 'Ingredient',
    route: '/cookbook',
    keywords: `${ing.regions.join(' ')} ${ing.sources.map((s) => s.type).join(' ')}`,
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
