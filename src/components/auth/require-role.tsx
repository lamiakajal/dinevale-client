"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { useSession } from "@/lib/auth-client";

type RequireRoleProps = {
  role: "customer" | "vendor" | "admin";
  audience: string;
  children: React.ReactNode;
};

// shows the page only to signed in people of one role
export function RequireRole({ role, audience, children }: RequireRoleProps) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!session) {
    return (
      <EmptyState
        title="Sign in to continue"
        text={`This page is for ${audience}. Sign in to see it.`}
        actionLabel="Sign in"
        actionHref="/sign-in"
      />
    );
  }

  if ((session.user.role ?? "customer") !== role) {
    return <EmptyState title={`This page is for ${audience}`} text="Your account cannot open it." actionLabel="Back to home" actionHref="/" />;
  }

  return <>{children}</>;
}
