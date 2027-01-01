import { CategoryGrid } from "@/components/home/category-grid";
import { getCategories } from "@/lib/api/catalog";
import { categories as fallback } from "@/lib/mock/home";
import type { CatalogEntry } from "@/types/api";

export async function CategoriesSection() {
  const entries: CatalogEntry[] = await getCategories().catch(() => []);
  const live = entries.slice(0, 10).map((entry) => ({ slug: entry.slug, name: entry.name, image: entry.image ?? "" }));

  // the home page must still render if the API is down
  return <CategoryGrid categories={live.length > 0 ? live : fallback} />;
}
