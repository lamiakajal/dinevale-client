import { Suspense } from "react";
import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { OrderReceipt } from "@/components/orders/order-receipt";

export const metadata: Metadata = { title: "Receipt" };

type Params = Promise<{ id: string }>;

async function ReceiptContent({ params }: { params: Params }) {
  const { id } = await params;
  return <OrderReceipt id={id} />;
}

export default function ReceiptPage({ params }: { params: Params }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 print:max-w-none print:p-0">
      <RequireCustomer>
        <Suspense fallback={<div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />}>
          <ReceiptContent params={params} />
        </Suspense>
      </RequireCustomer>
    </div>
  );
}
