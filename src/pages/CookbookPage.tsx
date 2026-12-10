import { useEffect, useMemo, useState } from 'react';
import {
  ChefHat,
  Flame,
  Hammer,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Sprout,
  ScrollText,
  Trash2,
  Trophy,
  Utensils,
} from 'lucide-react';
import {
  COOKBOOK_DISHES,
  COOKBOOK_INGREDIENTS,
  COOKBOOK_MATERIAL_IMAGES,
  COOKBOOK_MATERIAL_NAMES,
  COOKBOOK_RECIPES,
  CookbookDish,
  CookbookIngredient,
  DishRarity,
  INGREDIENT_RARITIES,
  INGREDIENT_REGIONS,
  IngredientRarity,
  IngredientSource,
} from '../data/cookbookData';
import {
  DISH_RARITY_LABELS,
  DISH_RARITY_ORDER,
  INGREDIENT_RARITY_LABELS,
  computeCookableDishes,
  filterCookbookDishes,
  filterCookbookIngredients,
  getAvailableCombatBuffStats,
  getDishRarity,
  getTopDishesForBuff,
  parseDishIngredientNeed,
} from '../utils/gameDataHelpers';

type CookbookTab = 'food' | 'ingredients' | 'cook';

const PANTRY_STORAGE_KEY = 'sxs-compass-pantry-v1';

const DISH_RARITY_THEME: Record<
  DishRarity,
  { border: string; accentText: string; bar: string }
> = {
  UR: {
    border: 'border-amber-300/45',
    accentText: 'text-amber-300',
    bar: 'bg-amber-300',
  },
  SSR: {
    border: 'border-orange-400/40',
    accentText: 'text-orange-300',
    bar: 'bg-orange-400',
  },
  SR: {
    border: 'border-purple-400/40',
    accentText: 'text-purple-300',
    bar: 'bg-purple-400',
  },
  R: {
    border: 'border-sky-400/40',
    accentText: 'text-sky-300',
    bar: 'bg-sky-400',
  },
  Basic: {
    border: 'border-white/12',
    accentText: 'text-slate-300',
    bar: 'bg-slate-400',
  },
};

const ING_RARITY_THEME: Record<
  IngredientRarity,
  { border: string; text: string }
> = {
  SSR: { border: 'border-orange-400/40', text: 'text-orange-300' },
  SR: { border: 'border-purple-400/40', text: 'text-purple-300' },
  R: { border: 'border-sky-400/40', text: 'text-sky-300' },
  W: { border: 'border-white/15', text: 'text-slate-300' },
};

function FoodThumb({
  src,
  alt,
  sizeClass = 'w-16 h-16',
}: {
  src?: string;
  alt: string;
  sizeClass?: string;
}) {
  const [broken, setBroken] = useState(false);

  return (
    <div
      className={`${sizeClass} rounded-full border border-white/15 bg-[#080d18] flex items-center justify-center p-2 shrink-0`}
    >
      {src && !broken ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <Utensils className="w-1/2 h-1/2 text-teal-300" aria-hidden="true" />
      )}
    </div>
  );
}

function MatTinyThumb({ matId, alt }: { matId: number; alt: string }) {
  const [broken, setBroken] = useState(false);
  const src = COOKBOOK_MATERIAL_IMAGES[matId];
  if (!src || broken) {
    return (
      <span
        aria-hidden="true"
        className="w-5 h-5 rounded-full bg-white/10 inline-flex items-center justify-center text-[9px] font-bold text-slate-300 shrink-0"
      >
        {alt.slice(0, 1)}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt=""
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className="w-5 h-5 rounded-full object-contain shrink-0"
    />
  );
}

export function CookbookPage() {
  const [tab, setTab] = useState<CookbookTab>('food');

  const dishesWithBuffCount = useMemo(
    () => COOKBOOK_DISHES.filter((d) => Boolean(d.buff)).length,
    []
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-indigo-300">Game Data · Homestead Kitchen</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <ChefHat className="w-8 h-8 text-teal-400 shrink-0" />
            <span>Cookbook</span>
          </h1>
          <p className="text-sm text-slate-300/80 leading-relaxed">
            Every cooked dish, combat buff, permanent stat bonus, recipe source, and region where each ingredient drops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-right">
            <div className="text-[11px] text-slate-400">Dishes</div>
            <div className="font-display text-lg font-extrabold text-teal-300 tabular-nums">
              {COOKBOOK_DISHES.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-right">
            <div className="text-[11px] text-slate-400">With Buffs</div>
            <div className="font-display text-lg font-extrabold text-emerald-300 tabular-nums">
              {dishesWithBuffCount}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-right">
            <div className="text-[11px] text-slate-400">Ingredients</div>
            <div className="font-display text-lg font-extrabold text-white tabular-nums">
              {COOKBOOK_INGREDIENTS.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-right">
            <div className="text-[11px] text-slate-400">Regions</div>
            <div className="font-display text-lg font-extrabold text-white tabular-nums">
              {INGREDIENT_REGIONS.length}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Cookbook view"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl border border-white/10 bg-[#0f172a]"
      >
        {(
          [
            { id: 'food', label: `Food (${COOKBOOK_DISHES.length})` },
            { id: 'ingredients', label: `Ingredients (${COOKBOOK_INGREDIENTS.length})` },
            { id: 'cook', label: 'What can I cook?' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === t.id
                ? 'bg-teal-400 text-[#06151c]'
                : 'text-slate-300/80 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'food' ? (
        <FoodTab />
      ) : tab === 'ingredients' ? (
        <IngredientsTab />
      ) : (
        <CookPlannerTab />
      )}
    </div>
  );
}

/* ============================================================================
   TAB 1: FOOD
   ============================================================================ */

function FoodTab() {
  const [query, setQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<'All' | DishRarity>('All');

  const rarityCounts = useMemo(() => {
    const map: Record<DishRarity, number> = { UR: 0, SSR: 0, SR: 0, R: 0, Basic: 0 };
    for (const d of COOKBOOK_DISHES) map[getDishRarity(d)]++;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const list = filterCookbookDishes(
      COOKBOOK_DISHES,
      query,
      rarityFilter,
      COOKBOOK_MATERIAL_NAMES,
      COOKBOOK_RECIPES
    );
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [query, rarityFilter]);

  const sections = useMemo(
    () =>
      DISH_RARITY_ORDER.map((r) => ({
        rarity: r,
        dishes: filtered.filter((d) => getDishRarity(d) === r),
      })).filter((s) => s.dishes.length > 0),
    [filtered]
  );

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="rounded-3xl border border-white/10 bg-[#0f172a] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Search dish name, buff, or ingredient"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dish, buff, kingdom, or ingredient…"
            className="w-full rounded-xl border border-white/12 bg-[#080d18] pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRarityFilter('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              rarityFilter === 'All'
                ? 'bg-teal-400 text-[#06151c]'
                : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
            }`}
          >
            All ({COOKBOOK_DISHES.length})
          </button>
          {[...DISH_RARITY_ORDER].reverse().map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRarityFilter(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                rarityFilter === r
                  ? 'bg-teal-400 text-[#06151c]'
                  : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
              }`}
            >
              {DISH_RARITY_LABELS[r]} ({rarityCounts[r]})
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-400">
        Showing {filtered.length} of {COOKBOOK_DISHES.length} dishes
      </p>

      {sections.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#0f172a]/60 p-12 text-center space-y-2">
          <p className="font-display text-base font-bold text-white">No matching dishes</p>
          <p className="text-xs text-slate-400">
            Try clearing your search or selecting All rarities.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {sections.map((sec) => {
            const theme = DISH_RARITY_THEME[sec.rarity];
            return (
              <section key={sec.rarity} className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2 h-5 rounded-full ${theme.bar}`} aria-hidden="true" />
                    <h2 className={`font-display text-lg font-extrabold ${theme.accentText}`}>
                      {DISH_RARITY_LABELS[sec.rarity]} Dishes
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    {sec.dishes.length} dishes
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sec.dishes.map((dish) => (
                    <DishCard key={dish.id} dish={dish} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DishCard({ dish }: { dish: CookbookDish }) {
  const rar = getDishRarity(dish);
  const theme = DISH_RARITY_THEME[rar];
  const recipe = COOKBOOK_RECIPES[dish.id];
  const needs = parseDishIngredientNeed(
    dish,
    COOKBOOK_RECIPES,
    COOKBOOK_INGREDIENTS,
    COOKBOOK_MATERIAL_NAMES
  );

  const recipeBookName =
    recipe?.recipe != null ? COOKBOOK_MATERIAL_NAMES[recipe.recipe] : undefined;
  const hasRealRecipeBook =
    recipeBookName && !recipeBookName.startsWith('DNT');

  return (
    <article
      className={`rounded-2xl border ${theme.border} bg-[#0f172a] p-4 flex flex-col justify-between gap-3`}
    >
      <div className="space-y-3">
        {/* Header Row */}
        <div className="flex items-center gap-3.5">
          <FoodThumb src={dish.image} alt={dish.name} sizeClass="w-16 h-16" />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-[11px] font-semibold text-slate-300/75 truncate">
              <span className={theme.accentText}>{DISH_RARITY_LABELS[rar]}</span>
              {dish.buff?.kingdom && <span> · {dish.buff.kingdom}</span>}
            </div>
            <h3 className="font-display text-base font-bold text-white leading-snug">
              {dish.name}
            </h3>
            {recipe && recipe.makes > 1 && (
              <div className="text-[11px] font-medium text-emerald-300 tabular-nums">
                Cooks {recipe.makes} per craft
              </div>
            )}
          </div>
        </div>

        {/* Combat & Permanent Buffs */}
        {dish.buff && (
          <div className="rounded-xl border border-white/8 bg-[#080d18] p-3 space-y-2">
            {dish.buff.combat.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300/80">
                  Combat Buff
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {dish.buff.combat.map((c, idx) => (
                    <span
                      key={`${dish.id}-c-${idx}`}
                      className="text-xs font-bold text-white tabular-nums"
                    >
                      {c.stat} <span className="text-sky-300">{c.value}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {dish.buff.permanent && (
              <div className="pt-1.5 border-t border-white/6 flex items-center justify-between text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/85">
                  Permanent Bonus
                </span>
                <span className="font-bold text-emerald-300 tabular-nums">
                  {dish.buff.permanent.stat} {dish.buff.permanent.value}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Healing Stats */}
        {recipe?.heal && (
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/8 px-3 py-2 flex items-center justify-between text-xs">
            <span className="text-emerald-200/80 font-semibold">Heals</span>
            <span className="font-bold text-emerald-300 tabular-nums">
              {recipe.heal[0]}% Max HP + {recipe.heal[1].toLocaleString('en-US')} HP
            </span>
          </div>
        )}

        {/* Ingredients */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Ingredients
          </div>
          {needs.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {needs.map((m) => (
                <div
                  key={`${dish.id}-mat-${m.matId}-${m.name}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080d18] px-2 py-1 text-[11px] font-medium text-slate-100"
                >
                  <MatTinyThumb matId={m.matId} alt={m.name} />
                  <span>{m.name}</span>
                  <span className="text-teal-300 font-bold tabular-nums">×{m.need}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Not cooked in the kitchen · obtained from events or shops.
            </p>
          )}
        </div>
      </div>

      {/* How to Learn */}
      {recipe && (
        <div className="pt-2 border-t border-white/6 text-[11px] text-slate-400">
          {hasRealRecipeBook
            ? `Learn with ${recipeBookName}`
            : recipe.mats.length > 0
            ? 'Known from the start'
            : ''}
        </div>
      )}
    </article>
  );
}

/* ============================================================================
   TAB 2: INGREDIENTS
   ============================================================================ */

function IngredientsTab() {
  const [query, setQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<'All' | IngredientRarity>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | string>('All');

  const filtered = useMemo(
    () => filterCookbookIngredients(COOKBOOK_INGREDIENTS, query, rarityFilter, regionFilter),
    [query, rarityFilter, regionFilter]
  );

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-[#0f172a] p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search ingredients, monsters, or nodes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ingredient, monster, or node…"
              className="w-full rounded-xl border border-white/12 bg-[#080d18] pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Rarity:
            </span>
            <button
              type="button"
              onClick={() => setRarityFilter('All')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                rarityFilter === 'All'
                  ? 'bg-teal-400 text-[#06151c]'
                  : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
              }`}
            >
              All
            </button>
            {INGREDIENT_RARITIES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRarityFilter(r)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  rarityFilter === r
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
                }`}
              >
                {INGREDIENT_RARITY_LABELS[r]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Region:
          </span>
          <button
            type="button"
            onClick={() => setRegionFilter('All')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold ${
              regionFilter === 'All'
                ? 'bg-sky-400 text-[#06151c]'
                : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
            }`}
          >
            All Regions
          </button>
          {INGREDIENT_REGIONS.map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setRegionFilter(reg)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                regionFilter === reg
                  ? 'bg-sky-400 text-[#06151c]'
                  : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-400">
        Showing {filtered.length} of {COOKBOOK_INGREDIENTS.length} ingredients
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#0f172a]/60 p-12 text-center text-sm text-slate-400">
          No ingredients match these filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((ing) => (
            <IngredientCard key={ing.id} ingredient={ing} />
          ))}
        </div>
      )}
    </div>
  );
}

function IngredientCard({ ingredient }: { ingredient: CookbookIngredient }) {
  const theme = ING_RARITY_THEME[ingredient.rarity];
  return (
    <article
      className={`rounded-2xl border ${theme.border} bg-[#0f172a] p-4 flex flex-col gap-3`}
    >
      <div className="flex items-center gap-3">
        <FoodThumb src={ingredient.image} alt={ingredient.name} sizeClass="w-12 h-12" />
        <div className="min-w-0 flex-1">
          <div className={`text-[11px] font-bold ${theme.text}`}>
            {INGREDIENT_RARITY_LABELS[ingredient.rarity]}
          </div>
          <h3 className="font-display text-sm font-bold text-white truncate">
            {ingredient.name}
          </h3>
          <div className="text-[11px] text-slate-400 truncate">
            {ingredient.regions.length > 0
              ? ingredient.regions.join(' · ')
              : 'Shop / Special source'}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {ingredient.sources.map((src, idx) => (
          <IngredientSourceRow key={`${ingredient.id}-src-${idx}`} source={src} />
        ))}
      </div>
    </article>
  );
}

function IngredientSourceRow({ source }: { source: IngredientSource }) {
  const SourceIcon =
    source.type === 'Monster'
      ? Flame
      : source.type === 'Shop'
      ? ShoppingBag
      : source.type === 'Harvest'
      ? Sprout
      : source.type === 'Commissions'
      ? ScrollText
      : Hammer;

  const targetParts: string[] = [];
  if (source.monsters && source.monsters.length > 0) {
    targetParts.push(source.monsters.join(' / '));
  }
  if (source.node) {
    targetParts.push(
      source.nodeRarity ? `${source.node} (${source.nodeRarity})` : source.node
    );
  }
  if (source.amount != null) {
    targetParts.push(`×${source.amount}`);
  }

  const hasSplitChances = source.dropChance != null && source.chance != null;

  return (
    <div className="rounded-xl border border-white/8 bg-[#080d18] p-2.5 text-xs space-y-1.5">
      <div className="flex items-start gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-300 shrink-0">
          <SourceIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{source.type}</span>
        </span>
        <span className="text-slate-200/85 leading-snug">
          {targetParts.length > 0 ? targetParts.join(' · ') : 'Available'}
        </span>
      </div>

      {hasSplitChances ? (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] tabular-nums">
            <span className="text-slate-400">{source.dropChance}% base drop</span>
            <span className="font-bold text-sky-300">→ {source.chance}% this tier</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5" aria-hidden="true">
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-teal-300/75 rounded-full"
                style={{ width: `${Math.min(100, source.dropChance ?? 0)}%` }}
              />
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-sky-400 rounded-full"
                style={{ width: `${Math.min(100, source.chance ?? 0)}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        (source.dropChance != null || source.chance != null) && (
          <div className="text-[11px] font-semibold text-sky-300 tabular-nums">
            {source.dropChance != null ? `${source.dropChance}% drop` : `${source.chance}% chance`}
          </div>
        )
      )}
    </div>
  );
}

/* ============================================================================
   TAB 3: WHAT CAN I COOK? (Pantry + Buff Leaderboard)
   ============================================================================ */

function CookPlannerTab() {
  const [pantry, setPantry] = useState<Record<number, number>>(() => {
    try {
      const raw = localStorage.getItem(PANTRY_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });
  const [matSearch, setMatSearch] = useState('');
  const [selectedStat, setSelectedStat] = useState<string>(() => {
    const stats = getAvailableCombatBuffStats(COOKBOOK_DISHES);
    return stats.includes('ATK') ? 'ATK' : stats[0] ?? 'ATK';
  });

  useEffect(() => {
    try {
      localStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(pantry));
    } catch {
      // ignore storage quota errors
    }
  }, [pantry]);

  const pantryMaterials = useMemo(() => {
    const matIds = new Set<number>();
    for (const dish of COOKBOOK_DISHES) {
      const needs = parseDishIngredientNeed(
        dish,
        COOKBOOK_RECIPES,
        COOKBOOK_INGREDIENTS,
        COOKBOOK_MATERIAL_NAMES
      );
      for (const n of needs) {
        if (n.matId > 0) matIds.add(n.matId);
      }
    }
    return Array.from(matIds)
      .map((matId) => ({
        matId,
        name:
          COOKBOOK_INGREDIENTS.find((i) => i.id === matId)?.name ??
          COOKBOOK_MATERIAL_NAMES[matId] ??
          `Material #${matId}`,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const visibleMaterials = useMemo(() => {
    const q = matSearch.trim().toLowerCase();
    return pantryMaterials.filter((m) => !q || m.name.toLowerCase().includes(q));
  }, [pantryMaterials, matSearch]);

  const { cookable, almostThere } = useMemo(
    () =>
      computeCookableDishes(
        COOKBOOK_DISHES,
        COOKBOOK_RECIPES,
        COOKBOOK_INGREDIENTS,
        COOKBOOK_MATERIAL_NAMES,
        pantry
      ),
    [pantry]
  );

  const buffStats = useMemo(() => getAvailableCombatBuffStats(COOKBOOK_DISHES), []);
  const topForStat = useMemo(
    () => getTopDishesForBuff(COOKBOOK_DISHES, selectedStat),
    [selectedStat]
  );

  const setQty = (matId: number, qty: number) => {
    const clamped = Math.max(0, Math.min(9999, Math.floor(qty) || 0));
    setPantry((prev) => {
      const next = { ...prev };
      if (clamped === 0) delete next[matId];
      else next[matId] = clamped;
      return next;
    });
  };

  const hasPantryItems = Object.keys(pantry).length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Pantry Left Column */}
      <section className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0f172a] p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Your Pantry</h2>
            <p className="text-xs text-slate-400">
              Enter ingredients you have on hand to see what you can cook.
            </p>
          </div>
          {hasPantryItems && (
            <button
              type="button"
              onClick={() => setPantry({})}
              className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Filter pantry materials"
            value={matSearch}
            onChange={(e) => setMatSearch(e.target.value)}
            placeholder="Filter materials…"
            className="w-full rounded-xl border border-white/12 bg-[#080d18] pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
          />
        </div>

        <div className="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
          {visibleMaterials.map((mat) => {
            const count = pantry[mat.matId] ?? 0;
            return (
              <div
                key={mat.matId}
                className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${
                  count > 0
                    ? 'border-teal-400/35 bg-teal-400/10'
                    : 'border-white/8 bg-[#080d18]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MatTinyThumb matId={mat.matId} alt={mat.name} />
                  <span className="text-xs font-medium text-white truncate">{mat.name}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Decrease ${mat.name}`}
                    onClick={() => setQty(mat.matId, count - 1)}
                    className="w-6 h-6 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-200"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <input
                    type="number"
                    min={0}
                    max={9999}
                    aria-label={`${mat.name} quantity`}
                    value={count || ''}
                    placeholder="0"
                    onChange={(e) => setQty(mat.matId, Number(e.target.value))}
                    className="w-12 rounded-lg border border-white/10 bg-[#0f172a] px-1.5 py-1 text-center text-xs font-bold text-white tabular-nums focus:outline-none focus:border-teal-400"
                  />
                  <button
                    type="button"
                    aria-label={`Increase ${mat.name}`}
                    onClick={() => setQty(mat.matId, count + 1)}
                    className="w-6 h-6 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-200"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Right Column: Cookable Results & Stat Leaderboard */}
      <div className="lg:col-span-7 space-y-6">
        <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>Ready to cook ({cookable.length})</span>
            </h2>
            {almostThere.length > 0 && (
              <span className="text-xs text-slate-400 tabular-nums">
                {almostThere.length} almost ready
              </span>
            )}
          </div>

          {!hasPantryItems ? (
            <p className="text-xs text-slate-400 py-4">
              Add quantities to your pantry on the left to calculate every dish you can craft right now.
            </p>
          ) : cookable.length === 0 ? (
            <p className="text-xs text-slate-400 py-2">
              No dishes are fully stocked yet. Check the "Almost ready" section below for missing ingredients.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cookable.map(({ dish, canMake }) => (
                <div
                  key={dish.id}
                  className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-3 flex items-center gap-3"
                >
                  <FoodThumb src={dish.image} alt={dish.name} sizeClass="w-12 h-12" />
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-sm font-bold text-white truncate">
                      {dish.name}
                    </div>
                    <div className="text-[11px] text-emerald-300 font-semibold tabular-nums">
                      Can cook ×{canMake}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasPantryItems && almostThere.length > 0 && (
            <div className="pt-3 border-t border-white/8 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Almost ready (missing 1–2 ingredients)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {almostThere.slice(0, 6).map(({ dish, mats }) => {
                  const missingList = mats.filter((m) => m.have < m.need);
                  return (
                    <div
                      key={dish.id}
                      className="rounded-2xl border border-white/10 bg-[#080d18] p-3 flex items-center gap-3"
                    >
                      <FoodThumb src={dish.image} alt={dish.name} sizeClass="w-10 h-10" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">{dish.name}</div>
                        <div className="text-[11px] text-teal-300/90 truncate">
                          Need {missingList.map((m) => `${m.name} ×${m.need - m.have}`).join(', ')}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Combat Buff Leaderboard */}
        <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-teal-400" />
                <span>Best dishes for a combat buff</span>
              </h2>
              <p className="text-xs text-slate-400">
                Compare top dishes side by side before tough raids or Crucible runs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {buffStats.map((stat) => (
              <button
                key={stat}
                type="button"
                onClick={() => setSelectedStat(stat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedStat === stat
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
                }`}
              >
                {stat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {topForStat.map(({ dish, statValue }) => {
              const rar = getDishRarity(dish);
              return (
                <div
                  key={`${selectedStat}-${dish.id}`}
                  className="rounded-2xl border border-white/10 bg-[#080d18] p-3 flex items-center gap-3"
                >
                  <FoodThumb src={dish.image} alt={dish.name} sizeClass="w-11 h-11" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">{dish.name}</div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {DISH_RARITY_LABELS[rar]}
                      {dish.buff?.kingdom ? ` · ${dish.buff.kingdom}` : ''}
                    </div>
                  </div>
                  <span className="font-display text-sm font-extrabold text-teal-300 tabular-nums shrink-0">
                    {statValue}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
