import { useState } from 'react';
import {
  Map,
  Calendar,
  Trophy,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
  X,
} from 'lucide-react';
import { CompassMark } from './CompassMark';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string, title?: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  recentPages: { title: string; route: string }[];
  onOpenData: () => void;
}

const NAV_GROUPS = [
  {
    id: 'base',
    label: 'Base camp',
    icon: Map,
    badgeBg: 'bg-teal-400 text-[#06151c]',
    dotColor: '',
    items: [
      { label: 'Home', route: '/' },
      { label: 'Am I on right track?', route: '/on-track' },
    ],
  },
  {
    id: 'events',
    label: 'Events & Servers',
    icon: Calendar,
    badgeBg: 'bg-sky-400 text-[#06151c]',
    dotColor: 'bg-sky-400',
    items: [
      { label: 'Server Calendar', route: '/calendar' },
      { label: 'Before the Season Ends', route: '/season-end' },
      { label: 'Guides', route: '/guides' },
      { label: 'Gift Codes', route: '/codes' },
    ],
  },
  {
    id: 'rankings',
    label: 'Rankings & Builds',
    icon: Trophy,
    badgeBg: 'bg-rose-500 text-white',
    dotColor: 'bg-rose-400',
    items: [
      { label: 'Class Tier List', route: '/class-tier-list' },
      { label: 'Fantomon Tiers', route: '/fantomon-tier-list' },
      { label: 'Skill Loadouts', route: '/loadouts' },
    ],
  },
  {
    id: 'planners',
    label: 'Planners',
    icon: Sparkles,
    badgeBg: 'bg-emerald-400 text-[#06151c]',
    dotColor: 'bg-emerald-400',
    items: [
      { label: 'Levels & Pace (XP)', route: '/xp-calculator' },
      { label: 'Primostar Calculator', route: '/primostar-calculator' },
      { label: 'Primostar Planner', route: '/primostar-planner' },
      { label: 'Dungeons & Challenges', route: '/dungeons' },
      { label: 'Treasure Hunt', route: '/treasure-hunt' },
      { label: 'Spending · Item Values', route: '/item-values' },
      { label: 'Spending · Top-Up Rewards', route: '/top-up-rewards' },
      { label: 'Cart Upgrades', route: '/cart' },
    ],
  },
  {
    id: 'gamedata',
    label: 'Game Data',
    icon: BookOpen,
    badgeBg: 'bg-indigo-500 text-white',
    dotColor: 'bg-indigo-400',
    items: [
      { label: 'Skills Compendium', route: '/skills' },
      { label: 'Companion Codex', route: '/companions' },
      { label: 'Relic Hub', route: '/relics' },
      { label: 'Fantomons', route: '/fantomons' },
      { label: 'Gems', route: '/gems' },
      { label: 'Cookbook', route: '/cookbook' },
    ],
  },
];

export function Sidebar({
  currentRoute,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  recentPages,
  onOpenData,
}: SidebarProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    base: false,
    events: false,
    rankings: false,
    planners: false,
    gamedata: false,
  });

  const toggleGroup = (id: string) => {
    if (collapsed) {
      onToggleCollapse();
      setOpenGroups((prev) => ({ ...prev, [id]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLink = (route: string, label?: string) => {
    onNavigate(route, label);
    onCloseMobile();
  };

  const content = (
    <aside
      aria-label="Primary sidebar"
      className={`flex flex-col h-full bg-[#0a101d]/95 backdrop-blur-xl border-r border-white/10 transition-[width] duration-200 ${
        collapsed ? 'w-[76px]' : 'w-[260px]'
      }`}
    >
      {/* Brand header */}
      <div className="flex items-center justify-between gap-2 px-4 pt-5 pb-4">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/', 'Base camp');
          }}
          aria-label="Elysian Hub home"
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <CompassMark className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          {!collapsed && (
            <span className="flex flex-col leading-tight min-w-0">
              <span className="text-[11px] font-medium text-sky-200/75 truncate">
                Sword x Staff
              </span>
              <span className="font-display text-[17px] font-bold tracking-tight text-teal-300 truncate">
                Elysian Hub
              </span>
            </span>
          )}
        </a>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand the menu' : 'Fold the menu to icons'}
          className="hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/10 bg-white/5 text-slate-300/75 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-white/5 text-slate-200 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* What's new */}
      <div className="px-3.5 pb-3">
        <button
          type="button"
          onClick={() => {
            if (currentRoute !== '/') {
              handleLink('/');
              setTimeout(() => {
                document.getElementById('whats-new')?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            } else {
              document.getElementById('whats-new')?.scrollIntoView({ behavior: 'smooth' });
              onCloseMobile();
            }
          }}
          className={`w-full flex items-center gap-2.5 rounded-xl border border-teal-400/35 bg-teal-400/8 hover:bg-teal-400/15 text-teal-200 px-3 py-2 text-xs font-medium transition-colors ${
            collapsed ? 'justify-center px-0' : ''
          }`}
          title="What’s new"
        >
          <Sparkles className="w-4 h-4 text-teal-300 shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">What’s new</span>}
        </button>
      </div>

      {/* Scrollable nav */}
      <nav aria-label="Pages" className="flex-1 overflow-y-auto px-3 py-1 space-y-1.5">
        {!collapsed && recentPages.length > 0 && (
          <div className="mb-3 pb-3 border-b border-white/8">
            <p className="px-2 text-[11px] font-semibold text-slate-400">Your pages</p>
            <p className="px-2 text-[10px] text-slate-500 mb-1.5">Opened lately</p>
            <ul className="space-y-0.5">
              {recentPages.map((rp) => (
                <li key={rp.route}>
                  <button
                    type="button"
                    onClick={() => handleLink(rp.route, rp.title)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      currentRoute === rp.route
                        ? 'bg-white/10 text-teal-300 font-medium'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{rp.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {NAV_GROUPS.map((group) => {
          const Icon = group.icon;
          const isOpen = !!openGroups[group.id];
          const hasActive = group.items.some((it) => it.route === currentRoute);
          return (
            <div key={group.id} className="space-y-1">
              <h2 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(group.id)}
                  className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-xl text-left transition-colors ${
                    hasActive || isOpen
                      ? 'bg-white/8 text-white'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  } ${collapsed ? 'justify-center' : ''}`}
                  title={group.label}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-sm ${group.badgeBg}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-[13px] font-semibold whitespace-nowrap truncate">
                        {group.label}
                      </span>
                      {group.dotColor && (
                        <span
                          aria-label="Has a new page"
                          className={`w-1.5 h-1.5 rounded-full ${group.dotColor} shrink-0`}
                        />
                      )}
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </>
                  )}
                </button>
              </h2>

              {!collapsed && isOpen && (
                <ul className="pl-11 pr-2 py-1 space-y-0.5">
                  {group.items.map((item) => {
                    const active = currentRoute === item.route;
                    return (
                      <li key={`${group.id}-${item.label}`}>
                        <a
                          href={item.route}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLink(item.route, item.label);
                          }}
                          className={`block px-2.5 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap truncate ${
                            active
                              ? 'bg-teal-400/15 text-teal-300 font-medium'
                              : 'text-slate-300/80 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Utility Button */}
      <div className="p-3 border-t border-white/8">
        {!collapsed ? (
          <button
            type="button"
            onClick={onOpenData}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Data</span>
          </button>
        ) : (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={onOpenData}
              aria-label="Data"
              className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-200"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block sticky top-0 h-screen shrink-0 z-30">
        {content}
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
