export type DashboardRole = "customer" | "vendor" | "admin";

export type NavIcon =
  | "overview"
  | "restaurant"
  | "menu"
  | "add"
  | "orders"
  | "browse"
  | "moderation"
  | "users"
  | "catalog"
  | "cuisine"
  | "audit"
  | "payments"
  | "bookings"
  | "tables"
  | "rules"
  | "reviews"
  | "favorites";

export type NavItem = { label: string; href: string; icon: NavIcon };

export const dashboardNav: Record<DashboardRole, NavItem[]> = {
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: "overview" },
    { label: "Orders", href: "/dashboard/vendor/orders", icon: "orders" },
    { label: "Reservations", href: "/dashboard/vendor/reservations", icon: "bookings" },
    { label: "Reviews", href: "/dashboard/vendor/reviews", icon: "reviews" },
    { label: "My restaurant", href: "/dashboard/vendor/restaurant", icon: "restaurant" },
    { label: "Tables", href: "/dashboard/vendor/tables", icon: "tables" },
    { label: "Booking rules", href: "/dashboard/vendor/booking-rules", icon: "rules" },
    { label: "My menu items", href: "/dashboard/vendor/menu", icon: "menu" },
    { label: "Add menu item", href: "/dashboard/vendor/menu/new", icon: "add" },
    { label: "Subscription", href: "/dashboard/vendor/subscription", icon: "payments" },
  ],
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: "overview" },
    { label: "My orders", href: "/orders", icon: "orders" },
    { label: "My bookings", href: "/reservations", icon: "bookings" },
    { label: "Favourites", href: "/favorites", icon: "favorites" },
    { label: "Browse the menu", href: "/menu", icon: "browse" },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: "overview" },
    { label: "Menu review", href: "/dashboard/admin/menu", icon: "moderation" },
    { label: "Users", href: "/dashboard/admin/users", icon: "users" },
    { label: "Categories", href: "/dashboard/admin/categories", icon: "catalog" },
    { label: "Cuisines", href: "/dashboard/admin/cuisines", icon: "cuisine" },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: "payments" },
    { label: "Audit log", href: "/dashboard/admin/audit", icon: "audit" },
  ],
};

export const roleTitles: Record<DashboardRole, string> = {
  vendor: "Restaurant dashboard",
  customer: "My dashboard",
  admin: "Admin dashboard",
};
