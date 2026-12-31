import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { FilterPanel } from "@/components/menu/filter-panel";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { MenuToolbar } from "@/components/menu/menu-toolbar";
import { Pagination } from "@/components/menu/pagination";
import { getCategories, getCuisines } from "@/lib/api/catalog";
import { getMenu, toMenuItemSummary } from "@/lib/api/menu";
import { pickMenuParams } from "@/lib/menu-query";

type MenuBrowserProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function MenuBrowser({ searchParams }: MenuBrowserProps) {
  const params = pickMenuParams(await searchParams);

  try {
    const [menu, categories, cuisines] = await Promise.all([
      getMenu({ ...params, limit: "12" }),
      getCategories(),
      getCuisines(),
    ]);

    return (
      <div className="space-y-6">
        <MenuToolbar total={menu.total} />
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <FilterPanel categories={categories} cuisines={cuisines} />
          <div>
            {menu.items.length === 0 ? (
              <EmptyState
                title="No dishes match your filters"
                text="Try a different search or remove some filters."
                actionLabel="Clear all filters"
                actionHref="/menu"
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {menu.items.map((item) => (
                  <MenuItemCard key={item.id} item={toMenuItemSummary(item)} />
                ))}
              </div>
            )}
            <Pagination page={menu.page} totalPages={menu.totalPages} params={params} />
          </div>
        </div>
      </div>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "The menu could not be loaded";
    return <ErrorState message={message} retryHref="/menu" />;
  }
}
