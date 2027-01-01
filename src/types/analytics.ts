export type AnalyticsRange = "7d" | "30d" | "90d";

type Trends = {
  monthly: { month: string; orders: number; revenue: number }[];
  bookings: { date: string; bookings: number }[];
  topCategories: { name: string; value: number }[];
};

export type VendorAnalytics = Trends & {
  range: AnalyticsRange;
  timeZone: string;
  summary: {
    orders: number;
    revenue: number;
    delivered: number;
    averageOrder: number;
    pendingOrders: number;
    reservations: number;
    guests: number;
    rating: number;
    reviewCount: number;
  };
  daily: { date: string; orders: number; revenue: number }[];
  topItems: { name: string; quantity: number; revenue: number }[];
  orderStatus: Record<string, number>;
  reservationStatus: Record<string, number>;
};

export type AdminAnalytics = Trends & {
  orderStatus: Record<string, number>;
  topCuisines: { name: string; value: number }[];
  range: AnalyticsRange;
  timeZone: string;
  summary: { newUsers: number; orders: number; sales: number; subscriptionRevenue: number };
  daily: { date: string; newUsers: number; orders: number; sales: number; subscriptions: number }[];
  roles: Record<string, number>;
  topRestaurants: { name: string; orders: number; sales: number }[];
};
