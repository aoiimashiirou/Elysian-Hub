import { useMemo, useState } from 'react';
import { Sparkles, Star, Calculator, Route } from 'lucide-react';
import {
  ASTRAL_PACT_SEASONS,
  ASTRAL_STAT_LABELS,
  AstralStatKey,
  PRIMOSTAR_SEASONS,
  PrimostarSeasonNumber,
  calculatePrimostarHaul,
  computeAstralPactBonuses,
} from '../data/primostarData';

const PRIMOSTAR_CALC_STORAGE_KEY = 'sxs_compass_primostar_calc_v1';

interface SavedPrimostarCalc {
  season: PrimostarSeasonNumber;
  charAboveCap: number;
  gearAboveFloor: number;
  skillAboveFloor: number;
  petAboveFloor: number;
  relicAboveFloor: number;
  daysLeft: number;
  extraDailyPoints: number;
  currentAstralStars: number;
  addedPlannedStars: number;
}

const DEFAULT_CALC: SavedPrimostarCalc = {
  season: 1,
  charAboveCap: 25,
  gearAboveFloor: 60,
  skillAboveFloor: 80,
  petAboveFloor: 40,
  relicAboveFloor: 45,
  daysLeft: 7,
  extraDailyPoints: 180,
  currentAstralStars: 160,
  addedPlannedStars: 160,
};

function loadPrimostarState(): SavedPrimostarCalc {
  try {
    const raw = localStorage.getItem(PRIMOSTAR_CALC_STORAGE_KEY);
    if (!raw) return DEFAULT_CALC;
    return { ...DEFAULT_CALC, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CALC;
  }
}

export function PrimostarWorkbenchPage({
  initialTab = 'calculator',
  onNavigate,
}: {
  initialTab?: 'calculator' | 'planner';
  onNavigate: (route: string, title?: string) => void;
}) {
  const [tab, setTab] = useState<'calculator' | 'planner'>(initialTab);
  const [state, setState] = useState<SavedPrimostarCalc>(() => loadPrimostarState());
  const [mode, setMode] = useState<'quick' | 'detailed'>('quick');
  const [selectedSeasonMap, setSelectedSeasonMap] = useState<number>(1);

  const updateState = (patch: Partial<SavedPrimostarCalc>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PRIMOSTAR_CALC_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const result = useMemo(
    () =>
      calculatePrimostarHaul({
        season: state.season,
        charAboveCap: state.charAboveCap,
        gearAboveFloor: state.gearAboveFloor,
        skillAboveFloor: state.skillAboveFloor,
        petAboveFloor: state.petAboveFloor,
        relicAboveFloor: state.relicAboveFloor,
        daysLeft: mode === 'detailed' ? state.daysLeft : 0,
        extraDailyPoints: mode === 'detailed' ? state.extraDailyPoints : 0,
      }),
    [state, mode]
  );

  const targetStars = state.currentAstralStars + state.addedPlannedStars;
  const pactSummary = useMemo(
    () => computeAstralPactBonuses(state.currentAstralStars, targetStars),
    [state.currentAstralStars, targetStars]
  );

  const seasonChapter =
    ASTRAL_PACT_SEASONS.find((s) => s.season === selectedSeasonMap) ?? ASTRAL_PACT_SEASONS[0];

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - result.progressRatio);

  const switchTab = (next: 'calculator' | 'planner') => {
    setTab(next);
    if (next === 'calculator') {
      onNavigate('/primostar-calculator', 'Primostar Calculator');
    } else {
      onNavigate('/primostar-planner', 'Primostar Planner');
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header + Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-300">Planners</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Star className="w-7 h-7 text-teal-400" />
            <span>
              {tab === 'calculator' ? 'Primostar Calculator' : 'Primostar Planner · Astral Pact'}
            </span>
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            {tab === 'calculator'
              ? "Estimate how many Primostars your Season Levels will pay out at Season's End and push toward your next grade."
              : 'Map permanent Astral Pact stat bonuses across Seasons 1 to 5 and preview what your next Primostars unlock.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Primostar tools"
          className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#0f172a] shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'calculator'}
            onClick={() => switchTab('calculator')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'calculator'
                ? 'bg-teal-400 text-[#06151c]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Primostar Calculator</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'planner'}
            onClick={() => switchTab('planner')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'planner'
                ? 'bg-sky-400 text-[#06151c]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Astral Pact Planner</span>
          </button>
        </div>
      </div>

      {tab === 'calculator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Inputs */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Season">
                {PRIMOSTAR_SEASONS.map((s) => (
                  <button
                    key={s.season}
                    type="button"
                    aria-pressed={state.season === s.season}
                    onClick={() => updateState({ season: s.season })}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      state.season === s.season
                        ? 'bg-teal-400 text-[#06151c]'
                        : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                    }`}
                  >
                    S{s.season} · {s.seasonName}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#080d18]">
                {(['quick', 'detailed'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                      mode === m
                        ? 'bg-sky-400 text-[#06151c]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {m === 'quick' ? 'Quick estimate' : 'Detailed projection'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#080d18] px-4 py-3 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
              <span>
                Cap Level: <strong className="text-white">Lv.{result.spec.cap}</strong> · Relic Floor:{' '}
                <strong className="text-white">+{result.spec.floor.relic}</strong>
              </span>
              <span>
                Base payout: <strong className="text-sky-300">+{result.spec.fixed} ★</strong> + 1★ per{' '}
                <strong className="text-teal-300">{result.spec.divisor} pts</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  key: 'charAboveCap' as const,
                  label: `Character levels above Lv.${result.spec.cap}`,
                  ptsPer: result.spec.points.char,
                },
                {
                  key: 'gearAboveFloor' as const,
                  label: `Total Gear levels above floor (${result.spec.floor.gear})`,
                  ptsPer: result.spec.points.gear,
                },
                {
                  key: 'skillAboveFloor' as const,
                  label: `Total Skill levels above floor (${result.spec.floor.skill})`,
                  ptsPer: result.spec.points.skill,
                },
                {
                  key: 'petAboveFloor' as const,
                  label: `Total Fantomon levels above floor (${result.spec.floor.pet})`,
                  ptsPer: result.spec.points.pet,
                },
                {
                  key: 'relicAboveFloor' as const,
                  label: `Total Relic levels above +${result.spec.floor.relic}`,
                  ptsPer: result.spec.points.relic,
                },
              ].map((field) => (
                <div key={field.key} className="rounded-2xl border border-white/8 bg-[#080d18] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <label htmlFor={`primo-${field.key}`} className="font-medium text-slate-200">
                      {field.label}
                    </label>
                    <span className="font-mono-tabular text-[11px] text-teal-300 font-bold">
                      +{field.ptsPer} pts/lv
                    </span>
                  </div>
                  <input
                    id={`primo-${field.key}`}
                    type="number"
                    min={0}
                    value={state[field.key]}
                    onChange={(e) =>
                      updateState({ [field.key]: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full rounded-xl border border-white/12 bg-[#0f172a] px-3 py-2 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
                  />
                </div>
              ))}

              {mode === 'detailed' && (
                <div className="rounded-2xl border border-teal-400/25 bg-teal-400/8 p-3.5 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="primo-days" className="block text-[11px] text-slate-300 mb-1">
                        Days until end
                      </label>
                      <input
                        id="primo-days"
                        type="number"
                        min={0}
                        max={90}
                        value={state.daysLeft}
                        onChange={(e) =>
                          updateState({ daysLeft: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-full rounded-lg border border-white/12 bg-[#080d18] px-2.5 py-1.5 font-mono-tabular text-xs text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="primo-daily" className="block text-[11px] text-slate-300 mb-1">
                        Est. pts / day
                      </label>
                      <input
                        id="primo-daily"
                        type="number"
                        min={0}
                        value={state.extraDailyPoints}
                        onChange={(e) =>
                          updateState({ extraDailyPoints: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-full rounded-lg border border-white/12 bg-[#080d18] px-2.5 py-1.5 font-mono-tabular text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Live Orb Output */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
                  <circle cx="75" cy="75" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
                  <circle
                    cx="75"
                    cy="75"
                    r={radius}
                    stroke="#2dd4bf"
                    strokeWidth="10"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] text-slate-400">Est. Haul</span>
                  <span className="font-display text-3xl font-extrabold text-white tabular-nums">
                    {result.primostars.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-teal-300">★ Primostars</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="rounded-xl bg-teal-400 text-[#06151c] px-3 py-1 font-extrabold">
                  Grade {result.grade}
                </span>
                <span className="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tabular text-slate-200">
                  {result.totalPoints.toLocaleString()} pts
                </span>
              </div>

              {result.nextGrade ? (
                <p className="text-xs text-slate-300">
                  Need <strong className="text-teal-300">{result.pointsToNextGrade.toLocaleString()} pts</strong> (+
                  {result.starsToNextGrade} ★) for Grade <strong>{result.nextGrade}</strong>
                </p>
              ) : (
                <p className="text-xs font-semibold text-emerald-300">Max SSS Season Grade reached</p>
              )}
            </div>

            <div className="space-y-2 border-t border-white/8 pt-4 text-xs">
              <p className="font-semibold text-slate-300">Point breakdown</p>
              {[
                ['Character levels', result.breakdown.char],
                ['Gear enhancement', result.breakdown.gear],
                ['Skill levels', result.breakdown.skill],
                ['Fantomon levels', result.breakdown.pet],
                ['Relic levels', result.breakdown.relic],
                ...(result.breakdown.projected > 0 ? [['Projected daily gain', result.breakdown.projected]] : []),
              ].map(([lbl, val]) => (
                <div key={String(lbl)} className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-300/85">{lbl}</span>
                  <span className="font-mono-tabular font-semibold text-white">
                    {Number(val).toLocaleString()} pts
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                updateState({ addedPlannedStars: result.primostars });
                switchTab('planner');
              }}
              className="w-full rounded-xl bg-teal-400 hover:bg-teal-300 text-[#06151c] py-2.5 text-xs font-bold transition-colors"
            >
              Send +{result.primostars} ★ into Astral Pact Planner →
            </button>
          </div>
        </div>
      ) : (
        /* Astral Pact Constellation Star Map */
        <div className="space-y-6">
          {/* Top Star Inputs + Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Route className="w-4 h-4 text-teal-400" />
                <span>Your Primostar Pool</span>
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="astral-current" className="block text-xs text-slate-300">
                    Unlocked so far (★)
                  </label>
                  <input
                    id="astral-current"
                    type="number"
                    min={0}
                    max={25000}
                    value={state.currentAstralStars}
                    onChange={(e) =>
                      updateState({ currentAstralStars: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="astral-added" className="block text-xs text-slate-300">
                    Incoming / Planned (+★)
                  </label>
                  <input
                    id="astral-added"
                    type="number"
                    min={0}
                    max={25000}
                    value={state.addedPlannedStars}
                    onChange={(e) =>
                      updateState({ addedPlannedStars: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full rounded-xl border border-sky-400/35 bg-[#080d18] px-3 py-2 font-mono-tabular text-sm text-sky-300 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#080d18] p-4 flex items-center justify-between text-xs">
                <div>
                  <div className="text-slate-400">Nodes unlocked now → target</div>
                  <div className="font-display text-xl font-extrabold text-white mt-0.5 tabular-nums">
                    {pactSummary.unlockedCount} → <span className="text-sky-300">{pactSummary.targetCount}</span>{' '}
                    <span className="text-xs font-normal text-slate-400">/ {pactSummary.totalMilestones}</span>
                  </div>
                </div>
                {pactSummary.nextThreshold !== null && (
                  <div className="text-right">
                    <div className="text-slate-400">Next node cost</div>
                    <div className="font-mono-tabular font-bold text-teal-300">
                      {pactSummary.nextThreshold.toLocaleString()} ★
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-emerald-400/25 bg-[#0f172a] p-5 space-y-3">
                <h2 className="font-display text-sm font-bold text-emerald-300">
                  Bonuses unlocked right now ({state.currentAstralStars.toLocaleString()} ★)
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(pactSummary.unlockedTotals) as [AstralStatKey, number][]).length === 0 ? (
                    <span className="text-xs text-slate-400">No Astral Pact nodes unlocked yet.</span>
                  ) : (
                    (Object.entries(pactSummary.unlockedTotals) as [AstralStatKey, number][]).map(([k, pct]) => (
                      <span
                        key={k}
                        className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-200"
                      >
                        +{pct}% {ASTRAL_STAT_LABELS[k]}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-sky-400/30 bg-[#0f172a] p-5 space-y-3">
                <h2 className="font-display text-sm font-bold text-sky-300">
                  Extra bonuses gained at {targetStars.toLocaleString()} ★
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(pactSummary.gainedTotals) as [AstralStatKey, number][]).length === 0 ? (
                    <span className="text-xs text-slate-400">Increase Incoming Primostars to preview new nodes.</span>
                  ) : (
                    (Object.entries(pactSummary.gainedTotals) as [AstralStatKey, number][]).map(([k, pct]) => (
                      <span
                        key={k}
                        className="rounded-xl border border-sky-400/40 bg-sky-400/15 px-2.5 py-1 text-xs font-semibold text-sky-200"
                      >
                        +{pct}% {ASTRAL_STAT_LABELS[k]}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Season Constellation Selector + Interactive Star Map */}
          <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {ASTRAL_PACT_SEASONS.map((ch) => (
                  <button
                    key={ch.season}
                    type="button"
                    aria-pressed={selectedSeasonMap === ch.season}
                    onClick={() => setSelectedSeasonMap(ch.season)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      selectedSeasonMap === ch.season
                        ? 'bg-teal-400 text-[#06151c]'
                        : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                    }`}
                  >
                    S{ch.season} · {ch.name}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-400">
                {seasonChapter.milestones.length} constellation stars in Season {seasonChapter.season}
              </span>
            </div>

            {/* SVG Constellation Map */}
            <div className="rounded-2xl border border-white/10 bg-[#080d18] p-4 overflow-x-auto">
              <svg viewBox="0 0 920 150" className="w-full min-w-[680px] h-36">
                <polyline
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2"
                  points={seasonChapter.milestones
                    .slice(0, 20)
                    .map((_, i) => `${26 + i * 45},${75 + ((i % 2 === 0 ? -1 : 1) * (18 + (i % 3) * 10))}`)
                    .join(' ')}
                />
                {seasonChapter.milestones.slice(0, 20).map(([stars, stat, pct], i) => {
                  const x = 26 + i * 45;
                  const y = 75 + (i % 2 === 0 ? -1 : 1) * (18 + (i % 3) * 10);
                  const unlockedNow = state.currentAstralStars >= stars;
                  const unlockedTarget = targetStars >= stars;
                  return (
                    <g key={stars}>
                      <circle
                        cx={x}
                        cy={y}
                        r={unlockedNow ? 8 : unlockedTarget ? 7 : 5}
                        fill={unlockedNow ? '#34d399' : unlockedTarget ? '#38bdf8' : '#1e293b'}
                        stroke={unlockedTarget ? '#ffffff' : 'rgba(255,255,255,0.25)'}
                        strokeWidth={unlockedTarget ? 1.5 : 1}
                      />
                      <text x={x} y={y + 22} textAnchor="middle" fill="#cbd5e1" fontSize="9">
                        {stars}
                      </text>
                      <title>{`${stars} ★ → +${pct}% ${ASTRAL_STAT_LABELS[stat]}`}</title>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Season Milestones Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-2">
              {seasonChapter.milestones.map(([stars, stat, pct]) => {
                const unlockedNow = state.currentAstralStars >= stars;
                const unlockedTarget = targetStars >= stars;
                return (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => updateState({ addedPlannedStars: Math.max(0, stars - state.currentAstralStars) })}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      unlockedNow
                        ? 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200'
                        : unlockedTarget
                        ? 'border-sky-400/50 bg-sky-400/15 text-sky-200'
                        : 'border-white/8 bg-[#080d18] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="font-mono-tabular text-[11px] font-bold">{stars.toLocaleString()} ★</div>
                    <div className="text-[11px] font-semibold mt-0.5 truncate">
                      +{pct}% {ASTRAL_STAT_LABELS[stat]}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
