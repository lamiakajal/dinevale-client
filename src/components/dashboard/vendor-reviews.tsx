"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pager } from "@/components/dashboard/pager";
import { StarDisplay } from "@/components/reviews/stars";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { getVendorReviews } from "@/lib/api/reviews";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export function VendorReviews() {
  const [page, setPage] = useState(1);
  const reviews = useQuery({ queryKey: ["vendor-reviews", page], queryFn: () => getVendorReviews(page) });

  if (reviews.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (reviews.isError) {
    return <ErrorState message={reviews.error.message} retryHref="/dashboard/vendor/reviews" />;
  }
  if (reviews.data.items.length === 0) {
    return <EmptyState title="No reviews yet" text="Guests can rate your dishes and your restaurant once their order is delivered." />;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm text-muted-foreground">{reviews.data.total} reviews</p>
      <ul className="space-y-4">
        {reviews.data.items.map((review) => (
          <li key={review.id} className="rounded-2xl border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">{review.targetName}</p>
              <time dateTime={review.createdAt} className="text-sm text-muted-foreground">
                {formatter.format(new Date(review.createdAt))}
              </time>
            </div>
            <StarDisplay value={review.rating} className="mt-1" />
            {review.comment && <p className="mt-3">{review.comment}</p>}
            <p className="mt-3 text-sm text-muted-foreground">{review.authorName}</p>
          </li>
        ))}
      </ul>
      <Pager page={page} totalPages={reviews.data.totalPages} onChange={setPage} />
    </div>
  );
}
