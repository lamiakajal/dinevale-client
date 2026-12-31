import { Suspense } from "react";
import type { Metadata } from "next";
import { RestaurantPageContent } from "@/components/restaurants/restaurant-page";
import { apiFetch } from "@/lib/api/client";
import { truncate } from "@/lib/seo";
import type { PublicRestaurant } from "@/types/restaurant";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Pick<PageProps, "params">): Promise<Metadata> {
  const { slug } = await params;
  const data = await apiFetch<{ restaurant: PublicRestaurant }>(`/api/restaurants/${encodeURIComponent(slug)}`, {
    next: { revalidate: 300 },
  }).catch(() => null);

  if (!data) return { title: "Restaurant" };

  const { restaurant } = data;
  const cuisines = restaurant.cuisines.map((cuisine) => cuisine.name).join(", ");
  const title = `${restaurant.name} in ${restaurant.area}`;
  const description = truncate(restaurant.description || `${cuisines} in ${restaurant.area}, ${restaurant.city}. Order online or book a table.`);

  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: restaurant.cover ? [{ url: restaurant.cover }] : undefined },
  };
}

export default function RestaurantPage({ params, searchParams }: PageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<div aria-busy="true" className="h-96 animate-pulse rounded-3xl bg-muted" />}>
        <RestaurantPageContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
