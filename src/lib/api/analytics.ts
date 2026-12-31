import type { AdminAnalytics, AnalyticsRange, VendorAnalytics } from "@/types/analytics";
import { authedFetch } from "./authed";

export function getVendorAnalytics(range: AnalyticsRange) {
  return authedFetch<VendorAnalytics>(`/api/vendor/analytics?range=${range}`);
}

export function getAdminAnalytics(range: AnalyticsRange) {
  return authedFetch<AdminAnalytics>(`/api/admin/analytics?range=${range}`);
}
