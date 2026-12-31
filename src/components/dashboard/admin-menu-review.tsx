"use client";

import { useState } from "react";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { MenuStatusBadge } from "@/components/dashboard/menu-status-badge";
import { Pager } from "@/components/dashboard/pager";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteAdminMenuItem, listAdminMenu, setMenuStatus } from "@/lib/api/admin";
import { getCategories } from "@/lib/api/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { MenuItemStatus } from "@/types/vendor";

const filters = [
  { value: "pending", label: "Waiting for review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "inactive", label: "Inactive" },
  { value: "", label: "All" },
];

export function AdminMenuReview() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const menu = useQuery({ queryKey: ["admin-menu", status, search, page], queryFn: () => listAdminMenu({ status, search, page }) });
  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const categoryNames = new Map((categories.data ?? []).map((category) => [category.id, category.name]));

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-menu"] });
    queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
  };

  const decide = useMutation({
    mutationFn: ({ id, next }: { id: string; next: MenuItemStatus }) => setMenuStatus(id, next),
    onSuccess: (item) => {
      toast.success(`${item.itemName} is now ${item.status}`);
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: deleteAdminMenuItem,
    onSuccess: () => {
      setConfirmId(null);
      toast.success("The dish was deleted");
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={status === filter.value}
              onClick={() => {
                setStatus(filter.value);
                setPage(1);
              }}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                status === filter.value ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <form
          key={search}
          role="search"
          className="sm:ml-auto sm:w-72"
          onSubmit={(event) => {
            event.preventDefault();
            setSearch(String(new FormData(event.currentTarget).get("search") ?? "").trim());
            setPage(1);
          }}
        >
          <Input name="search" defaultValue={search} placeholder="Search by dish name" aria-label="Search dishes" />
        </form>
      </div>

      {menu.isPending ? (
        <div aria-busy="true" className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : menu.isError ? (
        <ErrorState message={menu.error.message} retryHref="/dashboard/admin/menu" />
      ) : menu.data.items.length === 0 ? (
        <EmptyState title="Nothing here" text={status === "pending" ? "No dishes are waiting for review." : "No dishes match this filter."} />
      ) : (
        <>
          <ul className="space-y-3">
            {menu.data.items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.images[0] ?? "/images/hero/hero-01.jpg"}
                    alt=""
                    fill
                    unoptimized={(item.images[0] ?? "").startsWith("http")}
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-56 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{item.itemName}</p>
                    <MenuStatusBadge status={item.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {item.restaurantName} · {categoryNames.get(item.categoryId) ?? "Category"} · {formatPrice(item.price)}
                  </p>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.status !== "approved" && (
                    <Button size="sm" disabled={decide.isPending} onClick={() => decide.mutate({ id: item.id, next: "approved" })}>
                      Approve
                    </Button>
                  )}
                  {item.status === "pending" && (
                    <Button variant="outline" size="sm" disabled={decide.isPending} onClick={() => decide.mutate({ id: item.id, next: "rejected" })}>
                      Reject
                    </Button>
                  )}
                  {item.status === "approved" && (
                    <Button variant="outline" size="sm" disabled={decide.isPending} onClick={() => decide.mutate({ id: item.id, next: "inactive" })}>
                      Deactivate
                    </Button>
                  )}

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
          <Pager page={page} totalPages={menu.data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
