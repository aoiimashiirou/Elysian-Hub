import type {
  RelicCatalogItem,
  RelicElement,
  RelicRarity,
  RelicSourceEntry,
} from '../data/relicsData';
import type { GemFamily, GemMergeRule } from '../data/gemsData';
import type {
  CookbookDish,
  CookbookIngredient,
  DishRecipeMeta,
  DishRarity,
  IngredientRarity,
} from '../data/cookbookData';

// =============================================================================
// RELICS HELPERS
// =============================================================================

export const RELIC_RARITY_LABELS: Record<RelicRarity, string> = {
  R: 'Rare',
  SR: 'Epic',
  SSR: 'Legendary',
  Rainbow: 'Mythic',
};

export const RELIC_RARITY_ORDER: Record<RelicRarity, number> = {
  Rainbow: 4,
  SSR: 3,
  SR: 2,
  R: 1,
};

export function extractNumericRelicId(relicId: string): string {
  return relicId.replace(/^treasure_/, '');
}

export function formatRelicSource(entry: RelicSourceEntry): {
  label: string;
  kind: string;
  route?: string;
} {
  switch (entry.k) {
    case 'pool':
      return {
        label: entry.b ? `${entry.n || 'Pool'} · ${entry.b}` : entry.n || 'Relic Pool',
        kind: 'pool',
      };
    case 'chest':
      return {
        label: entry.n || 'Selection Chest',
        kind: 'chest',
      };
    case 'shop':
      return {
        label: entry.n || 'Shop',
        kind: 'shop',
      };
    case 'companion':
      return {
        label: entry.n ? `Companion · ${entry.n}` : 'Companion Affinity',
        kind: 'companion',
        route: '/companions',
      };
    case 'pack':
      return {
        label: entry.n || 'Special Pack',
        kind: 'pack',
        route: '/item-values',
      };
    case 'stellaris':
      return {
        label: 'Top-Up Rewards (Stellaris)',
        kind: 'stellaris',
        route: '/top-up-rewards',
      };
    case 'login':
      return {
        label: 'Login Reward',
        kind: 'login',
      };
    case 'event':
      return {
        label: entry.n || 'Limited Event',
        kind: 'event',
        route: '/calendar',
      };
    default:
      return {
        label: entry.n || entry.k,
        kind: entry.k,
      };
  }
}

export interface RelicFilterOptions {
  query?: string;
  element?: 'All' | RelicElement;
  rarity?: 'All' | RelicRarity;
  kingdom?: 'All' | string;
  collectedOnly?: boolean;
  uncollectedOnly?: boolean;
  collectedSet?: Set<string>;
}

export function filterRelics(
  relics: RelicCatalogItem[],
  sourcesMap: Record<string, RelicSourceEntry[]>,
  opts: RelicFilterOptions
): RelicCatalogItem[] {
  const q = opts.query?.trim().toLowerCase() ?? '';
  return relics.filter((r) => {
    if (opts.element && opts.element !== 'All' && r.element !== opts.element) {
      return false;
    }
    if (opts.rarity && opts.rarity !== 'All' && r.rarity !== opts.rarity) {
      return false;
    }
    if (opts.kingdom && opts.kingdom !== 'All' && r.kingdom !== opts.kingdom) {
      return false;
    }
    if (opts.collectedOnly && opts.collectedSet && !opts.collectedSet.has(r.id)) {
      return false;
    }
    if (opts.uncollectedOnly && opts.collectedSet && opts.collectedSet.has(r.id)) {
      return false;
    }
    if (q) {
      const numericId = extractNumericRelicId(r.id);
      const sourceText = (sourcesMap[numericId] ?? [])
        .map((s) => `${s.n ?? ''} ${s.b ?? ''} ${s.k}`)
        .join(' ')
        .toLowerCase();
      const haystack = `${r.name} ${r.stats.join(' ')} ${r.statValue} ${r.kingdom ?? ''} ${
        r.element ?? ''
      } ${RELIC_RARITY_LABELS[r.rarity]} ${sourceText}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function computeRelicProgress(
  relics: RelicCatalogItem[],
  collectedIds: string[],
  kingdoms: string[],
  elements: RelicElement[]
) {
  const collectedSet = new Set(collectedIds.filter((id) => relics.some((r) => r.id === id)));
  const total = relics.length;
  const collectedCount = collectedSet.size;
  const overallPct = total > 0 ? Math.round((collectedCount / total) * 100) : 0;

  const byKingdom = kingdoms.map((kingdom) => {
    const items = relics.filter((r) => r.kingdom === kingdom);
    const owned = items.filter((r) => collectedSet.has(r.id)).length;
    const pct = items.length > 0 ? Math.round((owned / items.length) * 100) : 0;
    return { kingdom, total: items.length, owned, pct };
  });

  const byElement = elements.map((element) => {
    const items = relics.filter((r) => r.element === element);
    const owned = items.filter((r) => collectedSet.has(r.id)).length;
    const pct = items.length > 0 ? Math.round((owned / items.length) * 100) : 0;
    return { element, total: items.length, owned, pct };
  });

  return {
    collectedSet,
    total,
    collectedCount,
    overallPct,
    byKingdom,
    byElement,
  };
}

// =============================================================================
// GEMS HELPERS
// =============================================================================

export const GEM_SLOT_ORDER = ['Main', 'Armor', 'Helmet', 'Boots', 'Off-Hand'] as const;

export function formatGemStatValue(_statName: string, raw: number): string {
  const formatted = raw.toLocaleString('en-US', { maximumFractionDigits: 2 });
  return `+${formatted}%`;
}

export function computeSureMergeCount(rule: GemMergeRule): {
  toTier: number;
  fromTier: number;
  baseCost: number;
  minBatch: number;
  chancePct: number;
  guaranteedGems: number;
} {
  const [toTier, fromTier, minGems, chancePct, maxMinGems] = rule;
  const guaranteedGems =
    chancePct >= 100 ? minGems : Math.max(maxMinGems, Math.ceil(100 / chancePct));
  return {
    toTier,
    fromTier,
    baseCost: minGems,
    minBatch: maxMinGems,
    chancePct,
    guaranteedGems,
  };
}

export function getGemTierStatsSeries(gem: GemFamily): {
  tier: number;
  itemId: number;
  stats: { label: string; value: number; formatted: string }[];
  ratioToMax: number;
}[] {
  const lastTierStats = gem.stats[gem.stats.length - 1] ?? [];
  const maxPrimary = lastTierStats[0]?.[1] ?? 1;
  return gem.tiers.map(([tier, itemId], idx) => {
    const rowStats = gem.stats[idx] ?? [];
    const primaryVal = rowStats[0]?.[1] ?? 0;
    const ratio =
      maxPrimary > 0 && primaryVal > 0
        ? Math.max(6, Math.round((Math.log10(primaryVal + 1) / Math.log10(maxPrimary + 1)) * 100))
        : 6;
    return {
      tier,
      itemId,
      stats: rowStats.map(([label, value]) => ({
        label,
        value,
        formatted: formatGemStatValue(label, value),
      })),
      ratioToMax: ratio,
    };
  });
}

// =============================================================================
// COOKBOOK HELPERS
// =============================================================================

export const DISH_RARITY_LABELS: Record<DishRarity, string> = {
  UR: 'Mythic',
  SSR: 'Legendary',
  SR: 'Epic',
  R: 'Rare',
  Basic: 'Basic',
};

export const DISH_RARITY_ORDER: DishRarity[] = ['UR', 'SSR', 'SR', 'R', 'Basic'];

export const INGREDIENT_RARITY_LABELS: Record<IngredientRarity, string> = {
  SSR: 'Legendary',
  SR: 'Epic',
  R: 'Rare',
  W: 'Common',
};

export function getDishRarity(dish: CookbookDish): DishRarity {
  return dish.buff?.rarity ?? 'Basic';
}

export function parseDishIngredientNeed(
  dish: CookbookDish,
  recipesMap: Record<number, DishRecipeMeta>,
  ingredients: CookbookIngredient[],
  matNames: Record<number, string>
): { matId: number; name: string; need: number }[] {
  const recipe = recipesMap[dish.id];
  if (recipe && recipe.mats.length > 0) {
    return recipe.mats.map(([matId, need]) => {
      const ing = ingredients.find((i) => i.id === matId);
      return {
        matId,
        name: ing?.name ?? matNames[matId] ?? `Material #${matId}`,
        need,
      };
    });
  }
  if (dish.buff?.ingredients && dish.buff.ingredients.length > 0) {
    return dish.buff.ingredients.map((raw, idx) => {
      const match = raw.match(/^(.*?)\s*[x×]\s*(\d+)$/i);
      const name = match ? match[1].trim() : raw;
      const need = match ? Number(match[2]) : 1;
      const found = ingredients.find((i) => i.name.toLowerCase() === name.toLowerCase());
      return {
        matId: found?.id ?? -(idx + 1),
        name,
        need,
      };
    });
  }
  return [];
}

export function filterCookbookDishes(
  dishes: CookbookDish[],
  query: string,
  rarityFilter: 'All' | DishRarity,
  matNames: Record<number, string>,
  recipesMap: Record<number, DishRecipeMeta>
): CookbookDish[] {
  const q = query.trim().toLowerCase();
  return dishes.filter((dish) => {
    const rar = getDishRarity(dish);
    if (rarityFilter !== 'All' && rar !== rarityFilter) return false;
    if (!q) return true;
    const combatText = dish.buff?.combat.map((c) => `${c.stat} ${c.value}`).join(' ') ?? '';
    const permText = dish.buff?.permanent ? `${dish.buff.permanent.stat} ${dish.buff.permanent.value}` : '';
    const matsText = (recipesMap[dish.id]?.mats ?? [])
      .map(([id]) => matNames[id] ?? '')
      .join(' ');
    const ingText = (dish.buff?.ingredients ?? []).join(' ');
    const haystack = `${dish.name} ${dish.buff?.kingdom ?? ''} ${DISH_RARITY_LABELS[rar]} ${combatText} ${permText} ${matsText} ${ingText}`.toLowerCase();
    return haystack.includes(q);
  });
}

export function filterCookbookIngredients(
  ingredients: CookbookIngredient[],
  query: string,
  rarityFilter: 'All' | IngredientRarity,
  regionFilter: 'All' | string
): CookbookIngredient[] {
  const q = query.trim().toLowerCase();
  return ingredients.filter((ing) => {
    if (rarityFilter !== 'All' && ing.rarity !== rarityFilter) return false;
    if (regionFilter !== 'All' && !ing.regions.includes(regionFilter)) return false;
    if (!q) return true;
    const sourcesText = ing.sources
      .map((s) => `${s.type} ${(s.monsters ?? []).join(' ')} ${s.node ?? ''}`)
      .join(' ');
    const haystack = `${ing.name} ${ing.regions.join(' ')} ${sourcesText} ${
      INGREDIENT_RARITY_LABELS[ing.rarity]
    }`.toLowerCase();
    return haystack.includes(q);
  });
}

export function computeCookableDishes(
  dishes: CookbookDish[],
  recipesMap: Record<number, DishRecipeMeta>,
  ingredients: CookbookIngredient[],
  matNames: Record<number, string>,
  pantry: Record<number, number>
): {
  cookable: { dish: CookbookDish; canMake: number; mats: { matId: number; name: string; need: number; have: number }[] }[];
  almostThere: {
    dish: CookbookDish;
    missingKinds: number;
    mats: { matId: number; name: string; need: number; have: number }[];
  }[];
} {
  const cookable: {
    dish: CookbookDish;
    canMake: number;
    mats: { matId: number; name: string; need: number; have: number }[];
  }[] = [];
  const almostThere: {
    dish: CookbookDish;
    missingKinds: number;
    mats: { matId: number; name: string; need: number; have: number }[];
  }[] = [];

  for (const dish of dishes) {
    const needs = parseDishIngredientNeed(dish, recipesMap, ingredients, matNames);
    if (needs.length === 0) continue;

    const matsWithHave = needs.map((m) => ({
      ...m,
      have: Math.max(0, Math.floor(pantry[m.matId] ?? 0)),
    }));
    const missing = matsWithHave.filter((m) => m.have < m.need);

    if (missing.length === 0) {
      const canMake = Math.min(...matsWithHave.map((m) => Math.floor(m.have / m.need)));
      if (canMake >= 1) {
        cookable.push({ dish, canMake, mats: matsWithHave });
      }
    } else if (missing.length <= 2) {
      almostThere.push({ dish, missingKinds: missing.length, mats: matsWithHave });
    }
  }

  cookable.sort((a, b) => b.canMake - a.canMake);
  almostThere.sort((a, b) => a.missingKinds - b.missingKinds);
  return { cookable, almostThere };
}

export function getAvailableCombatBuffStats(dishes: CookbookDish[]): string[] {
  const set = new Set<string>();
  for (const dish of dishes) {
    for (const c of dish.buff?.combat ?? []) {
      set.add(c.stat);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function parseNumericBuffMagnitude(val: string): number {
  const n = parseFloat(val.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function getTopDishesForBuff(
  dishes: CookbookDish[],
  statName: string
): { dish: CookbookDish; statValue: string; magnitude: number }[] {
  const matches: { dish: CookbookDish; statValue: string; magnitude: number }[] = [];
  for (const dish of dishes) {
    const hit = dish.buff?.combat.find((c) => c.stat === statName);
    if (hit) {
      matches.push({
        dish,
        statValue: hit.value,
        magnitude: parseNumericBuffMagnitude(hit.value),
      });
    }
  }
  return matches.sort((a, b) => b.magnitude - a.magnitude);
}
