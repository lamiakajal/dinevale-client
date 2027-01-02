"use client";

import { useQuery } from "@tanstack/react-query";
import { motion, useReducedMotion } from "motion/react";
import { getFloorPlan } from "@/lib/api/reservations";
import { cn } from "@/lib/utils";
import type { FloorTable } from "@/types/floor";

const areas = [
  { id: "indoor", label: "Dining room" },
  { id: "outdoor", label: "Terrace" },
  { id: "bar", label: "Bar" },
] as const;

const stateText = { free: "free", taken: "already booked", small: "too small for your party" };

// chairs sit evenly around the table
function TableShape({ table, selected }: { table: FloorTable; selected: boolean }) {
  const chairs = Math.min(table.capacity, 12);

  return (
    <svg viewBox="0 0 100 100" aria-hidden className="size-24">
      {Array.from({ length: chairs }, (_, i) => {
        const angle = (2 * Math.PI * i) / chairs - Math.PI / 2;
        return <circle key={i} cx={(50 + 40 * Math.cos(angle)).toFixed(1)} cy={(50 + 40 * Math.sin(angle)).toFixed(1)} r="7" className={selected ? "fill-secondary" : "fill-border"} />;
      })}
      <rect x="23" y="23" width="54" height="54" rx={table.capacity <= 2 ? 27 : 14} className={cn("stroke-2", selected ? "fill-primary stroke-primary" : "fill-card stroke-primary")} />
      <text x="50" y="55" textAnchor="middle" className={cn("text-[14px] font-semibold", selected ? "fill-primary-foreground" : "fill-foreground")}>
        {table.name.slice(0, 5)}
      </text>
    </svg>
  );
}

type FloorPlanProps = {
  slug: string;
  date: string;
  time: string;
  partySize: number;
  selected: string | null;
  onSelect: (table: FloorTable | null) => void;
};

export function FloorPlan({ slug, date, time, partySize, selected, onSelect }: FloorPlanProps) {
  const reduceMotion = useReducedMotion();
  const plan = useQuery({
    queryKey: ["availability", "floor", slug, date, time, partySize],
    queryFn: () => getFloorPlan(slug, date, time, partySize),
    // other guests book while this is open
    refetchInterval: 20_000,
  });

  if (plan.isPending) return <div aria-busy="true" className="h-48 animate-pulse rounded-2xl bg-muted" />;
  if (plan.isError) return <p role="alert" className="text-sm text-destructive">{plan.error.message}</p>;

  return (
    <div className="space-y-4">
      {areas.map((area) => {
        const tables = plan.data.tables.filter((table) => table.area === area.id);
        if (tables.length === 0) return null;

        return (
          <div key={area.id} className="rounded-2xl border bg-muted p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{area.label}</p>
            <ul className="flex flex-wrap gap-3">
              {tables.map((table, i) => {
                const isSelected = selected === table.id;
                return (
                  <motion.li key={table.id} initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}>
                    <button
                      type="button"
                      disabled={table.state !== "free"}
                      aria-pressed={isSelected}
                      aria-label={`Table ${table.name}, ${table.capacity} seats, ${stateText[table.state]}`}
                      onClick={() => onSelect(isSelected ? null : table)}
                      className="flex flex-col items-center rounded-2xl p-1 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring enabled:hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <TableShape table={table} selected={isSelected} />
                      <span className="text-xs text-muted-foreground">
                        {table.state === "taken" ? "Booked" : `${table.capacity} seats`}
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        );
      })}
      <p className="text-xs text-muted-foreground">Pick a table, or skip this and we choose the best fit for you.</p>
    </div>
  );
}
