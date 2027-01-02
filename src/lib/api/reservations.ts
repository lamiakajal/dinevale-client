import type { FloorTable } from "@/types/floor";
import type { Paginated } from "@/types/api";
import type { Availability, CreateReservationPayload, ReservationDto } from "@/types/reservation";
import { authedFetch } from "./authed";
import { apiFetch } from "./client";

// open to everyone, the page can show free times before anyone signs in
export function getAvailability(slug: string, date: string, partySize: number) {
  const query = new URLSearchParams({ date, partySize: String(partySize) });
  return apiFetch<Availability>(`/api/restaurants/${encodeURIComponent(slug)}/availability?${query.toString()}`, {
    cache: "no-store",
  });
}

export function getFloorPlan(slug: string, date: string, time: string, partySize: number) {
  const query = new URLSearchParams({ date, time, partySize: String(partySize) });
  return apiFetch<{ tables: FloorTable[] }>(`/api/restaurants/${encodeURIComponent(slug)}/floor?${query.toString()}`, { cache: "no-store" });
}

export function createReservation(payload: CreateReservationPayload) {
  return authedFetch<{ reservation: ReservationDto }>("/api/reservations", { method: "POST", body: JSON.stringify(payload) });
}

export function getMyReservations(params: { status?: string; page?: number }) {
  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.page && params.page > 1) query.set("page", String(params.page));

  return authedFetch<Paginated<ReservationDto>>(`/api/reservations/mine?${query.toString()}`);
}

export function getMyReservation(id: string) {
  return authedFetch<{ reservation: ReservationDto }>(`/api/reservations/${encodeURIComponent(id)}`);
}

export function cancelReservation(id: string) {
  return authedFetch<{ reservation: ReservationDto }>(`/api/reservations/${encodeURIComponent(id)}/cancel`, { method: "PATCH" });
}
