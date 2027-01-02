"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import type { AssistantAnswer } from "@/types/assistant";

type Proposal = NonNullable<AssistantAnswer["cart"]>;

export function CartProposal({ proposal, onOpen }: { proposal: Proposal; onOpen: () => void }) {
  const [result, setResult] = useState<"added" | "conflict" | null>(null);
  const total = proposal.lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  function add(replace: boolean) {
    for (const [index, line] of proposal.lines.entries()) {
      const entry = {
        ...line,
        image: line.image ?? "/images/hero/hero-01.jpg",
        restaurantId: proposal.restaurantId,
        restaurantName: proposal.restaurantName,
        restaurantSlug: proposal.restaurantSlug,
        variant: null,
        addOns: [],
      };
      if (replace && index === 0) cartStore.replaceWith(entry);
      else if (cartStore.add(entry) === "other-restaurant") return setResult("conflict");
    }
    setResult("added");
  }

  return (
    <div className="space-y-2 rounded-xl border bg-card p-3 text-sm">
      <p className="font-semibold">From {proposal.restaurantName}</p>
      <ul className="text-muted-foreground">
        {proposal.lines.map((line) => (
          <li key={line.itemId} className="flex justify-between gap-3">
            <span>
              {line.quantity} x {line.name}
            </span>
            <span>{formatPrice(line.unitPrice * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between font-semibold">
        <span>Subtotal</span>
        <span>{formatPrice(total)}</span>
      </p>

      {result === "added" ? (
        <Button asChild size="sm" className="w-full">
          <Link href="/cart" onClick={onOpen}>
            Added. Review your cart
          </Link>
        </Button>
      ) : result === "conflict" ? (
        <>
          <p role="alert">Your cart has food from another restaurant.</p>
          <Button size="sm" variant="outline" className="w-full" onClick={() => add(true)}>
            Start a new cart
          </Button>
        </>
      ) : (
        <Button size="sm" className="w-full" onClick={() => add(false)}>
          Add to cart
        </Button>
      )}
    </div>
  );
}
