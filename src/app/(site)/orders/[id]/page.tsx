import { Suspense } from "react";
import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { OrderDetails } from "@/components/orders/order-details";

export const metadata: Metadata = { title: "Order details" };

type Params = Promise<{ id: string }>;

async function OrderContent({ params }: { params: Params }) {
  const { id } = await params;
  return <OrderDetails id={id} />;
}

export default function OrderPage({ params }: { params: Params }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <RequireCustomer>
        <Suspense fallback={<div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />}>
          <OrderContent params={params} />
        </Suspense>
      </RequireCustomer>
    </div>
  );
}
