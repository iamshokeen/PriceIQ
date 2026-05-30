"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/format";

type NavItem = { href: string; icon: string; label: string };

const NAV: NavItem[] = [
  { href: "/dashboard", icon: "dashboard", label: "Dashboard" },
  { href: "/inventory", icon: "directions_car", label: "Inventory" },
  { href: "/parity", icon: "compare_arrows", label: "Parity Matrix" },
  { href: "/alerts", icon: "notifications_active", label: "Alerts" },
  { href: "/ai-assistant", icon: "auto_awesome", label: "AI Assistant" },
  { href: "/reports", icon: "assessment", label: "Reports" },
  { href: "/model-performance", icon: "monitoring", label: "Model Performance" },
  { href: "/settings", icon: "settings", label: "Settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-[260px] h-full fixed left-0 top-0 bg-surface border-r border-outline-variant flex flex-col py-6 px-4 z-50">
      <Link href="/dashboard" className="mb-10 flex items-center gap-2">
        <div className="w-9 h-9 bg-primary rounded flex items-center justify-center">
          <span
            className="material-symbols-outlined text-on-primary text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            directions_car
          </span>
        </div>
        <div>
          <h1 className="text-headline-md text-primary leading-none">PriceIQ</h1>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">
            CARS24 Intelligence
          </p>
        </div>
      </Link>

      <nav className="flex-1 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cx(
                "flex items-center gap-3 px-4 py-2 transition-colors",
                active
                  ? "text-primary font-semibold border-r-2 border-primary bg-surface-container-high/40"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
              )}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="text-body-lg">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant flex flex-col gap-1">
        <a className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface" href="#">
          <span className="material-symbols-outlined text-[20px]">help</span>
          <span className="text-body-lg">Support</span>
        </a>
        <a className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface" href="#">
          <span className="material-symbols-outlined text-[20px]">description</span>
          <span className="text-body-lg">Documentation</span>
        </a>
      </div>
    </aside>
  );
}
