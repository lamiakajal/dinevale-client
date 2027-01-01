"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Printer } from "lucide-react";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getMyOrder } from "@/lib/api/orders";
import { useSession } from "@/lib/auth-client";
import { formatPrice } from "@/lib/format";
import { deliveredAt, paymentLabel, receiptNumber } from "@/lib/receipt";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

export function OrderReceipt({ id }: { id: string }) {
  const { data: session } = useSession();
  const query = useQuery({ queryKey: ["order", id], queryFn: () => getMyOrder(id) });

  if (query.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (query.isError) {
    return <ErrorState message={query.error.message} retryHref={`/orders/${id}/receipt`} />;
  }

  const order = query.data.order;

  if (order.status !== "delivered") {
    return (
      <div className="space-y-3 text-center">
        <p>The receipt is ready once the order is delivered.</p>
        <Button asChild variant="outline">
          <Link href={`/orders/${id}`}>Back to the order</Link>
        </Button>
      </div>
    );
  }

  const delivered = deliveredAt(order);
  const facts = [
    ["Receipt", receiptNumber(order.id)],
    ["Ordered", formatter.format(new Date(order.createdAt))],
    ...(delivered ? [["Delivered", formatter.format(new Date(delivered))]] : []),
    ["Customer", session?.user.name ?? ""],
    ["Phone", order.phone],
    ...(order.deliveryAddress ? [["Address", order.deliveryAddress]] : []),
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between gap-3 print:hidden">
        <Button asChild variant="ghost">
          <Link href={`/orders/${id}`}>Back to the order</Link>
        </Button>
        <Button onClick={() => window.print()}>
          <Printer /> Print or save as PDF
        </Button>
      </div>

      <article className="space-y-5 rounded-2xl border bg-card p-6 print:rounded-none print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
          <div>
            <h1 className="text-2xl font-bold">DineVale receipt</h1>
            <p className="text-sm text-muted-foreground">
              {order.restaurant ? `${order.restaurant.name}, ${order.restaurant.area}, ${order.restaurant.city}` : "Restaurant"}
            </p>
          </div>
          <p className="rounded-full border border-primary px-3 py-1 text-sm font-semibold text-primary">
            {paymentLabel(order.mode)} / Delivered
          </p>
        </header>

        <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="text-muted-foreground">{label}:</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <table className="w-full text-sm">
          <thead className="border-b text-left text-muted-foreground">
            <tr>
              <th className="py-2 font-medium">Item</th>
              <th className="py-2 text-right font-medium">Qty</th>
              <th className="py-2 text-right font-medium">Price</th>
              <th className="py-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((line, i) => (
              <tr key={i} className="border-b align-top">
                <td className="py-2">
                  {line.name}
                  {(line.variant || line.addOns.length > 0) && (
                    <span className="block text-xs text-muted-foreground">
                      {[line.variant, ...line.addOns.map((addOn) => addOn.name)].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </td>
                <td className="py-2 text-right">{line.quantity}</td>
                <td className="py-2 text-right">{formatPrice(line.unitPrice)}</td>
                <td className="py-2 text-right">{formatPrice(line.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="ml-auto max-w-60 space-y-1 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Delivery fee</dt>
            <dd>{formatPrice(order.deliveryFee)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between">
              <dt>Discount</dt>
              <dd>-{formatPrice(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t pt-2 text-base font-bold">
            <dt>Total</dt>
            <dd>{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
