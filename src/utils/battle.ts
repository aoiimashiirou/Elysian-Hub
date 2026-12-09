export type ElementType = 'Pyro' | 'Fire' | 'Hydro' | 'Water' | 'Aero' | 'Wind' | 'Terra' | 'Earth' | 'Light' | 'Shadow' | 'Dark' | 'Physical' | string;
export type FighterClass = 'Warrior' | 'Mage' | 'Ranger' | 'Priest' | 'Rogue';

export interface SimFighter {
  id: string;
  name: string;
  fighterClass: FighterClass;
  element: ElementType;
  power: number;
  technique: string;
  charm: string;
}

export interface BossProfile {
  id: string;
  name: string;
  title: string;
  element: ElementType;
  baseHp: number;
  baseDef: number;
  mechanic: string;
}

export const BOSS_PROFILES: BossProfile[] = [
  {
    id: 'hieromon-golem',
    name: 'Molten Hieromon',
    title: 'Crucible Warden',
    element: 'Pyro',
    baseHp: 2_400_000,
    baseDef: 320,
    mechanic: 'Emits Magma Pulse every 3 turns, punishing clustered melee rows.',
  },
  {
    id: 'abyss-leviathan',
    name: 'Tideborn Leviathan',
    title: 'Abyssal Sovereign',
    element: 'Hydro',
    baseHp: 2_850_000,
    baseDef: 290,
    mechanic: 'Summons Frost Ward shields that break faster against Terra & Aero Techniques.',
  },
  {
    id: 'astral-archon',
    name: 'Astral Archon',
    title: 'Eclipse Herald',
    element: 'Shadow',
    baseHp: 3_300_000,
    baseDef: 360,
    mechanic: 'Applies Void Mark on highest ATK hero; cleanses boost party DPS by 18%.',
  },
];

export function getElementMultiplier(
  attacker: ElementType,
  defender: ElementType
): number {
  if (
    (attacker === 'Pyro' && defender === 'Aero') ||
    (attacker === 'Aero' && defender === 'Terra') ||
    (attacker === 'Terra' && defender === 'Hydro') ||
    (attacker === 'Hydro' && defender === 'Pyro') ||
    (attacker === 'Light' && defender === 'Shadow') ||
    (attacker === 'Shadow' && defender === 'Light')
  ) {
    return 1.25;
  }
  if (
    (defender === 'Pyro' && attacker === 'Aero') ||
    (defender === 'Aero' && attacker === 'Terra') ||
    (defender === 'Terra' && attacker === 'Hydro') ||
    (defender === 'Hydro' && attacker === 'Pyro')
  ) {
    return 0.85;
  }
  return 1.0;
}

const CLASS_BASE_MULTIPLIER: Record<FighterClass, number> = {
  Warrior: 1.04,
  Mage: 1.22,
  Ranger: 1.18,
  Priest: 0.78,
  Rogue: 1.25,
};

export interface BossSimTurn {
  turn: number;
  actor: string;
  action: string;
  damage: number;
  isCrit: boolean;
}

export interface BossSimResult {
  bossName: string;
  tier: number;
  bossMaxHp: number;
  totalDamage: number;
  dps: number;
  cleared: boolean;
  grade: 'S+' | 'S' | 'A' | 'B' | 'C';
  partyBreakdown: { name: string; fighterClass: FighterClass; damage: number; sharePct: number }[];
  log: BossSimTurn[];
}

export function simulateBossFight(
  bossId: string,
  tier: number,
  party: SimFighter[]
): BossSimResult {
  const boss = BOSS_PROFILES.find((b) => b.id === bossId) ?? BOSS_PROFILES[0];
  const clampedTier = Math.max(1, Math.min(8, tier));
  const bossMaxHp = Math.round(boss.baseHp * Math.pow(1.42, clampedTier - 1));
  const defMitigation = 1000 / (1000 + boss.baseDef * (1 + (clampedTier - 1) * 0.14));

  const activeParty = party.slice(0, 6);
  const hasPriest = activeParty.some((p) => p.fighterClass === 'Priest');
  const synergyBonus = hasPriest ? 1.12 : 1.0;

  const totals = new Map<string, number>();
  activeParty.forEach((f) => totals.set(f.id, 0));

  const log: BossSimTurn[] = [];
  const totalTurns = 12;

  for (let turn = 1; turn <= totalTurns; turn++) {
    activeParty.forEach((member, idx) => {
      const elemMult = getElementMultiplier(member.element, boss.element);
      const classMult = CLASS_BASE_MULTIPLIER[member.fighterClass];
      const charmMult = member.charm.toLowerCase().includes('counter') || member.charm.toLowerCase().includes('iron')
        ? 1.08
        : 1.14;
      const isCrit = (turn + idx) % 3 === 0;
      const critMult = isCrit ? 1.55 : 1.0;

      const hit = Math.round(
        member.power *
          2.65 *
          classMult *
          elemMult *
          charmMult *
          synergyBonus *
          defMitigation *
          critMult
      );
      totals.set(member.id, (totals.get(member.id) ?? 0) + hit);
      if (turn <= 4 || isCrit) {
        log.push({
          turn,
          actor: member.name,
          action: member.technique,
          damage: hit,
          isCrit,
        });
      }
    });
  }

  let totalDamage = 0;
  totals.forEach((v) => {
    totalDamage += v;
  });

  const ratio = totalDamage / Math.max(1, bossMaxHp);
  const cleared = ratio >= 1;
  let grade: BossSimResult['grade'] = 'C';
  if (ratio >= 1.45) grade = 'S+';
  else if (ratio >= 1.15) grade = 'S';
  else if (ratio >= 1.0) grade = 'A';
  else if (ratio >= 0.7) grade = 'B';

  const partyBreakdown = activeParty
    .map((m) => {
      const dmg = totals.get(m.id) ?? 0;
      return {
        name: m.name,
        fighterClass: m.fighterClass,
        damage: dmg,
        sharePct: totalDamage > 0 ? Math.round((dmg / totalDamage) * 100) : 0,
      };
    })
    .sort((a, b) => b.damage - a.damage);

  return {
    bossName: boss.name,
    tier: clampedTier,
    bossMaxHp,
    totalDamage,
    dps: Math.round(totalDamage / (totalTurns * 2.5)),
    cleared,
    grade,
    partyBreakdown,
    log: log.slice(0, 18),
  };
}

export interface ArenaSimSummary {
  fightsRun: number;
  teamAWins: number;
  teamBWins: number;
  teamAWinRate: number;
  avgRounds: number;
  mvpName: string;
  sampleLog: string[];
}

export function runArenaSimulation(
  teamA: SimFighter[],
  teamB: SimFighter[],
  fightsCount: number
): ArenaSimSummary {
  const count = Math.max(1, Math.min(1000, Math.floor(fightsCount)));
  let teamAWins = 0;
  let totalRounds = 0;

  const scoreTeam = (attackers: SimFighter[], defenders: SimFighter[], seed: number) => {
    return attackers.reduce((acc, f, idx) => {
      const target = defenders[idx % Math.max(1, defenders.length)];
      const elem = target ? getElementMultiplier(f.element, target.element) : 1;
      const variance = 0.88 + (((seed * 31 + idx * 17) % 25) / 100);
      return acc + f.power * CLASS_BASE_MULTIPLIER[f.fighterClass] * elem * variance;
    }, 0);
  };

  for (let i = 1; i <= count; i++) {
    const aScore = scoreTeam(teamA, teamB, i);
    const bScore = scoreTeam(teamB, teamA, i + 7);
    if (aScore >= bScore) {
      teamAWins++;
    }
    const closeness = Math.abs(aScore - bScore) / Math.max(1, aScore + bScore);
    totalRounds += Math.max(3, Math.round(10 - closeness * 16));
  }

  const mvp = [...teamA, ...teamB].sort((a, b) => b.power - a.power)[0]?.name ?? 'Hero';

  return {
    fightsRun: count,
    teamAWins,
    teamBWins: count - teamAWins,
    teamAWinRate: Math.round((teamAWins / count) * 1000) / 10,
    avgRounds: Math.round((totalRounds / count) * 10) / 10,
    mvpName: mvp,
    sampleLog: [
      `Round 1: ${teamA[0]?.name ?? 'Team A'} opens with ${teamA[0]?.technique ?? 'Skill'} across center tile.`,
      `Round 2: ${teamB[0]?.name ?? 'Team B'} triggers ${teamB[0]?.charm ?? 'Charm'} counter-stance.`,
      `Round 4: ${mvp} secures decisive burst advantage on high-ground hex.`,
    ],
  };
}
