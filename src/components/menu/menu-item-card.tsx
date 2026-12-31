import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { MenuItemSummary } from "@/types/home";

export function MenuItemCard({ item }: { item: MenuItemSummary }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          unoptimized={item.image.startsWith("http")}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {item.badge && <Badge className="absolute left-3 top-3">{item.badge}</Badge>}
        <FavoriteButton type="item" id={item.id} name={item.name} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground">
          {item.restaurant} · {item.category}
        </p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="size-3.5 fill-secondary text-secondary" />
          {item.rating.toFixed(1)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-display text-lg font-bold">{formatPrice(item.price)}</span>
          <Button asChild size="sm">
            <Link href={`/menu/${item.id}`}>View details</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
