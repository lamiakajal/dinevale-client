"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { shortDate } from "@/lib/chart";
import { formatPrice } from "@/lib/format";

type DailyChartProps = {
  data: { date: string }[];
  dataKey: string;
  label: string;
  kind: "line" | "bar";
  money?: boolean;
};

const tick = { fill: "currentColor", fontSize: 12 };

export function DailyChart({ data, dataKey, label, kind, money = false }: DailyChartProps) {
  const format = (value: number) => (money ? formatPrice(value) : String(value));
  const common = { data, margin: { top: 8, right: 8, bottom: 0, left: 0 } };

  const axes = (
    <>
      <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.15} />
      <XAxis dataKey="date" tickFormatter={shortDate} tickLine={false} axisLine={false} minTickGap={28} tick={tick} />
      <YAxis tickLine={false} axisLine={false} width={money ? 56 : 36} allowDecimals={false} tick={tick} tickFormatter={(value) => (money ? `$${value}` : String(value))} />
      <Tooltip
        cursor={{ stroke: "currentColor", strokeOpacity: 0.2 }}
        contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}
        labelFormatter={(date) => shortDate(String(date))}
        formatter={(value) => [format(Number(value)), label]}
      />
    </>
  );

  return (
    <div className="h-64 w-full text-muted-foreground" role="img" aria-label={`${label} for each day`}>
      <ResponsiveContainer width="100%" height="100%">
        {kind === "line" ? (
          <LineChart {...common}>
            {axes}
            <Line type="monotone" dataKey={dataKey} stroke="var(--primary)" strokeWidth={2.5} dot={false} />
          </LineChart>
        ) : (
          <BarChart {...common}>
            {axes}
            <Bar dataKey={dataKey} fill="var(--primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
