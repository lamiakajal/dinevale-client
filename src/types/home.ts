export type HeroSlide = {
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: string;
  alt: string;
};

export type Category = {
  slug: string;
  name: string;
  image: string;
};

export type MenuItemSummary = {
  id: string;
  name: string;
  category: string;
  restaurant: string;
  price: number;
  rating: number;
  image: string;
  badge?: string;
};
