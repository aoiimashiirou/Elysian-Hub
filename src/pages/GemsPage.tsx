import { useMemo, useState } from 'react';
import { ArrowRight, Gem, Info, Layers, ShieldCheck } from 'lucide-react';
import {
  GEM_FAMILIES,
  GEM_MERGES,
  GEM_TIER_IMAGES,
  GEM_TIER_NAMES,
  GemFamily,
} from '../data/gemsData';
import {
  GEM_SLOT_ORDER,
  computeSureMergeCount,
  getGemTierStatsSeries,
} from '../utils/gameDataHelpers';

const GEM_ACCENTS: Record<
  string,
  { border: string; glow: string; bar: string; text: string }
> = {
  Ruby: {
    border: 'border-rose-400/45',
    glow: 'from-rose-500/12 via-red-500/5 to-transparent',
    bar: 'bg-rose-400',
    text: 'text-rose-300',
  },
  Obsidian: {
    border: 'border-slate-400/45',
    glow: 'from-slate-400/12 via-zinc-500/5 to-transparent',
    bar: 'bg-slate-300',
    text: 'text-slate-200',
  },
  Amethyst: {
    border: 'border-purple-400/45',
    glow: 'from-purple-500/12 via-fuchsia-500/5 to-transparent',
    bar: 'bg-purple-400',
    text: 'text-purple-300',
  },
  Beryl: {
    border: 'border-emerald-400/45',
    glow: 'from-emerald-500/12 via-teal-500/5 to-transparent',
    bar: 'bg-emerald-400',
    text: 'text-emerald-300',
  },
  Sapphire: {
    border: 'border-sky-400/45',
    glow: 'from-sky-500/12 via-blue-500/5 to-transparent',
    bar: 'bg-sky-400',
    text: 'text-sky-300',
  },
  Moonstone: {
    border: 'border-cyan-300/45',
    glow: 'from-cyan-400/12 via-indigo-500/5 to-transparent',
    bar: 'bg-cyan-300',
    text: 'text-cyan-200',
  },
  Citrine: {
    border: 'border-amber-400/45',
    glow: 'from-amber-400/12 via-yellow-500/5 to-transparent',
    bar: 'bg-amber-400',
    text: 'text-amber-300',
  },
  Amber: {
    border: 'border-orange-400/45',
    glow: 'from-orange-500/12 via-amber-500/5 to-transparent',
    bar: 'bg-orange-400',
    text: 'text-orange-300',
  },
};

function GemIcon({
  itemId,
  name,
  sizeClass = 'w-12 h-12',
}: {
  itemId: number;
  name: string;
  sizeClass?: string;
}) {
  const [broken, setBroken] = useState(false);
  const src = GEM_TIER_IMAGES[itemId];

  return (
    <div
      className={`${sizeClass} rounded-full border border-white/15 bg-[#080d18] flex items-center justify-center p-1.5 shrink-0`}
    >
      {src && !broken ? (
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <Gem className="w-1/2 h-1/2 text-teal-300" aria-hidden="true" />
      )}
    </div>
  );
}

export function GemsPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeGem: GemFamily = GEM_FAMILIES[selectedIndex] ?? GEM_FAMILIES[0];
  const accent = GEM_ACCENTS[activeGem.name] ?? GEM_ACCENTS.Ruby;

  const tierSeries = useMemo(() => getGemTierStatsSeries(activeGem), [activeGem]);
  const statColumns = activeGem.stats[0]?.map(([label]) => label) ?? [];

  const sortedSlots = useMemo(() => {
    const rank = (slot: string) => {
      const idx = GEM_SLOT_ORDER.indexOf(slot as (typeof GEM_SLOT_ORDER)[number]);
      return idx === -1 ? 99 : idx;
    };
    return [...activeGem.slots].sort((a, b) => rank(a) - rank(b));
  }, [activeGem]);

  const itemIdForTier = (tier: number): number =>
    activeGem.tiers.find(([t]) => t === tier)?.[1] ?? activeGem.tiers[0][1];

  const mergeRules = useMemo(
    () => GEM_MERGES.map((rule) => computeSureMergeCount(rule)),
    []
  );

  const highTierItemId = activeGem.tiers[activeGem.tiers.length - 1]?.[1] ?? activeGem.tiers[0][1];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-indigo-300">Game Data · Hero Equipment</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Gem className="w-8 h-8 text-teal-400 shrink-0" />
            <span>Gems</span>
          </h1>
          <p className="text-sm text-slate-300/80 leading-relaxed">
            What every gem does, which gear slots accept it, exact Tier 1–15 scaling percentages, and merge batch requirements.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-right">
            <div className="text-[11px] text-slate-400">Gem Families</div>
            <div className="font-display text-xl font-extrabold text-teal-300 tabular-nums">
              {GEM_FAMILIES.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-3 text-right">
            <div className="text-[11px] text-slate-400">Tiers Each</div>
            <div className="font-display text-xl font-extrabold text-white tabular-nums">
              {activeGem.tiers.length}
            </div>
          </div>
        </div>
      </div>

      {/* 8-Family Selector Strip */}
      <div
        role="tablist"
        aria-label="Gem families"
        className="grid grid-cols-4 sm:grid-cols-8 gap-2.5"
      >
        {GEM_FAMILIES.map((gem, idx) => {
          const isSelected = idx === selectedIndex;
          const gemHighId = gem.tiers[gem.tiers.length - 1]?.[1] ?? gem.tiers[0][1];
          const gemAccent = GEM_ACCENTS[gem.name] ?? GEM_ACCENTS.Ruby;
          return (
            <button
              key={gem.name}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-2xl border p-3 flex flex-col items-center gap-2 transition-all ${
                isSelected
                  ? `${gemAccent.border} bg-[#162238] shadow-lg`
                  : 'border-white/10 bg-[#0d1424] hover:border-white/25 hover:bg-[#162238]/75'
              }`}
            >
              <GemIcon itemId={gemHighId} name={gem.name} sizeClass="w-12 h-12" />
              <span
                className={`text-xs font-bold tracking-tight ${
                  isSelected ? 'text-white' : 'text-slate-300/80'
                }`}
              >
                {gem.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Gem Spotlight Card */}
      <section
        aria-label={activeGem.name}
        className={`rounded-3xl border ${accent.border} bg-gradient-to-br ${accent.glow} bg-[#0f172a] p-6`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <GemIcon
            itemId={highTierItemId}
            name={activeGem.name}
            sizeClass="w-20 h-20"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-extrabold text-white">
                {activeGem.name}
              </h2>
              <span className="text-xs font-semibold text-slate-300/80">
                Slots: <span className="text-teal-300">{sortedSlots.join(' · ')}</span>
              </span>
            </div>
            <p className="text-sm font-medium text-slate-100">{activeGem.effect}</p>
            <p className="text-xs text-slate-300/75 italic">{activeGem.about}</p>
          </div>
        </div>
      </section>

      {/* Tier Scaling Table */}
      <section className="space-y-3" aria-label="Tier stat scaling">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-teal-400" />
              <span>What each tier adds</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              The first stat is a percent of your base stat: your level, promotion and class, before any gear.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Showing T1–T15 for {activeGem.name}
          </span>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f172a] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#0a101d] text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="py-3 pl-5 pr-4 font-semibold">Tier</th>
                  {statColumns.map((col, i) => (
                    <th key={col} className="py-3 px-4 text-right font-semibold">
                      {col}
                      {i === 0 ? ' (Base %)' : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {tierSeries.map((row) => {
                  const fullName = GEM_TIER_NAMES[row.itemId] ?? `${activeGem.name} T${row.tier}`;
                  return (
                    <tr
                      key={row.itemId}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-2.5 pl-5 pr-4">
                        <div className="flex items-center gap-3">
                          <GemIcon
                            itemId={row.itemId}
                            name={fullName}
                            sizeClass="w-9 h-9"
                          />
                          <div className="min-w-0">
                            <div className="font-display text-sm font-bold text-white tabular-nums">
                              T{row.tier}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                              {fullName}
                            </div>
                          </div>
                        </div>
                      </td>
                      {row.stats.map((st, idx) => (
                        <td
                          key={st.label}
                          className="py-2.5 px-4 text-right font-bold tabular-nums text-white"
                        >
                          <div className="inline-flex items-center justify-end gap-3">
                            {idx === 0 && (
                              <span
                                aria-hidden="true"
                                className="hidden sm:block w-36 h-2 rounded-full bg-white/10 overflow-hidden"
                              >
                                <span
                                  className={`block h-full rounded-full ${accent.bar}`}
                                  style={{ width: `${row.ratioToMax}%` }}
                                />
                              </span>
                            )}
                            <span className={idx === 0 ? accent.text : 'text-emerald-300'}>
                              {st.formatted}
                            </span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Merge Rules Grid */}
      <section className="space-y-3" aria-label="Gem merging rules">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Merging</span>
          </h2>
          <p className="text-xs text-slate-400">
            T1→T4 always succeed; T5+ allow smaller gamble batches or guaranteed merges.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {mergeRules.map((rule) => {
            const fromId = itemIdForTier(rule.fromTier);
            const toId = itemIdForTier(rule.toTier);
            const alwaysWorks = rule.chancePct >= 100;

            return (
              <li
                key={`merge-${rule.fromTier}-${rule.toTier}`}
                className="rounded-2xl border border-white/10 bg-[#0f172a] p-3.5 flex items-center gap-3"
              >
                <GemIcon
                  itemId={fromId}
                  name={`T${rule.fromTier} ${activeGem.name}`}
                  sizeClass="w-11 h-11"
                />
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <GemIcon
                  itemId={toId}
                  name={`T${rule.toTier} ${activeGem.name}`}
                  sizeClass="w-11 h-11"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-white tabular-nums">
                    {alwaysWorks
                      ? `${rule.baseCost} T${rule.fromTier} makes T${rule.toTier}`
                      : rule.minBatch >= rule.guaranteedGems
                      ? `${rule.minBatch} T${rule.fromTier} makes T${rule.toTier}`
                      : `${rule.minBatch} to ${rule.guaranteedGems} T${rule.fromTier} makes T${rule.toTier}`}
                  </p>
                  <p
                    className={`text-xs tabular-nums ${
                      alwaysWorks ? 'text-emerald-300' : 'text-slate-300/75'
                    }`}
                  >
                    {alwaysWorks
                      ? 'Always works (100%)'
                      : `${rule.chancePct}% per gem · sure with ${rule.guaranteedGems}`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Footnote */}
      <div className="rounded-2xl border border-white/10 bg-[#0c1322] p-4 flex items-start gap-3 text-xs text-slate-300/80">
        <Info className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          Stat scaling and merge rules match live game files. For tiers above T4, each gem placed into the merge adds its listed success chance; placing the sure-merge count reaches 100%.
        </p>
      </div>
    </div>
  );
}
