import { FeaturedItems } from "@/components/home/featured-items";
import { getMenu, toMenuItemSummary } from "@/lib/api/menu";
import { featuredItems as fallback } from "@/lib/mock/home";

export async function FeaturedSection() {
  const menu = await getMenu({ sort: "featured", limit: "8" }, { next: { revalidate: 60 } }).catch(() => null);
  const items = menu?.items.map(toMenuItemSummary) ?? [];

  return <FeaturedItems items={items.length > 0 ? items : fallback} />;
}
