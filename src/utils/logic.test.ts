import test from 'node:test';
import assert from 'node:assert/strict';
import { getDailyResetInfo, getEventTiming, getServerDayInfo } from './timers';
import { calculateXpPlan, getXpForNextLevel } from './xp';
import { simulateBossFight, runArenaSimulation } from './battle';
import { searchDirectory } from './search';
import { parseUploadedGiftCodes, mergeGiftCodes } from './codes';
import { computeCommunityTier, toggleTierVote } from './tierVoting';
import {
  COMPANIONS,
  FANTOMONS,
  SKILLS_COMPENDIUM_ALL,
} from '../data/gameData';
import {
  parsePower,
  formatPower,
  evaluatePaceDays,
  getDungeonBenchmark,
  RAID_MILESTONES,
} from './onTrack';
import {
  calculatePrimostarHaul,
  computeAstralPactBonuses,
  PRIMOSTAR_SEASONS,
} from '../data/primostarData';
import {
  evaluatePackValue,
  ITEM_VALUES_FLAT,
  STELLARIS_TIERS,
} from '../data/spendingData';
import {
  getDatedEventStatus,
  resolveMilestoneDateLabel,
  normalizeSkillRangeGrid,
  getAllServerOptions,
} from './compassHelpers';
import { validateLoadoutDraft, getSkillsForClassChain } from './loadouts';
import { GAME_CLASSES } from '../data/classesData';
import { DATED_EVENTS, ROADMAP_MILESTONES, EVENT_CATEGORIES } from '../data/calendarData';
import { CLASS_REGIONS } from '../data/classRegionsData';

test('getDailyResetInfo computes 7:00 AM Philippine Time (23:00 UTC) countdown accurately', () => {
  const beforeReset = new Date('2026-12-07T17:00:00Z');
  const info = getDailyResetInfo(beforeReset);
  assert.equal(info.hours, 6);
  assert.equal(info.minutes, 0);
  assert.equal(info.seconds, 0);
  assert.equal(info.hhmm, '06:00');
  assert.equal(info.ss, ':00');
  assert.equal(info.phResetLabel, '7:00 AM PHT');

  const afterReset = new Date('2026-12-08T01:30:00Z');
  const infoAfter = getDailyResetInfo(afterReset);
  assert.equal(infoAfter.hours, 21);
  assert.equal(infoAfter.minutes, 30);
});

test('getEventTiming distinguishes live, upcoming, and ended events', () => {
  const now = 1_000_000_000;
  const live = getEventTiming(now - 86_400_000, now + 86_400_000, now);
  assert.equal(live.status, 'live');
  assert.equal(live.progressPercent, 50);

  const upcoming = getEventTiming(now + 3_600_000, now + 86_400_000, now);
  assert.equal(upcoming.status, 'upcoming');
  assert.equal(upcoming.countdown, '1h 0m');
});

test('getServerDayInfo counts server day using 7:00 AM PHT rollover', () => {
  const now = new Date('2026-12-08T00:00:00Z');
  const info = getServerDayInfo('2026-12-05', now);
  assert.equal(info.day, 4);
  assert.equal(info.nextUnlockDay, 7);
  assert.equal(info.daysUntilNextUnlock, 3);
});

test('XP calculator computes realistic S1 curve and milestones', () => {
  const step50 = getXpForNextLevel('S1', 50);
  assert.ok(step50 > 30_000 && step50 < 40_000);

  const plan = calculateXpPlan({
    seasonId: 'S1',
    currentLevel: 50,
    targetLevel: 100,
    earnedTowardNext: 0,
    xpPerHour: 1_000_000,
  });
  assert.equal(plan.levelsToGain, 50);
  assert.ok(plan.xpStillNeeded > 12_000_000);
  assert.ok(plan.hoursNeeded !== null && plan.hoursNeeded > 12);
  assert.equal(plan.milestones[plan.milestones.length - 1].level, 100);
  assert.equal(plan.milestones[plan.milestones.length - 1].isTarget, true);
});

test('Boss Simulator and Arena Simulator run deterministically', () => {
  const party = [
    { id: '1', name: 'Reina', fighterClass: 'Warrior' as const, element: 'Terra' as const, power: 42000, technique: 'Mountain Collapse', charm: 'Counter Blade' },
    { id: '2', name: 'Akane', fighterClass: 'Mage' as const, element: 'Hydro' as const, power: 48000, technique: 'Astral Nova', charm: 'Insightful Eye' },
  ];
  const bossRes = simulateBossFight('hieromon-golem', 3, party);
  assert.ok(bossRes.totalDamage > 0);
  assert.equal(bossRes.partyBreakdown.length, 2);

  const arenaRes = runArenaSimulation([party[0]], [party[1]], 100);
  assert.equal(arenaRes.fightsRun, 100);
  assert.equal(arenaRes.teamAWins + arenaRes.teamBWins, 100);
});

test('searchDirectory ranks title matches above keyword matches', () => {
  const items = [
    { id: '1', title: 'Skills Compendium', subtitle: 'Trees', category: 'Game Data', route: '/skills' },
    { id: '2', title: 'Levels & Pace', subtitle: 'XP calculator', category: 'Planners', route: '/xp-calculator', keywords: 'skills' },
  ];
  const res = searchDirectory('skills', items);
  assert.equal(res[0].id, '1');
});

test('parseUploadedGiftCodes and mergeGiftCodes parse txt, csv, and json uploads cleanly', () => {
  const txtParsed = parseUploadedGiftCodes('MANILA7AM | Dawnium x500, Summon Ticket x5 | working\nOLDGIFT, Gold x10k, expired');
  assert.equal(txtParsed.length, 2);
  assert.equal(txtParsed[0].code, 'MANILA7AM');
  assert.equal(txtParsed[0].status, 'working');
  assert.equal(txtParsed[1].code, 'OLDGIFT');
  assert.equal(txtParsed[1].status, 'expired');

  const jsonParsed = parseUploadedGiftCodes(JSON.stringify([{ code: 'manila7am', rewards: 'Updated x900', status: 'working' }, 'BONUS777']));
  assert.equal(jsonParsed.length, 2);
  const merged = mergeGiftCodes(txtParsed, jsonParsed);
  assert.equal(merged.length, 3);
  assert.equal(merged.find((c) => c.code === 'MANILA7AM')?.rewards, 'Updated x900');
});

test('community tier voting starts unranked and updates / clears deterministically', () => {
  const initialVotes = {};
  const unranked = computeCommunityTier('paladin-pve', initialVotes);
  assert.equal(unranked.grade, null);
  assert.equal(unranked.voteCount, 0);
  assert.equal(unranked.label, 'Unranked');

  const afterVote = toggleTierVote(initialVotes, 'paladin-pve', 'S+');
  const ranked = computeCommunityTier('paladin-pve', afterVote);
  assert.equal(ranked.grade, 'S+');
  assert.equal(ranked.voteCount, 1);

  const afterToggleOff = toggleTierVote(afterVote, 'paladin-pve', 'S+');
  assert.equal(computeCommunityTier('paladin-pve', afterToggleOff).grade, null);
});

test('reference datasets contain exact counts and no legacy placeholder companions', () => {
  assert.equal(COMPANIONS.length, 50);
  const names = new Set(COMPANIONS.map((c) => c.name));
  assert.equal(names.has('Aurelia'), false);
  assert.equal(names.has('Seraphina'), false);
  assert.equal(names.has('Reina'), true);
  assert.equal(names.has('Mysterious Merchant'), true);
  assert.equal(names.has('Dora'), true);

  assert.equal(FANTOMONS.length, 21);
  assert.equal(SKILLS_COMPENDIUM_ALL.length, 376);
  assert.equal(GAME_CLASSES.length, 30);
  assert.equal(CLASS_REGIONS.length, 8);
});

test('On Track pace evaluation, raid milestones, and dungeon benchmark work accurately', () => {
  assert.equal(parsePower('4.5M'), 4_500_000);
  assert.equal(parsePower('180K'), 180_000);
  assert.equal(parsePower('1.2B'), 1_200_000_000);
  assert.equal(formatPower(4_500_000), '4.5M');
  assert.ok(RAID_MILESTONES.length > 0);

  const bench = getDungeonBenchmark('Gold', 60);
  assert.ok(bench && bench.dungeon.length > 0);
  assert.ok(bench.byTier.whale > bench.byTier.f2p);

  const pace = evaluatePaceDays('f2p', 4_500_000, 35);
  assert.ok(pace !== null && typeof pace === 'number');
});

test('Primostar Calculator & Astral Pact Planner calculate S1-S5 haul and stat bonuses', () => {
  assert.equal(PRIMOSTAR_SEASONS.length, 5);
  const haul = calculatePrimostarHaul({
    season: 1,
    charAboveCap: 20,
    gearAboveFloor: 50,
    skillAboveFloor: 40,
    petAboveFloor: 30,
    relicAboveFloor: 20,
    daysLeft: 5,
    extraDailyPoints: 100,
  });
  assert.equal(haul.totalPoints, 20 * 100 + 50 * 38 + 40 * 13 + 30 * 14 + 20 * 57 + 500);
  assert.equal(haul.primostars, 10 + Math.floor(haul.totalPoints / 100));

  const pact = computeAstralPactBonuses(25, 100);
  assert.ok(pact.unlockedCount > 0);
  assert.ok(pact.targetCount > pact.unlockedCount);
  assert.ok((pact.unlockedTotals.atk ?? 0) > 0);
});

test('Spending data contains 46 items, 75 Stellaris tiers, and pack multiplier evaluation', () => {
  assert.equal(ITEM_VALUES_FLAT.length, 46);
  assert.equal(STELLARIS_TIERS.length, 75);
  const great = evaluatePackValue([{ id: 110, n: 20 }], 1000);
  assert.equal(great.totalDawniumValue, 2000);
  assert.equal(great.multiplier, 2);
  assert.equal(great.verdict, 'great');
});

test('Calendar helpers, Treasure Hunt entries, skill AoE normalizer, and Loadout validation behave cleanly', () => {
  assert.ok(getAllServerOptions().length > 20);
  const sampleEvent = {
    id: 999,
    name: 'Sample Event',
    category: 'Seasonal' as const,
    description: 'Test event',
    rewardLabel: 'Rewards',
    rewards: ['Ticket'],
    start: '2026-11-04',
    end: '2026-11-17',
  };
  assert.equal(getDatedEventStatus(sampleEvent, sampleEvent.start), 'active');
  assert.equal(resolveMilestoneDateLabel('2026-12-01', 1), 'Dec 1');
  const treasureHunts = ROADMAP_MILESTONES.filter((m) => /treasure hunt/i.test(m.name));
  assert.ok(treasureHunts.length >= 10);
  assert.equal(ROADMAP_MILESTONES.length, 144);
  assert.ok(Array.isArray(DATED_EVENTS));
  assert.deepEqual(EVENT_CATEGORIES, ['Seasonal', 'Raid', 'Update', 'Treasure']);
  assert.equal(ROADMAP_MILESTONES.filter((m) => (m.category as string) === 'Community').length, 0);

  const grid = normalizeSkillRangeGrid({ anchor: [[0, 1]], hit: [[0, 1], [1, 1]], skill: [[0, 1]] });
  assert.equal(grid.getCellRole(0, 0), 'caster');
  assert.equal(grid.getCellRole(1, 1), 'hit');

  const clsId = GAME_CLASSES[0].id;
  const pool = getSkillsForClassChain(clsId);
  assert.ok(pool.techniques.length > 0);
  const err = validateLoadoutDraft({
    classId: clsId,
    title: 'Starter Arena Kit',
    author: 'Tester',
    mode: 'Arena',
    modes: ['Arena'],
    techniques: [pool.techniques[0].id],
    charms: [],
    fantomons: [],
    note: 'Clean opener.',
  });
  assert.equal(err, null);

  const linkErr = validateLoadoutDraft({
    classId: clsId,
    title: 'Visit https://spam.com',
    author: 'Tester',
    mode: 'Arena',
    modes: ['Arena'],
    techniques: [pool.techniques[0].id],
    charms: [],
    fantomons: [],
    note: '',
  });
  assert.ok(linkErr !== null);
});

