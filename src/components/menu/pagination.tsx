import Link from "next/link";
import { Button } from "@/components/ui/button";
import { menuQuery, type MenuSearchParams } from "@/lib/menu-query";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  params: MenuSearchParams;
};

export function Pagination({ page, totalPages, params }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (target: number) => `/menu?${menuQuery(params, target)}`;
  const first = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => first + i);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Button asChild variant="outline" size="sm">
          <Link href={href(page - 1)}>Previous</Link>
        </Button>
      )}
      {pages.map((number) => (
        <Link
          key={number}
          href={href(number)}
          aria-current={number === page ? "page" : undefined}
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border text-sm font-medium",
            number === page ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
          )}
        >
          {number}
        </Link>
      ))}
      {page < totalPages && (
        <Button asChild variant="outline" size="sm">
          <Link href={href(page + 1)}>Next</Link>
        </Button>
      )}
    </nav>
  );
}
