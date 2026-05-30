"use client";

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";

const DATA = [
  { feature: "Vehicle Age", importance: 0.241 },
  { feature: "Odometer Reading (KM)", importance: 0.198 },
  { feature: "Engine Displacement", importance: 0.143 },
  { feature: "City Tier", importance: 0.097 },
  { feature: "Brand / Make", importance: 0.084 },
  { feature: "Regional Demand Score", importance: 0.063 },
  { feature: "Previous Owners", importance: 0.052 },
  { feature: "Variant Trim", importance: 0.043 },
  { feature: "Fuel Type", importance: 0.038 },
  { feature: "Transmission", importance: 0.024 },
  { feature: "Days on Lot (covariate)", importance: 0.017 },
];

export function FeatureImportance() {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={DATA} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="feature"
          width={180}
          stroke="#d0c5b5"
          fontSize={11}
          tick={{ fill: "#d0c5b5" }}
        />
        <Tooltip
          contentStyle={{
            background: "#0d1c2d",
            border: "1px solid #4d463a",
            fontSize: 12,
            fontFamily: "JetBrains Mono",
          }}
          formatter={(v) => [Number(v).toFixed(3), "Importance"]}
        />
        <Bar dataKey="importance" radius={[0, 2, 2, 0]}>
          {DATA.map((_, i) => (
            <Cell key={i} fill="#c9a96e" fillOpacity={1 - i * 0.06} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
