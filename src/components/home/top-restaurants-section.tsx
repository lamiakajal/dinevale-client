import { SectionHeading } from "@/components/home/section-heading";
import { TopRestaurants } from "@/components/home/top-restaurants";
import { RestaurantListCard } from "@/components/restaurants/restaurant-list-card";
import { Reveal } from "@/components/shared/reveal";
import { getRestaurants } from "@/lib/api/restaurants";
import { topRestaurants as fallback } from "@/lib/mock/home-sections";

// Premium restaurants come first, the API sorts them that way
export async function TopRestaurantsSection() {
  const result = await getRestaurants({ sort: "featured", limit: "6" }).catch(() => null);

  // the home page must still render if the API is down
  if (!result || result.items.length === 0) {
    return <TopRestaurants restaurants={fallback} />;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading kicker="RESTAURANTS" title="Top restaurants near you" href="/restaurants" linkLabel="View all" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map((restaurant, i) => (
          <Reveal key={restaurant.id} delay={(i % 3) * 0.06} className="h-full">
            <RestaurantListCard restaurant={restaurant} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
