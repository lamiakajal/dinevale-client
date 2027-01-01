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
import { ApiError } from "@/lib/api/client";
import { getVendorAnalytics } from "@/lib/api/analytics";
import { formatPrice } from "@/lib/format";
import { ORDER_STATUS_LABELS } from "@/lib/order-labels";
import type { AnalyticsRange } from "@/types/analytics";

export function VendorCharts() {
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const analytics = useQuery({ queryKey: ["vendor-analytics", range], queryFn: () => getVendorAnalytics(range) });

  if (analytics.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (analytics.isError) {
    // no restaurant yet is handled by the overview itself
    if (analytics.error instanceof ApiError && analytics.error.status === 404) return null;
    return <ErrorState message={analytics.error.message} retryHref="/dashboard/vendor" />;
  }

  const data = analytics.data;
  const hasSales = data.daily.some((day) => day.revenue > 0);
  const hasOrders = data.daily.some((day) => day.orders > 0);

  return (
    <section aria-label="Sales and orders" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">How you are doing</h2>
        <RangePicker value={range} onChange={setRange} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Sales" value={formatPrice(data.summary.revenue)} hint="From delivered orders" />
        <StatCard label="Orders" value={String(data.summary.orders)} hint="Not counting cancelled ones" />
        <StatCard label="Average order" value={formatPrice(data.summary.averageOrder)} />
        <StatCard
          label="Rating"
          value={data.summary.reviewCount > 0 ? data.summary.rating.toFixed(1) : "No reviews"}
          hint={data.summary.reviewCount > 0 ? `${data.summary.reviewCount} reviews` : undefined}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Sales per day">
          {hasSales ? <DailyChart data={data.daily} dataKey="revenue" label="Sales" kind="line" money /> : <ChartEmpty text="No delivered orders in this period yet." />}
        </ChartCard>
        <ChartCard title="Orders per day">
          {hasOrders ? <DailyChart data={data.daily} dataKey="orders" label="Orders" kind="bar" /> : <ChartEmpty text="No orders in this period yet." />}
        </ChartCard>
        <ChartCard title="Best selling dishes" hint="By how many were delivered">
          {data.topItems.length > 0 ? (
            <RankingChart data={data.topItems.map((item) => ({ name: item.name, value: item.quantity }))} label="Sold" />
          ) : (
            <ChartEmpty text="Delivered orders will show your favourites here." />
          )}
        </ChartCard>
        <ChartCard title="Orders by status">
          <StatusBars counts={data.orderStatus} labels={ORDER_STATUS_LABELS} />
        </ChartCard>
        <MonthlyCard data={data.monthly} />
        <GroupSalesCard title="Top categories" data={data.topCategories} />
        <BookingsCard data={data.bookings} />
      </div>

      <p className="text-sm text-muted-foreground">
        {data.summary.reservations} table bookings for {data.summary.guests} guests in this period. Days are counted in {data.timeZone}.
      </p>
    </section>
  );
}
