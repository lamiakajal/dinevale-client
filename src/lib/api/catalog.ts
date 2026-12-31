import type { CatalogEntry } from "@/types/api";
import { apiFetch } from "./client";

export async function getCategories() {
  const data = await apiFetch<{ items: CatalogEntry[] }>("/api/categories", { next: { revalidate: 300 } });
  return data.items;
}

export async function getCuisines() {
  const data = await apiFetch<{ items: CatalogEntry[] }>("/api/cuisines", { next: { revalidate: 300 } });
  return data.items;
}
