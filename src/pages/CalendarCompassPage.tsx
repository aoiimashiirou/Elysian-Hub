import { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  Copy,
  Check,
  Compass,
  ArrowDown,
  Info,
  Swords,
  Layers,
  Trophy,
  Star,
  ChevronRight,
} from 'lucide-react';
import {
  EVENT_CATEGORIES,
  EventCategory,
  ROADMAP_MILESTONES,
  RoadmapMilestone,
} from '../data/calendarData';
import {
  getAllServerOptions,
  resolveMilestoneDateLabel,
} from '../utils/compassHelpers';
import { DailyResetInfo, getServerDayInfo } from '../utils/timers';
import { copyTextSafely } from '../utils/clipboard';

interface CalendarCompassPageProps {
  nowMs: number;
  resetInfo: DailyResetInfo;
  serverLaunchDate: string;
  selectedNexusServer: string;
  onSetLaunchDate: (dateIso: string) => void;
  onSetNexusServer: (serverLabel: string) => void;
  onNavigate: (route: string, title?: string) => void;
}

const CAT_BADGE: Record<EventCategory, string> = {
  Seasonal: 'bg-amber-400/20 text-amber-300 border-amber-400/35',
  Raid: 'bg-rose-500/20 text-rose-300 border-rose-400/35',
  Update: 'bg-sky-500/20 text-sky-300 border-sky-400/35',
  Treasure: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
};

const CAT_THEME: Record<
  EventCategory,
  { label: string; dot: string; border: string; text: string; bg: string; icon: typeof Sparkles }
> = {
  Seasonal: {
    label: 'Seasonal',
    dot: 'bg-amber-400',
    border: 'border-amber-400/50',
    text: 'text-amber-300',
    bg: 'bg-amber-400/15',
    icon: Star,
  },
  Raid: {
    label: 'Raid',
    dot: 'bg-rose-400',
    border: 'border-rose-400/50',
    text: 'text-rose-300',
    bg: 'bg-rose-400/15',
    icon: Swords,
  },
  Update: {
    label: 'Update',
    dot: 'bg-sky-400',
    border: 'border-sky-400/50',
    text: 'text-sky-300',
    bg: 'bg-sky-400/15',
    icon: Layers,
  },
  Treasure: {
    label: 'Treasure',
    dot: 'bg-emerald-400',
    border: 'border-emerald-400/50',
    text: 'text-emerald-300',
    bg: 'bg-emerald-400/15',
    icon: Trophy,
  },
};

interface ScopeOption {
  id: string;
  label: string;
  shortLabel: string;
  minDay: number;
  maxDay: number;
}

const TIMELINE_SCOPES: ScopeOption[] = [
  { id: 's1', label: 'Season 1 (Days 1–46)', shortLabel: 'Season 1 (D1–46)', minDay: 1, maxDay: 46 },
  { id: 's2', label: 'Season 2 (Days 47–110)', shortLabel: 'Season 2 (D47–110)', minDay: 47, maxDay: 110 },
  { id: 's3', label: 'Season 3+ (Days 111–180)', shortLabel: 'Season 3 (D111–180)', minDay: 111, maxDay: 180 },
  { id: 'all', label: 'Full Arc (Days 1–505+)', shortLabel: 'All Milestones (505+)', minDay: 1, maxDay: 505 },
];

export function CalendarCompassPage({
  nowMs,
  resetInfo,
  serverLaunchDate,
  selectedNexusServer,
  onSetLaunchDate,
  onSetNexusServer,
  onNavigate,
}: CalendarCompassPageProps) {
  const [selectedCats, setSelectedCats] = useState<EventCategory[]>([]);
  const [selectedScopeId, setSelectedScopeId] = useState<string>('s1');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'unlocked' | 'upcoming'>('all');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<number | null>(null);
  const [showAllRoadmap, setShowAllRoadmap] = useState(false);
  const [jumpDayInput, setJumpDayInput] = useState('');
  const [draftDate, setDraftDate] = useState(serverLaunchDate || '2026-11-04');
  const [copiedLink, setCopiedLink] = useState(false);
  const [tipDismissed, setTipDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sxs_compass_calendar_tip_v1') === '1';
    } catch {
      return false;
    }
  });

  const serverOptions = useMemo(() => getAllServerOptions(), []);
  // Default to Nov 4 (SEA Day-1) if no custom launch date was saved yet
  const effectiveLaunchDate = serverLaunchDate || '2026-11-04';
  const serverInfo = useMemo(() => {
    return getServerDayInfo(effectiveLaunchDate, new Date(nowMs));
  }, [effectiveLaunchDate, nowMs]);

  const currentServerDay = serverInfo?.day ?? 1;

  const activeScope = useMemo(() => {
    return TIMELINE_SCOPES.find((s) => s.id === selectedScopeId) ?? TIMELINE_SCOPES[0];
  }, [selectedScopeId]);

  const nextMilestone = useMemo(() => {
    return (
      ROADMAP_MILESTONES.find((m) =>
        currentServerDay > 0 ? m.day > currentServerDay : m.day >= 1
      ) ?? ROADMAP_MILESTONES[0]
    );
  }, [currentServerDay]);

  const selectedMilestone: RoadmapMilestone = useMemo(() => {
    if (selectedMilestoneId != null) {
      const match = ROADMAP_MILESTONES.find((m) => m.id === selectedMilestoneId);
      if (match) return match;
    }
    return nextMilestone;
  }, [selectedMilestoneId, nextMilestone]);

  const upcomingHorizon = useMemo(() => {
    const list = ROADMAP_MILESTONES.filter((m) =>
      currentServerDay > 0 ? m.day >= currentServerDay : m.day >= 1
    );
    return list.slice(0, 4);
  }, [currentServerDay]);

  const unlockedCount = useMemo(() => {
    if (currentServerDay <= 0) return 0;
    return ROADMAP_MILESTONES.filter((m) => m.day <= currentServerDay).length;
  }, [currentServerDay]);

  const toggleCategory = (cat: EventCategory) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  // Milestones shown in the interactive Gantt dashboard track
  const dashboardTimelineMilestones = useMemo(() => {
    return ROADMAP_MILESTONES.filter((m) => {
      if (m.day < activeScope.minDay || m.day > activeScope.maxDay) return false;
      if (selectedCats.length > 0 && !selectedCats.includes(m.category)) return false;
      if (selectedStatus === 'unlocked' && m.day > currentServerDay) {
        return false;
      }
      if (selectedStatus === 'upcoming' && m.day <= currentServerDay) {
        return false;
      }
      return true;
    });
  }, [activeScope, selectedCats, selectedStatus, currentServerDay]);

  // Day tick marks for the timeline axis
  const dayTicks = useMemo(() => {
    const min = activeScope.minDay;
    const max = activeScope.maxDay;
    const count = 6;
    const ticks: number[] = [];
    const step = Math.max(1, Math.round((max - min) / (count - 1)));
    for (let i = 0; i < count - 1; i++) {
      ticks.push(min + i * step);
    }
    ticks.push(max);
    return ticks;
  }, [activeScope]);

  // Sliced milestones for the detailed roadmap list
  const visibleMilestones = useMemo(() => {
    const filtered = ROADMAP_MILESTONES.filter(
      (m) => selectedCats.length === 0 || selectedCats.includes(m.category)
    );
    if (showAllRoadmap) return filtered;
    const aroundDay = currentServerDay > 0 ? currentServerDay : 1;
    const sliced = filtered.filter((m) => m.day >= Math.max(1, aroundDay - 14));
    return (sliced.length ? sliced : filtered).slice(0, 26);
  }, [selectedCats, showAllRoadmap, currentServerDay]);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - resetInfo.progressPercent / 100);

  const handleCopyShareLink = () => {
    const url = `${window.location.origin}/calendar${serverLaunchDate ? `?launch=${serverLaunchDate}` : ''}`;
    copyTextSafely(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const scrollToDay = (targetDay: number) => {
    setShowAllRoadmap(true);
    setTimeout(() => {
      const exact =
        document.querySelector(`[data-roadmap-day="${targetDay}"]`) ??
        [...document.querySelectorAll('[data-roadmap-day]')].find(
          (el) => Number(el.getAttribute('data-roadmap-day')) >= targetDay
        );
      exact?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const dismissTip = () => {
    setTipDismissed(true);
    try {
      localStorage.setItem('sxs_compass_calendar_tip_v1', '1');
    } catch {
      // Ignore storage errors
    }
  };

  // Category counts in full roadmap
  const categoryCounts = useMemo(() => {
    const counts: Record<EventCategory, number> = {
      Seasonal: 0,
      Raid: 0,
      Update: 0,
      Treasure: 0,
    };
    ROADMAP_MILESTONES.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-orange-300">Events &amp; Servers · Server Roadmap</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <CalendarIcon className="w-7 h-7 text-amber-400" />
            <span>Server Calendar &amp; Roadmap</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Daily server rollover at 7:00 AM Philippine Time (PHT / 23:00 UTC), and your complete server-day roadmap mapping seasons, raids, and weekly Grand Treasure Hunts from Day 1 through Day 505+.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/season-end', 'Before the Season Ends')}
            className="rounded-xl border border-amber-400/35 bg-amber-400/10 hover:bg-amber-400/20 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors"
          >
            Before the Season Ends →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/guides', 'Guides')}
            className="rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] px-3.5 py-2 text-xs font-semibold text-purple-100 transition-colors"
          >
            Beginner &amp; Season Guides →
          </button>
        </div>
      </div>

      {/* Main Split: Left Milestone Dashboard & Roadmap / Right Sticky Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Dismissible tip banner */}
          {!tipDismissed && (
            <div className="rounded-2xl border border-sky-400/25 bg-sky-500/10 px-4 py-3 flex items-start justify-between gap-3 text-xs text-sky-100">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Daily server reset is at 7:00 AM Philippine Time (PHT / 23:00 UTC).</strong> Pick your server or launch date in the console on the right to see exact calendar dates across every seasonal milestone and Grand Treasure Hunt.
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss calendar tip"
                onClick={dismissTip}
                className="p-1 rounded-lg text-sky-200/70 hover:text-white hover:bg-white/10 shrink-0"
              >
                ✕
              </button>
            </div>
          )}

          {/* ═════════════════════════════════════════════════════════════════════════ */}
          {/* MILESTONE TIMELINE DASHBOARD (PLOTTING SERVER ROADMAP GANTT)           */}
          {/* ═════════════════════════════════════════════════════════════════════════ */}
          <section className="rounded-3xl border border-white/10 bg-[#170f26] p-5 sm:p-6 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Dashboard Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10 border-b border-white/8 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/35 px-2.5 py-0.5 text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Milestone Roadmap Dashboard
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold">
                    Server Day {currentServerDay}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-1">
                  Server Milestone Timeline Track
                </h2>
                <p className="text-xs text-purple-200/70">
                  Interactive Gantt track plotting seasons, raids, regions &amp; treasure hunts across server progression.
                </p>
              </div>

              {/* Scope Toggles */}
              <div className="flex items-center gap-1 rounded-2xl bg-black/40 border border-white/10 p-1 shrink-0 overflow-x-auto">
                {TIMELINE_SCOPES.map((sc) => {
                  const active = sc.id === selectedScopeId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedScopeId(sc.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                        active
                          ? 'bg-amber-400 text-[#130b1f] shadow-md'
                          : 'text-purple-200/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {sc.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dashboard KPI Mini-Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 relative z-10">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left">
                <div className="text-[10px] text-purple-200/60 font-medium">Unlocked Milestones</div>
                <div className="text-sm sm:text-base font-bold text-white font-mono-tabular mt-0.5">
                  {unlockedCount} <span className="text-purple-300/60 font-normal text-xs">/ 144</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-400 h-full rounded-full transition-all"
                    style={{ width: `${Math.min(100, (unlockedCount / 144) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left">
                <div className="text-[10px] text-purple-200/60 font-medium">Next Milestone</div>
                <div className="text-xs font-bold text-amber-300 truncate mt-0.5" title={nextMilestone.name}>
                  {nextMilestone.name}
                </div>
                <div className="text-[11px] text-purple-200/70 mt-0.5 font-mono-tabular">
                  Day {nextMilestone.day} · {nextMilestone.day > currentServerDay ? `in ${nextMilestone.day - currentServerDay}d` : 'Current'}
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left">
                <div className="text-[10px] text-purple-200/60 font-medium">Active Season</div>
                <div className="text-xs font-bold text-white truncate mt-0.5">
                  {serverInfo?.seasonLabel ?? (currentServerDay <= 46 ? 'Season 1 · Witching Hours' : 'Season 2 · Crossed Paths')}
                </div>
                <div className="text-[11px] text-purple-200/70 mt-0.5 font-mono-tabular">
                  {currentServerDay <= 46 ? 'Ends at Day 46' : 'Season 2 in progress'}
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left">
                <div className="text-[10px] text-purple-200/60 font-medium">Daily Reset</div>
                <div className="text-sm font-bold text-lime-300 font-mono-tabular mt-0.5">
                  {resetInfo.hhmm}
                </div>
                <div className="text-[11px] text-purple-200/70 mt-0.5">
                  7:00 AM PHT (23:00 UTC)
                </div>
              </div>
            </div>

            {/* Interactive Timeline Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 relative z-10 text-xs">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Timeline category filters">
                <button
                  type="button"
                  onClick={() => setSelectedCats([])}
                  className={`px-3 py-1 rounded-xl font-semibold transition-colors ${
                    selectedCats.length === 0
                      ? 'bg-amber-400 text-[#130b1f]'
                      : 'border border-white/10 bg-white/[0.03] text-purple-200/75 hover:text-white'
                  }`}
                >
                  All Categories ({ROADMAP_MILESTONES.length})
                </button>
                {EVENT_CATEGORIES.map((cat) => {
                  const active = selectedCats.includes(cat);
                  const theme = CAT_THEME[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCategory(cat)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl font-semibold border transition-colors ${
                        active
                          ? CAT_BADGE[cat]
                          : 'border-white/10 bg-white/[0.03] text-purple-200/75 hover:text-white'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                      <span>{cat}</span>
                      <span className="opacity-60 text-[10px]">({categoryCounts[cat]})</span>
                    </button>
                  );
                })}
              </div>

              {/* Status filter: All / Upcoming / Unlocked */}
              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/30 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSelectedStatus('all')}
                  className={`px-2.5 py-0.5 rounded-lg font-medium transition-colors ${
                    selectedStatus === 'all' ? 'bg-white/15 text-white' : 'text-purple-200/60 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStatus('upcoming')}
                  className={`px-2.5 py-0.5 rounded-lg font-medium transition-colors ${
                    selectedStatus === 'upcoming' ? 'bg-amber-400/20 text-amber-300' : 'text-purple-200/60 hover:text-white'
                  }`}
                >
                  Upcoming
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStatus('unlocked')}
                  className={`px-2.5 py-0.5 rounded-lg font-medium transition-colors ${
                    selectedStatus === 'unlocked' ? 'bg-emerald-400/20 text-emerald-300' : 'text-purple-200/60 hover:text-white'
                  }`}
                >
                  Unlocked
                </button>
              </div>
            </div>

            {/* ─── HORIZONTAL GANTT TIMELINE TRACK CONTAINER ─── */}
            <div className="rounded-2xl border border-white/10 bg-[#120a1f]/95 p-4 sm:p-5 relative overflow-x-auto shadow-inner">
              <div className="min-w-[840px] space-y-4">
                {/* Day Axis Header */}
                <div className="relative h-8 border-b border-white/10 text-[11px] text-purple-200/60 pl-24">
                  {dayTicks.map((tickDay) => {
                    const min = activeScope.minDay;
                    const max = activeScope.maxDay;
                    const pct = Math.max(0, Math.min(100, ((tickDay - min) / (max - min)) * 100));
                    const dateLabel = resolveMilestoneDateLabel(effectiveLaunchDate, tickDay);

                    return (
                      <div
                        key={tickDay}
                        className="absolute -translate-x-1/2 flex flex-col items-center"
                        style={{ left: `calc(96px + ${pct * 0.88}%)` }}
                      >
                        <span className="font-mono-tabular font-bold text-purple-200/90">Day {tickDay}</span>
                        {dateLabel && (
                          <span className="text-[9px] text-purple-300/60 font-mono-tabular -mt-0.5">{dateLabel}</span>
                        )}
                        <span className="w-px h-1.5 bg-white/20 mt-0.5" />
                      </div>
                    );
                  })}
                </div>

                {/* 4 Category Lanes with plotted milestone nodes */}
                <div className="space-y-3 relative">
                  {/* Current Server Day Vertical Line Indicator */}
                  {currentServerDay >= activeScope.minDay && currentServerDay <= activeScope.maxDay && (
                    <div
                      className="absolute top-0 bottom-0 z-30 pointer-events-none -translate-x-1/2 flex flex-col items-center"
                      style={{
                        left: `calc(96px + ${((currentServerDay - activeScope.minDay) / (activeScope.maxDay - activeScope.minDay)) * 88}%)`,
                      }}
                    >
                      <div className="rounded-full bg-amber-400 text-[#130b1f] px-2 py-0.5 text-[9px] font-black uppercase shadow-lg shadow-amber-400/40 whitespace-nowrap -mt-2">
                        Day {currentServerDay} · Today
                      </div>
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-amber-400 via-amber-300 to-amber-500 shadow-[0_0_10px_rgba(251,191,36,0.9)] opacity-95" />
                    </div>
                  )}

                  {EVENT_CATEGORIES.map((category) => {
                    const theme = CAT_THEME[category];
                    const categoryMilestones = dashboardTimelineMilestones.filter(
                      (m) => m.category === category
                    );

                    return (
                      <div
                        key={category}
                        className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.015] p-2 hover:bg-white/[0.03] transition-colors"
                      >
                        {/* Category Row Label */}
                        <div className="w-24 shrink-0 flex items-center gap-1.5 text-xs font-semibold">
                          <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
                          <span className={theme.text}>{category}</span>
                        </div>

                        {/* Plotted Node Track Area */}
                        <div className="relative flex-1 h-9 flex items-center">
                          {/* Track Baseline */}
                          <div className="absolute inset-x-0 h-1 rounded-full bg-white/5" />

                          {categoryMilestones.map((m) => {
                            const min = activeScope.minDay;
                            const max = activeScope.maxDay;
                            const pct = Math.max(0, Math.min(100, ((m.day - min) / (max - min)) * 100));
                            const isSelected = selectedMilestone.id === m.id;
                            const isUnlocked = m.day <= currentServerDay;
                            const isNext = m.id === nextMilestone.id;

                            return (
                              <button
                                key={m.id}
                                type="button"
                                title={`Day ${m.day}: ${m.name}`}
                                onClick={() => setSelectedMilestoneId(m.id)}
                                style={{ left: `${pct}%` }}
                                className={`group absolute -translate-x-1/2 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer whitespace-nowrap ${
                                  isSelected
                                    ? `ring-2 ring-white scale-110 z-30 shadow-xl ${theme.bg} ${theme.border} text-white`
                                    : isNext
                                    ? 'bg-amber-400 text-[#130b1f] border-amber-300 shadow-md ring-1 ring-amber-400 z-20'
                                    : isUnlocked
                                    ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/40 z-10'
                                    : `${theme.bg} ${theme.border} ${theme.text} hover:scale-105 opacity-90`
                                }`}
                              >
                                <span className="font-mono-tabular">D{m.day}</span>
                                <span className="hidden lg:inline max-w-[70px] truncate opacity-85 group-hover:opacity-100">
                                  {m.name.replace(/^(Grand Treasure Hunt|Season \d+|Job \d+)\s*/i, '')}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ─── FEATURED MILESTONE INSPECTION CARD & UPCOMING HORIZON ─── */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1">
              {/* Featured Milestone Card */}
              <div className="md:col-span-7 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#1e1333] to-[#120a20] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular font-bold text-amber-300 text-sm bg-amber-400/15 border border-amber-400/35 px-2.5 py-0.5 rounded-md">
                        Day {selectedMilestone.day}
                      </span>
                      <span className="text-xs text-purple-200/70 font-mono-tabular">
                        · {resolveMilestoneDateLabel(effectiveLaunchDate, selectedMilestone.day)}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${CAT_BADGE[selectedMilestone.category]}`}>
                        {selectedMilestone.category}
                      </span>
                    </div>

                    {selectedMilestone.day <= currentServerDay ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-md">
                        <Check className="w-3 h-3" />
                        Unlocked
                      </span>
                    ) : selectedMilestone.id === nextMilestone.id ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-amber-400/20 border border-amber-400/40 px-2 py-0.5 rounded-md animate-pulse">
                        <Star className="w-3 h-3 text-amber-400" />
                        Next Unlock
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-purple-200/60">
                        in {selectedMilestone.day - currentServerDay} days
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {selectedMilestone.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                    {selectedMilestone.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-white/8">
                  <span className="text-xs text-purple-200/60">
                    Category: <strong className="text-white">{selectedMilestone.category}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToDay(selectedMilestone.day)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3.5 py-1.5 text-xs font-bold transition-colors"
                  >
                    <span>Locate in Roadmap List</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Upcoming Milestones Queue */}
              <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#140c22] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-purple-200 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-amber-400" />
                    <span>Next Milestones on Horizon</span>
                  </h4>

                  <div className="space-y-2">
                    {upcomingHorizon.map((m) => {
                      const isSelected = selectedMilestone.id === m.id;
                      const dateLabel = resolveMilestoneDateLabel(effectiveLaunchDate, m.day);

                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedMilestoneId(m.id)}
                          className={`w-full text-left rounded-xl border p-2.5 transition-all flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'border-amber-400 bg-amber-400/15'
                              : 'border-white/8 bg-white/[0.02] hover:bg-white/[0.05]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <span className="font-mono-tabular font-bold text-amber-300">Day {m.day}</span>
                              <span className="text-purple-300/60">· {dateLabel}</span>
                              <span className={`text-[9px] px-1.5 py-0.2 rounded border ${CAT_BADGE[m.category]}`}>
                                {m.category}
                              </span>
                            </div>
                            <div className="text-xs font-semibold text-white truncate mt-0.5">{m.name}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-purple-300/40 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="text-[11px] text-purple-200/50 text-right">
                  Click any milestone to inspect
                </div>
              </div>
            </div>
          </section>

          {/* Detailed Roadmap Filter Bar */}
          <div className="rounded-2xl border border-white/10 bg-[#1a1229] p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Roadmap milestone category filter">
              <button
                type="button"
                onClick={() => setSelectedCats([])}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCats.length === 0
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'border border-white/10 bg-white/[0.03] text-purple-200/80 hover:text-white'
                }`}
              >
                All Milestones
              </button>
              {EVENT_CATEGORIES.map((cat) => {
                const active = selectedCats.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      active
                        ? CAT_BADGE[cat]
                        : 'border-white/10 bg-white/[0.03] text-purple-200/75 hover:text-white'
                    }`}
                  >
                    {cat} ({categoryCounts[cat]})
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-purple-200/60 font-mono-tabular">
              Showing {visibleMilestones.length} of {ROADMAP_MILESTONES.length} milestones
            </div>
          </div>

          {/* Server-Day Asymmetric Roadmap */}
          <section className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Server Roadmap ({ROADMAP_MILESTONES.length} milestones)</span>
                </h2>
                <p className="text-xs text-purple-200/65 mt-0.5">
                  Seasons, raids, and weekly Grand Treasure Hunts mapped from Day 1 to Day 505+.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllRoadmap((v) => !v)}
                className="rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-1.5 text-xs font-semibold text-amber-300 transition-colors"
              >
                {showAllRoadmap ? 'Focus around current day' : `Show all ${ROADMAP_MILESTONES.length} milestones`}
              </button>
            </div>

            <div className="relative pl-5 border-l border-white/12 space-y-3">
              {visibleMilestones.map((m, idx) => {
                const resolvedDate = resolveMilestoneDateLabel(effectiveLaunchDate, m.day);
                const unlocked = m.day <= currentServerDay;
                const isNextHere =
                  m.day >= currentServerDay &&
                  (idx === 0 || visibleMilestones[idx - 1].day < currentServerDay);
                const isSelected = selectedMilestone.id === m.id;

                return (
                  <div
                    key={m.id}
                    data-roadmap-day={m.day}
                    onClick={() => setSelectedMilestoneId(m.id)}
                    className={`relative rounded-2xl border p-4 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-amber-400 bg-amber-400/15 ring-1 ring-amber-400/40 shadow-lg'
                        : isNextHere
                        ? 'border-amber-400/55 bg-amber-400/10'
                        : unlocked
                        ? 'border-emerald-400/25 bg-emerald-500/[0.06]'
                        : 'border-white/8 bg-[#120c1d] hover:border-white/20'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-5 w-3 h-3 rounded-full border-2 ${
                        isNextHere
                          ? 'bg-amber-400 border-white'
                          : unlocked
                          ? 'bg-emerald-400 border-[#120c1d]'
                          : 'bg-[#1a1229] border-white/30'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-tabular font-bold text-amber-300">
                          Day {m.day}
                        </span>
                        {resolvedDate && (
                          <span className="text-purple-200/70 font-mono-tabular">
                            · {resolvedDate}
                          </span>
                        )}
                        <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${CAT_BADGE[m.category]}`}>
                          {m.category}
                        </span>
                      </div>
                      {isNextHere && (
                        <span className="rounded-full bg-amber-400 text-[#130b1f] px-2.5 py-0.5 text-[10px] font-bold">
                          You are here · Day {currentServerDay}
                        </span>
                      )}
                      {!isNextHere && unlocked && (
                        <span className="text-[11px] font-semibold text-emerald-300">Unlocked</span>
                      )}
                    </div>
                    <h3 className="font-display text-sm font-bold text-white mt-1.5">{m.name}</h3>
                    {m.description && (
                      <p className="text-xs text-purple-200/75 mt-0.5">{m.description}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sticky Console: Daily Reset 7:00 AM PHT + Your Server */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* 7:00 AM PHT Daily Reset Ring */}
          <div className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-lime-300">
                <Clock className="w-4 h-4" />
                <span>Daily Reset · 7:00 AM PHT</span>
              </div>
              <span className="text-[11px] font-mono-tabular text-purple-200/60">23:00 UTC</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 90 90" className="w-full h-full -rotate-90">
                  <circle cx="45" cy="45" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                  <circle
                    cx="45"
                    cy="45"
                    r={radius}
                    stroke="#65e64b"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-purple-200/60">Day</span>
                  <span className="font-display text-lg font-extrabold text-white tabular-nums">
                    {serverInfo ? serverInfo.day : '—'}
                  </span>
                </div>
              </div>

              <div className="space-y-1 min-w-0">
                <div className="font-mono-tabular text-2xl font-bold text-white">
                  {resetInfo.hhmm}
                  <span className="text-lime-400">{resetInfo.ss}</span>
                </div>
                <p className="text-[11px] text-purple-200/70 leading-relaxed">
                  Daily reset at <strong>7:00 AM Philippine Time</strong> ({resetInfo.localResetLabel} local).
                </p>
              </div>
            </div>
          </div>

          {/* Your Server Console */}
          <div className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Your Server</span>
              </h2>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] px-2.5 py-1 text-[11px] font-semibold text-purple-100"
              >
                {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="nexus-server-select" className="block text-xs font-medium text-purple-200/75">
                Server (optional)
              </label>
              <select
                id="nexus-server-select"
                value={selectedNexusServer}
                onChange={(e) => onSetNexusServer(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="">All servers / custom launch date</option>
                {serverOptions.map((opt) => (
                  <option key={opt.label} value={opt.label}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="calendar-launch-date" className="block text-xs font-medium text-purple-200/75">
                  Server Launch Date
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setDraftDate('2026-11-04');
                    onSetLaunchDate('2026-11-04');
                  }}
                  className="text-[11px] font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2"
                >
                  Use SEA Day-1 (Nov 4)
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="calendar-launch-date"
                  type="date"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  className="flex-1 rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => onSetLaunchDate(draftDate)}
                  className="rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3 py-2 text-xs font-bold shrink-0"
                >
                  Save
                </button>
              </div>
            </div>

            {serverInfo ? (
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-purple-200/70">Active Season</span>
                  <span className="font-semibold text-white">{serverInfo.seasonLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-purple-200/70">Next milestone</span>
                  <span className="font-semibold text-emerald-300">
                    Day {serverInfo.nextUnlockDay} ({serverInfo.daysUntilNextUnlock}d)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToDay(serverInfo.day)}
                  className="w-full rounded-xl bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/35 py-1.5 text-xs font-bold text-emerald-200 flex items-center justify-center gap-1.5"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Jump to today (Day {serverInfo.day})</span>
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-purple-200/60">
                Save your server launch date above to compute exact dates across the Roadmap &amp; Treasure Hunts.
              </p>
            )}

            <div className="pt-2 border-t border-white/8 flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={600}
                value={jumpDayInput}
                onChange={(e) => setJumpDayInput(e.target.value)}
                placeholder="Jump to day (e.g. 114)"
                aria-label="Jump to roadmap day"
                className="flex-1 rounded-xl border border-white/12 bg-[#100a1b] px-3 py-1.5 text-xs text-white"
              />
              <button
                type="button"
                onClick={() => {
                  const n = Number(jumpDayInput);
                  if (n >= 1) scrollToDay(n);
                }}
                className="rounded-xl border border-white/12 bg-white/[0.05] hover:bg-white/[0.1] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Go
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
