"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { cancelReservation, getMyReservations } from "@/lib/api/reservations";
import { cn } from "@/lib/utils";
import type { ReservationDto } from "@/types/reservation";

const filters = [
  { value: "", label: "All" },
  { value: "pending", label: "Waiting" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function when(reservation: ReservationDto) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short", timeZone: reservation.timeZone }).format(
    new Date(reservation.startAt),
  );
}

export function MyReservations() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const reservations = useQuery({ queryKey: ["reservations", status, page], queryFn: () => getMyReservations({ status, page }) });

  const cancel = useMutation({
    mutationFn: cancelReservation,
    onSuccess: () => {
      setConfirmId(null);
      toast.success("Your booking was cancelled");
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
    onError: (error) => {
      setConfirmId(null);
      toast.error(error.message);
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={status === filter.value}
            onClick={() => {
              setStatus(filter.value);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              status === filter.value ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {reservations.isPending ? (
        <div aria-busy="true" className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : reservations.isError ? (
        <ErrorState message={reservations.error.message} retryHref="/reservations" />
      ) : reservations.data.items.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          text="Find a restaurant and reserve a table, it only takes a minute."
          actionLabel="Find a table"
          actionHref="/book-a-table"
        />
      ) : (
        <>
          <ul className="space-y-3">
            {reservations.data.items.map((reservation) => {
              const canCancel = reservation.status === "pending" || reservation.status === "confirmed";
              return (
                <li key={reservation.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-4">
                  <Link href={`/reservations/${reservation.id}`} className="min-w-56 flex-1">
                    <p className="font-semibold">{reservation.restaurant?.name ?? "Restaurant"}</p>
                    <p className="text-sm text-muted-foreground">
                      {when(reservation)} · {reservation.partySize} {reservation.partySize === 1 ? "guest" : "guests"}
                    </p>
                    <div className="mt-2">
                      <ReservationStatusBadge status={reservation.status} />
                    </div>
                  </Link>

                  {canCancel &&
                    (confirmId === reservation.id ? (
                      <div className="flex items-center gap-2">
                        <Button variant="destructive" size="sm" disabled={cancel.isPending} onClick={() => cancel.mutate(reservation.id)}>
                          Yes, cancel it
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                          Keep it
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" className="text-destructive" onClick={() => setConfirmId(reservation.id)}>
                        Cancel booking
                      </Button>
                    ))}
                </li>
              );
            })}
          </ul>

          {reservations.data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {reservations.data.totalPages}
              </span>
              <Button variant="outline" size="sm" disabled={page >= reservations.data.totalPages} onClick={() => setPage(page + 1)}>
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
