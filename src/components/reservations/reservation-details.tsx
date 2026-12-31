"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ReservationStatusBadge, reservationLabel } from "@/components/reservations/reservation-status-badge";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { cancelReservation, getMyReservation } from "@/lib/api/reservations";

export function ReservationDetails({ id }: { id: string }) {
  const booked = useSearchParams().get("booked") === "1";
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);

  const query = useQuery({ queryKey: ["reservation", id], queryFn: () => getMyReservation(id) });

  const cancel = useMutation({
    mutationFn: () => cancelReservation(id),
    onSuccess: () => {
      setConfirming(false);
      toast.success("Your booking was cancelled");
      queryClient.invalidateQueries({ queryKey: ["reservation", id] });
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
    onError: (error) => {
      setConfirming(false);
      toast.error(error.message);
    },
  });

  if (query.isPending) {
    return <div aria-busy="true" className="h-80 animate-pulse rounded-2xl bg-muted" />;
  }
  if (query.isError) {
    return <ErrorState message={query.error.message} retryHref={`/reservations/${id}`} />;
  }

  const reservation = query.data.reservation;
  const zone = { timeZone: reservation.timeZone };
  const dateText = new Intl.DateTimeFormat("en-US", { dateStyle: "full", ...zone }).format(new Date(reservation.startAt));
  const timeText = new Intl.DateTimeFormat("en-US", { timeStyle: "short", ...zone }).format(new Date(reservation.startAt));
  const stamp = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", ...zone });
  const canCancel = reservation.status === "pending" || reservation.status === "confirmed";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {booked && (
        <div role="status" className="rounded-2xl border border-emerald-600/40 bg-emerald-600/10 p-4">
          <p className="font-semibold">
            {reservation.status === "confirmed" ? "Your table is booked." : "Your request is with the restaurant."}
          </p>
          <p className="text-sm text-muted-foreground">
            {reservation.status === "confirmed"
              ? "See you soon. You can cancel from this page until shortly before your time."
              : "You will see the answer here as soon as the restaurant confirms."}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">{reservation.restaurant?.name ?? "Your booking"}</h1>
          <p className="text-muted-foreground">
            {dateText} at {timeText}
          </p>
        </div>
        <ReservationStatusBadge status={reservation.status} />
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <section className="space-y-3 rounded-2xl border bg-card p-5 text-sm">
          <h2 className="text-xl font-bold">Details</h2>
          <p>
            <span className="text-muted-foreground">Guests: </span>
            {reservation.partySize}
          </p>
          <p>
            <span className="text-muted-foreground">Table: </span>
            {reservation.tableName} ({reservation.seating})
          </p>
          <p>
            <span className="text-muted-foreground">Phone: </span>
            {reservation.phone}
          </p>
          {reservation.notes && (
            <p>
              <span className="text-muted-foreground">Notes: </span>
              {reservation.notes}
            </p>
          )}
        </section>

        <aside className="space-y-5 rounded-2xl border bg-card p-5">
          <h2 className="text-xl font-bold">Progress</h2>
          <ol className="space-y-3">
            {reservation.statusHistory.map((entry) => (
              <li key={`${entry.status}-${entry.at}`} className="flex gap-3">
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="text-sm font-semibold">{reservationLabel(entry.status)}</p>
                  <p className="text-xs text-muted-foreground">{stamp.format(new Date(entry.at))}</p>
                </div>
              </li>
            ))}
          </ol>

          {canCancel &&
            (confirming ? (
              <div className="flex flex-wrap gap-2">
                <Button variant="destructive" size="sm" disabled={cancel.isPending} onClick={() => cancel.mutate()}>
                  Yes, cancel it
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
                  Keep it
                </Button>
              </div>
            ) : (
              <Button variant="outline" className="w-full text-destructive" onClick={() => setConfirming(true)}>
                Cancel booking
              </Button>
            ))}
          <Button asChild variant="ghost" className="w-full">
            <Link href="/reservations">All my bookings</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
