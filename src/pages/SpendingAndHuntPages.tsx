import { useMemo, useState } from 'react';
import { Gem, Plus, Trash2, Map, Crown, Check, Sparkles } from 'lucide-react';
import {
  ITEM_VALUE_GROUPS,
  ITEM_VALUES_FLAT,
  STELLARIS_GROUPS,
  STELLARIS_TIERS,
  evaluatePackValue,
} from '../data/spendingData';
import { getSpendingItemImage } from '../data/spendingImages';
import { ROADMAP_MILESTONES } from '../data/calendarData';
import {
  DEFAULT_PHP_PER_USD,
  formatPhpEstimate,
  resolveMilestoneDateLabel,
  usdCentsToPhp,
} from '../utils/compassHelpers';
import { getServerDayInfo } from '../utils/timers';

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
  const [phpRate, setPhpRate] = useState(DEFAULT_PHP_PER_USD);
  const [spendPhp, setSpendPhp] = useState(150 * DEFAULT_PHP_PER_USD);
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

  const currentSpendPhp = Math.max(0, Math.round(spendPhp));
  const reachedTiers = STELLARIS_TIERS.filter(
    (t) => usdCentsToPhp(t.usdCents, phpRate) <= currentSpendPhp
  );
  const nextTier = STELLARIS_TIERS.find(
    (t) => usdCentsToPhp(t.usdCents, phpRate) > currentSpendPhp
  );
  const minPhp = usdCentsToPhp(STELLARIS_TIERS[0]?.usdCents ?? 500, phpRate);
  const maxPhp = usdCentsToPhp(
    STELLARIS_TIERS[STELLARIS_TIERS.length - 1]?.usdCents ?? 15000000,
    phpRate
  );
  const ringRadius = 46;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - Math.min(1, maxPhp > 0 ? currentSpendPhp / maxPhp : 0));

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
          <p className="text-xs font-semibold text-teal-300">Planners · Spending</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            {tab === 'values' ? (
              <>
                <Gem className="w-7 h-7 text-teal-400" />
                <span>Item Values &amp; Pack Check</span>
              </>
            ) : (
              <>
                <Crown className="w-7 h-7 text-teal-400" />
                <span>Top-Up Rewards (Stellaris)</span>
              </>
            )}
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            {tab === 'values'
              ? 'Check what any shop slot or bundle gives in Dawnium value before spending.'
              : `Every Stellaris Top-Up Reward tier from ${formatPhpEstimate(minPhp)} to ${formatPhpEstimate(maxPhp)} (est. PHP at ₱${phpRate}/$1), including permanent Stat Dishes and Wardrobe sets.`}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Spending planners"
          className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#0f172a] shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'values'}
            onClick={() => switchTab('values')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'values'
                ? 'bg-teal-400 text-[#06151c]'
                : 'text-slate-300 hover:text-white'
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
                ? 'bg-sky-400 text-[#06151c]'
                : 'text-slate-300 hover:text-white'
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
            <section className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Pack Check</h2>
                <p className="text-xs text-slate-400 mt-0.5">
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
                      className="rounded-2xl border border-white/8 bg-[#080d18] p-3 flex flex-wrap items-center gap-2.5"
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
                        className="flex-1 min-w-[180px] rounded-xl border border-white/12 bg-[#0f172a] px-3 py-2 text-xs text-white"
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

                      <span className="text-xs text-slate-400">×</span>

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
                        className="w-20 rounded-xl border border-white/12 bg-[#0f172a] px-3 py-2 font-mono-tabular text-xs text-white text-center"
                      />

                      <span className="w-24 text-right font-mono-tabular text-xs font-bold text-teal-300">
                        {lineVal.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                      </span>

                      <button
                        type="button"
                        aria-label={`Remove pack row ${idx + 1}`}
                        onClick={() => setPackRows((prev) => prev.filter((_, i) => i !== idx))}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-300"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-teal-400/35 bg-teal-400/10 hover:bg-teal-400/20 px-3.5 py-2 text-xs font-bold text-teal-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add item</span>
                </button>

                <div className="flex items-center gap-2">
                  <label htmlFor="pack-dawnium-price" className="text-xs text-slate-300">
                    Price in Dawnium
                  </label>
                  <input
                    id="pack-dawnium-price"
                    type="number"
                    min={0}
                    value={priceDawnium}
                    onChange={(e) => setPriceDawnium(Math.max(0, Number(e.target.value) || 0))}
                    className="w-28 rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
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
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Pack Result
              </div>
              <div className="font-display text-4xl font-extrabold text-white tabular-nums">
                {packEval.totalDawniumValue.toLocaleString('en-US', { maximumFractionDigits: 1 })}{' '}
                <span className="text-base font-bold text-teal-300">Dawnium</span>
              </div>
              <p className="text-xs text-slate-200">
                Compared against a cost of <strong>{priceDawnium.toLocaleString()} Dawnium</strong>
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-xl bg-black/30 px-3 py-1.5 font-mono-tabular text-xs font-bold text-white">
                  {packEval.multiplier.toFixed(2)}× value
                </span>
                <span
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    packEval.verdict === 'great'
                      ? 'bg-emerald-400 text-[#06151c]'
                      : packEval.verdict === 'fair'
                      ? 'bg-amber-400 text-[#06151c]'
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
                  <span className="text-xs text-slate-400">{grp.items.length} items</span>
                </div>
                {grp.note && <p className="text-xs text-slate-400">{grp.note}</p>}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {grp.items.map((it) => {
                    const img = getSpendingItemImage(it.id);
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => setPackRows((prev) => [...prev, { id: it.id, n: 1 }])}
                        className="rounded-2xl border border-white/10 hover:border-teal-400/45 bg-[#0f172a] p-4 text-left space-y-1.5 transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-display text-xl font-extrabold text-teal-300 tabular-nums">
                            {it.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                          </div>
                          {img && (
                            <img
                              src={img}
                              alt=""
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-lg object-contain bg-[#080d18] p-0.5 shrink-0"
                            />
                          )}
                        </div>
                        <div className="text-xs font-bold text-white truncate">{it.name}</div>
                        <div className="text-[11px] text-slate-400">
                          {it.per ? `Dawnium per ${it.per}` : 'Dawnium each · Click to add'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      ) : (
        /* Top-Up Rewards (Stellaris) */
        <div className="space-y-6">
          {/* Spend Console */}
          <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 flex items-center gap-4">
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
                  <circle cx="55" cy="55" r={ringRadius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
                  <circle
                    cx="55"
                    cy="55"
                    r={ringRadius}
                    stroke="#2dd4bf"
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
                  <span className="text-[10px] text-slate-400">/ {STELLARIS_TIERS.length} tiers</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Current spend (est.)</div>
                <div className="font-display text-2xl font-extrabold text-teal-300 tabular-nums">
                  {formatPhpEstimate(currentSpendPhp, false)}
                </div>
                {nextTier && (
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    {formatPhpEstimate(usdCentsToPhp(nextTier.usdCents, phpRate) - currentSpendPhp)} to Lv{nextTier.level}
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-9 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="space-y-1">
                  <label htmlFor="stellaris-php" className="block text-xs text-slate-300">
                    Total Top-Up Spend (Est. PHP)
                  </label>
                  <input
                    id="stellaris-php"
                    type="number"
                    min={0}
                    max={maxPhp}
                    step={100}
                    value={spendPhp}
                    onChange={(e) => setSpendPhp(Math.max(0, Number(e.target.value) || 0))}
                    className="w-36 rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="stellaris-rate" className="block text-xs text-slate-300">
                    Est. Rate (₱ / $1)
                  </label>
                  <input
                    id="stellaris-rate"
                    type="number"
                    min={1}
                    step={0.5}
                    value={phpRate}
                    onChange={(e) => setPhpRate(Math.max(1, Number(e.target.value) || DEFAULT_PHP_PER_USD))}
                    className="w-24 rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div className="flex-1 min-w-[200px] space-y-1">
                  <label htmlFor="stellaris-search" className="block text-xs text-slate-300">
                    Search rewards (e.g. Hero&apos;s Handbook, Stellatie, Cake)
                  </label>
                  <input
                    id="stellaris-search"
                    type="text"
                    value={rewardSearch}
                    onChange={(e) => setRewardSearch(e.target.value)}
                    placeholder="Filter reward name…"
                    className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <button
                  type="button"
                  aria-pressed={majorOnly}
                  onClick={() => setMajorOnly((v) => !v)}
                  className={`self-end rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    majorOnly
                      ? 'border-teal-400 bg-teal-400 text-[#06151c]'
                      : 'border-white/15 bg-white/[0.04] text-slate-200 hover:text-white'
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
                      ? 'bg-teal-400 text-[#06151c]'
                      : 'border border-white/10 bg-[#080d18] text-slate-300 hover:text-white'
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
                        ? 'bg-teal-400 text-[#06151c]'
                        : 'border border-white/10 bg-[#080d18] text-slate-300 hover:text-white'
                    }`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Stellaris Tier Groups */}
          <div className="space-y-8">
            {visibleGroups.map((grp) => (
              <section key={grp.name} className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span>{grp.name}</span>
                  </h2>

                  {grp.pieces.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {grp.pieces.map((pc) => {
                        const pcImg = getSpendingItemImage(pc.id);
                        return (
                          <div
                            key={pc.id}
                            title={pc.name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0f172a] pr-2.5 pl-1 py-0.5 text-[11px] text-slate-200"
                          >
                            {pcImg && (
                              <img
                                src={pcImg}
                                alt={pc.name}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="w-6 h-6 rounded-full object-contain bg-[#080d18] shrink-0"
                              />
                            )}
                            <span className="truncate max-w-[120px]">{pc.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {grp.shown.map((tier) => {
                    const tierPhp = usdCentsToPhp(tier.usdCents, phpRate);
                    const reached = tierPhp <= currentSpendPhp;
                    const core = tier.core[0];
                    const coreImg = core ? getSpendingItemImage(core.id) : undefined;
                    const others = [...tier.core.slice(1), ...tier.extras];
                    return (
                      <button
                        key={tier.level}
                        type="button"
                        onClick={() => {
                          if (reached) {
                            const prev = STELLARIS_TIERS[tier.level - 2];
                            setSpendPhp(prev ? usdCentsToPhp(prev.usdCents, phpRate) : 0);
                          } else {
                            setSpendPhp(tierPhp);
                          }
                        }}
                        className={`rounded-2xl border p-4 text-left flex flex-col justify-between gap-3 transition-all ${
                          reached
                            ? 'border-emerald-400/45 bg-emerald-500/10'
                            : tier.major
                            ? 'border-teal-400/35 bg-[#0f172a] hover:border-teal-400'
                            : 'border-white/10 bg-[#0f172a] hover:border-white/25'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono-tabular font-bold text-slate-300">
                              Lv{tier.level} · {formatPhpEstimate(tierPhp)}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {tier.major && (
                                <span className="rounded-md border border-teal-400/40 bg-teal-400/15 px-2 py-0.5 text-[10px] font-bold text-teal-300">
                                  Major
                                </span>
                              )}
                              {reached && (
                                <span className="w-5 h-5 rounded-full bg-emerald-400 text-[#06151c] flex items-center justify-center">
                                  <Check className="w-3 h-3" />
                                </span>
                              )}
                            </div>
                          </div>

                          {core && (
                            <div className="flex items-start gap-3">
                              <div className="w-14 h-14 rounded-2xl border border-white/12 bg-[#080d18] p-1.5 flex items-center justify-center shrink-0">
                                {coreImg ? (
                                  <img
                                    src={coreImg}
                                    alt={core.name}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <span className="font-display text-xs font-bold text-teal-300">
                                    #{core.id}
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span
                                    className={`rounded-md border px-2 py-0.5 text-[10px] font-bold shrink-0 ${
                                      QUALITY_BADGE[core.quality] ?? 'border-white/15 text-slate-100'
                                    }`}
                                  >
                                    {core.quality}
                                  </span>
                                  <span className="font-display text-sm font-bold text-white truncate">
                                    {core.name} ×{core.amount}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 line-clamp-2">
                                  {core.description.replace(/\\n|\n/g, ' ')}
                                </p>
                              </div>
                            </div>
                          )}

                          {others.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {others.map((ex, i) => {
                                const exImg = getSpendingItemImage(ex.id);
                                const isExtraCore = i < Math.max(0, tier.core.length - 1);
                                return (
                                  <span
                                    key={`${ex.id}-${i}`}
                                    title={`${ex.name} ×${ex.amount} — ${ex.description.replace(/\\n|\n/g, ' ')}`}
                                    className={`inline-flex items-center gap-1.5 rounded-full border py-0.5 pr-2.5 pl-1 text-[11px] ${
                                      isExtraCore
                                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                                        : 'border-white/10 bg-[#080d18] text-slate-200'
                                    }`}
                                  >
                                    {exImg && (
                                      <img
                                        src={exImg}
                                        alt={ex.name}
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                        className="w-5 h-5 rounded-full object-contain bg-[#0f172a] shrink-0"
                                      />
                                    )}
                                    <span className="truncate max-w-[125px]">{ex.name}</span>
                                    <b className="text-teal-300 tabular-nums">×{ex.amount}</b>
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="text-[11px] font-semibold">
                          {reached ? (
                            <span className="text-emerald-300">Reached · Click to step back</span>
                          ) : (
                            <span className="text-sky-300">
                              +{formatPhpEstimate(tierPhp - currentSpendPhp)} needed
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
        <p className="text-xs font-semibold text-teal-300">Planners</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
          <Map className="w-7 h-7 text-teal-400" />
          <span>Treasure Hunt Planner</span>
        </h1>
        <p className="text-sm text-slate-300/80 max-w-2xl">
          Every weekly Grand Treasure Hunt in order, showing relic boxes, Statues &amp; gems, and mini-game rotations so you can save Auroradrasil Energy for the weeks you need.
        </p>
      </div>

      {/* Next Hunt Banner */}
      <section className="rounded-3xl border border-teal-400/30 bg-gradient-to-br from-teal-500/12 via-[#0f172a] to-[#0f172a] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        {nextHunt ? (
          <div className="space-y-2">
            <div className="text-xs font-bold text-teal-300">
              {currentDay !== null
                ? nextHunt.day === currentDay
                  ? `Live today on your server (Day ${currentDay})`
                  : `Next hunt in ${nextHunt.day - currentDay} days · Day ${nextHunt.day}${nextHunt.resolvedDate ? ` (${nextHunt.resolvedDate})` : ''}`
                : `Week #${nextHunt.huntNum} · Server Day ${nextHunt.day}`}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{nextHunt.name}</h2>
            <p className="text-sm text-slate-200">{nextHunt.prizeText}</p>
            {nextHunt.minigame && (
              <p className="text-xs text-slate-400">Mini-game: {nextHunt.minigame}</p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-white">Weekly rotation</h2>
            <p className="text-xs text-slate-400">
              Your server is past the mapped Grand Treasure Hunts.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => onNavigate('/calendar', 'Server Calendar')}
          className="rounded-xl bg-teal-400 hover:bg-teal-300 text-[#06151c] px-4 py-2.5 text-xs font-bold shrink-0"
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
                  ? 'bg-teal-400 text-[#06151c]'
                  : 'border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white'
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
                  ? 'border-teal-400/55 bg-teal-400/10'
                  : past
                  ? 'border-white/6 bg-[#080d18]/75 opacity-60'
                  : 'border-white/10 bg-[#0f172a]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-extrabold text-white">
                    #{hunt.huntNum}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-[#080d18] px-2 py-0.5 font-mono-tabular text-teal-300">
                    Day {hunt.day}
                    {hunt.resolvedDate ? ` · ${hunt.resolvedDate}` : ''}
                  </span>
                </div>
                {isNext && (
                  <span className="rounded-full bg-teal-400 text-[#06151c] px-2.5 py-0.5 text-[10px] font-bold">
                    Next
                  </span>
                )}
              </div>

              <div className="font-display text-sm font-bold text-white">{hunt.name}</div>
              <p className="text-xs text-slate-300/85">{hunt.prizeText}</p>
              {hunt.minigame && (
                <p className="text-[11px] text-slate-400">Mini-game: {hunt.minigame}</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
