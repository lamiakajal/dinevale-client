import { Suspense } from "react";
import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { OrderDetails } from "@/components/orders/order-details";

export const metadata: Metadata = { title: "Order details" };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <RequireCustomer>
        <Suspense fallback={<div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />}>
          <OrderDetails id={id} />
        </Suspense>
      </RequireCustomer>
    </div>
  );
}
