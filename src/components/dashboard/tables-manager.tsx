"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DineInRequired } from "@/components/dashboard/dine-in-required";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ApiError } from "@/lib/api/client";
import { createTable, deleteTable, listTables, updateTable } from "@/lib/api/booking";
import type { TableArea } from "@/types/booking";

export function TablesManager() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("2");
  const [area, setArea] = useState<TableArea>("indoor");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const tables = useQuery({ queryKey: ["vendor-tables"], queryFn: listTables });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["vendor-tables"] });

  const create = useMutation({
    mutationFn: createTable,
    onSuccess: (table) => {
      setName("");
      toast.success(`${table.name} was added`);
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const update = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) => updateTable(id, { isActive }),
    onSuccess: (table) => {
      toast.success(table.isActive ? `${table.name} is open for bookings` : `${table.name} is switched off`);
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      setConfirmId(null);
      toast.success("The table was deleted");
      refresh();
    },
    onError: (error) => {
      setConfirmId(null);
      toast.error(error.message);
    },
  });

  if (tables.isPending) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }
  if (tables.isError) {
    if (tables.error instanceof ApiError && (tables.error.status === 400 || tables.error.status === 404)) {
      return <DineInRequired message={tables.error.message} />;
    }
    return <ErrorState message={tables.error.message} retryHref="/dashboard/vendor/tables" />;
  }

  const seats = tables.data.filter((table) => table.isActive).reduce((sum, table) => sum + table.capacity, 0);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <form
        className="grid gap-3 rounded-2xl border bg-card p-4 sm:grid-cols-[1fr_120px_150px_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          create.mutate({ name: name.trim(), capacity: Number(capacity), area });
        }}
      >
        <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Table name, for example T1" aria-label="Table name" />
        <Input
          type="number"
          min={1}
          max={20}
          value={capacity}
          onChange={(event) => setCapacity(event.target.value)}
          aria-label="Seats"
        />
        <Select value={area} onChange={(event) => setArea(event.target.value as TableArea)} aria-label="Area">
          <option value="indoor">Indoor</option>
          <option value="outdoor">Outdoor</option>
          <option value="bar">Bar</option>
        </Select>
        <Button type="submit" disabled={create.isPending || name.trim().length === 0 || Number(capacity) < 1}>
          Add table
        </Button>
      </form>

      {tables.data.length === 0 ? (
        <EmptyState title="No tables yet" text="Add your tables so guests can book them. Each table has a size and an area." />
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {tables.data.length} {tables.data.length === 1 ? "table" : "tables"}, {seats} seats open for bookings
          </p>
          <ul className="space-y-2">
            {tables.data.map((table) => (
              <li key={table.id} className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
                <div className="min-w-40 flex-1">
                  <p className="font-semibold">{table.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Seats {table.capacity} · <span className="capitalize">{table.area}</span>
                    {!table.isActive && " · Switched off"}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={update.isPending}
                  onClick={() => update.mutate({ id: table.id, isActive: !table.isActive })}
                >
                  {table.isActive ? "Switch off" : "Switch on"}
                </Button>

                {confirmId === table.id ? (
                  <>
                    <Button variant="destructive" size="sm" disabled={remove.isPending} onClick={() => remove.mutate(table.id)}>
                      Confirm delete
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
                      Keep
                    </Button>
                  </>
                ) : (
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setConfirmId(table.id)}>
                    Delete
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
