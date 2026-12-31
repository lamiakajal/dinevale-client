"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { OrderStatusBadge, statusLabel } from "@/components/orders/order-status-badge";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getVendorOrder, updateOrderStatus } from "@/lib/api/vendor";
import { formatPrice } from "@/lib/format";
import { actionLabels, nextStatuses } from "@/lib/order-flow";
import type { OrderStatus } from "@/types/order";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short" });

export function VendorOrderDetails({ id }: { id: string }) {
  const queryClient = useQueryClient();
  const [confirmReject, setConfirmReject] = useState(false);
  const query = useQuery({ queryKey: ["vendor-order", id], queryFn: () => getVendorOrder(id), refetchInterval: 30_000 });

  const change = useMutation({
    mutationFn: (status: OrderStatus) => updateOrderStatus(id, status),
    onSuccess: (order) => {
      setConfirmReject(false);
      toast.success(`The order is now ${statusLabel(order.status).toLowerCase()}`);
      queryClient.invalidateQueries({ queryKey: ["vendor-order", id] });
      queryClient.invalidateQueries({ queryKey: ["vendor-orders"] });
      queryClient.invalidateQueries({ queryKey: ["vendor-pending-orders"] });
    },
    onError: (error) => {
      toast.error(error.message);
      queryClient.invalidateQueries({ queryKey: ["vendor-order", id] });
    },
  });

  if (query.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (query.isError) {
    return <ErrorState message={query.error.message} retryHref={`/dashboard/vendor/orders/${id}`} />;
  }

  const order = query.data;
  const next = nextStatuses(order.status, order.mode);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">{order.customerName}</h2>
          <p className="text-muted-foreground">
            {order.mode === "delivery" ? "Delivery" : "Pickup"} · {formatter.format(new Date(order.scheduledFor))}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      {next.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
          <p className="mr-auto text-sm font-semibold">What is next?</p>
          {next.map((status) =>
            status === "rejected" ? (
              confirmReject ? (
                <span key={status} className="flex items-center gap-2">
                  <Button variant="destructive" disabled={change.isPending} onClick={() => change.mutate(status)}>
                    Yes, reject it
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirmReject(false)}>
                    Keep it
                  </Button>
                </span>
              ) : (
                <Button key={status} variant="outline" className="text-destructive" onClick={() => setConfirmReject(true)}>
                  {actionLabels[status]}
                </Button>
              )
            ) : (
              <Button key={status} disabled={change.isPending} onClick={() => change.mutate(status)}>
                {actionLabels[status] ?? statusLabel(status)}
              </Button>
            ),
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-4 rounded-2xl border bg-card p-5">
          <h3 className="text-xl font-bold">Items</h3>
          <ul className="space-y-3">
            {order.items.map((line) => (
              <li key={`${line.itemId}-${line.variant}-${line.addOns.map((addOn) => addOn.name).join()}`} className="flex gap-3 text-sm">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                  {line.image && (
                    <Image src={line.image} alt="" fill unoptimized={line.image.startsWith("http")} sizes="56px" className="object-cover" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">
                    {line.quantity} x {line.name}
                  </p>
                  {(line.variant || line.addOns.length > 0) && (
                    <p className="text-muted-foreground">
                      {[line.variant, ...line.addOns.map((addOn) => addOn.name)].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <p className="font-medium">{formatPrice(line.lineTotal)}</p>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Delivery fee</dt>
              <dd>{formatPrice(order.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between border-t pt-3 text-base font-bold">
              <dt>Total to collect</dt>
              <dd className="font-display text-xl">{formatPrice(order.total)}</dd>
            </div>
          </dl>

          <div className="space-y-1 border-t pt-4 text-sm">
            <p>
              <span className="text-muted-foreground">Phone: </span>
              {order.phone}
            </p>
            {order.deliveryAddress && (
              <p>
                <span className="text-muted-foreground">Address: </span>
                {order.deliveryAddress}
              </p>
            )}
            {order.note && (
              <p>
                <span className="text-muted-foreground">Note: </span>
                {order.note}
              </p>
            )}
            <p className="pt-1 text-muted-foreground">The customer pays on {order.mode === "delivery" ? "delivery" : "pickup"}.</p>
          </div>
        </section>

        <aside className="space-y-5 rounded-2xl border bg-card p-5">
          <h3 className="text-xl font-bold">Order progress</h3>
          <OrderTimeline history={order.statusHistory} />
          <Button asChild variant="ghost" className="w-full">
            <Link href="/dashboard/vendor/orders">All orders</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
