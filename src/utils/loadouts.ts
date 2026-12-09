import { GAME_CLASSES, SKILL_CLASS_ID_BY_SKILL_ID } from '../data/classesData';
import { SKILLS_COMPENDIUM_ALL, CompendiumSkill } from '../data/skillsCompendiumData';
import { FANTOMONS } from '../data/fantomonsData';

export const LOADOUT_MODES = [
  'Arena',
  'Fantasia Ascent',
  'Terrain Quest',
  'Crucible of Hieromon',
  'Split Mirage',
  'Void Rift',
  'Chaos Tyrant',
  '2v2 Tournament',
  '4v4 Tournament',
  'Dungeon',
  'Other',
] as const;

export type LoadoutMode = (typeof LOADOUT_MODES)[number];

export interface CommunityLoadout {
  id: string;
  classId: number;
  title: string;
  author: string;
  mode: LoadoutMode;
  modes: LoadoutMode[];
  techniques: string[]; // skill ids like 'sk-10015'
  charms: string[]; // skill ids
  fantomons: string[]; // fantomon ids
  note: string;
  votes: number;
  createdAt: number;
}

export interface LoadoutDraftInput {
  classId: number;
  title: string;
  author: string;
  mode: LoadoutMode;
  modes: LoadoutMode[];
  techniques: string[];
  charms: string[];
  fantomons: string[];
  note: string;
}

export function extractNumericSkillId(skillId: string): number {
  const num = Number(skillId.replace(/^(sk-|skill-)/, ''));
  return Number.isFinite(num) ? num : -1;
}

export function getSkillsForClassChain(classId: number): {
  techniques: CompendiumSkill[];
  charms: CompendiumSkill[];
} {
  const target = GAME_CLASSES.find((c) => c.id === classId);
  if (!target) return { techniques: [], charms: [] };

  const chainClassIds = new Set(
    target.chain
      .map((code) => GAME_CLASSES.find((c) => c.code === code)?.id)
      .filter((id): id is number => id !== undefined)
  );

  const pool = SKILLS_COMPENDIUM_ALL.filter((sk) => {
    const ownerId = SKILL_CLASS_ID_BY_SKILL_ID[extractNumericSkillId(sk.id)];
    return ownerId !== undefined && chainClassIds.has(ownerId);
  });

  return {
    techniques: pool.filter((s) => s.kind === 'Technique'),
    charms: pool.filter((s) => s.kind === 'Charm'),
  };
}

const URL_PATTERN = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|net|org|gg|io|tv)\b)/i;

export function validateLoadoutDraft(draft: LoadoutDraftInput): string | null {
  const cls = GAME_CLASSES.find((c) => c.id === draft.classId);
  if (!cls) return 'Pick a class.';
  if (!LOADOUT_MODES.includes(draft.mode)) return 'Pick a game mode.';
  if (draft.modes.some((m) => !LOADOUT_MODES.includes(m))) return 'Pick valid game modes.';

  const { techniques: allowedTechs, charms: allowedCharms } = getSkillsForClassChain(draft.classId);

  if (draft.techniques.length === 0) return 'Pick at least one Technique.';
  if (draft.techniques.length > 4 || draft.charms.length > 4) {
    return 'At most 4 Techniques and 4 Charms.';
  }
  if (
    new Set(draft.techniques).size !== draft.techniques.length ||
    new Set(draft.charms).size !== draft.charms.length
  ) {
    return 'Each skill can only be picked once.';
  }

  const techIds = new Set(allowedTechs.map((s) => s.id));
  const charmIds = new Set(allowedCharms.map((s) => s.id));
  if (
    draft.techniques.some((id) => !techIds.has(id)) ||
    draft.charms.some((id) => !charmIds.has(id))
  ) {
    return 'A picked skill is not available to this class line.';
  }

  if (
    draft.fantomons.length > 3 ||
    new Set(draft.fantomons).size !== draft.fantomons.length ||
    draft.fantomons.some((id) => !FANTOMONS.some((f) => f.id === id))
  ) {
    return 'Pick up to 3 different Fantomons.';
  }

  if (draft.title.trim().length > 60) return 'Titles are limited to 60 characters.';
  if (draft.author.trim().length > 24) return 'Author names are limited to 24 characters.';
  if (draft.note.trim().length > 1500) return 'Notes are limited to 1500 characters.';

  if (
    URL_PATTERN.test(draft.title) ||
    URL_PATTERN.test(draft.author) ||
    URL_PATTERN.test(draft.note)
  ) {
    return 'Links are not allowed in loadouts.';
  }

  return null;
}

export function sortCommunityLoadouts(items: CommunityLoadout[]): CommunityLoadout[] {
  return [...items].sort((a, b) => b.votes - a.votes || b.createdAt - a.createdAt);
}
