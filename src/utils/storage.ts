import { useState, useEffect, useCallback } from 'react';
import type { GiftCode } from '../data/gameData';
import type { PlayTierId } from '../data/seasonEndData';
import type { CommunityLoadout } from './loadouts';

export interface CompassUserState {
  serverLaunchDate: string; // YYYY-MM-DD or ''
  selectedNexusServer: string;
  giftCodes: GiftCode[];
  redeemedCodes: string[];
  classVotes: Record<string, 'S+' | 'S' | 'A' | 'B' | 'C'>;
  fantomonVotes: Record<string, 'S+' | 'S' | 'A' | 'B' | 'C'>;
  collectedRelics: string[];
  foundMapPins: string[];
  recentPages: { title: string; route: string }[];
  claimedGiftDays: number[];
  seasonEndTicks: string[];
  seasonEndTier: PlayTierId | null;
  communityLoadouts: CommunityLoadout[];
  upvotedLoadoutIds: string[];
  savedLoadoutIds: string[];
}

const STORAGE_KEY = 'sxs_compass_state_v3';

export const DEFAULT_USER_STATE: CompassUserState = {
  serverLaunchDate: '',
  selectedNexusServer: '',
  giftCodes: [],
  redeemedCodes: [],
  classVotes: {},
  fantomonVotes: {},
  collectedRelics: [],
  foundMapPins: [],
  recentPages: [
    { title: 'Calendar', route: '/calendar' },
    { title: 'Gift Codes', route: '/codes' },
  ],
  claimedGiftDays: [],
  seasonEndTicks: [],
  seasonEndTier: null,
  communityLoadouts: [],
  upvotedLoadoutIds: [],
  savedLoadoutIds: [],
};

export function loadUserState(): CompassUserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('sxs_compass_state_v2');
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw);
    const rawRelics = Array.isArray(parsed?.collectedRelics) ? parsed.collectedRelics : [];
    const collectedRelics = rawRelics.filter((id: unknown) => typeof id === 'string' && id.startsWith('treasure_'));
    return {
      ...DEFAULT_USER_STATE,
      ...parsed,
      collectedRelics,
      giftCodes: Array.isArray(parsed?.giftCodes) ? parsed.giftCodes : [],
      classVotes: parsed?.classVotes && typeof parsed.classVotes === 'object' ? parsed.classVotes : {},
      fantomonVotes: parsed?.fantomonVotes && typeof parsed.fantomonVotes === 'object' ? parsed.fantomonVotes : {},
      seasonEndTicks: Array.isArray(parsed?.seasonEndTicks) ? parsed.seasonEndTicks : [],
      communityLoadouts: Array.isArray(parsed?.communityLoadouts) ? parsed.communityLoadouts : [],
      upvotedLoadoutIds: Array.isArray(parsed?.upvotedLoadoutIds) ? parsed.upvotedLoadoutIds : [],
      savedLoadoutIds: Array.isArray(parsed?.savedLoadoutIds) ? parsed.savedLoadoutIds : [],
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export function saveUserState(state: CompassUserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function useCompassState() {
  const [state, setState] = useState<CompassUserState>(() => loadUserState());

  useEffect(() => {
    saveUserState(state);
  }, [state]);

  const updateState = useCallback(
    (updater: (prev: CompassUserState) => CompassUserState) => {
      setState((prev) => updater(prev));
    },
    []
  );

  const recordRecentPage = useCallback((title: string, route: string) => {
    if (route === '/') return;
    setState((prev) => {
      const filtered = prev.recentPages.filter((p) => p.route !== route);
      return {
        ...prev,
        recentPages: [{ title, route }, ...filtered].slice(0, 4),
      };
    });
  }, []);

  return { state, updateState, recordRecentPage };
}
