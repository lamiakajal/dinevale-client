import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import type { DashboardRole } from "@/lib/dashboard-nav";
import { requireUser } from "@/lib/session";

// runs on the server: guests go to sign in, other roles go back to the home page
export async function RoleGate({ role, children }: { role: DashboardRole; children: React.ReactNode }) {
  const user = await requireUser([role]);

  return (
    <DashboardShell
      role={role}
      user={{ name: user.name, email: user.email, image: user.image ?? null, role: user.role }}
    >
      {children}
    </DashboardShell>
  );
}
