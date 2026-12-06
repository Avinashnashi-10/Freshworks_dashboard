import { Search, X } from "lucide-react";

interface TopNavProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const NAV_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#leadership", label: "Leadership" },
  { href: "#network", label: "Network" },
  { href: "#analytics", label: "Analytics" },
  { href: "#locations", label: "Locations" },
  { href: "#pipeline", label: "Automation" },
];

export function TopNav({ searchQuery, onSearchChange }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#060a12]/85 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center font-mono text-xs font-black text-cyan-300">
            FW
          </span>
          <div className="hidden sm:block">
            <span className="text-sm font-bold text-white">Freshworks Inc.</span>
            <span className="ml-2 text-[10px] font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded">
              NASDAQ: FRSH
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="relative w-full max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search leaders, offices, network..."
            className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
