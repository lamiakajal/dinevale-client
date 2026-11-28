import { SectionHeading } from "@/components/home/section-heading";
import { RestaurantCard } from "@/components/restaurants/restaurant-card";
import { Reveal } from "@/components/shared/reveal";
import type { RestaurantSummary } from "@/types/sections";

export function TopRestaurants({ restaurants }: { restaurants: RestaurantSummary[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="RESTAURANTS"
        title="Top restaurants near you"
        href="/restaurants"
        linkLabel="View all"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant, i) => (
          <Reveal key={restaurant.slug} delay={(i % 3) * 0.06} className="h-full">
            <RestaurantCard restaurant={restaurant} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
