"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { listVendorOrders } from "@/lib/api/vendor";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const filters = [
  { value: "", label: "All" },
  { value: "pending", label: "New" },
  { value: "accepted", label: "Accepted" },
  { value: "preparing", label: "Preparing" },
  { value: "out_for_delivery", label: "On the way" },
  { value: "delivered", label: "Delivered" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
];

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

export function VendorOrdersList() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  // new orders show up without a reload
  const orders = useQuery({
    queryKey: ["vendor-orders", status, page],
    queryFn: () => listVendorOrders({ status, page }),
    refetchInterval: 30_000,
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={status === filter.value}
            onClick={() => {
              setStatus(filter.value);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              status === filter.value ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {orders.isPending ? (
        <div aria-busy="true" className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : orders.isError ? (
        <ErrorState message={orders.error.message} retryHref="/dashboard/vendor/orders" />
      ) : orders.data.items.length === 0 ? (
        <EmptyState title="No orders here yet" text="Orders from your customers will appear in this list." />
      ) : (
        <>
          <ul className="space-y-3">
            {orders.data.items.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/dashboard/vendor/orders/${order.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-md"
                >
                  <div>
                    <p className="font-semibold">{order.customerName}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.items.reduce((sum, line) => sum + line.quantity, 0)} items · {order.mode} ·{" "}
                      {formatter.format(new Date(order.scheduledFor))}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-lg font-bold">{formatPrice(order.total)}</span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {orders.data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {orders.data.totalPages}
              </span>
              <Button variant="outline" size="sm" disabled={page >= orders.data.totalPages} onClick={() => setPage(page + 1)}>
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
