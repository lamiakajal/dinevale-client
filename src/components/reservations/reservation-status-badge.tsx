import { cn } from "@/lib/utils";
import type { ReservationStatus } from "@/types/reservation";

const labels: Record<ReservationStatus, string> = {
  pending: "Waiting for the restaurant",
  confirmed: "Confirmed",
  seated: "Seated",
  completed: "Completed",
  declined: "Declined",
  cancelled: "Cancelled",
  no_show: "Missed",
};

const styles: Record<ReservationStatus, string> = {
  pending: "bg-secondary text-secondary-foreground",
  confirmed: "bg-emerald-600 text-white",
  seated: "bg-primary text-primary-foreground",
  completed: "border text-muted-foreground",
  declined: "border border-destructive text-destructive",
  cancelled: "border text-muted-foreground",
  no_show: "border border-destructive text-destructive",
};

export function reservationLabel(status: ReservationStatus) {
  return labels[status];
}

export function ReservationStatusBadge({ status }: { status: ReservationStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", styles[status])}>
      {labels[status]}
    </span>
  );
}
