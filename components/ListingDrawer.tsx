"use client";

import { useEffect } from "react";
import { cx, inrFull, inrCompact, km } from "@/lib/format";
import type { ScoredListing } from "@/lib/types";
import { listings } from "@/lib/seed";

interface Props {
  listing: ScoredListing | null;
  onClose: () => void;
}

export function ListingDrawer({ listing, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!listing) return null;

  const top3Comparables = listings
    .filter(
      (o) =>
        o.platform !== "cars24" &&
        o.make === listing.make &&
        o.model === listing.model &&
        o.city === listing.city &&
        o.fuel_type === listing.fuel_type
    )
    .map((o) => ({
      ...o,
      similarity:
        1 -
        (Math.abs(o.model_year - listing.model_year) * 0.1 +
          Math.abs(o.km_driven - listing.km_driven) / 100000 +
          Math.abs(o.listed_price_inr - listing.listed_price_inr) / listing.listed_price_inr) / 3,
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);

  const maxShap = Math.max(...listing.shap_contributions.map((s) => Math.abs(s.impact_inr)));

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="flex-1 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="w-[560px] bg-surface-container border-l border-outline-variant overflow-y-auto">
        <div className="sticky top-0 bg-surface-container border-b border-outline-variant px-6 py-4 flex items-start justify-between z-10">
          <div>
            <h2 className="text-headline-sm">
              {listing.make} {listing.model} {listing.variant}
            </h2>
            <p className="text-label-caps text-on-surface-variant mt-1">
              LISTING ID · {listing.listing_id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center hover:bg-surface-container-high rounded transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Car photo placeholder */}
          <div className="aspect-video bg-gradient-to-br from-surface-container-high to-surface-container-low rounded border border-outline-variant flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[120px] text-primary/30"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              directions_car
            </span>
          </div>

          {/* Price comparison */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-low border border-outline-variant p-4 rounded">
              <p className="text-label-caps text-on-surface-variant mb-2">CURRENT PRICE</p>
              <p className="text-data-lg" style={{ fontSize: 28 }}>
                {inrCompact(listing.listed_price_inr)}
              </p>
            </div>
            <div className="bg-primary/10 border border-primary p-4 rounded">
              <p className="text-label-caps text-primary mb-2">RECOMMENDED</p>
              <p className="text-data-lg text-primary" style={{ fontSize: 28 }}>
                {inrCompact(listing.recommended_price)}
              </p>
              <p className="text-data-sm text-primary mt-1">
                {listing.recommended_price > listing.listed_price_inr ? "+" : ""}
                {inrCompact(listing.recommended_price - listing.listed_price_inr)}
              </p>
            </div>
          </div>

          {/* Metric strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-surface-container-low border border-outline-variant p-3 rounded">
              <p className="text-label-caps text-on-surface-variant mb-1">FAIR VALUE</p>
              <p className="text-data-md text-primary">{inrCompact(listing.predicted_fair_value_inr)}</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant p-3 rounded">
              <p className="text-label-caps text-on-surface-variant mb-1">90% CI BAND</p>
              <p className="text-data-md text-primary">
                ±{inrCompact(listing.fair_value_upper_inr - listing.predicted_fair_value_inr)}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant p-3 rounded">
              <p className="text-label-caps text-on-surface-variant mb-1">CONFIDENCE</p>
              <p className="text-data-md text-primary uppercase">{listing.confidence}</p>
            </div>
          </div>

          {/* Spec strip */}
          <div className="grid grid-cols-4 gap-3 text-body-sm">
            <div>
              <p className="text-label-caps text-on-surface-variant mb-1">YEAR</p>
              <p className="text-data-md">{listing.model_year}</p>
            </div>
            <div>
              <p className="text-label-caps text-on-surface-variant mb-1">KM</p>
              <p className="text-data-md">{km(listing.km_driven)}</p>
            </div>
            <div>
              <p className="text-label-caps text-on-surface-variant mb-1">FUEL</p>
              <p className="text-data-md">{listing.fuel_type}</p>
            </div>
            <div>
              <p className="text-label-caps text-on-surface-variant mb-1">OWNER</p>
              <p className="text-data-md">{listing.owner_number}</p>
            </div>
          </div>

          {/* SHAP-style waterfall */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">science</span>
              <h3 className="text-headline-sm">Why this price?</h3>
            </div>
            <div className="space-y-2">
              {listing.shap_contributions
                .sort((a, b) => Math.abs(b.impact_inr) - Math.abs(a.impact_inr))
                .map((c) => {
                  const positive = c.impact_inr > 0;
                  const width = Math.abs(c.impact_inr) / maxShap * 100;
                  return (
                    <div key={c.feature} className="flex items-center gap-3">
                      <span className="text-body-sm w-32 text-on-surface-variant">{c.feature}</span>
                      <div className="flex-1 h-5 bg-surface-container-lowest rounded relative flex items-center">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant" />
                        <div
                          className={cx(
                            "h-full rounded",
                            positive ? "bg-good/40 ml-[50%]" : "bg-bad/40 mr-[50%] ml-auto"
                          )}
                          style={{ width: `${width / 2}%` }}
                        />
                      </div>
                      <span className={cx("text-data-sm w-20 text-right", positive ? "text-good" : "text-bad")}>
                        {positive ? "+" : ""}{inrCompact(c.impact_inr)}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Comparables */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-[20px]">compare</span>
              <h3 className="text-headline-sm">Top {top3Comparables.length} Comparables</h3>
            </div>
            <div className="space-y-2">
              {top3Comparables.length === 0 && (
                <p className="text-body-sm text-on-surface-variant italic">
                  No comparable listings on competitor platforms.
                </p>
              )}
              {top3Comparables.map((c) => (
                <div
                  key={c.listing_id}
                  className="bg-surface-container-low border border-outline-variant p-3 rounded flex items-center justify-between"
                >
                  <div>
                    <p className="text-label-caps text-on-surface-variant">
                      {c.platform.toUpperCase()} · {c.model_year} · {c.fuel_type}
                    </p>
                    <p className="text-data-md mt-1">
                      {inrCompact(c.listed_price_inr)} · {km(c.km_driven)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-label-caps text-on-surface-variant">SIMILARITY</p>
                    <p className="text-data-md text-primary">{(c.similarity * 100).toFixed(0)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI recommendation */}
          <div className="bg-primary/5 border border-primary/30 border-l-4 border-l-primary p-4 rounded">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="material-symbols-outlined text-primary text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
              <h4 className="text-headline-sm text-primary">AI Recommendation</h4>
            </div>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              {listing.gap_label === "underpriced" &&
                `This unit is ${Math.abs(listing.price_gap_pct)}% below fair value. With ${listing.days_on_lot} days on lot, current pricing is leaking margin. Raise to ${inrFull(listing.recommended_price)} to align with the blended market median (${listing.comparables_found} comparables found).`}
              {listing.gap_label === "overpriced" &&
                `This unit is ${listing.price_gap_pct}% above fair value with ${listing.days_on_lot} days on lot. Reduce list price by ${inrCompact(listing.listed_price_inr - listing.recommended_price)} to ${inrFull(listing.recommended_price)} to clear inventory. ${listing.comparables_found} comparables support this adjustment.`}
              {listing.gap_label === "fairly_priced" &&
                `Price is within market band (±5% of fair value). ${listing.comparables_found} comparables analysed. No action recommended.`}
            </p>
          </div>

          {/* Footer actions */}
          <div className="flex gap-3 pt-4 border-t border-outline-variant">
            <button className="flex-1 bg-primary text-on-primary py-2.5 rounded font-semibold hover:bg-primary-container transition-colors">
              Apply Recommendation
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2.5 border border-outline-variant rounded text-on-surface-variant hover:bg-surface-container-high transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
