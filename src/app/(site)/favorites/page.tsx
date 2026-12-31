import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { FavoritesView } from "@/components/favorites/favorites-view";

export const metadata: Metadata = { title: "My favourites" };

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">My favourites</h1>
      <RequireCustomer>
        <FavoritesView />
      </RequireCustomer>
    </div>
  );
}
