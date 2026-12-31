export type AnalyticsRange = "7d" | "30d" | "90d";

export type VendorAnalytics = {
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

export type AdminAnalytics = {
  range: AnalyticsRange;
  timeZone: string;
  summary: { newUsers: number; orders: number; sales: number; subscriptionRevenue: number };
  daily: { date: string; newUsers: number; orders: number; sales: number; subscriptions: number }[];
  roles: Record<string, number>;
  topRestaurants: { name: string; orders: number; sales: number }[];
};
