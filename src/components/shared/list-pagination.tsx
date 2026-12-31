import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ListPaginationProps = {
  page: number;
  totalPages: number;
  // builds the address of a page, so any list can keep its own filters
  hrefFor: (page: number) => string;
};

export function ListPagination({ page, totalPages, hrefFor }: ListPaginationProps) {
  if (totalPages <= 1) return null;

  const first = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => first + i);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Button asChild variant="outline" size="sm">
          <Link href={hrefFor(page - 1)}>Previous</Link>
        </Button>
      )}
      {pages.map((number) => (
        <Link
          key={number}
          href={hrefFor(number)}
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
          <Link href={hrefFor(page + 1)}>Next</Link>
        </Button>
      )}
    </nav>
  );
}
