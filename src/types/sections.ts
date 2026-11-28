export type RestaurantSummary = {
  slug: string;
  name: string;
  cuisine: string;
  rating: number;
  cover: string;
  modes: string[];
};

export type Banner = {
  title: string;
  text: string;
  cta: { label: string; href: string };
  image: string;
  alt: string;
};

export type Step = {
  title: string;
  text: string;
};

export type FeatureIcon = "store" | "modes" | "reviewed" | "tracking" | "reviews" | "prices";

export type Feature = {
  icon: FeatureIcon;
  title: string;
  text: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};
