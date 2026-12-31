"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Pager } from "@/components/dashboard/pager";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import {
  getNotificationPreferences,
  listNotifications,
  markAllRead,
  markRead,
  setNotificationPreferences,
} from "@/lib/api/notifications";
import { timeAgo } from "@/lib/time-ago";
import { cn } from "@/lib/utils";

export function NotificationsView() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [page, setPage] = useState(1);

  const list = useQuery({
    queryKey: ["notifications", "page", unreadOnly, page],
    queryFn: () => listNotifications({ page, unread: unreadOnly }),
  });
  const preferences = useQuery({ queryKey: ["notification-preferences"], queryFn: getNotificationPreferences });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["notifications"] });
  const read = useMutation({ mutationFn: markRead, onSuccess: refresh });
  const readAll = useMutation({ mutationFn: markAllRead, onSuccess: refresh });

  const email = useMutation({
    mutationFn: setNotificationPreferences,
    onSuccess: (result) => {
      queryClient.setQueryData(["notification-preferences"], result);
      toast.success(result.email ? "Emails are on" : "Emails are off");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-4">
        <div>
          <p className="font-semibold">Email me about updates</p>
          <p className="text-sm text-muted-foreground">Orders, bookings and reviews. You always see them here.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={preferences.data?.email ?? true}
          aria-label="Email me about updates"
          disabled={preferences.isPending || email.isPending}
          onClick={() => email.mutate(!(preferences.data?.email ?? true))}
          className={cn(
            "relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60",
            (preferences.data?.email ?? true) ? "bg-primary" : "bg-muted-foreground/40",
          )}
        >
          <span
            className={cn(
              "absolute left-0.5 top-0.5 size-6 rounded-full bg-background transition-transform",
              (preferences.data?.email ?? true) && "translate-x-5",
            )}
          />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[
          { value: false, label: "All" },
          { value: true, label: "Unread" },
        ].map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={unreadOnly === filter.value}
            onClick={() => {
              setUnreadOnly(filter.value);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              unreadOnly === filter.value ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted",
            )}
          >
            {filter.label}
          </button>
        ))}
        <Button variant="ghost" size="sm" className="ml-auto" disabled={readAll.isPending} onClick={() => readAll.mutate()}>
          Mark all as read
        </Button>
      </div>

      {list.isPending ? (
        <div aria-busy="true" className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : list.isError ? (
        <ErrorState message={list.error.message} retryHref="/notifications" />
      ) : list.data.items.length === 0 ? (
        <EmptyState
          title={unreadOnly ? "You are all caught up" : "No notifications yet"}
          text="When something happens with an order, a booking or a dish, you will see it here."
        />
      ) : (
        <>
          <ul className="space-y-2">
            {list.data.items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (!item.read) read.mutate(item.id);
                    if (item.link.startsWith("/")) router.push(item.link);
                  }}
                  className={cn(
                    "flex w-full gap-3 rounded-2xl border p-4 text-left transition-colors hover:bg-muted",
                    item.read ? "bg-card" : "bg-muted/50",
                  )}
                >
                  <span className={cn("mt-2 size-2.5 shrink-0 rounded-full", item.read ? "bg-transparent" : "bg-primary")} />
                  <span className="min-w-0">
                    <span className="block font-medium">{item.title}</span>
                    <span className="block text-sm text-muted-foreground">{item.body}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{timeAgo(item.createdAt)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Pager page={page} totalPages={list.data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
