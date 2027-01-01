import type { OrderDto } from "@/types/order";

export function receiptNumber(orderId: string) {
  return `DV-${orderId.slice(-8).toUpperCase()}`;
}

// nothing is charged online, the money changes hands when the food does
export function paymentLabel(mode: OrderDto["mode"]) {
  return mode === "delivery" ? "Cash on Delivery" : "Cash on Pickup";
}

export function deliveredAt(order: Pick<OrderDto, "statusHistory">) {
  return order.statusHistory.findLast((entry) => entry.status === "delivered")?.at ?? null;
}
