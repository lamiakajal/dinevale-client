"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { shortMonth } from "@/lib/chart";
import { formatPrice } from "@/lib/format";

export function MonthlyChart({ data }: { data: { month: string; revenue: number }[] }) {
  return (
    <div className="h-64 w-full text-muted-foreground" role="img" aria-label="Sales for each month">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.15} />
          <XAxis dataKey="month" tickFormatter={shortMonth} tickLine={false} axisLine={false} minTickGap={12} tick={{ fill: "currentColor", fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} width={56} tick={{ fill: "currentColor", fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
          <Tooltip
            cursor={{ fill: "currentColor", fillOpacity: 0.08 }}
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}
            labelFormatter={(month) => shortMonth(String(month))}
            formatter={(value) => [formatPrice(Number(value)), "Sales"]}
          />
          <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
