import { CategoryGrid } from "@/components/home/category-grid";
import { getCategories } from "@/lib/api/catalog";
import { categories as fallback } from "@/lib/mock/home";
import type { CatalogEntry } from "@/types/api";

export async function CategoriesSection() {
  const entries: CatalogEntry[] = await getCategories().catch(() => []);
  const withPhotos = entries
    .filter((entry): entry is typeof entry & { image: string } => Boolean(entry.image))
    .slice(0, 12);

  // the home page must still render if the API is down
  return <CategoryGrid categories={withPhotos.length > 0 ? withPhotos : fallback} />;
}
