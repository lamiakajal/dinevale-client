import type { Metadata } from "next";
import { CatalogManager } from "@/components/dashboard/catalog-manager";

export const metadata: Metadata = { title: "Categories" };

export default function AdminCategoriesPage() {
  return <CatalogManager name="categories" singular="category" />;
}
