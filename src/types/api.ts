export type CatalogEntry = {
  id: string;
  slug: string;
  name: string;
  image: string | null;
  isActive: boolean;
  sortOrder: number;
};

export type PricedOption = { name: string; price: number };

export type PublicMenuItem = {
  id: string;
  itemName: string;
  description: string;
  price: number;
  location: string;
  image: string | null;
  images: string[];
  variants: PricedOption[];
  addOns: PricedOption[];
  dietaryTags: string[];
  prepTimeMinutes: number | null;
  avgRating: number;
  reviewCount: number;
  category: { id: string; name: string; slug: string };
  cuisine: { id: string; name: string; slug: string };
  restaurant: {
    id: string;
    name: string;
    slug: string;
    area: string;
    city: string;
    logo: string | null;
    isVerified: boolean;
    isPremium: boolean;
  };
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
