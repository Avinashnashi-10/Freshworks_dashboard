import { useState } from "react";
import {
  Briefcase,
  ExternalLink,
  Linkedin,
  MapPin,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import {
  freshworksData,
  type Executive,
  type RoleCategory,
} from "../data/freshworksData";
import { SectionHeader } from "./SectionHeader";
import { StatusBadge } from "./StatusBadge";

const ROLE_FILTERS: Array<"All" | RoleCategory> = [
  "All",
  "Founders",
  "C-Suite",
  "Product & Tech",
  "Finance & Ops",
];

function ExecAvatar({ exec, size = "md" }: { exec: Executive; size?: "md" | "lg" }) {

  const dim = size === "lg"
    ? "w-20 h-20 text-xl"
    : "w-14 h-14 text-base";

  const imageMap: Record<string, string> = {
    "Dennis Woodside": "/images/dennis-woodside.png",
    "Tyler Sloat": "/images/Tyler Sloat.png",
    "Murali Swaminathan": "/images/Murali Swaminathan.png",
    "Ryan Manning": "/images/Ryan Manning.png",
    "Kady Srinivasan": "/images/Kady Srinivasan.png",
    "Johanna Jackman": "/images/Johanna Jackman.png",
  };

  const imageSrc = imageMap[exec.name];

  return (
    <div
      className={`${dim} rounded-full border-2 border-cyan-400/45 shrink-0 overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.2)]`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={exec.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${exec.avatarBg} flex items-center justify-center font-mono font-black ${exec.avatarAccent}`}>
          {exec.initials}
        </div>
      )}
    </div>
  );
}


export function LeadershipSection({ searchQuery }: { searchQuery: string }) {
  const [roleFilter, setRoleFilter] = useState<"All" | RoleCategory>("All");
  const [selectedExec, setSelectedExec] = useState<Executive | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = freshworksData.executives.filter((exec) => {
    const matchesRole = roleFilter === "All" || exec.roleCategory === roleFilter;
    const matchesQuery =
      !normalizedQuery ||
      exec.name.toLowerCase().includes(normalizedQuery) ||
      exec.designation.toLowerCase().includes(normalizedQuery) ||
      exec.office.toLowerCase().includes(normalizedQuery) ||
      exec.background.toLowerCase().includes(normalizedQuery);
    return matchesRole && matchesQuery;
  });

  return (
    <section
      id="leadership"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-5"
    >
      <SectionHeader
        number="02"
        title="Leadership & Executive Intelligence"
        subtitle="Click any executive card for full background details, or click LinkedIn / Bio to redirect directly"
        tag="VERIFIED C-SUITE & FOUNDERS"
      />

      {/* Interactive Role Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {ROLE_FILTERS.map((role) => {
            const active = roleFilter === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  active
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-mono text-slate-400">
          Showing {filtered.length} of {freshworksData.executives.length} executives
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-8 text-center text-sm text-slate-400">
          No executives matched &ldquo;{searchQuery}&rdquo; in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((exec) => (
            <div
              key={exec.id}
              onClick={() => setSelectedExec(exec)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelectedExec(exec);
              }}
              className={`rounded-xl bg-slate-950/90 p-4 transition cursor-pointer flex flex-col justify-between space-y-4 ${
                exec.tier === 1
                  ? "border-2 border-cyan-500/45 shadow-[0_0_24px_rgba(6,182,212,0.12)]"
                  : "border border-slate-800 hover:border-cyan-500/40"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <ExecAvatar exec={exec} />
                  <StatusBadge status={exec.status} />
                </div>

                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-cyan-300 uppercase mb-1">
                    {exec.roleCategory}
                  </span>
                  <h3 className="text-base font-bold text-white">{exec.name}</h3>
                  <p className="text-xs text-cyan-400 font-medium leading-snug">
                    {exec.designation}
                  </p>
                </div>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {exec.background}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                    {exec.office}
                  </span>
                  <span className="font-mono text-slate-500 shrink-0">
                    {exec.tenureLabel.split("•")[0]}
                  </span>
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href={exec.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0a66c2] hover:bg-[#0958a8] text-white text-xs font-semibold transition"
                  >
                    {exec.linkedinVerifiedDirect ? (
                      <Linkedin className="w-3.5 h-3.5" />
                    ) : (
                      <Search className="w-3.5 h-3.5" />
                    )}
                    {exec.linkedinVerifiedDirect ? "LinkedIn" : "Find LinkedIn"}
                  </a>
                  <a
                    href={exec.officialBioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-semibold transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    Bio
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Executive Detail Modal */}
      {selectedExec && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedExec(null)}
        >
          <div
            className="max-w-lg w-full rounded-2xl bg-slate-900 border border-cyan-500/40 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <ExecAvatar exec={selectedExec} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] font-bold uppercase">
                      {selectedExec.roleCategory}
                    </span>
                    <StatusBadge status={selectedExec.status} />
                  </div>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {selectedExec.name}
                  </h3>
                  <p className="text-xs text-cyan-400">
                    {selectedExec.designation}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExec(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
                <span className="text-slate-400 block text-[10px] font-mono uppercase">
                  Primary Hub
                </span>
                <span className="text-white font-semibold mt-0.5 block">
                  {selectedExec.office}
                </span>
              </div>
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-3">
                <span className="text-slate-400 block text-[10px] font-mono uppercase">
                  Tenure
                </span>
                <span className="text-amber-300 font-semibold mt-0.5 block">
                  {selectedExec.tenureLabel}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                Executive Background
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedExec.background}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                Prior Organizations
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedExec.priorCompanies.map((org) => (
                  <span
                    key={org}
                    className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs text-slate-200"
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={selectedExec.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0a66c2] hover:bg-[#0958a8] text-white text-xs font-semibold transition"
              >
                <Linkedin className="w-4 h-4" />
                {selectedExec.linkedinVerifiedDirect
                  ? "Open LinkedIn Profile"
                  : "Search on LinkedIn"}
              </a>
              <a
                href={selectedExec.officialBioUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-semibold transition"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                Official Leadership Page
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
