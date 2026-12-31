import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { OrdersList } from "@/components/orders/orders-list";

export const metadata: Metadata = { title: "My orders" };

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">My orders</h1>
      <RequireCustomer>
        <OrdersList />
      </RequireCustomer>
    </div>
  );
}
