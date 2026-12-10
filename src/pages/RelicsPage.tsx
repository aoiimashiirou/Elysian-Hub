import { useMemo, useState } from 'react';
import { Check, ChevronDown, Search, Sparkles } from 'lucide-react';
import {
  RELICS_CATALOG,
  RELIC_ELEMENTS,
  RELIC_KINGDOMS,
  RELIC_KINGDOM_IMAGES,
  RELIC_RARITIES,
  RELIC_SOURCES,
  SET_BONUS_TIERS,
  RelicCatalogItem,
  RelicElement,
  RelicRarity,
} from '../data/relicsData';
import {
  RELIC_RARITY_LABELS,
  RELIC_RARITY_ORDER,
  computeRelicProgress,
  extractNumericRelicId,
  filterRelics,
  formatRelicSource,
} from '../utils/gameDataHelpers';

interface RelicsPageProps {
  collectedRelics: string[];
  onToggleRelic: (id: string) => void;
  onBatchUpdateRelics: (ids: string[], mode: 'add' | 'remove') => void;
  onNavigate?: (route: string, title?: string) => void;
}

const ELEMENT_THEME: Record<
  RelicElement,
  { ring: string; glow: string; text: string; bg: string }
> = {
  Dark: {
    ring: 'border-violet-400/45',
    glow: 'from-violet-500/25 to-purple-900/10',
    text: 'text-violet-300',
    bg: 'bg-violet-500/15',
  },
  Fire: {
    ring: 'border-orange-400/45',
    glow: 'from-orange-500/25 to-red-900/10',
    text: 'text-orange-300',
    bg: 'bg-orange-500/15',
  },
  Light: {
    ring: 'border-amber-300/50',
    glow: 'from-amber-400/25 to-yellow-900/10',
    text: 'text-amber-300',
    bg: 'bg-amber-400/15',
  },
  Water: {
    ring: 'border-sky-400/45',
    glow: 'from-sky-500/25 to-blue-900/10',
    text: 'text-sky-300',
    bg: 'bg-sky-500/15',
  },
  Wind: {
    ring: 'border-emerald-400/45',
    glow: 'from-emerald-500/25 to-teal-900/10',
    text: 'text-emerald-300',
    bg: 'bg-emerald-500/15',
  },
};

const RARITY_FRAME: Record<
  RelicRarity,
  { ring: string; badgeText: string; labelBg: string }
> = {
  Rainbow: {
    ring: 'border-amber-300/60 bg-gradient-to-br from-amber-500/20 via-rose-500/15 to-cyan-500/20',
    badgeText: 'text-amber-300',
    labelBg: 'bg-amber-400/15 text-amber-200 border-amber-400/35',
  },
  SSR: {
    ring: 'border-orange-400/50 bg-orange-500/15',
    badgeText: 'text-orange-300',
    labelBg: 'bg-orange-500/15 text-orange-200 border-orange-400/35',
  },
  SR: {
    ring: 'border-purple-400/45 bg-purple-500/15',
    badgeText: 'text-purple-300',
    labelBg: 'bg-purple-500/15 text-purple-200 border-purple-400/35',
  },
  R: {
    ring: 'border-sky-400/40 bg-sky-500/10',
    badgeText: 'text-sky-300',
    labelBg: 'bg-sky-500/15 text-sky-200 border-sky-400/30',
  },
};

const PAGE_SIZE = 120;

export function RelicsPage({
  collectedRelics,
  onToggleRelic,
  onBatchUpdateRelics,
  onNavigate,
}: RelicsPageProps) {
  const [query, setQuery] = useState('');
  const [elementFilter, setElementFilter] = useState<'All' | RelicElement>('All');
  const [rarityFilter, setRarityFilter] = useState<'All' | RelicRarity>('All');
  const [kingdomFilter, setKingdomFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'collected' | 'missing'>('all');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const progress = useMemo(
    () =>
      computeRelicProgress(
        RELICS_CATALOG,
        collectedRelics,
        RELIC_KINGDOMS,
        RELIC_ELEMENTS
      ),
    [collectedRelics]
  );

  const relicsBySetId = useMemo(() => {
    const map = new Map<number, RelicCatalogItem[]>();
    for (const r of RELICS_CATALOG) {
      if (r.setId == null) continue;
      const arr = map.get(r.setId);
      if (arr) arr.push(r);
      else map.set(r.setId, [r]);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const list = filterRelics(RELICS_CATALOG, RELIC_SOURCES, {
      query,
      element: elementFilter,
      rarity: rarityFilter,
      kingdom: kingdomFilter,
      collectedOnly: statusFilter === 'collected',
      uncollectedOnly: statusFilter === 'missing',
      collectedSet: progress.collectedSet,
    });
    return [...list].sort(
      (a, b) =>
        RELIC_RARITY_ORDER[b.rarity] - RELIC_RARITY_ORDER[a.rarity] ||
        a.name.localeCompare(b.name)
    );
  }, [query, elementFilter, rarityFilter, kingdomFilter, statusFilter, progress.collectedSet]);

  const visibleRelics = filtered.slice(0, visibleLimit);
  const remaining = Math.max(0, filtered.length - visibleRelics.length);

  const rarityCounts = useMemo(() => {
    const counts: Record<RelicRarity, number> = { R: 0, SR: 0, SSR: 0, Rainbow: 0 };
    for (const r of RELICS_CATALOG) counts[r.rarity]++;
    return counts;
  }, []);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress.overallPct / 100);

  const clearFilters = () => {
    setQuery('');
    setElementFilter('All');
    setRarityFilter('All');
    setKingdomFilter('All');
    setStatusFilter('all');
    setVisibleLimit(PAGE_SIZE);
  };

  const hasActiveFilters =
    Boolean(query.trim()) ||
    elementFilter !== 'All' ||
    rarityFilter !== 'All' ||
    kingdomFilter !== 'All' ||
    statusFilter !== 'all';

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Overall Ring */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>Game Data · {RELICS_CATALOG.length.toLocaleString()} Relics</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Relic Collection Hub
          </h1>
          <p className="text-sm text-slate-300/80">
            Track every relic across all {RELIC_KINGDOMS.length} kingdoms and 5 elements. Toggle any relic to save progress locally and inspect set bonuses &amp; drop sources.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0f172a] px-5 py-3.5 shrink-0">
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 92 92" aria-hidden="true">
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="7"
              />
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <span className="absolute font-mono-tabular text-sm font-bold text-white">
              {progress.overallPct}%
            </span>
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-slate-300/75">Collection Progress</div>
            <div className="font-display text-xl font-bold text-teal-300 tabular-nums">
              {progress.collectedCount.toLocaleString()} / {progress.total.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 tabular-nums">
              Showing {filtered.length.toLocaleString()} matching
            </div>
          </div>
        </div>
      </div>

      {/* Kingdoms Progress Row */}
      <section aria-label="Kingdom collection progress" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Kingdoms · Click to filter (50% &amp; 70% pull checkpoints)
          </h2>
          {kingdomFilter !== 'All' && (
            <button
              type="button"
              onClick={() => {
                setKingdomFilter('All');
                setVisibleLimit(PAGE_SIZE);
              }}
              className="text-xs font-semibold text-teal-300 hover:text-teal-200 whitespace-nowrap"
            >
              Clear kingdom filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {progress.byKingdom.map((k) => {
            const active = kingdomFilter === k.kingdom;
            const img = RELIC_KINGDOM_IMAGES[k.kingdom];
            const emptyKingdom = k.total === 0;
            return (
              <button
                key={k.kingdom}
                type="button"
                aria-pressed={active}
                disabled={emptyKingdom}
                onClick={() => {
                  if (emptyKingdom) return;
                  setKingdomFilter((prev) => (prev === k.kingdom ? 'All' : k.kingdom));
                  setVisibleLimit(PAGE_SIZE);
                }}
                className={`group rounded-2xl border p-3 text-left transition-all flex flex-col gap-2 ${
                  emptyKingdom
                    ? 'border-white/8 bg-[#0c1322]/75 opacity-65 cursor-not-allowed'
                    : active
                    ? 'border-teal-400 bg-teal-400/12 shadow-lg shadow-teal-500/10'
                    : 'border-white/10 bg-[#0f172a] hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/15 bg-[#080d18] shrink-0">
                    {img ? (
                      <img
                        src={img}
                        alt={k.kingdom}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-teal-300">
                        {k.kingdom.slice(0, 2)}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-white truncate">{k.kingdom}</div>
                    <div className="font-mono-tabular text-[11px] text-slate-400">
                      {emptyKingdom ? 'Coming soon' : `${k.owned}/${k.total}`}
                    </div>
                  </div>
                </div>

                {/* Progress bar with 50% & 70% checkpoint notches */}
                <div className="relative h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-400 transition-all"
                    style={{ width: `${k.pct}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-1/2 w-px bg-white/35"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-[70%] w-px bg-emerald-300/60"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Elemental Resonance Orbs */}
      <section aria-label="Elemental relic breakdown" className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {progress.byElement.map((el) => {
          const active = elementFilter === el.element;
          const theme = ELEMENT_THEME[el.element];
          return (
            <button
              key={el.element}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setElementFilter((prev) => (prev === el.element ? 'All' : el.element));
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`rounded-2xl border p-3 text-left bg-gradient-to-br transition-all ${
                theme.glow
              } ${
                active
                  ? `${theme.ring} ring-1 ring-teal-300/70`
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-display text-sm font-bold ${theme.text}`}>{el.element}</span>
                <span className="font-mono-tabular text-xs font-bold text-white">{el.pct}%</span>
              </div>
              <div className="text-[11px] text-slate-300/75 mt-1 tabular-nums">
                {el.owned} of {el.total} collected
              </div>
            </button>
          );
        })}
      </section>

      {/* Filter & Batch Controls */}
      <div className="rounded-2xl border border-white/10 bg-[#0f172a] p-4 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              aria-label="Search relics"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
              placeholder="Search relic name, stat, kingdom, or source…"
              className="w-full rounded-xl border border-white/12 bg-[#070b14] pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
            />
          </div>

          {/* Rarity Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setRarityFilter('All');
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                rarityFilter === 'All'
                  ? 'bg-teal-400 text-[#06151c]'
                  : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
              }`}
            >
              All Rarities
            </button>
            {RELIC_RARITIES.map((rar) => (
              <button
                key={rar}
                type="button"
                onClick={() => {
                  setRarityFilter(rar);
                  setVisibleLimit(PAGE_SIZE);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  rarityFilter === rar
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#080d18] text-slate-300/80 hover:text-white'
                }`}
              >
                {RELIC_RARITY_LABELS[rar]} ({rarityCounts[rar]})
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/8">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'collected', 'missing'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setVisibleLimit(PAGE_SIZE);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-medium border whitespace-nowrap transition-colors ${
                  statusFilter === st
                    ? 'border-teal-400 bg-teal-400/15 text-white font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300/80 hover:text-white'
                }`}
              >
                {st === 'all' ? 'All Relics' : st === 'collected' ? 'Collected' : 'Uncollected'}
              </button>
            ))}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-3 py-1 rounded-lg text-xs font-semibold text-teal-300 hover:bg-teal-400/10 whitespace-nowrap"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Batch Collection Actions */}
          <div className="flex flex-wrap items-center gap-1.5">
            {RELIC_RARITIES.map((rar) => (
              <button
                key={`batch-${rar}`}
                type="button"
                onClick={() => {
                  const ids = RELICS_CATALOG.filter((r) => r.rarity === rar).map((r) => r.id);
                  onBatchUpdateRelics(ids, 'add');
                }}
                className="px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] text-[11px] font-medium text-slate-200 whitespace-nowrap transition-colors"
              >
                + All {RELIC_RARITY_LABELS[rar]}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                onBatchUpdateRelics(
                  filtered.map((r) => r.id),
                  'add'
                )
              }
              className="px-2.5 py-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-[11px] font-semibold text-emerald-300 whitespace-nowrap transition-colors"
            >
              Collect {filtered.length} shown
            </button>
            <button
              type="button"
              onClick={() =>
                onBatchUpdateRelics(
                  filtered.map((r) => r.id),
                  'remove'
                )
              }
              className="px-2.5 py-1 rounded-lg border border-rose-400/25 bg-rose-500/10 hover:bg-rose-500/20 text-[11px] font-semibold text-rose-300 whitespace-nowrap transition-colors"
            >
              Uncollect {filtered.length} shown
            </button>
          </div>
        </div>
      </div>

      {/* Relics Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#0f172a]/60 p-12 text-center space-y-3">
          <p className="text-base font-semibold text-white">No relics match your filters</p>
          <p className="text-xs text-slate-400">
            Try clearing your search or switching kingdom/element filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-teal-400 text-[#06151c] text-xs font-bold"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {visibleRelics.map((relic) => (
              <RelicCard
                key={relic.id}
                relic={relic}
                owned={progress.collectedSet.has(relic.id)}
                setPeers={relic.setId != null ? relicsBySetId.get(relic.setId) ?? [] : []}
                collectedSet={progress.collectedSet}
                onToggle={() => onToggleRelic(relic.id)}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          {remaining > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + PAGE_SIZE)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0f172a] hover:bg-[#162238] px-6 py-3 text-xs font-bold text-white transition-colors"
              >
                Show {Math.min(PAGE_SIZE, remaining)} more ({remaining.toLocaleString()} left)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RelicCard({
  relic,
  owned,
  setPeers,
  collectedSet,
  onToggle,
  onNavigate,
}: {
  relic: RelicCatalogItem;
  owned: boolean;
  setPeers: RelicCatalogItem[];
  collectedSet: Set<string>;
  onToggle: () => void;
  onNavigate?: (route: string, title?: string) => void;
}) {
  const [imgBroken, setImgBroken] = useState(false);
  const frame = RARITY_FRAME[relic.rarity];
  const numericId = extractNumericRelicId(relic.id);
  const rawSources = RELIC_SOURCES[numericId] ?? [];

  return (
    <article
      className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
        owned
          ? 'border-emerald-400/35 bg-[#0d241f]/85'
          : 'border-white/10 bg-[#0f172a] hover:border-white/20'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center p-1.5 shrink-0 ${frame.ring}`}
            >
              {relic.image && !imgBroken ? (
                <img
                  src={relic.image}
                  alt={relic.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgBroken(true)}
                  className="w-full h-full object-contain rounded-full"
                />
              ) : (
                <span className="font-display text-xs font-bold text-teal-300">
                  {relic.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0 space-y-0.5">
              <div className="text-[11px] font-medium text-slate-300/75 truncate">
                <span className={`font-bold ${frame.badgeText}`}>
                  {RELIC_RARITY_LABELS[relic.rarity]}
                </span>
                {relic.element && <span> · {relic.element}</span>}
                {relic.kingdom && <span> · {relic.kingdom}</span>}
              </div>
              <h3 className="font-display text-sm font-bold text-white leading-snug truncate">
                {relic.name}
              </h3>
              <p className="text-xs font-semibold text-teal-300 leading-snug">
                {relic.stats.join(', ')} {relic.statValue}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label={owned ? `Uncollect ${relic.name}` : `Collect ${relic.name}`}
            aria-pressed={owned}
            onClick={onToggle}
            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              owned
                ? 'bg-emerald-400 border-emerald-400 text-[#062015]'
                : 'border-white/20 bg-white/[0.03] text-transparent hover:border-teal-400/70'
            }`}
          >
            <Check className="w-4 h-4" />
          </button>
        </div>

        {/* How to get */}
        {rawSources.length > 0 && (
          <div className="pt-2 border-t border-white/6 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              How to get
            </div>
            <div className="flex flex-wrap gap-1.5">
              {rawSources.map((src, idx) => {
                const formatted = formatRelicSource(src);
                if (formatted.route && onNavigate) {
                  return (
                    <button
                      key={`${numericId}-src-${idx}`}
                      type="button"
                      onClick={() => onNavigate(formatted.route!, formatted.label)}
                      className="text-[11px] px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.04] hover:border-teal-400/40 text-slate-200 hover:text-teal-200 transition-colors"
                    >
                      {formatted.label}
                    </button>
                  );
                }
                return (
                  <span
                    key={`${numericId}-src-${idx}`}
                    className="text-[11px] px-2 py-0.5 rounded-md border border-white/8 bg-[#080d18] text-slate-300/80"
                  >
                    {formatted.label}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Expandable Set Bonus Details */}
      {relic.setBonus && relic.setBonus.length > 0 && (
        <details className="group pt-2 border-t border-white/6 text-xs">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-slate-300/80 hover:text-white select-none">
            <span className="flex items-center gap-2">
              <span className="font-semibold">Set ({setPeers.length || 1} relics)</span>
              {setPeers.length > 0 && (
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  {setPeers.map((peer) => (
                    <span
                      key={peer.id}
                      className={`w-1.5 h-1.5 rounded-full ${
                        collectedSet.has(peer.id) ? 'bg-emerald-400' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </span>
              )}
            </span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
          </summary>

          <div className="mt-2.5 space-y-2 rounded-xl border border-white/8 bg-[#080d18] p-2.5">
            {setPeers.length > 0 && (
              <div className="text-[11px] text-slate-400">
                Members: {setPeers.map((p) => p.name).join(' · ')}
              </div>
            )}
            <div className="grid grid-cols-1 gap-1">
              {SET_BONUS_TIERS.map((tierLabel, idx) => {
                const stats = relic.setBonus?.[idx];
                if (!stats || stats.length === 0) return null;
                return (
                  <div
                    key={tierLabel}
                    className="flex items-center justify-between gap-2 text-[11px]"
                  >
                    <span className="text-slate-400">{tierLabel}</span>
                    <span className="font-semibold text-teal-300">{stats.join(', ')}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </details>
      )}
    </article>
  );
}
