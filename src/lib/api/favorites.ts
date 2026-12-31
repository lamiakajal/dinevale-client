import type { Paginated, PublicMenuItem } from "@/types/api";
import type { PublicRestaurant } from "@/types/restaurant";
import { authedFetch } from "./authed";

export type FavoriteType = "item" | "restaurant";
export type FavoriteIds = { items: string[]; restaurants: string[] };

export function getFavoriteIds() {
  return authedFetch<FavoriteIds>("/api/favorites/ids");
}

export function addFavorite(targetType: FavoriteType, targetId: string) {
  return authedFetch<void>("/api/favorites", { method: "POST", body: JSON.stringify({ targetType, targetId }) });
}

export function removeFavorite(targetType: FavoriteType, targetId: string) {
  return authedFetch<void>(`/api/favorites/${targetType}/${encodeURIComponent(targetId)}`, { method: "DELETE" });
}

function pageQuery(page: number) {
  return page > 1 ? `?page=${page}` : "";
}

export function getFavoriteItems(page: number) {
  return authedFetch<Paginated<PublicMenuItem>>(`/api/favorites/items${pageQuery(page)}`);
}

export function getFavoriteRestaurants(page: number) {
  return authedFetch<Paginated<PublicRestaurant>>(`/api/favorites/restaurants${pageQuery(page)}`);
}
