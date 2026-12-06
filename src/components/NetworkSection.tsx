import { useState } from "react";
import { Building, GitMerge, Landmark } from "lucide-react";
import { freshworksData, type NetworkCategory } from "../data/freshworksData";
import { SectionHeader } from "./SectionHeader";
import { StatusBadge } from "./StatusBadge";

const NETWORK_TABS: Array<"All" | NetworkCategory> = [
  "All",
  "Investor",
  "Acquisition",
  "Subsidiary",
];

const CATEGORY_META: Record<
  NetworkCategory,
  { icon: typeof Landmark; badgeClass: string }
> = {
  Investor: {
    icon: Landmark,
    badgeClass: "bg-purple-500/15 border-purple-500/35 text-purple-300",
  },
  Acquisition: {
    icon: GitMerge,
    badgeClass: "bg-amber-500/15 border-amber-500/35 text-amber-300",
  },
  Subsidiary: {
    icon: Building,
    badgeClass: "bg-cyan-500/15 border-cyan-500/35 text-cyan-300",
  },
};

export function NetworkSection({ searchQuery }: { searchQuery: string }) {
  const [tab, setTab] = useState<"All" | NetworkCategory>("All");
  const query = searchQuery.trim().toLowerCase();

  const items = freshworksData.network.filter((entity) => {
    const matchesTab = tab === "All" || entity.category === tab;
    const matchesQuery =
      !query ||
      entity.name.toLowerCase().includes(query) ||
      entity.detail.toLowerCase().includes(query) ||
      entity.region.toLowerCase().includes(query);
    return matchesTab && matchesQuery;
  });

  return (
    <section
      id="network"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-5"
    >
      <SectionHeader
        number="03"
        title="Company Network — Investors, Acquisitions & Subsidiaries"
        subtitle="Documented pre-IPO institutional backers, strategic product acquisitions, and SEC Exhibit 21 global entities"
        tag="ECOSYSTEM GRAPH"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {NETWORK_TABS.map((item) => {
            const active = tab === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-mono text-slate-400">
          {items.length} verified entities
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((entity) => {
          const meta = CATEGORY_META[entity.category];
          const Icon = meta.icon;
          return (
            <div
              key={`${entity.category}-${entity.name}`}
              className="rounded-xl bg-slate-950/90 border border-slate-800 hover:border-cyan-500/35 p-4 transition space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase ${meta.badgeClass}`}
                >
                  <Icon className="w-3 h-3" />
                  {entity.category}
                </span>
                <StatusBadge status={entity.status} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">{entity.name}</h3>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  {entity.highlight && (
                    <span className="text-[11px] font-semibold text-cyan-400">
                      {entity.highlight}
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-slate-500">
                    • {entity.region}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {entity.detail}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
