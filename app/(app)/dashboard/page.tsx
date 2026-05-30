import { KpiCard } from "@/components/KpiCard";
import { PriceScatter } from "@/components/PriceScatter";
import {
  kpiSummary,
  marketPulseBullets,
  topUnderpriced,
  topOverpricedStale,
} from "@/lib/seed";
import { inrCompact } from "@/lib/format";

export default function DashboardPage() {
  const kpi = kpiSummary();
  const pulse = marketPulseBullets();
  const under = topUnderpriced(5);
  const over = topOverpricedStale(5);
  const maxUnderGap = Math.max(...under.map((u) => Math.abs(u.price_gap_pct)));

  return (
    <>
      {/* Hero KPI Strip */}
      <section className="grid grid-cols-6 gap-4">
        <KpiCard label="Analysed Listings" value={kpi.analysed.toLocaleString("en-IN")} />
        <KpiCard
          label="Total Opportunity"
          value={inrCompact(kpi.opportunityInr)}
          delta={12}
          invertDeltaColor={false}
        />
        <KpiCard label="% Underpriced" value={`${kpi.underpricedPct}%`} delta={-3} invertDeltaColor />
        <KpiCard label="% Overpriced" value={`${kpi.overpricedPct}%`} delta={2} invertDeltaColor />
        <KpiCard label="Avg Days on Lot" value={String(kpi.avgDaysOnLot)} unit="days" />
        <KpiCard label="Data Freshness" value={kpi.dataFreshness} icon="history" />
      </section>

      {/* AI Market Pulse */}
      <section className="bg-surface-container border-l-4 border-l-primary border border-outline-variant p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[120px]">auto_awesome</span>
        </div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
            <h2 className="text-headline-sm text-primary">AI Market Intelligence Pulse</h2>
          </div>
          <button className="flex items-center gap-1 px-4 py-1.5 border border-primary text-primary text-label-caps rounded hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-[14px]">refresh</span>
            REGENERATE
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {pulse.map((bullet, i) => (
            <div
              key={i}
              className="flex gap-2 p-3 bg-surface-container-high rounded border border-outline-variant/30"
            >
              <span className="text-primary font-bold">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-body-sm text-on-surface-variant leading-snug">{bullet}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Row: Underpriced bar + Overpriced table */}
      <div className="grid grid-cols-10 gap-6">
        <div className="col-span-6 bg-surface-container border border-outline-variant p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-headline-sm uppercase tracking-tight">Top 5 Underpriced Segments</h3>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-label-caps text-on-surface-variant">Price Gap (%)</span>
            </div>
          </div>
          <div className="space-y-5">
            {under.map((u) => (
              <div key={u.listing_id} className="space-y-1">
                <div className="flex justify-between text-body-sm">
                  <span className="font-medium">
                    {u.make} {u.model} ({u.variant})
                  </span>
                  <span className="text-data-sm text-good">{u.price_gap_pct}%</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-surface-variant rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${Math.min(100, (Math.abs(u.price_gap_pct) / maxUnderGap) * 100)}%` }}
                    />
                  </div>
                  <span className="px-2 py-[2px] bg-surface-container-highest border border-outline-variant rounded text-data-sm text-primary">
                    {inrCompact(Math.abs(u.predicted_fair_value_inr - u.listed_price_inr))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-4 bg-surface-container border border-outline-variant p-6">
          <h3 className="text-headline-sm uppercase tracking-tight mb-6">Top Overpriced + Stale</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th className="py-2 text-label-caps text-on-surface-variant">Model</th>
                  <th className="py-2 text-label-caps text-on-surface-variant text-right">Gap %</th>
                  <th className="py-2 text-label-caps text-on-surface-variant text-right">DoL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {over.map((o) => (
                  <tr key={o.listing_id} className="hover:bg-surface-container-high transition-colors">
                    <td className="py-3 text-body-sm">
                      {o.make} {o.model}
                      <div className="text-[11px] text-on-surface-variant">{o.variant} · {o.city}</div>
                    </td>
                    <td className="py-3 text-right text-data-sm text-error">+{o.price_gap_pct}%</td>
                    <td className="py-3 text-right text-data-sm">{o.days_on_lot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Scatter Plot */}
      <section className="bg-surface-container border border-outline-variant p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-headline-sm uppercase tracking-tight">
              Price vs Kilometers Distribution
            </h3>
            <p className="text-body-sm text-on-surface-variant">
              CARS24 listings overlaid against Spinny and CarDekho market positions
            </p>
          </div>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-3">
          <PriceScatter />
        </div>
      </section>

      {/* Bottom Ticker */}
      <div className="h-12 bg-surface-container-high border-t border-outline-variant fixed bottom-0 left-[260px] right-0 z-30 flex items-center overflow-hidden">
        <div className="flex-none bg-primary text-on-primary px-4 text-label-caps h-full flex items-center z-10">
          LIVE ALERTS
        </div>
        <div className="ticker-scroll whitespace-nowrap flex items-center gap-10 text-on-surface-variant text-data-sm uppercase pl-6">
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-error rounded-full" />New price floor set for Maruti Baleno in Bangalore</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-good rounded-full" />12 new luxury SUVs listed below market parity in Mumbai</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" />AI repricing recommendation generated for 142 units in Delhi</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-error rounded-full" />Critical: 5 listings in Hyderabad over parity by &gt;20%</span>
          <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-good rounded-full" />Spinny dropped Hyundai hatchback prices 2% week-over-week</span>
        </div>
      </div>
      <div className="h-12" />
    </>
  );
}
