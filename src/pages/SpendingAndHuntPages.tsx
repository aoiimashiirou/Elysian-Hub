import { useMemo, useState } from 'react';
import { Gem, Plus, Trash2, Compass, Crown, Check, Sparkles } from 'lucide-react';
import {
  ITEM_VALUE_GROUPS,
  ITEM_VALUES_FLAT,
  STELLARIS_GROUPS,
  STELLARIS_TIERS,
  evaluatePackValue,
} from '../data/spendingData';
import { ROADMAP_MILESTONES } from '../data/calendarData';
import { resolveMilestoneDateLabel } from '../utils/compassHelpers';
import { getServerDayInfo } from '../utils/timers';

function formatUsd(cents: number): string {
  return `$${(cents / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const QUALITY_BADGE: Record<string, string> = {
  Red: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
  Gold: 'border-amber-400/45 bg-amber-400/15 text-amber-200',
  Orange: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
  Purple: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
  Blue: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
};

export function SpendingPlannerPage({
  initialTab = 'values',
  onNavigate,
}: {
  initialTab?: 'values' | 'topup';
  onNavigate: (route: string, title?: string) => void;
}) {
  const [tab, setTab] = useState<'values' | 'topup'>(initialTab);

  // Item Values Pack Check state
  const [packRows, setPackRows] = useState<{ id: number; n: number }[]>([
    { id: 110, n: 10 },
    { id: 115, n: 5 },
  ]);
  const [priceDawnium, setPriceDawnium] = useState(1000);

  // Top-up Rewards (Stellaris) state
  const [spendUsd, setSpendUsd] = useState(150);
  const [majorOnly, setMajorOnly] = useState(false);
  const [rewardSearch, setRewardSearch] = useState('');
  const [selectedGroupIdx, setSelectedGroupIdx] = useState<number>(-1);

  const packEval = useMemo(
    () => evaluatePackValue(packRows, priceDawnium),
    [packRows, priceDawnium]
  );

  const switchTab = (next: 'values' | 'topup') => {
    setTab(next);
    if (next === 'values') {
      onNavigate('/item-values', 'Item Values');
    } else {
      onNavigate('/top-up-rewards', 'Top-Up Rewards');
    }
  };

  const spendCents = Math.max(0, Math.round(spendUsd * 100));
  const reachedTiers = STELLARIS_TIERS.filter((t) => t.usdCents <= spendCents);
  const nextTier = STELLARIS_TIERS.find((t) => t.usdCents > spendCents);
  const maxCents = STELLARIS_TIERS[STELLARIS_TIERS.length - 1]?.usdCents ?? 15000000;
  const ringRadius = 46;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - Math.min(1, spendCents / maxCents));

  const visibleGroups = useMemo(() => {
    const q = rewardSearch.trim().toLowerCase();
    const pool = selectedGroupIdx < 0 ? STELLARIS_GROUPS : [STELLARIS_GROUPS[selectedGroupIdx]].filter(Boolean);
    return pool
      .map((grp) => ({
        ...grp,
        shown: grp.tiers.filter(
          (t) =>
            (!majorOnly || t.major) &&
            (!q || [...t.core, ...t.extras].some((x) => x.name.toLowerCase().includes(q)))
        ),
      }))
      .filter((g) => g.shown.length > 0);
  }, [selectedGroupIdx, majorOnly, rewardSearch]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header + Segmented Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-lime-300">Planners · Spending</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            {tab === 'values' ? (
              <>
                <Gem className="w-7 h-7 text-amber-400" />
                <span>Item Values &amp; Pack Check</span>
              </>
            ) : (
              <>
                <Crown className="w-7 h-7 text-amber-400" />
                <span>Top-Up Rewards (Stellaris)</span>
              </>
            )}
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            {tab === 'values'
              ? 'Check what any shop slot or bundle gives in Dawnium value before spending.'
              : 'Every Stellaris Top-Up Reward tier from $5 to $150,000, including permanent Stat Dishes and Wardrobe sets.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Spending planners"
          className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#1a1229] shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'values'}
            onClick={() => switchTab('values')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'values'
                ? 'bg-lime-400 text-[#0d1c0a]'
                : 'text-purple-200/75 hover:text-white'
            }`}
          >
            Item Values ({ITEM_VALUES_FLAT.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'topup'}
            onClick={() => switchTab('topup')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'topup'
                ? 'bg-amber-400 text-[#130b1f]'
                : 'text-purple-200/75 hover:text-white'
            }`}
          >
            Top-Up Rewards ({STELLARIS_TIERS.length})
          </button>
        </div>
      </div>

      {tab === 'values' ? (
        <div className="space-y-8">
          {/* Interactive Pack Check */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Pack Check</h2>
                <p className="text-xs text-purple-200/70 mt-0.5">
                  Add items from a bundle (or click any value card below) and enter its price in Dawnium.
                </p>
              </div>

              <div className="space-y-2.5">
                {packRows.map((row, idx) => {
                  const meta = ITEM_VALUES_FLAT.find((i) => i.id === row.id);
                  const lineVal = (meta?.value ?? 0) * row.n;
                  return (
                    <div
                      key={`${row.id}-${idx}`}
                      className="rounded-2xl border border-white/8 bg-[#120c1d] p-3 flex flex-wrap items-center gap-2.5"
                    >
                      <select
                        aria-label={`Pack item ${idx + 1}`}
                        value={row.id}
                        onChange={(e) => {
                          const nextId = Number(e.target.value);
                          setPackRows((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, id: nextId } : r))
                          );
                        }}
                        className="flex-1 min-w-[180px] rounded-xl border border-white/12 bg-[#1a1229] px-3 py-2 text-xs text-white"
                      >
                        {ITEM_VALUE_GROUPS.map((g) => (
                          <optgroup key={g.id} label={g.title}>
                            {g.items.map((it) => (
                              <option key={it.id} value={it.id}>
                                {it.name} ({it.value} Dawnium)
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>

                      <span className="text-xs text-purple-200/60">×</span>

                      <input
                        aria-label={`Quantity ${idx + 1}`}
                        type="number"
                        min={0}
                        value={row.n}
                        onChange={(e) => {
                          const qty = Math.max(0, Number(e.target.value) || 0);
                          setPackRows((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, n: qty } : r))
                          );
                        }}
                        className="w-20 rounded-xl border border-white/12 bg-[#1a1229] px-3 py-2 font-mono-tabular text-xs text-white text-center"
                      />

                      <span className="w-24 text-right font-mono-tabular text-xs font-bold text-amber-300">
                        {lineVal.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                      </span>

                      <button
                        type="button"
                        aria-label={`Remove pack row ${idx + 1}`}
                        onClick={() => setPackRows((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-1.5 rounded-lg text-purple-300/60 hover:text-rose-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPackRows((prev) => [...prev, { id: 110, n: 1 }])}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 hover:bg-amber-400/20 px-3.5 py-2 text-xs font-bold text-amber-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add item</span>
                </button>

                <div className="flex items-center gap-2">
                  <label htmlFor="pack-dawnium-price" className="text-xs text-purple-200/75">
                    Price in Dawnium
                  </label>
                  <input
                    id="pack-dawnium-price"
                    type="number"
                    min={0}
                    value={priceDawnium}
                    onChange={(e) => setPriceDawnium(Math.max(0, Number(e.target.value) || 0))}
                    className="w-28 rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2 font-mono-tabular text-sm text-white"
                  />
                </div>
              </div>
            </section>

            {/* Result Panel */}
            <aside
              className={`lg:col-span-5 rounded-3xl border p-6 space-y-4 ${
                packEval.verdict === 'great'
                  ? 'border-emerald-400/40 bg-emerald-500/10'
                  : packEval.verdict === 'fair'
                  ? 'border-amber-400/40 bg-amber-400/10'
                  : 'border-rose-400/40 bg-rose-500/10'
              }`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-purple-200/80">
                Pack Result
              </div>
              <div className="font-display text-4xl font-extrabold text-white tabular-nums">
                {packEval.totalDawniumValue.toLocaleString('en-US', { maximumFractionDigits: 1 })}{' '}
                <span className="text-base font-bold text-amber-300">Dawnium</span>
              </div>
              <p className="text-xs text-purple-100/80">
                Compared against a cost of <strong>{priceDawnium.toLocaleString()} Dawnium</strong>
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-xl bg-black/30 px-3 py-1.5 font-mono-tabular text-xs font-bold text-white">
                  {packEval.multiplier.toFixed(2)}× value
                </span>
                <span
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    packEval.verdict === 'great'
                      ? 'bg-emerald-400 text-[#0c2015]'
                      : packEval.verdict === 'fair'
                      ? 'bg-amber-400 text-[#130b1f]'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {packEval.verdict === 'great'
                    ? 'A good deal'
                    : packEval.verdict === 'fair'
                    ? 'About fair'
                    : 'Worth less than it costs'}
                </span>
              </div>
            </aside>
          </div>

          {/* All 7 Item Value Groups */}
          <div className="space-y-6">
            {ITEM_VALUE_GROUPS.map((grp) => (
              <section key={grp.id} className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-white">{grp.title}</h2>
                  <span className="text-xs text-purple-200/60">{grp.items.length} items</span>
                </div>
                {grp.note && <p className="text-xs text-purple-200/70">{grp.note}</p>}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {grp.items.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setPackRows((prev) => [...prev, { id: it.id, n: 1 }])}
                      className="rounded-2xl border border-white/10 hover:border-amber-400/45 bg-[#1a1229] p-4 text-left space-y-1 transition-all"
                    >
                      <div className="font-display text-xl font-extrabold text-amber-300 tabular-nums">
                        {it.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                      </div>
                      <div className="text-xs font-bold text-white truncate">{it.name}</div>
                      <div className="text-[11px] text-purple-200/60">
                        {it.per ? `Dawnium per ${it.per}` : 'Dawnium each · Click to add'}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      ) : (
        /* Top-Up Rewards (Stellaris) */
        <div className="space-y-6">
          {/* Spend Console */}
          <section className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 flex items-center gap-4">
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
                  <circle cx="55" cy="55" r={ringRadius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
                  <circle
                    cx="55"
                    cy="55"
                    r={ringRadius}
                    stroke="#f5b82e"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-xl font-extrabold text-white tabular-nums">
                    {reachedTiers.length}
                  </span>
                  <span className="text-[10px] text-purple-200/65">/ {STELLARIS_TIERS.length} tiers</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-purple-200/65">Current spend</div>
                <div className="font-display text-2xl font-extrabold text-amber-300 tabular-nums">
                  {formatUsd(spendCents)}
                </div>
                {nextTier && (
                  <div className="text-[11px] text-purple-200/75 mt-0.5">
                    {formatUsd(nextTier.usdCents - spendCents)} to Lv{nextTier.level}
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-9 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="space-y-1">
                  <label htmlFor="stellaris-usd" className="block text-xs text-purple-200/75">
                    Total Top-Up Spend (USD)
                  </label>
                  <input
                    id="stellaris-usd"
                    type="number"
                    min={0}
                    max={150000}
                    step={5}
                    value={spendUsd}
                    onChange={(e) => setSpendUsd(Math.max(0, Number(e.target.value) || 0))}
                    className="w-36 rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2 font-mono-tabular text-sm text-white"
                  />
                </div>

                <div className="flex-1 min-w-[200px] space-y-1">
                  <label htmlFor="stellaris-search" className="block text-xs text-purple-200/75">
                    Search rewards (e.g. Hero&apos;s Handbook, Stellatie, Cake)
                  </label>
                  <input
                    id="stellaris-search"
                    type="text"
                    value={rewardSearch}
                    onChange={(e) => setRewardSearch(e.target.value)}
                    placeholder="Filter reward name…"
                    className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2 text-xs text-white"
                  />
                </div>

                <button
                  type="button"
                  aria-pressed={majorOnly}
                  onClick={() => setMajorOnly((v) => !v)}
                  className={`self-end rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    majorOnly
                      ? 'border-amber-400 bg-amber-400 text-[#130b1f]'
                      : 'border-white/15 bg-white/[0.04] text-purple-200 hover:text-white'
                  }`}
                >
                  Major tiers only
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedGroupIdx(-1)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-semibold ${
                    selectedGroupIdx === -1
                      ? 'bg-amber-400 text-[#130b1f]'
                      : 'border border-white/10 bg-[#120c1d] text-purple-200/75 hover:text-white'
                  }`}
                >
                  All sets ({STELLARIS_GROUPS.length})
                </button>
                {STELLARIS_GROUPS.map((g, i) => (
                  <button
                    key={g.name}
                    type="button"
                    onClick={() => setSelectedGroupIdx(i)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold ${
                      selectedGroupIdx === i
                        ? 'bg-amber-400 text-[#130b1f]'
                        : 'border border-white/10 bg-[#120c1d] text-purple-200/75 hover:text-white'
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Stellaris Tier Groups */}
          <div className="space-y-6">
            {visibleGroups.map((grp) => (
              <section key={grp.name} className="space-y-3">
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{grp.name}</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {grp.shown.map((tier) => {
                    const reached = tier.usdCents <= spendCents;
                    const core = tier.core[0];
                    const others = [...tier.core.slice(1), ...tier.extras];
                    return (
                      <button
                        key={tier.level}
                        type="button"
                        onClick={() => {
                          if (reached) {
                            const prev = STELLARIS_TIERS[tier.level - 2];
                            setSpendUsd((prev ? prev.usdCents : 0) / 100);
                          } else {
                            setSpendUsd(tier.usdCents / 100);
                          }
                        }}
                        className={`rounded-2xl border p-4 text-left flex flex-col justify-between gap-3 transition-all ${
                          reached
                            ? 'border-emerald-400/45 bg-emerald-500/10'
                            : tier.major
                            ? 'border-amber-400/35 bg-[#1a1229] hover:border-amber-400'
                            : 'border-white/10 bg-[#1a1229] hover:border-white/25'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono-tabular font-bold text-purple-200/75">
                              Lv{tier.level} · {formatUsd(tier.usdCents)}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {tier.major && (
                                <span className="rounded-md border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                                  Major
                                </span>
                              )}
                              {reached && (
                                <span className="w-5 h-5 rounded-full bg-emerald-400 text-[#0c2015] flex items-center justify-center">
                                  <Check className="w-3 h-3" />
                                </span>
                              )}
                            </div>
                          </div>

                          {core && (
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                                    QUALITY_BADGE[core.quality] ?? 'border-white/15 text-purple-100'
                                  }`}
                                >
                                  {core.quality}
                                </span>
                                <span className="font-display text-sm font-bold text-white truncate">
                                  {core.name} ×{core.amount}
                                </span>
                              </div>
                              <p className="text-[11px] text-purple-200/70 line-clamp-2">
                                {core.description.replace(/\\n|\n/g, ' ')}
                              </p>
                            </div>
                          )}

                          {others.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {others.map((ex, i) => (
                                <span
                                  key={`${ex.id}-${i}`}
                                  className="rounded-lg border border-white/10 bg-[#120c1d] px-2 py-0.5 text-[10px] text-purple-100"
                                >
                                  {ex.name} ×{ex.amount}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="text-[11px] font-semibold">
                          {reached ? (
                            <span className="text-emerald-300">Reached · Click to step back</span>
                          ) : (
                            <span className="text-amber-300">
                              +{formatUsd(tier.usdCents - spendCents)} needed
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function classifyHuntPrize(desc: string): 'relic' | 'shards' | 'special' {
  const lower = desc.toLowerCase();
  if (lower.includes('relic')) return 'relic';
  if (lower.includes('fragment') || lower.includes('shard')) return 'shards';
  return 'special';
}

export function TreasureHuntPage({
  nowMs,
  serverLaunchDate,
  onNavigate,
}: {
  nowMs: number;
  serverLaunchDate: string;
  onNavigate: (route: string, title?: string) => void;
}) {
  const [prizeFilter, setPrizeFilter] = useState<'all' | 'relic' | 'special' | 'shards'>('all');

  const serverInfo = serverLaunchDate
    ? getServerDayInfo(serverLaunchDate, new Date(nowMs))
    : null;
  const currentDay = serverInfo?.day ?? null;

  const hunts = useMemo(() => {
    return ROADMAP_MILESTONES.filter(
      (m) => m.category === 'Treasure' || m.name.includes('Grand Treasure Hunt')
    ).map((m, idx) => {
      const miniMatch = /Mini-game:\s*([^(]+)\(run\s*(\d+)\)/i.exec(m.description);
      const minigame = miniMatch ? `${miniMatch[1].trim()} #${miniMatch[2]}` : '';
      const prizeText = m.description.replace(/·\s*Mini-game:.*$/i, '').trim() || m.name;
      const resolvedDate = serverLaunchDate
        ? resolveMilestoneDateLabel(serverLaunchDate, m.day)
        : null;
      return {
        ...m,
        huntNum: idx + 1,
        prizeText,
        minigame,
        resolvedDate,
        kind: classifyHuntPrize(`${m.name} ${prizeText}`),
      };
    });
  }, [serverLaunchDate]);

  const nextHunt =
    currentDay !== null ? hunts.find((h) => h.day >= currentDay) ?? null : hunts[0] ?? null;

  const filtered = hunts.filter((h) => (prizeFilter === 'all' ? true : h.kind === prizeFilter));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-lime-300">Planners</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
          <Compass className="w-7 h-7 text-amber-400" />
          <span>Treasure Hunt Planner</span>
        </h1>
        <p className="text-sm text-purple-100/75 max-w-2xl">
          Every weekly Grand Treasure Hunt in order, showing relic boxes, Statues &amp; gems, and mini-game rotations so you can save Auroradrasil Energy for the weeks you need.
        </p>
      </div>

      {/* Next Hunt Banner */}
      <section className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-500/12 via-[#1a1229] to-[#1a1229] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        {nextHunt ? (
          <div className="space-y-2">
            <div className="text-xs font-bold text-amber-300">
              {currentDay !== null
                ? nextHunt.day === currentDay
                  ? `Live today on your server (Day ${currentDay})`
                  : `Next hunt in ${nextHunt.day - currentDay} days · Day ${nextHunt.day}${nextHunt.resolvedDate ? ` (${nextHunt.resolvedDate})` : ''}`
                : `Week #${nextHunt.huntNum} · Server Day ${nextHunt.day}`}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{nextHunt.name}</h2>
            <p className="text-sm text-purple-100/85">{nextHunt.prizeText}</p>
            {nextHunt.minigame && (
              <p className="text-xs text-purple-200/70">Mini-game: {nextHunt.minigame}</p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-white">Weekly rotation</h2>
            <p className="text-xs text-purple-200/75">
              Your server is past the mapped Grand Treasure Hunts.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => onNavigate('/calendar', 'Server Calendar')}
          className="rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-4 py-2.5 text-xs font-bold shrink-0"
        >
          {serverLaunchDate ? 'Adjust launch date' : 'Set launch date on Calendar'}
        </button>
      </section>

      {/* Prize Filter + Hunt List */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-white">
          Weekly Schedule ({filtered.length} hunts)
        </h2>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Prize filter">
          {[
            { id: 'all', label: 'All' },
            { id: 'relic', label: 'Relic boxes' },
            { id: 'special', label: 'Statues & gems' },
            { id: 'shards', label: 'Skill fragments' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              aria-pressed={prizeFilter === btn.id}
              onClick={() => setPrizeFilter(btn.id as typeof prizeFilter)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                prizeFilter === btn.id
                  ? 'bg-lime-400 text-[#0d1c0a]'
                  : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((hunt) => {
          const past = currentDay !== null && hunt.day < currentDay;
          const isNext = nextHunt?.id === hunt.id;
          return (
            <li
              key={hunt.id}
              className={`rounded-2xl border p-4 space-y-2 ${
                isNext
                  ? 'border-amber-400/55 bg-amber-400/10'
                  : past
                  ? 'border-white/6 bg-[#160f23]/60 opacity-60'
                  : 'border-white/10 bg-[#1a1229]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-extrabold text-white">
                    #{hunt.huntNum}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-[#120c1d] px-2 py-0.5 font-mono-tabular text-amber-300">
                    Day {hunt.day}
                    {hunt.resolvedDate ? ` · ${hunt.resolvedDate}` : ''}
                  </span>
                </div>
                {isNext && (
                  <span className="rounded-full bg-amber-400 text-[#130b1f] px-2.5 py-0.5 text-[10px] font-bold">
                    Next
                  </span>
                )}
              </div>

              <div className="font-display text-sm font-bold text-white">{hunt.name}</div>
              <p className="text-xs text-purple-100/80">{hunt.prizeText}</p>
              {hunt.minigame && (
                <p className="text-[11px] text-purple-200/60">Mini-game: {hunt.minigame}</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
