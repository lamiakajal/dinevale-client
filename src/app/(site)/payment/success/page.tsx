import type { Metadata } from "next";
import { RequireRole } from "@/components/auth/require-role";
import { PaymentSuccess } from "@/components/payment/payment-success";

export const metadata: Metadata = { title: "Payment received" };

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <RequireRole role="vendor" audience="restaurant owners">
        <PaymentSuccess />
      </RequireRole>
    </div>
  );
}
