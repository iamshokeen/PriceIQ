import { cx } from "@/lib/format";

interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  delta?: number; // percent vs last week
  invertDeltaColor?: boolean; // true means "up is bad" (e.g., % overpriced)
  icon?: string;
}

export function KpiCard({ label, value, unit, delta, invertDeltaColor, icon }: KpiCardProps) {
  const hasDelta = typeof delta === "number" && delta !== 0;
  const isPositive = hasDelta ? delta! > 0 : false;
  const isGoodChange = invertDeltaColor ? !isPositive : isPositive;
  return (
    <div className="bg-surface-container p-4 border border-outline-variant rounded relative">
      {hasDelta && (
        <div
          className={cx(
            "absolute top-3 right-3 flex items-center text-[10px] font-bold",
            isGoodChange ? "text-good" : "text-bad"
          )}
        >
          <span className="material-symbols-outlined text-[14px]">
            {isPositive ? "arrow_upward" : "arrow_downward"}
          </span>
          {Math.abs(delta!)}%
        </div>
      )}
      <p className="text-label-caps text-on-surface-variant mb-2">{label}</p>
      <p className="text-data-lg text-primary flex items-center gap-1">
        {icon && (
          <span className="material-symbols-outlined text-[16px] text-primary">{icon}</span>
        )}
        {value}
        {unit && <span className="text-data-sm text-on-surface-variant ml-1">{unit}</span>}
      </p>
    </div>
  );
}
