import { ROADMAP_MILESTONES, RoadmapMilestone } from '../data/calendarData';
import { DUNGEONS_DATA, DungeonEntry } from '../data/dungeonsData';

export type PlayStyleId = 'f2p' | 'light' | 'mid' | 'whale';

export const PLAYSTYLE_MODE_MAP: Record<PlayStyleId, string> = {
  f2p: 'Normal',
  light: 'Hard',
  mid: 'Nightmare',
  whale: 'Purgatory',
};

export const PLAYSTYLE_LABELS: Record<PlayStyleId, string> = {
  f2p: 'Free to play',
  light: 'Light spender',
  mid: 'Mid spender',
  whale: 'Whale',
};

export function parsePower(raw: string): number {
  const m = /^\s*([\d.,]+)\s*([kmb])?\s*$/i.exec(raw);
  if (!m) return NaN;
  const n = Number(m[1].replace(/,/g, ''));
  if (!Number.isFinite(n)) return NaN;
  const unit = (m[2] ?? '').toLowerCase();
  const mult = unit === 'k' ? 1e3 : unit === 'm' ? 1e6 : unit === 'b' ? 1e9 : 1;
  return Math.round(n * mult);
}

export function formatPower(val: number): string {
  if (!Number.isFinite(val) || val <= 0) return '0';
  if (val >= 1e9) return `${+(val / 1e9).toFixed(2)}B`;
  if (val >= 1e6) return `${+(val / 1e6).toFixed(2)}M`;
  if (val >= 1e3) return `${+(val / 1e3).toFixed(1)}K`;
  return String(Math.round(val));
}

export interface ParsedRaidMilestone {
  milestone: RoadmapMilestone;
  modes: { mode: string; power: number; level?: number }[];
}

export const RAID_MILESTONES: ParsedRaidMilestone[] = ROADMAP_MILESTONES.map((m) => {
  const powerMatch = /^Power needed: (.+)$/.exec(m.description);
  if (powerMatch) {
    const modes: { mode: string; power: number; level?: number }[] = [];
    for (const part of powerMatch[1].split(',')) {
      const mm = /^\s*(\w+)\s+([\d.]+[KMB]?)(?:\s*\(level\s*(\d+)\))?\s*$/i.exec(part);
      if (mm) {
        modes.push({
          mode: mm[1],
          power: parsePower(mm[2]),
          ...(mm[3] ? { level: Number(mm[3]) } : {}),
        });
      }
    }
    if (modes.length) return { milestone: m, modes };
  }
  const hardOnly = /^Hard mode needs ([\d.]+[KMB]?) Power$/i.exec(m.description);
  if (hardOnly) {
    return { milestone: m, modes: [{ mode: 'Hard', power: parsePower(hardOnly[1]) }] };
  }
  return null;
}).filter((x): x is ParsedRaidMilestone => x !== null);

const SEASON_START_DAYS = ROADMAP_MILESTONES.filter(
  (m) => m.category === 'Seasonal' && /\bSeason \d+\b/i.test(m.name)
)
  .map((m) => m.day)
  .sort((a, b) => a - b);

export function getSeasonForDay(day: number): number {
  return Math.max(1, SEASON_START_DAYS.filter((d) => day >= d).length || 1);
}

function median(nums: number[]): number {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const MODE_RATIO: Record<string, number> = (() => {
  const buckets: Record<string, number[]> = {};
  for (const r of RAID_MILESTONES) {
    const base = r.modes.find((m) => m.mode === 'Normal')?.power;
    if (!base) continue;
    for (const m of r.modes) {
      (buckets[m.mode] ??= []).push(m.power / base);
    }
  }
  const out: Record<string, number> = { Normal: 1, Hard: 1.28, Nightmare: 1.65, Purgatory: 2.4 };
  for (const [k, vals] of Object.entries(buckets)) {
    if (vals.length) out[k] = median(vals);
  }
  return out;
})();

export function getRaidPowerForMode(
  raid: ParsedRaidMilestone,
  mode: string
): { power: number; estimated: boolean } | null {
  const direct = raid.modes.find((m) => m.mode === mode);
  if (direct) return { power: direct.power, estimated: false };
  const ref = [...raid.modes]
    .filter((m) => MODE_RATIO[m.mode])
    .sort((a, b) => a.power - b.power)[0];
  if (!ref || !MODE_RATIO[mode]) return null;
  return {
    power: (ref.power / MODE_RATIO[ref.mode]) * MODE_RATIO[mode],
    estimated: true,
  };
}

export interface CurvePoint {
  day: number;
  value: number;
  season: number;
}

export function getPowerCurve(play: PlayStyleId): CurvePoint[] {
  const mode = PLAYSTYLE_MODE_MAP[play];
  const raw = RAID_MILESTONES.flatMap((r) => {
    const p = getRaidPowerForMode(r, mode);
    return p ? [{ day: r.milestone.day, value: p.power, season: getSeasonForDay(r.milestone.day) }] : [];
  }).sort((a, b) => a.day - b.day);

  const out: CurvePoint[] = [];
  let maxVal = 0;
  let lastSeason: number | undefined;
  for (const pt of raw) {
    if (pt.season !== lastSeason) {
      lastSeason = pt.season;
      maxVal = 0;
    }
    maxVal = Math.max(maxVal, pt.value);
    if (out.length && out[out.length - 1].day === pt.day) {
      out[out.length - 1].value = maxVal;
    } else {
      out.push({ ...pt, value: maxVal });
    }
  }
  return out;
}

export function expectedPowerAtDay(play: PlayStyleId, day: number): number {
  const curve = getPowerCurve(play);
  const season = getSeasonForDay(day);
  const pts = curve.filter((p) => p.season === season);
  const active = pts.length ? pts : curve.filter((p) => p.season < season);
  if (!active.length) return 0;
  if (day <= active[0].day) return active[0].value;
  for (let i = 1; i < active.length; i++) {
    const prev = active[i - 1];
    const next = active[i];
    if (day <= next.day) {
      const ratio = (day - prev.day) / (next.day - prev.day || 1);
      return Math.exp(Math.log(prev.value) + ratio * (Math.log(next.value) - Math.log(prev.value)));
    }
  }
  return active[active.length - 1].value;
}

export function evaluatePaceDays(play: PlayStyleId, power: number, day: number): number | null {
  const curve = getPowerCurve(play);
  const season = getSeasonForDay(day);
  const active = curve.filter((p) => p.season === season);
  if (!active.length || power <= 0) return null;
  if (power <= active[0].value) return active[0].day - day;
  for (let i = 1; i < active.length; i++) {
    const prev = active[i - 1];
    const next = active[i];
    if (power <= next.value) {
      if (next.value === prev.value) return prev.day - day;
      const ratio =
        (Math.log(power) - Math.log(prev.value)) /
        (Math.log(next.value) - Math.log(prev.value));
      return Math.round(prev.day + ratio * (next.day - prev.day)) - day;
    }
  }
  return active[active.length - 1].day - day + Math.round(Math.log2(power / active[active.length - 1].value) * 7);
}

export type RaidReadiness = 'ready' | 'close' | 'far' | 'locked';

export function getRaidReadiness(
  needPower: number,
  requiredLevel: number | undefined,
  raidDay: number,
  currentDay: number,
  currentPower: number,
  currentLevel: number
): RaidReadiness {
  if (currentDay > 0 && raidDay > currentDay) return 'locked';
  if (requiredLevel && currentLevel > 0 && currentLevel < requiredLevel) return 'far';
  if (currentPower >= needPower) return 'ready';
  if (currentPower >= needPower * 0.8) return 'close';
  return 'far';
}

export interface DungeonGateEntry {
  rank: string;
  dungeon: string;
  opens: number;
  gates: Partial<Record<string, number>>;
}

export const DUNGEON_RANKS_ORDER = [
  'Blackiron',
  'Bronze',
  'Silver',
  'Gold',
  'Saint',
  'Legend',
  'Angel',
] as const;

export const REALM_DUNGEON_GATES: Record<string, DungeonGateEntry[]> = {
  Blackiron: [{ rank: 'Blackiron', dungeon: 'Auroradrasil', opens: 0, gates: { Hard: 36e3 } }],
  Bronze: [{ rank: 'Bronze', dungeon: 'Mecha Summit', opens: 0, gates: { Hard: 180e3 } }],
  Silver: [
    { rank: 'Silver', dungeon: 'Ocean Palace Ruins', opens: 0, gates: { Hard: 580e3 } },
    { rank: 'Silver', dungeon: 'Aquorigin Shrine', opens: 12, gates: { Normal: 930e3, Hard: 1.45e6, Nightmare: 2.05e6 } },
    { rank: 'Silver', dungeon: 'Hellhold', opens: 21, gates: { Normal: 2.25e6, Hard: 2.75e6, Nightmare: 3.9e6, Purgatory: 6.2e6 } },
  ],
  Gold: [
    { rank: 'Gold', dungeon: 'Demonseal Gorge', opens: 0, gates: { Hard: 2.35e6 } },
    { rank: 'Gold', dungeon: "Warlord's Rest", opens: 13, gates: { Normal: 3.55e6, Hard: 5e6, Nightmare: 6e6 } },
    { rank: 'Gold', dungeon: 'Cloudcrest Temple', opens: 26, gates: { Normal: 6.2e6, Hard: 7.7e6, Nightmare: 9.8e6 } },
    { rank: 'Gold', dungeon: 'Bladeshire', opens: 39, gates: { Normal: 10e6, Hard: 12.5e6, Nightmare: 15.8e6 } },
    { rank: 'Gold', dungeon: 'Celestship', opens: 52, gates: { Normal: 16.5e6, Hard: 20e6, Nightmare: 24.5e6, Purgatory: 40e6 } },
  ],
  Saint: [
    { rank: 'Saint', dungeon: 'Crystal Spiral Tree', opens: 0, gates: { Hard: 9e6 } },
    { rank: 'Saint', dungeon: 'Eternal Garden', opens: 13, gates: { Normal: 12.5e6, Hard: 15e6, Nightmare: 18e6, Purgatory: 28.5e6 } },
    { rank: 'Saint', dungeon: 'Riftwatch Fortress', opens: 27, gates: { Normal: 20e6, Hard: 26e6, Nightmare: 30e6, Purgatory: 46e6 } },
    { rank: 'Saint', dungeon: 'Court of Purification', opens: 41, gates: { Normal: 32.5e6, Hard: 43e6, Nightmare: 50.5e6, Purgatory: 75e6 } },
    { rank: 'Saint', dungeon: 'Temple of Order', opens: 55, gates: { Normal: 55e6, Hard: 65e6, Nightmare: 82e6, Purgatory: 115e6 } },
    { rank: 'Saint', dungeon: 'Sunspire', opens: 69, gates: { Normal: 84.5e6, Hard: 100e6, Nightmare: 120e6, Purgatory: 180e6 } },
    { rank: 'Saint', dungeon: 'Regal Lair', opens: 83, gates: { Normal: 125e6, Hard: 145e6, Nightmare: 180e6, Purgatory: 250e6 } },
  ],
  Legend: [
    { rank: 'Legend', dungeon: 'Clockwork Spire', opens: 0, gates: { Hard: 27e6 } },
    { rank: 'Legend', dungeon: "Pirate's Plunder", opens: 13, gates: { Normal: 35e6, Hard: 48e6, Nightmare: 57e6, Purgatory: 84e6 } },
    { rank: 'Legend', dungeon: 'Thalasson Abyss', opens: 27, gates: { Normal: 62e6, Hard: 72e6, Nightmare: 87e6, Purgatory: 130e6 } },
    { rank: 'Legend', dungeon: 'Clockwork Fortress', opens: 41, gates: { Normal: 91e6, Hard: 110e6, Nightmare: 135e6, Purgatory: 190e6 } },
    { rank: 'Legend', dungeon: 'Observatory', opens: 55, gates: { Normal: 145e6, Hard: 175e6, Nightmare: 210e6, Purgatory: 305e6 } },
    { rank: 'Legend', dungeon: "Titan's Balloon", opens: 69, gates: { Normal: 220e6, Hard: 256e6, Nightmare: 300e6, Purgatory: 460e6 } },
    { rank: 'Legend', dungeon: 'Starfall City', opens: 83, gates: { Normal: 315e6, Hard: 365e6, Nightmare: 435e6, Purgatory: 630e6 } },
  ],
  Angel: [
    { rank: 'Angel', dungeon: 'Frostprism Spire', opens: 0, gates: { Hard: 82e6 } },
    { rank: 'Angel', dungeon: 'Blackrock Ruins', opens: 13, gates: { Normal: 110e6, Hard: 130e6, Nightmare: 156e6, Purgatory: 230e6 } },
    { rank: 'Angel', dungeon: 'Everfrost Sanctum', opens: 27, gates: { Normal: 166e6, Hard: 192e6, Nightmare: 230e6, Purgatory: 350e6 } },
    { rank: 'Angel', dungeon: 'Infernal Throne', opens: 41, gates: { Normal: 240e6, Hard: 280e6, Nightmare: 340e6, Purgatory: 500e6 } },
    { rank: 'Angel', dungeon: 'Lunar Palace', opens: 55, gates: { Normal: 358e6, Hard: 415e6, Nightmare: 500e6, Purgatory: 750e6 } },
    { rank: 'Angel', dungeon: 'Scarlet Wedge', opens: 69, gates: { Normal: 514e6, Hard: 588e6, Nightmare: 720e6, Purgatory: 1.08e9 } },
    { rank: 'Angel', dungeon: 'Gate of Genesis', opens: 83, gates: { Normal: 680e6, Hard: 780e6, Nightmare: 950e6, Purgatory: 1.36e9 } },
  ],
};

export function rankForLevel(level: number): string {
  if (level >= 210) return 'Angel';
  if (level >= 180) return 'Legend';
  if (level >= 150) return 'Saint';
  if (level >= 120) return 'Gold';
  if (level >= 80) return 'Silver';
  if (level >= 40) return 'Bronze';
  return 'Blackiron';
}

export function getDungeonBenchmark(rank: string, day: number): {
  dungeon: string;
  byTier: Record<PlayStyleId, number>;
} | null {
  const list = REALM_DUNGEON_GATES[rank];
  if (!list || !list.length) return null;
  const seasonStartDay = rank === 'Silver' ? 1 : rank === 'Gold' ? 47 : rank === 'Saint' ? 114 : rank === 'Legend' ? 215 : rank === 'Angel' ? 316 : 1;
  const sinceSeason = Math.max(0, day - seasonStartDay);
  const candidates = list.filter((d) => d.opens <= sinceSeason);
  const picked = candidates[candidates.length - 1] ?? list[0];
  const refEntry = Object.entries(picked.gates).find(([m, p]) => MODE_RATIO[m] && typeof p === 'number');
  const refMode = refEntry?.[0] ?? 'Normal';
  const refVal = refEntry?.[1] ?? 100000;

  const byTier: Record<PlayStyleId, number> = {
    f2p: picked.gates.Normal ?? Math.round((refVal / (MODE_RATIO[refMode] || 1)) * MODE_RATIO.Normal),
    light: picked.gates.Hard ?? Math.round((refVal / (MODE_RATIO[refMode] || 1)) * MODE_RATIO.Hard),
    mid: picked.gates.Nightmare ?? Math.round((refVal / (MODE_RATIO[refMode] || 1)) * MODE_RATIO.Nightmare),
    whale: picked.gates.Purgatory ?? Math.round((refVal / (MODE_RATIO[refMode] || 1)) * MODE_RATIO.Purgatory),
  };

  return { dungeon: picked.dungeon, byTier };
}

export interface DungeonDifficultyGate {
  difficulty: string;
  recommendedLevel: number;
  openDay: number;
  power: number;
  estimated: boolean;
}

export interface RankDungeonBenchmark {
  dungeon: DungeonEntry;
  openDay: number;
  season: number;
  gates: DungeonDifficultyGate[];
}

export interface DungeonRaidDifficultyStatus extends DungeonDifficultyGate {
  pct: number;
  status: RaidReadiness;
}

export interface DungeonRaidReadinessEntry {
  dungeon: DungeonEntry;
  openDay: number;
  season: number;
  difficulties: DungeonRaidDifficultyStatus[];
}

function buildDungeonDifficultyGates(dungeon: DungeonEntry): {
  openDay: number;
  gates: DungeonDifficultyGate[];
  unlockLevel?: number;
} {
  const mainRaid = RAID_MILESTONES.find(
    (r) => r.milestone.name.toLowerCase() === dungeon.name.toLowerCase()
  );
  const abyssRaid = RAID_MILESTONES.find(
    (r) => r.milestone.name.toLowerCase() === `${dungeon.name.toLowerCase()} · abyss`
  );
  const rankGate = (REALM_DUNGEON_GATES[dungeon.rank] || []).find(
    (g) => g.dungeon.toLowerCase() === dungeon.name.toLowerCase()
  );

  const openDay = mainRaid?.milestone.day ?? 1;
  const unlockLevel = mainRaid?.modes.find((m) => m.level)?.level;

  const gates: DungeonDifficultyGate[] = dungeon.difficulties.map((df) => {
    const isAbyssSplit = df.name === 'Abyss' && Boolean(abyssRaid);
    const diffOpenDay = isAbyssSplit && abyssRaid ? abyssRaid.milestone.day : openDay;

    // Prefer explicit roadmap milestone requirement first, then realm dungeon gate, then ratio estimate
    const exactMilestone =
      (isAbyssSplit ? abyssRaid?.modes.find((m) => m.mode === df.name) : undefined) ??
      mainRaid?.modes.find((m) => m.mode === df.name);

    if (exactMilestone) {
      return {
        difficulty: df.name,
        recommendedLevel: df.recommendedLevel,
        openDay: diffOpenDay,
        power: exactMilestone.power,
        estimated: false,
      };
    }

    const explicitGatePower = rankGate?.gates[df.name];
    if (typeof explicitGatePower === 'number') {
      return {
        difficulty: df.name,
        recommendedLevel: df.recommendedLevel,
        openDay: diffOpenDay,
        power: explicitGatePower,
        estimated: false,
      };
    }

    const derived = mainRaid ? getRaidPowerForMode(mainRaid, df.name) : null;
    if (derived) {
      return {
        difficulty: df.name,
        recommendedLevel: df.recommendedLevel,
        openDay: diffOpenDay,
        power: Math.round(derived.power),
        estimated: derived.estimated,
      };
    }

    return {
      difficulty: df.name,
      recommendedLevel: df.recommendedLevel,
      openDay: diffOpenDay,
      power: 0,
      estimated: true,
    };
  });

  return { openDay, gates, unlockLevel };
}

export function getRankDungeonBenchmarks(rank: string, day: number): {
  defaultDungeonName: string;
  dungeons: RankDungeonBenchmark[];
} {
  const defaultBench = getDungeonBenchmark(rank, day);
  const rankDungeons = DUNGEONS_DATA.filter((d) => d.rank === rank);
  const dungeons: RankDungeonBenchmark[] = rankDungeons.map((dungeon) => {
    const { openDay, gates } = buildDungeonDifficultyGates(dungeon);
    return {
      dungeon,
      openDay,
      season: getSeasonForDay(openDay),
      gates,
    };
  });

  return {
    defaultDungeonName: defaultBench?.dungeon ?? dungeons[0]?.dungeon.name ?? '',
    dungeons,
  };
}

export function getDungeonRaidsReadiness(
  currentDay: number,
  currentPower: number,
  currentLevel: number
): DungeonRaidReadinessEntry[] {
  return DUNGEONS_DATA.map((dungeon) => {
    const { openDay, gates, unlockLevel } = buildDungeonDifficultyGates(dungeon);
    const difficulties: DungeonRaidDifficultyStatus[] = gates.map((g) => {
      const pct = g.power > 0 ? Math.min(100, Math.round((currentPower / g.power) * 100)) : 0;
      const status =
        g.power > 0
          ? getRaidReadiness(g.power, unlockLevel, g.openDay, currentDay, currentPower, currentLevel)
          : 'locked';
      return {
        ...g,
        pct,
        status,
      };
    });

    return {
      dungeon,
      openDay,
      season: getSeasonForDay(openDay),
      difficulties,
    };
  });
}

export interface OnTrackSnapshot {
  date: string;
  power: number;
}

export function estimateDailyPowerGain(log: OnTrackSnapshot[]): number | null {
  if (log.length < 2) return null;
  const sorted = [...log].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted[sorted.length - 1];
  const first = sorted[0];
  const days = Math.max(1, (Date.parse(latest.date) - Date.parse(first.date)) / 86_400_000);
  if (days < 1) return null;
  return (latest.power - first.power) / days;
}
