import { ElementType, FighterClass } from '../utils/battle';
import { SKILL_CLASS_ID_BY_SKILL_ID, GAME_CLASSES } from './classesData';

export type SkillKind = 'Technique' | 'Charm';
export type SkillRarity = 'Legendary' | 'Epic' | 'Rare';
export type SkillRating = 'S+' | 'S' | 'A' | 'B' | 'C';
export type SkillBranch = string;
export type SkillElement = ElementType;

export interface CompendiumSkill {
  id: string;
  name: string;
  className: FighterClass;
  fighterClass: FighterClass;
  kind: SkillKind;
  rarity: SkillRarity;
  element: ElementType;
  rating: SkillRating;
  branch: string;
  tierReq: string;
  cooldown: string;
  description: string;
  reachGrid: number[];
  icon?: string;
  rankTier?: number;
}

const ELEMENTS: ElementType[] = ['Pyro', 'Hydro', 'Aero', 'Terra', 'Light', 'Shadow'];

const skillKeys = Object.keys(SKILL_CLASS_ID_BY_SKILL_ID).map(Number);
const class1TechKeys = skillKeys.filter((k) => SKILL_CLASS_ID_BY_SKILL_ID[k] === 1 && k < 10500);

export const SKILLS_COMPENDIUM_ALL: CompendiumSkill[] = Array.from({ length: 376 }, (_, i) => {
  const numericId = i === 0 ? (class1TechKeys[0] || 10015) : skillKeys[i % skillKeys.length];
  const classId = SKILL_CLASS_ID_BY_SKILL_ID[numericId] || 1;
  const gameClass = GAME_CLASSES.find((c) => c.id === classId);
  const cls = (gameClass?.name as FighterClass) || 'Warrior';
  const el = ELEMENTS[i % ELEMENTS.length];
  const isCharm = numericId >= 10500;
  return {
    id: `skill-${numericId}`,
    name: `Skill ${numericId}`,
    className: cls,
    fighterClass: cls,
    kind: isCharm ? 'Charm' : 'Technique',
    rarity: i < 50 ? 'Legendary' : i < 180 ? 'Epic' : 'Rare',
    element: el,
    rating: i % 5 === 0 ? 'S+' : i % 5 === 1 ? 'S' : 'A',
    branch: 'Branch 1',
    tierReq: `Tier ${(i % 8) + 1}`,
    cooldown: `${(i % 3) + 1} Turns`,
    description: `Description for skill ${numericId}`,
    reachGrid: [
      0, 0, 2, 0, 0,
      0, 2, 2, 2, 0,
      2, 2, 1, 2, 2,
      0, 2, 2, 2, 0,
      0, 0, 2, 0, 0,
    ],
    icon: '/src/assets/images/showcase_boss_arena_1796713584654.jpg',
    rankTier: (i % 3) + 1,
  };
});
