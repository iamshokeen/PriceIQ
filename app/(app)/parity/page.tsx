"use client";

import { useMemo, useState } from "react";
import { parityMatrix } from "@/lib/seed";
import { cx } from "@/lib/format";

type Opponent = "spinny" | "cardekho" | "blend";

function colorFor(pct: number | null): string {
  if (pct === null) return "bg-surface-container-low border-outline-variant text-on-surface-variant";
  const abs = Math.abs(pct);
  if (abs <= 2) return "bg-surface-container-high border-outline-variant text-on-surface";
  if (pct < 0) {
    if (abs <= 5) return "bg-good/15 border-good/30 text-good";
    if (abs <= 10) return "bg-good/25 border-good/50 text-good";
    return "bg-good/40 border-good text-good";
  } else {
    if (abs <= 5) return "bg-error/15 border-error/30 text-error";
    if (abs <= 10) return "bg-error/25 border-error/50 text-error";
    return "bg-error/40 border-error text-error";
  }
}

export default function ParityPage() {
  const [opponent, setOpponent] = useState<Opponent>("blend");
  const matrix = useMemo(() => parityMatrix(opponent), [opponent]);

  // Top 5 most off-market segments
  const flat = useMemo(
    () =>
      matrix
        .flatMap((r) =>
          r.cells
            .filter((c) => c.pct !== null)
            .map((c) => ({ body: r.body, city: c.city, pct: c.pct!, count: c.count }))
        )
        .sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct))
        .slice(0, 5),
    [matrix]
  );

  return (
    <>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-headline-md">Competitive Parity Matrix</h1>
          <p className="text-body-sm text-on-surface-variant">
            Real-time market price divergence vs primary competitors.
          </p>
        </div>
        <div className="flex bg-surface-container-low border border-outline-variant rounded overflow-hidden">
          {(["spinny", "cardekho", "blend"] as Opponent[]).map((o) => (
            <button
              key={o}
              onClick={() => setOpponent(o)}
              className={cx(
                "px-4 py-2 text-label-caps transition-colors",
                opponent === o
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              {o === "blend" ? "MARKET BLEND" : o === "spinny" ? "SPINNY" : "CARDEKHO"}
            </button>
          ))}
        </div>
      </div>

      <section className="bg-surface-container border border-outline-variant p-6">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-label-caps text-on-surface-variant text-left pb-3">BODY TYPE</th>
              {matrix[0].cells.map((c) => (
                <th key={c.city} className="text-label-caps text-on-surface-variant text-center pb-3">
                  {c.city.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row) => (
              <tr key={row.body}>
                <td className="py-2 pr-4 text-body-sm font-medium">{row.body}</td>
                {row.cells.map((c) => (
                  <td key={c.city} className="py-2 px-1">
                    <div
                      className={cx(
                        "border rounded py-4 text-center transition-colors hover:scale-[1.02] cursor-pointer",
                        colorFor(c.pct)
                      )}
                    >
                      <div className="text-data-md font-semibold">
                        {c.pct === null ? "—" : `${c.pct > 0 ? "+" : ""}${c.pct}%`}
                      </div>
                      <div className="text-[10px] mt-1 opacity-70">{c.count} units</div>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-3 gap-6">
        <section className="col-span-2 bg-surface-container border border-outline-variant p-6">
          <h3 className="text-headline-sm uppercase tracking-tight mb-4">5 Segments Most Off-Market</h3>
          <div className="space-y-3">
            {flat.map((s, i) => (
              <div
                key={i}
                className={cx(
                  "border-l-4 p-3 rounded bg-surface-container-low flex items-start gap-4",
                  s.pct > 0 ? "border-l-error" : "border-l-good"
                )}
              >
                <div className={cx("text-data-lg w-20", s.pct > 0 ? "text-error" : "text-good")}>
                  {s.pct > 0 ? "+" : ""}{s.pct}%
                </div>
                <div className="flex-1">
                  <p className="text-body-sm font-medium">
                    {s.body} · {s.city}
                  </p>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">
                    {s.count} CARS24 units · {s.pct > 0 ? "trading above" : "trading below"} {opponent === "blend" ? "blended market median" : opponent === "spinny" ? "Spinny median" : "CarDekho median"}.
                    {" "}
                    {s.pct > 0
                      ? "Likely sticky pricing — consider segmented price cut."
                      : "Margin leak or aggressive acquisition cost — consider raising list price."}
                  </p>
                </div>
                <button className="text-label-caps text-primary hover:underline">
                  DRILL IN →
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface-container border border-outline-variant p-6">
          <h3 className="text-label-caps text-on-surface-variant mb-3">SUGGESTED ACTIONS</h3>
          <div className="space-y-3">
            <div className="border border-outline-variant rounded p-3">
              <p className="text-body-sm font-medium mb-1">
                <span className="material-symbols-outlined text-primary text-[16px] mr-1 align-middle">tune</span>
                Mass Price Adjustment
              </p>
              <p className="text-[12px] text-on-surface-variant mb-3">
                Apply blended-median repricing to the {flat.length} most divergent segments.
              </p>
              <button className="w-full bg-primary text-on-primary py-2 rounded text-label-caps font-semibold hover:bg-primary-container">
                APPLY SUGGESTIONS
              </button>
            </div>
            <div className="border border-outline-variant rounded p-3">
              <p className="text-body-sm font-medium mb-1">
                <span className="material-symbols-outlined text-primary text-[16px] mr-1 align-middle">local_shipping</span>
                Inventory Transfer
              </p>
              <p className="text-[12px] text-on-surface-variant mb-3">
                Move slow-moving SUV stock from Hyderabad to Bangalore where demand is +22%.
              </p>
              <button className="w-full border border-primary text-primary py-2 rounded text-label-caps hover:bg-primary/10">
                VIEW LOGISTICS
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
