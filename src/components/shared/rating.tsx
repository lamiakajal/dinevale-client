import { Star } from "lucide-react";

type RatingProps = {
  value: number;
  count?: number;
};

export function Rating({ value, count }: RatingProps) {
  return (
    <p className="flex items-center gap-1.5 text-sm">
      <Star className="size-4 fill-secondary text-secondary" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-muted-foreground">({count} reviews)</span>}
    </p>
  );
}
