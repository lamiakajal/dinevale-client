"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pager } from "@/components/dashboard/pager";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { listAdminTransactions } from "@/lib/api/payments";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/utils";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

export function AdminTransactions() {
  const [page, setPage] = useState(1);
  const transactions = useQuery({ queryKey: ["admin-transactions", page], queryFn: () => listAdminTransactions(page) });

  if (transactions.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (transactions.isError) {
    return <ErrorState message={transactions.error.message} retryHref="/dashboard/admin/transactions" />;
  }
  if (transactions.data.items.length === 0) {
    return <EmptyState title="No payments yet" text="Premium subscription payments will be listed here." />;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <p className="text-sm text-muted-foreground">
        Payments are shown exactly as Stripe reported them. They cannot be edited here.
      </p>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Restaurant owner</th>
              <th className="px-5 py-3 font-medium">Plan</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.data.items.map((transaction) => (
              <tr key={transaction.id}>
                <td className="px-5 py-3">
                  <p className="font-medium">{transaction.vendorName}</p>
                  {transaction.businessName && <p className="text-muted-foreground">{transaction.businessName}</p>}
                </td>
                <td className="px-5 py-3 capitalize">{transaction.plan}</td>
                <td className="px-5 py-3 font-semibold">{formatMoney(transaction.amount, transaction.currency)}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      transaction.status === "paid" ? "bg-emerald-600 text-white" : "border border-destructive text-destructive",
                    )}
                  >
                    {transaction.status === "paid" ? "Paid" : "Failed"}
                  </span>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{formatter.format(new Date(transaction.createdAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pager page={page} totalPages={transactions.data.totalPages} onChange={setPage} />
    </div>
  );
}
