"use client";

import { useState } from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { useMenuQuery } from "@/components/menu/use-menu-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DIETARY_OPTIONS, RATING_OPTIONS } from "@/lib/menu-query";
import { cn } from "@/lib/utils";
import type { CatalogEntry } from "@/types/api";

type FilterPanelProps = {
  categories: CatalogEntry[];
  cuisines: CatalogEntry[];
};

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">{title}</p>
      {children}
    </div>
  );
}

export function FilterPanel({ categories, cuisines }: FilterPanelProps) {
  const { params, update } = useMenuQuery();
  const [open, setOpen] = useState(false);

  const dietary = params.get("dietary")?.split(",").filter(Boolean) ?? [];
  const hasFilters = ["category", "cuisine", "dietary", "location", "minPrice", "maxPrice", "minRating"].some((key) =>
    params.get(key),
  );

  function toggleDietary(value: string) {
    const next = dietary.includes(value) ? dietary.filter((tag) => tag !== value) : [...dietary, value];
    update({ dietary: next.length ? next.join(",") : null });
  }

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <Button type="button" variant="outline" className="mb-4 w-full lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
        <SlidersHorizontal />
        Filters
      </Button>

      <div className={cn("space-y-6 rounded-2xl border bg-card p-5", open ? "block" : "hidden lg:block")}>
        <Group title="Category">
          <Select
            aria-label="Category"
            value={params.get("category") ?? ""}
            onChange={(event) => update({ category: event.target.value || null })}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </Select>
        </Group>

        <Group title="Cuisine">
          <Select
            aria-label="Cuisine"
            value={params.get("cuisine") ?? ""}
            onChange={(event) => update({ cuisine: event.target.value || null })}
          >
            <option value="">All cuisines</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine.id} value={cuisine.slug}>
                {cuisine.name}
              </option>
            ))}
          </Select>
        </Group>

        <Group title="Dietary">
          <div className="flex flex-wrap gap-2">
            {DIETARY_OPTIONS.map((option) => {
              const active = dietary.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleDietary(option.value)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-sm transition-colors",
                    active ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Group>

        <Group title="Price">
          <form
            key={`${params.get("minPrice")}-${params.get("maxPrice")}`}
            className="flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const min = String(data.get("minPrice") ?? "").trim();
              const max = String(data.get("maxPrice") ?? "").trim();
              update({ minPrice: min || null, maxPrice: max || null });
            }}
          >
            <Input name="minPrice" type="number" min={0} step="0.5" placeholder="Min" defaultValue={params.get("minPrice") ?? ""} aria-label="Minimum price" />
            <Input name="maxPrice" type="number" min={0} step="0.5" placeholder="Max" defaultValue={params.get("maxPrice") ?? ""} aria-label="Maximum price" />
            <Button type="submit" variant="secondary" className="shrink-0">
              Go
            </Button>
          </form>
        </Group>

        <Group title="Minimum rating">
          <Select
            aria-label="Minimum rating"
            value={params.get("minRating") ?? ""}
            onChange={(event) => update({ minRating: event.target.value || null })}
          >
            <option value="">Any rating</option>
            {RATING_OPTIONS.map((rating) => (
              <option key={rating} value={rating}>
                {rating} and up
              </option>
            ))}
          </Select>
        </Group>

        <Group title="Location">
          <form
            key={params.get("location") ?? ""}
            onSubmit={(event) => {
              event.preventDefault();
              const value = String(new FormData(event.currentTarget).get("location") ?? "").trim();
              update({ location: value || null });
            }}
          >
            <Input name="location" placeholder="Area or city" defaultValue={params.get("location") ?? ""} aria-label="Location" />
          </form>
        </Group>

        {hasFilters && (
          <Button asChild variant="ghost" className="w-full">
            <Link href="/menu">Clear all filters</Link>
          </Button>
        )}
      </div>
    </aside>
  );
}
