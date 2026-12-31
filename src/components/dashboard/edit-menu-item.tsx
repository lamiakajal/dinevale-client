"use client";

import { useQuery } from "@tanstack/react-query";
import { MenuItemForm } from "@/components/dashboard/menu-item-form";
import { ErrorState } from "@/components/shared/error-state";
import { getMyMenuItem } from "@/lib/api/vendor";

export function EditMenuItem({ id }: { id: string }) {
  const item = useQuery({ queryKey: ["vendor-menu-item", id], queryFn: () => getMyMenuItem(id) });

  if (item.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (item.isError) {
    return <ErrorState message={item.error.message} retryHref="/dashboard/vendor/menu" />;
  }

  // the key makes the form start fresh if another dish is opened
  return <MenuItemForm key={item.data.id} item={item.data} />;
}
