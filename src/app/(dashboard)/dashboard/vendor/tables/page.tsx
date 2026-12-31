import type { Metadata } from "next";
import { TablesManager } from "@/components/dashboard/tables-manager";

export const metadata: Metadata = { title: "Tables" };

export default function VendorTablesPage() {
  return <TablesManager />;
}
