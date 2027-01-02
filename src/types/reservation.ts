export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "seated"
  | "completed"
  | "declined"
  | "cancelled"
  | "no_show";

export type AvailabilitySlot = {
  time: string;
  startAt: string;
  available: boolean;
  tablesLeft: number;
};

export type Availability =
  | { open: false; reason: string; date: string; timeZone: string; maxPartySize: number }
  | {
      open: true;
      date: string;
      partySize: number;
      slots: AvailabilitySlot[];
      timeZone: string;
      maxPartySize: number;
      bookingWindowDays: number;
      cutoffMinutes: number;
    };

export type ReservationDto = {
  id: string;
  restaurantId: string;
  tableName: string;
  startAt: string;
  endAt: string;
  partySize: number;
  seating: string;
  phone: string;
  notes: string;
  status: ReservationStatus;
  statusHistory: { status: ReservationStatus; at: string; by: string }[];
  timeZone: string;
  createdAt: string;
  restaurant?: { name: string; slug: string } | null;
};

export type CreateReservationPayload = {
  restaurantId: string;
  date: string;
  time: string;
  partySize: number;
  seating: "any" | "indoor" | "outdoor" | "bar";
  phone: string;
  notes?: string;
  tableId?: string;
};
