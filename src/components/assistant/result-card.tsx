import Link from "next/link";
import { Star, UtensilsCrossed } from "lucide-react";

type ResultCardProps = {
  href: string;
  title: string;
  detail: string;
  image: string | null;
  rating: number;
  reviewCount: number;
  onOpen: () => void;
};

export function ResultCard({ href, title, detail, image, rating, reviewCount, onOpen }: ResultCardProps) {
  return (
    <Link
      href={href}
      onClick={onOpen}
      className="flex items-center gap-3 rounded-xl border bg-card p-2 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {image ? (
        // photos can come from any host a restaurant uploads to
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="size-14 shrink-0 rounded-lg object-cover" loading="lazy" />
      ) : (
        <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-muted">
          <UtensilsCrossed className="size-5 text-muted-foreground" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{detail}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="size-3 fill-secondary text-secondary" aria-hidden />
          {reviewCount > 0 ? `${rating.toFixed(1)} (${reviewCount})` : "New"}
        </span>
      </span>
    </Link>
  );
}
