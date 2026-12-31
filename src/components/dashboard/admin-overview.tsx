"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { AdminCharts } from "@/components/dashboard/admin-charts";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getAdminStats } from "@/lib/api/admin";

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-4xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function AdminOverview() {
  const stats = useQuery({ queryKey: ["admin-stats"], queryFn: getAdminStats, refetchInterval: 60_000 });

  if (stats.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (stats.isError) {
    return <ErrorState message={stats.error.message} retryHref="/dashboard/admin" />;
  }

  const data = stats.data;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {data.pendingMenuItems > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/40 bg-card p-5">
          <p className="font-semibold">
            {data.pendingMenuItems} {data.pendingMenuItems === 1 ? "dish is" : "dishes are"} waiting for your review.
          </p>
          <Button asChild>
            <Link href="/dashboard/admin/menu">Review now</Link>
          </Button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Registered users" value={data.users} />
        <Stat label="Restaurant owners" value={data.vendors} />
        <Stat label="Customers" value={data.customers} />
        <Stat label="Restaurants" value={data.restaurants} />
        <Stat label="Menu items" value={data.menuItems} />
        <Stat label="Waiting for review" value={data.pendingMenuItems} />
        <Stat label="Orders" value={data.orders} />
        <Stat label="New orders" value={data.pendingOrders} hint="Not yet accepted by the restaurant" />
      </div>

      <AdminCharts />
    </div>
  );
}
