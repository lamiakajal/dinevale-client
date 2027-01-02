"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { FloorPlan } from "@/components/reservations/floor-plan";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { getProfile } from "@/lib/api/profile";
import { createReservation, getAvailability } from "@/lib/api/reservations";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import type { CreateReservationPayload } from "@/types/reservation";

const textareaClass =
  "min-h-20 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

type BookingFormProps = {
  restaurant: { id: string; slug: string; name: string };
};

function isoDate(offsetDays: number) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function BookingForm({ restaurant }: BookingFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session, isPending } = useSession();

  // the assistant links here with the request already filled in
  const prefill = useSearchParams();
  const [date, setDate] = useState(() => prefill.get("date") ?? "");
  const [partySize, setPartySize] = useState(() => Math.min(10, Math.max(1, Number(prefill.get("party")) || 2)));
  const [time, setTime] = useState<string | null>(() => prefill.get("time"));
  const [seating, setSeating] = useState<CreateReservationPayload["seating"]>("any");
  const [table, setTable] = useState<{ id: string; name: string } | null>(null);
  // empty until the guest types, then the saved phone number is used
  const [phoneInput, setPhone] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const availability = useQuery({
    queryKey: ["availability", restaurant.slug, date, partySize],
    queryFn: () => getAvailability(restaurant.slug, date, partySize),
    enabled: Boolean(date),
  });

  const book = useMutation({
    mutationFn: createReservation,
    onSuccess: ({ reservation }) => {
      toast.success(reservation.status === "confirmed" ? "Your table is confirmed" : "Your request was sent to the restaurant");
      queryClient.invalidateQueries({ queryKey: ["availability"] });
      router.push(`/reservations/${reservation.id}?booked=1`);
    },
    onError: (error) => {
      toast.error(error.message);
      // the free times may have changed while the form was open
      queryClient.invalidateQueries({ queryKey: ["availability"] });
      setTime(null);
      setTable(null);
    },
  });

  const profile = useQuery({ queryKey: ["profile"], queryFn: getProfile, enabled: Boolean(session) });
  const phone = phoneInput ?? profile.data?.phone ?? "";

  if (isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!session) {
    return (
      <div className="rounded-2xl border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold">Sign in to book a table</h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          You can look at the free times first. We only ask you to sign in when you reserve.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    );
  }

  if ((session.user.role ?? "customer") !== "customer") {
    return (
      <div className="rounded-2xl border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold">Bookings are for customers</h2>
        <p className="mt-2 text-muted-foreground">Restaurant and admin accounts cannot book a table.</p>
      </div>
    );
  }

  const data = availability.data;
  const slots = data && data.open ? data.slots : [];

  function submit() {
    if (!date || !time) return;
    if (!/^[+\d][\d\s-]{6,19}$/.test(phone.trim())) {
      setPhoneError("Enter a valid phone number");
      return;
    }
    setPhoneError("");

    book.mutate({
      restaurantId: restaurant.id,
      date,
      time,
      partySize,
      seating,
      phone: phone.trim(),
      notes: notes.trim() || undefined,
      tableId: table?.id,
    });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-4 rounded-2xl border bg-card p-5">
        <h2 className="text-2xl font-bold">Reserve a table at {restaurant.name}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Date" htmlFor="booking-date">
            <Input
              id="booking-date"
              type="date"
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setTime(null);
                setTable(null);
              }}
            />
          </FormField>
          <FormField label="Guests" htmlFor="booking-guests">
            <Select
              id="booking-guests"
              value={partySize}
              onChange={(event) => {
                setPartySize(Number(event.target.value));
                setTime(null);
                setTable(null);
              }}
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => { setDate(isoDate(0)); setTime(null); setTable(null); }}>
            Today
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={() => { setDate(isoDate(1)); setTime(null); setTable(null); }}>
            Tomorrow
          </Button>
        </div>
      </div>

      {date && (
        <div className="space-y-3 rounded-2xl border bg-card p-5">
          <h3 className="text-lg font-bold">Choose a time</h3>

          {availability.isPending ? (
            <div aria-busy="true" className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-11 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : availability.isError ? (
            <p role="alert" className="text-sm text-destructive">
              {availability.error.message}
            </p>
          ) : data && !data.open ? (
            <p className="text-muted-foreground">{data.reason}</p>
          ) : slots.every((slot) => !slot.available) ? (
            <p className="text-muted-foreground">No tables are free for {partySize} on this day. Try another date or fewer guests.</p>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    aria-pressed={time === slot.time}
                    onClick={() => { setTime(slot.time); setTable(null); }}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-sm font-medium transition-colors",
                      time === slot.time ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
                      !slot.available && "cursor-not-allowed text-muted-foreground line-through opacity-50 hover:bg-transparent",
                    )}
                  >
                    {slot.time}
                    {slot.available && slot.tablesLeft === 1 && <span className="block text-[11px] font-normal">1 table left</span>}
                  </button>
                ))}
              </div>
              {data && data.open && <p className="text-xs text-muted-foreground">Times are in the restaurant&apos;s time zone ({data.timeZone}).</p>}
            </>
          )}
        </div>
      )}

      {time && (
        <div className="space-y-3 rounded-2xl border bg-card p-5">
          <h3 className="text-lg font-bold">Pick your table</h3>
          <FloorPlan slug={restaurant.slug} date={date} time={time} partySize={partySize} selected={table?.id ?? null} onSelect={setTable} />
        </div>
      )}

      {time && (
        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <h3 className="text-lg font-bold">Your details</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {!table && (
              <FormField label="Seating" htmlFor="booking-seating">
                <Select id="booking-seating" value={seating} onChange={(event) => setSeating(event.target.value as typeof seating)}>
                  <option value="any">No preference</option>
                  <option value="indoor">Indoor</option>
                  <option value="outdoor">Outdoor</option>
                  <option value="bar">Bar</option>
                </Select>
              </FormField>
            )}
            <FormField label="Phone" htmlFor="booking-phone" error={phoneError}>
              <Input
                id="booking-phone"
                type="tel"
                autoComplete="tel"
                placeholder="In case the restaurant needs to reach you"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </FormField>
          </div>
          <FormField label="Notes (optional)" htmlFor="booking-notes">
            <textarea
              id="booking-notes"
              className={textareaClass}
              placeholder="A birthday, an allergy, a high chair..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </FormField>

          <Button size="lg" className="w-full" disabled={book.isPending} onClick={submit}>
            {book.isPending ? "Reserving..." : `Reserve ${table ? `table ${table.name}` : ""} for ${partySize} at ${time}`}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Parties of 7 or more, and restaurants that confirm by hand, answer your request shortly. You can cancel online up to
            a couple of hours before.
          </p>
        </div>
      )}
    </div>
  );
}
