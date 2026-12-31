import type { Metadata } from "next";
import { BookingRulesForm } from "@/components/dashboard/booking-rules-form";

export const metadata: Metadata = { title: "Booking rules" };

export default function VendorBookingRulesPage() {
  return <BookingRulesForm />;
}
