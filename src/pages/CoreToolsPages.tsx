import { useState, useRef } from 'react';
import {
  Check,
  Copy,
  Gift,
  Trophy,
  Gauge,
  ChevronDown,
  ChevronUp,
  Plus,
  Upload,
  Trash2,
  X,
} from 'lucide-react';
import { GiftCode } from '../data/gameData';
import {
  CLASS_LINE_COLORS,
  CLASS_LINE_LABELS,
  CLASS_REGIONS,
} from '../data/classRegionsData';
import { SEASONS, SeasonConfig, calculateXpPlan } from '../utils/xp';
import { CompassUserState } from '../utils/storage';
import { copyTextSafely } from '../utils/clipboard';
import {
  createGiftCodeEntry,
  mergeGiftCodes,
  parseUploadedGiftCodes,
} from '../utils/codes';
import {
  TIER_GRADES,
  TierGrade,
  computeCommunityTier,
} from '../utils/tierVoting';

export function CodesPage({
  codes,
  redeemedCodes,
  onToggleRedeemed,
  onAddCodes,
  onRemoveCode,
}: {
  codes: GiftCode[];
  redeemedCodes: string[];
  onToggleRedeemed: (code: string) => void;
  onAddCodes: (incoming: GiftCode[]) => void;
  onRemoveCode: (code: string) => void;
}) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'working' | 'expired'>('all');
  const [addOpen, setAddOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [rewardsInput, setRewardsInput] = useState('');
  const [statusInput, setStatusInput] = useState<'working' | 'expired'>('working');
  const [uploadError, setUploadError] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const copyCode = (code: string) => {
    copyTextSafely(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  const handleSubmitNewCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) {
      setUploadError('Please enter a gift code.');
      return;
    }
    const entry = createGiftCodeEntry({
      code: cleaned,
      rewards: rewardsInput,
      status: statusInput,
    });
    onAddCodes(mergeGiftCodes(codes, [entry]));
    setCodeInput('');
    setRewardsInput('');
    setStatusInput('working');
    setUploadError('');
    setUploadNotice(`Added ${entry.code}.`);
    setAddOpen(false);
    setTimeout(() => setUploadNotice(''), 2400);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseUploadedGiftCodes(text);
      if (parsed.length === 0) {
        setUploadError('No valid gift codes found in that file.');
        return;
      }
      onAddCodes(mergeGiftCodes(codes, parsed));
      setUploadError('');
      setUploadNotice(`Uploaded ${parsed.length} gift code${parsed.length === 1 ? '' : 's'} from ${file.name}.`);
      setAddOpen(false);
      setTimeout(() => setUploadNotice(''), 2800);
    } catch {
      setUploadError('Could not read the uploaded file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const filtered = codes.filter((c) => (filter === 'all' ? true : c.status === filter));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-orange-300">Events & Servers</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Gift Codes
          </h1>
          <p className="text-sm text-purple-100/75 max-w-xl">
            Upload new redemption codes manually or from a file, track rewards, and mark codes you have already claimed.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setAddOpen((v) => !v);
              setUploadError('');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-4 py-2 text-xs font-bold transition-colors shadow-lg shadow-amber-500/15"
          >
            {addOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{addOpen ? 'Close' : 'Add code'}</span>
          </button>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#1a1229]">
            {(['all', 'working', 'expired'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  filter === tab
                    ? 'bg-amber-400 text-[#130b1f]'
                    : 'text-purple-200/75 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {uploadNotice && (
        <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-3 text-xs font-semibold text-emerald-200 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{uploadNotice}</span>
        </div>
      )}

      {addOpen && (
        <section
          aria-label="Upload new gift code"
          className="rounded-3xl border border-amber-400/30 bg-[#1a1229] p-6 space-y-5 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white">Upload New Gift Code</h2>
              <p className="text-xs text-purple-200/70 mt-0.5">
                Enter a new gift code below or upload a .txt, .csv, or .json list.
              </p>
            </div>
            <div>
              <input
                ref={fileInputRef}
                id="gift-code-file-upload"
                type="file"
                accept=".txt,.csv,.json,text/plain,application/json"
                onChange={handleFileUpload}
                className="sr-only"
              />
              <label
                htmlFor="gift-code-file-upload"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] px-3.5 py-2 text-xs font-semibold text-purple-100 cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-amber-300" />
                <span>Upload from file</span>
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmitNewCode} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4 space-y-1.5">
              <label htmlFor="new-gift-code" className="block text-xs font-medium text-purple-200/80">
                Gift code
              </label>
              <input
                id="new-gift-code"
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="e.g. MANILA7AM"
                required
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2.5 font-mono-tabular text-sm text-white placeholder:text-purple-200/35 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="md:col-span-5 space-y-1.5">
              <label htmlFor="new-gift-rewards" className="block text-xs font-medium text-purple-200/80">
                Rewards
              </label>
              <input
                id="new-gift-rewards"
                type="text"
                value={rewardsInput}
                onChange={(e) => setRewardsInput(e.target.value)}
                placeholder="e.g. Dawnium x500, Summon Ticket x5"
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-200/35 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <div className="flex-1 space-y-1.5">
                <label htmlFor="new-gift-status" className="block text-xs font-medium text-purple-200/80">
                  Status
                </label>
                <select
                  id="new-gift-status"
                  value={statusInput}
                  onChange={(e) => setStatusInput(e.target.value as 'working' | 'expired')}
                  className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3 py-2.5 text-sm text-white"
                >
                  <option value="working" className="bg-[#1a1229]">Working</option>
                  <option value="expired" className="bg-[#1a1229]">Expired</option>
                </select>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-4 py-2.5 text-xs font-bold transition-colors shrink-0"
              >
                Upload code
              </button>
            </div>
          </form>

          {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
        </section>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-[#1a1229]/60 p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center mx-auto">
            <Gift className="w-6 h-6 text-amber-300" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-white">
              {codes.length === 0 ? 'No gift codes added yet' : `No ${filter} gift codes`}
            </h2>
            <p className="text-xs text-purple-200/70 max-w-md mx-auto">
              {codes.length === 0
                ? 'Click "Add code" above to upload your first redemption code or import a file.'
                : 'Switch tabs or click "Add code" to upload a new code.'}
            </p>
          </div>
          {!addOpen && (
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-4 py-2 text-xs font-bold transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add code</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isRedeemed = redeemedCodes.includes(item.code);
            const isCopied = copiedCode === item.code;
            return (
              <div
                key={item.code}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  item.status === 'expired'
                    ? 'border-white/6 bg-[#160f23]/60 opacity-65'
                    : isRedeemed
                    ? 'border-emerald-400/30 bg-emerald-500/5'
                    : 'border-white/10 bg-[#1a1229]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Gift className="w-4 h-4 text-amber-400" />
                      <span className="font-mono-tabular text-lg font-bold text-white">
                        {item.code}
                      </span>
                    </div>
                    <p className="text-xs text-purple-200/75 mt-2">{item.rewards}</p>
                    <p className="text-[11px] text-purple-300/45 mt-1">Added {item.addedDate}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        item.status === 'working'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-white/10 text-purple-300/60'
                      }`}
                    >
                      {item.status === 'working' ? 'Working' : 'Expired'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveCode(item.code)}
                      aria-label={`Remove ${item.code}`}
                      className="p-1.5 rounded-lg text-purple-300/50 hover:text-rose-300 hover:bg-white/5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/8">
                  <button
                    type="button"
                    onClick={() => onToggleRedeemed(item.code)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isRedeemed ? 'text-emerald-300' : 'text-purple-200/70 hover:text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isRedeemed ? 'Redeemed' : 'Mark redeemed'}</span>
                  </button>

                  {item.status === 'working' && (
                    <button
                      type="button"
                      onClick={() => copyCode(item.code)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3.5 py-1.5 text-xs font-bold transition-colors"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy code'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-2xl border border-white/10 bg-[#1a1229] p-5 text-xs text-purple-200/75 space-y-1.5">
        <p className="font-semibold text-white">How to redeem in Sword x Staff</p>
        <p>Open Settings → Account → Gift Code in the top-left profile menu, paste any working code above, and claim rewards from your in-game Mailbox.</p>
      </div>
    </div>
  );
}

export function ClassTierListPage({
  userVotes,
  onVoteClass,
}: {
  userVotes: CompassUserState['classVotes'];
  onVoteClass: (classId: string, tier: TierGrade) => void;
}) {
  const [mode, setMode] = useState<'pve' | 'pvp' | 'boss'>('pve');
  const [regionFilter, setRegionFilter] = useState<string>('all');

  const tierStyle = (t: string | null) => {
    if (t === 'S+') return 'bg-amber-400 text-[#130b1f]';
    if (t === 'S') return 'bg-rose-500 text-white';
    if (t === 'A') return 'bg-purple-500 text-white';
    if (t === 'B') return 'bg-sky-500 text-white';
    if (t === 'C') return 'bg-slate-600 text-white';
    return 'border border-white/15 bg-white/[0.04] text-purple-200/60';
  };

  const allClasses = CLASS_REGIONS.flatMap((r) => r.classes);
  const votedInMode = allClasses.filter((cls) =>
    Boolean(userVotes[`cls-${cls.siteClassId}-${mode}`])
  ).length;
  const visibleRegions =
    regionFilter === 'all'
      ? CLASS_REGIONS
      : CLASS_REGIONS.filter((r) => r.id === regionFilter);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-rose-300">Rankings &amp; Builds</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Trophy className="w-7 h-7 text-rose-400" />
            <span>Class Tier List</span>
          </h1>
          <p className="text-sm text-purple-100/75 max-w-2xl">
            Every class from T1 Verdantglade to T8 Aeperis starts unranked. Review the region progression summary at the top, then cast your votes below across PvE, Arena PvP, and Crucible Bossing.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#1a1229] shrink-0">
          {[
            { id: 'pve', label: 'PvE Progression' },
            { id: 'pvp', label: 'Arena PvP' },
            { id: 'boss', label: 'Crucible Boss' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id as 'pve' | 'pvp' | 'boss')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === m.id
                  ? 'bg-rose-500 text-white'
                  : 'text-purple-200/75 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* TOP REGION SUMMARY (BEFORE VOTING) */}
      <section
        aria-label="Class Tiers by Region Summary"
        className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Class Tiers by Region Summary (T1 – T8)
            </h2>
            <p className="text-xs text-purple-200/70">
              Overview of all {allClasses.length} advancements from T1 Verdantglade through T8 Aeperis. Click a region chip to focus voting below.
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-amber-300 font-semibold">
            {votedInMode} / {allClasses.length} voted in {mode.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CLASS_REGIONS.map((reg) => {
            const active = regionFilter === reg.id;
            return (
              <div
                key={reg.id}
                className={`rounded-2xl border p-3.5 space-y-2.5 transition-colors ${
                  active
                    ? 'border-rose-400/55 bg-rose-500/10'
                    : 'border-white/8 bg-[#120c1d]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setRegionFilter(active ? 'all' : reg.id)}
                  className="w-full text-left flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-rose-500/20 border border-rose-400/35 px-2 py-0.5 font-mono-tabular text-[10px] font-extrabold text-rose-200">
                        {reg.label}
                      </span>
                      <span className="font-display text-sm font-bold text-white">
                        {reg.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-purple-200/60 mt-0.5">{reg.subtitle}</p>
                  </div>
                </button>

                <div className="flex flex-wrap gap-1.5">
                  {reg.classes.map((cls) => {
                    const voteKey = `cls-${cls.siteClassId}-${mode}`;
                    const consensus = computeCommunityTier(voteKey, userVotes);
                    return (
                      <div
                        key={cls.siteClassId}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1229] px-2 py-1 text-[11px]"
                      >
                        <img
                          src={cls.icon}
                          alt={cls.name}
                          className="w-5 h-5 rounded-md object-cover shrink-0"
                        />
                        <span className="font-medium text-purple-100">{cls.name}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded-sm font-display text-[10px] font-bold ${tierStyle(
                            consensus.grade
                          )}`}
                        >
                          {consensus.grade ?? '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Region Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Region filter">
          <button
            type="button"
            onClick={() => setRegionFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              regionFilter === 'all'
                ? 'bg-rose-500 text-white'
                : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
            }`}
          >
            All Regions (T1–T8)
          </button>
          {CLASS_REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setRegionFilter(reg.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                regionFilter === reg.id
                  ? 'bg-rose-500 text-white'
                  : 'border border-white/10 bg-[#1a1229] text-purple-200/80 hover:text-white'
              }`}
            >
              {reg.label} {reg.name}
            </button>
          ))}
        </div>
        <span className="text-xs text-purple-300/65">
          All classes start Unranked (—) · Click a grade again to clear your vote
        </span>
      </div>

      {/* Segregated Voting by Region (T1..T8) */}
      <div className="space-y-8">
        {visibleRegions.map((reg) => (
          <section key={reg.id} aria-label={`${reg.label} ${reg.name} Voting`} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-rose-500/20 border border-rose-400/35 px-2.5 py-1 font-mono-tabular text-xs font-extrabold text-rose-200">
                  {reg.label}
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">{reg.name}</h2>
                {reg.upcoming && (
                  <span className="rounded-md border border-amber-400/35 bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    Upcoming Tier
                  </span>
                )}
              </div>
              <span className="text-xs text-purple-200/65">{reg.subtitle}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {reg.classes.map((cls) => {
                const voteKey = `cls-${cls.siteClassId}-${mode}`;
                const consensus = computeCommunityTier(voteKey, userVotes);
                const myVote = userVotes[voteKey];

                return (
                  <div
                    key={cls.siteClassId}
                    className="rounded-2xl border border-white/10 bg-[#1a1229] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        aria-label={`${cls.name} community tier: ${consensus.grade ?? 'Unranked'}`}
                        className={`w-11 h-11 rounded-xl flex items-center justify-center font-display text-base font-extrabold shrink-0 ${tierStyle(
                          consensus.grade
                        )}`}
                      >
                        {consensus.grade ?? '—'}
                      </div>
                      <img
                        src={cls.icon}
                        alt={cls.name}
                        className="w-11 h-11 rounded-xl object-cover border border-white/10 bg-[#120c1d] shrink-0"
                      />
                      <div className="min-w-0 space-y-1">
                        <h3 className="font-display text-base font-bold text-white truncate">
                          {cls.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${
                              CLASS_LINE_COLORS[cls.line]
                            }`}
                          >
                            {CLASS_LINE_LABELS[cls.line]}
                          </span>
                          <span className="text-[11px] text-purple-200/60">
                            {consensus.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {TIER_GRADES.map((g) => {
                        const active = myVote === g;
                        return (
                          <button
                            key={g}
                            type="button"
                            aria-label={`Vote ${cls.name} ${g}`}
                            aria-pressed={active}
                            onClick={() => onVoteClass(voteKey, g)}
                            className={`w-8 h-8 rounded-xl font-display text-xs font-bold border transition-all ${
                              active
                                ? `${tierStyle(g)} border-white shadow-md scale-105`
                                : 'border-white/10 bg-white/[0.04] text-purple-200/75 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function XpCalculatorPage() {
  const [seasonId, setSeasonId] = useState<SeasonConfig['id']>('S1');
  const [currentLevel, setCurrentLevel] = useState(50);
  const [targetLevel, setTargetLevel] = useState(100);
  const [earnedTowardNext, setEarnedTowardNext] = useState(0);
  const [xpPerHour, setXpPerHour] = useState(0);
  const [showTable, setShowTable] = useState(false);

  const plan = calculateXpPlan({
    seasonId,
    currentLevel,
    targetLevel,
    earnedTowardNext,
    xpPerHour,
  });

  const maxChartXp = Math.max(1, ...plan.chartPoints.map((p) => p.xp));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-lime-300">Planners</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
          <Gauge className="w-7 h-7 text-lime-400" />
          <span>Levels & Pace (XP Calculator)</span>
        </h1>
        <p className="text-sm text-purple-100/75 max-w-2xl">
          Calculate the exact XP and hours needed to reach your target level in any season, including Season Levels past the cap.
        </p>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-purple-200/80 block">Season</span>
            <div role="group" aria-label="Season" className="grid grid-cols-6 gap-1.5">
              {SEASONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={seasonId === s.id}
                  onClick={() => {
                    setSeasonId(s.id);
                    if (targetLevel > s.maxLevel) setTargetLevel(s.maxLevel);
                    if (currentLevel >= s.maxLevel) setCurrentLevel(s.maxLevel - 10);
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                    seasonId === s.id
                      ? 'bg-lime-400 text-[#0d1c0a]'
                      : 'border border-white/10 bg-white/[0.04] text-purple-200 hover:text-white'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>
            <p className="text-xs text-purple-200/70">
              {plan.season.name} · {plan.season.subtitle}{' '}
              <span className="text-lime-300">({plan.season.tierLabel})</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="xp-current-lvl" className="text-xs font-medium text-purple-200/80 block">
                Current level
              </label>
              <input
                id="xp-current-lvl"
                type="number"
                min={1}
                max={plan.season.maxLevel - 1}
                value={currentLevel}
                onChange={(e) => setCurrentLevel(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2 font-mono-tabular text-sm text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="xp-target-lvl" className="text-xs font-medium text-purple-200/80 block">
                Target level
              </label>
              <input
                id="xp-target-lvl"
                type="number"
                min={2}
                max={plan.season.maxLevel}
                value={targetLevel}
                onChange={(e) => setTargetLevel(Math.min(plan.season.maxLevel, Number(e.target.value) || 2))}
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2 font-mono-tabular text-sm text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-4">
              <input
                aria-label="Current level slider"
                type="range"
                min={1}
                max={plan.season.maxLevel - 1}
                value={plan.currentLevel}
                onChange={(e) => setCurrentLevel(Number(e.target.value))}
                className="accent-lime-400"
              />
              <input
                aria-label="Target level slider"
                type="range"
                min={2}
                max={plan.season.maxLevel}
                value={plan.targetLevel}
                onChange={(e) => setTargetLevel(Number(e.target.value))}
                className="accent-amber-400"
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono-tabular text-purple-200/55">
              <span>Lv 1</span>
              <span>Cap {plan.season.capLevel}</span>
              <span>Lv {plan.season.maxLevel}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="xp-earned" className="text-xs font-medium text-purple-200/80 block">
                XP already earned toward next level
              </label>
              <input
                id="xp-earned"
                type="number"
                min={0}
                value={earnedTowardNext}
                onChange={(e) => setEarnedTowardNext(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2 font-mono-tabular text-sm text-white"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="xp-rate" className="text-xs font-medium text-purple-200/80 block">
                XP per hour (optional)
              </label>
              <input
                id="xp-rate"
                type="number"
                min={0}
                placeholder="e.g. 500000"
                value={xpPerHour}
                onChange={(e) => setXpPerHour(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#100a1b] px-3.5 py-2 font-mono-tabular text-sm text-white"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-6">
          <div className="rounded-2xl border border-lime-400/25 bg-lime-400/10 p-5 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-lime-300">XP still needed</div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums mt-1">
                {plan.xpStillNeeded.toLocaleString()}
              </div>
            </div>
            <div className="font-mono-tabular text-xs font-bold text-lime-200 bg-black/30 px-3 py-1.5 rounded-xl">
              Lv {plan.currentLevel} → {plan.targetLevel}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
              <div className="text-[11px] text-purple-200/60">To next level</div>
              <div className="font-mono-tabular text-sm sm:text-base font-bold text-white mt-1">
                {plan.xpToNextLevel.toLocaleString()}
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
              <div className="text-[11px] text-purple-200/60">Levels to gain</div>
              <div className="font-mono-tabular text-sm sm:text-base font-bold text-white mt-1">
                {plan.levelsToGain}
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
              <div className="text-[11px] text-purple-200/60">Time at your rate</div>
              <div className="font-mono-tabular text-sm sm:text-base font-bold text-amber-300 mt-1">
                {plan.timeFormatted}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-purple-200/75">Along the way</p>
            <ul className="divide-y divide-white/6">
              {plan.milestones.map((m) => (
                <li key={m.level} className="flex items-center justify-between py-2 text-xs">
                  <span className="font-semibold text-white">
                    Lv {m.level}{' '}
                    {m.isTarget && (
                      <span className="ml-1.5 text-[10px] font-bold text-lime-300">Target</span>
                    )}
                  </span>
                  <span className="font-mono-tabular text-purple-100/80">
                    {m.xpFromStart.toLocaleString()} XP
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive XP per Level Chart */}
      <div className="rounded-3xl border border-white/10 bg-[#1a1229] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-white">
              XP per level · {plan.season.name}
            </h2>
            <p className="text-xs text-purple-200/65">
              Click any bar to set that level as your target.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-lime-300">
              <span className="w-2.5 h-2.5 rounded-xs bg-lime-400" /> Your climb
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-400/70" /> Season Levels
            </span>
          </div>
        </div>

        <div className="h-44 flex items-end gap-[3px] pt-4">
          {plan.chartPoints.map((pt) => {
            const pct = Math.max(4, Math.round((pt.xp / maxChartXp) * 100));
            return (
              <button
                key={pt.level}
                type="button"
                title={`Lv ${pt.level}: ${pt.xp.toLocaleString()} XP`}
                aria-label={`Set target level to ${pt.level}`}
                onClick={() => setTargetLevel(Math.max(plan.currentLevel + 1, pt.level))}
                style={{ height: `${pct}%` }}
                className={`flex-1 rounded-t-sm transition-opacity hover:opacity-100 ${
                  pt.isInClimb
                    ? 'bg-lime-400 opacity-95'
                    : pt.isSeasonLevel
                    ? 'bg-amber-400/45 opacity-75'
                    : 'bg-purple-400/35 opacity-60'
                }`}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[11px] font-mono-tabular text-purple-200/55">
          <span>Lv 2</span>
          <span>Cap Lv {plan.season.capLevel}</span>
          <span>Lv {plan.season.maxLevel}</span>
        </div>

        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
        >
          <span>{showTable ? 'Hide milestone table' : `Show ${plan.season.name} XP milestones`}</span>
          {showTable ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showTable && (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 pt-2">
            {plan.chartPoints.slice(0, 24).map((pt) => (
              <div
                key={pt.level}
                className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-xs flex justify-between font-mono-tabular"
              >
                <span className="text-purple-200/70">Lv {pt.level}</span>
                <span className="text-white font-semibold">{pt.xp.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
