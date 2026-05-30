import { cx } from "@/lib/format";

export function GapChip({ pct }: { pct: number }) {
  const positive = pct > 0;
  const fair = Math.abs(pct) <= 5;
  const color = fair
    ? "text-on-surface-variant bg-surface-container-high border-outline-variant"
    : positive
      ? "text-error bg-error-container/20 border-error/30"
      : "text-good bg-good/10 border-good/30";
  const arrow = fair ? "remove" : positive ? "arrow_upward" : "arrow_downward";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded border text-data-sm",
        color
      )}
    >
      <span className="material-symbols-outlined text-[12px]">{arrow}</span>
      {positive ? "+" : ""}{pct}%
    </span>
  );
}
