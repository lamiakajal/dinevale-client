import type { Metadata } from "next";
import { RestaurantForm } from "@/components/dashboard/restaurant-form";

export const metadata: Metadata = { title: "My restaurant" };

export default function VendorRestaurantPage() {
  return <RestaurantForm />;
}
