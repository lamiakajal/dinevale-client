import Link from "next/link";
import { CakeSlice, Coffee, Pizza, Salad, Sandwich, Soup, Utensils, type LucideIcon } from "lucide-react";
import type { Category } from "@/types/home";

const icons: Record<string, LucideIcon> = {
  pizza: Pizza,
  desserts: CakeSlice,
  drinks: Coffee,
  salads: Salad,
  sandwiches: Sandwich,
  pasta: Soup,
};

const pill =
  "flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section aria-labelledby="categories-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 id="categories-title" className="mb-4 text-center text-2xl font-semibold">
        Popular categories
      </h2>
      <ul className="flex flex-wrap justify-center gap-2">
        <li>
          <Link href="/menu" className={pill}>
            <Utensils className="size-4" aria-hidden />
            All
          </Link>
        </li>
        {categories.map((category) => {
          const Icon = icons[category.slug] ?? Utensils;
          return (
            <li key={category.slug}>
              <Link href={`/menu?category=${category.slug}`} className={pill}>
                <Icon className="size-4" aria-hidden />
                {category.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
