"use client";

import { Check } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getSubscriptionStatus, openBillingPortal, startCheckout } from "@/lib/api/payments";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
const timeFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

const plans = [
  {
    key: "free",
    name: "Free",
    points: ["Up to 3 active dishes", "Basic vendor dashboard", "Order management"],
  },
  {
    key: "premium",
    name: "Premium",
    points: ["Unlimited active dishes", "Everything in Free", "Premium badge on your restaurant and dishes, and a featured spot on the home page and in the lists"],
  },
];

export function SubscriptionView() {
  const status = useQuery({ queryKey: ["subscription"], queryFn: getSubscriptionStatus });

  // both buttons send the browser to a Stripe page
  const upgrade = useMutation({
    mutationFn: startCheckout,
    onSuccess: (url) => {
      window.location.href = url;
    },
    onError: (error) => toast.error(error.message),
  });
  const manage = useMutation({
    mutationFn: openBillingPortal,
    onSuccess: (url) => {
      window.location.href = url;
    },
    onError: (error) => toast.error(error.message),
  });

  if (status.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (status.isError) {
    return <ErrorState message={status.error.message} retryHref="/dashboard/vendor/subscription" />;
  }

  const { plan, expiresAt, canManage, transactions } = status.data;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        {plans.map((item) => {
          const current = item.key === plan;
          return (
            <section
              key={item.key}
              className={cn("flex flex-col rounded-2xl border bg-card p-6", current && "border-primary ring-1 ring-primary")}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{item.name}</h2>
                {current && (
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                    Your plan
                  </span>
                )}
              </div>

              <ul className="mt-4 flex-1 space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    {point}
                  </li>
                ))}
              </ul>

              {item.key === "premium" && plan === "free" && (
                <Button size="lg" className="mt-6" disabled={upgrade.isPending} onClick={() => upgrade.mutate()}>
                  {upgrade.isPending ? "Opening the payment page..." : "Upgrade to Premium"}
                </Button>
              )}
              {item.key === "premium" && plan === "premium" && (
                <div className="mt-6 space-y-3">
                  {expiresAt && (
                    <p className="text-sm text-muted-foreground">Active until {dateFormatter.format(new Date(expiresAt))}</p>
                  )}
                  {canManage && (
                    <Button variant="outline" disabled={manage.isPending} onClick={() => manage.mutate()}>
                      {manage.isPending ? "Opening..." : "Manage or cancel subscription"}
                    </Button>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {plan === "free" && (
        <p className="text-sm text-muted-foreground">
          Payments are handled by Stripe. Your Premium plan starts as soon as Stripe confirms the payment to us, which usually
          takes a few seconds.
        </p>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Payment history</h2>
        {transactions.length === 0 ? (
          <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">No payments yet.</p>
        ) : (
          <ul className="divide-y rounded-2xl border bg-card">
            {transactions.map((transaction) => (
              <li key={transaction.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                <div>
                  <p className="font-medium">Premium subscription</p>
                  <p className="text-sm text-muted-foreground">{timeFormatter.format(new Date(transaction.createdAt))}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{formatMoney(transaction.amount, transaction.currency)}</span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      transaction.status === "paid" ? "bg-emerald-600 text-white" : "border border-destructive text-destructive",
                    )}
                  >
                    {transaction.status === "paid" ? "Paid" : "Failed"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
