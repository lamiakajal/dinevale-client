"use client";

import { ChartCard, ChartEmpty } from "@/components/charts/chart-card";
import { DailyChart } from "@/components/charts/daily-chart";
import { MonthlyChart } from "@/components/charts/monthly-chart";
import { RankingChart } from "@/components/charts/ranking-chart";
import { formatPrice } from "@/lib/format";

export function MonthlyCard({ data }: { data: { month: string; revenue: number }[] }) {
  return (
    <ChartCard title="Monthly sales" hint="Delivered orders, last 12 months">
      {data.some((row) => row.revenue > 0) ? <MonthlyChart data={data} /> : <ChartEmpty text="Monthly sales appear after the first delivered order." />}
    </ChartCard>
  );
}

export function BookingsCard({ data }: { data: { date: string; bookings: number }[] }) {
  return (
    <ChartCard title="Table bookings per day" hint="By the day they were made">
      {data.some((row) => row.bookings > 0) ? <DailyChart data={data} dataKey="bookings" label="Bookings" kind="bar" /> : <ChartEmpty text="No bookings in this period." />}
    </ChartCard>
  );
}

export function GroupSalesCard({ title, data }: { title: string; data: { name: string; value: number }[] }) {
  return (
    <ChartCard title={title} hint="By delivered sales in this period">
      {data.length > 0 ? <RankingChart data={data} label="Sales" format={formatPrice} /> : <ChartEmpty text="No delivered orders in this period yet." />}
    </ChartCard>
  );
}
