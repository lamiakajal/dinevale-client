"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Pager } from "@/components/dashboard/pager";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { listUsers, setUserBlocked } from "@/lib/api/admin";
import { cn } from "@/lib/utils";

const roleLabels: Record<string, string> = { customer: "Customer", vendor: "Restaurant owner", admin: "Admin" };
const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export function AdminUsers() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [blocked, setBlocked] = useState("");
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const users = useQuery({
    queryKey: ["admin-users", search, role, blocked, page],
    queryFn: () => listUsers({ search, role, blocked, page }),
  });

  const block = useMutation({
    mutationFn: ({ id, value }: { id: string; value: boolean }) => setUserBlocked(id, value),
    onSuccess: (user) => {
      setConfirmId(null);
      toast.success(user.isBlocked ? `${user.name} is blocked and signed out` : `${user.name} can sign in again`);
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px_180px]">
        <form
          key={search}
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            setSearch(String(new FormData(event.currentTarget).get("search") ?? "").trim());
            setPage(1);
          }}
        >
          <Input name="search" defaultValue={search} placeholder="Search by name or email" aria-label="Search users" />
        </form>
        <Select aria-label="Role" value={role} onChange={(event) => { setRole(event.target.value); setPage(1); }}>
          <option value="">All roles</option>
          <option value="customer">Customers</option>
          <option value="vendor">Restaurant owners</option>
          <option value="admin">Admins</option>
        </Select>
        <Select aria-label="Status" value={blocked} onChange={(event) => { setBlocked(event.target.value); setPage(1); }}>
          <option value="">Any status</option>
          <option value="false">Active</option>
          <option value="true">Blocked</option>
        </Select>
      </div>

      {users.isPending ? (
        <div aria-busy="true" className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : users.isError ? (
        <ErrorState message={users.error.message} retryHref="/dashboard/admin/users" />
      ) : users.data.items.length === 0 ? (
        <EmptyState title="No users found" text="Try a different search or filter." />
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{users.data.total} users</p>
          <ul className="space-y-3">
            {users.data.items.map((user) => (
              <li key={user.id} className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4">
                <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-muted text-sm font-semibold">
                  {user.image ? (
                    // avatars come from other hosts, a plain img needs no extra config
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt="" className="size-full object-cover" />
                  ) : (
                    user.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()
                  )}
                </div>

                <div className="min-w-56 flex-1">
                  <p className="font-semibold">
                    {user.name}
                    {user.isDemo && <span className="ml-2 text-xs font-normal text-muted-foreground">demo account</span>}
                  </p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-secondary px-2 py-0.5 font-semibold text-secondary-foreground">
                      {roleLabels[user.role] ?? user.role}
                    </span>
                    {user.businessName && <span className="text-muted-foreground">{user.businessName}</span>}
                    {user.isBlocked && (
                      <span className="rounded-full border border-destructive px-2 py-0.5 font-semibold text-destructive">Blocked</span>
                    )}
                    <span className="text-muted-foreground">Joined {formatter.format(new Date(user.createdAt))}</span>
                  </div>
                </div>

                {user.role !== "admin" && (
                  <div className="flex items-center gap-2">
                    {confirmId === user.id ? (
                      <>
                        <Button
                          variant={user.isBlocked ? "default" : "destructive"}
                          size="sm"
                          disabled={block.isPending}
                          onClick={() => block.mutate({ id: user.id, value: !user.isBlocked })}
                        >
                          {user.isBlocked ? "Yes, unblock" : "Yes, block"}
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(!user.isBlocked && "text-destructive")}
                        onClick={() => setConfirmId(user.id)}
                      >
                        {user.isBlocked ? "Unblock" : "Block"}
                      </Button>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <Pager page={page} totalPages={users.data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
