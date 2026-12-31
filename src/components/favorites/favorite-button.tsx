"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/use-favorites";
import type { FavoriteType } from "@/lib/api/favorites";
import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  type: FavoriteType;
  id: string;
  name?: string;
  // overlay sits on a photo, plain sits next to a heading
  variant?: "overlay" | "plain";
  className?: string;
};

export function FavoriteButton({ type, id, name, variant = "overlay", className }: FavoriteButtonProps) {
  const favorites = useFavorites();

  if (!favorites.canSave) return null;

  const active = favorites.isFavorite(type, id);
  const subject = name ?? (type === "item" ? "this dish" : "this restaurant");

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${subject} from favourites` : `Save ${subject} to favourites`}
      onClick={() => favorites.toggle(type, id)}
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
        variant === "overlay" ? "bg-background/90 shadow hover:bg-background" : "border bg-card hover:bg-muted",
        className,
      )}
    >
      <Heart className={cn("size-5 transition-colors", active ? "fill-primary text-primary" : "text-foreground")} />
    </button>
  );
}
