"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { VendorCharts } from "@/components/dashboard/vendor-charts";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { countPendingOrders, getMyRestaurant, listMyMenu } from "@/lib/api/vendor";

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-4xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function VendorOverview() {
  const restaurant = useQuery({ queryKey: ["vendor-restaurant"], queryFn: getMyRestaurant });
  const menu = useQuery({ queryKey: ["vendor-menu"], queryFn: listMyMenu, enabled: Boolean(restaurant.data) });
  const orders = useQuery({ queryKey: ["vendor-pending-orders"], queryFn: countPendingOrders, enabled: Boolean(restaurant.data) });

  if (restaurant.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (restaurant.isError) {
    return <ErrorState message={restaurant.error.message} retryHref="/dashboard/vendor" />;
  }

  if (!restaurant.data) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold">Welcome to DineVale</h2>
        <p className="mt-2 text-muted-foreground">
          Start by setting up your restaurant. It only takes a minute, then you can add your dishes.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/dashboard/vendor/restaurant">Set up my restaurant</Link>
        </Button>
      </div>
    );
  }

  const items = menu.data ?? [];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-5">
        <div>
          <h2 className="text-xl font-bold">{restaurant.data.name}</h2>
          <p className="text-sm text-muted-foreground">
            {restaurant.data.area}, {restaurant.data.city}
            {restaurant.data.isVerified ? " · Verified" : ""}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/dashboard/vendor/restaurant">Edit restaurant</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Menu items" value={items.length} />
        <Stat label="Approved" value={items.filter((item) => item.status === "approved").length} hint="Visible to customers" />
        <Stat label="Waiting for review" value={items.filter((item) => item.status === "pending").length} />
        <Stat label="New orders" value={orders.data ?? 0} hint="Waiting for you to accept" />
      </div>

      <VendorCharts />
    </div>
  );
}
