"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bike, ShoppingBag, Sparkles, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openAssistant } from "@/lib/assistant-events";
import { cn } from "@/lib/utils";

const services = [
  { id: "delivery", label: "Delivery", Icon: Bike, field: "Your area or city", placeholder: "Where should we deliver?" },
  { id: "pickup", label: "Pickup", Icon: ShoppingBag, field: "Restaurant name", placeholder: "Search a local kitchen" },
  { id: "dine-in", label: "Table Booking", Icon: UtensilsCrossed, field: "Your area or city", placeholder: "Where would you like to dine?" },
  { id: "concierge", label: "AI Concierge", Icon: Sparkles, field: "Your question", placeholder: "What are you craving tonight?" },
] as const;

type Service = (typeof services)[number]["id"];

export function ServiceDock() {
  const router = useRouter();
  const [active, setActive] = useState<Service>("delivery");
  const [value, setValue] = useState("");
  const service = services.find((item) => item.id === active) ?? services[0];

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = value.trim();

    if (active === "concierge") {
      openAssistant(text || undefined);
      setValue("");
      return;
    }

    const params = new URLSearchParams();
    if (active !== "dine-in") params.set("mode", active);
    if (text) params.set(active === "pickup" ? "search" : "location", text);
    router.push(`${active === "dine-in" ? "/book-a-table" : "/restaurants"}?${params}`);
  }

  return (
    <div className="rounded-2xl border bg-card p-3 sm:p-4">
      <div role="group" aria-label="Choose a service" className="grid grid-cols-2 gap-2 sm:flex">
        {services.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === active}
            onClick={() => {
              setActive(id);
              setValue("");
            }}
            className={cn(
              "flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              id === active ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={80}
          aria-label={service.field}
          placeholder={service.placeholder}
          className="h-12 min-w-0 flex-1 rounded-xl border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" size="lg">
          Explore Dining
        </Button>
      </form>
    </div>
  );
}
