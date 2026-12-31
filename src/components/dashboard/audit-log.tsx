"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pager } from "@/components/dashboard/pager";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { listAuditLog } from "@/lib/api/admin";
import type { AuditEntry } from "@/types/admin";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

function describe(entry: AuditEntry) {
  const action = entry.action.replace(/[._]/g, " ");
  const subject = (entry.details?.itemName ?? entry.details?.email ?? entry.details?.name) as string | undefined;
  return subject ? `${action}: ${subject}` : action;
}

export function AuditLog() {
  const [page, setPage] = useState(1);
  const log = useQuery({ queryKey: ["admin-audit", page], queryFn: () => listAuditLog(page) });

  if (log.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (log.isError) {
    return <ErrorState message={log.error.message} retryHref="/dashboard/admin/audit" />;
  }
  if (log.data.items.length === 0) {
    return <EmptyState title="Nothing recorded yet" text="Approvals, rejections, blocks and deletions will be listed here." />;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <ul className="divide-y rounded-2xl border bg-card">
        {log.data.items.map((entry) => (
          <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
            <div>
              <p className="font-medium capitalize">{describe(entry)}</p>
              <p className="text-sm text-muted-foreground">by {entry.actorName}</p>
            </div>
            <time dateTime={entry.createdAt} className="text-sm text-muted-foreground">
              {formatter.format(new Date(entry.createdAt))}
            </time>
          </li>
        ))}
      </ul>
      <Pager page={page} totalPages={log.data.totalPages} onChange={setPage} />
    </div>
  );
}
