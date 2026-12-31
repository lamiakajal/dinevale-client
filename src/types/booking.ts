import type { ReservationDto } from "@/types/reservation";

export type OpeningHour = { day: number; closed: boolean; open: string; close: string };

export type BookingSettings = {
  timeZone: string;
  openingHours: OpeningHour[];
  blackoutDates: string[];
  slotMinutes: number;
  bufferMinutes: number;
  maxPartySize: number;
  bookingWindowDays: number;
  cutoffMinutes: number;
  autoConfirm: boolean;
};

export type TableArea = "indoor" | "outdoor" | "bar";

export type TableDto = {
  id: string;
  name: string;
  capacity: number;
  area: TableArea;
  isActive: boolean;
};

export type VendorReservationDto = ReservationDto & { customerName: string };

export type VendorReservationDay = {
  date: string;
  timeZone: string;
  items: VendorReservationDto[];
};
