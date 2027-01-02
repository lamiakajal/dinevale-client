"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-store";

export function CartButton() {
  const { count } = useCart();
  const reduceMotion = useReducedMotion();

  return (
    <Button asChild variant="ghost" size="icon" className="relative" aria-label={`Cart, ${count} items`}>
      <Link href="/cart">
        <ShoppingBag />
        {count > 0 && (
          // the key restarts the bounce each time the number changes
          <motion.span
            key={count}
            initial={reduceMotion ? false : { scale: 1.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
            {count}
          </motion.span>
        )}
      </Link>
    </Button>
  );
}
