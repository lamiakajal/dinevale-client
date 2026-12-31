import { Suspense } from "react";
import type { Metadata } from "next";
import { ItemDetails } from "@/components/menu/item-details";
import { ItemSkeleton } from "@/components/menu/item-skeleton";
import { apiFetch } from "@/lib/api/client";
import { truncate } from "@/lib/seo";
import type { PublicMenuItem } from "@/types/api";

type PageProps = { params: Promise<{ id: string }> };

// the title and the share preview carry the real dish, and the answer is cached for a few minutes
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await apiFetch<{ item: PublicMenuItem }>(`/api/menu/${encodeURIComponent(id)}`, { next: { revalidate: 300 } }).catch(
    () => null,
  );

  if (!data) return { title: "Menu item" };

  const { item } = data;
  const title = `${item.itemName} from ${item.restaurant.name}`;
  const description = truncate(item.description);

  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: item.image ? [{ url: item.image }] : undefined },
  };
}

export default function MenuItemPage({ params }: PageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<ItemSkeleton />}>
        <ItemDetails params={params} />
      </Suspense>
    </div>
  );
}
