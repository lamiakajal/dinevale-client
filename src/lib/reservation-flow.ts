import type { ReservationStatus } from "@/types/reservation";

// mirrors the steps the server allows, the server still checks every change
export function nextReservationStatuses(status: ReservationStatus): ReservationStatus[] {
  switch (status) {
    case "pending":
      return ["confirmed", "declined"];
    case "confirmed":
      return ["seated", "no_show", "cancelled"];
    case "seated":
      return ["completed"];
    default:
      return [];
  }
}

export const reservationActionLabels: Partial<Record<ReservationStatus, string>> = {
  confirmed: "Confirm",
  declined: "Decline",
  seated: "Guests arrived",
  no_show: "No-show",
  cancelled: "Cancel booking",
  completed: "Finished",
};
