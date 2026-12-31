import { Suspense } from "react";
import type { Metadata } from "next";
import { RestaurantsBrowser } from "@/components/restaurants/restaurants-browser";
import { RestaurantsSkeleton } from "@/components/restaurants/restaurants-skeleton";

export const metadata: Metadata = {
  title: "Book a table",
  description: "Find a restaurant that takes table reservations and book your seat.",
};

type BookATablePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function BookATablePage({ searchParams }: BookATablePageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Book a table</h1>
        <p className="mt-2 text-muted-foreground">Restaurants where you can sit down and dine in.</p>
      </div>
      <Suspense fallback={<RestaurantsSkeleton />}>
        <RestaurantsBrowser searchParams={searchParams} basePath="/book-a-table" fixedMode="dine-in" />
      </Suspense>
    </div>
  );
}
