"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { StarDisplay, StarInput } from "@/components/reviews/stars";
import { Button } from "@/components/ui/button";
import { getOrderReviews, submitReviews } from "@/lib/api/reviews";
import type { OrderDto } from "@/types/order";

type Target = { type: "item" | "restaurant"; id: string; name: string };

const textareaClass =
  "min-h-16 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function RateOrder({ order }: { order: OrderDto }) {
  const queryClient = useQueryClient();
  const [answers, setAnswers] = useState<Record<string, { rating: number; comment: string }>>({});

  const saved = useQuery({ queryKey: ["order-reviews", order.id], queryFn: () => getOrderReviews(order.id) });

  const submit = useMutation({
    mutationFn: submitReviews,
    onSuccess: () => {
      toast.success("Thank you for your review");
      queryClient.invalidateQueries({ queryKey: ["order-reviews", order.id] });
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (error) => toast.error(error.message),
  });

  if (saved.isPending) {
    return <div aria-busy="true" className="h-32 animate-pulse rounded-2xl bg-muted" />;
  }
  if (saved.isError) return null;

  // a dish ordered in two sizes is still rated once
  const dishes = [...new Map(order.items.map((line) => [line.itemId, line.name])).entries()].map(
    ([id, name]): Target => ({ type: "item", id, name }),
  );
  const targets: Target[] = [...dishes, { type: "restaurant", id: order.restaurantId, name: order.restaurant?.name ?? "The restaurant" }];

  const done = new Map(saved.data.map((review) => [`${review.targetType}:${review.targetId}`, review]));
  const open = targets.filter((target) => !done.has(`${target.type}:${target.id}`));

  function change(key: string, changes: Partial<{ rating: number; comment: string }>) {
    setAnswers((current) => {
      const previous = current[key] ?? { rating: 0, comment: "" };
      return { ...current, [key]: { ...previous, ...changes } };
    });
  }

  function send() {
    const reviews = open
      .filter((target) => (answers[`${target.type}:${target.id}`]?.rating ?? 0) > 0)
      .map((target) => {
        const answer = answers[`${target.type}:${target.id}`];
        return { targetType: target.type, targetId: target.id, rating: answer.rating, comment: answer.comment.trim() || undefined };
      });

    if (reviews.length === 0) {
      toast.error("Choose a star rating for at least one item");
      return;
    }
    submit.mutate({ orderId: order.id, reviews });
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-5">
      <div>
        <h2 className="text-xl font-bold">{open.length === 0 ? "Thanks for your review" : "Rate your order"}</h2>
        {open.length > 0 && <p className="text-sm text-muted-foreground">Tell others how it was. You can rate any of these, you do not have to rate all.</p>}
      </div>

      <ul className="space-y-5">
        {targets.map((target) => {
          const key = `${target.type}:${target.id}`;
          const existing = done.get(key);

          return (
            <li key={key} className="space-y-2">
              <p className="font-medium">
                {target.name}
                {target.type === "restaurant" && <span className="font-normal text-muted-foreground"> (the restaurant)</span>}
              </p>
              {existing ? (
                <div>
                  <StarDisplay value={existing.rating} />
                  {existing.comment && <p className="mt-1 text-sm text-muted-foreground">{existing.comment}</p>}
                </div>
              ) : (
                <>
                  <StarInput label={`Rating for ${target.name}`} value={answers[key]?.rating ?? 0} onChange={(rating) => change(key, { rating })} />
                  {(answers[key]?.rating ?? 0) > 0 && (
                    <textarea
                      className={textareaClass}
                      maxLength={500}
                      placeholder="Add a comment (optional)"
                      aria-label={`Comment for ${target.name}`}
                      value={answers[key]?.comment ?? ""}
                      onChange={(event) => change(key, { comment: event.target.value })}
                    />
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>

      {open.length > 0 && (
        <Button size="lg" disabled={submit.isPending} onClick={send}>
          {submit.isPending ? "Sending..." : "Send my review"}
        </Button>
      )}
    </section>
  );
}
