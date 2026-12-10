import { useState } from 'react';
import {
  Search,
  ArrowRight,
  Calendar,
  Gift,
  Trophy,
  Sparkles,
  Gauge,
  Check,
  Copy,
  Route,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
} from 'lucide-react';
import {
  SITE_STATS,
  FEATURED_SLIDES,
  MOST_USED_PAGES,
  DIRECTORY_SECTIONS,
  WHATS_NEW,
} from '../data/gameData';
import { EVENT_CATEGORIES, EventCategory, ROADMAP_MILESTONES } from '../data/calendarData';
import { DailyResetInfo, getServerDayInfo } from '../utils/timers';
import { resolveMilestoneDateLabel } from '../utils/compassHelpers';
import { CompassBackdropSvg } from '../components/CompassMark';
import { CompassUserState } from '../utils/storage';
import { copyTextSafely } from '../utils/clipboard';

const GANTT_LANE_THEME: Record<
  EventCategory,
  { dot: string; text: string; chip: string }
> = {
  Seasonal: {
    dot: 'bg-amber-400',
    text: 'text-amber-300',
    chip: 'bg-amber-400/15 border-amber-400/45 text-amber-200',
  },
  Raid: {
    dot: 'bg-rose-400',
    text: 'text-rose-300',
    chip: 'bg-rose-400/15 border-rose-400/45 text-rose-200',
  },
  Update: {
    dot: 'bg-sky-400',
    text: 'text-sky-300',
    chip: 'bg-sky-400/15 border-sky-400/45 text-sky-200',
  },
  Treasure: {
    dot: 'bg-emerald-400',
    text: 'text-emerald-300',
    chip: 'bg-emerald-400/15 border-emerald-400/45 text-emerald-200',
  },
};

interface HomePageProps {
  nowMs: number;
  resetInfo: DailyResetInfo;
  userState: CompassUserState;
  onNavigate: (route: string, title?: string) => void;
  onOpenSearch: () => void;
}

const START_SHORTCUTS = [
  { label: 'Calendar', route: '/calendar', icon: Calendar, ring: 'border-sky-400/45 bg-sky-500/15 text-sky-300' },
  { label: 'Gift codes', route: '/codes', icon: Gift, ring: 'border-orange-400/45 bg-orange-500/15 text-orange-300' },
  { label: 'Class tier list', route: '/class-tier-list', icon: Trophy, ring: 'border-rose-400/45 bg-rose-500/15 text-rose-300' },
  { label: 'Skills', route: '/skills', icon: Sparkles, ring: 'border-purple-400/45 bg-purple-500/15 text-purple-300' },
  { label: 'XP calculator', route: '/xp-calculator', icon: Gauge, ring: 'border-lime-400/45 bg-lime-500/15 text-lime-300' },
];

export function HomePage({
  nowMs,
  resetInfo,
  userState,
  onNavigate,
  onOpenSearch,
}: HomePageProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showAllNews, setShowAllNews] = useState(false);

  const activeSlide = FEATURED_SLIDES[featuredIdx];
  const workingCodes = userState.giftCodes.filter((c) => c.status === 'working');
  const effectiveLaunchDate = userState.serverLaunchDate || '2026-11-04';
  const serverInfo = getServerDayInfo(effectiveLaunchDate, new Date(nowMs));
  const currentServerDay = Math.max(1, serverInfo?.day ?? 1);

  const ganttScope =
    currentServerDay <= 46
      ? { label: 'Season 1 (D1–46)', minDay: 1, maxDay: 46 }
      : currentServerDay <= 110
      ? { label: 'Season 2 (D47–110)', minDay: 47, maxDay: 110 }
      : currentServerDay <= 180
      ? { label: 'Season 3 (D111–180)', minDay: 111, maxDay: 180 }
      : { label: 'Full Arc (D1–505)', minDay: 1, maxDay: 505 };

  const ganttTicks = [0, 0.25, 0.5, 0.75, 1].map((t) =>
    Math.round(ganttScope.minDay + (ganttScope.maxDay - ganttScope.minDay) * t)
  );
  const ganttMilestones = ROADMAP_MILESTONES.filter(
    (m) => m.day >= ganttScope.minDay && m.day <= ganttScope.maxDay
  );
  const ganttNextMilestone =
    ROADMAP_MILESTONES.find((m) => m.day > currentServerDay) ?? ROADMAP_MILESTONES[0];
  const ganttTodayPct = Math.max(
    0,
    Math.min(100, ((currentServerDay - ganttScope.minDay) / (ganttScope.maxDay - ganttScope.minDay)) * 100)
  );

  const handleCopyCode = (code: string) => {
    copyTextSafely(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1600);
  };

  // Daily reset SVG progress circle
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - resetInfo.progressPercent / 100);

  return (
    <div className="relative overflow-hidden">
      {/* Ambient background celestial night glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 z-0">
        <div className="w-[700px] h-[420px] rounded-full bg-teal-500/12 blur-[120px]" />
      </div>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-0">
        <CompassBackdropSvg />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-20">
        {/* HERO SECTION */}
        <section className="pt-8 sm:pt-12 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <a
              href="/calendar"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/calendar', 'Server Calendar');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/10 hover:bg-teal-500/20 px-4 py-1.5 text-xs font-semibold text-teal-300 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
              <span>Server Roadmap · 144 Milestones</span>
            </a>

            <h1
              className="font-display text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.06] text-white"
              style={{ textWrap: 'balance' }}
            >
              The whole game,{' '}
              <span className="relative inline-block text-teal-300">
                charted.
                <svg
                  viewBox="0 0 260 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full h-3"
                >
                  <path
                    d="M4 9C65 3 195 3 256 9"
                    stroke="#2dd4bf"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="2 9"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Elysian Hub keeps every skill, relic, companion and event in one place, with live timers, tier lists and planners built from real game data.
            </p>

            {/* Hero search bar */}
            <div className="max-w-2xl mx-auto pt-1">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#0f172a]/95 hover:border-teal-400/45 p-2 pl-5 text-left shadow-2xl shadow-black/45 transition-all group"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Search className="w-4 h-4 text-teal-400 shrink-0" />
                  <span className="text-sm text-slate-300/70 group-hover:text-white truncate">
                    Search skills, relics, companions, pages…
                  </span>
                </span>
                <span className="w-10 h-10 rounded-full bg-teal-400 group-hover:bg-teal-300 text-[#06151c] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            {/* Start with 5 circular shortcuts */}
            <nav aria-label="Start with" className="pt-2">
              <p className="text-xs font-medium text-slate-400 mb-4">Start with</p>
              <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                {START_SHORTCUTS.map((sc) => {
                  const Icon = sc.icon;
                  return (
                    <li key={sc.route}>
                      <a
                        href={sc.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(sc.route, sc.label);
                        }}
                        className="group flex flex-col items-center gap-2"
                      >
                        <span
                          className={`w-16 h-16 rounded-full border flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:-translate-y-1 ${sc.ring}`}
                        >
                          <Icon className="w-6 h-6" />
                        </span>
                        <span className="text-xs font-medium text-slate-200 group-hover:text-teal-300 transition-colors whitespace-nowrap">
                          {sc.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Hero Bento Row: Server Roadmap Spotlight + 2x2 Game Database KPIs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Server Roadmap & Reset spotlight card */}
            <div className="lg:col-span-7 relative rounded-3xl border border-white/10 overflow-hidden bg-gradient-to-br from-[#0f1d36] via-[#0c162b] to-[#080f1f] min-h-[300px] flex flex-col justify-between p-6 sm:p-7 shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-teal-400/8 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-400 text-[#06151c] px-3 py-1 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#06151c]" aria-hidden="true" />
                  Server Roadmap
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  Reset: {resetInfo.hhmm}
                </span>
              </div>

              <div className="relative z-10 my-4 space-y-3 max-w-lg">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Elysian Hub
                </h2>
                <p className="text-xs sm:text-sm text-slate-200/80 leading-relaxed">
                  Track all 144 server milestone unlocks, seasons, raid power requirements, job promotions, and weekly Grand Treasure Hunts calibrated to your server opening.
                </p>
                <div className="pt-1">
                  <a
                    href="/calendar"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/calendar', 'Server Calendar');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-teal-400 hover:bg-teal-300 text-[#06151c] px-4 py-2 text-xs font-bold transition-colors"
                  >
                    <span>Open Server Roadmap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-[#08101f]/90 backdrop-blur-md px-3.5 py-2 text-xs">
                  <span className="text-slate-400">Daily Reset:</span>
                  <span className="font-bold text-white font-mono-tabular">7:00 AM PHT</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-[#08101f]/90 backdrop-blur-md px-3.5 py-2 text-xs">
                  <span className="text-slate-400">Milestones:</span>
                  <span className="font-bold text-teal-300 font-mono-tabular">144 Unlocks</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-[#08101f]/90 backdrop-blur-md px-3.5 py-2 text-xs">
                  <span className="text-slate-400">Coverage:</span>
                  <span className="font-bold text-emerald-300 font-mono-tabular">Day 1 to 505+</span>
                </div>
              </div>
            </div>

            {/* 2x2 Game Database KPI counters */}
            <dl className="lg:col-span-5 grid grid-cols-2 gap-4">
              {SITE_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="relative rounded-3xl border border-white/10 bg-[#0f172a]/90 p-5 flex flex-col items-center justify-center text-center overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-b ${stat.glow} pointer-events-none`} />
                  <dd className={`relative font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${stat.color}`}>
                    {stat.value}
                  </dd>
                  <dt className="relative text-xs sm:text-sm font-medium text-slate-200/80 mt-1.5">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FEATURED PAGES SHOWCASE */}
        <section aria-label="Featured pages" className="space-y-4">
          <article
            aria-label={`${featuredIdx + 1} / ${FEATURED_SLIDES.length}: ${activeSlide.title}`}
            className="relative rounded-3xl border border-white/10 bg-[#0d1424] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[360px]"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${activeSlide.accent} pointer-events-none`} />
            <div className="relative z-10 lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {activeSlide.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-200/85 leading-relaxed">
                  {activeSlide.description}
                </p>
                <ul className="flex flex-wrap gap-2 pt-1">
                  {activeSlide.bullets.map((b) => (
                    <li
                      key={b}
                      className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-100/90"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <a
                  href={activeSlide.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(activeSlide.route, activeSlide.title);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${activeSlide.ctaClass}`}
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6 min-h-[260px] lg:min-h-full overflow-hidden flex items-center justify-center bg-[#080e1c]">
              {activeSlide.displayKind === 'gantt' ? (
                <div className="relative z-10 w-full h-full p-4 sm:p-6 flex flex-col justify-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('/calendar', 'Server Calendar')}
                    aria-label="Open full Server Milestone Timeline in Calendar"
                    className="w-full text-left rounded-2xl border border-white/10 bg-[#080d18]/95 hover:border-teal-400/40 p-3.5 sm:p-4 shadow-inner transition-colors space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-white">
                        Server Milestone Timeline
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-emerald-400/15 border border-emerald-400/35 px-2 py-0.5 text-[10px] font-bold text-emerald-300 font-mono-tabular">
                          Day {currentServerDay}
                        </span>
                        <span className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-slate-300">
                          {ganttScope.label}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <div className="min-w-[440px] space-y-2.5">
                        {/* Day Axis */}
                        <div className="flex items-center gap-2.5">
                          <div className="w-[74px] shrink-0 text-[10px] font-medium text-slate-400">
                            Category
                          </div>
                          <div className="relative flex-1 h-7 border-b border-white/10">
                            {ganttTicks.map((tickDay, idx) => {
                              const pct =
                                ((tickDay - ganttScope.minDay) /
                                  (ganttScope.maxDay - ganttScope.minDay)) *
                                100;
                              const dateLabel = resolveMilestoneDateLabel(effectiveLaunchDate, tickDay);
                              const alignClass =
                                idx === 0
                                  ? 'items-start'
                                  : idx === ganttTicks.length - 1
                                  ? '-translate-x-full items-end'
                                  : '-translate-x-1/2 items-center';
                              return (
                                <div
                                  key={`${tickDay}-${idx}`}
                                  style={{ left: `${pct}%` }}
                                  className={`absolute top-0 flex flex-col whitespace-nowrap ${alignClass}`}
                                >
                                  <span className="text-[10px] font-bold text-slate-200 font-mono-tabular leading-tight">
                                    D{tickDay}
                                  </span>
                                  {dateLabel && (
                                    <span className="text-[8px] text-slate-400 font-mono-tabular leading-tight">
                                      {dateLabel}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* 4 Gantt Category Lanes */}
                        <div className="space-y-2 relative">
                          {EVENT_CATEGORIES.map((category) => {
                            const theme = GANTT_LANE_THEME[category];
                            const catMilestones = ganttMilestones.filter(
                              (m) => m.category === category
                            );
                            return (
                              <div
                                key={category}
                                className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-2 py-1.5"
                              >
                                <div className="w-[66px] shrink-0 flex items-center gap-1.5 text-[11px] font-semibold">
                                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot}`} />
                                  <span className={theme.text}>{category}</span>
                                </div>
                                <div className="relative flex-1 h-6 flex items-center">
                                  <div className="absolute inset-x-0 h-0.5 rounded-full bg-white/8" />
                                  {/* Today marker inside each lane track */}
                                  <div
                                    style={{ left: `${ganttTodayPct}%` }}
                                    className="absolute -top-2 -bottom-2 w-0.5 bg-teal-400/90 shadow-[0_0_8px_rgba(45,212,191,0.8)] z-20 pointer-events-none"
                                  />
                                  {catMilestones.map((m) => {
                                    const pct = Math.max(
                                      3,
                                      Math.min(
                                        97,
                                        ((m.day - ganttScope.minDay) /
                                          (ganttScope.maxDay - ganttScope.minDay)) *
                                          100
                                      )
                                    );
                                    const isUnlocked = m.day <= currentServerDay;
                                    const isNext = m.id === ganttNextMilestone.id;
                                    return (
                                      <span
                                        key={m.id}
                                        style={{ left: `${pct}%` }}
                                        title={`Day ${m.day}: ${m.name}`}
                                        className={`absolute -translate-x-1/2 px-1.5 py-0.5 rounded-md text-[9px] font-bold font-mono-tabular border whitespace-nowrap ${
                                          isNext
                                            ? 'bg-teal-400 text-[#06151c] border-teal-300 z-20 shadow'
                                            : isUnlocked
                                            ? 'bg-emerald-500/25 border-emerald-400/45 text-emerald-200 z-10'
                                            : `${theme.chip}`
                                        }`}
                                      >
                                        D{m.day}
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              ) : (
                <>
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-full max-h-[320px] p-6 sm:p-8 object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.75)]"
                  />
                  <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0d1424] via-transparent to-transparent w-20 pointer-events-none" />
                </>
              )}
            </div>
          </article>

          {/* 6 slide tabs */}
          <div role="tablist" aria-label="Featured pages" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {FEATURED_SLIDES.map((slide, idx) => {
              const selected = idx === featuredIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${slide.tabLabel}`}
                  onClick={() => setFeaturedIdx(idx)}
                  className={`flex items-center gap-2.5 p-2 rounded-2xl border text-left transition-all ${
                    selected
                      ? 'border-teal-400/70 bg-teal-500/15 text-white shadow-lg'
                      : 'border-white/8 bg-[#0d1424]/85 text-slate-300/75 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {slide.displayKind === 'gantt' ? (
                    <span
                      aria-hidden="true"
                      className="relative w-11 h-8 rounded-lg bg-[#080d18] border border-white/10 p-1 flex flex-col justify-between overflow-hidden shrink-0"
                    >
                      <span className="absolute inset-y-0 left-2/3 w-0.5 bg-teal-400/80" />
                      <span className="h-1 w-4 rounded-full bg-amber-400/80" />
                      <span className="h-1 w-6 ml-2 rounded-full bg-rose-400/80" />
                      <span className="h-1 w-5 ml-1 rounded-full bg-sky-400/80" />
                      <span className="h-1 w-4 ml-3 rounded-full bg-emerald-400/80" />
                    </span>
                  ) : (
                    <img
                      src={slide.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-11 h-8 rounded-lg object-contain bg-[#080d18] border border-white/10 p-0.5 shrink-0"
                    />
                  )}
                  <span className="text-xs font-semibold leading-tight line-clamp-2">
                    {slide.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* LIVE IN THE GAME */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Live in the game
            </h2>
            <p className="text-sm text-slate-300/75 max-w-md">
              The reset timer, running events and your own server’s day, updated as you watch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* 1. Daily reset */}
            <div className="rounded-3xl border border-white/10 bg-[#0f172a]/95 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-teal-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                  Daily reset
                </h3>
                <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" role="progressbar" aria-label="Time through today's game day" aria-valuenow={Math.round(resetInfo.progressPercent)} aria-valuemin={0} aria-valuemax={100}>
                    <circle cx="60" cy="60" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="7" fill="none" />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      stroke="#2dd4bf"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] text-slate-400">in</span>
                    <span className="font-mono-tabular text-lg font-bold text-white leading-none">
                      {resetInfo.hhmm}
                    </span>
                    <span className="font-mono-tabular text-xs text-teal-300 mt-0.5">
                      {resetInfo.ss}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300/75 text-center leading-relaxed">
                  The game day rolls over at {resetInfo.phResetLabel} (Philippine Time), every day.
                </p>
              </div>
              <a
                href="/calendar"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/calendar', 'Server Calendar');
                }}
                className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1"
              >
                <span>How the reset works</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 2. Server Roadmap Milestones */}
            <div className="rounded-3xl border border-white/10 bg-[#0f172a]/95 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-sky-300 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                  Server Roadmap
                </h3>
                <div className="space-y-2.5">
                  {ROADMAP_MILESTONES.slice(0, 3).map((m) => (
                    <a
                      key={m.id}
                      href="/calendar"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/calendar', 'Server Calendar');
                      }}
                      className="block rounded-2xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06] p-3 transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white truncate">{m.name}</span>
                        <span className="text-[10px] font-bold text-teal-300 px-1.5 py-0.5 rounded-md bg-teal-400/15 border border-teal-400/30 shrink-0">
                          Day {m.day}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{m.description}</p>
                    </a>
                  ))}
                </div>
              </div>
              <a
                href="/calendar"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/calendar', 'Server Calendar');
                }}
                className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1"
              >
                <span>View all 144 milestones</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 3. Gift codes */}
            <div className="rounded-3xl border border-white/10 bg-[#0f172a]/95 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-teal-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                  Gift codes
                </h3>
                <p className="font-display text-2xl font-extrabold text-white">
                  {workingCodes.length} working
                </p>
                {workingCodes.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] p-4 text-center space-y-2">
                    <p className="text-xs text-slate-300/75">
                      No gift codes uploaded yet.
                    </p>
                    <a
                      href="/codes"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/codes', 'Gift Codes');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#06151c] px-3 py-1.5 text-xs font-bold transition-colors"
                    >
                      <span>Add code</span>
                    </a>
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {workingCodes.slice(0, 3).map((c) => {
                      const isCopied = copiedCode === c.code;
                      return (
                        <li key={c.code}>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(c.code)}
                            className="w-full flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.04] hover:border-teal-400/40 px-3 py-2 text-left transition-colors"
                          >
                            <span className="font-mono-tabular text-xs font-bold text-white truncate">
                              {c.code}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 shrink-0">
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span className="text-emerald-300">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
              <a
                href="/codes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/codes', 'Gift Codes');
                }}
                className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1"
              >
                <span>All codes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 4. Your server */}
            <div className="rounded-3xl border border-white/10 bg-[#0f172a]/95 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-sky-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  Your server
                </h3>
                {serverInfo ? (
                  <div className="space-y-2">
                    <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                      Day {serverInfo.day}
                    </p>
                    <p className="text-xs font-medium text-slate-200/80">
                      {serverInfo.seasonLabel}
                    </p>
                    <div className="rounded-2xl border border-sky-400/20 bg-sky-500/10 p-3 text-xs space-y-1">
                      <div className="text-slate-300/75">Next unlock · Day {serverInfo.nextUnlockDay}</div>
                      <div className="font-semibold text-white">{serverInfo.nextUnlockTitle}</div>
                      <div className="text-[11px] text-teal-300 tabular-nums">
                        {serverInfo.daysUntilNextUnlock === 0
                          ? 'Unlocked today'
                          : `In ${serverInfo.daysUntilNextUnlock} days`}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="font-display text-xl font-bold text-white leading-snug">
                      What day is your server on?
                    </p>
                    <p className="text-xs text-slate-300/75 leading-relaxed">
                      Set your server’s launch date once and your day count and next unlock show up here.
                    </p>
                  </div>
                )}
              </div>
              <a
                href="/calendar"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/calendar', 'Server Calendar');
                }}
                className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1"
              >
                <span>{serverInfo ? 'Manage server roadmap' : 'Set it on the Calendar'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* MOST USED */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Most used
            </h2>
            <p className="text-sm text-slate-300/75">
              The pages players open most across the whole site.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {MOST_USED_PAGES.map((item) => (
              <a
                key={item.rank}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route, item.title);
                }}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0f172a]/90 hover:border-teal-400/40 hover:bg-[#162238] p-4 transition-all"
              >
                <span className="font-display text-xl font-extrabold text-teal-400 w-6 text-center tabular-nums shrink-0">
                  {item.rank}
                </span>
                <span
                  className={`w-11 h-11 rounded-full border border-white/15 bg-gradient-to-br ${item.accent} flex items-center justify-center shrink-0`}
                >
                  <Sparkles className="w-4 h-4 text-white/90" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-white group-hover:text-teal-300 truncate transition-colors">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CHOOSE YOUR DESTINATION */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Choose your destination
            </h2>
            <p className="text-sm text-slate-300/75">
              Press Ctrl K anywhere to jump straight to a page, skill, companion, or Fantomon.
            </p>
          </div>

          <div className="space-y-5">
            {DIRECTORY_SECTIONS.map((section) => {
              const bannerStyles: Record<string, string> = {
                orange: 'from-sky-400 via-cyan-400 to-teal-500 text-[#06151c]',
                rose: 'from-rose-500 via-pink-500 to-red-600 text-white',
                lime: 'from-emerald-400 via-teal-400 to-cyan-500 text-[#06151c]',
                violet: 'from-indigo-500 via-blue-600 to-slate-800 text-white',
              };
              const IconMap: Record<string, typeof Calendar> = {
                'events-servers': Calendar,
                'rankings-builds': Trophy,
                planners: Sparkles,
                'game-data': BookOpen,
              };
              const SecIcon = IconMap[section.id] ?? BookOpen;

              return (
                <section
                  key={section.id}
                  aria-label={section.title}
                  className="rounded-3xl border border-white/10 bg-[#0c1322] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-4 p-7 sm:p-8 flex flex-col justify-start bg-gradient-to-br ${bannerStyles[section.accent]}`}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-black/15 flex items-center justify-center mb-4">
                      <SecIcon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      {section.title}
                    </h3>
                    <p className="text-sm opacity-85 mt-2 leading-relaxed">{section.subtitle}</p>
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
                    {section.groups.map((grp) => (
                      <div key={grp.label} className="space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {grp.label}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {grp.items.map((item) => (
                            <li key={item.title}>
                              <a
                                href={item.route}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(item.route, item.title);
                                }}
                                className="group flex items-start gap-3 rounded-2xl border border-white/6 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/15 p-3.5 transition-all h-full"
                              >
                                <span
                                  className="w-9 h-9 rounded-full border border-white/12 bg-white/5 flex items-center justify-center shrink-0 mt-0.5"
                                  style={{ color: section.accentHex }}
                                >
                                  <SecIcon className="w-4 h-4" />
                                </span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">
                                      {item.title}
                                    </span>
                                    {item.badge && (
                                      <span className="text-[10px] font-bold tracking-wide text-teal-300">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                                    {item.description}
                                  </p>
                                </div>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        {/* PACE TRACKER, LOADOUTS & COMMUNITY VOTES */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Track your pace &amp; community builds
            </h2>
            <p className="text-sm text-slate-300/75">
              Benchmark your server-day power, share loadouts, or vote in open tier lists.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Am I on Right Track & Loadouts spotlight */}
            <div className="lg:col-span-7 relative rounded-3xl border border-white/10 bg-[#0f172a] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-7 p-7 space-y-4 flex flex-col justify-between relative z-10">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-teal-300">Base camp · Pace Check</p>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Am I on right track?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/80 leading-relaxed">
                    Compare your Combat Power, Level or Realm Rank, and Server Day against expected F2P-to-Whale benchmarks, Rank Dungeons, and Open Raids.
                  </p>
                  <ul className="space-y-1 text-xs text-slate-300">
                    <li>· Instant ahead / behind day verdict</li>
                    <li>· Daily power progress log saved locally</li>
                    <li>· Paired with fresh Community Loadouts</li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href="/on-track"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/on-track', 'Am I on right track?');
                    }}
                    className="rounded-full bg-teal-400 hover:bg-teal-300 text-[#06151c] px-4 py-2 text-xs font-bold transition-colors"
                  >
                    Check your pace
                  </a>
                  <a
                    href="/loadouts"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/loadouts', 'Skill Loadouts');
                    }}
                    className="rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white px-4 py-2 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                  >
                    <Route className="w-3.5 h-3.5" />
                    <span>Community Loadouts</span>
                  </a>
                </div>
              </div>
              <div className="sm:col-span-5 min-h-[220px] relative overflow-hidden">
                <img
                  src="/assets/aistudio/image_26e9d4de.png"
                  alt="Am I on right track? pace check"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Community Tier Voting spotlight */}
            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0f172a] p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-rose-300">
                  <Trophy className="w-4 h-4" />
                  <span>Open Community Tier Lists</span>
                </span>
                <h3 className="font-display text-xl font-bold text-white">Decide the rankings</h3>
                <p className="text-sm text-slate-200/80 leading-relaxed">
                  Both Class Tiers and Fantomon Tiers start completely unranked so players can vote fresh across PvE, Arena PvP, and Crucible Bosses.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/class-tier-list"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/class-tier-list', 'Class Tier List');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-rose-500 text-white hover:bg-rose-400 px-5 py-2.5 text-xs font-bold transition-colors"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Vote Class Tiers</span>
                </a>
                <a
                  href="/fantomon-tier-list"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/fantomon-tier-list', 'Fantomon Tiers');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-teal-200"
                >
                  <span>Vote Fantomon Tiers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT'S NEW & ABOUT */}
        <section id="whats-new" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#0f172a] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-white">What’s new</h2>

            <a
              href="/primostar-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/primostar-calculator', 'Primostar Calculator');
              }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-teal-400/25 bg-teal-400/10 hover:bg-teal-400/15 p-4 transition-colors"
            >
              <div>
                <div className="text-xs font-semibold text-teal-300">New tools · Planners &amp; Season End</div>
                <div className="text-sm font-medium text-white mt-0.5">
                  Primostar Calculator, Astral Pact Planner, Spending Tools &amp; Grand Treasure Hunt schedule
                </div>
              </div>
              <span className="text-xs font-bold text-teal-300 shrink-0 inline-flex items-center gap-1">
                <span>Open planners</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <ul className="divide-y divide-white/6">
              {(showAllNews ? WHATS_NEW : WHATS_NEW.slice(0, 6)).map((item, i) => (
                <li key={i}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="flex items-start gap-4 py-3 hover:bg-white/[0.03] px-2 -mx-2 rounded-xl transition-colors"
                  >
                    <div className="w-11 text-center shrink-0">
                      <div className="font-display text-sm font-bold text-white leading-none tabular-nums">
                        {item.dateDay}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.dateMonth}</div>
                    </div>
                    <div className="text-sm text-slate-200 leading-relaxed">
                      <span className="text-xs font-semibold text-teal-300 mr-2">{item.tag}</span>
                      {item.text}
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setShowAllNews((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
            >
              <span>{showAllNews ? 'Show less' : 'Show more'}</span>
              {showAllNews ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <aside className="lg:col-span-4 rounded-3xl border border-white/10 bg-[#0f172a] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-white">About</h2>
            <p className="text-sm font-semibold text-teal-300">Made by a player, for players.</p>
            <p className="text-sm text-slate-300/80 leading-relaxed">
              Elysian Hub is an unofficial fan project. The numbers come from the game’s own data, and anything that is an estimate or a community ranking says so on its page.
            </p>
          </aside>
        </section>
      </div>
    </div>
  );
}
