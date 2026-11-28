"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const fieldClass =
  "h-10 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function BookTableSection() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({ guests });
    if (date) params.set("date", date);
    router.push(`/book-a-table?${params.toString()}`);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-ink text-white md:grid-cols-2">
        <div className="relative min-h-[300px]">
          <Image
            src="/images/restaurants/resto-slice-co-interior.jpg"
            alt="A pizzeria dining room with a wood-fired oven"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-8 md:p-12">
          <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-secondary">DINE-IN</p>
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">Reserve your table in seconds</h2>
          <p className="mb-6 text-white/80">
            Choose a date and your party size, then pick a restaurant and a time. You can pre-order
            your food and cancel for free before the cut-off.
          </p>
          <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-card p-5 text-card-foreground">
            <label className="grid gap-1 text-sm font-medium">
              Date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={fieldClass} />
            </label>
            <label className="grid gap-1 text-sm font-medium">
              Guests
              <select value={guests} onChange={(e) => setGuests(e.target.value)} className={fieldClass}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" size="lg">
              Find a table
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
