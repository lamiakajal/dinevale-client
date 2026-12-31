"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

type UserMenuProps = {
  user: { name: string; email: string; image?: string | null; role?: string | null };
};

const roleLabels: Record<string, string> = { customer: "Customer", vendor: "Restaurant owner", admin: "Admin" };

export function UserMenu({ user }: UserMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setOpen(false);
          toast.success("You are signed out");
          router.push("/");
          router.refresh();
        },
      },
    });
  }

  return (
    <div ref={container} className="relative">
      <button
        type="button"
        aria-label="Open account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex size-10 items-center justify-center overflow-hidden rounded-full border bg-muted text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {user.image ? (
          // profile images come from ImgBB or Google, so a plain img avoids per-host config
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="" className="size-full object-cover" />
        ) : (
          initials
        )}
      </button>

      {open && (
        <div role="menu" className="absolute right-0 z-50 mt-2 w-64 rounded-xl border bg-popover p-2 shadow-lg">
          <div className="border-b px-3 py-2">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            {user.role && (
              <span className="mt-1 inline-block rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                {roleLabels[user.role] ?? user.role}
              </span>
            )}
          </div>
          <Link role="menuitem" href="/dashboard" onClick={() => setOpen(false)} className="mt-1 block rounded-lg px-3 py-2 text-sm hover:bg-muted">
            Dashboard
          </Link>
          {(user.role ?? "customer") === "customer" && (
            <>
              <Link role="menuitem" href="/orders" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">
                My orders
              </Link>
              <Link role="menuitem" href="/favorites" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">
                My favourites
              </Link>
              <Link role="menuitem" href="/reservations" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">
                My bookings
              </Link>
            </>
          )}
          <Link role="menuitem" href="/profile" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">
            Profile settings
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-muted"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
