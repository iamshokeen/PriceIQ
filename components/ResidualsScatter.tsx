"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { scoredListings } from "@/lib/seed";

export function ResidualsScatter() {
  const data = scoredListings.slice(0, 200).map((s) => ({
    x: Math.round(s.predicted_fair_value_inr / 1e5 * 10) / 10,
    y: Math.round(s.listed_price_inr / 1e5 * 10) / 10,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <ScatterChart margin={{ top: 8, right: 16, bottom: 16, left: 8 }}>
        <CartesianGrid stroke="#1c2b3c" strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="x"
          name="Predicted"
          stroke="#d0c5b5"
          fontSize={11}
          tick={{ fill: "#d0c5b5" }}
          label={{
            value: "Predicted (₹ L)",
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
          name="Actual"
          stroke="#d0c5b5"
          fontSize={11}
          tick={{ fill: "#d0c5b5" }}
          label={{
            value: "Actual (₹ L)",
            angle: -90,
            position: "insideLeft",
            offset: 12,
            fill: "#d0c5b5",
            fontSize: 11,
            style: { textTransform: "uppercase", letterSpacing: "0.05em" },
          }}
        />
        <ZAxis range={[28, 28]} />
        <Tooltip
          cursor={{ strokeDasharray: "3 3", stroke: "#c9a96e" }}
          contentStyle={{
            background: "#0d1c2d",
            border: "1px solid #4d463a",
            fontSize: 12,
            fontFamily: "JetBrains Mono",
          }}
          formatter={(value, name) => {
            const k = name === "x" ? "Predicted" : "Actual";
            return [`₹${value}L`, k];
          }}
          labelFormatter={() => ""}
        />
        <ReferenceLine
          stroke="#c9a96e"
          strokeDasharray="4 4"
          segment={[
            { x: 0, y: 0 },
            { x: 100, y: 100 },
          ]}
        />
        <Scatter name="Listing" data={data} fill="#e6c487" fillOpacity={0.7} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
