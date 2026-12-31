"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { cartStore, useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { useMounted } from "@/lib/use-mounted";

export function CartView() {
  const mounted = useMounted();
  const { lines, subtotal } = useCart();

  if (!mounted) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Browse the menu and add something delicious."
        actionLabel="Browse the menu"
        actionHref="/menu"
      />
    );
  }

  const restaurant = lines[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-muted-foreground">
            From{" "}
            <Link href={`/restaurants/${restaurant.restaurantSlug}`} className="font-semibold text-foreground hover:underline">
              {restaurant.restaurantName}
            </Link>
          </p>
          <Button variant="ghost" size="sm" onClick={() => cartStore.clear()}>
            Clear cart
          </Button>
        </div>

        <ul className="space-y-4">
          {lines.map((line) => (
            <li key={line.lineId} className="flex gap-4 rounded-2xl border bg-card p-4">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                <Image src={line.image} alt={line.name} fill unoptimized={line.image.startsWith("http")} sizes="96px" className="object-cover" />
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{line.name}</p>
                    {(line.variant || line.addOns.length > 0) && (
                      <p className="text-sm text-muted-foreground">
                        {[line.variant, ...line.addOns].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <p className="font-semibold">{formatPrice(line.unitPrice * line.quantity)}</p>
                </div>

                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="size-8" aria-label="Decrease quantity" disabled={line.quantity <= 1} onClick={() => cartStore.setQuantity(line.lineId, line.quantity - 1)}>
                      <Minus />
                    </Button>
                    <span className="w-6 text-center text-sm font-semibold">{line.quantity}</span>
                    <Button variant="outline" size="icon" className="size-8" aria-label="Increase quantity" disabled={line.quantity >= 20} onClick={() => cartStore.setQuantity(line.lineId, line.quantity + 1)}>
                      <Plus />
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => cartStore.remove(line.lineId)}>
                    <Trash2 />
                    Remove
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="h-fit space-y-4 rounded-2xl border bg-card p-5 lg:sticky lg:top-24">
        <h2 className="text-2xl font-bold">Order summary</h2>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-sm text-muted-foreground">Delivery fee and the final total are shown at checkout.</p>
        <Button asChild size="lg" className="w-full">
          <Link href="/checkout">Go to checkout</Link>
        </Button>
        <Button asChild variant="ghost" className="w-full">
          <Link href="/menu">Add more food</Link>
        </Button>
      </aside>
    </div>
  );
}
