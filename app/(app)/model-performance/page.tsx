import { FeatureImportance } from "@/components/FeatureImportance";
import { ResidualsScatter } from "@/components/ResidualsScatter";

const METRICS = [
  { label: "MAE (₹)", value: "₹14.2k", delta: "+1.8%", trend: "good", note: "Mean Absolute Error" },
  { label: "MAPE (%)", value: "4.12%", delta: "+0.4%", trend: "good", note: "Mean Avg % Error" },
  { label: "R² Score", value: "0.942", delta: "−0.3%", trend: "warn", note: "Coefficient of Det." },
];

export default function ModelPerformancePage() {
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-headline-md">Model Analytics</h1>
          <p className="text-body-sm text-on-surface-variant">
            LightGBM fair-value model · trained on 8,920 competitor listings.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div>
            <p className="text-label-caps text-on-surface-variant">VALIDATION SET</p>
            <p className="text-data-md">8,924</p>
          </div>
          <div>
            <p className="text-label-caps text-on-surface-variant">SAMPLE SIZE</p>
            <p className="text-data-md">42,901</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {METRICS.map((m) => (
          <div key={m.label} className="bg-surface-container border border-outline-variant rounded p-5 relative">
            <p className="text-label-caps text-on-surface-variant mb-2">{m.label.toUpperCase()}</p>
            <p className="text-data-lg text-primary" style={{ fontSize: 32 }}>
              {m.value}
            </p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-outline-variant">
              <span className="text-data-sm text-on-surface-variant">{m.note}</span>
              <span className={m.trend === "good" ? "text-good text-data-sm" : "text-warn text-data-sm"}>
                {m.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <section className="col-span-2 bg-surface-container border border-outline-variant p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-headline-sm uppercase tracking-tight">Feature Importance (Top 11)</h3>
            <span className="text-label-caps text-on-surface-variant">SHAP-DERIVED</span>
          </div>
          <FeatureImportance />
        </section>

        <section className="bg-surface-container border border-outline-variant p-6">
          <h3 className="text-headline-sm uppercase tracking-tight mb-4">Residuals Analysis</h3>
          <ResidualsScatter />
          <p className="text-[12px] text-on-surface-variant mt-2 text-center">
            Diagonal line = perfect prediction (y = x).
          </p>
        </section>
      </div>

      <div className="bg-surface-container border-l-4 border-l-primary border border-outline-variant p-4 flex items-start gap-3">
        <span
          className="material-symbols-outlined text-primary text-[20px] mt-0.5"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          auto_awesome
        </span>
        <div className="flex-1">
          <p className="text-body-sm">
            <span className="text-primary font-semibold">AI Recommendation:</span> Current model shows high sensitivity to &lsquo;Vehicle Age&rsquo; in the Delhi NCR region. Data drift detected in the Sedan segment post-Q1. Recommend retraining with updated rental-liquidity data to reduce MAE in the 10L–15L bracket.
          </p>
        </div>
      </div>

      <div className="bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between text-body-sm">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-label-caps text-on-surface-variant">STATUS</p>
            <p className="text-good flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-good rounded-full pulse-dot" />
              SYNCHRONIZED
            </p>
          </div>
          <div>
            <p className="text-label-caps text-on-surface-variant">LAST TRAINED</p>
            <p className="text-data-md">Oct 26, 2024 · 18:32 IST</p>
          </div>
          <div>
            <p className="text-label-caps text-on-surface-variant">ALG. STABILITY</p>
            <p className="text-data-md">High</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-outline-variant rounded text-label-caps hover:bg-surface-container-high">
            EXPORT ANALYSIS
          </button>
          <button className="px-4 py-2 bg-primary text-on-primary rounded text-label-caps font-semibold hover:bg-primary-container">
            RETRAIN MODEL
          </button>
        </div>
      </div>
    </>
  );
}
