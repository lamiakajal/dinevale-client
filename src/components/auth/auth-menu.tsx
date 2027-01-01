"use client";

import Link from "next/link";
import { UserMenu } from "@/components/auth/user-menu";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

export function AuthMenu() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div aria-hidden="true" className="size-10 animate-pulse rounded-full bg-muted" />;
  }

  if (!session) {
    return (
      <div className="hidden items-center gap-2 sm:flex">
        <Button asChild variant="ghost" className="hidden sm:inline-flex">
          <Link href="/sign-up">Sign up</Link>
        </Button>
        <Button asChild>
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    );
  }

  return <UserMenu user={session.user} />;
}
