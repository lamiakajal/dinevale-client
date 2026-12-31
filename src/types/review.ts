export type ReviewDto = {
  id: string;
  targetType: "item" | "restaurant";
  targetId: string;
  rating: number;
  comment: string;
  authorName: string;
  createdAt: string;
};

export type ReviewList = {
  items: ReviewDto[];
  total: number;
  average: number;
  distribution: Record<string, number>;
  page: number;
  limit: number;
  totalPages: number;
};

export type VendorReviewDto = ReviewDto & { targetName: string };

export type OrderReview = {
  targetType: "item" | "restaurant";
  targetId: string;
  rating: number;
  comment: string;
};

export type SubmitReviewsPayload = {
  orderId: string;
  reviews: { targetType: "item" | "restaurant"; targetId: string; rating: number; comment?: string }[];
};
