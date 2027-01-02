"use client";

import { Bike, Check, ChefHat, ClipboardCheck, Home, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { OrderDto, OrderStatus } from "@/types/order";

const live: OrderStatus[] = ["pending", "accepted", "preparing", "out_for_delivery"];
export const isLive = (status: OrderStatus | undefined) => !!status && live.includes(status);

export function trackerSteps(mode: OrderDto["mode"]) {
  const delivery = mode === "delivery";
  return [
    { status: "pending", label: "Placed", Icon: ClipboardCheck },
    { status: "accepted", label: "Accepted", Icon: Check },
    { status: "preparing", label: "In the kitchen", Icon: ChefHat },
    ...(delivery ? [{ status: "out_for_delivery", label: "On the way", Icon: Bike }] : []),
    { status: "delivered", label: delivery ? "Delivered" : "Picked up", Icon: delivery ? Home : ShoppingBag },
  ];
}

export function OrderTracker({ status, mode }: { status: OrderStatus; mode: OrderDto["mode"] }) {
  const reduceMotion = useReducedMotion();
  const steps = trackerSteps(mode);
  const current = steps.findIndex((step) => step.status === status);
  // rejected and cancelled orders have no road ahead, the badge says what happened
  if (current < 0) return null;

  return (
    <section aria-label="Order tracking" className="rounded-2xl border bg-card p-5">
      <p className="sr-only" role="status">
        {steps[current].label}
      </p>
      <ol className="flex">
        {steps.map(({ label, Icon }, i) => (
          <li key={label} aria-current={i === current ? "step" : undefined} className="relative flex flex-1 flex-col items-center gap-2 text-center">
            {i > 0 && (
              <span className="absolute right-1/2 top-5 h-1 w-full bg-muted">
                <motion.span className="block h-full bg-secondary" initial={{ width: 0 }} animate={{ width: i <= current ? "100%" : 0 }} transition={{ duration: reduceMotion ? 0 : 0.6 }} />
              </span>
            )}
            <span className={cn("relative z-10 grid size-11 place-items-center rounded-full border-2", i <= current ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground")}>
              {i === current && isLive(status) && !reduceMotion && (
                <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-secondary" animate={{ scale: [1, 1.6], opacity: [1, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
              )}
              <Icon className="size-5" />
            </span>
            <span className={cn("text-[11px] leading-tight sm:text-sm", i <= current ? "font-semibold" : "text-muted-foreground")}>{label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
