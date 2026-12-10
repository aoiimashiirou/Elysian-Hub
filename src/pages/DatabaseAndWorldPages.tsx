import { useState } from 'react';
import {
  Heart,
  Trophy,
  Table as TableIcon,
  LayoutGrid,
  Search,
} from 'lucide-react';
import {
  COMPANIONS,
  COMPANION_STAT_GROUPS,
  CompanionStatBoost,
  CompanionOrigin,
  CompanionClass,
  CompanionGiftCategory,
  CompanionEntry,
} from '../data/companionsData';
import { FANTOMONS, FantomonRarity, FantomonRole } from '../data/fantomonsData';
import { CompassUserState } from '../utils/storage';
import { TIER_GRADES, TierGrade, computeCommunityTier } from '../utils/tierVoting';

const GROUP_ACCENT: Record<
  CompanionStatBoost,
  {
    headerBg: string;
    border: string;
    pill: string;
    textAccent: string;
  }
> = {
  'Crit Rate + DMG Boost': {
    headerBg: 'bg-[#d35454] text-white border-[#f87171]/50',
    border: 'border-[#f87171]/35',
    pill: 'bg-[#d35454] text-white',
    textAccent: 'text-rose-300',
  },
  'Accuracy + DMG Boost': {
    headerBg: 'bg-[#3b82f6] text-white border-[#60a5fa]/50',
    border: 'border-[#60a5fa]/35',
    pill: 'bg-[#3b82f6] text-white',
    textAccent: 'text-sky-300',
  },
  'Block + DMG Res': {
    headerBg: 'bg-[#ea580c] text-white border-[#fb923c]/50',
    border: 'border-[#fb923c]/35',
    pill: 'bg-[#ea580c] text-white',
    textAccent: 'text-amber-300',
  },
  'Healing Boost + Crit Res + DMG Res': {
    headerBg: 'bg-[#16a34a] text-white border-[#4ade80]/50',
    border: 'border-[#4ade80]/35',
    pill: 'bg-[#16a34a] text-white',
    textAccent: 'text-emerald-300',
  },
  'Crit Res + DMG Res': {
    headerBg: 'bg-[#7c3aed] text-white border-[#a78bfa]/50',
    border: 'border-[#a78bfa]/35',
    pill: 'bg-[#7c3aed] text-white',
    textAccent: 'text-purple-300',
  },
  Gods: {
    headerBg: 'bg-[#111827] text-amber-300 border-amber-400/50 shadow-inner',
    border: 'border-amber-400/35',
    pill: 'bg-amber-400 text-black',
    textAccent: 'text-amber-300',
  },
};

const GIFT_BADGE: Record<CompanionGiftCategory, string> = {
  Flower: 'bg-[#d8b4fe]/25 text-[#f3e8ff] border-[#c084fc]/50',
  Commodity: 'bg-[#fef08a]/25 text-[#fef9c3] border-[#fde047]/50',
  Book: 'bg-[#7dd3fc]/25 text-[#e0f2fe] border-[#38bdf8]/50',
  Valuables: 'bg-[#fed7aa]/35 text-[#ffedd5] border-[#fb923c]/60',
};

export function CompanionsPage() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | CompanionStatBoost>('All');
  const [selectedOrigin, setSelectedOrigin] = useState<'All' | CompanionOrigin>('All');
  const [selectedClass, setSelectedClass] = useState<'All' | CompanionClass>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'sheet' | 'cards'>('sheet');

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
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-300">Game Data</span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs font-semibold text-emerald-400">50 Companions</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Companion Codex
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            Complete database of all 50 companions, strictly categorized by Stat Boost bonus, Origin (NPC or Collaboration), Class, and Favorite Gift category.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
          {/* View Mode Toggle */}
          <div className="inline-flex rounded-xl border border-white/12 bg-[#080d18] p-1 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('sheet')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'sheet'
                  ? 'bg-teal-400 text-[#06151c] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              Sheet View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'cards'
                  ? 'bg-teal-400 text-[#06151c] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Cards View
            </button>
          </div>

          <div className="relative flex-1 min-w-[200px] sm:flex-none">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              aria-label="Search companions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search companion, gift, class…"
              className="rounded-xl border border-white/12 bg-[#080d18] pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400 w-full sm:w-64"
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="space-y-3 bg-[#0f172a]/90 p-4 rounded-2xl border border-white/10">
        {/* Stat Boost Group Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
            Group:
          </span>
          <button
            type="button"
            onClick={() => setSelectedGroup('All')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              selectedGroup === 'All'
                ? 'bg-teal-400 text-[#06151c]'
                : 'border border-white/10 bg-[#080d18] text-slate-300 hover:text-white'
            }`}
          >
            All ({COMPANIONS.length})
          </button>
          {COMPANION_STAT_GROUPS.map((grp) => {
            const count = COMPANIONS.filter((c) => c.statBoost === grp).length;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  selectedGroup === grp
                    ? GROUP_ACCENT[grp]?.pill ?? 'bg-teal-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#080d18] text-slate-300 hover:text-white'
                }`}
              >
                {grp} ({count})
              </button>
            );
          })}
        </div>

        {/* Secondary filters: Origin & Class */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/8">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
              Origin:
            </span>
            {(['All', 'NPC from in-game', 'Collaborations'] as const).map((orig) => (
              <button
                key={orig}
                type="button"
                onClick={() => setSelectedOrigin(orig)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  selectedOrigin === orig
                    ? 'border-teal-400 bg-teal-400/15 text-teal-200 font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                }`}
              >
                {orig}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
              Class:
            </span>
            {(['All', 'Duelist', 'Sorcerer', 'Knight', 'Sage'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setSelectedClass(cls)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  selectedClass === cls
                    ? 'border-sky-400 bg-sky-500/20 text-white font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#0f172a]/70 p-12 text-center text-sm text-slate-400 space-y-2">
          <p className="text-base font-semibold text-white">No companions found</p>
          <p className="text-xs text-slate-400">Try clearing the search query or adjusting the filters.</p>
        </div>
      ) : viewMode === 'sheet' ? (
        /* =========================================================================
           SHEET MATRIX VIEW (Faithful to the reference spreadsheet)
           ========================================================================= */
        <div className="rounded-3xl border border-white/15 bg-[#070b14] overflow-hidden shadow-2xl">
          <div className="overflow-x-auto pb-4">
            <div className="inline-flex min-w-full p-4 gap-4 items-start">
              {groupsToRender.map((grp) => {
                const grpItems = filtered.filter((c) => c.statBoost === grp);
                if (grpItems.length === 0) return null;
                const npcItems = grpItems.filter((c) => c.origin === 'NPC from in-game');
                const collabItems = grpItems.filter((c) => c.origin === 'Collaborations');
                const theme = GROUP_ACCENT[grp];
                const hasCollab = collabItems.length > 0;

                return (
                  <div
                    key={grp}
                    className={`rounded-2xl border ${theme.border} bg-[#0f172a] overflow-hidden shrink-0 flex flex-col ${
                      hasCollab ? 'w-[420px] sm:w-[460px]' : 'w-[230px] sm:w-[250px]'
                    }`}
                  >
                    {/* Header Banner */}
                    <div className={`px-4 py-3 text-center border-b font-display text-xs sm:text-sm font-black tracking-wider uppercase ${theme.headerBg}`}>
                      {grp}
                    </div>

                    {/* Subheaders */}
                    <div className="grid grid-cols-12 border-b border-white/10 text-[10px] font-black uppercase tracking-wider text-center">
                      <div
                        className={`${
                          hasCollab ? 'col-span-6 border-r border-white/10' : 'col-span-12'
                        } py-2 bg-white/[0.04] text-slate-300`}
                      >
                        NPC from in-game ({npcItems.length})
                      </div>
                      {hasCollab && (
                        <div className="col-span-6 py-2 bg-teal-400/10 text-teal-200">
                          Collaborations ({collabItems.length})
                        </div>
                      )}
                    </div>

                    {/* Companion Rows Grid */}
                    <div className="p-2.5">
                      {hasCollab ? (
                        <div className="grid grid-cols-2 gap-2.5 items-start">
                          {/* NPC Column */}
                          <div className="space-y-2">
                            {npcItems.map((c) => (
                              <CompanionSheetCell key={c.id} companion={c} />
                            ))}
                          </div>
                          {/* Collab Column */}
                          <div className="space-y-2">
                            {collabItems.map((c) => (
                              <CompanionSheetCell key={c.id} companion={c} isCollab />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {npcItems.map((c) => (
                            <CompanionSheetCell key={c.id} companion={c} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* =========================================================================
           CARDS VIEW
           ========================================================================= */
        <div className="space-y-6">
          {groupsToRender.map((grp) => {
            const grpItems = filtered.filter((c) => c.statBoost === grp);
            if (grpItems.length === 0) return null;
            const npcItems = grpItems.filter((c) => c.origin === 'NPC from in-game');
            const collabItems = grpItems.filter((c) => c.origin === 'Collaborations');
            const theme = GROUP_ACCENT[grp] ?? {
              headerBg: 'bg-teal-500/20 border-teal-400/35 text-teal-200',
              border: 'border-teal-400/20',
              pill: 'bg-teal-400 text-[#06151c]',
              textAccent: 'text-teal-300',
            };

            return (
              <section
                key={grp}
                aria-label={grp}
                className={`rounded-3xl border bg-[#0f172a] overflow-hidden ${theme.border}`}
              >
                <div className={`px-5 py-3.5 border-b flex items-center justify-between gap-3 ${theme.headerBg}`}>
                  <h2 className="font-display text-base sm:text-lg font-extrabold tracking-tight">
                    {grp}
                  </h2>
                  <span className="text-xs font-bold opacity-90 tabular-nums">
                    {grpItems.length} companions
                  </span>
                </div>

                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* NPC FROM IN-GAME */}
                  {npcItems.length > 0 && (
                    <div className={collabItems.length > 0 ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'}>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        NPC from in-game ({npcItems.length})
                      </p>
                      <div className={`grid grid-cols-1 ${collabItems.length > 0 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-2.5`}>
                        {npcItems.map((c) => (
                          <CompanionCard key={c.id} companion={c} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COLLABORATIONS */}
                  {collabItems.length > 0 && (
                    <div className={npcItems.length > 0 ? 'lg:col-span-5 space-y-3' : 'lg:col-span-12 space-y-3'}>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300/80">
                        Collaborations ({collabItems.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                        {collabItems.map((c) => (
                          <CompanionCard key={c.id} companion={c} isCollab />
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

function CompanionSheetCell({
  companion,
  isCollab,
}: {
  companion: CompanionEntry;
  isCollab?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-2 flex items-center gap-2.5 transition-transform hover:scale-[1.01] ${
        isCollab
          ? 'border-teal-400/25 bg-[#162238]'
          : 'border-white/10 bg-[#080d18]'
      }`}
    >
      {companion.portrait ? (
        <img
          src={companion.portrait}
          alt={companion.name}
          className="w-12 h-12 rounded-lg object-cover bg-[#0f172a] border border-white/10 shrink-0 shadow-sm"
          loading="lazy"
        />
      ) : (
        <div
          className={`w-12 h-12 rounded-lg border bg-[#0f172a] flex items-center justify-center font-display text-sm font-extrabold text-teal-300 shrink-0 shadow-sm ${
            isCollab ? 'border-teal-400/25' : 'border-white/10'
          }`}
        >
          {companion.name.slice(0, 2).toUpperCase()}
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="font-display text-xs font-bold text-white truncate">
          {companion.name}
        </div>
        <div className="text-[11px] text-slate-400 truncate">
          {companion.companionClass}
        </div>
        <div>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${
              GIFT_BADGE[companion.favoriteGift] ??
              'bg-teal-400/15 text-teal-200 border-teal-400/30'
            }`}
          >
            <Heart className="w-2.5 h-2.5 shrink-0" />
            {companion.favoriteGift}
          </span>
        </div>
      </div>
    </div>
  );
}

function CompanionCard({
  companion,
  isCollab,
}: {
  companion: CompanionEntry;
  isCollab?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-3 flex items-center gap-3 transition-colors ${
        isCollab
          ? 'border-teal-400/20 bg-[#080d18] hover:border-teal-400/40'
          : 'border-white/10 bg-[#080d18] hover:border-white/20'
      }`}
    >
      {companion.portrait ? (
        <img
          src={companion.portrait}
          alt={companion.name}
          className={`w-12 h-12 rounded-xl object-cover bg-[#0f172a] border shrink-0 ${
            isCollab ? 'border-teal-400/25' : 'border-white/10'
          }`}
          loading="lazy"
        />
      ) : (
        <div
          className={`w-12 h-12 rounded-xl border bg-[#0f172a] flex items-center justify-center font-display text-sm font-extrabold text-teal-300 shrink-0 ${
            isCollab ? 'border-teal-400/25' : 'border-white/10'
          }`}
        >
          {companion.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="font-display text-sm font-bold text-white truncate">
          {companion.name}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-300 font-medium">
            {companion.companionClass}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold ${
              GIFT_BADGE[companion.favoriteGift] ??
              'bg-amber-400/15 text-amber-200 border-amber-400/30'
            }`}
          >
            <Heart className="w-2.5 h-2.5" />
            {companion.favoriteGift}
          </span>
        </div>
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
    if (t === 'S+') return 'bg-amber-400 text-[#06151c]';
    if (t === 'S') return 'bg-rose-500 text-white';
    if (t === 'A') return 'bg-purple-500 text-white';
    if (t === 'B') return 'bg-sky-500 text-white';
    if (t === 'C') return 'bg-slate-600 text-white';
    return 'border border-white/15 bg-white/[0.04] text-slate-400';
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
    { grade: 'S+', label: 'S+ Tier', badgeClass: 'bg-amber-400 text-[#06151c]' },
    { grade: 'S', label: 'S Tier', badgeClass: 'bg-rose-500 text-white' },
    { grade: 'A', label: 'A Tier', badgeClass: 'bg-purple-500 text-white' },
    { grade: 'B', label: 'B Tier', badgeClass: 'bg-sky-500 text-white' },
    { grade: 'C', label: 'C Tier', badgeClass: 'bg-slate-600 text-white' },
    { grade: 'Unranked', label: 'Unranked', badgeClass: 'bg-white/10 text-slate-200' },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-teal-300">Rankings &amp; Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Trophy className="w-7 h-7 text-teal-400" />
            <span>{viewTab === 'tier-list' ? 'Fantomon Tier List' : 'Fantomon Codex'}</span>
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            Switch between the full {FANTOMONS.length}-Fantomon Codex (Baby &amp; Adult forms) and the open community Tier List. All Fantomons start unranked so community votes decide placement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Fantomon views"
            className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#0f172a]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewTab === 'codex'}
              onClick={() => setViewTab('codex')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewTab === 'codex'
                  ? 'bg-teal-400 text-[#06151c]'
                  : 'text-slate-300 hover:text-white'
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
                  : 'text-slate-300 hover:text-white'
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
            className="rounded-xl border border-white/12 bg-[#080d18] px-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {viewTab === 'tier-list' && (
            <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#0f172a]">
              <button
                type="button"
                onClick={() => setStageTab('baby')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  stageTab === 'baby'
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Baby Form
              </button>
              <button
                type="button"
                onClick={() => setStageTab('adult')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  stageTab === 'adult'
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'text-slate-300 hover:text-white'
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
                    ? 'bg-teal-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white'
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
                    ? 'bg-sky-400 text-[#06151c]'
                    : 'border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-slate-300/80">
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
                className="rounded-3xl border border-white/10 bg-[#0f172a] overflow-hidden grid grid-cols-1 md:grid-cols-12"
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
                    <p className="text-xs text-slate-500 py-2">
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
                            className="rounded-2xl border border-white/10 bg-[#080d18] p-3 flex flex-col gap-2.5"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-11 h-11 rounded-xl border border-white/10 bg-[#0f172a] p-1 flex items-center justify-center shrink-0">
                                {img ? (
                                  <img
                                    src={img}
                                    alt={f.name}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <span className="font-display text-xs font-bold text-teal-300">
                                    {f.name.slice(0, 2).toUpperCase()}
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="font-display text-sm font-bold text-white truncate">
                                  {f.name}
                                </div>
                                <div className="text-[10px] text-slate-400">
                                  {f.rarity} · {f.role}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-1 pt-2 border-t border-white/6">
                              <span className="text-[10px] text-slate-400">Vote:</span>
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
                                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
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
                className="rounded-3xl border border-white/10 bg-[#0f172a] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 rounded-2xl border border-white/10 bg-[#080d18] flex items-center justify-center p-1.5 shrink-0">
                        {activeImg ? (
                          <img
                            src={activeImg}
                            alt={f.name}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="font-display text-lg font-extrabold text-teal-300">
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
                          <span className="px-2 py-0.5 rounded-md bg-white/[0.05] text-slate-300 font-medium">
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
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-white/10 bg-[#080d18] text-[11px]">
                      <button
                        type="button"
                        onClick={() => setFormState((prev) => ({ ...prev, [f.id]: 'baby' }))}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          !showingAdult
                            ? 'bg-teal-400 text-[#06151c]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Baby
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormState((prev) => ({ ...prev, [f.id]: 'adult' }))}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                          showingAdult
                            ? 'bg-teal-400 text-[#06151c]'
                            : 'text-slate-300 hover:text-white'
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
                        className="rounded-xl border border-white/8 bg-[#080d18] p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-teal-300 truncate">{sk.name}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">{sk.type}</span>
                        </div>
                        <p className="text-xs text-slate-300/85 leading-relaxed line-clamp-3">
                          {sk.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Community Tier Vote Row */}
                <div className="pt-3 border-t border-white/8 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-slate-400">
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
                              : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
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
