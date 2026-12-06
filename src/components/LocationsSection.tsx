import { useState } from "react";
import { ExternalLink, Globe, MapPin } from "lucide-react";
import { freshworksData, type OfficeRegion } from "../data/freshworksData";
import { SectionHeader } from "./SectionHeader";

const REGION_FILTERS: Array<"All" | OfficeRegion> = [
  "All",
  "North America",
  "India",
  "EMEA",
  "APAC",
];

export function LocationsSection({ searchQuery }: { searchQuery: string }) {
  const [regionFilter, setRegionFilter] = useState<"All" | OfficeRegion>("All");
  const [selectedId, setSelectedId] = useState<string>("san-mateo");

  const query = searchQuery.trim().toLowerCase();
  const visibleOffices = freshworksData.offices.filter((office) => {
    const matchesRegion =
      regionFilter === "All" || office.region === regionFilter;
    const matchesQuery =
      !query ||
      office.city.toLowerCase().includes(query) ||
      office.address.toLowerCase().includes(query) ||
      office.focus.toLowerCase().includes(query);
    return matchesRegion && matchesQuery;
  });

  const activeOffice =
    visibleOffices.find((o) => o.id === selectedId) ??
    visibleOffices[0] ??
    freshworksData.offices[0];

  return (
    <section
      id="locations"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-5"
    >
      <SectionHeader
        number="05"
        title="Global Work Locations & Delivery Footprint"
        subtitle="Interactive SVG map across 12 real Freshworks offices in North America, India, EMEA, and APAC"
        tag="12 GLOBAL HUBS"
      />

      <div className="flex flex-wrap gap-2">
        {REGION_FILTERS.map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setRegionFilter(region)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              regionFilter === region
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 rounded-xl bg-slate-950/90 border border-slate-800 p-4 flex flex-col justify-between space-y-4">
          <div className="rounded-lg bg-[#070d1a] border border-slate-800/80 overflow-hidden">
            <svg viewBox="0 0 960 420" className="w-full h-auto block">
              {[105, 210, 315].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="960"
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="4 6"
                />
              ))}
              {[240, 480, 720].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="420"
                  stroke="#1e293b"
                  strokeDasharray="4 6"
                />
              ))}

              <g fill="#131e36" stroke="#263859" strokeWidth="1.2">
                <polygon points="85,75 295,60 325,130 275,195 215,215 160,185 110,145" />
                <polygon points="235,230 315,245 335,310 285,385 245,355 225,280" />
                <polygon points="435,70 545,65 565,130 490,150 440,130" />
                <polygon points="440,165 550,165 575,245 520,340 465,315 430,225" />
                <polygon points="555,70 835,75 865,175 765,245 685,250 610,205 565,140" />
                <polygon points="755,285 860,285 875,350 785,365 745,330" />
              </g>

              {/* Global corridor arcs */}
              <path
                d="M155,162 Q310,60 462,118"
                fill="none"
                stroke="#06b6d4"
                strokeOpacity="0.4"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <path
                d="M155,162 Q430,35 695,232"
                fill="none"
                stroke="#10b981"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <path
                d="M695,232 Q780,260 842,336"
                fill="none"
                stroke="#a855f7"
                strokeOpacity="0.4"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {visibleOffices.map((office) => {
                const isSelected = office.id === activeOffice.id;
                const fill = office.isPrimary ? "#f59e0b" : "#06b6d4";
                return (
                  <g
                    key={office.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(office.id)}
                  >
                    {isSelected && (
                      <circle
                        cx={office.x}
                        cy={office.y}
                        r="16"
                        fill={fill}
                        fillOpacity="0.24"
                      />
                    )}
                    <circle
                      cx={office.x}
                      cy={office.y}
                      r={isSelected ? 7 : 5}
                      fill={fill}
                      stroke="#060a12"
                      strokeWidth="2"
                    />
                    {isSelected && (
                      <text
                        x={office.x}
                        y={office.y - 12}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill="#ffffff"
                      >
                        {office.city}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-2">
            {visibleOffices.map((office) => (
              <button
                key={office.id}
                type="button"
                onClick={() => setSelectedId(office.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  office.id === activeOffice.id
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {office.city}
              </button>
            ))}
          </div>
        </div>

        {/* Active Office Details */}
        <div className="lg:col-span-4 rounded-xl bg-slate-950/90 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border ${
                  activeOffice.isPrimary
                    ? "bg-amber-500/15 border-amber-500/35 text-amber-300"
                    : "bg-cyan-500/15 border-cyan-500/35 text-cyan-300"
                }`}
              >
                {activeOffice.type}
              </span>
              <Globe className="w-4 h-4 text-slate-500" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                {activeOffice.city}
              </h3>
              <p className="text-xs text-cyan-400 font-mono">
                {activeOffice.region} Region
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800/80 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>{activeOffice.address}</span>
              </div>
              <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-3">
                <p className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                  Hub Operations Focus
                </p>
                <p className="text-slate-200">{activeOffice.focus}</p>
              </div>
            </div>
          </div>

          <a
            href={activeOffice.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-cyan-500/15 border border-cyan-500/35 hover:border-cyan-400 text-cyan-200 text-xs font-semibold transition"
          >
            Open Location in Google Maps
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
