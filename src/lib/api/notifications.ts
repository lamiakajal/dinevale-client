import type { Paginated } from "@/types/api";
import type { NotificationDto } from "@/types/notification";
import { authedFetch } from "./authed";

export function listNotifications(params: { page?: number; limit?: number; unread?: boolean }) {
  const query = new URLSearchParams();
  if (params.page && params.page > 1) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.unread) query.set("unread", "true");

  return authedFetch<Paginated<NotificationDto>>(`/api/notifications?${query.toString()}`);
}

export async function getUnreadCount() {
  const data = await authedFetch<{ unread: number }>("/api/notifications/unread-count");
  return data.unread;
}

export function markRead(id: string) {
  return authedFetch<void>(`/api/notifications/${encodeURIComponent(id)}/read`, { method: "PATCH" });
}

export function markAllRead() {
  return authedFetch<void>("/api/notifications/read-all", { method: "POST" });
}

export function getNotificationPreferences() {
  return authedFetch<{ email: boolean }>("/api/notifications/preferences");
}

export function setNotificationPreferences(email: boolean) {
  return authedFetch<{ email: boolean }>("/api/notifications/preferences", { method: "PATCH", body: JSON.stringify({ email }) });
}
