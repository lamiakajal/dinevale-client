import type { OrderStatus } from "@/types/order";

// mirrors the steps the server allows, the server still checks every change
export function nextStatuses(status: OrderStatus, mode: "delivery" | "pickup"): OrderStatus[] {
  switch (status) {
    case "pending":
      return ["accepted", "rejected"];
    case "accepted":
      return ["preparing"];
    case "preparing":
      return mode === "delivery" ? ["out_for_delivery"] : ["delivered"];
    case "out_for_delivery":
      return ["delivered"];
    default:
      return [];
  }
}

export const actionLabels: Partial<Record<OrderStatus, string>> = {
  accepted: "Accept order",
  rejected: "Reject order",
  preparing: "Start preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Mark as delivered",
};
