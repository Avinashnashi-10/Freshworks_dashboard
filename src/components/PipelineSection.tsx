import { Bot, CheckCircle2, Database, Download, ExternalLink } from "lucide-react";
import { freshworksData } from "../data/freshworksData";
import { SectionHeader } from "./SectionHeader";

export function PipelineSection() {
  const { extractionSources, aiProcessingSteps } = freshworksData.pipeline;

  return (
    <section
      id="pipeline"
      className="scroll-mt-20 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 sm:p-7 space-y-6"
    >
      <SectionHeader
        number="06"
        title="Data Collection, AI Processing & Export Pipeline"
        subtitle="Automated extraction endpoints, validation checks, and downloadable structured datasets"
        tag="SCRAPING & AI WORKFLOW"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-xl bg-slate-950/90 border border-slate-800 p-5 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-cyan-400" />
            Automated Public Sources (scripts/scrape_freshworks.mjs)
          </h3>
          <div className="space-y-3">
            {extractionSources.map((src) => (
              <div
                key={src.name}
                className="rounded-lg bg-slate-900/80 border border-slate-800 p-3 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{src.name}</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-mono text-[10px]">
                    {src.type}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{src.fieldsExtracted}</p>
                <a
                  href={src.endpoint}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:underline break-all"
                >
                  {src.endpoint}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl bg-slate-950/90 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-emerald-400" />
              AI Normalization & Validation (scripts/process_and_export.mjs)
            </h3>
            <ul className="space-y-2.5">
              {aiProcessingSteps.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-3">
            <a
              href="/data/freshworks_structured.json"
              download="freshworks_structured.json"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/35 hover:border-emerald-400 text-emerald-200 text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download Structured JSON
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
