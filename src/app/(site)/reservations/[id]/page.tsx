import { Suspense } from "react";
import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { ReservationDetails } from "@/components/reservations/reservation-details";

export const metadata: Metadata = { title: "Booking details" };

export default async function ReservationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <RequireCustomer>
        <Suspense fallback={<div aria-busy="true" className="h-80 animate-pulse rounded-2xl bg-muted" />}>
          <ReservationDetails id={id} />
        </Suspense>
      </RequireCustomer>
    </div>
  );
}
