import { cn } from "@/lib/utils";
import type { MenuItemStatus } from "@/types/vendor";

const styles: Record<MenuItemStatus, { label: string; className: string }> = {
  pending: { label: "Waiting for review", className: "bg-secondary text-secondary-foreground" },
  approved: { label: "Approved", className: "bg-emerald-600 text-white" },
  rejected: { label: "Rejected", className: "border border-destructive text-destructive" },
  inactive: { label: "Inactive", className: "border text-muted-foreground" },
};

export function MenuStatusBadge({ status }: { status: MenuItemStatus }) {
  const { label, className } = styles[status];
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", className)}>{label}</span>;
}
