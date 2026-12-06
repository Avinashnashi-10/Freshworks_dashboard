import { useState } from "react";
import { BarChart3, Globe2, TrendingUp } from "lucide-react";
import { freshworksData } from "../data/freshworksData";
import { SectionHeader } from "./SectionHeader";
import { StatusBadge } from "./StatusBadge";

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ROLE_COLORS: Record<string, string> = {
  Founders: "#10b981",
  "C-Suite": "#06b6d4",
  "Product & Tech": "#a855f7",
  "Finance & Ops": "#f59e0b",
};

const REGION_COLORS: Record<string, string> = {
  EMEA: "#a855f7",
  India: "#f59e0b",
  APAC: "#10b981",
  "North America": "#06b6d4",
};

export function AnalyticsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Leadership breakdown by category from verified executive list
  const totalExecs = freshworksData.executives.length;
  const roleCounts = freshworksData.executives.reduce<Record<string, number>>(
    (acc, exec) => {
      acc[exec.roleCategory] = (acc[exec.roleCategory] ?? 0) + 1;
      return acc;
    },
    {}
  );

  let offset = 0;
  const donutSlices = Object.entries(roleCounts).map(([label, count]) => {
    const pct = Math.round((count / totalExecs) * 100);
    const length = (count / totalExecs) * CIRCUMFERENCE;
    const item = {
      label,
      count,
      pct,
      color: ROLE_COLORS[label] ?? "#64748b",
      length,
      offset,
    };
    offset += length;
    return item;
  });

  // Regional office count distribution
  const totalOffices = freshworksData.offices.length;
  const regionCounts = freshworksData.offices.reduce<Record<string, number>>(
    (acc, office) => {
      acc[office.region] = (acc[office.region] ?? 0) + 1;
      return acc;
    },
    {}
  );
  const regionBars = Object.entries(regionCounts)
    .map(([region, count]) => ({
      region,
      count,
      pct: Math.round((count / totalOffices) * 100),
      color: REGION_COLORS[region] ?? "#06b6d4",
    }))
    .sort((a, b) => b.count - a.count);

  const activeSlice = hoveredIdx !== null ? donutSlices[hoveredIdx] : null;

  return (
    <section
      id="analytics"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-6"
    >
      <SectionHeader
        number="04"
        title="Interactive Data Visualizations & Financial Analytics"
        subtitle="Leadership designation distribution, global office spread, and FY 2024–2025 SEC revenue trajectory"
        tag="ANALYTICS ENGINE"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chart 1: Interactive SVG Donut — Leadership Distribution */}
        <div className="lg:col-span-5 rounded-xl bg-slate-950/90 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">
              Leadership by Function
            </h3>
            <StatusBadge status="REPORTED" />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 150 150" className="w-44 h-44 -rotate-90">
                <circle
                  cx="75"
                  cy="75"
                  r={RADIUS}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="16"
                />
                {donutSlices.map((slice, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <circle
                      key={slice.label}
                      cx="75"
                      cy="75"
                      r={RADIUS}
                      fill="none"
                      stroke={slice.color}
                      strokeWidth={isHovered ? 20 : 16}
                      strokeDasharray={`${slice.length} ${CIRCUMFERENCE}`}
                      strokeDashoffset={-slice.offset}
                      opacity={hoveredIdx === null || isHovered ? 1 : 0.45}
                      className="cursor-pointer transition-all duration-200"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                <span className="text-2xl font-black text-white">
                  {activeSlice ? `${activeSlice.count}` : totalExecs}
                </span>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                  {activeSlice ? `${activeSlice.pct}% SHARE` : "LEADERS"}
                </span>
                <span className="text-[11px] text-slate-400">
                  {activeSlice ? activeSlice.label : "Verified Roster"}
                </span>
              </div>
            </div>

            <div className="w-full space-y-2">
              {donutSlices.map((slice, idx) => (
                <div
                  key={slice.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs cursor-pointer transition ${
                    hoveredIdx === idx
                      ? "bg-slate-900 border-cyan-500/40"
                      : "bg-slate-900/40 border-slate-800/70"
                  }`}
                >
                  <span className="flex items-center gap-2 text-slate-200">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: slice.color }}
                    />
                    {slice.label}
                  </span>
                  <span className="font-mono font-bold text-white">
                    {slice.count} ({slice.pct}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 2: Global Office Distribution by Region */}
        <div className="lg:col-span-4 rounded-xl bg-slate-950/90 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-cyan-400" />
              Global Office Spread
            </h3>
            <span className="text-xs font-mono text-slate-400">
              {totalOffices} Hubs
            </span>
          </div>

          <div className="space-y-3.5 pt-1">
            {regionBars.map((item) => (
              <div key={item.region} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    {item.region}
                  </span>
                  <span className="font-mono text-slate-300">
                    {item.count} offices ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.pct}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: SEC Revenue Trajectory */}
        <div className="lg:col-span-3 rounded-xl bg-slate-950/90 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              Revenue Trend
            </h3>
            <StatusBadge status="REPORTED" />
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-mono">FY 2024</span>
                <span className="font-bold text-white">$720.4M</span>
              </div>
              <div className="h-3 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full w-[86%] rounded-full bg-cyan-500/80" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-mono">FY 2025</span>
                <span className="font-bold text-emerald-300">$838.8M</span>
              </div>
              <div className="h-3 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3 text-xs space-y-1">
            <p className="font-bold text-emerald-300 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              +16.4% YoY Growth
            </p>
            <p className="text-slate-400">
              Achieved $13.2M GAAP operating income in FY 2025.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
