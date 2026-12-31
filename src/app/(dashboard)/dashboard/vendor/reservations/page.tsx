import type { Metadata } from "next";
import { VendorReservations } from "@/components/dashboard/vendor-reservations";

export const metadata: Metadata = { title: "Reservations" };

export default function VendorReservationsPage() {
  return <VendorReservations />;
}
