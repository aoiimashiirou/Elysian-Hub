import { useMemo, useState } from 'react';
import { Package } from 'lucide-react';
import {
  CART_PARTS,
  CART_RULES,
  CART_STORE_HOURS,
  CART_ITEM_IMAGES,
  CART_ITEM_NAMES,
  CART_PART_TONES,
  getCartYieldPerHour,
  getCartTotalUpgradeCost,
} from '../data/cartData';

function formatCount(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

export function CartUpgradesPage() {
  const [selectedIdx, setSelectedIdx] = useState(2); // Default: Wood
  const [currentLevel, setCurrentLevel] = useState(1);
  const [targetLevel, setTargetLevel] = useState(50);

  const part = CART_PARTS[selectedIdx] ?? CART_PARTS[0];
  const ruleSteps = CART_RULES[String(part.rule)] ?? [1];
  const maxLevel = ruleSteps.length;
  const clampedCurrent = Math.min(maxLevel, Math.max(1, currentLevel));
  const clampedTarget = Math.min(maxLevel, Math.max(clampedCurrent, targetLevel));

  const storeHours = CART_STORE_HOURS[String(part.rule)] ?? 36;
  const tone = CART_PART_TONES[part.name] ?? '#a3e635';

  const currentPerHour = getCartYieldPerHour(part, clampedCurrent);
  const targetPerHour = getCartYieldPerHour(part, clampedTarget);
  const perDay = currentPerHour * 24;
  const storageCap = currentPerHour * storeHours;
  const currentFactor = ruleSteps[clampedCurrent - 1] ?? 1;

  const nextCosts = useMemo(() => {
    const row = part.costs[clampedCurrent - 1];
    if (!row) return [];
    return part.costItems.map((itemId, idx) => ({
      itemId,
      name: CART_ITEM_NAMES[itemId] ?? `#${itemId}`,
      amount: row[idx] ?? 0,
      image: CART_ITEM_IMAGES[itemId],
    }));
  }, [part, clampedCurrent]);

  const totalCosts = useMemo(
    () => getCartTotalUpgradeCost(part, clampedCurrent, clampedTarget),
    [part, clampedCurrent, clampedTarget]
  );

  const upgradableParts = useMemo(
    () => CART_PARTS.filter((p) => p.upgrades),
    []
  );

  const curveGeometry = useMemo(() => {
    const top = Math.max(...ruleSteps, 1);
    const count = ruleSteps.length;
    const stride = Math.max(1, Math.floor(count / 150));
    const points: string[] = [];
    for (let i = 0; i < count; i += stride) {
      const x = (i / Math.max(1, count - 1)) * 600;
      const y = 220 - (ruleSteps[i] / top) * 204;
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const lastY = 220 - (ruleSteps[count - 1] / top) * 204;
    points.push(`600,${lastY.toFixed(1)}`);
    return { polyline: points.join(' '), top };
  }, [ruleSteps]);

  const xPosForLevel = (lv: number) =>
    ((lv - 1) / Math.max(1, maxLevel - 1)) * 600;
  const yPosForLevel = (lv: number) =>
    220 - ((ruleSteps[lv - 1] ?? 1) / curveGeometry.top) * 204;

  const maxRule1Levels = CART_RULES['1']?.length ?? 433;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-300">Planners</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Package className="w-7 h-7 text-teal-400" />
            <span>Cart Upgrades</span>
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            What every Cart part makes per hour at each level, how long it stores, and what upgrading it costs.
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-2.5 shrink-0">
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-center">
            <dd className="font-display text-lg font-extrabold text-white tabular-nums">
              {CART_PARTS.length}
            </dd>
            <dt className="text-[11px] text-slate-400">Cart parts</dt>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-center">
            <dd className="font-display text-lg font-extrabold text-teal-300 tabular-nums">
              {maxRule1Levels}
            </dd>
            <dt className="text-[11px] text-slate-400">Levels</dt>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-center">
            <dd className="font-display text-lg font-extrabold text-sky-300 tabular-nums">
              {CART_STORE_HOURS['1'] ?? 36}h
            </dd>
            <dt className="text-[11px] text-slate-400">Storage</dt>
          </div>
        </dl>
      </div>

      {/* 9 Cart Parts Selector Strip */}
      <div
        role="group"
        aria-label="Cart parts"
        className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5"
      >
        {CART_PARTS.map((p, idx) => {
          const active = idx === selectedIdx;
          const img = CART_ITEM_IMAGES[p.item];
          const pTone = CART_PART_TONES[p.name] ?? '#2dd4bf';
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-2xl border px-2.5 pt-3 pb-2.5 flex flex-col items-center gap-1.5 text-center transition-all ${
                active
                  ? 'border-teal-400/75 bg-[#162238] shadow-lg'
                  : 'border-white/10 bg-[#0f172a] hover:border-white/25'
              }`}
              style={active ? { boxShadow: `0 0 0 1px ${pTone}44` } : undefined}
            >
              <span
                className="w-12 h-12 rounded-full border border-white/12 bg-[#080d18] flex items-center justify-center p-1.5 shrink-0"
                style={active ? { borderColor: `${pTone}88` } : undefined}
              >
                {img ? (
                  <img
                    src={img}
                    alt={p.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="font-display text-xs font-bold text-teal-300">
                    {p.name.slice(0, 2)}
                  </span>
                )}
              </span>
              <span className="text-xs font-bold text-white truncate w-full">
                {p.name}
              </span>
              <span className="text-[10px] text-slate-400 tabular-nums">
                {formatCount(p.perHour)}/h base
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Inspector & Curve Card */}
      <section className="rounded-3xl border border-white/10 bg-[#0f172a] overflow-hidden">
        <div className="grid gap-6 p-6 lg:grid-cols-12 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-20 h-20 rounded-full border-2 bg-[#080d18] flex items-center justify-center p-2.5 shrink-0 shadow-inner"
                style={{ borderColor: `${tone}88` }}
              >
                {CART_ITEM_IMAGES[part.item] ? (
                  <img
                    src={CART_ITEM_IMAGES[part.item]}
                    alt={part.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="font-display text-lg font-bold text-teal-300">
                    {part.name.slice(0, 2)}
                  </span>
                )}
              </div>
              <div className="min-w-0 space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {part.name}
                </h2>
                <p className="text-xs text-slate-300/80 leading-relaxed">
                  {part.byLevel
                    ? 'This part has no upgrades: its yield grows with your character level.'
                    : part.upgrades
                    ? `Base yield ${formatCount(part.perHour)} per hour, multiplied by the level's factor.`
                    : 'This part has no upgrades.'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Current / Character Level */}
              <div className="space-y-1.5">
                <label
                  htmlFor="cart-current-level"
                  className="block text-xs font-semibold text-slate-300"
                >
                  {part.byLevel ? 'Your level' : 'Current level'}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={maxLevel}
                    value={clampedCurrent}
                    onChange={(e) => setCurrentLevel(Number(e.target.value))}
                    aria-label={part.byLevel ? 'Your level slider' : 'Current level slider'}
                    className="flex-1 min-w-0 accent-teal-400"
                  />
                  <input
                    id="cart-current-level"
                    type="number"
                    min={1}
                    max={maxLevel}
                    value={clampedCurrent}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setCurrentLevel(Math.min(maxLevel, Math.max(1, Math.round(val))));
                      }
                    }}
                    className="w-24 rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white text-center focus:outline-none focus:border-teal-400/60"
                  />
                </div>
              </div>

              {/* Target Level */}
              {part.upgrades && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="cart-target-level"
                    className="block text-xs font-semibold text-slate-300"
                  >
                    Target level
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={maxLevel}
                      value={clampedTarget}
                      onChange={(e) => setTargetLevel(Number(e.target.value))}
                      aria-label="Target level slider"
                      className="flex-1 min-w-0 accent-sky-400"
                    />
                    <input
                      id="cart-target-level"
                      type="number"
                      min={1}
                      max={maxLevel}
                      value={clampedTarget}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!Number.isNaN(val)) {
                          setTargetLevel(Math.min(maxLevel, Math.max(1, Math.round(val))));
                        }
                      }}
                      className="w-24 rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white text-center focus:outline-none focus:border-teal-400/60"
                    />
                  </div>
                </div>
              )}

              <p className="text-xs text-slate-400">
                Highest level: {maxLevel}
              </p>
            </div>
          </div>

          {/* Right SVG Yield Curve */}
          <figure className="lg:col-span-7 min-w-0 rounded-2xl border border-white/8 bg-[#080d18] p-4">
            <figcaption className="mb-2 flex items-baseline justify-between text-xs text-slate-300/80">
              <span>Yield per hour by level</span>
              <span className="font-mono-tabular font-semibold text-white">
                Up to {formatCount(part.perHour * curveGeometry.top)}/h
              </span>
            </figcaption>
            <svg
              viewBox="0 0 600 224"
              className="w-full h-auto"
              role="img"
              aria-label="Yield per hour by level curve"
            >
              <defs>
                <linearGradient id="cart-curve-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={tone} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={tone} stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75].map((ratio) => (
                <line
                  key={ratio}
                  x1={0}
                  x2={600}
                  y1={220 * ratio}
                  y2={220 * ratio}
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="3 6"
                />
              ))}
              <polygon
                points={`0,220 ${curveGeometry.polyline} 600,220`}
                fill="url(#cart-curve-fill)"
              />
              <polyline
                points={curveGeometry.polyline}
                fill="none"
                stroke={tone}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {part.upgrades && clampedTarget > clampedCurrent && (
                <rect
                  x={xPosForLevel(clampedCurrent)}
                  y={0}
                  width={Math.max(
                    2,
                    xPosForLevel(clampedTarget) - xPosForLevel(clampedCurrent)
                  )}
                  height={220}
                  fill={tone}
                  opacity={0.14}
                />
              )}
              {[clampedCurrent, ...(part.upgrades ? [clampedTarget] : [])].map(
                (lv, i) => {
                  const cx = xPosForLevel(lv);
                  const cy = yPosForLevel(lv);
                  const stroke = i === 0 ? '#2dd4bf' : tone;
                  return (
                    <g key={`${lv}-${i}`}>
                      <line
                        x1={cx}
                        x2={cx}
                        y1={0}
                        y2={220}
                        stroke={stroke}
                        strokeWidth={1.5}
                        strokeDasharray={i === 0 ? '4 4' : '0'}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={6.5}
                        fill="#080d18"
                        stroke={stroke}
                        strokeWidth={3}
                      />
                    </g>
                  );
                }
              )}
            </svg>
            <div className="mt-1.5 flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>Lv 1</span>
              <span>Lv {maxLevel}</span>
            </div>
          </figure>
        </div>

        {/* 4-Cell Fact Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#0a101d]">
          <div className="px-5 py-4">
            <p className="text-xs font-semibold text-slate-400">
              Per hour at level {clampedCurrent}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {formatCount(currentPerHour)}
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs font-semibold text-slate-400">
              Per day at level {clampedCurrent}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {formatCount(perDay)}
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs font-semibold text-slate-400">
              Fills up after {storeHours} hours
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
              {formatCount(storageCap)}
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs font-semibold text-slate-400">
              {part.upgrades
                ? `Per hour at level ${clampedTarget}`
                : 'Level factor'}
            </p>
            <p
              className="mt-1 font-display text-2xl font-extrabold tabular-nums"
              style={{ color: tone }}
            >
              {part.upgrades
                ? formatCount(targetPerHour)
                : `×${formatCount(currentFactor)}`}
            </p>
          </div>
        </div>
      </section>

      {/* Next Upgrade & Total Upgrade Cost Cards */}
      {part.upgrades && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <CostBreakdownCard
            title={`Next upgrade (to level ${Math.min(maxLevel, clampedCurrent + 1)})`}
            items={nextCosts}
            emptyMessage="Already at the highest level."
          />
          <CostBreakdownCard
            title={`Level ${clampedCurrent} to ${clampedTarget} in total`}
            items={totalCosts}
            emptyMessage={
              clampedCurrent >= clampedTarget
                ? 'Set a Target level higher than Current level to sum upgrade costs.'
                : 'No resource cost.'
            }
          />
        </div>
      )}

      {/* Every Upgradable Part at Current Level */}
      <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Every part at level {clampedCurrent}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            What each upgradable part makes per hour if it were at this level.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {upgradableParts.map((up) => {
            const perHr = getCartYieldPerHour(up, clampedCurrent);
            const img = CART_ITEM_IMAGES[up.item];
            const upTone = CART_PART_TONES[up.name] ?? '#2dd4bf';
            return (
              <li
                key={up.id}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080d18] p-3"
              >
                <span
                  className="w-10 h-10 rounded-full border bg-[#0f172a] flex items-center justify-center p-1.5 shrink-0"
                  style={{ borderColor: `${upTone}66` }}
                >
                  {img ? (
                    <img
                      src={img}
                      alt={up.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-xs font-bold text-teal-300">
                      {up.name.slice(0, 2)}
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-white truncate">
                  {up.name}
                </span>
                <span className="font-mono-tabular text-sm font-bold text-teal-300 shrink-0">
                  {formatCount(perHr)}/h
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="text-xs text-slate-400 leading-relaxed">
        From the game&apos;s Cart tables: base yield, the factor for each level, storage time, and upgrade costs. Bonuses from other sources (guild, events, items) are not added.
      </p>
    </div>
  );
}

function CostBreakdownCard({
  title,
  items,
  emptyMessage,
}: {
  title: string;
  items: { itemId: number; name: string; amount: number; image?: string }[];
  emptyMessage: string;
}) {
  const nonZero = items.filter((it) => it.amount > 0);
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
      <h2 className="font-display text-lg font-bold text-white">{title}</h2>
      {nonZero.length > 0 ? (
        <ul className="grid grid-cols-3 gap-3">
          {nonZero.map((it) => (
            <li
              key={it.itemId}
              className="rounded-2xl border border-white/10 bg-[#080d18] px-3 py-4 flex flex-col items-center gap-2 text-center"
            >
              <span className="w-12 h-12 rounded-full border border-white/10 bg-[#0f172a] flex items-center justify-center p-1.5">
                {it.image ? (
                  <img
                    src={it.image}
                    alt={it.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-xs font-bold text-teal-300">
                    #{it.itemId}
                  </span>
                )}
              </span>
              <span className="font-display text-lg font-extrabold text-white tabular-nums">
                {formatCount(it.amount)}
              </span>
              <span className="text-[11px] text-slate-400">{it.name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-400">{emptyMessage}</p>
      )}
    </section>
  );
}
