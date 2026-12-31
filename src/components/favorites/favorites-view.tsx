"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pager } from "@/components/dashboard/pager";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { RestaurantListCard } from "@/components/restaurants/restaurant-list-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { getFavoriteItems, getFavoriteRestaurants } from "@/lib/api/favorites";
import { toMenuItemSummary } from "@/lib/api/menu";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "items", label: "Dishes" },
  { key: "restaurants", label: "Restaurants" },
] as const;

export function FavoritesView() {
  const [tab, setTab] = useState<"items" | "restaurants">("items");
  const [page, setPage] = useState(1);

  const items = useQuery({ queryKey: ["favorites", "items", page], queryFn: () => getFavoriteItems(page), enabled: tab === "items" });
  const restaurants = useQuery({
    queryKey: ["favorites", "restaurants", page],
    queryFn: () => getFavoriteRestaurants(page),
    enabled: tab === "restaurants",
  });
  const current = tab === "items" ? items : restaurants;

  return (
    <div className="space-y-6">
      <div className="flex border-b" role="tablist">
        {tabs.map((entry) => (
          <button
            key={entry.key}
            type="button"
            role="tab"
            aria-selected={tab === entry.key}
            onClick={() => {
              setTab(entry.key);
              setPage(1);
            }}
            className={cn(
              "-mb-px border-b-2 px-5 py-3 text-sm font-semibold transition-colors",
              tab === entry.key ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {entry.label}
          </button>
        ))}
      </div>

      {current.isPending ? (
        <div aria-busy="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : current.isError ? (
        <ErrorState message={current.error.message} retryHref="/favorites" />
      ) : current.data.items.length === 0 ? (
        <EmptyState
          title={tab === "items" ? "No saved dishes yet" : "No saved restaurants yet"}
          text="Tap the heart on anything you like and it will wait for you here."
          actionLabel={tab === "items" ? "Browse the menu" : "Find a restaurant"}
          actionHref={tab === "items" ? "/menu" : "/restaurants"}
        />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tab === "items"
              ? items.data?.items.map((item) => <MenuItemCard key={item.id} item={toMenuItemSummary(item)} />)
              : restaurants.data?.items.map((restaurant) => <RestaurantListCard key={restaurant.id} restaurant={restaurant} />)}
          </div>
          <Pager page={page} totalPages={current.data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
