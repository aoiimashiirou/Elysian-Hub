export type ClassLineKey = 'duelist' | 'knight' | 'sorcerer' | 'sage';

export interface ClassRegionItem {
  line: ClassLineKey;
  name: string;
  siteClassId: number;
  icon: string;
}

export interface ClassRegionGroup {
  id: string;
  label: string;
  name: string;
  subtitle: string;
  rank: number;
  upcoming?: boolean;
  classes: ClassRegionItem[];
}

export const CLASS_LINE_LABELS: Record<ClassLineKey, string> = {
  duelist: 'Duelist line',
  knight: 'Knight line',
  sorcerer: 'Sorcerer line',
  sage: 'Sage line',
};

export const CLASS_LINE_COLORS: Record<ClassLineKey, string> = {
  knight: 'text-sky-300 border-sky-400/35 bg-sky-500/15',
  duelist: 'text-rose-300 border-rose-400/35 bg-rose-500/15',
  sorcerer: 'text-amber-300 border-amber-400/35 bg-amber-400/15',
  sage: 'text-purple-300 border-purple-400/35 bg-purple-500/15',
};

export const CLASS_REGIONS: ClassRegionGroup[] = [
  {
    id: 't1',
    label: 'T1',
    name: 'Verdantglade',
    subtitle: '1st class · Warrior & Mage',
    rank: 1,
    classes: [
      { line: 'duelist', name: 'Warrior', siteClassId: 1, icon: '/src/assets/classes/class-1.webp' },
      { line: 'sorcerer', name: 'Mage', siteClassId: 2, icon: '/src/assets/classes/class-2.webp' },
    ],
  },
  {
    id: 't2',
    label: 'T2',
    name: 'Cinder Ridge',
    subtitle: '2nd class advancement at Lv.44',
    rank: 2,
    classes: [
      { line: 'knight', name: 'Knight', siteClassId: 3, icon: '/src/assets/classes/class-3.webp' },
      { line: 'duelist', name: 'Duelist', siteClassId: 4, icon: '/src/assets/classes/class-4.webp' },
      { line: 'sorcerer', name: 'Sorcerer', siteClassId: 5, icon: '/src/assets/classes/class-5.webp' },
      { line: 'sage', name: 'Sage', siteClassId: 6, icon: '/src/assets/classes/class-6.webp' },
    ],
  },
  {
    id: 't3',
    label: 'T3',
    name: 'Aqualis',
    subtitle: '3rd class advancement & reclass unlock at Lv.82',
    rank: 3,
    classes: [
      { line: 'sorcerer', name: 'Archmage', siteClassId: 9, icon: '/src/assets/classes/class-9.webp' },
      { line: 'duelist', name: 'Berserker', siteClassId: 8, icon: '/src/assets/classes/class-8.webp' },
      { line: 'knight', name: 'Paladin', siteClassId: 7, icon: '/src/assets/classes/class-7.webp' },
      { line: 'sage', name: 'Arcanist', siteClassId: 10, icon: '/src/assets/classes/class-10.webp' },
    ],
  },
  {
    id: 't4',
    label: 'T4',
    name: 'Loong Haven',
    subtitle: '4th class advancement at Lv.106',
    rank: 4,
    classes: [
      { line: 'duelist', name: 'Conqueror', siteClassId: 12, icon: '/src/assets/classes/class-12.webp' },
      { line: 'sorcerer', name: 'Destroyer', siteClassId: 13, icon: '/src/assets/classes/class-13.webp' },
      { line: 'knight', name: 'Guardian', siteClassId: 11, icon: '/src/assets/classes/class-11.webp' },
      { line: 'sage', name: 'Dominator', siteClassId: 14, icon: '/src/assets/classes/class-14.webp' },
    ],
  },
  {
    id: 't5',
    label: 'T5',
    name: 'Aethyris',
    subtitle: '5th class advancement at Lv.136',
    rank: 5,
    classes: [
      { line: 'sage', name: 'Prophet', siteClassId: 18, icon: '/src/assets/classes/class-18.webp' },
      { line: 'sorcerer', name: 'Magister', siteClassId: 17, icon: '/src/assets/classes/class-17.webp' },
      { line: 'knight', name: 'Templar', siteClassId: 15, icon: '/src/assets/classes/class-15.webp' },
      { line: 'duelist', name: 'Ravager', siteClassId: 16, icon: '/src/assets/classes/class-16.webp' },
    ],
  },
  {
    id: 't6',
    label: 'T6',
    name: 'Harpadia',
    subtitle: '6th class advancement at Lv.172',
    rank: 6,
    classes: [
      { line: 'duelist', name: 'Marauder', siteClassId: 20, icon: '/src/assets/classes/class-20.webp' },
      { line: 'sorcerer', name: 'Arcanarch', siteClassId: 21, icon: '/src/assets/classes/class-21.webp' },
      { line: 'knight', name: 'Justicar', siteClassId: 19, icon: '/src/assets/classes/class-19.webp' },
      { line: 'sage', name: 'Hierarch', siteClassId: 22, icon: '/src/assets/classes/class-22.webp' },
    ],
  },
  {
    id: 't7',
    label: 'T7',
    name: 'Ignis',
    subtitle: '7th class advancement at Lv.198',
    rank: 7,
    classes: [
      { line: 'sorcerer', name: 'Thaumaturge', siteClassId: 25, icon: '/src/assets/classes/class-25.webp' },
      { line: 'knight', name: 'Vindicator', siteClassId: 23, icon: '/src/assets/classes/class-23.webp' },
      { line: 'duelist', name: 'Doomreaver', siteClassId: 24, icon: '/src/assets/classes/class-24.webp' },
      { line: 'sage', name: 'Demiurge', siteClassId: 26, icon: '/src/assets/classes/class-26.webp' },
    ],
  },
  {
    id: 't8',
    label: 'T8',
    name: 'Aeperis',
    subtitle: '8th class advancement at Lv.230',
    rank: 8,
    upcoming: true,
    classes: [
      { line: 'knight', name: 'Vindicator VIII', siteClassId: 27, icon: '/src/assets/classes/class-27.webp' },
      { line: 'duelist', name: 'Doomreaver VIII', siteClassId: 28, icon: '/src/assets/classes/class-28.webp' },
      { line: 'sorcerer', name: 'Thaumaturge VIII', siteClassId: 29, icon: '/src/assets/classes/class-29.webp' },
      { line: 'sage', name: 'Demiurge VIII', siteClassId: 30, icon: '/src/assets/classes/class-30.webp' },
    ],
  },
];
