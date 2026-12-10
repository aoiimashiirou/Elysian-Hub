import { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  Swords,
  Shield,
  Wand2,
  Heart,
  X,
  ChevronRight,
  GitBranch,
  Layers,
} from 'lucide-react';
import {
  GAME_CLASSES,
  CLASS_ROOTS,
  CLASS_BRANCHES,
  SKILL_CLASS_ID_BY_SKILL_ID,
  SKILL_RANGES,
  CLASS_CHANGE_INFO,
  GameClass,
} from '../data/classesData';
import {
  SKILLS_COMPENDIUM_ALL,
  CompendiumSkill,
  SkillRarity,
  SkillKind,
} from '../data/skillsCompendiumData';
import { extractNumericSkillId } from '../utils/loadouts';
import { normalizeSkillRangeGrid } from '../utils/compassHelpers';

interface ClassTreeSidebarProps {
  activeClassId: number;
  onSelectClass: (classId: number) => void;
}

export function ClassTreeSidebar({ activeClassId, onSelectClass }: ClassTreeSidebarProps) {
  const [treeExpanded, setTreeExpanded] = useState(true);

  const byCode = useMemo(
    () => new Map<string, GameClass>(GAME_CLASSES.map((c) => [c.code, c])),
    []
  );

  // Build rows by rank for each root line: Rank 1 root -> Rank 2..8 paired branches
  const getBranchChain = (branchRootCode: string): GameClass[] => {
    const chain: GameClass[] = [];
    let curr = byCode.get(branchRootCode);
    while (curr) {
      chain.push(curr);
      const next = GAME_CLASSES.find((c) => c.previousCode === curr!.code);
      curr = next;
    }
    return chain;
  };

  return (
    <aside
      aria-label="Class progression tree"
      className="rounded-3xl border border-white/10 bg-[#0d1424]/95 p-4 space-y-4 lg:sticky lg:top-20"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-teal-400" />
          <h2 className="font-display text-sm font-bold text-white">Class Tree</h2>
        </div>
        <button
          type="button"
          onClick={() => setTreeExpanded((v) => !v)}
          className="lg:hidden rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white"
        >
          {treeExpanded ? 'Hide' : 'Show'}
        </button>
      </div>

      {treeExpanded && (
        <div className="space-y-6">
          {CLASS_ROOTS.map((rootDef) => {
            const rootCls = byCode.get(rootDef.code);
            if (!rootCls) return null;
            const leftBranch = getBranchChain(rootDef.branches[0]);
            const rightBranch = getBranchChain(rootDef.branches[1]);
            const leftLabel = CLASS_BRANCHES.find((b) => b.root === rootDef.branches[0])?.label ?? '';
            const rightLabel = CLASS_BRANCHES.find((b) => b.root === rootDef.branches[1])?.label ?? '';
            const maxRows = Math.max(leftBranch.length, rightBranch.length);

            return (
              <div
                key={rootDef.code}
                className="rounded-2xl border border-white/8 bg-[#080d18]/90 p-3 space-y-2.5"
              >
                {/* Root T1 Class Node */}
                <div className="flex flex-col items-center">
                  <ClassTreeNode
                    cls={rootCls}
                    active={activeClassId === rootCls.id}
                    onSelect={() => onSelectClass(rootCls.id)}
                  />
                  {/* SVG Fork Connector */}
                  <svg
                    viewBox="0 0 120 26"
                    className="w-28 h-6 text-white/20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M60 0 V10 M60 10 C60 16 28 10 28 26 M60 10 C60 16 92 10 92 26"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    />
                  </svg>
                </div>

                {/* Branch Labels */}
                <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 pb-0.5">
                  <span>{leftLabel}</span>
                  <span>{rightLabel}</span>
                </div>

                {/* Rank 2 -> Rank 8 Pairs with SVG connectors */}
                <div className="space-y-1">
                  {Array.from({ length: maxRows }, (_, idx) => {
                    const left = leftBranch[idx];
                    const right = rightBranch[idx];
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="grid grid-cols-2 gap-2 items-start">
                          <div className="flex flex-col items-center">
                            {left && (
                              <ClassTreeNode
                                cls={left}
                                active={activeClassId === left.id}
                                onSelect={() => onSelectClass(left.id)}
                              />
                            )}
                          </div>
                          <div className="flex flex-col items-center">
                            {right && (
                              <ClassTreeNode
                                cls={right}
                                active={activeClassId === right.id}
                                onSelect={() => onSelectClass(right.id)}
                              />
                            )}
                          </div>
                        </div>
                        {idx < maxRows - 1 && (
                          <div className="grid grid-cols-2 gap-2" aria-hidden="true">
                            <div className="flex justify-center">
                              <span className="w-px h-3 bg-white/15" />
                            </div>
                            <div className="flex justify-center">
                              <span className="w-px h-3 bg-white/15" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}

function ClassTreeNode({
  cls,
  active,
  onSelect,
}: {
  cls: GameClass;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      title={`Rank ${cls.rank} · ${cls.name}`}
      className={`group flex flex-col items-center gap-1 w-full rounded-xl p-1.5 transition-all ${
        active
          ? 'bg-teal-400/18 ring-1 ring-teal-400 text-teal-200'
          : 'hover:bg-white/[0.06] text-slate-200/85'
      }`}
    >
      <span
        className={`relative w-10 h-10 rounded-full overflow-hidden border flex items-center justify-center bg-[#0f172a] transition-transform group-hover:scale-105 ${
          active ? 'border-teal-400 shadow-lg shadow-teal-500/20' : 'border-white/15'
        }`}
      >
        <img
          src={cls.icon}
          alt={cls.name}
          className="w-full h-full object-cover"
        />
        <span className="sr-only">{cls.name}</span>
      </span>
      <span className="text-[11px] font-semibold leading-tight text-center truncate max-w-[92px]">
        {cls.name}
      </span>
      <span className="text-[9px] text-slate-400 leading-none">
        R{cls.rank}
      </span>
    </button>
  );
}

export function ClassBannerHeader({
  gameClass,
  onSelectClass,
  techCount,
  charmCount,
  actions,
}: {
  gameClass: GameClass;
  onSelectClass: (id: number) => void;
  techCount?: number;
  charmCount?: number;
  actions?: React.ReactNode;
}) {
  const byCode = useMemo(
    () => new Map<string, GameClass>(GAME_CLASSES.map((c) => [c.code, c])),
    []
  );

  const lineBranch = CLASS_BRANCHES.find((b) => gameClass.chain.includes(b.root));
  const roleBadge = {
    Tank: { icon: Shield, cls: 'bg-sky-500/15 text-sky-300 border-sky-400/35' },
    Melee: { icon: Swords, cls: 'bg-rose-500/15 text-rose-300 border-rose-400/35' },
    Caster: { icon: Wand2, cls: 'bg-amber-400/15 text-amber-300 border-amber-400/35' },
    Support: { icon: Heart, cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35' },
  }[gameClass.role];
  const RoleIcon = roleBadge.icon;

  return (
    <section
      aria-label={`${gameClass.name} overview`}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#162238] via-[#0f172a] to-[#0a101d] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-teal-400/30 bg-[#080d18] overflow-hidden shrink-0 shadow-xl">
            <img
              src={gameClass.icon}
              alt={gameClass.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-teal-300">Rank {gameClass.rank}</span>
              {lineBranch && (
                <span className="text-slate-300/75">· {lineBranch.label} line</span>
              )}
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${roleBadge.cls}`}>
                <RoleIcon className="w-3 h-3" />
                {gameClass.role}
              </span>
              {gameClass.unnamed && (
                <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-200">
                  Upcoming S6 Name
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {gameClass.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/85 leading-relaxed max-w-2xl">
              {gameClass.description}
            </p>
          </div>
        </div>

        {(techCount !== undefined || charmCount !== undefined || actions) && (
          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            {actions}
            {techCount !== undefined && charmCount !== undefined && (
              <div className="flex items-center gap-3 text-xs text-slate-300/80 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {techCount} Techniques
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  {charmCount} Charms
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Clickable Evolution Path Breadcrumb */}
      <nav aria-label="Class evolution path" className="pt-3 border-t border-white/8 flex flex-wrap items-center gap-1.5">
        {gameClass.chain.map((code, idx) => {
          const stepCls = byCode.get(code);
          if (!stepCls) return null;
          const isCurrent = stepCls.id === gameClass.id;
          return (
            <div key={code} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
              <button
                type="button"
                onClick={() => onSelectClass(stepCls.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  isCurrent
                    ? 'bg-teal-400 text-[#06151c] font-bold'
                    : 'bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 hover:text-white'
                }`}
              >
                <img
                  src={stepCls.icon}
                  alt=""
                  className="w-4 h-4 rounded-full object-cover"
                />
                <span>{stepCls.name}</span>
              </button>
            </div>
          );
        })}
      </nav>
    </section>
  );
}

export function SkillRangeGrid({ skill }: { skill: CompendiumSkill }) {
  const numId = extractNumericSkillId(skill.id);
  const rangeData = SKILL_RANGES[numId];
  const grid = useMemo(() => normalizeSkillRangeGrid(rangeData), [rangeData]);

  const ys: number[] = [];
  for (let y = grid.maxY; y >= grid.minY; y--) ys.push(y);
  const xs: number[] = [];
  for (let x = grid.minX; x <= grid.maxX; x++) xs.push(x);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080d18] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-300/80">
          Range and Area of Effect
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300/80">
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-3 rounded-xs bg-white border border-white/50" /> Caster
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-3 rounded-xs bg-sky-500/75 border border-sky-300/60" /> Cast range
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-3 h-3 rounded-xs bg-teal-400/90 border border-teal-200" /> Effect AoE
          </span>
          {rangeData?.anchor && rangeData.anchor.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-xs bg-rose-400 border border-rose-200" /> Target anchor
            </span>
          )}
        </div>
      </div>

      {!rangeData ? (
        <p className="text-xs text-slate-400 py-4 text-center">
          Passive charm effect — activates automatically based on skill trigger conditions.
        </p>
      ) : (
        <div className="flex justify-center overflow-x-auto py-1">
          <div
            role="img"
            aria-label={`${skill.name} range and area of effect grid`}
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${grid.cols}, minmax(18px, 24px))` }}
          >
            {ys.map((y) =>
              xs.map((x) => {
                const role = grid.getCellRole(x, y);
                const cellClass =
                  role === 'caster'
                    ? 'bg-white text-[#06151c] border-white font-extrabold'
                    : role === 'anchor'
                    ? 'bg-rose-400 border-rose-200 text-[#06151c]'
                    : role === 'hit'
                    ? 'bg-teal-400/90 border-teal-200 text-[#06151c]'
                    : role === 'skill'
                    ? 'bg-sky-500/35 border-sky-400/50'
                    : 'bg-white/[0.04] border-white/10';
                return (
                  <div
                    key={`${x},${y}`}
                    className={`aspect-square rounded-[4px] border flex items-center justify-center text-[10px] ${cellClass}`}
                  >
                    {role === 'caster' ? 'C' : role === 'anchor' ? '★' : ''}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function SkillDetailModal({
  skill,
  onClose,
}: {
  skill: CompendiumSkill | null;
  onClose: () => void;
}) {
  if (!skill) return null;
  const ownerId = SKILL_CLASS_ID_BY_SKILL_ID[extractNumericSkillId(skill.id)];
  const ownerClass = GAME_CLASSES.find((c) => c.id === ownerId);

  const rarColor =
    skill.rarity === 'Legendary'
      ? 'text-amber-300 border-amber-400/40 bg-amber-400/15'
      : skill.rarity === 'Epic'
      ? 'text-purple-300 border-purple-400/40 bg-purple-500/15'
      : 'text-sky-300 border-sky-400/40 bg-sky-500/15';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={skill.name}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#0f172a] p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className={`w-16 h-16 rounded-2xl border-2 bg-[#080d18] p-1 shrink-0 flex items-center justify-center overflow-hidden ${
              skill.rarity === 'Orange' || skill.rarity === 'Legendary'
                ? 'border-amber-400/80 shadow-[0_0_15px_rgba(245,184,46,0.3)]'
                : skill.rarity === 'Purple' || skill.rarity === 'Epic'
                ? 'border-purple-400/70 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                : 'border-sky-400/60 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
            }`}>
              {skill.icon ? (
                <img src={skill.icon} alt={skill.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <Sparkles className="w-7 h-7 text-teal-300" />
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white truncate">
                {skill.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`px-2.5 py-0.5 rounded-full border font-bold ${rarColor}`}>
                  {skill.rarity}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-slate-200 font-medium">
                  {skill.kind}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-slate-300">
                  {skill.element}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-teal-300 font-semibold">
                  Tier {skill.rankTier}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-300 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {ownerClass && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs">
            <img
              src={ownerClass.icon}
              alt=""
              className="w-7 h-7 rounded-full object-cover border border-white/15"
            />
            <span className="text-slate-300">
              Unlocks on <strong className="text-white">{ownerClass.name}</strong> (Rank {ownerClass.rank})
            </span>
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-[#080d18] p-4 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Effect Description
          </div>
          <p className="text-sm text-slate-100/90 leading-relaxed">{skill.description}</p>
        </div>

        <SkillRangeGrid skill={skill} />
      </div>
    </div>
  );
}

export function SkillsCompendiumPage({
  onNavigate,
}: {
  onNavigate?: (route: string, title?: string) => void;
}) {
  const [selectedClassId, setSelectedClassId] = useState<number>(GAME_CLASSES[0].id);
  const [modeTab, setModeTab] = useState<'browse' | 'classchange'>('browse');
  const [kindFilter, setKindFilter] = useState<'All' | SkillKind>('All');
  const [rarityFilter, setRarityFilter] = useState<'All' | SkillRarity>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAllClasses, setSearchAllClasses] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<CompendiumSkill | null>(null);

  const activeClass = useMemo(
    () => GAME_CLASSES.find((c) => c.id === selectedClassId) ?? GAME_CLASSES[0],
    [selectedClassId]
  );

  const classSkills = useMemo(
    () =>
      SKILLS_COMPENDIUM_ALL.filter((sk) => {
        const ownerId = SKILL_CLASS_ID_BY_SKILL_ID[extractNumericSkillId(sk.id)];
        return ownerId === selectedClassId;
      }),
    [selectedClassId]
  );

  const pool = searchAllClasses ? SKILLS_COMPENDIUM_ALL : classSkills;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pool.filter((sk) => {
      if (kindFilter !== 'All' && sk.kind !== kindFilter) return false;
      if (rarityFilter !== 'All' && sk.rarity !== rarityFilter) return false;
      if (q) {
        if (
          !sk.name.toLowerCase().includes(q) &&
          !sk.description.toLowerCase().includes(q) &&
          !sk.className.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [pool, kindFilter, rarityFilter, searchQuery]);

  const totalTechs = useMemo(
    () => SKILLS_COMPENDIUM_ALL.filter((s) => s.kind === 'Technique').length,
    []
  );

  const changeLineInfo =
    CLASS_CHANGE_INFO.lines.find((line) =>
      line.tiers.some(
        (t) =>
          t.name.toLowerCase() === activeClass.name.toLowerCase() ||
          activeClass.chain.some((c) => c.toLowerCase() === t.name.toLowerCase())
      )
    ) ?? CLASS_CHANGE_INFO.lines[0];

  const rarityRing = (r: SkillRarity) => {
    if (r === 'Legendary') return 'border-amber-400/55 shadow-amber-500/15 bg-gradient-to-b from-amber-400/12 to-[#0c1322]';
    if (r === 'Epic') return 'border-purple-400/55 shadow-purple-500/15 bg-gradient-to-b from-purple-500/12 to-[#0c1322]';
    return 'border-sky-400/55 shadow-sky-500/15 bg-gradient-to-b from-sky-500/12 to-[#0c1322]';
  };

  const rarityTag = (r: SkillRarity) => {
    if (r === 'Legendary') return 'text-amber-300';
    if (r === 'Epic') return 'text-purple-300';
    return 'text-sky-300';
  };

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header & Global Counters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-indigo-300">Game Data</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Skills Compendium
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            Every class skill tree, tier by tier. Select any class in the progression tree to browse its Techniques and Charms, inspect tactical AoE reach diagrams, or review Class Change requirements.
          </p>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
          {[
            { value: GAME_CLASSES.length, label: 'Classes', color: 'text-white' },
            { value: SKILLS_COMPENDIUM_ALL.length, label: 'Skills', color: 'text-teal-300' },
            { value: totalTechs, label: 'Techniques', color: 'text-emerald-300' },
            { value: SKILLS_COMPENDIUM_ALL.length - totalTechs, label: 'Charms', color: 'text-sky-300' },
          ].map((st) => (
            <div
              key={st.label}
              className="rounded-2xl border border-white/10 bg-[#0f172a] px-4 py-2.5 text-center"
            >
              <dd className={`font-display text-xl font-extrabold tabular-nums ${st.color}`}>
                {st.value}
              </dd>
              <dt className="text-[11px] text-slate-400">{st.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Main Split: Left Content + Right Sticky Class Tree Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17.5rem] gap-6 items-start">
        <div className="lg:order-2">
          <ClassTreeSidebar
            activeClassId={selectedClassId}
            onSelectClass={(id) => {
              setSelectedClassId(id);
              setSearchAllClasses(false);
            }}
          />
        </div>

        {/* Left Main Class Content */}
        <div className="min-w-0 space-y-5">
          <ClassBannerHeader
            gameClass={activeClass}
            onSelectClass={(id) => {
              setSelectedClassId(id);
              setSearchAllClasses(false);
            }}
            techCount={classSkills.filter((s) => s.kind === 'Technique').length}
            charmCount={classSkills.filter((s) => s.kind === 'Charm').length}
            actions={
              <div className="flex flex-wrap items-center gap-1.5">
                <div role="tablist" aria-label="Skills view" className="inline-flex p-1 rounded-xl border border-white/10 bg-[#080d18]">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modeTab === 'browse'}
                    onClick={() => setModeTab('browse')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      modeTab === 'browse'
                        ? 'bg-teal-400 text-[#06151c]'
                        : 'text-slate-300/80 hover:text-white'
                    }`}
                  >
                    Browse
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modeTab === 'classchange'}
                    onClick={() => setModeTab('classchange')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      modeTab === 'classchange'
                        ? 'bg-teal-400 text-[#06151c]'
                        : 'text-slate-300/80 hover:text-white'
                    }`}
                  >
                    Class Change
                  </button>
                </div>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/loadouts', 'Skill Loadouts')}
                    className="rounded-xl border border-teal-400/40 bg-teal-400/10 hover:bg-teal-400/20 px-3 py-1.5 text-xs font-bold text-teal-300 transition-colors"
                  >
                    Community Loadouts →
                  </button>
                )}
              </div>
            }
          />

          {modeTab === 'browse' ? (
            <div className="space-y-5">
              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      searchAllClasses
                        ? 'Search all 376 skills across every class…'
                        : `Search ${activeClass.name}'s skills…`
                    }
                    aria-label="Search skills"
                    className="w-full rounded-xl border border-white/12 bg-[#080d18] pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={searchAllClasses}
                    onChange={(e) => setSearchAllClasses(e.target.checked)}
                    className="rounded border-white/25 bg-[#080d18] accent-teal-400"
                  />
                  <span>Search all {SKILLS_COMPENDIUM_ALL.length} skills</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div role="group" aria-label="Skill type" className="flex flex-wrap items-center gap-1.5">
                  {[
                    { key: 'All' as const, label: 'All skills', count: pool.length, dot: '' },
                    {
                      key: 'Technique' as const,
                      label: 'Techniques',
                      count: pool.filter((s) => s.kind === 'Technique').length,
                      dot: 'bg-emerald-400',
                    },
                    {
                      key: 'Charm' as const,
                      label: 'Charms',
                      count: pool.filter((s) => s.kind === 'Charm').length,
                      dot: 'bg-sky-400',
                    },
                  ].map((pill) => (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setKindFilter(pill.key)}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        kindFilter === pill.key
                          ? 'bg-teal-400 text-[#06151c]'
                          : 'border border-white/10 bg-[#0f172a] text-slate-300/80 hover:text-white'
                      }`}
                    >
                      {pill.dot && <span className={`w-2 h-2 rounded-full ${pill.dot}`} />}
                      <span>{pill.label}</span>
                      <span className="opacity-70 tabular-nums">{pill.count}</span>
                    </button>
                  ))}
                </div>

                <div role="group" aria-label="Rarity filter" className="inline-flex p-1 rounded-xl border border-white/10 bg-[#0f172a]">
                  {(['All', 'Legendary', 'Epic', 'Rare'] as const).map((rar) => (
                    <button
                      key={rar}
                      type="button"
                      onClick={() => setRarityFilter(rar)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        rarityFilter === rar
                          ? 'bg-sky-400 text-[#06151c]'
                          : 'text-slate-300/80 hover:text-white'
                      }`}
                    >
                      {rar}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tier 1, Tier 2, Tier 3 Sections */}
              {filtered.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/15 bg-[#0f172a]/60 p-8 text-center text-sm text-slate-400">
                  No skills match these filters.
                </div>
              ) : (
                <div className="space-y-8">
                  {[1, 2, 3].map((tier) => {
                    const tierSkills = filtered.filter((s) => s.rankTier === tier);
                    if (tierSkills.length === 0) return null;
                    return (
                      <section key={tier} aria-label={`Tier ${tier}`} className="space-y-3">
                        <div className="flex items-center gap-2.5 border-b border-white/8 pb-2">
                          <Layers className="w-4 h-4 text-teal-400" />
                          <h3 className="font-display text-base font-bold text-white">
                            Tier {tier}
                          </h3>
                          <span className="text-xs text-slate-400 tabular-nums">
                            {tierSkills.length} {tierSkills.length === 1 ? 'skill' : 'skills'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {tierSkills.map((sk) => (
                            <button
                              key={sk.id}
                              type="button"
                              onClick={() => setSelectedSkill(sk)}
                              className={`text-left rounded-2xl border p-4 flex items-start gap-3.5 transition-all hover:scale-[1.01] hover:border-teal-400/60 shadow-lg ${rarityRing(
                                sk.rarity
                              )}`}
                            >
                              <div className={`w-14 h-14 rounded-2xl border-2 bg-[#070b14] p-1 shrink-0 flex items-center justify-center overflow-hidden ${
                                sk.rarity === 'Orange' || sk.rarity === 'Legendary'
                                  ? 'border-amber-400/80'
                                  : sk.rarity === 'Purple' || sk.rarity === 'Epic'
                                  ? 'border-purple-400/70'
                                  : 'border-sky-400/60'
                              }`}>
                                {sk.icon ? (
                                  <img
                                    src={sk.icon}
                                    alt={sk.name}
                                    className="w-full h-full object-cover rounded-xl"
                                  />
                                ) : (
                                  <Sparkles className="w-5 h-5 text-teal-300" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-display text-sm sm:text-base font-bold text-white truncate">
                                    {sk.name}
                                  </span>
                                  <span className={`text-[11px] font-bold shrink-0 ${rarityTag(sk.rarity)}`}>
                                    {sk.rarity}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300/75">
                                  <span
                                    className={`font-semibold ${
                                      sk.kind === 'Technique' ? 'text-emerald-300' : 'text-sky-300'
                                    }`}
                                  >
                                    {sk.kind}
                                  </span>
                                  <span>·</span>
                                  <span>{sk.element}</span>
                                  {searchAllClasses && (
                                    <>
                                      <span>·</span>
                                      <span className="text-teal-300">{sk.className}</span>
                                    </>
                                  )}
                                </div>
                                <p className="text-xs text-slate-200/80 leading-relaxed line-clamp-2">
                                  {sk.description}
                                </p>
                                <div className="text-[10px] font-semibold text-teal-300/85">
                                  View details &amp; AoE range →
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* CLASS CHANGE & EVOLUTION REQUIREMENTS TAB */
            <div className="space-y-6">
              {changeLineInfo && (
                <div className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-white">
                        {changeLineInfo.name} Line · Class Change &amp; Skill Conversion
                      </h3>
                      <p className="text-xs text-slate-300/75">
                        {CLASS_CHANGE_INFO.freeDays}-day free switch window · {CLASS_CHANGE_INFO.undoHours}h undo grace · {CLASS_CHANGE_INFO.plans} saved plans ({CLASS_CHANGE_INFO.shifter})
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {changeLineInfo.tiers.map((tierEntry) => {
                      const clsObj = GAME_CLASSES.find(
                        (c) => c.name.toLowerCase() === tierEntry.name.toLowerCase()
                      );
                      const isSelected = clsObj?.id === activeClass.id;
                      const skillCount = Object.values(tierEntry.groups).reduce(
                        (acc, arr) => acc + arr.length,
                        0
                      );
                      return (
                        <button
                          key={`${tierEntry.rank}-${tierEntry.name}`}
                          type="button"
                          onClick={() => clsObj && setSelectedClassId(clsObj.id)}
                          className={`text-left rounded-2xl border p-4 space-y-2 transition-colors ${
                            isSelected
                              ? 'border-teal-400 bg-teal-400/12'
                              : 'border-white/8 bg-[#080d18] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-teal-300">
                              Rank {tierEntry.rank}
                            </span>
                            {clsObj && (
                              <span className="text-[11px] text-slate-400">
                                T{clsObj.rank}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2.5">
                            {clsObj && (
                              <img
                                src={clsObj.icon}
                                alt={tierEntry.name}
                                className="w-9 h-9 rounded-full object-cover border border-white/15"
                              />
                            )}
                            <span className="font-display text-sm font-bold text-white">
                              {tierEntry.name}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300/75 leading-relaxed">
                            {skillCount} convertible Techniques &amp; Charms
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Recommended Iconic Skills for the Class */}
              <div className="rounded-3xl border border-white/10 bg-[#0f172a] p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-white">
                  Recommended Signature Kit for {activeClass.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: 'Core Techniques', ids: activeClass.recommendedActiveIds },
                    { label: 'Core Charms', ids: activeClass.recommendedCharmIds },
                  ].map((group) => (
                    <div key={group.label} className="space-y-2.5">
                      <p className="text-xs font-semibold text-slate-300/75">{group.label}</p>
                      <div className="space-y-2">
                        {group.ids.map((numId) => {
                          const sk = SKILLS_COMPENDIUM_ALL.find(
                            (s) => s.id === String(numId) || s.id === `sk-${numId}`
                          );
                          if (!sk) return null;
                          return (
                            <button
                              key={sk.id}
                              type="button"
                              onClick={() => setSelectedSkill(sk)}
                              className="w-full text-left rounded-2xl border border-white/8 bg-[#080d18] hover:border-teal-400/50 p-3 flex items-center gap-3 transition-colors"
                            >
                              {sk.icon && (
                                <img
                                  src={sk.icon}
                                  alt={sk.name}
                                  className="w-10 h-10 rounded-xl border border-white/20 object-cover bg-[#070b14] p-0.5 shrink-0"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-white truncate">{sk.name}</div>
                                <div className="text-[11px] text-slate-400">
                                  {sk.rarity} · {sk.element}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <SkillDetailModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
    </div>
  );
}
