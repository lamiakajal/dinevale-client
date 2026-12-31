"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { MenuStatusBadge } from "@/components/dashboard/menu-status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/api/catalog";
import { deleteMenuItem, listMyMenu, setItemAvailability } from "@/lib/api/vendor";
import { formatPrice } from "@/lib/format";

export function MenuItemsTable() {
  const queryClient = useQueryClient();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const menu = useQuery({ queryKey: ["vendor-menu"], queryFn: listMyMenu });
  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["vendor-menu"] });

  const toggle = useMutation({
    mutationFn: ({ id, isAvailable }: { id: string; isAvailable: boolean }) => setItemAvailability(id, isAvailable),
    onSuccess: (item) => {
      toast.success(item.isAvailable ? "The dish is available again" : "The dish is hidden from customers");
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      setConfirmId(null);
      toast.success("The dish was deleted");
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  if (menu.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (menu.isError) {
    return <ErrorState message={menu.error.message} retryHref="/dashboard/vendor/menu" />;
  }
  if (menu.data.length === 0) {
    return (
      <EmptyState
        title="No dishes yet"
        text="Add your first dish. It goes live after the admin approves it."
        actionLabel="Add a dish"
        actionHref="/dashboard/vendor/menu/new"
      />
    );
  }

  const categoryNames = new Map((categories.data ?? []).map((category) => [category.id, category.name]));

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Pending and approved dishes count toward your plan limit. The free plan allows three.
        </p>
        <Button asChild>
          <Link href="/dashboard/vendor/menu/new">Add a dish</Link>
        </Button>
      </div>

      <ul className="space-y-3">
        {menu.data.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={item.images[0] ?? "/images/hero/hero-01.jpg"}
                alt=""
                fill
                unoptimized={(item.images[0] ?? "").startsWith("http")}
                sizes="80px"
                className="object-cover"
              />
            </div>

            <div className="min-w-48 flex-1">
              <p className="font-semibold">{item.itemName}</p>
              <p className="text-sm text-muted-foreground">
                {categoryNames.get(item.categoryId) ?? "Category"} · {formatPrice(item.price)}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <MenuStatusBadge status={item.status} />
                {!item.isAvailable && <span className="text-xs text-muted-foreground">Hidden from customers</span>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/vendor/menu/${item.id}/edit`}>Edit</Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={toggle.isPending}
                onClick={() => toggle.mutate({ id: item.id, isAvailable: !item.isAvailable })}
              >
                {item.isAvailable ? "Hide" : "Show"}
              </Button>

              {confirmId === item.id ? (
                <>
                  <Button variant="destructive" size="sm" disabled={remove.isPending} onClick={() => remove.mutate(item.id)}>
                    Confirm delete
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                    Keep
                  </Button>
                </>
              ) : (
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setConfirmId(item.id)}>
                  Delete
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
