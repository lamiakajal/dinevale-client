import { Suspense } from "react";
import { redirect } from "next/navigation";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { requireUser } from "@/lib/session";

async function RoleRedirect(): Promise<never> {
  const user = await requireUser();
  const role = user.role === "vendor" || user.role === "admin" ? user.role : "customer";
  redirect(`/dashboard/${role}`);
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <RoleRedirect />
    </Suspense>
  );
}
