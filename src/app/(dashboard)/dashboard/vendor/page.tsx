import type { Metadata } from "next";
import { VendorOverview } from "@/components/dashboard/vendor-overview";

export const metadata: Metadata = { title: "Restaurant dashboard" };

export default function VendorDashboardPage() {
  return <VendorOverview />;
}
