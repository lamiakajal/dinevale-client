"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getUnreadCount, listNotifications, markAllRead, markRead } from "@/lib/api/notifications";
import { useSession } from "@/lib/auth-client";
import { timeAgo } from "@/lib/time-ago";
import { cn } from "@/lib/utils";

export function NotificationBell() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const signedIn = Boolean(session);

  // the count is checked once a minute, the list only loads when the panel is open
  const unread = useQuery({
    queryKey: ["notifications", "unread"],
    queryFn: getUnreadCount,
    enabled: signedIn,
    refetchInterval: 60_000,
  });
  const latest = useQuery({
    queryKey: ["notifications", "latest"],
    queryFn: () => listNotifications({ limit: 6 }),
    enabled: signedIn && open,
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["notifications"] });
  const read = useMutation({ mutationFn: markRead, onSuccess: refresh });
  const readAll = useMutation({ mutationFn: markAllRead, onSuccess: refresh });

  useEffect(() => {
    if (!open) return;

    function onClick(event: MouseEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!signedIn) return null;

  const count = unread.data ?? 0;

  return (
    <div ref={box} className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        aria-label={count > 0 ? `Notifications, ${count} unread` : "Notifications"}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        <Bell />
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </Button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border bg-card p-2 shadow-lg">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="font-semibold">Notifications</p>
            {count > 0 && (
              <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => readAll.mutate()}>
                Mark all as read
              </button>
            )}
          </div>

          {latest.isPending ? (
            <div aria-busy="true" className="m-2 h-24 animate-pulse rounded-xl bg-muted" />
          ) : latest.isError ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">Could not load your notifications.</p>
          ) : latest.data.items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">Nothing new yet.</p>
          ) : (
            <ul className="max-h-96 overflow-y-auto">
              {latest.data.items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!item.read) read.mutate(item.id);
                      setOpen(false);
                      if (item.link.startsWith("/")) router.push(item.link);
                    }}
                    className={cn("flex w-full gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-muted", !item.read && "bg-muted/50")}
                  >
                    <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.read ? "bg-transparent" : "bg-primary")} />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{item.title}</span>
                      <span className="line-clamp-2 block text-sm text-muted-foreground">{item.body}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{timeAgo(item.createdAt)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t p-2">
            <Link href="/notifications" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-center text-sm font-medium hover:bg-muted">
              See all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
