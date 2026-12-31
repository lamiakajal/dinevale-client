export type PublicRestaurant = {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  cover: string | null;
  area: string;
  city: string;
  serviceModes: string[];
  isVerified: boolean;
  isPremium: boolean;
  rating: number;
  reviewCount: number;
  cuisines: { name: string; slug: string }[];
};
