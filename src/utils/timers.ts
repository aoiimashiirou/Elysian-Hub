export interface DailyResetInfo {
  hours: number;
  minutes: number;
  seconds: number;
  hhmm: string;
  ss: string;
  totalSecondsRemaining: number;
  progressPercent: number;
  phResetLabel: string;
  localResetLabel: string;
}

export function getDailyResetInfo(now: Date = new Date()): DailyResetInfo {
  // Game day rolls over at 7:00 AM Philippine Time (Asia/Manila, UTC+8 = 23:00 UTC)
  const target = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      23,
      0,
      0,
      0
    )
  );
  if (now.getTime() >= target.getTime()) {
    target.setUTCDate(target.getUTCDate() + 1);
  }

  const prevReset = new Date(target.getTime() - 86_400_000);
  const totalSecondsRemaining = Math.max(
    0,
    Math.floor((target.getTime() - now.getTime()) / 1000)
  );
  const elapsedSeconds = Math.max(
    0,
    Math.floor((now.getTime() - prevReset.getTime()) / 1000)
  );
  const progressPercent = Math.min(
    100,
    Math.max(0, (elapsedSeconds / 86_400) * 100)
  );

  const hours = Math.floor(totalSecondsRemaining / 3600);
  const minutes = Math.floor((totalSecondsRemaining % 3600) / 60);
  const seconds = totalSecondsRemaining % 60;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  const localResetLabel = target.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    hours,
    minutes,
    seconds,
    hhmm: `${hh}:${mm}`,
    ss: `:${ss}`,
    totalSecondsRemaining,
    progressPercent,
    phResetLabel: '7:00 AM PHT',
    localResetLabel,
  };
}

export interface EventTiming {
  status: 'live' | 'upcoming' | 'ended';
  label: string;
  countdown: string;
  progressPercent: number;
}

export function formatDurationCompact(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60_000));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function getEventTiming(
  startMs: number,
  endMs: number,
  nowMs: number = Date.now()
): EventTiming {
  if (nowMs < startMs) {
    return {
      status: 'upcoming',
      label: 'Starts in',
      countdown: formatDurationCompact(startMs - nowMs),
      progressPercent: 0,
    };
  }
  if (nowMs >= endMs) {
    return {
      status: 'ended',
      label: 'Ended',
      countdown: '0m',
      progressPercent: 100,
    };
  }
  const total = Math.max(1, endMs - startMs);
  const elapsed = nowMs - startMs;
  return {
    status: 'live',
    label: 'Ends in',
    countdown: formatDurationCompact(endMs - nowMs),
    progressPercent: Math.round((elapsed / total) * 100),
  };
}

export interface ServerDayInfo {
  day: number;
  seasonLabel: string;
  nextUnlockDay: number;
  nextUnlockTitle: string;
  daysUntilNextUnlock: number;
}

const SERVER_MILESTONES = [
  { day: 1, title: 'Kingdom Launch & Guild Founding' },
  { day: 3, title: 'Guild Trials & Relic Hunt' },
  { day: 7, title: 'Crucible of Hieromon (Boss Lab)' },
  { day: 14, title: 'Nexus Cross-Server Arena' },
  { day: 21, title: 'Abyssal Rift Expedition' },
  { day: 28, title: 'Season 1 Finale & Primostar Tally' },
  { day: 45, title: 'Season 2: Crimson Tide' },
  { day: 90, title: 'Season 3: Celestial Spire' },
];

export function getServerDayInfo(
  launchDateIso: string,
  now: Date = new Date()
): ServerDayInfo {
  // Roll over server days at 7:00 AM Philippine Time (UTC+8)
  const parsed = new Date(`${launchDateIso}T07:00:00+08:00`);
  const validMs = Number.isNaN(parsed.getTime())
    ? now.getTime()
    : parsed.getTime();
  const diffDays = Math.floor((now.getTime() - validMs) / 86_400_000);
  const day = Math.max(1, diffDays + 1);

  let seasonLabel = 'Season 1 · Witching Hours';
  if (day >= 90) seasonLabel = 'Season 3 · Celestial Spire';
  else if (day >= 45) seasonLabel = 'Season 2 · Crimson Tide';

  const next =
    SERVER_MILESTONES.find((m) => m.day > day) ??
    SERVER_MILESTONES[SERVER_MILESTONES.length - 1];

  return {
    day,
    seasonLabel,
    nextUnlockDay: next.day,
    nextUnlockTitle: next.title,
    daysUntilNextUnlock: Math.max(0, next.day - day),
  };
}
