import { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Gift,
  Check,
  Download,
  Upload,
  RotateCcw,
} from 'lucide-react';
import { SEARCH_INDEX } from '../data/gameData';
import { searchDirectory } from '../utils/search';
import { CompassUserState, DEFAULT_USER_STATE } from '../utils/storage';
import { copyTextSafely } from '../utils/clipboard';

export function SearchModal({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: string, title?: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const results = searchDirectory(query, SEARCH_INDEX, 10);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Sword x Staff Compass"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
    >
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/12 bg-[#191128] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, relics, companions, pages…"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-purple-200/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-purple-200/60 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-white/5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-purple-200/60">
              No matching pages, skills, companions, or relics found for "{query}".
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.route, item.title);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-4 px-3.5 py-3 rounded-xl hover:bg-white/[0.06] text-left transition-colors group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-amber-300">
                    <span className="truncate">{item.title}</span>
                    <span className="text-[11px] font-normal text-purple-300/60 shrink-0">
                      · {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-purple-200/60 truncate mt-0.5">{item.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-purple-300/40 group-hover:text-amber-300 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}


const ADVENT_REWARDS = [
  'Snowfall Crown',
  'Whitebark Blade Look',
  'Holly Ribbon Wings',
  '250 Dawnium',
  'Winter Velvet Coat',
  'Frost Starlight Aura',
  'Gingerbread Companion Gift',
  'Celestial Compass Halo',
];

export function DailyGiftModal({
  open,
  onClose,
  claimedDays,
  onClaimDay,
}: {
  open: boolean;
  onClose: () => void;
  claimedDays: number[];
  onClaimDay: (day: number) => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Daily gift advent calendar"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-amber-400/25 bg-[#181027] p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Gift className="w-5 h-5 text-amber-400" />
              <span>Winter Advent Gift</span>
            </h2>
            <p className="text-xs text-purple-200/70 mt-1">
              Open a door to unlock Dawnium tokens and seasonal Advent supplies locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close daily gift"
            className="p-1.5 rounded-lg text-purple-200/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {ADVENT_REWARDS.map((reward, i) => {
            const day = i + 1;
            const claimed = claimedDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => onClaimDay(day)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  claimed
                    ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200'
                    : 'border-white/10 bg-white/[0.04] hover:border-amber-400/50 hover:bg-amber-400/10 text-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-tabular mb-1.5">
                  <span className="text-amber-300 font-semibold">Door {day}</span>
                  {claimed && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <p className="text-[11px] leading-snug text-purple-100/85">{reward}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FeedbackModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setNote('');
      onClose();
    }, 1200);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Send feedback" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/12 bg-[#191128] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">Send feedback</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback"
            className="p-1.5 rounded-lg text-purple-200/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {submitted ? (
          <div className="py-6 text-center space-y-2">
            <Check className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm font-medium text-white">Feedback logged. Thank you for helping keep Compass accurate!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-xs text-purple-200/70">
              Spot a skill multiplier change, expired gift code, or broken chest pin? Tell us below.
            </p>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              required
              placeholder="Describe the correction or suggestion…"
              className="w-full rounded-xl border border-white/12 bg-[#100a1b] p-3 text-sm text-white placeholder:text-purple-200/40 focus:outline-none focus:border-amber-400"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-white/10 text-xs font-medium text-purple-200 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] text-xs font-semibold"
              >
                Submit note
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function DataModal({
  open,
  onClose,
  state,
  onReplaceState,
}: {
  open: boolean;
  onClose: () => void;
  state: CompassUserState;
  onReplaceState: (next: CompassUserState) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const json = JSON.stringify(state, null, 2);

  const handleCopy = () => {
    copyTextSafely(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText);
      onReplaceState({ ...DEFAULT_USER_STATE, ...parsed });
      setImportText('');
      setError('');
      onClose();
    } catch {
      setError('Invalid JSON backup format.');
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Manage local save data" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/12 bg-[#191128] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">Saved Compass Data</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close data modal"
            className="p-1.5 rounded-lg text-purple-200/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-purple-200/70">
          Your server launch date, gift codes, class & Fantomon votes, relic collection, and map checklist are stored in this browser.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] text-xs font-semibold"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied JSON' : 'Copy backup JSON'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onReplaceState(DEFAULT_USER_STATE);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-500/35 text-rose-300 hover:bg-rose-500/10 text-xs font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset progress</span>
          </button>
        </div>

        <div className="space-y-2">
          <label htmlFor="import-json" className="block text-xs font-medium text-purple-200/80">
            Restore from JSON backup
          </label>
          <textarea
            id="import-json"
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste exported JSON here…"
            className="w-full rounded-xl border border-white/12 bg-[#100a1b] p-3 font-mono text-xs text-purple-100 focus:outline-none focus:border-amber-400"
          />
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            type="button"
            onClick={handleImport}
            disabled={!importText.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/12 bg-white/5 hover:bg-white/10 disabled:opacity-40 text-xs font-medium text-white"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
}
