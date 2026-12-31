import type { Metadata } from "next";
import Link from "next/link";
import { RequireRole } from "@/components/auth/require-role";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Payment cancelled" };

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <RequireRole role="vendor" audience="restaurant owners">
        <div className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center">
          <h1 className="text-3xl font-bold">Payment cancelled</h1>
          <p className="mt-3 text-muted-foreground">
            No money was taken and your plan has not changed. You can upgrade whenever you are ready.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/dashboard/vendor/subscription">Back to my plan</Link>
          </Button>
        </div>
      </RequireRole>
    </div>
  );
}
