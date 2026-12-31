import type { PublicMenuItem } from "@/types/api";
import { apiFetch } from "./client";

export function getMenuItem(id: string) {
  return apiFetch<{ item: PublicMenuItem; related: PublicMenuItem[] }>(`/api/menu/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
}
