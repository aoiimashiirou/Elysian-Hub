import { useMemo, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Lock,
  Plus,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  DUNGEON_RANKS_ORDER,
  OnTrackSnapshot,
  PLAYSTYLE_LABELS,
  PLAYSTYLE_MODE_MAP,
  PlayStyleId,
  estimateDailyPowerGain,
  evaluatePaceDays,
  expectedPowerAtDay,
  formatPower,
  getDungeonRaidsReadiness,
  getRankDungeonBenchmarks,
  getSeasonForDay,
  parsePower,
  rankForLevel,
} from '../utils/onTrack';
import { getServerDayInfo } from '../utils/timers';

const DIFFICULTY_ACCENT: Record<string, string> = {
  Normal: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  Hard: 'text-teal-300 border-teal-400/30 bg-teal-400/10',
  Nightmare: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  Purgatory: 'text-rose-300 border-rose-400/30 bg-rose-400/10',
  Abyss: 'text-purple-300 border-purple-400/30 bg-purple-400/10',
};

const ON_TRACK_STORAGE_KEY = 'sxs_compass_on_track_v1';

interface SavedOnTrack {
  powerText: string;
  level: number;
  realmRank: string;
  inputMode: 'level' | 'realm';
  manualDay: number;
  play: PlayStyleId;
  log: OnTrackSnapshot[];
}

function loadOnTrack(): SavedOnTrack {
  try {
    const raw = localStorage.getItem(ON_TRACK_STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        powerText: typeof p.powerText === 'string' ? p.powerText : '4.5M',
        level: Number.isFinite(p.level) ? p.level : 108,
        realmRank: typeof p.realmRank === 'string' ? p.realmRank : 'Silver',
        inputMode: p.inputMode === 'realm' ? 'realm' : 'level',
        manualDay: Number.isFinite(p.manualDay) ? p.manualDay : 28,
        play: (['f2p', 'light', 'mid', 'whale'].includes(p.play) ? p.play : 'f2p') as PlayStyleId,
        log: Array.isArray(p.log) ? p.log : [],
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    powerText: '4.5M',
    level: 108,
    realmRank: 'Silver',
    inputMode: 'level',
    manualDay: 28,
    play: 'f2p',
    log: [],
  };
}

function saveOnTrack(next: SavedOnTrack) {
  try {
    localStorage.setItem(ON_TRACK_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }
}

export function OnTrackPage({
  nowMs,
  serverLaunchDate,
  onNavigate,
}: {
  nowMs: number;
  serverLaunchDate: string;
  onNavigate: (route: string, title?: string) => void;
}) {
  const [form, setForm] = useState<SavedOnTrack>(() => loadOnTrack());
  const [selectedRankDungeon, setSelectedRankDungeon] = useState<string>('');
  const [raidSeasonFilter, setRaidSeasonFilter] = useState<'all' | number>('all');

  const updateForm = (patch: Partial<SavedOnTrack>) => {
    setForm((prev) => {
      const next = { ...prev, ...patch };
      saveOnTrack(next);
      return next;
    });
  };

  const serverInfo = serverLaunchDate
    ? getServerDayInfo(serverLaunchDate, new Date(nowMs))
    : null;
  const activeDay = serverInfo ? serverInfo.day : Math.max(1, form.manualDay);
  const parsedPower = parsePower(form.powerText);
  const validPower = Number.isFinite(parsedPower) && parsedPower > 0 ? parsedPower : 0;

  const activeSeason = getSeasonForDay(activeDay);
  const expectedPower = expectedPowerAtDay(form.play, activeDay);
  const paceDays = validPower > 0 ? evaluatePaceDays(form.play, validPower, activeDay) : null;
  const activeRank = form.inputMode === 'level' ? rankForLevel(form.level) : form.realmRank;
  const rankBenchGroup = useMemo(
    () => getRankDungeonBenchmarks(activeRank, activeDay),
    [activeRank, activeDay]
  );
  const selectedRankBench =
    rankBenchGroup.dungeons.find((d) => d.dungeon.name === selectedRankDungeon) ??
    rankBenchGroup.dungeons.find((d) => d.dungeon.name === rankBenchGroup.defaultDungeonName) ??
    rankBenchGroup.dungeons[0] ??
    null;

  const targetMode = PLAYSTYLE_MODE_MAP[form.play];

  const dailyGain = useMemo(() => estimateDailyPowerGain(form.log), [form.log]);

  const allRaidEntries = useMemo(
    () => getDungeonRaidsReadiness(activeDay, validPower, form.level),
    [activeDay, validPower, form.level]
  );

  const visibleRaidEntries = useMemo(
    () =>
      raidSeasonFilter === 'all'
        ? allRaidEntries
        : allRaidEntries.filter((entry) => entry.season === raidSeasonFilter),
    [allRaidEntries, raidSeasonFilter]
  );

  const handleLogToday = () => {
    if (!validPower) return;
    const date = new Date(nowMs).toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
    const nextLog = [
      ...form.log.filter((entry) => entry.date !== date),
      { date, power: validPower },
    ]
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30);
    updateForm({ log: nextLog });
  };

  const paceVerdict = (() => {
    if (!validPower || paceDays === null) {
      return {
        label: 'Enter a valid power value (e.g. 4.5M or 120K)',
        tone: 'border-white/10 bg-[#0f172a] text-slate-200',
        sub: 'Includes K, M, or B suffixes.',
      };
    }
    if (paceDays >= 2) {
      return {
        label: `${paceDays} days ahead of ${PLAYSTYLE_LABELS[form.play]} pace`,
        tone: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
        sub: `Expected Day ${activeDay} baseline is ${formatPower(expectedPower)} (${targetMode} raids).`,
      };
    }
    if (paceDays <= -2) {
      return {
        label: `${Math.abs(paceDays)} days behind ${PLAYSTYLE_LABELS[form.play]} pace`,
        tone: 'border-rose-400/40 bg-rose-500/12 text-rose-200',
        sub: `Target for Day ${activeDay} (${targetMode}) is around ${formatPower(expectedPower)}.`,
      };
    }
    return {
      label: `Right on pace for ${PLAYSTYLE_LABELS[form.play]}`,
      tone: 'border-teal-400/40 bg-teal-400/12 text-teal-200',
      sub: `Expected Day ${activeDay} baseline is ${formatPower(expectedPower)} (${targetMode}).`,
    };
  })();

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-300">Base camp</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Activity className="w-7 h-7 text-teal-400" />
            <span>Am I on Right Track?</span>
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            Compare your Power, Character Level, and Server Day against real raid milestones and daily dungeon gates for your spending pace.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/calendar', 'Server Calendar')}
          className="rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-2 text-xs font-semibold text-slate-200 shrink-0"
        >
          {serverInfo ? `Server Day ${serverInfo.day} synced` : 'Sync server day on Calendar →'}
        </button>
      </div>

      {/* Inputs Card */}
      <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
        <div className="md:col-span-3 space-y-1.5">
          <label htmlFor="ontrack-power" className="block text-xs font-medium text-slate-300">
            Your Power (e.g. 4.5M, 850K, 1.2B)
          </label>
          <input
            id="ontrack-power"
            type="text"
            value={form.powerText}
            onChange={(e) => updateForm({ powerText: e.target.value })}
            placeholder="4.5M"
            className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3.5 py-2.5 font-mono-tabular text-sm text-white focus:outline-none focus:border-teal-400"
          />
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">
              {form.inputMode === 'level' ? 'Character Level' : 'Realm Rank'}
            </span>
            <button
              type="button"
              onClick={() =>
                updateForm({ inputMode: form.inputMode === 'level' ? 'realm' : 'level' })
              }
              className="text-[11px] font-semibold text-teal-300 hover:text-teal-200"
            >
              Switch to {form.inputMode === 'level' ? 'Realm' : 'Level'}
            </button>
          </div>
          {form.inputMode === 'level' ? (
            <input
              aria-label="Character Level"
              type="number"
              min={1}
              max={280}
              value={form.level}
              onChange={(e) => updateForm({ level: Math.max(1, Number(e.target.value) || 1) })}
              className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3.5 py-2.5 font-mono-tabular text-sm text-white"
            />
          ) : (
            <select
              aria-label="Realm Rank"
              value={form.realmRank}
              onChange={(e) => updateForm({ realmRank: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3 py-2.5 text-sm text-white"
            >
              {DUNGEON_RANKS_ORDER.map((rk) => (
                <option key={rk} value={rk} className="bg-[#0f172a]">
                  {rk}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="md:col-span-2 space-y-1.5">
          <label htmlFor="ontrack-day" className="block text-xs font-medium text-slate-300">
            Server Day {serverInfo ? '(Calendar)' : ''}
          </label>
          <input
            id="ontrack-day"
            type="number"
            min={1}
            max={600}
            value={activeDay}
            disabled={Boolean(serverInfo)}
            onChange={(e) => updateForm({ manualDay: Math.max(1, Number(e.target.value) || 1) })}
            className="w-full rounded-xl border border-white/15 bg-[#080d18] px-3.5 py-2.5 font-mono-tabular text-sm text-white disabled:opacity-60"
          />
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <span className="block text-xs font-medium text-slate-300">Playstyle benchmark</span>
          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl border border-white/10 bg-[#080d18]">
            {(['f2p', 'light', 'mid', 'whale'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={form.play === p}
                onClick={() => updateForm({ play: p })}
                className={`py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                  form.play === p
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'text-slate-300/80 hover:text-white'
                }`}
              >
                {p === 'f2p' ? 'F2P' : p === 'light' ? 'Light' : p === 'mid' ? 'Mid' : 'Whale'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pace Verdict + Level Dungeon Threshold */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-6 rounded-3xl border p-6 flex flex-col justify-between gap-4 ${paceVerdict.tone}`}>
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider opacity-80">
              Season {activeSeason} · Day {activeDay} Pace Verdict
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {paceVerdict.label}
            </h2>
            <p className="text-xs sm:text-sm opacity-85">{paceVerdict.sub}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
              <div className="text-[11px] opacity-70">Your Power</div>
              <div className="font-mono-tabular text-xl font-extrabold text-white mt-0.5">
                {validPower ? formatPower(validPower) : '—'}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
              <div className="text-[11px] opacity-70">Expected ({targetMode})</div>
              <div className="font-mono-tabular text-xl font-extrabold text-teal-300 mt-0.5">
                {formatPower(expectedPower)}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                For your rank ({activeRank})
              </h2>
              <p className="text-xs text-slate-400">
                Current dungeon benchmark:{' '}
                <strong className="text-teal-300">{selectedRankBench?.dungeon.name ?? 'N/A'}</strong>
                {selectedRankBench ? ` · ${selectedRankBench.dungeon.kingdom}` : ''}
              </p>
            </div>
            {selectedRankBench && (
              <span className="text-xs font-mono-tabular text-slate-400">
                {selectedRankBench.gates.length}{' '}
                {selectedRankBench.gates.length === 1 ? 'difficulty' : 'difficulties'} · Day{' '}
                {selectedRankBench.openDay}
              </span>
            )}
          </div>

          {rankBenchGroup.dungeons.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Dungeons in ${activeRank} rank`}>
              {rankBenchGroup.dungeons.map((entry) => {
                const isSelected = selectedRankBench?.dungeon.id === entry.dungeon.id;
                return (
                  <button
                    key={entry.dungeon.id}
                    type="button"
                    onClick={() => setSelectedRankDungeon(entry.dungeon.name)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-colors ${
                      isSelected
                        ? 'border-teal-400/60 bg-teal-400/15 text-teal-200'
                        : 'border-white/10 bg-[#080d18]/70 text-slate-300/75 hover:text-white'
                    }`}
                  >
                    {entry.dungeon.name} ({entry.gates.length})
                  </button>
                );
              })}
            </div>
          )}

          {selectedRankBench && (
            <div className="space-y-2.5">
              {selectedRankBench.gates.map((gate) => {
                const pct =
                  gate.power > 0
                    ? Math.min(100, Math.round((validPower / gate.power) * 100))
                    : 0;
                const met = gate.power > 0 && validPower >= gate.power;
                return (
                  <div key={gate.difficulty} className="space-y-1">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
                            DIFFICULTY_ACCENT[gate.difficulty] ??
                            'text-slate-200 border-white/15 bg-white/5'
                          }`}
                        >
                          {gate.difficulty}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono-tabular">
                          Lv.{gate.recommendedLevel}
                        </span>
                        {gate.openDay !== selectedRankBench.openDay && (
                          <span className="text-[10px] text-purple-300/90 font-mono-tabular">
                            (Day {gate.openDay})
                          </span>
                        )}
                      </span>
                      <span
                        className={`font-mono-tabular font-bold ${
                          met ? 'text-emerald-300' : 'text-slate-300/80'
                        }`}
                      >
                        {formatPower(gate.power)}
                        {gate.estimated ? ' (est.)' : ''} {met ? '✓' : `(${pct}%)`}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${met ? 'bg-emerald-400' : 'bg-teal-400/80'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Raids Readiness */}
      <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Raids Readiness
            </h2>
            <p className="text-xs text-slate-400">
              Every raid difficulty from Dungeons &amp; Challenges with its required Power and unlock day.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="text-emerald-300">● Ready</span>
            <span className="text-amber-300">● Close (80%+)</span>
            <span className="text-rose-300">● Far</span>
            <span className="text-slate-400">● Locked</span>
          </div>
        </div>

        {/* Season filter bar */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter raids by season">
          {(['all', 1, 2, 3, 4, 5] as const).map((seasonOpt) => {
            const active = raidSeasonFilter === seasonOpt;
            const count =
              seasonOpt === 'all'
                ? allRaidEntries.length
                : allRaidEntries.filter((e) => e.season === seasonOpt).length;
            return (
              <button
                key={String(seasonOpt)}
                type="button"
                aria-pressed={active}
                onClick={() => setRaidSeasonFilter(seasonOpt)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-teal-400 text-[#06151c] border-teal-300'
                    : 'border-white/10 bg-[#080d18]/70 text-slate-300/80 hover:text-white'
                }`}
              >
                {seasonOpt === 'all' ? `All Raids (${count})` : `Season ${seasonOpt} (${count})`}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {visibleRaidEntries.map((entry) => (
            <article
              key={entry.dungeon.id}
              className="rounded-2xl border border-white/10 bg-[#080d18]/90 p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {entry.dungeon.image && (
                    <img
                      src={entry.dungeon.image}
                      alt={entry.dungeon.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-xl border border-white/10 bg-[#0f172a] p-1 object-contain shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-white truncate">
                      {entry.dungeon.name}
                    </h3>
                    <div className="text-[11px] text-slate-400 truncate">
                      {entry.dungeon.rank} · {entry.dungeon.kingdom}
                    </div>
                  </div>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono-tabular font-bold text-slate-200 shrink-0">
                  Day {entry.openDay}
                </span>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-white/8">
                {entry.difficulties.map((df) => {
                  const rowStyle =
                    df.status === 'ready'
                      ? 'border-emerald-400/25 bg-emerald-500/8 text-emerald-300'
                      : df.status === 'close'
                      ? 'border-amber-400/25 bg-amber-400/8 text-amber-300'
                      : df.status === 'locked'
                      ? 'border-white/8 bg-white/[0.02] text-slate-400'
                      : 'border-rose-400/25 bg-rose-500/8 text-rose-300';

                  return (
                    <div
                      key={df.difficulty}
                      className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px] ${rowStyle}`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
                            DIFFICULTY_ACCENT[df.difficulty] ??
                            'text-slate-200 border-white/15 bg-white/5'
                          }`}
                        >
                          {df.difficulty}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono-tabular">
                          Lv.{df.recommendedLevel}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono-tabular font-bold shrink-0">
                        <span className="text-white">
                          {formatPower(df.power)}
                          {df.estimated ? ' (est.)' : ''}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase">
                          {df.status === 'ready' && <CheckCircle2 className="w-3 h-3" />}
                          {df.status === 'close' && <Clock className="w-3 h-3" />}
                          {df.status === 'far' && <ShieldAlert className="w-3 h-3" />}
                          {df.status === 'locked' && <Lock className="w-3 h-3" />}
                          <span>
                            {df.status === 'ready'
                              ? 'Ready'
                              : df.status === 'locked'
                              ? `D${df.openDay}`
                              : `${df.pct}%`}
                          </span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Progress Log */}
      <section className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span>Daily Power Progress Log</span>
            </h2>
            <p className="text-xs text-slate-400">
              {dailyGain !== null
                ? `Average daily gain: ${formatPower(dailyGain)} / day`
                : 'Log your power on at least two separate days to compute your daily gain rate.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogToday}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#06151c] px-3.5 py-2 text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Log today ({validPower ? formatPower(validPower) : '0'})</span>
            </button>
            {form.log.length > 0 && (
              <button
                type="button"
                aria-label="Clear power log"
                onClick={() => updateForm({ log: [] })}
                className="p-2 rounded-xl border border-white/12 text-slate-400 hover:text-rose-300"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {form.log.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {form.log.map((entry) => (
              <span
                key={entry.date}
                className="rounded-xl border border-white/10 bg-[#080d18] px-3 py-1.5 text-xs font-mono-tabular text-slate-200"
              >
                {entry.date}: <strong className="text-teal-300">{formatPower(entry.power)}</strong>
              </span>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
