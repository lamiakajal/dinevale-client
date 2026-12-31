"use client";

import { Search } from "lucide-react";
import { useMenuQuery } from "@/components/menu/use-menu-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MENU_SORTS } from "@/lib/menu-query";

export function MenuToolbar({ total }: { total: number }) {
  const { params, update } = useMenuQuery();
  const search = params.get("search") ?? "";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <form
        key={search}
        role="search"
        className="flex flex-1 gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get("search");
          update({ search: typeof value === "string" ? value.trim() : null });
        }}
      >
        <Input name="search" defaultValue={search} placeholder="Search dishes or restaurants" aria-label="Search the menu" />
        <Button type="submit" size="icon" aria-label="Search" className="shrink-0">
          <Search />
        </Button>
      </form>

      <p className="text-sm text-muted-foreground sm:order-last">
        {total} {total === 1 ? "item" : "items"}
      </p>

      <Select
        aria-label="Sort by"
        className="sm:w-52"
        value={params.get("sort") ?? "newest"}
        onChange={(event) => update({ sort: event.target.value === "newest" ? null : event.target.value })}
      >
        {MENU_SORTS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
