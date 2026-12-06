import {
  Briefcase,
  Building2,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  TrendingUp,
  Users,
  Youtube,
} from "lucide-react";
import { freshworksData } from "../data/freshworksData";
import { StatusBadge } from "./StatusBadge";

export function OverviewSection() {
  const { company } = freshworksData;
  const { links } = company;

  const actionLinks = [
    { label: "Official Site", href: links.website, icon: Globe, tone: "cyan" },
    { label: "Company LinkedIn", href: links.linkedin, icon: Linkedin, tone: "sky" },
    { label: "Leadership Bio", href: links.leadership, icon: Users, tone: "emerald" },
    { label: "SEC EDGAR 10-K", href: links.secEdgar, icon: FileText, tone: "amber" },
    { label: "Careers", href: links.careers, icon: Briefcase, tone: "purple" },
    { label: "GitHub OSS", href: links.github, icon: Github, tone: "slate" },
    { label: "YouTube", href: links.youtube, icon: Youtube, tone: "rose" },
    { label: "Wikipedia", href: links.wikipedia, icon: ExternalLink, tone: "teal" },
  ];

  return (
    <section
      id="overview"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 shadow-[0_0_40px_rgba(6,182,212,0.06)] space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Company Identity */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-emerald-500/20 border border-cyan-500/40 flex items-center justify-center text-2xl font-black text-cyan-300 shrink-0 shadow-[0_0_25px_rgba(6,182,212,0.2)]">
              {company.monogram}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {company.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 font-mono text-xs font-bold">
                  {company.ticker}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 font-mono text-xs">
                  {company.foundedYear}
                </span>
              </div>
              <p className="text-xs font-mono text-emerald-300">
                {company.origin} • {company.cik}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed pt-1">
                {company.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {actionLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-semibold transition"
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400" />
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: Verified KPI Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-slate-400">
                FY 2025 Revenue
              </span>
              <StatusBadge status="REPORTED" />
            </div>
            <p className="text-2xl font-black text-white">{company.revenue2025}</p>
            <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              {company.revenueGrowth} vs FY24 ({company.revenue2024})
            </p>
          </div>

          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-slate-400">
                GAAP Op. Income
              </span>
              <StatusBadge status="REPORTED" />
            </div>
            <p className="text-2xl font-black text-cyan-300">
              {company.gaapOperatingIncome2025}
            </p>
            <p className="text-xs text-slate-400">Full-Year 2025 GAAP Profitability</p>
          </div>

          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-slate-400">
                Workforce
              </span>
              <StatusBadge status="REPORTED" />
            </div>
            <p className="text-2xl font-black text-white">{company.employeesLabel}</p>
            <p className="text-xs text-slate-400">Global Workforce (12 Hubs)</p>
          </div>

          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-slate-400">
                Headquarters
              </span>
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="text-base font-bold text-white leading-tight pt-1">
              {company.headquarters}
            </p>
            <p className="text-xs text-amber-300">Origin: Chennai, India</p>
          </div>
        </div>
      </div>

      {/* Product Portfolio */}
      <div className="border-t border-slate-800/80 pt-5 space-y-3">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
          Core SaaS Product Suite & AI Platform
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {company.products.map((prod) => (
            <div
              key={prod.name}
              className="rounded-xl bg-slate-950/90 border border-slate-800 hover:border-cyan-500/35 p-4 transition space-y-1.5"
            >
              <span className="inline-block px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-mono font-bold text-cyan-300 uppercase">
                {prod.category}
              </span>
              <h3 className="text-sm font-bold text-white">{prod.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {prod.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
