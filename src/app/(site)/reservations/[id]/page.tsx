import { Suspense } from "react";
import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { ReservationDetails } from "@/components/reservations/reservation-details";

export const metadata: Metadata = { title: "Booking details" };

type Params = Promise<{ id: string }>;

async function ReservationContent({ params }: { params: Params }) {
  const { id } = await params;
  return <ReservationDetails id={id} />;
}

export default function ReservationPage({ params }: { params: Params }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <RequireCustomer>
        <Suspense fallback={<div aria-busy="true" className="h-80 animate-pulse rounded-2xl bg-muted" />}>
          <ReservationContent params={params} />
        </Suspense>
      </RequireCustomer>
    </div>
  );
}
