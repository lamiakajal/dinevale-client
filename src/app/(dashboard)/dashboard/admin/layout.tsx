import { Suspense } from "react";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { RoleGate } from "@/components/dashboard/role-gate";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <RoleGate role="admin">{children}</RoleGate>
    </Suspense>
  );
}
