"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ZAxis,
  Legend,
} from "recharts";
import { listings } from "@/lib/seed";

const COLORS: Record<string, string> = {
  cars24: "#e6c487",
  spinny: "#10b981",
  cardekho: "#a855f7",
};

export function PriceScatter() {
  const byPlatform = (["cars24", "spinny", "cardekho"] as const).map((p) => ({
    name: p === "cars24" ? "CARS24" : p === "spinny" ? "Spinny" : "CarDekho",
    key: p,
    data: listings
      .filter((l) => l.platform === p)
      .map((l) => ({
        x: Math.round(l.km_driven / 1000),
        y: Math.round(l.listed_price_inr / 1e5 * 10) / 10,
        model: `${l.make} ${l.model}`,
      })),
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <ScatterChart margin={{ top: 8, right: 16, bottom: 16, left: 0 }}>
        <CartesianGrid stroke="#1c2b3c" strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="x"
          name="KM"
          unit="k"
          stroke="#d0c5b5"
          fontSize={11}
          tick={{ fill: "#d0c5b5" }}
          label={{
            value: "Kilometers Driven",
            position: "insideBottom",
            offset: -8,
            fill: "#d0c5b5",
            fontSize: 11,
            style: { textTransform: "uppercase", letterSpacing: "0.05em" },
          }}
        />
        <YAxis
          type="number"
          dataKey="y"
          name="Price"
          unit="L"
          stroke="#d0c5b5"
          fontSize={11}
          tick={{ fill: "#d0c5b5" }}
          label={{
            value: "Price (₹ L)",
            angle: -90,
            position: "insideLeft",
            offset: 16,
            fill: "#d0c5b5",
            fontSize: 11,
            style: { textTransform: "uppercase", letterSpacing: "0.05em" },
          }}
        />
        <ZAxis range={[40, 40]} />
        <Tooltip
          cursor={{ strokeDasharray: "3 3", stroke: "#c9a96e" }}
          contentStyle={{
            background: "#0d1c2d",
            border: "1px solid #4d463a",
            borderRadius: 4,
            fontSize: 12,
            fontFamily: "JetBrains Mono",
          }}
          formatter={(value, name) => {
            if (name === "x") return [`${value}k km`, "KM"];
            if (name === "y") return [`₹${value}L`, "Price"];
            return [String(value), String(name)];
          }}
          labelFormatter={() => ""}
        />
        <Legend
          verticalAlign="top"
          height={32}
          iconType="circle"
          formatter={(v) => <span style={{ color: "#d0c5b5", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>{v}</span>}
        />
        {byPlatform.map((p) => (
          <Scatter key={p.key} name={p.name} data={p.data} fill={COLORS[p.key]} fillOpacity={0.7} />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  );
}
