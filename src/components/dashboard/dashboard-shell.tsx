"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Armchair,
  ArrowLeft,
  CalendarCheck,
  ClipboardList,
  CreditCard,
  Globe,
  Heart,
  LayoutDashboard,
  Menu as MenuIcon,
  PlusCircle,
  ScrollText,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  Store,
  Tags,
  UtensilsCrossed,
  Users,
  X,
} from "lucide-react";
import { UserMenu } from "@/components/auth/user-menu";
import { Logo } from "@/components/brand/logo";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { dashboardNav, roleTitles, type DashboardRole, type NavIcon } from "@/lib/dashboard-nav";
import { cn } from "@/lib/utils";

const icons: Record<NavIcon, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  restaurant: Store,
  menu: UtensilsCrossed,
  add: PlusCircle,
  orders: ClipboardList,
  browse: ShoppingBag,
  moderation: ShieldCheck,
  users: Users,
  catalog: Tags,
  cuisine: Globe,
  audit: ScrollText,
  payments: CreditCard,
  bookings: CalendarCheck,
  tables: Armchair,
  rules: SlidersHorizontal,
  reviews: Star,
  favorites: Heart,
};

type DashboardShellProps = {
  role: DashboardRole;
  user: { name: string; email: string; image?: string | null; role?: string | null };
  children: React.ReactNode;
};

export function DashboardShell({ role, user, children }: DashboardShellProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = dashboardNav[role];
  const root = `/dashboard/${role}`;

  // the longest matching link wins, so Add menu item does not also light up My menu items
  const matches = items.filter((item) => (item.href === root ? pathname === root : pathname.startsWith(item.href)));
  const current = [...matches].sort((a, b) => b.href.length - a.href.length)[0];
  const isActive = (href: string) => current?.href === href;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-card p-4 transition-transform lg:static lg:w-auto lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between pb-6">
          <Logo size="sm" tagline={false} />
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X />
          </Button>
        </div>

        <nav aria-label="Dashboard" className="flex-1 space-y-1">
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isActive(item.href) && "bg-muted text-foreground",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/" className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back to the site
        </Link>
      </aside>

      {open && <button type="button" aria-label="Close menu" className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </Button>
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{roleTitles[role]}</p>
            <h1 className="truncate font-display text-lg font-bold">{current?.label ?? "Dashboard"}</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <NotificationBell />
            <ThemeToggle />
            <UserMenu user={user} />
          </div>
        </header>

        <main className="flex-1 bg-muted/30 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
