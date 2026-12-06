interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle: string;
  tag: string;
}

export function SectionHeader({
  number,
  title,
  subtitle,
  tag,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3 mb-5">
      <div className="flex items-start sm:items-center gap-3">
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold shrink-0">
          {number}
        </span>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
            {title}
          </h2>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
      </div>
      <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-[11px] font-semibold uppercase tracking-wider">
        {tag}
      </span>
    </div>
  );
}
