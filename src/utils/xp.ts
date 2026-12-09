export interface SeasonConfig {
  id: 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6';
  name: string;
  subtitle: string;
  tierLabel: string;
  capLevel: number;
  maxLevel: number;
  baseScale: number;
}

export const SEASONS: SeasonConfig[] = [
  {
    id: 'S1',
    name: 'Season 1',
    subtitle: 'Witching Hours',
    tierLabel: 'Expert, cap 100',
    capLevel: 100,
    maxLevel: 250,
    baseScale: 1.0,
  },
  {
    id: 'S2',
    name: 'Season 2',
    subtitle: 'Crimson Tide',
    tierLabel: 'Master, cap 140',
    capLevel: 140,
    maxLevel: 300,
    baseScale: 1.35,
  },
  {
    id: 'S3',
    name: 'Season 3',
    subtitle: 'Celestial Spire',
    tierLabel: 'Grandmaster, cap 180',
    capLevel: 180,
    maxLevel: 360,
    baseScale: 1.7,
  },
  {
    id: 'S4',
    name: 'Season 4',
    subtitle: 'Obsidian Vault',
    tierLabel: 'Mythic, cap 220',
    capLevel: 220,
    maxLevel: 420,
    baseScale: 2.1,
  },
  {
    id: 'S5',
    name: 'Season 5',
    subtitle: 'Astral Horizon',
    tierLabel: 'Paragon, cap 260',
    capLevel: 260,
    maxLevel: 480,
    baseScale: 2.55,
  },
  {
    id: 'S6',
    name: 'Season 6',
    subtitle: 'Eternal Crown',
    tierLabel: 'Ascended, cap 300',
    capLevel: 300,
    maxLevel: 540,
    baseScale: 3.0,
  },
];

export function getSeasonConfig(seasonId: SeasonConfig['id']): SeasonConfig {
  return SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0];
}

/**
 * Computes XP required to advance from `level` to `level + 1`.
 * Calibrated so S1 Lv 50 -> 51 is ~33,168 XP and Lv 50 -> 100 totals ~15.8M XP.
 */
export function getXpForNextLevel(
  seasonId: SeasonConfig['id'],
  level: number
): number {
  const season = getSeasonConfig(seasonId);
  if (level < 1) return 0;
  if (level >= season.maxLevel) return 0;

  let base: number;
  if (level < 60) {
    base = 1200 + Math.pow(level, 2.58) * 1.32;
  } else if (level <= season.capLevel) {
    const pre60 = 1200 + Math.pow(59, 2.58) * 1.32;
    const step = level - 59;
    base = pre60 + Math.pow(step, 2.18) * 350;
  } else {
    const capXp = 1200 + Math.pow(59, 2.58) * 1.32 + Math.pow(Math.max(1, season.capLevel - 59), 2.18) * 350;
    const seasonLvl = level - season.capLevel;
    base = capXp + seasonLvl * 26_500 + Math.pow(seasonLvl, 1.65) * 950;
  }

  return Math.round(base * season.baseScale);
}

export interface XpMilestone {
  level: number;
  xpFromStart: number;
  isTarget: boolean;
}

export interface XpPlanResult {
  season: SeasonConfig;
  currentLevel: number;
  targetLevel: number;
  xpStillNeeded: number;
  xpToNextLevel: number;
  levelsToGain: number;
  hoursNeeded: number | null;
  timeFormatted: string;
  milestones: XpMilestone[];
  chartPoints: { level: number; xp: number; isInClimb: boolean; isSeasonLevel: boolean }[];
}

export function formatHoursToReadable(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return '0m';
  const totalMinutes = Math.round(hours * 60);
  const days = Math.floor(totalMinutes / (60 * 24));
  const remHours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `${days}d ${remHours}h ${mins}m`;
  if (remHours > 0) return `${remHours}h ${mins}m`;
  return `${mins}m`;
}

export function calculateXpPlan(params: {
  seasonId: SeasonConfig['id'];
  currentLevel: number;
  targetLevel: number;
  earnedTowardNext: number;
  xpPerHour: number;
}): XpPlanResult {
  const season = getSeasonConfig(params.seasonId);
  const currentLevel = Math.max(1, Math.min(season.maxLevel - 1, Math.floor(params.currentLevel)));
  const targetLevel = Math.max(
    currentLevel + 1,
    Math.min(season.maxLevel, Math.floor(params.targetLevel))
  );

  const rawNext = getXpForNextLevel(season.id, currentLevel);
  const earned = Math.max(0, Math.min(rawNext - 1, Math.floor(params.earnedTowardNext || 0)));
  const xpToNextLevel = Math.max(0, rawNext - earned);

  let cumulative = 0;
  const milestones: XpMilestone[] = [];
  for (let lvl = currentLevel; lvl < targetLevel; lvl++) {
    const stepXp = lvl === currentLevel ? xpToNextLevel : getXpForNextLevel(season.id, lvl);
    cumulative += stepXp;
    const nextLvl = lvl + 1;
    if (
      nextLvl === targetLevel ||
      (nextLvl % 10 === 0 && nextLvl > currentLevel && nextLvl < targetLevel)
    ) {
      milestones.push({
        level: nextLvl,
        xpFromStart: cumulative,
        isTarget: nextLvl === targetLevel,
      });
    }
  }

  const xpPerHour = Math.max(0, Number(params.xpPerHour) || 0);
  const hoursNeeded = xpPerHour > 0 ? cumulative / xpPerHour : null;
  const timeFormatted =
    hoursNeeded === null ? 'Enter XP/hour' : formatHoursToReadable(hoursNeeded);

  const chartPoints: XpPlanResult['chartPoints'] = [];
  const step = Math.max(1, Math.floor(season.maxLevel / 62));
  for (let lvl = 2; lvl <= season.maxLevel; lvl += step) {
    chartPoints.push({
      level: lvl,
      xp: getXpForNextLevel(season.id, lvl - 1),
      isInClimb: lvl > currentLevel && lvl <= targetLevel,
      isSeasonLevel: lvl > season.capLevel,
    });
  }

  return {
    season,
    currentLevel,
    targetLevel,
    xpStillNeeded: cumulative,
    xpToNextLevel,
    levelsToGain: targetLevel - currentLevel,
    hoursNeeded,
    timeFormatted,
    milestones: milestones.slice(0, 6),
    chartPoints,
  };
}
