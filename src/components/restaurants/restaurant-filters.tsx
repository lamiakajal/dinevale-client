"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMenuQuery } from "@/components/menu/use-menu-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { CatalogEntry } from "@/types/api";

type RestaurantFiltersProps = {
  cuisines: CatalogEntry[];
  basePath: string;
  hideMode?: boolean;
};

export function RestaurantFilters({ cuisines, basePath, hideMode = false }: RestaurantFiltersProps) {
  const { params, update } = useMenuQuery();
  const search = params.get("search") ?? "";
  const location = params.get("location") ?? "";
  const hasFilters = ["search", "cuisine", "location", "mode"].some((key) => params.get(key));

  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-[1fr_200px_200px_200px]">
        <form
          key={search}
          role="search"
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            update({ search: String(new FormData(event.currentTarget).get("search") ?? "").trim() || null });
          }}
        >
          <Input name="search" defaultValue={search} placeholder="Search restaurants" aria-label="Search restaurants" />
          <Button type="submit" size="icon" aria-label="Search" className="shrink-0">
            <Search />
          </Button>
        </form>

        <Select aria-label="Cuisine" value={params.get("cuisine") ?? ""} onChange={(event) => update({ cuisine: event.target.value || null })}>
          <option value="">All cuisines</option>
          {cuisines.map((cuisine) => (
            <option key={cuisine.id} value={cuisine.slug}>
              {cuisine.name}
            </option>
          ))}
        </Select>

        {!hideMode && (
          <Select aria-label="Service" value={params.get("mode") ?? ""} onChange={(event) => update({ mode: event.target.value || null })}>
            <option value="">Any service</option>
            <option value="delivery">Delivery</option>
            <option value="pickup">Pickup</option>
            <option value="dine-in">Dine-in</option>
          </Select>
        )}

        <form
          key={location}
          onSubmit={(event) => {
            event.preventDefault();
            update({ location: String(new FormData(event.currentTarget).get("location") ?? "").trim() || null });
          }}
        >
          <Input name="location" defaultValue={location} placeholder="Area or city" aria-label="Location" />
        </form>
      </div>

      {hasFilters && (
        <Button asChild variant="ghost" size="sm">
          <Link href={basePath}>Clear all filters</Link>
        </Button>
      )}
    </div>
  );
}
