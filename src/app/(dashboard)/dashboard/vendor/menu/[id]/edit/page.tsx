import type { Metadata } from "next";
import { EditMenuItem } from "@/components/dashboard/edit-menu-item";

export const metadata: Metadata = { title: "Edit menu item" };

export default async function EditMenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EditMenuItem id={id} />;
}
