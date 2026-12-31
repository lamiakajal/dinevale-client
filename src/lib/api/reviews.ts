import type { Paginated } from "@/types/api";
import type { OrderReview, ReviewList, SubmitReviewsPayload, VendorReviewDto } from "@/types/review";
import { authedFetch } from "./authed";
import { apiFetch } from "./client";

function pageQuery(page: number) {
  return page > 1 ? `?page=${page}` : "";
}

// reading reviews is open to everyone
export function getItemReviews(id: string, page: number) {
  return apiFetch<ReviewList>(`/api/menu/${encodeURIComponent(id)}/reviews${pageQuery(page)}`, { cache: "no-store" });
}

export function getRestaurantReviews(slug: string, page: number) {
  return apiFetch<ReviewList>(`/api/restaurants/${encodeURIComponent(slug)}/reviews${pageQuery(page)}`, { cache: "no-store" });
}

export async function getOrderReviews(orderId: string) {
  const data = await authedFetch<{ reviews: OrderReview[] }>(`/api/reviews/order/${encodeURIComponent(orderId)}`);
  return data.reviews;
}

export function submitReviews(payload: SubmitReviewsPayload) {
  return authedFetch<{ saved: number }>("/api/reviews", { method: "POST", body: JSON.stringify(payload) });
}

export function getVendorReviews(page: number) {
  return authedFetch<Paginated<VendorReviewDto>>(`/api/vendor/reviews${pageQuery(page)}`);
}
