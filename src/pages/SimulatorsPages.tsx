import { useState } from 'react';
import { Swords, Shield, Sparkles, Play, RotateCcw, Plus, Trash2 } from 'lucide-react';
import {
  SKILLS_COMPENDIUM_ALL,
  SkillBranch,
  SkillElement,
  SkillRarity,
} from '../data/skillsCompendiumData';
import {
  BOSS_PROFILES,
  ElementType,
  FighterClass,
  SimFighter,
  simulateBossFight,
  runArenaSimulation,
} from '../utils/battle';

export function SkillsPage() {
  const [selectedBranch, setSelectedBranch] = useState<'All' | SkillBranch>('All');
  const [selectedKind, setSelectedKind] = useState<'All' | 'Technique' | 'Charm'>('All');
  const [selectedRarity, setSelectedRarity] = useState<'All' | SkillRarity>('All');
  const [selectedElement, setSelectedElement] = useState<'All' | SkillElement>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const branches: ('All' | SkillBranch)[] = ['All', 'Warrior', 'Knight', 'Duelist', 'Mage', 'Sorcerer', 'Sage'];
  const elements: ('All' | SkillElement)[] = ['All', 'Fire', 'Water', 'Wind', 'Earth', 'Light', 'Dark', 'Physical'];

  const filtered = SKILLS_COMPENDIUM_ALL.filter((s) => {
    if (selectedBranch !== 'All' && s.branch !== selectedBranch) return false;
    if (selectedKind !== 'All' && s.kind !== selectedKind) return false;
    if (selectedRarity !== 'All' && s.rarity !== selectedRarity) return false;
    if (selectedElement !== 'All' && s.element !== selectedElement) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      if (
        !s.name.toLowerCase().includes(q) &&
        !s.className.toLowerCase().includes(q) &&
        !s.description.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const isFiltered =
    selectedBranch !== 'All' ||
    selectedKind !== 'All' ||
    selectedRarity !== 'All' ||
    selectedElement !== 'All' ||
    query.trim().length > 0;
  const visible = isFiltered || showAll ? filtered : filtered.slice(0, 60);

  const rarityStyle = (r: SkillRarity) => {
    if (r === 'Legendary') return 'bg-orange-500/20 text-orange-300 border-orange-400/35';
    if (r === 'Epic') return 'bg-purple-500/20 text-purple-300 border-purple-400/35';
    return 'bg-sky-500/20 text-sky-300 border-sky-400/35';
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-purple-300">Game Data · Prydwen Reference</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Skills Compendium
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Complete database of {SKILLS_COMPENDIUM_ALL.length} Techniques and Charms across Warrior, Knight, Duelist, Mage, Sorcerer, and Sage advancement lines.
          </p>
        </div>

        <input
          type="text"
          aria-label="Filter skills by name or effect"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills, class, or effect…"
          className="rounded-xl border border-white/12 bg-[#100a1b] px-4 py-2 text-xs text-white placeholder:text-purple-200/45 focus:outline-none focus:border-purple-400"
        />
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {branches.map((br) => (
              <button
                key={br}
                type="button"
                onClick={() => setSelectedBranch(br)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedBranch === br
                    ? 'bg-purple-500 text-white'
                    : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
                }`}
              >
                {br}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-1 rounded-xl border border-white/10 bg-[#1a1229]">
              {(['All', 'Technique', 'Charm'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedKind(k)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    selectedKind === k ? 'bg-amber-400 text-[#130b1f] font-bold' : 'text-purple-200/75'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <div className="inline-flex p-1 rounded-xl border border-white/10 bg-[#1a1229]">
              {(['All', 'Legendary', 'Epic', 'Rare'] as const).map((rar) => (
                <button
                  key={rar}
                  type="button"
                  onClick={() => setSelectedRarity(rar)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                    selectedRarity === rar ? 'bg-orange-400 text-[#130b1f] font-bold' : 'text-purple-200/75'
                  }`}
                >
                  {rar}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {elements.map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => setSelectedElement(el)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  selectedElement === el
                    ? 'border-amber-400 bg-amber-400/15 text-amber-200 font-semibold'
                    : 'border-white/10 bg-white/[0.03] text-purple-200/70 hover:text-white'
                }`}
              >
                {el}
              </button>
            ))}
          </div>
          <span className="text-xs text-purple-200/70 tabular-nums">
            Showing <strong className="text-white">{visible.length}</strong> of {filtered.length} matching skills
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((skill) => (
          <article
            key={skill.id}
            className="rounded-3xl border border-white/10 bg-[#1a1229] p-5 flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-2xl border border-white/10 bg-[#120c1d] flex items-center justify-center p-1 shrink-0">
              {skill.icon ? (
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <Sparkles className="w-5 h-5 text-purple-300" />
              )}
            </div>
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-white truncate">
                  {skill.name}
                </h2>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${rarityStyle(skill.rarity)}`}>
                  {skill.rarity}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-purple-200/70">
                <span className="text-amber-300 font-semibold">{skill.className}</span>
                <span>·</span>
                <span>T{skill.rankTier}</span>
                <span>·</span>
                <span>{skill.kind}</span>
                <span>·</span>
                <span>{skill.element}</span>
              </div>
              <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                {skill.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {!isFiltered && !showAll && filtered.length > visible.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] px-5 py-2.5 text-xs font-bold text-white transition-colors"
          >
            Show all {filtered.length} skills
          </button>
        </div>
      )}
    </div>
  );
}

const DEFAULT_PARTY: SimFighter[] = [
  { id: 'p1', name: 'Reina', fighterClass: 'Warrior', element: 'Terra', power: 54000, technique: 'Mountain Collapse', charm: 'Counter Blade' },
  { id: 'p2', name: 'Akane', fighterClass: 'Mage', element: 'Pyro', power: 62000, technique: 'Meteor Tempest', charm: 'Insightful Eye' },
  { id: 'p3', name: 'Molly', fighterClass: 'Ranger', element: 'Aero', power: 58000, technique: 'Gale Volley', charm: 'Blade of Lament' },
  { id: 'p4', name: 'Suimo', fighterClass: 'Priest', element: 'Light', power: 46000, technique: 'Radiant Ward', charm: 'Iron Fortress' },
];

export function BossSimulatorPage() {
  const [bossId, setBossId] = useState(BOSS_PROFILES[0].id);
  const [tier, setTier] = useState(3);
  const [party, setParty] = useState<SimFighter[]>(DEFAULT_PARTY);

  const result = simulateBossFight(bossId, tier, party);
  const activeBoss = BOSS_PROFILES.find((b) => b.id === bossId) ?? BOSS_PROFILES[0];

  const addMember = () => {
    if (party.length >= 6) return;
    setParty((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        name: `Hero ${prev.length + 1}`,
        fighterClass: 'Rogue',
        element: 'Shadow',
        power: 55000,
        technique: 'Shadow Step',
        charm: 'Blade of Lament',
      },
    ]);
  };

  const removeMember = (id: string) => {
    if (party.length <= 1) return;
    setParty((prev) => prev.filter((p) => p.id !== id));
  };

  const updateMember = (id: string, patch: Partial<SimFighter>) => {
    setParty((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-amber-300">Fight Lab · Planners</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
          <Swords className="w-7 h-7 text-amber-400" />
          <span>Boss Simulator</span>
        </h1>
        <p className="text-sm text-purple-100/75 max-w-2xl">
          Take a party of up to six into the Crucible of Hieromon: pick a boss and rank (T1–T8), inspect total DPS, and optimize Techniques and Charms.
        </p>
      </div>

      {/* Boss & Tier Controls */}
      <div className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap gap-2">
            {BOSS_PROFILES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBossId(b.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  bossId === b.id
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'border border-white/10 bg-white/[0.04] text-purple-100 hover:bg-white/[0.08]'
                }`}
              >
                {b.name} ({b.element})
              </button>
            ))}
          </div>
          <p className="text-xs text-purple-200/75">
            <span className="font-semibold text-white">{activeBoss.title}:</span> {activeBoss.mechanic}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-2">
          <span className="text-xs font-semibold text-purple-200/75 block">Crucible Tier</span>
          <div className="grid grid-cols-8 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`py-2 rounded-lg font-mono-tabular text-xs font-bold ${
                  tier === t
                    ? 'bg-rose-500 text-white'
                    : 'border border-white/10 bg-white/[0.04] text-purple-200/75 hover:text-white'
                }`}
              >
                T{t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Party Config */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-white">
              Party Squad ({party.length}/6)
            </h2>
            {party.length < 6 && (
              <button
                type="button"
                onClick={addMember}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3 py-1.5 text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Hero</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            {party.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-white/8 bg-[#120c1d] p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
              >
                <div className="sm:col-span-3">
                  <input
                    type="text"
                    aria-label="Hero name"
                    value={member.name}
                    onChange={(e) => updateMember(member.id, { name: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <select
                    aria-label="Hero class"
                    value={member.fighterClass}
                    onChange={(e) =>
                      updateMember(member.id, { fighterClass: e.target.value as FighterClass })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1a1229] px-2 py-1.5 text-xs text-purple-100"
                  >
                    {(['Warrior', 'Mage', 'Ranger', 'Priest', 'Rogue'] as FighterClass[]).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <select
                    aria-label="Hero element"
                    value={member.element}
                    onChange={(e) =>
                      updateMember(member.id, { element: e.target.value as ElementType })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#1a1229] px-2 py-1.5 text-xs text-purple-100"
                  >
                    {(['Pyro', 'Hydro', 'Aero', 'Terra', 'Light', 'Shadow'] as ElementType[]).map((el) => (
                      <option key={el} value={el}>{el}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="number"
                    aria-label="Hero combat power"
                    min={1000}
                    step={1000}
                    value={member.power}
                    onChange={(e) =>
                      updateMember(member.id, { power: Math.max(1000, Number(e.target.value) || 1000) })
                    }
                    className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono-tabular text-xs text-amber-300"
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    aria-label={`Remove ${member.name}`}
                    onClick={() => removeMember(member.id)}
                    disabled={party.length <= 1}
                    className="p-1.5 rounded-lg text-purple-300/60 hover:text-rose-400 disabled:opacity-30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simulation Report */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-purple-200/60">
                {result.bossName} · Tier {result.tier}
              </div>
              <div className="font-display text-2xl font-extrabold text-white tabular-nums mt-0.5">
                {result.totalDamage.toLocaleString()} DMG
              </div>
            </div>
            <div
              className={`px-3.5 py-2 rounded-2xl font-display text-xl font-extrabold ${
                result.cleared ? 'bg-emerald-400 text-[#0c2015]' : 'bg-rose-500 text-white'
              }`}
            >
              {result.grade}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
              <div className="text-purple-200/60">Boss Max HP</div>
              <div className="font-mono-tabular font-bold text-white mt-0.5">
                {result.bossMaxHp.toLocaleString()}
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
              <div className="text-purple-200/60">Estimated DPS</div>
              <div className="font-mono-tabular font-bold text-amber-300 mt-0.5">
                {result.dps.toLocaleString()} /s
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-purple-200/75">Damage Share</p>
            {result.partyBreakdown.map((b) => (
              <div key={b.name} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-white font-medium">
                    {b.name} <span className="text-purple-300/60">· {b.fighterClass}</span>
                  </span>
                  <span className="font-mono-tabular text-amber-300">{b.sharePct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${b.sharePct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-white/8">
            <p className="text-xs font-semibold text-purple-200/75">Combat Highlights</p>
            <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
              {result.log.slice(0, 8).map((entry, idx) => (
                <div key={idx} className="text-[11px] text-purple-100/80 flex justify-between gap-2">
                  <span className="truncate">
                    T{entry.turn}: <span className="text-white font-semibold">{entry.actor}</span> used {entry.action}
                  </span>
                  <span className={`font-mono-tabular shrink-0 ${entry.isCrit ? 'text-amber-300 font-bold' : 'text-purple-200/70'}`}>
                    {entry.damage.toLocaleString()}{entry.isCrit ? '!' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArenaSimulatorPage() {
  const [format, setFormat] = useState<'1v1' | '2v2' | '4v4'>('2v2');
  const [simCount, setSimCount] = useState(1000);
  const [seedOffset, setSeedOffset] = useState(0);

  const countPerTeam = format === '1v1' ? 1 : format === '2v2' ? 2 : 4;
  const teamA: SimFighter[] = DEFAULT_PARTY.slice(0, countPerTeam).map((f, i) => ({
    ...f,
    power: f.power + seedOffset * 500 * (i + 1),
  }));
  const baseTeamB: SimFighter[] = [
    { id: 'b1', name: 'Karlos', fighterClass: 'Rogue', element: 'Shadow', power: 58000, technique: 'Shadow Step', charm: 'Blade of Lament' },
    { id: 'b2', name: 'Hermes', fighterClass: 'Mage', element: 'Hydro', power: 59000, technique: 'Astral Nova', charm: 'Insightful Eye' },
    { id: 'b3', name: 'Vigard', fighterClass: 'Warrior', element: 'Terra', power: 53000, technique: 'Mountain Collapse', charm: 'Iron Fortress' },
    { id: 'b4', name: 'Suzu', fighterClass: 'Priest', element: 'Light', power: 47000, technique: 'Radiant Ward', charm: 'Counter Blade' },
  ];
  const teamB: SimFighter[] = baseTeamB.slice(0, countPerTeam);

  const summary = runArenaSimulation(teamA, teamB, simCount);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-rose-300">Fight Lab · Planners</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Shield className="w-7 h-7 text-rose-400" />
            <span>Arena Simulator</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Match two squads in 1v1, 2v2, or 4v4 and run up to 1,000 simulated bouts to calculate win probabilities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl border border-white/10 bg-[#1a1229]">
            {(['1v1', '2v2', '4v4'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                  format === fmt ? 'bg-rose-500 text-white' : 'text-purple-200/75'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSeedOffset((v) => (v + 1) % 6)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-4 py-2 text-xs font-bold"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Re-roll Matchup</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Blue Squad (Your Team)
              </h2>
              {teamA.map((f) => (
                <div key={f.id} className="rounded-xl border border-sky-400/20 bg-sky-500/5 p-3 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white">{f.name}</div>
                    <div className="text-purple-200/65">{f.fighterClass} · {f.element}</div>
                  </div>
                  <div className="font-mono-tabular font-semibold text-sky-300">
                    {f.power.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                Crimson Squad (Opponent)
              </h2>
              {teamB.map((f) => (
                <div key={f.id} className="rounded-xl border border-rose-400/20 bg-rose-500/5 p-3 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white">{f.name}</div>
                    <div className="text-purple-200/65">{f.fighterClass} · {f.element}</div>
                  </div>
                  <div className="font-mono-tabular font-semibold text-rose-300">
                    {f.power.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-[#120c1d] p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-purple-200/70">Simulation batch size</span>
              <span className="font-mono-tabular font-bold text-white">{simCount} fights</span>
            </div>
            <input
              aria-label="Number of simulated fights"
              type="range"
              min={10}
              max={1000}
              step={10}
              value={simCount}
              onChange={(e) => setSimCount(Number(e.target.value))}
              className="w-full accent-rose-400"
            />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Arena Odds</h2>
            <button
              type="button"
              onClick={() => setSeedOffset(0)}
              aria-label="Reset matchup"
              className="text-xs text-purple-200/60 hover:text-white inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-bold">
              <span className="text-sky-300">Blue {summary.teamAWinRate}%</span>
              <span className="text-rose-300">
                Crimson {(100 - summary.teamAWinRate).toFixed(1)}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-rose-500/60 overflow-hidden">
              <div
                className="h-full bg-sky-400 rounded-l-full transition-all"
                style={{ width: `${summary.teamAWinRate}%` }}
              />
            </div>
            <p className="text-xs text-purple-200/65 tabular-nums">
              {summary.teamAWins} wins vs {summary.teamBWins} losses across {summary.fightsRun} fights · Avg {summary.avgRounds} rounds
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 flex items-center justify-between">
            <span className="text-xs font-medium text-amber-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> Projected MVP
            </span>
            <span className="font-display text-sm font-bold text-white">{summary.mvpName}</span>
          </div>

          <ul className="space-y-2 text-xs text-purple-100/80 pt-1">
            {summary.sampleLog.map((line, i) => (
              <li key={i} className="rounded-xl border border-white/6 bg-white/[0.03] p-2.5">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
