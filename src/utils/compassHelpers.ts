import { DatedEvent, NEXUS_SERVER_NAMES, ROADMAP_MILESTONES, RoadmapMilestone } from '../data/calendarData';
import { SkillRangeData } from '../data/classesData';

export type DatedEventTimingStatus = 'active' | 'upcoming' | 'past';

export function getDatedEventStatus(event: DatedEvent, referenceDateIso: string): DatedEventTimingStatus {
  if (referenceDateIso < event.start) return 'upcoming';
  if (referenceDateIso > event.end) return 'past';
  return 'active';
}

export function getDatedEventProgress(event: DatedEvent, referenceDateIso: string): {
  currentDay: number;
  totalDays: number;
  percent: number;
} {
  const startMs = Date.parse(`${event.start}T07:00:00+08:00`);
  const endMs = Date.parse(`${event.end}T07:00:00+08:00`);
  const refMs = Date.parse(`${referenceDateIso}T07:00:00+08:00`);
  const totalDays = Math.max(1, Math.round((endMs - startMs) / 86_400_000) + 1);
  const currentDay = Math.max(1, Math.min(totalDays, Math.round((refMs - startMs) / 86_400_000) + 1));
  const percent = Math.round((currentDay / totalDays) * 100);
  return { currentDay, totalDays, percent };
}

export function resolveMilestoneDateLabel(launchDateIso: string, dayOffset: number): string | null {
  if (!launchDateIso) return null;
  const start = Date.parse(`${launchDateIso}T07:00:00+08:00`);
  if (Number.isNaN(start)) return null;
  const target = new Date(start + (dayOffset - 1) * 86_400_000);
  return target.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Manila',
  });
}

export function findNextRoadmapMilestone(day: number): RoadmapMilestone | null {
  return ROADMAP_MILESTONES.find((m) => m.day > day) ?? null;
}

export interface NexusServerOption {
  nexusIndex: number;
  serverName: string;
  label: string;
}

export function getAllServerOptions(): NexusServerOption[] {
  const out: NexusServerOption[] = [];
  NEXUS_SERVER_NAMES.forEach((group, idx) => {
    group.forEach((name) => {
      if (name) {
        out.push({
          nexusIndex: idx + 1,
          serverName: name,
          label: `Nexus ${idx + 1} · ${name}`,
        });
      }
    });
  });
  return out;
}

export interface NormalizedRangeGrid {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  cols: number;
  rows: number;
  getCellRole: (x: number, y: number) => 'caster' | 'anchor' | 'hit' | 'skill' | 'empty';
}

export function normalizeSkillRangeGrid(range?: SkillRangeData): NormalizedRangeGrid {
  const hits = range?.hit ?? [];
  const skills = range?.skill ?? [];
  const anchors = range?.anchor ?? [];

  const allCoords: [number, number][] = [[0, 0], ...hits, ...skills, ...anchors];
  let minX = -2;
  let maxX = 2;
  let minY = -2;
  let maxY = 2;

  for (const [x, y] of allCoords) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  // Clamp overly wide rings slightly while keeping all hit/anchor coordinates visible
  minX = Math.max(minX, -6);
  maxX = Math.min(maxX, 6);
  minY = Math.max(minY, -6);
  maxY = Math.min(maxY, 8);

  const hitSet = new Set(hits.map(([x, y]) => `${x},${y}`));
  const skillSet = new Set(skills.map(([x, y]) => `${x},${y}`));
  const anchorSet = new Set(anchors.map(([x, y]) => `${x},${y}`));

  return {
    minX,
    maxX,
    minY,
    maxY,
    cols: maxX - minX + 1,
    rows: maxY - minY + 1,
    getCellRole: (x: number, y: number) => {
      if (x === 0 && y === 0) return 'caster';
      const key = `${x},${y}`;
      if (anchorSet.has(key)) return 'anchor';
      if (hitSet.has(key)) return 'hit';
      if (skillSet.has(key)) return 'skill';
      return 'empty';
    },
  };
}

export const DEFAULT_PHP_PER_USD = 64;

export function usdCentsToPhp(usdCents: number, phpPerUsd = DEFAULT_PHP_PER_USD): number {
  const safeRate = Number.isFinite(phpPerUsd) && phpPerUsd > 0 ? phpPerUsd : DEFAULT_PHP_PER_USD;
  return Math.max(0, Math.round((usdCents / 100) * safeRate));
}

export function formatPhpEstimate(phpAmount: number, approximate = true): string {
  const rounded = Math.max(0, Math.round(phpAmount));
  return `${approximate ? '~' : ''}₱${rounded.toLocaleString('en-US')}`;
}

