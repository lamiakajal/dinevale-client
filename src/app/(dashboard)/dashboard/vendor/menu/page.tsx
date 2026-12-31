import type { Metadata } from "next";
import { MenuItemsTable } from "@/components/dashboard/menu-items-table";

export const metadata: Metadata = { title: "My menu items" };

export default function VendorMenuPage() {
  return <MenuItemsTable />;
}
