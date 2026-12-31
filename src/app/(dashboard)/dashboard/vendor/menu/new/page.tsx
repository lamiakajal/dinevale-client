import type { Metadata } from "next";
import { MenuItemForm } from "@/components/dashboard/menu-item-form";

export const metadata: Metadata = { title: "Add menu item" };

export default function NewMenuItemPage() {
  return <MenuItemForm />;
}
