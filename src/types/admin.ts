import type { VendorMenuItemDto } from "@/types/vendor";

export type AdminStats = {
  users: number;
  vendors: number;
  customers: number;
  restaurants: number;
  menuItems: number;
  pendingMenuItems: number;
  orders: number;
  pendingOrders: number;
};

export type AdminMenuItem = VendorMenuItemDto & { restaurantName: string };

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  isBlocked: boolean;
  businessName: string | null;
  isDemo: boolean;
  createdAt: string;
};

export type AuditEntry = {
  id: string;
  actorName: string;
  action: string;
  targetType: string;
  targetId: string;
  details: Record<string, unknown> | null;
  createdAt: string;
};
