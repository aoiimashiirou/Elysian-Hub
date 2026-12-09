import { useState, useEffect, useCallback } from 'react';
import { Gift, Heart } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { CompassMark } from './components/CompassMark';
import {
  SearchModal,
  DailyGiftModal,
  FeedbackModal,
  DataModal,
} from './components/Overlays';
import { HomePage } from './pages/HomePage';
import {
  CodesPage,
  ClassTierListPage,
  XpCalculatorPage,
} from './pages/CoreToolsPages';
import { CalendarCompassPage } from './pages/CalendarCompassPage';
import {
  BossSimulatorPage,
  ArenaSimulatorPage,
} from './pages/SimulatorsPages';
import { SkillsCompendiumPage } from './pages/SkillsCompendiumPage';
import { LoadoutsPage } from './pages/LoadoutsPage';
import { SeasonEndPage, GuidesPage } from './pages/SeasonEndAndGuidesPages';
import { OnTrackPage } from './pages/OnTrackPage';
import { PrimostarWorkbenchPage } from './pages/PrimostarPages';
import { SpendingPlannerPage, TreasureHuntPage } from './pages/SpendingAndHuntPages';
import {
  CompanionsPage,
  RelicsPage,
  FantomonsPage,
  WorldMapPage,
  SecondaryRoutePage,
} from './pages/DatabaseAndWorldPages';
import { getDailyResetInfo } from './utils/timers';
import { useCompassState } from './utils/storage';
import { toggleTierVote } from './utils/tierVoting';

export default function App() {
  const [route, setRoute] = useState<string>(() => window.location.pathname || '/');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');

  const [searchOpen, setSearchOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);

  const { state, updateState, recordRecentPage } = useCompassState();

  // Live 1-second tick for daily reset & event countdowns
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Browser back/forward navigation
  useEffect(() => {
    const onPop = () => {
      setRoute(window.location.pathname || '/');
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setGiftOpen(false);
        setFeedbackOpen(false);
        setDataOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback(
    (nextRoute: string, title?: string) => {
      const cleanRoute = nextRoute.split('#')[0] || '/';
      if (cleanRoute !== route) {
        window.history.pushState({}, '', nextRoute);
        setRoute(cleanRoute);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (title && cleanRoute !== '/') {
        recordRecentPage(title, cleanRoute);
      }
    },
    [route, recordRecentPage]
  );

  const resetInfo = getDailyResetInfo(new Date(nowMs));

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            nowMs={nowMs}
            resetInfo={resetInfo}
            userState={state}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenFeedback={() => setFeedbackOpen(true)}
          />
        );
      case '/on-track':
        return (
          <OnTrackPage
            nowMs={nowMs}
            serverLaunchDate={state.serverLaunchDate}
            onNavigate={navigate}
          />
        );
      case '/calendar':
        return (
          <CalendarCompassPage
            nowMs={nowMs}
            resetInfo={resetInfo}
            serverLaunchDate={state.serverLaunchDate}
            selectedNexusServer={state.selectedNexusServer}
            onSetLaunchDate={(dateIso) =>
              updateState((prev) => ({ ...prev, serverLaunchDate: dateIso }))
            }
            onSetNexusServer={(selectedNexusServer) =>
              updateState((prev) => ({ ...prev, selectedNexusServer }))
            }
            onNavigate={navigate}
          />
        );
      case '/season-end':
        return (
          <SeasonEndPage
            nowMs={nowMs}
            serverLaunchDate={state.serverLaunchDate}
            playTier={state.seasonEndTier}
            ticks={state.seasonEndTicks}
            onSetPlayTier={(seasonEndTier) =>
              updateState((prev) => ({ ...prev, seasonEndTier }))
            }
            onToggleTick={(tickId) =>
              updateState((prev) => ({
                ...prev,
                seasonEndTicks: prev.seasonEndTicks.includes(tickId)
                  ? prev.seasonEndTicks.filter((t) => t !== tickId)
                  : [...prev.seasonEndTicks, tickId],
              }))
            }
            onNavigate={navigate}
          />
        );
      case '/guides':
        return <GuidesPage onNavigate={navigate} />;
      case '/codes':
        return (
          <CodesPage
            codes={state.giftCodes}
            redeemedCodes={state.redeemedCodes}
            onToggleRedeemed={(code) =>
              updateState((prev) => ({
                ...prev,
                redeemedCodes: prev.redeemedCodes.includes(code)
                  ? prev.redeemedCodes.filter((c) => c !== code)
                  : [...prev.redeemedCodes, code],
              }))
            }
            onAddCodes={(nextCodes) =>
              updateState((prev) => ({
                ...prev,
                giftCodes: nextCodes,
              }))
            }
            onRemoveCode={(code) =>
              updateState((prev) => ({
                ...prev,
                giftCodes: prev.giftCodes.filter((c) => c.code !== code),
                redeemedCodes: prev.redeemedCodes.filter((c) => c !== code),
              }))
            }
          />
        );
      case '/class-tier-list':
        return (
          <ClassTierListPage
            userVotes={state.classVotes}
            onVoteClass={(id, tier) =>
              updateState((prev) => ({
                ...prev,
                classVotes: toggleTierVote(prev.classVotes, id, tier),
              }))
            }
          />
        );
      case '/xp-calculator':
        return <XpCalculatorPage />;
      case '/skills':
        return <SkillsCompendiumPage onNavigate={navigate} />;
      case '/loadouts':
        return (
          <LoadoutsPage
            loadouts={state.communityLoadouts}
            upvotedIds={state.upvotedLoadoutIds}
            savedIds={state.savedLoadoutIds}
            onCreateLoadout={(loadout) =>
              updateState((prev) => ({
                ...prev,
                communityLoadouts: [loadout, ...prev.communityLoadouts],
              }))
            }
            onToggleUpvote={(loadoutId) =>
              updateState((prev) => {
                const already = prev.upvotedLoadoutIds.includes(loadoutId);
                return {
                  ...prev,
                  upvotedLoadoutIds: already
                    ? prev.upvotedLoadoutIds.filter((id) => id !== loadoutId)
                    : [...prev.upvotedLoadoutIds, loadoutId],
                  communityLoadouts: prev.communityLoadouts.map((l) =>
                    l.id === loadoutId
                      ? { ...l, votes: Math.max(0, l.votes + (already ? -1 : 1)) }
                      : l
                  ),
                };
              })
            }
            onToggleSaved={(loadoutId) =>
              updateState((prev) => ({
                ...prev,
                savedLoadoutIds: prev.savedLoadoutIds.includes(loadoutId)
                  ? prev.savedLoadoutIds.filter((id) => id !== loadoutId)
                  : [...prev.savedLoadoutIds, loadoutId],
              }))
            }
            onDeleteLoadout={(loadoutId) =>
              updateState((prev) => ({
                ...prev,
                communityLoadouts: prev.communityLoadouts.filter((l) => l.id !== loadoutId),
                upvotedLoadoutIds: prev.upvotedLoadoutIds.filter((id) => id !== loadoutId),
                savedLoadoutIds: prev.savedLoadoutIds.filter((id) => id !== loadoutId),
              }))
            }
          />
        );
      case '/boss-simulator':
        return <BossSimulatorPage />;
      case '/arena':
        return <ArenaSimulatorPage />;
      case '/primostar-calculator':
      case '/primostar-planner':
        return (
          <PrimostarWorkbenchPage
            key={route}
            initialTab={route === '/primostar-planner' ? 'planner' : 'calculator'}
            onNavigate={navigate}
          />
        );
      case '/item-values':
      case '/top-up-rewards':
        return (
          <SpendingPlannerPage
            key={route}
            initialTab={route === '/top-up-rewards' ? 'topup' : 'values'}
            onNavigate={navigate}
          />
        );
      case '/treasure-hunt':
        return (
          <TreasureHuntPage
            nowMs={nowMs}
            serverLaunchDate={state.serverLaunchDate}
            onNavigate={navigate}
          />
        );
      case '/companions':
        return <CompanionsPage />;
      case '/relics':
        return (
          <RelicsPage
            collectedRelics={state.collectedRelics}
            onToggleRelic={(id) =>
              updateState((prev) => ({
                ...prev,
                collectedRelics: prev.collectedRelics.includes(id)
                  ? prev.collectedRelics.filter((r) => r !== id)
                  : [...prev.collectedRelics, id],
              }))
            }
          />
        );
      case '/fantomons':
      case '/fantomon-tier-list':
        return (
          <FantomonsPage
            key={route}
            initialTab={route === '/fantomon-tier-list' ? 'tier-list' : 'codex'}
            userVotes={state.fantomonVotes}
            onVoteFantomon={(id, tier) =>
              updateState((prev) => ({
                ...prev,
                fantomonVotes: toggleTierVote(prev.fantomonVotes, id, tier),
              }))
            }
          />
        );
      case '/world-map':
        return (
          <WorldMapPage
            foundMapPins={state.foundMapPins}
            onTogglePin={(id) =>
              updateState((prev) => ({
                ...prev,
                foundMapPins: prev.foundMapPins.includes(id)
                  ? prev.foundMapPins.filter((p) => p !== id)
                  : [...prev.foundMapPins, id],
              }))
            }
          />
        );
      default:
        return <SecondaryRoutePage route={route} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#120c1d] text-[#f5f2fa]">
      <Sidebar
        currentRoute={route}
        onNavigate={navigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        recentPages={state.recentPages}
        onOpenData={() => setDataOpen(true)}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          resetInfo={resetInfo}
          liveEventsCount={2}
          language={language}
          onChangeLanguage={setLanguage}
          onOpenSearch={() => setSearchOpen(true)}
          onNavigate={navigate}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1">{renderPage()}</main>

        {/* Sources */}
        <section
          aria-label="Sources"
          className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 border-t border-white/8"
        >
          <p className="text-xs font-semibold text-purple-200/75 mb-1.5">Sources</p>
          <p className="text-xs text-purple-200/55 leading-relaxed max-w-4xl">
            Across the site: Sword x Staff game data, tsueken.com, Loot & Waifus, Game.guide, Prydwen, EOG, QY Maple. Game names, skill text and numbers come from the game itself; research, formulas and tables by others are credited on the page that uses them.
          </p>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/8 bg-[#0f0919]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-3 shrink-0">
              <CompassMark className="w-7 h-7" />
              <div>
                <div className="text-[11px] text-purple-200/65 leading-none">Sword x Staff</div>
                <div className="font-display text-sm font-bold text-amber-400">Compass</div>
              </div>
            </div>

            <p className="text-xs text-purple-200/55 max-w-xl leading-relaxed">
              An unofficial fan-made tool. All game assets, images, trademarks, and titles belong to their respective owners (Boltray Games). Nothing here is affiliated with or endorsed by them.
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-purple-100 transition-colors"
              >
                Send feedback
              </button>
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#130b1f] px-3.5 py-2 text-xs font-bold transition-colors"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Support the site</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Right-Edge Daily Gift Tab */}
      <button
        type="button"
        onClick={() => setGiftOpen(true)}
        aria-label="Daily gift"
        className="fixed bottom-6 right-5 sm:bottom-auto sm:right-0 sm:top-1/2 sm:-translate-y-1/2 z-30 rounded-full sm:rounded-r-none sm:rounded-l-xl border sm:border-r-0 border-white/15 bg-[#1d142e]/95 hover:bg-amber-400 hover:text-[#130b1f] text-purple-100 p-2.5 shadow-xl transition-colors"
      >
        <Gift className="w-4 h-4" />
      </button>

      {/* Modals */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
      <DailyGiftModal
        open={giftOpen}
        onClose={() => setGiftOpen(false)}
        claimedDays={state.claimedGiftDays}
        onClaimDay={(day) =>
          updateState((prev) => ({
            ...prev,
            claimedGiftDays: prev.claimedGiftDays.includes(day)
              ? prev.claimedGiftDays
              : [...prev.claimedGiftDays, day],
          }))
        }
      />
      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
      />
      <DataModal
        open={dataOpen}
        onClose={() => setDataOpen(false)}
        state={state}
        onReplaceState={(next) => updateState(() => next)}
      />
    </div>
  );
}
