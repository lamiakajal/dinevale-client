import type { OrderDto } from "@/types/order";
import type { PricedOption } from "@/types/api";

export type RestaurantDto = {
  id: string;
  name: string;
  slug: string;
  description: string;
  cuisineIds: string[];
  logo: string | null;
  cover: string | null;
  area: string;
  city: string;
  serviceModes: string[];
  isActive: boolean;
  isVerified: boolean;
};

export type MenuItemStatus = "pending" | "approved" | "rejected" | "inactive";

export type VendorMenuItemDto = {
  id: string;
  itemName: string;
  categoryId: string;
  cuisineId: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  variants: PricedOption[];
  addOns: PricedOption[];
  dietaryTags: string[];
  prepTimeMinutes: number | null;
  status: MenuItemStatus;
  isAvailable: boolean;
  avgRating: number;
  reviewCount: number;
  createdAt: string;
};

export type RestaurantPayload = {
  name: string;
  description?: string;
  cuisineIds: string[];
  logo?: string | null;
  cover?: string | null;
  area: string;
  city: string;
  serviceModes: string[];
};

export type MenuItemPayload = {
  itemName: string;
  categoryId: string;
  cuisineId: string;
  description: string;
  price: number;
  location?: string;
  images: string[];
  variants: PricedOption[];
  addOns: PricedOption[];
  dietaryTags: string[];
  prepTimeMinutes?: number | null;
};

export type VendorOrderDto = OrderDto & { customerName: string };
