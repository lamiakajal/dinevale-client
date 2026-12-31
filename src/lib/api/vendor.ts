import type { Paginated } from "@/types/api";
import type { OrderStatus } from "@/types/order";
import type { MenuItemPayload, RestaurantDto, RestaurantPayload, VendorMenuItemDto, VendorOrderDto } from "@/types/vendor";
import { authedFetch } from "./authed";
import { ApiError } from "./client";

// a vendor without a restaurant gets a 404, which here simply means "not created yet"
export async function getMyRestaurant() {
  try {
    const data = await authedFetch<{ restaurant: RestaurantDto }>("/api/vendor/restaurant");
    return data.restaurant;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function saveRestaurant(payload: RestaurantPayload, exists: boolean) {
  const data = await authedFetch<{ restaurant: RestaurantDto }>("/api/vendor/restaurant", {
    method: exists ? "PATCH" : "POST",
    body: JSON.stringify(payload),
  });
  return data.restaurant;
}

export async function listMyMenu() {
  const data = await authedFetch<{ items: VendorMenuItemDto[] }>("/api/vendor/menu");
  return data.items;
}

export async function createMenuItem(payload: MenuItemPayload) {
  const data = await authedFetch<{ item: VendorMenuItemDto }>("/api/vendor/menu", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return data.item;
}

export async function setItemAvailability(id: string, isAvailable: boolean) {
  const data = await authedFetch<{ item: VendorMenuItemDto }>(`/api/vendor/menu/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ isAvailable }),
  });
  return data.item;
}

export async function deleteMenuItem(id: string) {
  await authedFetch<void>(`/api/vendor/menu/${id}`, { method: "DELETE" });
}

export async function countPendingOrders() {
  const data = await authedFetch<{ total: number }>("/api/vendor/orders?status=pending&limit=1");
  return data.total;
}

export async function getMyMenuItem(id: string) {
  const data = await authedFetch<{ item: VendorMenuItemDto }>(`/api/vendor/menu/${id}`);
  return data.item;
}

export async function updateMenuItem(id: string, payload: MenuItemPayload) {
  const data = await authedFetch<{ item: VendorMenuItemDto }>(`/api/vendor/menu/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  return data.item;
}

export function listVendorOrders(params: { status?: string; page?: number }) {
  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.page && params.page > 1) query.set("page", String(params.page));

  return authedFetch<Paginated<VendorOrderDto>>(`/api/vendor/orders?${query.toString()}`);
}

export async function getVendorOrder(id: string) {
  const data = await authedFetch<{ order: VendorOrderDto }>(`/api/vendor/orders/${id}`);
  return data.order;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const data = await authedFetch<{ order: VendorOrderDto }>(`/api/vendor/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return data.order;
}
