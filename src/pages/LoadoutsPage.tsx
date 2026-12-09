import { useState, useMemo } from 'react';
import {
  Plus,
  ThumbsUp,
  Bookmark,
  Trash2,
  X,
  Sparkles,
  Check,
  Shield,
} from 'lucide-react';
import { GAME_CLASSES } from '../data/classesData';
import { SKILLS_COMPENDIUM_ALL, CompendiumSkill } from '../data/skillsCompendiumData';
import { FANTOMONS } from '../data/fantomonsData';
import {
  LOADOUT_MODES,
  LoadoutMode,
  CommunityLoadout,
  getSkillsForClassChain,
  validateLoadoutDraft,
  sortCommunityLoadouts,
} from '../utils/loadouts';
import {
  ClassTreeSidebar,
  ClassBannerHeader,
  SkillDetailModal,
} from './SkillsCompendiumPage';

interface LoadoutsPageProps {
  loadouts: CommunityLoadout[];
  upvotedIds: string[];
  savedIds: string[];
  onCreateLoadout: (loadout: CommunityLoadout) => void;
  onToggleUpvote: (loadoutId: string) => void;
  onToggleSaved: (loadoutId: string) => void;
  onDeleteLoadout: (loadoutId: string) => void;
}

export function LoadoutsPage({
  loadouts,
  upvotedIds,
  savedIds,
  onCreateLoadout,
  onToggleUpvote,
  onToggleSaved,
  onDeleteLoadout,
}: LoadoutsPageProps) {
  const [selectedClassId, setSelectedClassId] = useState<number>(GAME_CLASSES[0].id);
  const [modeFilter, setModeFilter] = useState<'All' | 'Saved' | LoadoutMode>('All');
  const [composerOpen, setComposerOpen] = useState(false);
  const [inspectedSkill, setInspectedSkill] = useState<CompendiumSkill | null>(null);

  // Composer draft state
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [primaryMode, setPrimaryMode] = useState<LoadoutMode>('Arena');
  const [extraModes, setExtraModes] = useState<LoadoutMode[]>([]);
  const [pickedTechs, setPickedTechs] = useState<string[]>([]);
  const [pickedCharms, setPickedCharms] = useState<string[]>([]);
  const [pickedFantomons, setPickedFantomons] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const activeClass = useMemo(
    () => GAME_CLASSES.find((c) => c.id === selectedClassId) ?? GAME_CLASSES[0],
    [selectedClassId]
  );

  const chainSkills = useMemo(
    () => getSkillsForClassChain(selectedClassId),
    [selectedClassId]
  );

  const classLoadouts = useMemo(
    () => sortCommunityLoadouts(loadouts.filter((l) => l.classId === selectedClassId)),
    [loadouts, selectedClassId]
  );

  const visibleLoadouts = useMemo(() => {
    if (modeFilter === 'All') return classLoadouts;
    if (modeFilter === 'Saved') return classLoadouts.filter((l) => savedIds.includes(l.id));
    return classLoadouts.filter((l) => l.modes.includes(modeFilter) || l.mode === modeFilter);
  }, [classLoadouts, modeFilter, savedIds]);

  const skillById = useMemo(
    () => new Map(SKILLS_COMPENDIUM_ALL.map((s) => [s.id, s])),
    []
  );

  const handleSelectClass = (nextId: number) => {
    setSelectedClassId(nextId);
    setPickedTechs([]);
    setPickedCharms([]);
    setFormError('');
  };

  const toggleSkillPick = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    skillId: string
  ) => {
    setFormError('');
    setList((prev) => {
      if (prev.includes(skillId)) return prev.filter((id) => id !== skillId);
      if (prev.length >= 4) return prev;
      return [...prev, skillId];
    });
  };

  const toggleFantomonPick = (fantomonId: string) => {
    setFormError('');
    setPickedFantomons((prev) => {
      if (prev.includes(fantomonId)) return prev.filter((id) => id !== fantomonId);
      if (prev.length >= 3) return prev;
      return [...prev, fantomonId];
    });
  };

  const toggleExtraMode = (m: LoadoutMode) => {
    if (m === primaryMode) return;
    setExtraModes((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mergedModes: LoadoutMode[] = [
      primaryMode,
      ...extraModes.filter((m) => m !== primaryMode),
    ];
    const error = validateLoadoutDraft({
      classId: selectedClassId,
      title,
      author,
      mode: primaryMode,
      modes: mergedModes,
      techniques: pickedTechs,
      charms: pickedCharms,
      fantomons: pickedFantomons,
      note,
    });
    if (error) {
      setFormError(error);
      return;
    }

    const nextLoadout: CommunityLoadout = {
      id: `lo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      classId: selectedClassId,
      title: title.trim() || `${activeClass.name} · ${primaryMode}`,
      author: author.trim() || 'Adventurer',
      mode: primaryMode,
      modes: mergedModes,
      techniques: pickedTechs,
      charms: pickedCharms,
      fantomons: pickedFantomons,
      note: note.trim(),
      votes: 0,
      createdAt: Date.now(),
    };

    onCreateLoadout(nextLoadout);
    setTitle('');
    setAuthor('');
    setExtraModes([]);
    setPickedTechs([]);
    setPickedCharms([]);
    setPickedFantomons([]);
    setNote('');
    setFormError('');
    setComposerOpen(false);
  };

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header & Counters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-rose-300">Rankings &amp; Builds</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Community Loadouts
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Fresh community board starting clean — add your own Technique + Charm builds for any class and mode, attach up to 3 Fantomons, upvote builds that perform, or bookmark your favorites.
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-2.5 shrink-0">
          {[
            { value: GAME_CLASSES.length, label: 'Classes', color: 'text-white' },
            { value: '4 + 4', label: 'Skills per build', color: 'text-amber-300' },
            { value: LOADOUT_MODES.length, label: 'Game modes', color: 'text-purple-300' },
          ].map((st) => (
            <div
              key={st.label}
              className="rounded-2xl border border-white/10 bg-[#1a1229] px-4 py-2.5 text-center"
            >
              <dd className={`font-display text-xl font-extrabold tabular-nums ${st.color}`}>
                {st.value}
              </dd>
              <dt className="text-[11px] text-purple-200/65">{st.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Main Split: Left Content + Right Class Tree */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17.5rem] gap-6 items-start">
        <div className="lg:order-2">
          <ClassTreeSidebar
            activeClassId={selectedClassId}
            onSelectClass={handleSelectClass}
          />
        </div>

        <div className="min-w-0 space-y-5">
          <ClassBannerHeader
            gameClass={activeClass}
            onSelectClass={handleSelectClass}
            techCount={chainSkills.techniques.length}
            charmCount={chainSkills.charms.length}
          />

          {/* Section Title & Post Build CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                {activeClass.name} loadouts
              </h2>
              <p className="text-xs text-purple-200/65 mt-0.5">
                Community-submitted builds for {activeClass.name} ({classLoadouts.length} posted so far).
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setComposerOpen((v) => !v);
                setFormError('');
              }}
              aria-expanded={composerOpen}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                composerOpen
                  ? 'border border-white/15 bg-white/5 text-purple-100 hover:bg-white/10'
                  : 'bg-amber-400 hover:bg-amber-300 text-[#130b1f] shadow-lg shadow-amber-500/15'
              }`}
            >
              {composerOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{composerOpen ? 'Cancel' : '+ Post a loadout'}</span>
            </button>
          </div>

          {/* Mode Filter Bar */}
          <div
            role="group"
            aria-label="Game mode"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(['All', ...LOADOUT_MODES] as const).map((m) => {
              const count =
                m === 'All'
                  ? classLoadouts.length
                  : classLoadouts.filter((l) => l.modes.includes(m) || l.mode === m).length;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModeFilter(m)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    modeFilter === m
                      ? 'bg-purple-500 text-white'
                      : 'border border-white/10 bg-[#1a1229] text-purple-200/75 hover:text-white'
                  }`}
                >
                  <span>{m}</span>
                  {count > 0 && <span className="opacity-75 tabular-nums">{count}</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setModeFilter('Saved')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                modeFilter === 'Saved'
                  ? 'bg-amber-400 text-[#130b1f]'
                  : 'border border-white/10 bg-[#1a1229] text-purple-200/75 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved</span>
            </button>
          </div>

          {/* Community Build Composer */}
          {composerOpen && (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-amber-400/35 bg-[#1a1229] p-5 sm:p-6 space-y-5 shadow-2xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/8 pb-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Post a {activeClass.name} Build
                  </h3>
                  <p className="text-xs text-purple-200/70">
                    Pick 1–4 Techniques, up to 4 Charms from your class evolution chain, and optionally up to 3 Fantomons.
                  </p>
                </div>
                <span className="text-xs font-mono-tabular font-bold text-amber-300">
                  {pickedTechs.length}/4 Techs · {pickedCharms.length}/4 Charms · {pickedFantomons.length}/3 Fantomons
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="lo-title" className="block text-xs font-semibold text-purple-200/80">
                    Build title (optional)
                  </label>
                  <input
                    id="lo-title"
                    type="text"
                    maxLength={60}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`e.g. ${activeClass.name} Arena Burst`}
                    className="w-full rounded-xl border border-white/12 bg-[#110b1c] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-purple-200/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="lo-author" className="block text-xs font-semibold text-purple-200/80">
                    Your name (optional)
                  </label>
                  <input
                    id="lo-author"
                    type="text"
                    maxLength={24}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="In-game name"
                    className="w-full rounded-xl border border-white/12 bg-[#110b1c] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-purple-200/40"
                  />
                </div>
              </div>

              {/* Game Mode Selector */}
              <div className="space-y-2">
                <label htmlFor="lo-mode" className="block text-xs font-semibold text-purple-200/80">
                  Primary Game Mode
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    id="lo-mode"
                    value={primaryMode}
                    onChange={(e) => setPrimaryMode(e.target.value as LoadoutMode)}
                    className="rounded-xl border border-white/15 bg-[#110b1c] px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    {LOADOUT_MODES.map((m) => (
                      <option key={m} value={m} className="bg-[#1a1229]">
                        {m}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-purple-200/60">Also fits:</span>
                  {LOADOUT_MODES.filter((m) => m !== primaryMode)
                    .slice(0, 6)
                    .map((m) => {
                      const active = extraModes.includes(m);
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => toggleExtraMode(m)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                            active
                              ? 'border-purple-400 bg-purple-500/20 text-white'
                              : 'border-white/10 bg-white/[0.03] text-purple-200/70 hover:text-white'
                          }`}
                        >
                          {m}
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Techniques Picker */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-emerald-300">
                  Pick Techniques ({pickedTechs.length}/4 required min 1)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
                  {chainSkills.techniques.map((sk) => {
                    const selected = pickedTechs.includes(sk.id);
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => toggleSkillPick(pickedTechs, setPickedTechs, sk.id)}
                        aria-pressed={selected}
                        className={`rounded-xl border p-2 flex items-center gap-2 text-left transition-colors ${
                          selected
                            ? 'border-emerald-400 bg-emerald-500/15 text-white'
                            : 'border-white/8 bg-[#120c1d] text-purple-200/80 hover:border-white/25'
                        }`}
                      >
                        {sk.icon ? (
                          <img
                            src={sk.icon}
                            alt=""
                            className="w-7 h-7 rounded-full object-contain bg-[#0c0714] p-0.5 shrink-0"
                          />
                        ) : (
                          <Sparkles className="w-5 h-5 text-emerald-300 shrink-0" />
                        )}
                        <span className="text-[11px] font-semibold truncate flex-1">{sk.name}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Charms Picker */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-sky-300">
                  Pick Charms ({pickedCharms.length}/4)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
                  {chainSkills.charms.map((sk) => {
                    const selected = pickedCharms.includes(sk.id);
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => toggleSkillPick(pickedCharms, setPickedCharms, sk.id)}
                        aria-pressed={selected}
                        className={`rounded-xl border p-2 flex items-center gap-2 text-left transition-colors ${
                          selected
                            ? 'border-sky-400 bg-sky-500/15 text-white'
                            : 'border-white/8 bg-[#120c1d] text-purple-200/80 hover:border-white/25'
                        }`}
                      >
                        {sk.icon ? (
                          <img
                            src={sk.icon}
                            alt=""
                            className="w-7 h-7 rounded-full object-contain bg-[#0c0714] p-0.5 shrink-0"
                          />
                        ) : (
                          <Sparkles className="w-5 h-5 text-sky-300 shrink-0" />
                        )}
                        <span className="text-[11px] font-semibold truncate flex-1">{sk.name}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fantomons Picker */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-amber-300">
                  Fantomons ({pickedFantomons.length}/3 optional)
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                  {FANTOMONS.map((f) => {
                    const selected = pickedFantomons.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleFantomonPick(f.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          selected
                            ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                            : 'border-white/10 bg-[#120c1d] text-purple-200/75 hover:text-white'
                        }`}
                      >
                        {f.image && (
                          <img src={f.image} alt="" className="w-4 h-4 object-contain" />
                        )}
                        <span>{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label htmlFor="lo-note" className="block text-xs font-semibold text-purple-200/80">
                  Strategy note (optional)
                </label>
                <textarea
                  id="lo-note"
                  rows={3}
                  maxLength={1500}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share rotation order, Charm priorities, stat breakpoints, or matchups…"
                  className="w-full rounded-xl border border-white/12 bg-[#110b1c] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-purple-200/40"
                />
              </div>

              {formError && <p className="text-xs font-semibold text-rose-400">{formError}</p>}

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/8">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="rounded-xl border border-white/12 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-5 py-2 text-xs font-bold transition-colors"
                >
                  Publish loadout
                </button>
              </div>
            </form>
          )}

          {/* Community Loadout List (Fresh Empty State Initially) */}
          {visibleLoadouts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/15 bg-[#1a1229]/60 p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-purple-300/65" />
              </div>
              <p className="font-display text-base font-bold text-white">
                {modeFilter === 'Saved'
                  ? `No saved loadouts for ${activeClass.name} yet`
                  : modeFilter === 'All'
                  ? `No community loadouts for ${activeClass.name} yet`
                  : `No loadouts here yet for ${modeFilter}`}
              </p>
              <p className="text-xs text-purple-200/70 max-w-md mx-auto">
                Everything starts fresh — click “+ Post a loadout” above to share the first community build for {activeClass.name}.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleLoadouts.map((lo) => {
                const upvoted = upvotedIds.includes(lo.id);
                const saved = savedIds.includes(lo.id);
                return (
                  <article
                    key={lo.id}
                    className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-white truncate">
                            {lo.title}
                          </h3>
                          {lo.modes.map((m) => (
                            <span
                              key={m}
                              className="rounded-full border border-purple-400/35 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-purple-200/60">
                          by <span className="text-purple-100 font-medium">{lo.author}</span> ·{' '}
                          {new Date(lo.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleUpvote(lo.id)}
                          aria-pressed={upvoted}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                            upvoted
                              ? 'border-amber-400 bg-amber-400 text-[#130b1f]'
                              : 'border-white/12 bg-white/[0.04] text-purple-100 hover:border-amber-400/50'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span className="tabular-nums">{lo.votes}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSaved(lo.id)}
                          aria-pressed={saved}
                          aria-label="Bookmark loadout"
                          className={`p-2 rounded-xl border transition-colors ${
                            saved
                              ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                              : 'border-white/10 bg-white/[0.04] text-purple-200/70 hover:text-white'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteLoadout(lo.id)}
                          aria-label={`Delete ${lo.title}`}
                          className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-purple-200/60 hover:text-rose-300 hover:border-rose-400/40 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                          Techniques
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {lo.techniques.map((sid) => {
                            const sk = skillById.get(sid);
                            if (!sk) return null;
                            return (
                              <button
                                key={sid}
                                type="button"
                                onClick={() => setInspectedSkill(sk)}
                                className="flex items-center gap-2 rounded-xl border border-white/8 bg-[#120c1d] hover:border-emerald-400/50 p-2 text-left transition-colors"
                              >
                                {sk.icon && (
                                  <img
                                    src={sk.icon}
                                    alt=""
                                    className="w-7 h-7 rounded-full object-contain bg-[#0c0714] p-0.5 shrink-0"
                                  />
                                )}
                                <span className="text-xs font-semibold text-white truncate">
                                  {sk.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                          Charms
                        </p>
                        {lo.charms.length === 0 ? (
                          <p className="text-xs text-purple-200/50 py-2">No Charms selected.</p>
                        ) : (
                          <div className="grid grid-cols-2 gap-2">
                            {lo.charms.map((sid) => {
                              const sk = skillById.get(sid);
                              if (!sk) return null;
                              return (
                                <button
                                  key={sid}
                                  type="button"
                                  onClick={() => setInspectedSkill(sk)}
                                  className="flex items-center gap-2 rounded-xl border border-white/8 bg-[#120c1d] hover:border-sky-400/50 p-2 text-left transition-colors"
                                >
                                  {sk.icon && (
                                    <img
                                      src={sk.icon}
                                      alt=""
                                      className="w-7 h-7 rounded-full object-contain bg-[#0c0714] p-0.5 shrink-0"
                                    />
                                  )}
                                  <span className="text-xs font-semibold text-white truncate">
                                    {sk.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {lo.fantomons.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
                          Fantomons:
                        </span>
                        {lo.fantomons.map((fid) => {
                          const fan = FANTOMONS.find((f) => f.id === fid);
                          if (!fan) return null;
                          return (
                            <span
                              key={fid}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-white"
                            >
                              {fan.image && (
                                <img src={fan.image} alt="" className="w-4 h-4 object-contain" />
                              )}
                              <span>{fan.name}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {lo.note && (
                      <p className="rounded-2xl border border-white/8 bg-[#120c1d] p-3.5 text-xs sm:text-sm text-purple-100/85 leading-relaxed whitespace-pre-wrap">
                        {lo.note}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <SkillDetailModal skill={inspectedSkill} onClose={() => setInspectedSkill(null)} />
    </div>
  );
}
