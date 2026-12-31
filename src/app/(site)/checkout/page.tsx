import type { Metadata } from "next";
import { RequireCustomer } from "@/components/auth/require-customer";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">Checkout</h1>
      <RequireCustomer>
        <CheckoutForm />
      </RequireCustomer>
    </div>
  );
}
