import { useState, useMemo } from 'react';
import { Map, Search, Sparkles } from 'lucide-react';
import { DUNGEONS_DATA } from '../data/dungeonsData';

const REGION_ORDER = ['Verdantglade', 'Cinder Ridge', 'Aqualis', 'Loong Haven', 'Aethyris', 'Harpadia'];

export function DungeonsPage() {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [query, setQuery] = useState('');

  const regions = useMemo(() => {
    const set = new Set(DUNGEONS_DATA.map((d) => d.kingdom));
    const sorted = Array.from(set).sort((a, b) => {
      const idxA = REGION_ORDER.indexOf(a);
      const idxB = REGION_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
    return ['All', ...sorted];
  }, []);

  const filtered = useMemo(() => {
    return DUNGEONS_DATA.filter((d) => {
      if (selectedRegion !== 'All' && d.kingdom !== selectedRegion) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (
          !d.name.toLowerCase().includes(q) &&
          !d.kingdom.toLowerCase().includes(q) &&
          !d.rank.toLowerCase().includes(q) &&
          !d.description.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [selectedRegion, query]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-emerald-300">Planners · Dungeons</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
            <Map className="w-7 h-7 text-teal-400" />
            <span>Dungeons &amp; Challenges</span>
          </h1>
          <p className="text-sm text-slate-300/80 max-w-2xl">
            Every daily dungeon room map, boss mechanics, room monster counts, and rating chest tables across all kingdoms and regions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              aria-label="Search dungeons"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dungeon or region…"
              className="rounded-xl border border-white/12 bg-[#0f172a] pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400/75 focus:outline-none focus:border-teal-400"
            />
          </div>
        </div>
      </div>

      {/* Hanging Region Tabs in Compass Sequence */}
      <div className="relative border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2">
          {regions.map((reg) => {
            const isActive = selectedRegion === reg;
            return (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`relative px-4 py-2 text-xs font-bold rounded-t-2xl transition-all border-t border-x ${
                  isActive
                    ? 'bg-[#0f172a] text-teal-300 border-teal-400/50 shadow-[0_-4px_12px_rgba(45,212,191,0.15)] -translate-y-1 z-10'
                    : 'bg-[#080d18]/70 text-slate-300/75 border-white/8 hover:text-white hover:bg-[#0f172a]/70'
                }`}
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <Map className={`w-3.5 h-3.5 ${isActive ? 'text-teal-400' : 'text-slate-400/70'}`} />
                  <span>{reg === 'All' ? 'All Unlock Regions' : reg}</span>
                </div>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f172a]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dungeons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((d) => (
          <article
            key={d.id}
            className="rounded-3xl border border-white/10 bg-[#0f172a] p-5 flex flex-col justify-between gap-4 group hover:border-teal-400/45 transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl border border-white/10 bg-[#080d18] p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  {d.image ? (
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <Map className="w-7 h-7 text-teal-400" />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="rounded-md border border-teal-400/35 bg-teal-400/10 px-2 py-0.5 text-[10px] font-bold text-teal-300">
                      {d.rank}
                    </span>
                    <span className="text-[11px] font-medium text-slate-300/70">
                      {d.kingdom}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-white truncate">
                    {d.name}
                  </h2>
                </div>
              </div>

              <p className="text-xs text-slate-200/80 leading-relaxed">
                {d.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-white/8">
                <span className="text-xs text-slate-300/75 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  Difficulties Available
                </span>
                <span className="rounded-xl border border-teal-400/30 bg-teal-400/10 px-3 py-1.5 text-xs font-bold text-teal-300">
                  {d.difficulties.length} Difficulties ({d.difficulties.map(df => df.name).join(', ')})
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs text-slate-400">
              <span>Dungeon ID: #{d.id}</span>
              <span className="text-emerald-300 font-semibold">Active Daily</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
