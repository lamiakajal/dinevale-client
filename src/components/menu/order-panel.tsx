"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { cartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PublicMenuItem } from "@/types/api";

export function OrderPanel({ item }: { item: PublicMenuItem }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [variant, setVariant] = useState<string | null>(item.variants[0]?.name ?? null);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const basePrice = item.variants.find((option) => option.name === variant)?.price ?? item.price;
  const addOnTotal = item.addOns.filter((option) => addOns.includes(option.name)).reduce((sum, option) => sum + option.price, 0);
  const unitPrice = basePrice + addOnTotal;

  function toggleAddOn(name: string) {
    setAddOns((current) => (current.includes(name) ? current.filter((value) => value !== name) : [...current, name]));
  }

  function handleAdd() {
    const line = {
      itemId: item.id,
      name: item.itemName,
      image: item.image ?? "/images/hero/hero-01.jpg",
      restaurantId: item.restaurant.id,
      restaurantName: item.restaurant.name,
      restaurantSlug: item.restaurant.slug,
      variant,
      addOns: [...addOns].sort(),
      unitPrice,
      quantity,
    };

    if (cartStore.add(line) === "other-restaurant") {
      toast("Your cart has food from another restaurant", {
        description: "You can order from one restaurant at a time.",
        action: {
          label: "Start a new cart",
          onClick: () => {
            cartStore.replaceWith(line);
            toast.success("Added to your cart");
          },
        },
      });
      return;
    }

    toast.success("Added to your cart", { action: { label: "View cart", onClick: () => router.push("/cart") } });
  }

  const role = session?.user.role ?? "customer";

  return (
    <div className="space-y-6 rounded-2xl border bg-card p-5">
      {item.variants.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Size</legend>
          <div className="flex flex-wrap gap-2">
            {item.variants.map((option) => (
              <label
                key={option.name}
                className={cn(
                  "cursor-pointer rounded-lg border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                  variant === option.name ? "border-primary bg-muted font-semibold" : "hover:bg-muted/60",
                )}
              >
                <input
                  type="radio"
                  name="variant"
                  className="sr-only"
                  checked={variant === option.name}
                  onChange={() => setVariant(option.name)}
                />
                {option.name} · {formatPrice(option.price)}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {item.addOns.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Add-ons</legend>
          <div className="space-y-2">
            {item.addOns.map((option) => (
              <label key={option.name} className="flex cursor-pointer items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={addOns.includes(option.name)}
                    onChange={() => toggleAddOn(option.name)}
                  />
                  {option.name}
                </span>
                <span className="text-muted-foreground">+{formatPrice(option.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Quantity</span>
        <div className="flex items-center gap-3">
          <Button type="button" variant="outline" size="icon" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>
            <Minus />
          </Button>
          <span className="w-6 text-center font-semibold" aria-live="polite">
            {quantity}
          </span>
          <Button type="button" variant="outline" size="icon" aria-label="Increase quantity" disabled={quantity >= 20} onClick={() => setQuantity(quantity + 1)}>
            <Plus />
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="font-display text-2xl font-bold">{formatPrice(unitPrice * quantity)}</span>
      </div>

      {isPending ? (
        <Button size="lg" className="w-full" disabled>
          Loading...
        </Button>
      ) : !session ? (
        <Button asChild size="lg" className="w-full">
          <Link href="/sign-in">Sign in to order</Link>
        </Button>
      ) : role !== "customer" ? (
        <div>
          <Button size="lg" className="w-full" disabled>
            Add to cart
          </Button>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {role === "vendor" ? "Restaurant accounts cannot place orders." : "Admin accounts cannot place orders."}
          </p>
        </div>
      ) : (
        <Button size="lg" className="w-full" onClick={handleAdd}>
          Add to cart
        </Button>
      )}
    </div>
  );
}
