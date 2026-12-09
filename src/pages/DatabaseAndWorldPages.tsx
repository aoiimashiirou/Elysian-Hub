import { useState } from 'react';
import {
  Heart,
  Check,
  MapPin,
  Sparkles,
  BookOpen,
  Gem,
  Utensils,
  Calculator,
  Trophy,
} from 'lucide-react';
import {
  RELICS,
  WORLD_MAP_PINS,
} from '../data/gameData';
import {
  COMPANIONS,
  COMPANION_STAT_GROUPS,
  CompanionStatBoost,
  CompanionOrigin,
  CompanionClass,
  CompanionGiftCategory,
} from '../data/companionsData';
import { FANTOMONS, FantomonRarity, FantomonRole } from '../data/fantomonsData';
import { CompassUserState } from '../utils/storage';
import { TIER_GRADES, TierGrade, computeCommunityTier } from '../utils/tierVoting';

const GROUP_ACCENT: Record<CompanionStatBoost, { headerBg: string; border: string; pill: string }> = {
  'Crit Rate + DMG Boost': {
    headerBg: 'bg-rose-500/20 border-rose-400/35 text-rose-200',
    border: 'border-rose-400/20',
    pill: 'bg-rose-500 text-white',
  },
  'Accuracy + DMG Boost': {
    headerBg: 'bg-sky-500/20 border-sky-400/35 text-sky-200',
    border: 'border-sky-400/20',
    pill: 'bg-sky-500 text-white',
  },
  'Block + DMG Res': {
    headerBg: 'bg-amber-500/20 border-amber-400/35 text-amber-200',
    border: 'border-amber-400/20',
    pill: 'bg-amber-400 text-[#130b1f]',
  },
  'Healing Boost + Crit Res + DMG Res': {
    headerBg: 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200',
    border: 'border-emerald-400/20',
    pill: 'bg-emerald-400 text-[#0c2015]',
  },
  'Crit Res + DMG Res': {
    headerBg: 'bg-purple-500/20 border-purple-400/35 text-purple-200',
    border: 'border-purple-400/20',
    pill: 'bg-purple-500 text-white',
  },
  Gods: {
    headerBg: 'bg-slate-700/60 border-amber-400/40 text-amber-200',
    border: 'border-amber-400/25',
    pill: 'bg-amber-400 text-[#130b1f]',
  },
};

const GIFT_BADGE: Record<CompanionGiftCategory, string> = {
  Flower: 'bg-fuchsia-500/18 text-fuchsia-200 border-fuchsia-400/30',
  Commodity: 'bg-amber-400/15 text-amber-200 border-amber-400/30',
  Book: 'bg-sky-500/18 text-sky-200 border-sky-400/30',
  Valuables: 'bg-orange-500/20 text-orange-200 border-orange-400/35',
};

export function CompanionsPage() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | CompanionStatBoost>('All');
  const [selectedOrigin, setSelectedOrigin] = useState<'All' | CompanionOrigin>('All');
  const [selectedClass, setSelectedClass] = useState<'All' | CompanionClass>('All');
  const [query, setQuery] = useState('');

  const filtered = COMPANIONS.filter((c) => {
    if (selectedGroup !== 'All' && c.statBoost !== selectedGroup) return false;
    if (selectedOrigin !== 'All' && c.origin !== selectedOrigin) return false;
    if (selectedClass !== 'All' && c.companionClass !== selectedClass) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (
        !c.name.toLowerCase().includes(q) &&
        !c.companionClass.toLowerCase().includes(q) &&
        !c.favoriteGift.toLowerCase().includes(q) &&
        !c.statBoost.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const groupsToRender =
    selectedGroup === 'All' ? COMPANION_STAT_GROUPS : [selectedGroup];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-purple-300">Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Companion Codex
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            All {COMPANIONS.length} companions grouped by stat bonus category, origin (in-game NPC or collaboration), class line, and preferred gift type.
          </p>
        </div>
        <input
          type="text"
          aria-label="Search companions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search companion, gift, or class…"
          className="rounded-xl border border-white/12 bg-[#100a1b] px-4 py-2 text-xs text-white placeholder:text-purple-200/45 focus:outline-none focus:border-amber-400"
        />
      </div>

      {/* Stat Boost Group Filter */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroup('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              selectedGroup === 'All'
                ? 'bg-lime-400 text-[#0d1c0a]'
                : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
            }`}
          >
            All ({COMPANIONS.length})
          </button>
          {COMPANION_STAT_GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setSelectedGroup(grp)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                selectedGroup === grp
                  ? GROUP_ACCENT[grp].pill
                  : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Secondary filters: Origin & Class */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'NPC from in-game', 'Collaborations'] as const).map((orig) => (
              <button
                key={orig}
                type="button"
                onClick={() => setSelectedOrigin(orig)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  selectedOrigin === orig
                    ? 'border-amber-400 bg-amber-400/15 text-amber-200 font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-purple-200/70 hover:text-white'
                }`}
              >
                {orig}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Duelist', 'Sorcerer', 'Knight', 'Sage'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setSelectedClass(cls)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  selectedClass === cls
                    ? 'border-purple-400 bg-purple-500/20 text-white font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-purple-200/70 hover:text-white'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grouped Companion Sections matching Reference Sheet */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#1a1229]/60 p-10 text-center text-sm text-purple-200/70">
          No companions match the current filters.
        </div>
      ) : (
        <div className="space-y-6">
          {groupsToRender.map((grp) => {
            const grpItems = filtered.filter((c) => c.statBoost === grp);
            if (grpItems.length === 0) return null;
            const npcItems = grpItems.filter((c) => c.origin === 'NPC from in-game');
            const collabItems = grpItems.filter((c) => c.origin === 'Collaborations');
            const theme = GROUP_ACCENT[grp];

            return (
              <section
                key={grp}
                aria-label={grp}
                className={`rounded-3xl border bg-[#1a1229] overflow-hidden ${theme.border}`}
              >
                <div className={`px-5 py-3.5 border-b flex items-center justify-between gap-3 ${theme.headerBg}`}>
                  <h2 className="font-display text-base sm:text-lg font-extrabold tracking-tight">
                    {grp}
                  </h2>
                  <span className="text-xs font-bold opacity-85 tabular-nums">
                    {grpItems.length} companions
                  </span>
                </div>

                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* NPC FROM IN-GAME */}
                  {npcItems.length > 0 && (
                    <div className={collabItems.length > 0 ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'}>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-purple-200/60">
                        NPC from in-game ({npcItems.length})
                      </p>
                      <div className={`grid grid-cols-1 ${collabItems.length > 0 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-2.5`}>
                        {npcItems.map((c) => (
                          <div
                            key={c.id}
                            className="rounded-2xl border border-white/10 bg-[#120c1d] p-3 flex items-center gap-3"
                          >
                            {c.portrait ? (
                              <img
                                src={c.portrait}
                                alt={c.name}
                                className="w-12 h-12 rounded-xl object-cover bg-[#1a1229] border border-white/10 shrink-0"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-dashed border-white/15 flex items-center justify-center font-display text-sm font-bold text-purple-200/70 shrink-0">
                                {c.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="font-display text-sm font-bold text-white truncate">
                                {c.name}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="text-purple-200/75 font-medium">{c.companionClass}</span>
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${GIFT_BADGE[c.favoriteGift]}`}
                                >
                                  <Heart className="w-2.5 h-2.5" />
                                  {c.favoriteGift}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COLLABORATIONS */}
                  {collabItems.length > 0 && (
                    <div className={npcItems.length > 0 ? 'lg:col-span-5 space-y-3' : 'lg:col-span-12 space-y-3'}>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
                        Collaborations ({collabItems.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                        {collabItems.map((c) => (
                          <div
                            key={c.id}
                            className="rounded-2xl border border-amber-400/20 bg-[#120c1d] p-3 flex items-center gap-3"
                          >
                            {c.portrait ? (
                              <img
                                src={c.portrait}
                                alt={c.name}
                                className="w-12 h-12 rounded-xl object-cover bg-[#1a1229] border border-amber-400/25 shrink-0"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-xl bg-amber-400/8 border border-dashed border-amber-400/25 flex items-center justify-center font-display text-sm font-bold text-amber-200/75 shrink-0">
                                {c.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="font-display text-sm font-bold text-white truncate">
                                {c.name}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="text-purple-200/75 font-medium">{c.companionClass}</span>
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${GIFT_BADGE[c.favoriteGift]}`}
                                >
                                  <Heart className="w-2.5 h-2.5" />
                                  {c.favoriteGift}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function RelicsPage({
  collectedRelics,
  onToggleRelic,
}: {
  collectedRelics: string[];
  onToggleRelic: (id: string) => void;
}) {
  const pct = Math.round((collectedRelics.length / RELICS.length) * 100);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-purple-300">Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Relic Collection Hub
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Track your relic sets and check off discovered pieces across Mythic and Legendary collections.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1a1229] px-5 py-3 text-right">
          <div className="text-xs text-purple-200/60">Tracked Progress</div>
          <div className="font-display text-xl font-bold text-amber-300 tabular-nums">
            {collectedRelics.length} / {RELICS.length} ({pct}%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RELICS.map((r) => {
          const owned = collectedRelics.includes(r.id);
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => onToggleRelic(r.id)}
              className={`rounded-2xl border p-5 text-left flex items-start justify-between gap-4 transition-all ${
                owned
                  ? 'border-emerald-400/35 bg-emerald-500/10'
                  : 'border-white/10 bg-[#1a1229] hover:border-white/25'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-amber-300">{r.rarity}</span>
                  <span className="text-purple-200/55">· {r.setName} · {r.slot}</span>
                </div>
                <div className="font-display text-base font-bold text-white">{r.name}</div>
                <p className="text-xs text-purple-100/80">{r.bonus}</p>
                <p className="text-[11px] text-purple-300/55">Source: {r.source}</p>
              </div>
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 ${
                  owned
                    ? 'bg-emerald-400 border-emerald-400 text-[#0c2015]'
                    : 'border-white/20 text-transparent'
                }`}
              >
                <Check className="w-4 h-4" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FantomonsPage({
  userVotes,
  onVoteFantomon,
  initialTab = 'codex',
}: {
  userVotes: CompassUserState['fantomonVotes'];
  onVoteFantomon: (fantomonId: string, tier: TierGrade) => void;
  initialTab?: 'codex' | 'tier-list';
}) {
  const [viewTab, setViewTab] = useState<'codex' | 'tier-list'>(initialTab);
  const [stageTab, setStageTab] = useState<'baby' | 'adult'>('baby');
  const [rarityFilter, setRarityFilter] = useState<'All' | FantomonRarity>('All');
  const [roleFilter, setRoleFilter] = useState<'All' | FantomonRole>('All');
  const [query, setQuery] = useState('');
  const [formState, setFormState] = useState<Record<string, 'baby' | 'adult'>>({});

  const tierStyle = (t: string | null) => {
    if (t === 'S+') return 'bg-amber-400 text-[#130b1f]';
    if (t === 'S') return 'bg-rose-500 text-white';
    if (t === 'A') return 'bg-purple-500 text-white';
    if (t === 'B') return 'bg-sky-500 text-white';
    if (t === 'C') return 'bg-slate-600 text-white';
    return 'border border-white/15 bg-white/[0.04] text-purple-200/60';
  };

  const rarityStyle = (r: FantomonRarity) => {
    if (r === 'Mythic') return 'bg-amber-400/18 text-amber-300 border-amber-400/35';
    if (r === 'Legendary') return 'bg-orange-500/18 text-orange-300 border-orange-400/35';
    return 'bg-purple-500/18 text-purple-300 border-purple-400/35';
  };

  const filtered = FANTOMONS.filter((f) => {
    if (rarityFilter !== 'All' && f.rarity !== rarityFilter) return false;
    if (roleFilter !== 'All' && f.role !== roleFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const skillMatch = [...f.babySkills, ...f.adultSkills].some(
        (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
      );
      if (!f.name.toLowerCase().includes(q) && !skillMatch) return false;
    }
    return true;
  });

  const voteKeyFor = (id: string, stage: 'baby' | 'adult') =>
    stage === 'baby' ? id : `${id}-adult`;

  const votedCount = FANTOMONS.filter((f) =>
    Boolean(userVotes[voteKeyFor(f.id, stageTab)])
  ).length;

  const tierBuckets: { grade: TierGrade | 'Unranked'; label: string; badgeClass: string }[] = [
    { grade: 'S+', label: 'S+ Tier', badgeClass: 'bg-amber-400 text-[#130b1f]' },
    { grade: 'S', label: 'S Tier', badgeClass: 'bg-rose-500 text-white' },
    { grade: 'A', label: 'A Tier', badgeClass: 'bg-purple-500 text-white' },
    { grade: 'B', label: 'B Tier', badgeClass: 'bg-sky-500 text-white' },
    { grade: 'C', label: 'C Tier', badgeClass: 'bg-slate-600 text-white' },
    { grade: 'Unranked', label: 'Unranked', badgeClass: 'bg-white/10 text-purple-200' },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-rose-300">Rankings &amp; Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Trophy className="w-7 h-7 text-amber-400" />
            <span>{viewTab === 'tier-list' ? 'Fantomon Tier List' : 'Fantomon Codex'}</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Switch between the full {FANTOMONS.length}-Fantomon Codex (Baby &amp; Adult forms) and the open community Tier List. All Fantomons start unranked so community votes decide placement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Fantomon views"
            className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#1a1229]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewTab === 'codex'}
              onClick={() => setViewTab('codex')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewTab === 'codex'
                  ? 'bg-amber-400 text-[#130b1f]'
                  : 'text-purple-200/75 hover:text-white'
              }`}
            >
              Codex ({FANTOMONS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewTab === 'tier-list'}
              onClick={() => setViewTab('tier-list')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewTab === 'tier-list'
                  ? 'bg-rose-500 text-white'
                  : 'text-purple-200/75 hover:text-white'
              }`}
            >
              Tier List
            </button>
          </div>

          <input
            type="text"
            aria-label="Search Fantomons"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Fantomon or skill…"
            className="rounded-xl border border-white/12 bg-[#100a1b] px-4 py-2 text-xs text-white placeholder:text-purple-200/45 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {viewTab === 'tier-list' && (
            <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#1a1229]">
              <button
                type="button"
                onClick={() => setStageTab('baby')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  stageTab === 'baby'
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                Baby Form
              </button>
              <button
                type="button"
                onClick={() => setStageTab('adult')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  stageTab === 'adult'
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                Adult Form (Lv.100+)
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Mythic', 'Legendary', 'Epic'] as const).map((rar) => (
              <button
                key={rar}
                type="button"
                onClick={() => setRarityFilter(rar)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  rarityFilter === rar
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
                }`}
              >
                {rar}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Attacker', 'Tank', 'Support'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  roleFilter === role
                    ? 'bg-purple-500 text-white'
                    : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-purple-200/75">
          Open community ballot ({stageTab === 'adult' && viewTab === 'tier-list' ? 'Adult' : 'Baby'}):{' '}
          <strong className="text-white">{votedCount}</strong> / {FANTOMONS.length} ranked
        </div>
      </div>

      {viewTab === 'tier-list' ? (
        /* Actual Tier List Rows (S+..C + Unranked) */
        <div className="space-y-4">
          {tierBuckets.map((bucket) => {
            const members = filtered.filter((f) => {
              const key = voteKeyFor(f.id, stageTab);
              const consensus = computeCommunityTier(key, userVotes);
              if (bucket.grade === 'Unranked') return consensus.grade === null;
              return consensus.grade === bucket.grade;
            });

            return (
              <section
                key={bucket.grade}
                aria-label={bucket.label}
                className="rounded-3xl border border-white/10 bg-[#1a1229] overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <div
                  className={`md:col-span-2 p-4 flex md:flex-col items-center justify-between md:justify-center gap-1.5 font-display ${bucket.badgeClass}`}
                >
                  <span className="text-lg font-extrabold">{bucket.grade === 'Unranked' ? '—' : bucket.grade}</span>
                  <span className="text-[11px] font-bold opacity-85">
                    {bucket.label} ({members.length})
                  </span>
                </div>

                <div className="md:col-span-10 p-4">
                  {members.length === 0 ? (
                    <p className="text-xs text-purple-200/50 py-2">
                      No Fantomons ranked in {bucket.label} yet — vote on any Fantomon below to place it here.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {members.map((f) => {
                        const key = voteKeyFor(f.id, stageTab);
                        const myVote = userVotes[key];
                        const img =
                          stageTab === 'adult' && f.adultImage ? f.adultImage : f.image;
                        return (
                          <div
                            key={f.id}
                            className="rounded-2xl border border-white/10 bg-[#120c1d] p-3 flex flex-col gap-2.5"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-xl border border-white/10 bg-[#1a1229] p-1 flex items-center justify-center shrink-0">
                                {img ? (
                                  <img
                                    src={img}
                                    alt={f.name}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <span className="font-display text-xs font-bold text-amber-300">
                                    {f.name.slice(0, 2).toUpperCase()}
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="font-display text-sm font-bold text-white truncate">
                                  {f.name}
                                </div>
                                <div className="text-[10px] text-purple-200/65">
                                  {f.rarity} · {f.role}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-1 pt-2 border-t border-white/6">
                              <span className="text-[10px] text-purple-200/55">Vote:</span>
                              <div className="flex items-center gap-1">
                                {TIER_GRADES.map((g) => {
                                  const active = myVote === g;
                                  return (
                                    <button
                                      key={g}
                                      type="button"
                                      aria-label={`Vote ${f.name} ${g}`}
                                      aria-pressed={active}
                                      onClick={() => onVoteFantomon(key, g)}
                                      className={`w-6 h-6 rounded-md font-display text-[10px] font-bold border transition-all ${
                                        active
                                          ? `${tierStyle(g)} border-white`
                                          : 'border-white/10 bg-white/[0.04] text-purple-200/75 hover:border-white/25 hover:text-white'
                                      }`}
                                    >
                                      {g}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* Codex View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((f) => {
            const consensus = computeCommunityTier(f.id, userVotes);
            const myVote = userVotes[f.id];
            const showingAdult = formState[f.id] === 'adult' && Boolean(f.adultImage);
            const activeImg = showingAdult ? f.adultImage : f.image;
            const activeSkills =
              showingAdult && f.adultSkills.length > 0 ? f.adultSkills : f.babySkills;

            return (
              <article
                key={f.id}
                className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 rounded-2xl border border-white/10 bg-[#120c1d] flex items-center justify-center p-1.5 shrink-0">
                        {activeImg ? (
                          <img
                            src={activeImg}
                            alt={f.name}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="font-display text-lg font-extrabold text-amber-300">
                            {f.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h2 className="font-display text-lg font-bold text-white truncate">
                          {f.name}
                        </h2>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span
                            className={`px-2 py-0.5 rounded-md border font-semibold ${rarityStyle(
                              f.rarity
                            )}`}
                          >
                            {f.rarity}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-purple-200/80 font-medium">
                            {f.role}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      aria-label={`${f.name} community tier: ${consensus.grade ?? 'Unranked'}`}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-display text-sm font-extrabold shrink-0 ${tierStyle(
                        consensus.grade
                      )}`}
                    >
                      {consensus.grade ?? '—'}
                    </div>
                  </div>

                  {f.adultImage && (
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-white/10 bg-[#120c1d] text-[11px]">
                      <button
                        type="button"
                        onClick={() => setFormState((prev) => ({ ...prev, [f.id]: 'baby' }))}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          !showingAdult
                            ? 'bg-amber-400 text-[#130b1f]'
                            : 'text-purple-200/70 hover:text-white'
                        }`}
                      >
                        Baby
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormState((prev) => ({ ...prev, [f.id]: 'adult' }))}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          showingAdult
                            ? 'bg-amber-400 text-[#130b1f]'
                            : 'text-purple-200/70 hover:text-white'
                        }`}
                      >
                        Adult (Lv.{f.adultUnlockLevel ?? 100})
                      </button>
                    </div>
                  )}

                  <div className="space-y-2">
                    {activeSkills.slice(0, 2).map((sk) => (
                      <div
                        key={sk.id}
                        className="rounded-xl border border-white/8 bg-[#120c1d] p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-amber-300 truncate">{sk.name}</span>
                          <span className="text-[10px] text-purple-300/60 shrink-0">{sk.type}</span>
                        </div>
                        <p className="text-xs text-purple-100/80 leading-relaxed line-clamp-3">
                          {sk.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Community Tier Vote Row */}
                <div className="pt-3 border-t border-white/8 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-purple-200/65">
                    {consensus.grade ? consensus.label : 'Unranked · Vote:'}
                  </span>
                  <div className="flex items-center gap-1">
                    {TIER_GRADES.map((g) => {
                      const active = myVote === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          aria-label={`Vote ${f.name} ${g}`}
                          aria-pressed={active}
                          onClick={() => onVoteFantomon(f.id, g)}
                          className={`w-7 h-7 rounded-lg font-display text-[11px] font-bold border transition-all ${
                            active
                              ? `${tierStyle(g)} border-white shadow-sm scale-105`
                              : 'border-white/10 bg-white/[0.04] text-purple-200/75 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {g}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function WorldMapPage({
  foundMapPins,
  onTogglePin,
}: {
  foundMapPins: string[];
  onTogglePin: (id: string) => void;
}) {
  const [typeFilter, setTypeFilter] = useState<'All' | 'Chest' | 'Statue' | 'Portal' | 'Plant'>('All');

  const pins = WORLD_MAP_PINS.filter((p) => (typeFilter === 'All' ? true : p.type === typeFilter));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-purple-300">Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <MapPin className="w-7 h-7 text-amber-400" />
            <span>World Map</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Every chest, statue, portal and gathering plant across Astrea. Click any pin or checklist row to tick off what you found.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Chest', 'Statue', 'Portal', 'Plant'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                typeFilter === t
                  ? 'bg-amber-400 text-[#130b1f]'
                  : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Map Canvas */}
        <div className="lg:col-span-7 relative rounded-3xl border border-white/12 overflow-hidden bg-[#150e23]">
          <img
            src="/src/assets/images/showcase_world_map_1796713585070.jpg"
            alt="Astrea kingdom overworld map"
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
          {pins.map((pin) => {
            const found = foundMapPins.includes(pin.id);
            return (
              <button
                key={pin.id}
                type="button"
                aria-label={`${pin.name} (${found ? 'Found' : 'Unclaimed'})`}
                onClick={() => onTogglePin(pin.id)}
                style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform hover:scale-115 ${
                  found
                    ? 'bg-emerald-400 border-white text-[#0c2015] opacity-85'
                    : 'bg-amber-400 border-[#130b1f] text-[#130b1f]'
                }`}
              >
                {found ? <Check className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
              </button>
            );
          })}
        </div>

        {/* Checklist */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#1a1229] p-5 space-y-3 max-h-[540px] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-white/8">
            <h2 className="font-display text-base font-bold text-white">Discovery Checklist</h2>
            <span className="font-mono-tabular text-xs font-bold text-amber-300">
              {foundMapPins.length} / {WORLD_MAP_PINS.length}
            </span>
          </div>
          {pins.map((pin) => {
            const found = foundMapPins.includes(pin.id);
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => onTogglePin(pin.id)}
                className={`w-full rounded-2xl border p-3.5 text-left flex items-start justify-between gap-3 transition-colors ${
                  found
                    ? 'border-emerald-400/30 bg-emerald-500/10'
                    : 'border-white/8 bg-white/[0.03] hover:bg-white/[0.06]'
                }`}
              >
                <div>
                  <div className="text-[11px] font-semibold text-amber-300">
                    {pin.kingdom} · {pin.type}
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">{pin.name}</div>
                  <div className="text-xs text-purple-200/70 mt-0.5">{pin.reward}</div>
                </div>
                <span
                  className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                    found ? 'bg-emerald-400 border-emerald-400 text-[#0c2015]' : 'border-white/20 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SecondaryRoutePage({ route }: { route: string }) {
  const [cartLevel, setCartLevel] = useState(14);

  const meta: Record<string, { title: string; section: string; desc: string; icon: typeof BookOpen }> = {
    '/cart': {
      title: 'Cart Upgrades',
      section: 'Planners',
      desc: 'Hourly resource output, storage cap duration, and upgrade costs per Cart level.',
      icon: Calculator,
    },
    '/gear': {
      title: 'Gear & Gems',
      section: 'Game Data',
      desc: 'Upgrade material curves, Gear Resonance breakpoints, and set bonuses.',
      icon: Gem,
    },
    '/cookbook': {
      title: 'Cookbook',
      section: 'Game Data',
      desc: 'Every dish recipe, buff duration, and World Map gathering spot for ingredients.',
      icon: Utensils,
    },
  };

  const info = meta[route] ?? {
    title: 'Compass Reference',
    section: 'Sword x Staff Compass',
    desc: 'Interactive planner and game data breakdown.',
    icon: Sparkles,
  };
  const Icon = info.icon;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-amber-300">{info.section}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
          <Icon className="w-7 h-7 text-amber-400" />
          <span>{info.title}</span>
        </h1>
        <p className="text-sm text-purple-100/75 max-w-2xl">{info.desc}</p>
      </div>

      {route === '/cart' ? (
        <div className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label htmlFor="cart-level-slider" className="block text-xs font-semibold text-purple-200/80">
              Cart Level: {cartLevel}
            </label>
            <input
              id="cart-level-slider"
              type="range"
              min={1}
              max={40}
              value={cartLevel}
              onChange={(e) => setCartLevel(Number(e.target.value))}
              className="w-full accent-lime-400"
            />
          </div>
          <div className="rounded-2xl border border-lime-400/25 bg-lime-400/10 p-5 space-y-2">
            <div className="text-xs font-semibold text-lime-300">Calculated Output</div>
            <div className="font-display text-3xl font-extrabold text-white tabular-nums">
              {(cartLevel * 420 + 1200).toLocaleString()} Rolla / hr
            </div>
            <p className="text-xs text-purple-200/75">
              Storage cap: {8 + Math.floor(cartLevel / 4)} hours before overflow.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Core Tier Reference', detail: 'Verified against current season game tables and patch notes.' },
            { title: 'Optimal Value Path', detail: 'Prioritize daily stamina refills, Relic sets, and Crucible T5+ clears.' },
            { title: 'Season Benchmarks', detail: 'Compare upgrade milestones and crafting efficiency across seasons.' },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-white/10 bg-[#1a1229] p-5 space-y-2">
              <h2 className="font-display text-base font-bold text-white">{card.title}</h2>
              <p className="text-xs text-purple-200/75 leading-relaxed">{card.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
