import type { MetadataRoute } from "next";
import { apiFetch } from "@/lib/api/client";
import { siteConfig } from "@/lib/site";
import type { Paginated, PublicMenuItem } from "@/types/api";
import type { PublicRestaurant } from "@/types/restaurant";

const HOUR = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const pages: MetadataRoute.Sitemap = ["", "/menu", "/restaurants", "/book-a-table"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "daily",
    priority: path === "" ? 1 : 0.8,
  }));

  // if the API is down the sitemap still lists the fixed pages
  const [restaurants, items] = await Promise.all([
    apiFetch<Paginated<PublicRestaurant>>("/api/restaurants?limit=48", { next: { revalidate: HOUR } }).catch(() => null),
    apiFetch<Paginated<PublicMenuItem>>("/api/menu?limit=48", { next: { revalidate: HOUR } }).catch(() => null),
  ]);

  return [
    ...pages,
    ...(restaurants?.items ?? []).map((restaurant) => ({
      url: `${base}/restaurants/${restaurant.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...(items?.items ?? []).map((item) => ({
      url: `${base}/menu/${item.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
