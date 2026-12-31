"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listVendorReservations, setReservationStatus } from "@/lib/api/booking";
import { nextReservationStatuses, reservationActionLabels } from "@/lib/reservation-flow";
import type { ReservationStatus } from "@/types/reservation";

function shift(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function VendorReservations() {
  const queryClient = useQueryClient();
  // empty means "today at the restaurant", the server answers with that date
  const [date, setDate] = useState("");
  const [declineId, setDeclineId] = useState<string | null>(null);

  const day = useQuery({
    queryKey: ["vendor-reservations", date],
    queryFn: () => listVendorReservations({ date: date || undefined }),
    refetchInterval: 30_000,
  });

  const change = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReservationStatus }) => setReservationStatus(id, status),
    onSuccess: () => {
      setDeclineId(null);
      toast.success("The booking was updated");
      queryClient.invalidateQueries({ queryKey: ["vendor-reservations"] });
    },
    onError: (error) => {
      setDeclineId(null);
      toast.error(error.message);
      queryClient.invalidateQueries({ queryKey: ["vendor-reservations"] });
    },
  });

  if (day.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (day.isError) {
    return <ErrorState message={day.error.message} retryHref="/dashboard/vendor/reservations" />;
  }

  const current = day.data.date;
  const timeFormat = new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone: day.data.timeZone });
  const headingFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
  const active = day.data.items.filter((item) => !["declined", "cancelled", "no_show"].includes(item.status));
  const guests = active.reduce((sum, item) => sum + item.partySize, 0);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
        <Button variant="outline" size="icon" aria-label="Previous day" onClick={() => setDate(shift(current, -1))}>
          <ChevronLeft />
        </Button>
        <Input type="date" aria-label="Day" value={current} onChange={(event) => event.target.value && setDate(event.target.value)} className="max-w-48" />
        <Button variant="outline" size="icon" aria-label="Next day" onClick={() => setDate(shift(current, 1))}>
          <ChevronRight />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setDate("")}>
          Today
        </Button>
        <p className="ml-auto text-sm text-muted-foreground">
          {headingFormat.format(new Date(`${current}T00:00:00Z`))} · {active.length} bookings, {guests} guests
        </p>
      </div>

      {day.data.items.length === 0 ? (
        <EmptyState title="No bookings on this day" text="New bookings from your guests will appear here, this page refreshes by itself." />
      ) : (
        <ul className="space-y-3">
          {day.data.items.map((item) => {
            const steps = nextReservationStatuses(item.status);
            return (
              <li key={item.id} className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4">
                <div className="w-20 shrink-0 text-center">
                  <p className="font-display text-xl font-bold">{timeFormat.format(new Date(item.startAt))}</p>
                  <p className="text-xs text-muted-foreground">{item.partySize} guests</p>
                </div>

                <div className="min-w-48 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{item.customerName}</p>
                    <ReservationStatusBadge status={item.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Table {item.tableName} · {item.phone}
                  </p>
                  {item.notes && <p className="text-sm">Note: {item.notes}</p>}
                  {item.partySize >= 7 && item.status === "pending" && (
                    <p className="text-xs text-muted-foreground">Large party, please confirm by hand.</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {steps.map((status) =>
                    status === "declined" || status === "cancelled" || status === "no_show" ? (
                      declineId === `${item.id}-${status}` ? (
                        <span key={status} className="flex items-center gap-2">
                          <Button variant="destructive" size="sm" disabled={change.isPending} onClick={() => change.mutate({ id: item.id, status })}>
                            Yes
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setDeclineId(null)}>
                            No
                          </Button>
                        </span>
                      ) : (
                        <Button key={status} variant="outline" size="sm" className="text-destructive" onClick={() => setDeclineId(`${item.id}-${status}`)}>
                          {reservationActionLabels[status]}
                        </Button>
                      )
                    ) : (
                      <Button key={status} size="sm" disabled={change.isPending} onClick={() => change.mutate({ id: item.id, status })}>
                        {reservationActionLabels[status]}
                      </Button>
                    ),
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
