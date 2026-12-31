import type { Paginated } from "@/types/api";
import type { AdminTransaction, SubscriptionStatus } from "@/types/payment";
import { authedFetch } from "./authed";

export function getSubscriptionStatus() {
  return authedFetch<SubscriptionStatus>("/api/stripe/status");
}

// the address of Stripe's payment page, the browser is sent there
export async function startCheckout() {
  const data = await authedFetch<{ url: string }>("/api/stripe/checkout", { method: "POST" });
  return data.url;
}

export async function openBillingPortal() {
  const data = await authedFetch<{ url: string }>("/api/stripe/portal", { method: "POST" });
  return data.url;
}

export function listAdminTransactions(page: number) {
  const query = page > 1 ? `?page=${page}` : "";
  return authedFetch<Paginated<AdminTransaction>>(`/api/admin/transactions${query}`);
}
