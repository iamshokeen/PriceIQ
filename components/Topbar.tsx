"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

const CITIES = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Pune"];

export function Topbar() {
  const [activeCity, setActiveCity] = useState("Delhi NCR");
  return (
    <header className="h-16 flex justify-between items-center px-6 bg-surface-dim border-b border-outline-variant sticky top-0 z-40">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3 bg-surface-container-low px-4 py-1.5 rounded border border-outline-variant w-96">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 focus:outline-none text-body-sm w-full placeholder:text-on-surface-variant"
            placeholder="Search by model, registration, or listing ID…"
            type="text"
          />
        </div>
        <nav className="flex gap-6">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCity(c)}
              className={cx(
                "text-label-caps transition-all pb-2",
                activeCity === c
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface-variant hover:text-primary"
              )}
            >
              {c}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-outline-variant bg-surface-container-low">
          <span className="w-2 h-2 bg-good rounded-full pulse-dot" />
          <span className="text-data-sm text-on-surface-variant">Updated 4h ago</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded transition-colors text-on-surface-variant hover:text-primary">
          <span className="material-symbols-outlined text-[20px]">refresh</span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded transition-colors text-on-surface-variant hover:text-primary relative">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
        </button>
        <div className="h-8 w-[1px] bg-outline-variant mx-1" />
        <button className="flex items-center gap-2 px-2 py-1 hover:bg-surface-container-high rounded transition-colors">
          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary text-sm font-semibold">
            SS
          </div>
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">expand_more</span>
        </button>
      </div>
    </header>
  );
}
