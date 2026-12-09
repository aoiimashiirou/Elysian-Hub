export type PrimostarSeasonNumber = 1 | 2 | 3 | 4 | 5;

export interface PrimostarSeasonSpec {
  season: PrimostarSeasonNumber;
  label: string;
  seasonName: string;
  cap: number;
  maxLevelsAboveCap: number;
  rank: string;
  rankName: string;
  fixed: number;
  divisor: number;
  points: {
    char: number;
    gear: number;
    skill: number;
    pet: number;
    relic: number;
  };
  grades: [number, number, number, number, number, number, number]; // C, B, A, S, SS, SSS thresholds
  floor: {
    gear: number;
    skill: number;
    pet: number;
    relic: number;
  };
  slotCounts: {
    gear: number;
    skill: number;
    pet: number;
    relic: number;
  };
}

export const PRIMOSTAR_GRADE_LABELS = ['Unrated', 'C', 'B', 'A', 'S', 'SS', 'SSS'] as const;

export const PRIMOSTAR_SEASONS: PrimostarSeasonSpec[] = [
  {
    season: 1,
    label: 'Season 1',
    seasonName: 'Witching Hours',
    cap: 100,
    maxLevelsAboveCap: 40,
    rank: 'Silver',
    rankName: 'Expert III',
    fixed: 10,
    divisor: 100,
    points: { char: 100, gear: 38, skill: 13, pet: 14, relic: 57 },
    grades: [0, 3900, 6200, 8500, 10800, 11900, 13100],
    floor: { gear: 100, skill: 100, pet: 100, relic: 10 },
    slotCounts: { gear: 6, skill: 8, pet: 6, relic: 8 },
  },
  {
    season: 2,
    label: 'Season 2',
    seasonName: 'Crossed Paths',
    cap: 130,
    maxLevelsAboveCap: 40,
    rank: 'Gold',
    rankName: 'Champion III',
    fixed: 45,
    divisor: 27,
    points: { char: 100, gear: 18, skill: 7, pet: 8, relic: 33 },
    grades: [0, 4800, 7600, 10400, 13100, 14500, 15900],
    floor: { gear: 130, skill: 130, pet: 130, relic: 13 },
    slotCounts: { gear: 6, skill: 8, pet: 6, relic: 10 },
  },
  {
    season: 3,
    label: 'Season 3',
    seasonName: 'Finale of Chaos',
    cap: 160,
    maxLevelsAboveCap: 50,
    rank: 'Saint',
    rankName: 'Master III',
    fixed: 65,
    divisor: 13,
    points: { char: 100, gear: 14, skill: 5, pet: 6, relic: 26 },
    grades: [0, 9300, 14700, 20000, 25400, 28000, 30700],
    floor: { gear: 160, skill: 160, pet: 160, relic: 16 },
    slotCounts: { gear: 6, skill: 8, pet: 6, relic: 12 },
  },
  {
    season: 4,
    label: 'Season 4',
    seasonName: 'Bizarre Spectacle',
    cap: 190,
    maxLevelsAboveCap: 50,
    rank: 'Legend',
    rankName: 'Paragon III',
    fixed: 120,
    divisor: 7,
    points: { char: 100, gear: 17, skill: 5, pet: 11, relic: 28 },
    grades: [0, 9500, 14900, 20300, 25800, 28500, 31200],
    floor: { gear: 190, skill: 190, pet: 190, relic: 19 },
    slotCounts: { gear: 6, skill: 8, pet: 6, relic: 14 },
  },
  {
    season: 5,
    label: 'Season 5',
    seasonName: 'Frostfire Anthem',
    cap: 220,
    maxLevelsAboveCap: 50,
    rank: 'Angel',
    rankName: 'Saint III',
    fixed: 150,
    divisor: 4,
    points: { char: 100, gear: 18, skill: 6, pet: 12, relic: 30 },
    grades: [0, 10000, 15700, 21400, 27100, 30000, 32800],
    floor: { gear: 220, skill: 220, pet: 220, relic: 22 },
    slotCounts: { gear: 6, skill: 8, pet: 6, relic: 16 },
  },
];

export interface PrimostarCalcInput {
  season: PrimostarSeasonNumber;
  charAboveCap: number;
  gearAboveFloor: number;
  skillAboveFloor: number;
  petAboveFloor: number;
  relicAboveFloor: number;
  extraDailyPoints?: number;
  daysLeft?: number;
}

export interface PrimostarCalcResult {
  spec: PrimostarSeasonSpec;
  breakdown: {
    char: number;
    gear: number;
    skill: number;
    pet: number;
    relic: number;
    projected: number;
  };
  totalPoints: number;
  primostars: number;
  grade: string;
  nextGrade: string | null;
  pointsToNextGrade: number;
  starsToNextGrade: number;
  progressRatio: number;
}

export function calculatePrimostarHaul(input: PrimostarCalcInput): PrimostarCalcResult {
  const spec = PRIMOSTAR_SEASONS.find((s) => s.season === input.season) ?? PRIMOSTAR_SEASONS[0];
  const char = Math.max(0, Math.floor(input.charAboveCap)) * spec.points.char;
  const gear = Math.max(0, Math.floor(input.gearAboveFloor)) * spec.points.gear;
  const skill = Math.max(0, Math.floor(input.skillAboveFloor)) * spec.points.skill;
  const pet = Math.max(0, Math.floor(input.petAboveFloor)) * spec.points.pet;
  const relic = Math.max(0, Math.floor(input.relicAboveFloor)) * spec.points.relic;
  const projected =
    Math.max(0, input.extraDailyPoints ?? 0) * Math.max(0, Math.floor(input.daysLeft ?? 0));

  const totalPoints = char + gear + skill + pet + relic + projected;
  const primostars = spec.fixed + Math.floor(totalPoints / spec.divisor);

  let gradeIndex = 0;
  for (let i = spec.grades.length - 1; i >= 0; i--) {
    if (totalPoints >= spec.grades[i]) {
      gradeIndex = i;
      break;
    }
  }

  const grade = PRIMOSTAR_GRADE_LABELS[gradeIndex];
  const nextGradeIndex = gradeIndex + 1 < PRIMOSTAR_GRADE_LABELS.length ? gradeIndex + 1 : null;
  const nextGrade = nextGradeIndex !== null ? PRIMOSTAR_GRADE_LABELS[nextGradeIndex] : null;
  const nextThreshold = nextGradeIndex !== null ? spec.grades[nextGradeIndex] : spec.grades[6];
  const pointsToNextGrade = Math.max(0, nextThreshold - totalPoints);
  const starsToNextGrade = Math.ceil(pointsToNextGrade / spec.divisor);
  const progressRatio = Math.min(1, totalPoints / Math.max(1, spec.grades[6]));

  return {
    spec,
    breakdown: { char, gear, skill, pet, relic, projected },
    totalPoints,
    primostars,
    grade,
    nextGrade,
    pointsToNextGrade,
    starsToNextGrade,
    progressRatio,
  };
}

export type AstralStatKey =
  | 'atk'
  | 'def'
  | 'hp'
  | 'spd'
  | 'ascension'
  | 'gemDrop'
  | 'dungeon2x'
  | 'expGain'
  | 'ironMine'
  | 'sandMine'
  | 'goldMine'
  | 'monsterCave';

export const ASTRAL_STAT_LABELS: Record<AstralStatKey, string> = {
  atk: 'ATK',
  def: 'DEF',
  hp: 'HP',
  spd: 'SPD',
  ascension: 'Gear Drop Ascension',
  gemDrop: 'Gem Drop Rate',
  dungeon2x: '2x Dungeon Rating',
  expGain: 'EXP Gain Boost',
  ironMine: 'Ironvein Pit Yield',
  sandMine: 'Dustfall Dune Yield',
  goldMine: 'Gilded Depths Yield',
  monsterCave: 'Dread Hollow Yield',
};

export type AstralMilestoneTuple = [number, AstralStatKey, number];

export interface AstralSeasonChapter {
  season: number;
  name: string;
  milestones: AstralMilestoneTuple[];
}

export const ASTRAL_PACT_SEASONS: AstralSeasonChapter[] = [
  {
    season: 1,
    name: 'Witching Hours',
    milestones: [
      [5, 'atk', 1], [10, 'ascension', 3], [15, 'def', 1], [20, 'gemDrop', 5],
      [25, 'hp', 1], [30, 'dungeon2x', 2], [35, 'spd', 1], [40, 'expGain', 2],
      [48, 'atk', 1], [56, 'ascension', 3], [64, 'def', 1], [72, 'dungeon2x', 2],
      [80, 'hp', 1], [88, 'gemDrop', 5], [96, 'spd', 1], [104, 'expGain', 2],
      [116, 'atk', 1], [128, 'ascension', 3], [140, 'def', 1], [152, 'gemDrop', 5],
      [164, 'hp', 1], [176, 'dungeon2x', 2], [188, 'spd', 1], [200, 'expGain', 2],
      [215, 'atk', 1], [230, 'ascension', 3], [245, 'def', 1], [260, 'gemDrop', 5],
      [275, 'hp', 1], [290, 'dungeon2x', 2], [305, 'spd', 1], [320, 'expGain', 2],
      [340, 'atk', 1], [360, 'ascension', 3], [380, 'def', 1], [400, 'gemDrop', 5],
      [420, 'hp', 1], [440, 'dungeon2x', 2], [460, 'spd', 1], [480, 'expGain', 2],
    ],
  },
  {
    season: 2,
    name: 'Crossed Paths',
    milestones: [
      [505, 'atk', 1], [530, 'ascension', 3], [555, 'def', 1], [580, 'gemDrop', 5],
      [605, 'hp', 1], [630, 'dungeon2x', 2], [655, 'spd', 1], [680, 'expGain', 2],
      [710, 'atk', 1], [740, 'ascension', 3], [770, 'def', 1], [800, 'gemDrop', 5],
      [830, 'hp', 1], [860, 'dungeon2x', 2], [890, 'spd', 1], [920, 'expGain', 2],
      [955, 'atk', 1], [990, 'ascension', 3], [1025, 'def', 1], [1060, 'gemDrop', 5],
      [1095, 'hp', 1], [1130, 'dungeon2x', 2], [1165, 'spd', 1], [1200, 'expGain', 2],
      [1240, 'atk', 1], [1280, 'ascension', 3], [1320, 'def', 1], [1360, 'gemDrop', 5],
      [1400, 'hp', 1], [1440, 'dungeon2x', 2], [1480, 'spd', 1], [1520, 'expGain', 2],
      [1565, 'atk', 1], [1610, 'ascension', 3], [1655, 'def', 1], [1700, 'gemDrop', 5],
      [1745, 'hp', 1], [1790, 'dungeon2x', 2], [1835, 'spd', 1], [1880, 'expGain', 2],
    ],
  },
  {
    season: 3,
    name: 'Finale of Chaos',
    milestones: [
      [1940, 'atk', 1], [2000, 'ascension', 3], [2060, 'def', 1], [2120, 'gemDrop', 5],
      [2180, 'hp', 1], [2240, 'dungeon2x', 2], [2300, 'spd', 1], [2360, 'expGain', 2],
      [2425, 'atk', 1], [2490, 'ascension', 3], [2555, 'def', 1], [2620, 'gemDrop', 5],
      [2685, 'hp', 1], [2750, 'dungeon2x', 2], [2815, 'spd', 1], [2880, 'expGain', 2],
      [2950, 'atk', 1], [3020, 'ascension', 3], [3090, 'def', 1], [3160, 'gemDrop', 5],
      [3230, 'hp', 1], [3300, 'dungeon2x', 2], [3370, 'spd', 1], [3440, 'expGain', 2],
      [3515, 'atk', 1], [3590, 'ascension', 3], [3665, 'def', 1], [3740, 'gemDrop', 5],
      [3815, 'hp', 1], [3890, 'dungeon2x', 2], [3965, 'spd', 1], [4040, 'expGain', 2],
      [4120, 'atk', 1], [4200, 'ascension', 3], [4280, 'def', 1], [4360, 'gemDrop', 5],
      [4440, 'hp', 1], [4520, 'dungeon2x', 2], [4600, 'spd', 1], [4680, 'expGain', 2],
    ],
  },
  {
    season: 4,
    name: 'Bizarre Spectacle',
    milestones: [
      [4770, 'atk', 1], [4860, 'ascension', 3], [4950, 'def', 1], [5040, 'gemDrop', 5],
      [5130, 'hp', 1], [5220, 'dungeon2x', 2], [5310, 'spd', 1], [5400, 'expGain', 2],
      [5500, 'atk', 1], [5600, 'ascension', 3], [5700, 'def', 1], [5800, 'gemDrop', 5],
      [5900, 'hp', 1], [6000, 'dungeon2x', 2], [6100, 'spd', 1], [6200, 'expGain', 2],
      [6310, 'atk', 1], [6420, 'ascension', 3], [6530, 'def', 1], [6640, 'gemDrop', 5],
      [6750, 'hp', 1], [6860, 'dungeon2x', 2], [6970, 'spd', 1], [7080, 'expGain', 2],
      [7200, 'atk', 1], [7320, 'ascension', 3], [7440, 'def', 1], [7560, 'gemDrop', 5],
      [7680, 'hp', 1], [7800, 'dungeon2x', 2], [7920, 'spd', 1], [8040, 'expGain', 2],
      [8170, 'atk', 1], [8300, 'ascension', 3], [8430, 'def', 1], [8560, 'gemDrop', 5],
      [8690, 'hp', 1], [8820, 'dungeon2x', 2], [8950, 'spd', 1], [9080, 'expGain', 2],
      [9220, 'atk', 1], [9360, 'ascension', 3], [9500, 'def', 1], [9640, 'gemDrop', 5],
      [9780, 'hp', 1], [9920, 'dungeon2x', 2], [10060, 'spd', 1], [10200, 'expGain', 2],
      [10350, 'atk', 1], [10500, 'ascension', 3], [10650, 'def', 1], [10800, 'gemDrop', 5],
      [10950, 'hp', 1], [11100, 'dungeon2x', 2], [11250, 'spd', 1], [11400, 'expGain', 2],
      [11560, 'atk', 1], [11720, 'ascension', 3], [11800, 'def', 1],
    ],
  },
  {
    season: 5,
    name: 'Frostfire Anthem',
    milestones: [
      [12040, 'gemDrop', 5], [12200, 'hp', 1], [12360, 'dungeon2x', 2], [12520, 'spd', 1],
      [12680, 'expGain', 2], [12850, 'atk', 1], [13020, 'ascension', 3], [13190, 'def', 1],
      [13360, 'gemDrop', 5], [13530, 'hp', 1], [13700, 'dungeon2x', 2], [13870, 'spd', 1],
      [14040, 'expGain', 2], [14220, 'atk', 1], [14400, 'ascension', 3], [14580, 'def', 1],
      [14760, 'gemDrop', 5], [14940, 'hp', 1], [15120, 'dungeon2x', 2], [15300, 'spd', 1],
      [15480, 'expGain', 2], [15680, 'atk', 1], [15880, 'ascension', 3], [16080, 'def', 1],
      [16280, 'goldMine', 5], [16480, 'hp', 1], [16680, 'dungeon2x', 2], [16880, 'spd', 1],
      [17080, 'expGain', 2], [17300, 'atk', 1], [17520, 'ascension', 3], [17740, 'def', 1],
      [17960, 'ironMine', 5], [18180, 'hp', 1], [18400, 'dungeon2x', 2], [18620, 'spd', 1],
      [18840, 'expGain', 2], [19080, 'atk', 1], [19320, 'ascension', 3], [19560, 'def', 1],
      [19800, 'sandMine', 5], [20040, 'hp', 1], [20280, 'dungeon2x', 2], [20520, 'spd', 1],
      [20760, 'expGain', 2], [21020, 'atk', 1], [21280, 'ascension', 3], [21540, 'def', 1],
      [21800, 'monsterCave', 5], [22060, 'hp', 1], [22320, 'dungeon2x', 2], [22580, 'spd', 1],
      [22840, 'expGain', 2], [23120, 'atk', 1], [23400, 'ascension', 3], [23680, 'def', 1],
      [23960, 'goldMine', 5], [24240, 'hp', 1], [24520, 'dungeon2x', 2],
    ],
  },
];

export interface AstralPactSummary {
  unlockedCount: number;
  targetCount: number;
  totalMilestones: number;
  unlockedTotals: Partial<Record<AstralStatKey, number>>;
  gainedTotals: Partial<Record<AstralStatKey, number>>;
  nextThreshold: number | null;
}

export function computeAstralPactBonuses(
  currentStars: number,
  targetStars: number
): AstralPactSummary {
  const safeCurrent = Math.max(0, currentStars);
  const safeTarget = Math.max(safeCurrent, targetStars);
  const all = ASTRAL_PACT_SEASONS.flatMap((s) => s.milestones);
  const unlockedTotals: Partial<Record<AstralStatKey, number>> = {};
  const gainedTotals: Partial<Record<AstralStatKey, number>> = {};
  let unlockedCount = 0;
  let targetCount = 0;
  let nextThreshold: number | null = null;

  for (const [need, stat, pct] of all) {
    if (safeCurrent >= need) {
      unlockedCount++;
      unlockedTotals[stat] = (unlockedTotals[stat] ?? 0) + pct;
    } else if (nextThreshold === null) {
      nextThreshold = need;
    }
    if (safeTarget >= need) {
      targetCount++;
      if (safeCurrent < need) {
        gainedTotals[stat] = (gainedTotals[stat] ?? 0) + pct;
      }
    }
  }

  return {
    unlockedCount,
    targetCount,
    totalMilestones: all.length,
    unlockedTotals,
    gainedTotals,
    nextThreshold,
  };
}
