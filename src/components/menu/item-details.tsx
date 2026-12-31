import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { ImageGallery } from "@/components/menu/image-gallery";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { OrderPanel } from "@/components/menu/order-panel";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { Rating } from "@/components/shared/rating";
import { Badge } from "@/components/ui/badge";
import { ApiError } from "@/lib/api/client";
import { getMenuItem } from "@/lib/api/menu-item";
import { toMenuItemSummary } from "@/lib/api/menu";
import { formatPrice } from "@/lib/format";

export async function ItemDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // an invalid or unavailable id shows the not found page, anything else goes to the error page
  const { item, related } = await getMenuItem(id).catch((error) => {
    if (error instanceof ApiError && (error.status === 400 || error.status === 404)) notFound();
    throw error;
  });

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/menu" className="hover:text-foreground">
          Menu
        </Link>
        {" / "}
        <Link href={`/menu?category=${item.category.slug}`} className="hover:text-foreground">
          {item.category.name}
        </Link>
        {" / "}
        <span className="text-foreground">{item.itemName}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ImageGallery images={item.images} alt={item.itemName} />

        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{item.category.name}</Badge>
            <Badge variant="outline">{item.cuisine.name}</Badge>
            {item.dietaryTags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          <div className="flex items-start justify-between gap-3">
            <h1 className="text-4xl font-bold">{item.itemName}</h1>
            <FavoriteButton type="item" id={item.id} name={item.itemName} variant="plain" />
          </div>
          <Rating value={item.avgRating} count={item.reviewCount} />
          <p className="font-display text-3xl font-bold">
            {item.variants.length > 0 ? "From " : ""}
            {formatPrice(item.price)}
          </p>
          <p className="text-muted-foreground">{item.description}</p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              {item.location}
            </li>
            {item.prepTimeMinutes && (
              <li className="flex items-center gap-1.5">
                <Clock className="size-4" />
                About {item.prepTimeMinutes} minutes
              </li>
            )}
          </ul>

          <Link
            href={`/restaurants/${item.restaurant.slug}`}
            className="flex items-center justify-between rounded-2xl border bg-card p-4 transition-shadow hover:shadow-md"
          >
            <span>
              <span className="flex items-center gap-1.5 font-semibold">
                {item.restaurant.name}
                {item.restaurant.isVerified && <BadgeCheck className="size-4 text-primary" aria-label="Verified restaurant" />}
                {item.restaurant.isPremium && <Badge>Premium</Badge>}
              </span>
              <span className="text-sm text-muted-foreground">
                {item.restaurant.area}, {item.restaurant.city}
              </span>
            </span>
            <span className="text-sm font-semibold text-primary dark:text-secondary">View restaurant &rarr;</span>
          </Link>

          <OrderPanel item={item} />
        </div>
      </div>

      <ReviewsSection target={{ kind: "item", id: item.id }} />

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-3xl font-bold">More from {item.category.name}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((entry) => (
              <MenuItemCard key={entry.id} item={toMenuItemSummary(entry)} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
