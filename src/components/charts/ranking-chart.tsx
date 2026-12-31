"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type RankingChartProps = {
  data: { name: string; value: number }[];
  label: string;
  format?: (value: number) => string;
};

// the best few, as horizontal bars with the names on the left
export function RankingChart({ data, label, format = String }: RankingChartProps) {
  return (
    <div className="w-full text-muted-foreground" style={{ height: Math.max(160, data.length * 44) }} role="img" aria-label={label}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={120} tickLine={false} axisLine={false} tick={{ fill: "currentColor", fontSize: 12 }} />
          <Tooltip
            cursor={{ fill: "currentColor", fillOpacity: 0.08 }}
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}
            formatter={(value) => [format(Number(value)), label]}
          />
          <Bar dataKey="value" fill="var(--secondary)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
