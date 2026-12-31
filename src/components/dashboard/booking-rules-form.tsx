"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DineInRequired } from "@/components/dashboard/dine-in-required";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ApiError } from "@/lib/api/client";
import { getBookingSettings, saveBookingSettings } from "@/lib/api/booking";
import type { BookingSettings } from "@/types/booking";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
const CUTOFFS = [
  { value: 0, label: "Up to the booking time" },
  { value: 30, label: "30 minutes before" },
  { value: 60, label: "1 hour before" },
  { value: 120, label: "2 hours before" },
  { value: 180, label: "3 hours before" },
  { value: 360, label: "6 hours before" },
  { value: 720, label: "12 hours before" },
  { value: 1440, label: "1 day before" },
];

export function BookingRulesForm() {
  const settings = useQuery({ queryKey: ["vendor-booking-settings"], queryFn: getBookingSettings });

  if (settings.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (settings.isError) {
    if (settings.error instanceof ApiError && (settings.error.status === 400 || settings.error.status === 404)) {
      return <DineInRequired message={settings.error.message} />;
    }
    return <ErrorState message={settings.error.message} retryHref="/dashboard/vendor/booking-rules" />;
  }

  const { isDefault, ...initial } = settings.data;
  return <Rules initial={initial} isDefault={isDefault} />;
}

function Rules({ initial, isDefault }: { initial: BookingSettings; isDefault: boolean }) {
  const queryClient = useQueryClient();
  const [rules, setRules] = useState<BookingSettings>(initial);
  const [newDate, setNewDate] = useState("");
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: saveBookingSettings,
    onSuccess: () => {
      toast.success("Your booking rules were saved");
      queryClient.invalidateQueries({ queryKey: ["vendor-booking-settings"] });
      queryClient.invalidateQueries({ queryKey: ["availability"] });
    },
    onError: (failure) => toast.error(failure.message),
  });

  function change<K extends keyof BookingSettings>(key: K, value: BookingSettings[K]) {
    setRules((current) => ({ ...current, [key]: value }));
  }

  function changeDay(day: number, changes: Partial<BookingSettings["openingHours"][number]>) {
    change(
      "openingHours",
      rules.openingHours.map((hour) => (hour.day === day ? { ...hour, ...changes } : hour)),
    );
  }

  function submit() {
    const bad = rules.openingHours.find((hour) => !hour.closed && hour.open >= hour.close);
    if (bad) {
      setError(`${DAYS[bad.day]}: the closing time must be after the opening time`);
      return;
    }
    setError("");
    save.mutate(rules);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {isDefault && (
        <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">
          These are the standard rules. Change what you need and save, until then guests book under these rules.
        </p>
      )}

      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <h2 className="text-xl font-bold">Opening hours</h2>
        <ul className="space-y-2">
          {WEEK_ORDER.map((day) => {
            const hour = rules.openingHours.find((entry) => entry.day === day)!;
            return (
              <li key={day} className="grid grid-cols-[110px_1fr] items-center gap-3 sm:grid-cols-[110px_90px_1fr_1fr]">
                <span className="text-sm font-medium">{DAYS[day]}</span>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" checked={hour.closed} onChange={(event) => changeDay(day, { closed: event.target.checked })} />
                  Closed
                </label>
                <Input type="time" aria-label={`${DAYS[day]} opens`} disabled={hour.closed} value={hour.open} onChange={(event) => changeDay(day, { open: event.target.value })} />
                <Input type="time" aria-label={`${DAYS[day]} closes`} disabled={hour.closed} value={hour.close} onChange={(event) => changeDay(day, { close: event.target.value })} />
              </li>
            );
          })}
        </ul>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </section>

      <section className="space-y-4 rounded-2xl border bg-card p-5">
        <h2 className="text-xl font-bold">Tables and guests</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium">
            How long a guest keeps a table
            <Select value={rules.slotMinutes} onChange={(event) => change("slotMinutes", Number(event.target.value))}>
              {[60, 75, 90, 120].map((minutes) => (
                <option key={minutes} value={minutes}>
                  {minutes} minutes
                </option>
              ))}
            </Select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Gap before the next guests (minutes)
            <Input type="number" min={0} max={30} value={rules.bufferMinutes} onChange={(event) => change("bufferMinutes", Number(event.target.value))} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Largest party that can book online
            <Input type="number" min={2} max={20} value={rules.maxPartySize} onChange={(event) => change("maxPartySize", Number(event.target.value))} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            How many days ahead guests can book
            <Input type="number" min={1} max={60} value={rules.bookingWindowDays} onChange={(event) => change("bookingWindowDays", Number(event.target.value))} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Online booking closes
            <Select value={rules.cutoffMinutes} onChange={(event) => change("cutoffMinutes", Number(event.target.value))}>
              {CUTOFFS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Time zone
            <Input list="time-zones" value={rules.timeZone} onChange={(event) => change("timeZone", event.target.value)} />
            <datalist id="time-zones">
              {["Asia/Dhaka", "Asia/Kolkata", "Asia/Karachi", "Asia/Dubai", "Asia/Singapore", "Europe/London", "America/New_York", "America/Los_Angeles"].map((zone) => (
                <option key={zone} value={zone} />
              ))}
            </datalist>
          </label>
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-0.5 size-4 accent-primary" checked={rules.autoConfirm} onChange={(event) => change("autoConfirm", event.target.checked)} />
          <span>
            <span className="font-medium">Confirm bookings automatically</span>
            <span className="block text-muted-foreground">Parties of 7 or more still wait for you to confirm by hand.</span>
          </span>
        </label>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <h2 className="text-xl font-bold">Days you are closed</h2>
        <p className="text-sm text-muted-foreground">Holidays and private events, guests cannot book these days.</p>
        <div className="flex gap-3">
          <Input type="date" value={newDate} onChange={(event) => setNewDate(event.target.value)} aria-label="Closed date" className="max-w-52" />
          <Button
            type="button"
            variant="outline"
            disabled={!newDate || rules.blackoutDates.includes(newDate) || rules.blackoutDates.length >= 60}
            onClick={() => {
              change("blackoutDates", [...rules.blackoutDates, newDate].sort());
              setNewDate("");
            }}
          >
            Add day
          </Button>
        </div>
        {rules.blackoutDates.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {rules.blackoutDates.map((date) => (
              <li key={date} className="flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
                {date}
                <button type="button" aria-label={`Remove ${date}`} className="text-muted-foreground hover:text-destructive" onClick={() => change("blackoutDates", rules.blackoutDates.filter((value) => value !== date))}>
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Button size="lg" disabled={save.isPending} onClick={submit}>
        {save.isPending ? "Saving..." : "Save booking rules"}
      </Button>
    </div>
  );
}
