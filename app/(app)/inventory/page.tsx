"use client";

import { useMemo, useState } from "react";
import { scoredListings } from "@/lib/seed";
import type { ScoredListing, BodyType, City, FuelType } from "@/lib/types";
import { GapChip } from "@/components/GapChip";
import { ListingDrawer } from "@/components/ListingDrawer";
import { inrCompact, km, cx } from "@/lib/format";

const CITIES: City[] = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Pune"];
const BODIES: BodyType[] = ["Hatchback", "Sedan", "SUV", "MPV", "Luxury"];
const FUELS: FuelType[] = ["Petrol", "Diesel", "CNG", "Electric"];
type GapFilter = "all" | "underpriced" | "fairly_priced" | "overpriced";

export default function InventoryPage() {
  const [city, setCity] = useState<City | "all">("all");
  const [body, setBody] = useState<BodyType | "all">("all");
  const [fuel, setFuel] = useState<FuelType | "all">("all");
  const [gap, setGap] = useState<GapFilter>("all");
  const [open, setOpen] = useState<ScoredListing | null>(null);

  const filtered = useMemo(() => {
    return scoredListings.filter((l) => {
      if (city !== "all" && l.city !== city) return false;
      if (body !== "all" && l.body_type !== body) return false;
      if (fuel !== "all" && l.fuel_type !== fuel) return false;
      if (gap !== "all" && l.gap_label !== gap) return false;
      return true;
    });
  }, [city, body, fuel, gap]);

  return (
    <>
      <div className="flex gap-6">
        {/* Filter rail */}
        <aside className="w-64 bg-surface-container border border-outline-variant p-4 space-y-5 self-start">
          <div>
            <h3 className="text-label-caps mb-2">INVENTORY STATUS</h3>
            <div className="space-y-1.5">
              {(["all", "underpriced", "fairly_priced", "overpriced"] as GapFilter[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGap(g)}
                  className={cx(
                    "block w-full text-left px-3 py-1.5 text-body-sm rounded border transition-colors",
                    gap === g
                      ? "bg-primary/10 border-primary text-primary"
                      : "border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
                  )}
                >
                  {g === "all" ? "All listings" : g === "fairly_priced" ? "Fair priced" : g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-label-caps mb-2">CITY</h3>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value as City | "all")}
              className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-body-sm focus:outline-none focus:border-primary"
            >
              <option value="all">All cities</option>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <h3 className="text-label-caps mb-2">BODY TYPE</h3>
            <select
              value={body}
              onChange={(e) => setBody(e.target.value as BodyType | "all")}
              className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2 text-body-sm focus:outline-none focus:border-primary"
            >
              <option value="all">All body types</option>
              {BODIES.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <h3 className="text-label-caps mb-2">FUEL TYPE</h3>
            <div className="flex flex-wrap gap-1.5">
              {(["all", ...FUELS] as Array<FuelType | "all">).map((f) => (
                <button
                  key={f}
                  onClick={() => setFuel(f)}
                  className={cx(
                    "px-3 py-1 text-data-sm rounded border transition-colors",
                    fuel === f
                      ? "bg-primary/10 border-primary text-primary"
                      : "border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
                  )}
                >
                  {f === "all" ? "All" : f}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => { setCity("all"); setBody("all"); setFuel("all"); setGap("all"); }}
            className="w-full mt-2 px-3 py-2 text-label-caps text-on-surface-variant border border-outline-variant rounded hover:bg-surface-container-high"
          >
            Reset filters
          </button>
        </aside>

        {/* Table */}
        <div className="flex-1 bg-surface-container border border-outline-variant">
          <div className="px-5 py-4 flex justify-between items-center border-b border-outline-variant">
            <div>
              <h2 className="text-headline-sm">Inventory Explorer</h2>
              <p className="text-body-sm text-on-surface-variant">
                {filtered.length.toLocaleString("en-IN")} CARS24 listings
                {city !== "all" ? ` · ${city}` : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 border border-outline-variant rounded text-label-caps text-on-surface-variant hover:bg-surface-container-high">
                Export CSV
              </button>
              <button className="px-4 py-1.5 bg-primary text-on-primary rounded text-label-caps font-semibold hover:bg-primary-container">
                Generate AI insight
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant">Listing ID</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant">Model</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">Year</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">KM</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant">City</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">Price</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">Fair Value</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">Gap</th>
                  <th className="px-4 py-3 text-label-caps text-on-surface-variant text-right">DoL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filtered.slice(0, 100).map((l) => (
                  <tr
                    key={l.listing_id}
                    onClick={() => setOpen(l)}
                    className="cursor-pointer hover:bg-surface-container-high transition-colors"
                  >
                    <td className="px-4 py-3 text-data-sm text-on-surface-variant">{l.listing_id}</td>
                    <td className="px-4 py-3 text-body-sm">
                      <div className="font-medium">{l.make} {l.model}</div>
                      <div className="text-[11px] text-on-surface-variant">{l.variant} · {l.fuel_type} · {l.transmission}</div>
                    </td>
                    <td className="px-4 py-3 text-data-sm text-right">{l.model_year}</td>
                    <td className="px-4 py-3 text-data-sm text-right">{km(l.km_driven)}</td>
                    <td className="px-4 py-3 text-body-sm">{l.city}</td>
                    <td className="px-4 py-3 text-data-sm text-right">{inrCompact(l.listed_price_inr)}</td>
                    <td className="px-4 py-3 text-data-sm text-right text-primary">{inrCompact(l.predicted_fair_value_inr)}</td>
                    <td className="px-4 py-3 text-right"><GapChip pct={l.price_gap_pct} /></td>
                    <td className={cx(
                      "px-4 py-3 text-data-sm text-right",
                      l.days_on_lot > 30 ? "text-error" : l.days_on_lot > 20 ? "text-warn" : ""
                    )}>{l.days_on_lot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-3 border-t border-outline-variant flex justify-between items-center text-body-sm text-on-surface-variant">
            <span>Showing first 100 of {filtered.length.toLocaleString("en-IN")}</span>
            <span className="text-data-sm">Click any row for detail & AI repricing</span>
          </div>
        </div>
      </div>

      <ListingDrawer listing={open} onClose={() => setOpen(null)} />
    </>
  );
}
