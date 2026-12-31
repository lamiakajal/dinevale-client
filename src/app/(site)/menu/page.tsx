import { Suspense } from "react";
import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { MenuSkeleton } from "@/components/menu/menu-skeleton";

export const metadata: Metadata = {
  title: "Browse menu",
  description: "Search dishes from local restaurants by cuisine, category, price and rating.",
};

type MenuPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function MenuPage({ searchParams }: MenuPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Browse the menu</h1>
        <p className="mt-2 text-muted-foreground">Dishes from local restaurants, from burgers to biryani.</p>
      </div>
      <Suspense fallback={<MenuSkeleton />}>
        <MenuBrowser searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
