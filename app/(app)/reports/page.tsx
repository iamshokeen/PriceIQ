import { cx } from "@/lib/format";

interface Report {
  id: string;
  title: string;
  category: "Market Volatility" | "Inventory Efficiency" | "Regional";
  status: "active" | "draft";
  primaryMetric: { label: string; value: string };
  secondaryMetric: { label: string; value: string };
  date: string;
}

const REPORTS: Report[] = [
  {
    id: "r-001",
    title: "Quarterly Market Volatility",
    category: "Market Volatility",
    status: "active",
    primaryMetric: { label: "Volatility Index", value: "0.842" },
    secondaryMetric: { label: "Delta", value: "-2.4%" },
    date: "Apr 1 – Jun 30",
  },
  {
    id: "r-002",
    title: "Inventory Parity Matrix",
    category: "Inventory Efficiency",
    status: "active",
    primaryMetric: { label: "Avg Duration", value: "₹42.5M" },
    secondaryMetric: { label: "Trend", value: "Stable" },
    date: "May 1 – May 30",
  },
  {
    id: "r-003",
    title: "Regional Price Drift",
    category: "Regional",
    status: "active",
    primaryMetric: { label: "Primary Region", value: "Delhi" },
    secondaryMetric: { label: "Drift %", value: "+5.8%" },
    date: "May 1 – May 30",
  },
  {
    id: "r-004",
    title: "Efficiency Score Audit",
    category: "Inventory Efficiency",
    status: "active",
    primaryMetric: { label: "Avg Rank", value: "#14" },
    secondaryMetric: { label: "Score", value: "92/100" },
    date: "Annual · 2025",
  },
  {
    id: "r-005",
    title: "Luxury Segment Analysis",
    category: "Market Volatility",
    status: "draft",
    primaryMetric: { label: "Sample Size", value: "—" },
    secondaryMetric: { label: "Margin Impact", value: "—" },
    date: "Dec 1 – Dec 30, 2025",
  },
];

const CATEGORIES = ["All", "Market Volatility", "Inventory Efficiency"];

export default function ReportsPage() {
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-headline-md">Reports Dashboard</h1>
          <p className="text-body-sm text-on-surface-variant">Analyse historical pricing trends and inventory movements.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-label-caps text-on-surface-variant">TOTAL REPORTS</p>
            <p className="text-data-lg text-primary">124</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded text-label-caps font-semibold hover:bg-primary-container">
            <span className="material-symbols-outlined text-[16px]">add</span>
            Generate new report
          </button>
        </div>
      </div>

      <div className="bg-surface-container border-l-4 border-l-primary border border-outline-variant p-4 flex items-start gap-3">
        <span
          className="material-symbols-outlined text-primary text-[20px] mt-0.5"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          auto_awesome
        </span>
        <p className="text-body-sm">
          <span className="text-primary font-semibold">AI Recommendation:</span> Your &lsquo;Price Parity&rsquo; reports are showing a 14% uplift in the Gurgaon sector. Generate a deep-dive.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-label-caps text-on-surface-variant">FILTER BY CATEGORY</span>
        <div className="flex gap-2">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              className={cx(
                "px-3 py-1.5 text-label-caps rounded border",
                i === 0
                  ? "bg-primary text-on-primary border-primary"
                  : "border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <span className="text-body-sm text-on-surface-variant ml-auto">
          Showing latest reports for 30 days
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {REPORTS.map((r) => (
          <div
            key={r.id}
            className="bg-surface-container border border-outline-variant rounded overflow-hidden hover:border-primary/50 transition-colors"
          >
            <div className="h-32 bg-gradient-to-br from-surface-container-high to-surface-container-low border-b border-outline-variant relative">
              <div className="absolute top-3 right-3">
                {r.status === "active" ? (
                  <span className="px-2 py-0.5 bg-good/15 border border-good/30 rounded text-[10px] text-good uppercase tracking-wider">
                    ACTIVE
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-warn/15 border border-warn/30 rounded text-[10px] text-warn uppercase tracking-wider">
                    DRAFT
                  </span>
                )}
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-15">
                <span className="material-symbols-outlined text-[80px] text-primary">monitoring</span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-label-caps text-on-surface-variant">{r.category.toUpperCase()}</p>
              <h3 className="text-headline-sm mt-1">{r.title}</h3>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div>
                  <p className="text-label-caps text-on-surface-variant">{r.primaryMetric.label.toUpperCase()}</p>
                  <p className="text-data-md text-primary mt-0.5">{r.primaryMetric.value}</p>
                </div>
                <div>
                  <p className="text-label-caps text-on-surface-variant">{r.secondaryMetric.label.toUpperCase()}</p>
                  <p className="text-data-md mt-0.5">{r.secondaryMetric.value}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2 pt-3 border-t border-outline-variant">
                <button className="flex-1 text-label-caps text-on-surface-variant hover:text-primary flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">visibility</span>
                  View
                </button>
                <button className="flex-1 text-label-caps text-on-surface-variant hover:text-primary flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                  PDF
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* New Template card */}
        <div className="bg-surface-container-low border border-dashed border-outline-variant rounded flex flex-col items-center justify-center p-8 text-center hover:border-primary cursor-pointer transition-colors">
          <span className="material-symbols-outlined text-primary text-[40px]">add_box</span>
          <h3 className="text-headline-sm mt-3">New Template</h3>
          <p className="text-body-sm text-on-surface-variant mt-1">
            Start from scratch or choose a pre-defined layout.
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center text-body-sm text-on-surface-variant pt-2">
        <span>Showing {REPORTS.length} of 124 reports</span>
        <div className="flex gap-1">
          {[1, 2, 3, "→"].map((p, i) => (
            <button
              key={i}
              className={cx(
                "w-8 h-8 rounded text-data-sm",
                p === 1 ? "bg-primary text-on-primary" : "border border-outline-variant hover:bg-surface-container-high"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
