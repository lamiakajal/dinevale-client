import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { ListPagination } from "@/components/shared/list-pagination";
import { RestaurantFilters } from "@/components/restaurants/restaurant-filters";
import { RestaurantListCard } from "@/components/restaurants/restaurant-list-card";
import { getCuisines } from "@/lib/api/catalog";
import { getRestaurants } from "@/lib/api/restaurants";
import { pickRestaurantParams, restaurantQuery } from "@/lib/restaurant-query";

type RestaurantsBrowserProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  basePath: string;
  // the book a table page only lists restaurants that offer this service
  fixedMode?: string;
};

export async function RestaurantsBrowser({ searchParams, basePath, fixedMode }: RestaurantsBrowserProps) {
  const params = pickRestaurantParams(await searchParams);
  if (fixedMode) params.mode = fixedMode;

  try {
    const [restaurants, cuisines] = await Promise.all([getRestaurants({ ...params, limit: "12" }), getCuisines()]);

    return (
      <div className="space-y-6">
        <RestaurantFilters cuisines={cuisines} basePath={basePath} hideMode={Boolean(fixedMode)} />

        {restaurants.items.length === 0 ? (
          <EmptyState
            title="No restaurants found"
            text="Try a different search or remove some filters."
            actionLabel="Clear all filters"
            actionHref={basePath}
          />
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {restaurants.total} {restaurants.total === 1 ? "restaurant" : "restaurants"}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {restaurants.items.map((restaurant) => (
                <RestaurantListCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
            <ListPagination
              page={restaurants.page}
              totalPages={restaurants.totalPages}
              hrefFor={(page) => {
                const { mode: _mode, ...rest } = params;
                const query = restaurantQuery(fixedMode ? rest : params, page);
                return query ? `${basePath}?${query}` : basePath;
              }}
            />
          </>
        )}
      </div>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "The restaurants could not be loaded";
    return <ErrorState message={message} retryHref={basePath} />;
  }
}
