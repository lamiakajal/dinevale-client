import type { Paginated } from "@/types/api";
import type { OrderDto, PlaceOrderPayload } from "@/types/order";
import { authedFetch } from "./authed";

export function placeOrder(payload: PlaceOrderPayload) {
  return authedFetch<{ order: OrderDto }>("/api/orders", { method: "POST", body: JSON.stringify(payload) });
}

export function getMyOrders(params: { status?: string; page?: number }) {
  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.page && params.page > 1) query.set("page", String(params.page));

  return authedFetch<Paginated<OrderDto>>(`/api/orders/mine?${query.toString()}`);
}

export function getMyOrder(id: string) {
  return authedFetch<{ order: OrderDto }>(`/api/orders/${encodeURIComponent(id)}`);
}

export function cancelOrder(id: string) {
  return authedFetch<{ order: OrderDto }>(`/api/orders/${encodeURIComponent(id)}/cancel`, { method: "PATCH" });
}
