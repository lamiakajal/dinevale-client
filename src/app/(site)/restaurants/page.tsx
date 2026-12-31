import { Suspense } from "react";
import type { Metadata } from "next";
import { RestaurantsBrowser } from "@/components/restaurants/restaurants-browser";
import { RestaurantsSkeleton } from "@/components/restaurants/restaurants-skeleton";

export const metadata: Metadata = {
  title: "Restaurants",
  description: "Find restaurants near you by cuisine, area and service: delivery, pickup or dine-in.",
};

type RestaurantsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function RestaurantsPage({ searchParams }: RestaurantsPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Restaurants</h1>
        <p className="mt-2 text-muted-foreground">Order for delivery or pickup, or reserve a table.</p>
      </div>
      <Suspense fallback={<RestaurantsSkeleton />}>
        <RestaurantsBrowser searchParams={searchParams} basePath="/restaurants" />
      </Suspense>
    </div>
  );
}
