import { useMemo, useState } from 'react';
import {
  Check,
  Compass,
  BookOpen,
  Calendar,
  Coins,
  Swords,
  Search,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  GAMEPLAY_POINT_SOURCES,
  GAMEPLAY_RATING_ROWS,
  GAMEPLAY_REWARD_LABELS,
  GEAR_RATING_GRADES,
  NEXT_SEASON_TIMELINE,
  PLAY_TIERS,
  PRIMOSTAR_GOALS,
  PTS_PER_PRIMOSTAR,
  PlayTierId,
  SEASON_CAP_LEVELS,
  SEASON_CAP_RELICS,
  SEASON_END_PHASES,
  SEASON_KEEPS,
  SEASON_POINT_SOURCES,
  SEASON_RESETS,
} from '../data/seasonEndData';
import { GUIDE_GROUPS, GUIDE_TOPICS } from '../data/guidesData';
import { getServerDayInfo } from '../utils/timers';

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-white font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function SeasonEndPage({
  nowMs,
  serverLaunchDate,
  playTier,
  ticks,
  onSetPlayTier,
  onToggleTick,
  onNavigate,
}: {
  nowMs: number;
  serverLaunchDate: string;
  playTier: PlayTierId | null;
  ticks: string[];
  onSetPlayTier: (tier: PlayTierId) => void;
  onToggleTick: (stepId: string) => void;
  onNavigate: (route: string, title?: string) => void;
}) {
  const activeTier: PlayTierId = playTier ?? 'f2p';
  const serverInfo = serverLaunchDate ? getServerDayInfo(serverLaunchDate, new Date(nowMs)) : null;

  const visibleStepsCount = useMemo(() => {
    return SEASON_END_PHASES.reduce(
      (sum, phase) =>
        sum + phase.steps.filter((s) => !s.who || s.who.includes(activeTier)).length,
      0
    );
  }, [activeTier]);

  const completedVisibleCount = useMemo(() => {
    return SEASON_END_PHASES.reduce(
      (sum, phase) =>
        sum +
        phase.steps.filter(
          (s) => (!s.who || s.who.includes(activeTier)) && ticks.includes(s.id)
        ).length,
      0
    );
  }, [activeTier, ticks]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-orange-300">Events &amp; Servers</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Before the Season Ends
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Step-by-step preparation checklist for the final two weeks, final 36 hours, and launch day of the next season—tailored to your spending tier.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1a1229] px-5 py-3 flex items-center gap-4 shrink-0">
          <div>
            <div className="text-[11px] text-purple-200/60">Checklist progress</div>
            <div className="font-display text-xl font-extrabold text-amber-300 tabular-nums">
              {completedVisibleCount} / {visibleStepsCount} done
            </div>
          </div>
          {serverInfo && (
            <div className="pl-4 border-l border-white/10">
              <div className="text-[11px] text-purple-200/60">Your server</div>
              <div className="text-sm font-bold text-white">Day {serverInfo.day}</div>
            </div>
          )}
        </div>
      </div>

      {/* Playstyle Selector */}
      <section className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-white">Your playstyle</h2>
          <span className="text-xs text-purple-200/65">Filters advice &amp; highlights your Primostar targets</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PLAY_TIERS.map((tier) => {
            const active = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSetPlayTier(tier.id)}
                className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                  active
                    ? 'border-amber-400 bg-amber-400/15 text-white shadow-lg'
                    : 'border-white/10 bg-[#120c1d] text-purple-200/75 hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="font-display text-sm font-bold">{tier.name}</div>
                <div className="text-[11px] opacity-70 mt-0.5">
                  {tier.id === 'f2p'
                    ? 'Save & maximize free sources'
                    : tier.id === 'light'
                    ? 'Passes & high-value packs'
                    : tier.id === 'mid'
                    ? 'Stop points & Relic/Fantomon'
                    : 'Arena/Nexus rank & full affixes'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Phases Checklist */}
      <div className="space-y-6">
        {SEASON_END_PHASES.map((phase) => {
          const phaseSteps = phase.steps.filter(
            (s) => (!s.who || s.who.includes(activeTier)) && s.id !== 'bp'
          );
          return (
            <section
              key={phase.id}
              aria-label={phase.title}
              className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/8 pb-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">{phase.title}</h2>
                  <p className="text-xs text-amber-300/85 mt-0.5">{phase.when}</p>
                </div>
                <span className="text-xs font-mono-tabular text-purple-200/60">
                  {phaseSteps.filter((s) => ticks.includes(s.id)).length} / {phaseSteps.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {phaseSteps.map((step) => {
                  const checked = ticks.includes(step.id);
                  const cleanText = step.text.replace(/\*\*Battle Pass\*\* or /g, '').replace(/\*\*Battle Pass\*\* and /g, '');
                  return (
                    <div
                      key={step.id}
                      className={`rounded-2xl border p-4 flex items-start gap-3.5 transition-colors ${
                        checked
                          ? 'border-emerald-400/35 bg-emerald-500/10'
                          : 'border-white/8 bg-[#120c1d]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-label={`Mark "${step.id}" ${checked ? 'incomplete' : 'complete'}`}
                        aria-pressed={checked}
                        onClick={() => onToggleTick(step.id)}
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          checked
                            ? 'bg-emerald-400 border-emerald-400 text-[#0c2015]'
                            : 'border-white/25 text-transparent hover:border-amber-400'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex-1 space-y-2">
                        <p className={`text-xs sm:text-sm leading-relaxed ${checked ? 'text-purple-200/65 line-through' : 'text-purple-100/85'}`}>
                          {renderFormattedText(cleanText)}
                        </p>
                        {step.to && step.to.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {step.to.map((link) => (
                              <button
                                key={link}
                                type="button"
                                onClick={() => onNavigate(link)}
                                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] hover:border-amber-400/40 px-2.5 py-1 text-[11px] font-semibold text-amber-300"
                              >
                                <span>Open {link.replace('/', '')}</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Primostar Goals Table S1-S5 */}
      <section className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Primostar Goals by Season</h2>
            <p className="text-xs text-purple-200/70">
              Every <strong>{PTS_PER_PRIMOSTAR} Season Level points</strong> convert into 1 Primostar at season end.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/primostar-calculator', 'Primostar Calculator')}
            className="rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3.5 py-2 text-xs font-bold"
          >
            Calculate your Primostars →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRIMOSTAR_GOALS.map((s) => (
            <div key={s.season} className="rounded-2xl border border-white/10 bg-[#120c1d] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-white">
                  S{s.season} · {s.name}
                </span>
                <span className="text-[11px] font-mono-tabular text-purple-200/60">
                  Cap Lv.{SEASON_CAP_LEVELS[s.season - 1]} / +{SEASON_CAP_RELICS[s.season - 1]}
                </span>
              </div>
              <ul className="space-y-1.5">
                {s.goals.map(([stars, label, who]) => {
                  const mine = who.includes(activeTier);
                  return (
                    <li
                      key={`${s.season}-${stars}`}
                      className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs ${
                        mine
                          ? 'bg-amber-400/15 border border-amber-400/35 text-amber-200 font-semibold'
                          : 'bg-white/[0.02] text-purple-200/70'
                      }`}
                    >
                      <span>{label}</span>
                      <span className="font-mono-tabular font-bold">{stars.toLocaleString()} ★</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Gear Rating, Gameplay Rating & Point Values */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Gear Rating Thresholds</h2>
          <div className="space-y-2">
            {GEAR_RATING_GRADES.map(([grade, pts, bonus]) => (
              <div
                key={grade}
                className="rounded-xl border border-white/8 bg-[#120c1d] px-3.5 py-2.5 flex items-center justify-between text-xs"
              >
                <span className="font-display font-bold text-amber-300">{grade} Rating</span>
                <span className="font-mono-tabular text-purple-200/75">{pts.toLocaleString()} pts</span>
                <span className="text-emerald-300 font-semibold">{bonus}</span>
              </div>
            ))}
          </div>

          <h3 className="font-display text-base font-bold text-white pt-3">Season Level Points</h3>
          <div className="space-y-1.5">
            {SEASON_POINT_SOURCES.map(([label, pts]) => (
              <div key={label} className="flex justify-between text-xs py-1 border-b border-white/6">
                <span className="text-purple-100/80">{label}</span>
                <span className="font-mono-tabular font-bold text-amber-300">+{pts} pts / lv</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Gameplay Rating Rewards &amp; Sources</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-white/10 text-purple-200/65">
                  <th className="py-2 pr-3">Grade</th>
                  <th className="py-2 pr-3">Points</th>
                  {GAMEPLAY_REWARD_LABELS.map((lbl) => (
                    <th key={lbl} className="py-2 pr-3">{lbl}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 font-mono-tabular">
                {GAMEPLAY_RATING_ROWS.map((row) => (
                  <tr key={String(row[0])}>
                    <td className="py-2 pr-3 font-display font-bold text-amber-300">{row[0]}</td>
                    <td className="py-2 pr-3 text-white">{Number(row[1]).toLocaleString()}</td>
                    <td className="py-2 pr-3 text-purple-100/85">{row[2]}</td>
                    <td className="py-2 pr-3 text-purple-100/85">{row[3]}</td>
                    <td className="py-2 pr-3 text-purple-100/85">{row[4]}</td>
                    <td className="py-2 pr-3 text-purple-100/85">{row[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 space-y-1.5">
            <p className="text-xs font-semibold text-purple-200/75">Point sources</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {GAMEPLAY_POINT_SOURCES.map(([label, maxPts]) => (
                <div key={label} className="rounded-xl border border-white/8 bg-[#120c1d] px-3 py-2 flex items-center justify-between text-xs">
                  <span className="text-purple-100/80">{label}</span>
                  <span className="font-mono-tabular font-bold text-emerald-300">up to {maxPts.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Next Season Timeline + Resets vs Keeps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-white">Next Season Timeline (Days 1–84)</h2>
          <div className="space-y-2">
            {NEXT_SEASON_TIMELINE.map(([day, desc]) => (
              <div key={day} className="rounded-xl border border-white/8 bg-[#120c1d] px-3.5 py-2.5 flex items-start gap-3 text-xs">
                <span className="font-mono-tabular font-bold text-amber-300 shrink-0 w-12">Day {day}</span>
                <span className="text-purple-100/85 leading-relaxed">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-rose-400/25 bg-rose-500/[0.06] p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-rose-200 flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>What resets</span>
            </h2>
            <ul className="space-y-2 text-xs text-purple-100/80 list-disc pl-4 leading-relaxed">
              {SEASON_RESETS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-emerald-400/25 bg-emerald-500/[0.06] p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-emerald-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>What you keep</span>
            </h2>
            <ul className="space-y-2 text-xs text-purple-100/80 list-disc pl-4 leading-relaxed">
              {SEASON_KEEPS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const GUIDE_GROUP_ICON_MAP = {
  compass: Compass,
  swords: Swords,
  calendar: Calendar,
  coins: Coins,
} as const;

export function GuidesPage({
  onNavigate,
}: {
  onNavigate: (route: string, title?: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<string>('all');

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDE_TOPICS.filter((topic) => {
      if (activeGroup !== 'all') {
        const grp = GUIDE_GROUPS.find((g) => g.id === activeGroup);
        if (grp && !grp.ids.includes(topic.id)) return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.points.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, activeGroup]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-orange-300">Events &amp; Servers</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-amber-400" />
            <span>Guides</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Every core system explained clearly: progression, seasons, skills, Fantomons, relics, gems, companions, and daily spending.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-purple-200/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Filter guides"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics or keywords…"
            className="w-full rounded-xl border border-white/15 bg-[#100a1b] pl-10 pr-4 py-2 text-xs text-white placeholder:text-purple-200/45 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sticky Left Topic-Group Nav */}
        <aside className="lg:col-span-3 lg:sticky lg:top-20 rounded-3xl border border-white/10 bg-[#1a1229] p-4 space-y-2">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
              activeGroup === 'all'
                ? 'bg-amber-400 text-[#130b1f]'
                : 'text-purple-200/80 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>All topics</span>
            <span className="tabular-nums">{GUIDE_TOPICS.length}</span>
          </button>

          {GUIDE_GROUPS.map((grp) => {
            const Icon = GUIDE_GROUP_ICON_MAP[grp.icon as keyof typeof GUIDE_GROUP_ICON_MAP] ?? Compass;
            const active = activeGroup === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setActiveGroup(grp.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2.5 ${
                  active
                    ? 'bg-orange-400/20 border border-orange-400/40 text-amber-200'
                    : 'text-purple-200/75 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 truncate">{grp.label}</span>
                <span className="text-[11px] opacity-65 tabular-nums">{grp.ids.length}</span>
              </button>
            );
          })}
        </aside>

        {/* Topic Cards */}
        <div className="lg:col-span-9 space-y-4">
          {filteredTopics.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/15 bg-[#1a1229]/60 p-10 text-center text-sm text-purple-200/70">
              No guide topics match "{query}".
            </div>
          ) : (
            filteredTopics.map((topic) => (
              <article
                key={topic.id}
                className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl border border-white/10 bg-[#120c1d] flex items-center justify-center text-lg shrink-0">
                    {topic.icon}
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    {topic.title}
                  </h2>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-purple-100/80 leading-relaxed pl-1">
                  {topic.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" aria-hidden="true" />
                      <span>{renderFormattedText(pt)}</span>
                    </li>
                  ))}
                </ul>

                {topic.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/8">
                    {topic.links.map((route) => (
                      <button
                        key={route}
                        type="button"
                        onClick={() => onNavigate(route)}
                        className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] hover:border-amber-400/40 px-3 py-1.5 text-xs font-semibold text-amber-300 transition-colors"
                      >
                        <span>Open {route.replace('/', '')}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
