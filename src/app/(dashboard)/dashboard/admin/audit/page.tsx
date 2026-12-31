import type { Metadata } from "next";
import { AuditLog } from "@/components/dashboard/audit-log";

export const metadata: Metadata = { title: "Audit log" };

export default function AdminAuditPage() {
  return <AuditLog />;
}
