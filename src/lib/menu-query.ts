export const MENU_SORTS = [
  { value: "newest", label: "Newest" },
  { value: "featured", label: "Featured" },
  { value: "popular", label: "Most popular" },
  { value: "rating", label: "Top rated" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

export const DIETARY_OPTIONS = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "halal", label: "Halal" },
  { value: "gluten-free", label: "Gluten free" },
  { value: "spicy", label: "Spicy" },
  { value: "kids-favorite", label: "Kids favorite" },
];

export const RATING_OPTIONS = ["4.5", "4", "3.5", "3"];

const KEYS = [
  "search",
  "category",
  "cuisine",
  "dietary",
  "location",
  "minPrice",
  "maxPrice",
  "minRating",
  "sort",
  "page",
] as const;

export type MenuSearchParams = Partial<Record<(typeof KEYS)[number], string>>;

// keeps only the filters the API understands, one value each
export function pickMenuParams(raw: Record<string, string | string[] | undefined>): MenuSearchParams {
  const picked: MenuSearchParams = {};

  for (const key of KEYS) {
    const value = Array.isArray(raw[key]) ? raw[key][0] : raw[key];
    if (value) picked[key] = value;
  }

  return picked;
}

export function menuQuery(params: MenuSearchParams, page: number) {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value && key !== "page") query.set(key, value);
  }
  if (page > 1) query.set("page", String(page));

  return query.toString();
}
