import { SectionHeading } from "@/components/home/section-heading";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { Reveal } from "@/components/shared/reveal";
import type { MenuItemSummary } from "@/types/home";

export function FeaturedItems({ items }: { items: MenuItemSummary[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="POPULAR NOW"
        title="Guest favorites"
        href="/menu"
        linkLabel="View full menu"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.06} className="h-full">
            <MenuItemCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
