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
  DIRECTORY_SECTIONS,
  FANTOMONS,
  FEATURED_SLIDES,
  SKILLS_COMPENDIUM_ALL,
} from '../data/gameData';
import {
  parsePower,
  formatPower,
  evaluatePaceDays,
  getDungeonBenchmark,
  getRankDungeonBenchmarks,
  getDungeonRaidsReadiness,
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
  DEFAULT_PHP_PER_USD,
  formatPhpEstimate,
  getDatedEventStatus,
  resolveMilestoneDateLabel,
  normalizeSkillRangeGrid,
  getAllServerOptions,
  usdCentsToPhp,
} from './compassHelpers';
import { validateLoadoutDraft, getSkillsForClassChain } from './loadouts';
import { GAME_CLASSES } from '../data/classesData';
import { DATED_EVENTS, ROADMAP_MILESTONES, EVENT_CATEGORIES } from '../data/calendarData';
import { CLASS_REGIONS } from '../data/classRegionsData';
import { getSpendingItemImage } from '../data/spendingImages';
import {
  CART_PARTS,
  CART_RULES,
  CART_STORE_HOURS,
  CART_ITEM_IMAGES,
  getCartYieldPerHour,
  getCartTotalUpgradeCost,
} from '../data/cartData';
import {
  RELICS_CATALOG,
  RELIC_ELEMENTS,
  RELIC_KINGDOMS,
  RELIC_SOURCES,
} from '../data/relicsData';
import { GEM_FAMILIES, GEM_MERGES, GEM_TIER_IMAGES } from '../data/gemsData';
import {
  COOKBOOK_DISHES,
  COOKBOOK_INGREDIENTS,
  COOKBOOK_MATERIAL_NAMES,
  COOKBOOK_RECIPES,
} from '../data/cookbookData';
import {
  computeCookableDishes,
  computeRelicProgress,
  computeSureMergeCount,
  filterCookbookDishes,
  filterCookbookIngredients,
  filterRelics,
  formatGemStatValue,
  getGemTierStatsSeries,
  getTopDishesForBuff,
} from './gameDataHelpers';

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
  const noPortraitIds = new Set([
    'comp-yun-jong',
    'comp-jo-gul',
    'comp-cheongmyeong',
    'comp-baekcheon',
    'comp-iseol-yu',
  ]);
  for (const comp of COMPANIONS) {
    if (noPortraitIds.has(comp.id)) {
      assert.equal(comp.portrait, undefined, `${comp.name} should not have a portrait`);
    } else {
      assert.ok(comp.portrait?.startsWith('https://'), `${comp.name} should have a portrait`);
    }
  }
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

  // Rank dungeon benchmarks match Dungeons & Challenges exact difficulties
  const blackiron = getRankDungeonBenchmarks('Blackiron', 1);
  assert.equal(blackiron.dungeons.length, 1);
  assert.equal(blackiron.dungeons[0].gates.length, 2);
  assert.deepEqual(blackiron.dungeons[0].gates.map((g) => g.difficulty), ['Normal', 'Hard']);
  assert.equal(blackiron.dungeons[0].gates[1].power, 36_000);

  const saint = getRankDungeonBenchmarks('Saint', 197);
  const regalLair = saint.dungeons.find((d) => d.dungeon.name === 'Regal Lair');
  assert.ok(regalLair);
  assert.deepEqual(
    regalLair.gates.map((g) => g.difficulty),
    ['Normal', 'Hard', 'Nightmare', 'Purgatory', 'Abyss']
  );
  const regalAbyss = regalLair.gates.find((g) => g.difficulty === 'Abyss');
  assert.equal(regalAbyss?.power, 350_000_000);
  assert.equal(regalAbyss?.openDay, 203);

  // Raids Readiness covers all 31 Dungeons & Challenges raids and all their difficulties
  const raids = getDungeonRaidsReadiness(37, 4_500_000, 108);
  assert.equal(raids.length, 31);
  const hellhold = raids.find((r) => r.dungeon.name === 'Hellhold');
  assert.ok(hellhold && hellhold.difficulties.length === 4);
  assert.equal(hellhold.difficulties.find((d) => d.difficulty === 'Normal')?.status, 'ready');
  assert.equal(hellhold.difficulties.find((d) => d.difficulty === 'Hard')?.status, 'ready');
  assert.equal(hellhold.difficulties.find((d) => d.difficulty === 'Nightmare')?.status, 'ready');
  assert.equal(hellhold.difficulties.find((d) => d.difficulty === 'Purgatory')?.status, 'far');

  const gateGenesis = raids.find((r) => r.dungeon.name === 'Gate of Genesis');
  assert.ok(gateGenesis);
  assert.equal(gateGenesis.difficulties.find((d) => d.difficulty === 'Abyss')?.power, 1_800_000_000);
  assert.equal(gateGenesis.difficulties.find((d) => d.difficulty === 'Abyss')?.status, 'locked');
  assert.equal(raids.filter((r) => r.season === 1).length, 5);
  assert.equal(raids.filter((r) => r.season === 2).length, 5);
  assert.equal(raids.filter((r) => r.season === 3).length, 7);
  assert.equal(raids.filter((r) => r.season === 4).length, 7);
  assert.equal(raids.filter((r) => r.season === 5).length, 7);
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

test('Top-Up Rewards have complete images, Cart Upgrades match reference tables, and Simulators are removed from Planners', () => {
  // Every Stellaris tier reward has an image
  for (const tier of STELLARIS_TIERS) {
    for (const item of [...tier.core, ...tier.extras]) {
      const img = getSpendingItemImage(item.id);
      assert.ok(img && img.startsWith('https://'), `Missing image for Stellaris reward ${item.id} (${item.name})`);
    }
  }

  // Cart Upgrades dataset & calculations
  assert.equal(CART_PARTS.length, 9);
  assert.equal(CART_RULES['1'].length, 433);
  assert.equal(CART_STORE_HOURS['1'], 36);
  for (const part of CART_PARTS) {
    assert.ok(CART_ITEM_IMAGES[part.item], `Missing cart icon for ${part.name}`);
  }
  const wood = CART_PARTS.find((p) => p.name === 'Wood')!;
  assert.equal(getCartYieldPerHour(wood, 1), 50);
  assert.equal(getCartYieldPerHour(wood, 10), 95);
  const woodCost1to2 = getCartTotalUpgradeCost(wood, 1, 2);
  assert.equal(woodCost1to2[0].amount, 80); // Rolla
  assert.equal(woodCost1to2[1].amount, 60); // Stone
  assert.equal(woodCost1to2[2].amount, 25); // Wood

  // Planners directory no longer contains Boss Simulator or Arena Simulator
  const plannersSection = DIRECTORY_SECTIONS.find((s) => s.id === 'planners');
  assert.ok(plannersSection);
  const plannerRoutes = plannersSection.groups.flatMap((g) => g.items.map((it) => it.route));
  assert.ok(!plannerRoutes.includes('/boss-simulator'));
  assert.ok(!plannerRoutes.includes('/arena'));
  assert.ok(plannerRoutes.includes('/dungeons'));
});

test('Relics catalog, Gems scaling/merges, Cookbook pantry/buffs, and World Map removal', () => {
  // Relics: 1,130 relics across 8 kingdoms with HTTPS image assets
  assert.equal(RELICS_CATALOG.length, 1130);
  assert.equal(RELIC_KINGDOMS.length, 8);
  assert.ok(RELICS_CATALOG.every((r) => Boolean(r.image && r.image.startsWith('https://'))));

  const sampleRelic = RELICS_CATALOG[0];
  const progress = computeRelicProgress(
    RELICS_CATALOG,
    [sampleRelic.id],
    RELIC_KINGDOMS,
    RELIC_ELEMENTS
  );
  assert.equal(progress.total, 1130);
  assert.equal(progress.collectedCount, 1);

  const onlyCollected = filterRelics(RELICS_CATALOG, RELIC_SOURCES, {
    collectedOnly: true,
    collectedSet: progress.collectedSet,
  });
  assert.equal(onlyCollected.length, 1);
  assert.equal(onlyCollected[0].id, sampleRelic.id);

  // Gems: 8 families, 15 tiers each, percentage formatting, and sure-merge counts
  assert.equal(GEM_FAMILIES.length, 8);
  assert.equal(GEM_MERGES.length, 14);
  for (const gem of GEM_FAMILIES) {
    assert.equal(gem.tiers.length, 15);
    for (const [, itemId] of gem.tiers) {
      assert.ok(GEM_TIER_IMAGES[itemId]?.startsWith('https://'), `Missing gem icon for ${itemId}`);
    }
  }
  assert.equal(formatGemStatValue('Base ATK', 1.5), '+1.5%');
  assert.equal(formatGemStatValue('Base ATK', 1900), '+1,900%');
  assert.equal(formatGemStatValue('DMG Boost', 24), '+24%');

  const t1Merge = computeSureMergeCount(GEM_MERGES[0]); // [2, 1, 2, 100, 2]
  assert.equal(t1Merge.toTier, 2);
  assert.equal(t1Merge.chancePct, 100);
  assert.equal(t1Merge.guaranteedGems, 2);

  const t7Merge = computeSureMergeCount(GEM_MERGES[5]); // [7, 5, 1, 36, 2]
  assert.equal(t7Merge.toTier, 7);
  assert.equal(t7Merge.chancePct, 36);
  assert.equal(t7Merge.guaranteedGems, 3);

  const rubySeries = getGemTierStatsSeries(GEM_FAMILIES[0]);
  assert.equal(rubySeries.length, 15);
  assert.equal(rubySeries[0].stats[0].formatted, '+1.5%');
  assert.equal(rubySeries[14].stats[0].formatted, '+1,037.97%');

  // Cookbook: 95 dishes, 76 ingredients, pantry cookable solver & buff leaderboard
  assert.equal(COOKBOOK_DISHES.length, 95);
  assert.equal(COOKBOOK_INGREDIENTS.length, 76);
  assert.ok(COOKBOOK_DISHES.every((d) => Boolean(d.image && d.image.startsWith('https://'))));

  const urDishes = filterCookbookDishes(
    COOKBOOK_DISHES,
    '',
    'UR',
    COOKBOOK_MATERIAL_NAMES,
    COOKBOOK_RECIPES
  );
  assert.ok(urDishes.length > 0);

  const verdantIngs = filterCookbookIngredients(COOKBOOK_INGREDIENTS, '', 'All', 'Verdantglade');
  assert.ok(verdantIngs.length > 0);
  const allSources = COOKBOOK_INGREDIENTS.flatMap((i) => i.sources);
  assert.equal(allSources.some((s) => s.type === 'Delegate Tasks'), false);
  assert.ok(allSources.some((s) => s.type === 'Commissions'));
  const commissionIngs = filterCookbookIngredients(COOKBOOK_INGREDIENTS, 'Commissions', 'All', 'All');
  assert.ok(commissionIngs.length > 0);

  const { cookable } = computeCookableDishes(
    COOKBOOK_DISHES,
    COOKBOOK_RECIPES,
    COOKBOOK_INGREDIENTS,
    COOKBOOK_MATERIAL_NAMES,
    { 8050: 10, 8101: 10 } // Water & Green Grains -> Green Riceball (needs 2 Water + 4 Green Grains)
  );
  assert.ok(cookable.some((c) => c.dish.id === 7500 && c.canMake === 2));

  const topAtk = getTopDishesForBuff(COOKBOOK_DISHES, 'ATK');
  assert.ok(topAtk.length > 0 && topAtk[0].magnitude >= topAtk[topAtk.length - 1].magnitude);

  // Game Data directory: World Map removed, Gear & Gems renamed to Gems
  const gameDataSection = DIRECTORY_SECTIONS.find((s) => s.id === 'game-data');
  assert.ok(gameDataSection);
  const gameDataItems = gameDataSection.groups.flatMap((g) => g.items);
  assert.equal(gameDataItems.some((it) => it.route === '/world-map'), false);
  assert.equal(gameDataItems.some((it) => it.title === 'Gear & Gems'), false);
  assert.equal(gameDataItems.some((it) => it.title === 'Gems' && it.route === '/gems'), true);
  assert.equal(gameDataItems.some((it) => it.route === '/relics'), true);
  assert.equal(gameDataItems.some((it) => it.route === '/cookbook'), true);
  assert.equal(gameDataItems.some((it) => it.title === 'Battle Rules & PvP'), false);

  const allDirectoryTitles = DIRECTORY_SECTIONS.flatMap((s) =>
    s.groups.flatMap((g) => g.items.map((it) => it.title))
  );
  assert.equal(allDirectoryTitles.includes('Nexus Roadmap'), false);
  assert.equal(allDirectoryTitles.includes('Battle Rules & PvP'), false);

  // Featured slides & tabs match requested single assets and Calendar Gantt chart
  assert.equal(FEATURED_SLIDES.length, 6);
  const slideMap = Object.fromEntries(FEATURED_SLIDES.map((s) => [s.id, s]));
  assert.ok(slideMap['fantomons'].image.includes('pet-1611'));
  assert.ok(slideMap['top-up-rewards'].image.includes('stellaris-reward-37431'));
  assert.ok(slideMap['top-up-rewards'].description.includes('₱'));
  assert.equal(slideMap['top-up-rewards'].description.includes('$'), false);
  assert.equal(slideMap['calendar'].displayKind, 'gantt');
  assert.ok(slideMap['companions'].image.includes('companion-10608'));
  assert.ok(slideMap['relics'].image.includes('gear-treasure_61301'));
  assert.ok(slideMap['skills'].image.includes('skill-86'));

  // Estimated Philippine Peso conversion for Top-Up Rewards
  assert.equal(usdCentsToPhp(500, DEFAULT_PHP_PER_USD), 320);
  assert.equal(usdCentsToPhp(15000000, DEFAULT_PHP_PER_USD), 9600000);
  assert.equal(formatPhpEstimate(320), '~₱320');
  assert.equal(formatPhpEstimate(9600000), '~₱9,600,000');
  assert.equal(formatPhpEstimate(9600, false), '₱9,600');
});




