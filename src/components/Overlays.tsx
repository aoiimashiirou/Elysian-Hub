import { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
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
      aria-label="Search Elysian Hub"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
    >
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/12 bg-[#0f172a] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-teal-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, relics, companions, pages…"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-white/5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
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
                  <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-teal-300">
                    <span className="truncate">{item.title}</span>
                    <span className="text-[11px] font-normal text-slate-400 shrink-0">
                      · {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{item.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-300 shrink-0" />
              </button>
            ))
          )}
        </div>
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
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        setError('Backup must be a valid JSON object.');
        return;
      }
      const p = parsed as Record<string, unknown>;
      onReplaceState({
        ...DEFAULT_USER_STATE,
        serverLaunchDate: typeof p.serverLaunchDate === 'string' ? p.serverLaunchDate : '',
        selectedNexusServer: typeof p.selectedNexusServer === 'string' ? p.selectedNexusServer : '',
        giftCodes: Array.isArray(p.giftCodes) ? (p.giftCodes as CompassUserState['giftCodes']) : [],
        redeemedCodes: Array.isArray(p.redeemedCodes) ? (p.redeemedCodes as string[]) : [],
        classVotes:
          p.classVotes && typeof p.classVotes === 'object' && !Array.isArray(p.classVotes)
            ? (p.classVotes as CompassUserState['classVotes'])
            : {},
        fantomonVotes:
          p.fantomonVotes && typeof p.fantomonVotes === 'object' && !Array.isArray(p.fantomonVotes)
            ? (p.fantomonVotes as CompassUserState['fantomonVotes'])
            : {},
        collectedRelics: Array.isArray(p.collectedRelics) ? (p.collectedRelics as string[]) : [],
        foundMapPins: Array.isArray(p.foundMapPins) ? (p.foundMapPins as string[]) : [],
        recentPages: Array.isArray(p.recentPages)
          ? (p.recentPages as CompassUserState['recentPages'])
          : DEFAULT_USER_STATE.recentPages,
        claimedGiftDays: Array.isArray(p.claimedGiftDays) ? (p.claimedGiftDays as number[]) : [],
        seasonEndTicks: Array.isArray(p.seasonEndTicks) ? (p.seasonEndTicks as string[]) : [],
        seasonEndTier:
          typeof p.seasonEndTier === 'string' ? (p.seasonEndTier as CompassUserState['seasonEndTier']) : null,
        communityLoadouts: Array.isArray(p.communityLoadouts)
          ? (p.communityLoadouts as CompassUserState['communityLoadouts'])
          : [],
        upvotedLoadoutIds: Array.isArray(p.upvotedLoadoutIds) ? (p.upvotedLoadoutIds as string[]) : [],
        savedLoadoutIds: Array.isArray(p.savedLoadoutIds) ? (p.savedLoadoutIds as string[]) : [],
      });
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
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/12 bg-[#0f172a] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">Saved Elysian Hub Data</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close data modal"
            className="p-1.5 rounded-lg text-slate-300/75 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-slate-300/75">
          Your server launch date, gift codes, class & Fantomon votes, relic collection, and preferences are stored in this browser.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#06151c] text-xs font-semibold"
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
          <label htmlFor="import-json" className="block text-xs font-medium text-slate-200">
            Restore from JSON backup
          </label>
          <textarea
            id="import-json"
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste exported JSON here…"
            className="w-full rounded-xl border border-white/12 bg-[#070b14] p-3 font-mono text-xs text-slate-100 focus:outline-none focus:border-teal-400"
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
