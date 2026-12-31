const KEYS = ["search", "cuisine", "location", "mode", "page"] as const;

export type RestaurantSearchParams = Partial<Record<(typeof KEYS)[number], string>>;

export const SERVICE_MODE_LABELS: Record<string, string> = {
  delivery: "Delivery",
  pickup: "Pickup",
  "dine-in": "Dine-in",
};

// keeps only the filters the API understands, one value each
export function pickRestaurantParams(raw: Record<string, string | string[] | undefined>): RestaurantSearchParams {
  const picked: RestaurantSearchParams = {};

  for (const key of KEYS) {
    const value = Array.isArray(raw[key]) ? raw[key][0] : raw[key];
    if (value) picked[key] = value;
  }

  return picked;
}

export function restaurantQuery(params: RestaurantSearchParams, page: number) {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value && key !== "page") query.set(key, value);
  }
  if (page > 1) query.set("page", String(page));

  return query.toString();
}
