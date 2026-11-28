import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RestaurantSummary } from "@/types/sections";

export function RestaurantCard({ restaurant }: { restaurant: RestaurantSummary }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={restaurant.cover}
          alt={restaurant.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-xl font-semibold">{restaurant.name}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          {restaurant.cuisine} · <Star className="size-3.5 fill-secondary text-secondary" />
          {restaurant.rating.toFixed(1)}
        </p>
        <p className="text-sm text-muted-foreground">{restaurant.modes.join(" · ")}</p>
        <div className="mt-auto flex gap-3 pt-4">
          <Button asChild className="flex-1">
            <Link href={`/restaurants/${restaurant.slug}`}>Order</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/restaurants/${restaurant.slug}?tab=dine-in`}>Book a table</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
