import type { AdminMenuItem, AdminStats, AdminUser, AuditEntry } from "@/types/admin";
import type { CatalogEntry, Paginated } from "@/types/api";
import type { MenuItemStatus } from "@/types/vendor";
import { authedFetch } from "./authed";

function toQuery(params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "" && !(key === "page" && value === 1)) query.set(key, String(value));
  }
  return query.toString();
}

export async function getAdminStats() {
  const data = await authedFetch<{ stats: AdminStats }>("/api/admin/stats");
  return data.stats;
}

export function listAdminMenu(params: { status?: string; search?: string; page?: number }) {
  return authedFetch<Paginated<AdminMenuItem>>(`/api/admin/menu?${toQuery(params)}`);
}

export async function setMenuStatus(id: string, status: MenuItemStatus) {
  const data = await authedFetch<{ item: AdminMenuItem }>(`/api/admin/menu/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return data.item;
}

export async function deleteAdminMenuItem(id: string) {
  await authedFetch<void>(`/api/admin/menu/${id}`, { method: "DELETE" });
}

export function listUsers(params: { search?: string; role?: string; blocked?: string; page?: number }) {
  return authedFetch<Paginated<AdminUser>>(`/api/admin/users?${toQuery(params)}`);
}

export async function setUserBlocked(id: string, blocked: boolean) {
  const data = await authedFetch<{ user: AdminUser }>(`/api/admin/users/${id}/block`, {
    method: "PATCH",
    body: JSON.stringify({ blocked }),
  });
  return data.user;
}

export async function listCatalogAll(name: "categories" | "cuisines") {
  const data = await authedFetch<{ items: CatalogEntry[] }>(`/api/${name}/all`);
  return data.items;
}

export async function createCatalogEntry(name: "categories" | "cuisines", payload: { name: string; image?: string | null }) {
  const data = await authedFetch<{ item: CatalogEntry }>(`/api/${name}`, { method: "POST", body: JSON.stringify(payload) });
  return data.item;
}

export async function updateCatalogEntry(
  name: "categories" | "cuisines",
  id: string,
  changes: { name?: string; isActive?: boolean },
) {
  const data = await authedFetch<{ item: CatalogEntry }>(`/api/${name}/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
  return data.item;
}

export function listAuditLog(page: number) {
  return authedFetch<Paginated<AuditEntry>>(`/api/admin/audit?${toQuery({ page })}`);
}
