import type { Metadata } from "next";
import { VendorOrderDetails } from "@/components/dashboard/vendor-order-details";

export const metadata: Metadata = { title: "Order details" };

export default async function VendorOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VendorOrderDetails id={id} />;
}
