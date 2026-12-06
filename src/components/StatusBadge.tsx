import type { DataStatus } from "../data/freshworksData";

export function StatusBadge({
  status,
  className = "",
}: {
  status: DataStatus;
  className?: string;
}) {
  const styles =
    status === "REPORTED"
      ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
      : "bg-amber-500/15 border-amber-500/35 text-amber-300";

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono font-bold tracking-wider uppercase ${styles} ${className}`}
    >
      {status}
    </span>
  );
}
