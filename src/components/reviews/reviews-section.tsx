"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { StarDisplay } from "@/components/reviews/stars";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getItemReviews, getRestaurantReviews } from "@/lib/api/reviews";

type ReviewsSectionProps = {
  target: { kind: "item"; id: string } | { kind: "restaurant"; slug: string };
};

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export function ReviewsSection({ target }: ReviewsSectionProps) {
  const [page, setPage] = useState(1);
  const key = target.kind === "item" ? target.id : target.slug;

  const reviews = useQuery({
    queryKey: ["reviews", target.kind, key, page],
    queryFn: () => (target.kind === "item" ? getItemReviews(target.id, page) : getRestaurantReviews(target.slug, page)),
  });

  return (
    <section aria-labelledby="reviews-heading" className="mt-16">
      <h2 id="reviews-heading" className="mb-6 text-3xl font-bold">
        Reviews
      </h2>

      {reviews.isPending ? (
        <div aria-busy="true" className="h-40 animate-pulse rounded-2xl bg-muted" />
      ) : reviews.isError ? (
        <ErrorState message={reviews.error.message} retryHref="#reviews-heading" />
      ) : reviews.data.total === 0 ? (
        <p className="rounded-2xl border bg-card p-6 text-muted-foreground">
          No reviews yet. After an order is delivered, you can be the first to rate it.
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          <div className="space-y-3 rounded-2xl border bg-card p-5">
            <p className="font-display text-5xl font-bold">{reviews.data.average.toFixed(1)}</p>
            <StarDisplay value={reviews.data.average} />
            <p className="text-sm text-muted-foreground">
              {reviews.data.total} {reviews.data.total === 1 ? "review" : "reviews"}
            </p>

            <ul className="space-y-1.5 pt-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.data.distribution[String(star)] ?? 0;
                const percent = (count / reviews.data.total) * 100;
                return (
                  <li key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-3">{star}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full bg-secondary" style={{ width: `${percent}%` }} />
                    </span>
                    <span className="w-6 text-right text-muted-foreground">{count}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4">
            <ul className="space-y-4">
              {reviews.data.items.map((review) => (
                <li key={review.id} className="rounded-2xl border bg-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StarDisplay value={review.rating} />
                    <time dateTime={review.createdAt} className="text-sm text-muted-foreground">
                      {formatter.format(new Date(review.createdAt))}
                    </time>
                  </div>
                  {review.comment && <p className="mt-3">{review.comment}</p>}
                  <p className="mt-3 text-sm font-medium text-muted-foreground">{review.authorName}</p>
                </li>
              ))}
            </ul>

            {reviews.data.totalPages > 1 && (
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {page} of {reviews.data.totalPages}
                </span>
                <Button variant="outline" size="sm" disabled={page >= reviews.data.totalPages} onClick={() => setPage(page + 1)}>
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
