import { useState } from 'react';
import { Search, Globe, Menu, Calendar, Clock } from 'lucide-react';
import { DailyResetInfo } from '../utils/timers';

interface TopBarProps {
  resetInfo: DailyResetInfo;
  liveEventsCount?: number;
  language: string;
  onChangeLanguage: (lang: string) => void;
  onOpenSearch: () => void;
  onNavigate: (route: string, title?: string) => void;
  onOpenMobileMenu: () => void;
}

const LANGUAGES = [
  { code: 'EN', label: 'English' },
  { code: 'JP', label: '日本語' },
  { code: 'KR', label: '한국어' },
  { code: 'ZH', label: '繁體中文' },
];

export function TopBar({
  resetInfo,
  language,
  onChangeLanguage,
  onOpenSearch,
  onNavigate,
  onOpenMobileMenu,
}: TopBarProps) {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <header className="sticky top-3 z-20 px-4 sm:px-6 lg:px-8 pt-3">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#171026]/85 backdrop-blur-xl px-3 py-2 shadow-xl shadow-black/25">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-purple-100 shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search the site"
            className="flex-1 min-w-0 flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#100a1b]/90 hover:border-amber-400/35 px-3.5 py-2 text-left transition-colors group"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Search className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-xs sm:text-sm text-purple-200/65 group-hover:text-purple-100 truncate">
                Search skills, relics, companions, pages…
              </span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-white/12 bg-white/5 font-mono text-[11px] text-purple-200/70 shrink-0">
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Daily reset countdown */}
          <a
            href="/calendar"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/calendar', 'Server Calendar');
            }}
            title="Daily reset at 7:00 AM Philippine Time (PHT)"
            aria-label={`Daily reset at 7:00 AM PHT in ${resetInfo.hours} hours and ${resetInfo.minutes} minutes. Open the calendar.`}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0"
          >
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-purple-200/70">Reset</span>
            <span className="font-mono-tabular font-semibold text-white">
              {resetInfo.hhmm}
              <span className="text-purple-300/60">{resetInfo.ss}</span>
            </span>
          </a>

          {/* Server Roadmap link */}
          <a
            href="/calendar"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/calendar', 'Server Calendar');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-purple-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Server Roadmap</span>
          </a>

          {/* Language selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-label={`Language: ${LANGUAGES.find((l) => l.code === language)?.label ?? 'English'}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-purple-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-purple-300/80" />
              <span>{language}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl border border-white/12 bg-[#1a1229] p-1 shadow-2xl z-40">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(l.code);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-left transition-colors ${
                      language === l.code
                        ? 'bg-amber-400/15 text-amber-300 font-semibold'
                        : 'text-purple-100/80 hover:bg-white/5'
                    }`}
                  >
                    <span>{l.label}</span>
                    <span className="font-mono text-[10px] opacity-70">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
