import type { Metadata } from "next";
import { CatalogManager } from "@/components/dashboard/catalog-manager";

export const metadata: Metadata = { title: "Cuisines" };

export default function AdminCuisinesPage() {
  return <CatalogManager name="cuisines" singular="cuisine" />;
}
