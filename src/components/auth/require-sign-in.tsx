"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { useSession } from "@/lib/auth-client";

// for pages that every signed in role can open
export function RequireSignIn({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!session) {
    return <EmptyState title="Sign in to continue" text="Sign in to see your notifications." actionLabel="Sign in" actionHref="/sign-in" />;
  }

  return <>{children}</>;
}
