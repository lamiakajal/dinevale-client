"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Sparkles, X } from "lucide-react";
import { AuthMenu } from "@/components/auth/auth-menu";
import { Logo } from "@/components/brand/logo";
import { CartButton } from "@/components/cart/cart-button";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { openAssistant } from "@/lib/assistant-events";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = useSession();

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="print:hidden sticky top-0 z-50 border-b border-border/60 bg-white/70 backdrop-blur-md dark:bg-[#140a12]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "border-b-2 border-transparent py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                isActive(link.href) && "border-primary text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
          <button type="button" onClick={() => openAssistant()} className="flex items-center gap-1 py-1 text-sm font-medium text-muted-foreground hover:text-foreground">
            <Sparkles className="size-3.5 text-secondary" aria-hidden />
            AI Concierge
          </button>
        </nav>

        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <Button asChild variant="ghost" size="icon">
            <Link href="/menu" aria-label="Search the menu">
              <Search />
            </Link>
          </Button>
          <ThemeToggle />
          <NotificationBell />
          <CartButton />
          <AuthMenu />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            <button type="button" onClick={() => { setOpen(false); openAssistant(); }} className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-muted">
              AI Concierge
            </button>
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted",
                  isActive(link.href) && "bg-muted text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* the header has no room for these on a phone */}
            {!isPending && !session && (
              <div className="mt-2 grid grid-cols-2 gap-2 border-t pt-3 sm:hidden">
                <Button asChild variant="outline">
                  <Link href="/sign-up" onClick={() => setOpen(false)}>Sign up</Link>
                </Button>
                <Button asChild>
                  <Link href="/sign-in" onClick={() => setOpen(false)}>Sign in</Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
