import type { Metadata } from "next";
import { AdminMenuReview } from "@/components/dashboard/admin-menu-review";

export const metadata: Metadata = { title: "Menu review" };

export default function AdminMenuPage() {
  return <AdminMenuReview />;
}
