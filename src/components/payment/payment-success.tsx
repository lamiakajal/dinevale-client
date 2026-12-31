"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { getSubscriptionStatus } from "@/lib/api/payments";

const GIVE_UP_AFTER_MS = 40_000;

// the redirect from Stripe proves nothing, Premium counts only when the webhook has set it,
// so this page asks the server until the plan changes
export function PaymentSuccess() {
  const [startedAt] = useState(() => Date.now());
  const status = useQuery({
    queryKey: ["subscription", "confirm"],
    queryFn: getSubscriptionStatus,
    refetchInterval: (query) =>
      query.state.data?.plan === "premium" || Date.now() - startedAt > GIVE_UP_AFTER_MS ? false : 2000,
  });

  const confirmed = status.data?.plan === "premium";
  const timedOut = !confirmed && Date.now() - startedAt > GIVE_UP_AFTER_MS;

  return (
    <div className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center">
      {confirmed ? (
        <>
          <h1 className="text-3xl font-bold">You are Premium</h1>
          <p className="mt-3 text-muted-foreground">
            Thank you. Stripe confirmed your payment and your restaurant can now publish as many dishes as it likes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard/vendor/menu/new">Add a dish</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/dashboard/vendor/subscription">View my plan</Link>
            </Button>
          </div>
        </>
      ) : timedOut ? (
        <>
          <h1 className="text-3xl font-bold">We are still waiting for Stripe</h1>
          <p className="mt-3 text-muted-foreground">
            Your payment may still be on its way. Premium starts the moment Stripe confirms it, you do not need to pay again.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={() => status.refetch()}>
              Check again
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/dashboard/vendor/subscription">Go to my plan</Link>
            </Button>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold">Confirming your payment</h1>
          <p role="status" className="mt-3 text-muted-foreground">
            Thank you. We are waiting for Stripe to confirm the payment, this usually takes a few seconds.
          </p>
          <div aria-hidden="true" className="mx-auto mt-6 h-1.5 w-48 animate-pulse rounded-full bg-primary" />
        </>
      )}
    </div>
  );
}
