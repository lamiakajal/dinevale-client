import type { Metadata } from "next";

// dashboards are private, so they stay out of search results
export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | DineVale" },
  robots: { index: false, follow: false },
};

export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
