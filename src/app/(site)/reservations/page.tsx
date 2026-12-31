import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { MyReservations } from "@/components/reservations/my-reservations";

export const metadata: Metadata = { title: "My bookings" };

export default function ReservationsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">My bookings</h1>
      <RequireCustomer>
        <MyReservations />
      </RequireCustomer>
    </div>
  );
}
