"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChartCard, ChartEmpty, StatCard } from "@/components/charts/chart-card";
import { DailyChart } from "@/components/charts/daily-chart";
import { RangePicker } from "@/components/charts/range-picker";
import { RankingChart } from "@/components/charts/ranking-chart";
import { StatusBars } from "@/components/charts/status-bars";
import { BookingsCard, GroupSalesCard, MonthlyCard } from "@/components/charts/trend-cards";
import { ErrorState } from "@/components/shared/error-state";
import { getAdminAnalytics } from "@/lib/api/analytics";
import { formatPrice } from "@/lib/format";
import { ORDER_STATUS_LABELS } from "@/lib/order-labels";
import type { AnalyticsRange } from "@/types/analytics";

export function AdminCharts() {
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const analytics = useQuery({ queryKey: ["admin-analytics", range], queryFn: () => getAdminAnalytics(range) });

  if (analytics.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (analytics.isError) {
    return <ErrorState message={analytics.error.message} retryHref="/dashboard/admin" />;
  }

  const data = analytics.data;

  return (
    <section aria-label="Platform trends" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Trends</h2>
        <RangePicker value={range} onChange={setRange} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="New users" value={String(data.summary.newUsers)} />
        <StatCard label="Orders" value={String(data.summary.orders)} />
        <StatCard label="Restaurant sales" value={formatPrice(data.summary.sales)} hint="Delivered orders" />
        <StatCard label="Premium income" value={formatPrice(data.summary.subscriptionRevenue)} hint="Paid subscriptions" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Restaurant sales per day">
          {data.summary.sales > 0 ? <DailyChart data={data.daily} dataKey="sales" label="Sales" kind="line" money /> : <ChartEmpty text="No delivered orders in this period yet." />}
        </ChartCard>
        <ChartCard title="New users per day">
          {data.summary.newUsers > 0 ? <DailyChart data={data.daily} dataKey="newUsers" label="New users" kind="bar" /> : <ChartEmpty text="No new sign ups in this period." />}
        </ChartCard>
        <ChartCard title="Top restaurants" hint="By sales in this period">
          {data.topRestaurants.length > 0 ? (
            <RankingChart data={data.topRestaurants.map((restaurant) => ({ name: restaurant.name, value: restaurant.sales }))} label="Sales" format={formatPrice} />
          ) : (
            <ChartEmpty text="Delivered orders will rank restaurants here." />
          )}
        </ChartCard>
        <ChartCard title="Accounts by type">
          <StatusBars counts={data.roles} labels={{ customer: "Customers", vendor: "Restaurant owners", admin: "Admins" }} />
        </ChartCard>
        <MonthlyCard data={data.monthly} />
        <ChartCard title="Orders by status">
          <StatusBars counts={data.orderStatus} labels={ORDER_STATUS_LABELS} />
        </ChartCard>
        <GroupSalesCard title="Top categories" data={data.topCategories} />
        <GroupSalesCard title="Top cuisines" data={data.topCuisines} />
        <BookingsCard data={data.bookings} />
      </div>
    </section>
  );
}
