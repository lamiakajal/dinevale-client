"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

// shown inside the dashboard, so the sidebar stays when a page fails
export function DashboardError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-2xl border bg-card p-8 text-center">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-muted-foreground">This page could not be loaded. Try again, and if it keeps happening, come back in a little while.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button asChild variant="outline">
          <Link href="/dashboard">Back to the dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
