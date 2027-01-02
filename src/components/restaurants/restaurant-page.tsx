import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, MapPin } from "lucide-react";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { BookingForm } from "@/components/reservations/booking-form";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { Rating } from "@/components/shared/rating";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { ApiError } from "@/lib/api/client";
import { toMenuItemSummary } from "@/lib/api/menu";
import { getRestaurant } from "@/lib/api/restaurants";
import { SERVICE_MODE_LABELS } from "@/lib/restaurant-query";
import { cn } from "@/lib/utils";

type RestaurantPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function RestaurantPageContent({ params, searchParams }: RestaurantPageProps) {
  const { slug } = await params;
  const rawTab = (await searchParams).tab;

  const { restaurant, menu } = await getRestaurant(slug).catch((error) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  const offersDineIn = restaurant.serviceModes.includes("dine-in");
  const tab = rawTab === "dine-in" && offersDineIn ? "dine-in" : "order";
  const orderable = restaurant.serviceModes.some((mode) => mode === "delivery" || mode === "pickup");

  // dishes grouped by category, in the order they come back
  const groups = new Map<string, typeof menu>();
  for (const item of menu) {
    groups.set(item.category.name, [...(groups.get(item.category.name) ?? []), item]);
  }

  const tabs = [
    ...(orderable ? [{ key: "order", label: "Order food", href: `/restaurants/${restaurant.slug}` }] : []),
    ...(offersDineIn ? [{ key: "dine-in", label: "Book a table", href: `/restaurants/${restaurant.slug}?tab=dine-in` }] : []),
  ];

  return (
    <>
      <div className="relative h-52 overflow-hidden rounded-3xl bg-muted md:h-72">
        {restaurant.cover && (
          <Image
            src={restaurant.cover}
            alt=""
            fill
            priority
            unoptimized={restaurant.cover.startsWith("http")}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative -mt-14 flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-background bg-card sm:-mt-16">
          {restaurant.logo ? (
            <Image src={restaurant.logo} alt="" fill unoptimized={restaurant.logo.startsWith("http")} sizes="96px" className="object-cover" />
          ) : (
            <span className="font-display text-4xl font-bold text-primary dark:text-secondary">{restaurant.name.charAt(0)}</span>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
          <h1 className="flex items-center gap-2 text-3xl font-bold md:text-4xl">
            {restaurant.name}
            {restaurant.isVerified && <BadgeCheck className="size-6 text-primary" aria-label="Verified restaurant" />}
            {restaurant.isPremium && <Badge>Premium</Badge>}
          </h1>
          <FavoriteButton type="restaurant" id={restaurant.id} name={restaurant.name} variant="plain" />
          </div>
          {restaurant.reviewCount > 0 && <Rating value={restaurant.rating} count={restaurant.reviewCount} />}
          <div className="flex flex-wrap gap-2">
            {restaurant.cuisines.map((cuisine) => (
              <Badge key={cuisine.slug} variant="outline">
                {cuisine.name}
              </Badge>
            ))}
          </div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              {restaurant.area}, {restaurant.city}
            </span>
            <span>{restaurant.serviceModes.map((mode) => SERVICE_MODE_LABELS[mode] ?? mode).join(" · ")}</span>
          </p>
          {restaurant.description && <p className="max-w-3xl text-muted-foreground">{restaurant.description}</p>}
        </div>
      </div>

      {tabs.length > 1 && (
        <nav aria-label="Restaurant sections" className="mt-8 flex border-b">
          {tabs.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={tab === item.key ? "page" : undefined}
              className={cn(
                "-mb-px border-b-2 px-5 py-3 text-sm font-semibold transition-colors",
                tab === item.key ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-8">
        {tab === "dine-in" ? (
          <Suspense fallback={<div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />}>
            <BookingForm restaurant={{ id: restaurant.id, slug: restaurant.slug, name: restaurant.name }} />
          </Suspense>
        ) : menu.length === 0 ? (
          <EmptyState title="The menu is on its way" text="This restaurant has not published any dishes yet." />
        ) : (
          <div className="space-y-12">
            {[...groups.entries()].map(([category, items]) => (
              <section key={category}>
                <h2 className="mb-5 text-2xl font-bold">{category}</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={toMenuItemSummary(item)} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <ReviewsSection target={{ kind: "restaurant", slug: restaurant.slug }} />
    </>
  );
}
