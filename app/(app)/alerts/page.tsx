"use client";

import { alertsList } from "@/lib/seed";
import type { Alert } from "@/lib/types";
import { inrCompact, cx } from "@/lib/format";

const SEVERITY = {
  red: {
    border: "border-l-error",
    bg: "bg-error/5",
    dot: "bg-error",
    label: "IMMEDIATE ACTION",
    icon: "warning",
  },
  amber: {
    border: "border-l-warn",
    bg: "bg-warn/5",
    dot: "bg-warn",
    label: "REVIEW NEEDED",
    icon: "schedule",
  },
  green: {
    border: "border-l-good",
    bg: "bg-good/5",
    dot: "bg-good",
    label: "HEALTHY",
    icon: "check_circle",
  },
} as const;

function AlertCard({ a }: { a: Alert }) {
  const sev = SEVERITY[a.severity];
  const hasPrice = a.current_price_inr && a.recommended_price_inr;
  return (
    <div className={cx("border border-outline-variant border-l-4 rounded p-4 space-y-3", sev.border, sev.bg)}>
      <div className="flex items-start gap-2">
        <span className={cx("material-symbols-outlined text-[18px] mt-0.5", `text-${a.severity === "red" ? "error" : a.severity === "amber" ? "warn" : "good"}`)}>
          {sev.icon}
        </span>
        <div className="flex-1">
          <p className="text-body-sm font-semibold leading-snug">{a.title}</p>
          {a.listing_ids.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {a.listing_ids.map((id) => (
                <span key={id} className="px-1.5 py-0.5 bg-surface-container-high border border-outline-variant rounded text-[10px] text-data-sm">
                  {id}
                </span>
              ))}
            </div>
          )}
        </div>
        <span className="text-[10px] text-on-surface-variant">{a.created_at}</span>
      </div>

      {hasPrice && (
        <div className="grid grid-cols-2 gap-2 text-data-sm">
          <div className="bg-surface-container-low border border-outline-variant rounded p-2">
            <p className="text-[10px] text-on-surface-variant uppercase">Current</p>
            <p className="text-body-sm">{inrCompact(a.current_price_inr!)}</p>
          </div>
          <div className="bg-primary/10 border border-primary/30 rounded p-2">
            <p className="text-[10px] text-primary uppercase">Recommended</p>
            <p className="text-body-sm text-primary">{inrCompact(a.recommended_price_inr!)}</p>
          </div>
        </div>
      )}

      <p className="text-[12px] text-on-surface-variant leading-snug">{a.detail}</p>

      <div className="flex gap-2 pt-1">
        {a.severity === "red" && (
          <>
            <button className="flex-1 bg-primary text-on-primary py-1.5 text-label-caps rounded font-semibold hover:bg-primary-container">
              APPLY PRICE
            </button>
            <button className="flex-1 border border-outline-variant text-on-surface py-1.5 text-label-caps rounded hover:bg-surface-container-high">
              REVIEW DATA
            </button>
          </>
        )}
        {a.severity === "amber" && (
          <>
            <button className="flex-1 bg-primary text-on-primary py-1.5 text-label-caps rounded font-semibold hover:bg-primary-container">
              MATCH PRICE
            </button>
            <button className="flex-1 border border-outline-variant text-on-surface py-1.5 text-label-caps rounded hover:bg-surface-container-high">
              IGNORE
            </button>
          </>
        )}
        {a.severity === "green" && (
          <button className="flex-1 border border-good/40 text-good py-1.5 text-label-caps rounded hover:bg-good/10">
            VIEW FULL REPORT
          </button>
        )}
      </div>
    </div>
  );
}

export default function AlertsPage() {
  const all = alertsList();
  const red = all.filter((a) => a.severity === "red");
  const amber = all.filter((a) => a.severity === "amber");
  const green = all.filter((a) => a.severity === "green");

  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-headline-md">Operational Alerts</h1>
          <p className="text-body-sm text-on-surface-variant">Actionable items requiring attention or oversight.</p>
        </div>
        <div className="flex gap-2">
          {["All", "Overpriced+Stale", "Underpriced+Fast", "Data Quality", "Competitor Move", "Stale Data"].map((p, i) => (
            <button
              key={p}
              className={cx(
                "px-3 py-1.5 text-label-caps rounded border",
                i === 0
                  ? "bg-primary text-on-primary border-primary"
                  : "border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-label-caps text-error flex items-center gap-2">
              <span className="w-2 h-2 bg-error rounded-full pulse-dot" />
              {SEVERITY.red.label}
            </h3>
            <span className="text-data-sm text-error font-semibold">{red.length}</span>
          </div>
          <div className="space-y-3">
            {red.map((a) => <AlertCard key={a.id} a={a} />)}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-label-caps text-warn flex items-center gap-2">
              <span className="w-2 h-2 bg-warn rounded-full" />
              {SEVERITY.amber.label}
            </h3>
            <span className="text-data-sm text-warn font-semibold">{amber.length}</span>
          </div>
          <div className="space-y-3">
            {amber.map((a) => <AlertCard key={a.id} a={a} />)}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-label-caps text-good flex items-center gap-2">
              <span className="w-2 h-2 bg-good rounded-full" />
              {SEVERITY.green.label}
            </h3>
            <span className="text-data-sm text-good font-semibold">412</span>
          </div>
          <div className="space-y-3">
            {green.map((a) => <AlertCard key={a.id} a={a} />)}
          </div>
        </section>
      </div>
    </>
  );
}
