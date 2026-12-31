import type { MenuItemSummary } from "@/types/home";
import type { Paginated, PublicMenuItem } from "@/types/api";
import { apiFetch } from "./client";

export async function getMenu(params: Record<string, string | undefined>, init?: RequestInit) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }

  return apiFetch<Paginated<PublicMenuItem>>(`/api/menu?${query.toString()}`, init ?? { cache: "no-store" });
}

// the card component works with a flat summary
export function toMenuItemSummary(item: PublicMenuItem): MenuItemSummary {
  return {
    id: item.id,
    name: item.itemName,
    category: item.category.name,
    restaurant: item.restaurant.name,
    price: item.price,
    // dishes of Premium restaurants carry the badge on their card
    badge: item.restaurant.isPremium ? "Premium" : undefined,
    rating: item.avgRating,
    image: item.image ?? "/images/hero/hero-01.jpg",
  };
}
