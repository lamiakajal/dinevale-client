import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SERVICE_MODE_LABELS } from "@/lib/restaurant-query";
import type { PublicRestaurant } from "@/types/restaurant";

export function RestaurantListCard({ restaurant }: { restaurant: PublicRestaurant }) {
  const offersDineIn = restaurant.serviceModes.includes("dine-in");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-video bg-muted">
        <FavoriteButton type="restaurant" id={restaurant.id} name={restaurant.name} className="absolute right-3 top-3 z-10" />
        {restaurant.isPremium && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground shadow">
            Premium
          </span>
        )}
        {restaurant.cover ? (
          <Image
            src={restaurant.cover}
            alt=""
            fill
            unoptimized={restaurant.cover.startsWith("http")}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center font-display text-5xl font-bold text-muted-foreground">
            {restaurant.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="flex items-center gap-1.5 text-xl font-semibold">
          {restaurant.name}
          {restaurant.isVerified && <BadgeCheck className="size-4 text-primary" aria-label="Verified restaurant" />}
        </h3>

        {restaurant.cuisines.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {restaurant.cuisines.map((cuisine) => (
              <Badge key={cuisine.slug} variant="outline">
                {cuisine.name}
              </Badge>
            ))}
          </div>
        )}

        {restaurant.reviewCount > 0 && (
          <p className="flex items-center gap-1 text-sm">
            <Star className="size-4 fill-secondary text-secondary" />
            <span className="font-semibold">{restaurant.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({restaurant.reviewCount})</span>
          </p>
        )}

        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4" />
          {restaurant.area}, {restaurant.city}
        </p>
        <p className="text-sm text-muted-foreground">
          {restaurant.serviceModes.map((mode) => SERVICE_MODE_LABELS[mode] ?? mode).join(" · ")}
        </p>

        <div className="mt-auto flex gap-3 pt-3">
          <Button asChild className="flex-1">
            <Link href={`/restaurants/${restaurant.slug}`}>View menu</Link>
          </Button>
          {offersDineIn && (
            <Button asChild variant="outline" className="flex-1">
              <Link href={`/restaurants/${restaurant.slug}?tab=dine-in`}>Book a table</Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
