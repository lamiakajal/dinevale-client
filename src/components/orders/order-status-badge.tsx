import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types/order";

const styles: Record<OrderStatus, string> = {
  pending: "bg-secondary text-secondary-foreground",
  accepted: "bg-primary text-primary-foreground",
  preparing: "bg-primary text-primary-foreground",
  out_for_delivery: "bg-primary text-primary-foreground",
  delivered: "bg-emerald-600 text-white",
  rejected: "border border-destructive text-destructive",
  cancelled: "border text-muted-foreground",
};

export function statusLabel(status: OrderStatus) {
  const label = status.replace(/_/g, " ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", styles[status])}>
      {statusLabel(status)}
    </span>
  );
}
