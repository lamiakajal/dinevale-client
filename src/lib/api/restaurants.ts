import type { Paginated, PublicMenuItem } from "@/types/api";
import type { PublicRestaurant } from "@/types/restaurant";
import { apiFetch } from "./client";

export function getRestaurants(params: Record<string, string | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }

  return apiFetch<Paginated<PublicRestaurant>>(`/api/restaurants?${query.toString()}`, { cache: "no-store" });
}

export function getRestaurant(slug: string) {
  return apiFetch<{ restaurant: PublicRestaurant; menu: PublicMenuItem[] }>(
    `/api/restaurants/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  );
}
