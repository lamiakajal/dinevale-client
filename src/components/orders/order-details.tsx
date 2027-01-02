"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ErrorState } from "@/components/shared/error-state";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { isLive, OrderTracker } from "@/components/orders/order-tracker";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { RateOrder } from "@/components/orders/rate-order";
import { Button } from "@/components/ui/button";
import { cancelOrder, getMyOrder } from "@/lib/api/orders";
import { formatPrice } from "@/lib/format";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short" });

export function OrderDetails({ id }: { id: string }) {
  const placed = useSearchParams().get("placed") === "1";
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["order", id],
    queryFn: () => getMyOrder(id),
    // keep asking while the order can still change
    refetchInterval: (state) => (isLive(state.state.data?.order.status) ? 10_000 : false),
  });

  const cancel = useMutation({
    mutationFn: () => cancelOrder(id),
    onSuccess: () => {
      toast.success("Your order was cancelled");
      queryClient.invalidateQueries({ queryKey: ["order", id] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (error) => toast.error(error.message),
  });

  if (query.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (query.isError) {
    return <ErrorState message={query.error.message} retryHref={`/orders/${id}`} />;
  }

  const order = query.data.order;

  return (
    <div className="space-y-6">
      {placed && (
        <div role="status" className="rounded-2xl border border-emerald-600/40 bg-emerald-600/10 p-4">
          <p className="font-semibold">Thank you, your order is in.</p>
          <p className="text-sm text-muted-foreground">
            {order.restaurant?.name ?? "The restaurant"} will confirm it shortly. You can follow every step below.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">{order.restaurant?.name ?? "Your order"}</h1>
          <p className="text-muted-foreground">
            {order.mode === "delivery" ? "Delivery" : "Pickup"} · {formatter.format(new Date(order.scheduledFor))}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <OrderTracker status={order.status} mode={order.mode} />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="space-y-4 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Items</h2>
          <ul className="space-y-3">
            {order.items.map((line) => (
              <li key={`${line.itemId}-${line.variant}-${line.addOns.join()}`} className="flex gap-3 text-sm">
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
              <dt>Total</dt>
              <dd className="font-display text-xl">{formatPrice(order.total)}</dd>
            </div>
          </dl>

          <div className="space-y-1 border-t pt-4 text-sm">
            {order.deliveryAddress && (
              <p>
                <span className="text-muted-foreground">Address: </span>
                {order.deliveryAddress}
              </p>
            )}
            <p>
              <span className="text-muted-foreground">Phone: </span>
              {order.phone}
            </p>
            {order.note && (
              <p>
                <span className="text-muted-foreground">Note: </span>
                {order.note}
              </p>
            )}
          </div>
        </section>

        <aside className="space-y-5 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Order progress</h2>
          <OrderTimeline history={order.statusHistory} />

          {order.status === "pending" && (
            <Button variant="outline" className="w-full text-destructive" disabled={cancel.isPending} onClick={() => cancel.mutate()}>
              {cancel.isPending ? "Cancelling..." : "Cancel order"}
            </Button>
          )}
          {order.status === "delivered" && (
            <Button asChild className="w-full">
              <Link href={`/orders/${id}/receipt`}>View receipt</Link>
            </Button>
          )}
          <Button asChild variant="ghost" className="w-full">
            <Link href="/orders">All my orders</Link>
          </Button>
        </aside>
      </div>

      {order.status === "delivered" && <RateOrder order={order} />}
    </div>
  );
}
