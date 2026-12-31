"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { useSession } from "@/lib/auth-client";

// shows the page only to signed in customers
export function RequireCustomer({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!session) {
    return (
      <EmptyState
        title="Sign in to continue"
        text="You need a customer account to place orders and see your order history."
        actionLabel="Sign in"
        actionHref="/sign-in"
      />
    );
  }

  if ((session.user.role ?? "customer") !== "customer") {
    return (
      <EmptyState
        title="This page is for customers"
        text="Restaurant and admin accounts cannot place or track customer orders."
        actionLabel="Back to home"
        actionHref="/"
      />
    );
  }

  return <>{children}</>;
}
