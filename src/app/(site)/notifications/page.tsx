import type { Metadata } from "next";
import { RequireSignIn } from "@/components/auth/require-sign-in";
import { NotificationsView } from "@/components/notifications/notifications-view";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">Notifications</h1>
      <RequireSignIn>
        <NotificationsView />
      </RequireSignIn>
    </div>
  );
}
