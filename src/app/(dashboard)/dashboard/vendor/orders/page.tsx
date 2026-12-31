import type { Metadata } from "next";
import { VendorOrdersList } from "@/components/dashboard/vendor-orders-list";

export const metadata: Metadata = { title: "Orders" };

export default function VendorOrdersPage() {
  return <VendorOrdersList />;
}
