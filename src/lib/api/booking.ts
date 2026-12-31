import type { ReservationStatus } from "@/types/reservation";
import type { BookingSettings, TableArea, TableDto, VendorReservationDay, VendorReservationDto } from "@/types/booking";
import { authedFetch } from "./authed";

export async function getBookingSettings() {
  const data = await authedFetch<{ settings: BookingSettings & { isDefault: boolean } }>("/api/vendor/booking-settings");
  return data.settings;
}

export async function saveBookingSettings(settings: BookingSettings) {
  const data = await authedFetch<{ settings: BookingSettings }>("/api/vendor/booking-settings", {
    method: "PUT",
    body: JSON.stringify(settings),
  });
  return data.settings;
}

export async function listTables() {
  const data = await authedFetch<{ tables: TableDto[] }>("/api/vendor/tables");
  return data.tables;
}

export async function createTable(payload: { name: string; capacity: number; area: TableArea }) {
  const data = await authedFetch<{ table: TableDto }>("/api/vendor/tables", { method: "POST", body: JSON.stringify(payload) });
  return data.table;
}

export async function updateTable(id: string, changes: Partial<{ name: string; capacity: number; area: TableArea; isActive: boolean }>) {
  const data = await authedFetch<{ table: TableDto }>(`/api/vendor/tables/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
  return data.table;
}

export async function deleteTable(id: string) {
  await authedFetch<void>(`/api/vendor/tables/${id}`, { method: "DELETE" });
}

export function listVendorReservations(params: { date?: string; status?: string }) {
  const query = new URLSearchParams();
  if (params.date) query.set("date", params.date);
  if (params.status) query.set("status", params.status);

  return authedFetch<VendorReservationDay>(`/api/vendor/reservations?${query.toString()}`);
}

export async function setReservationStatus(id: string, status: ReservationStatus) {
  const data = await authedFetch<{ reservation: VendorReservationDto }>(`/api/vendor/reservations/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return data.reservation;
}
