"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createCatalogEntry, listCatalogAll, updateCatalogEntry } from "@/lib/api/admin";

type CatalogManagerProps = {
  name: "categories" | "cuisines";
  singular: string;
};

export function CatalogManager({ name, singular }: CatalogManagerProps) {
  const queryClient = useQueryClient();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const entries = useQuery({ queryKey: ["admin-catalog", name], queryFn: () => listCatalogAll(name) });
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-catalog", name] });
    queryClient.invalidateQueries({ queryKey: [name] });
  };

  const create = useMutation({
    mutationFn: (value: string) => createCatalogEntry(name, { name: value }),
    onSuccess: (entry) => {
      setNewName("");
      toast.success(`${entry.name} was added`);
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const update = useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: { name?: string; isActive?: boolean } }) =>
      updateCatalogEntry(name, id, changes),
    onSuccess: () => {
      setEditingId(null);
      toast.success("Saved");
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <form
        className="flex gap-3 rounded-2xl border bg-card p-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (newName.trim().length >= 2) create.mutate(newName.trim());
        }}
      >
        <Input value={newName} onChange={(event) => setNewName(event.target.value)} placeholder={`New ${singular} name`} aria-label={`New ${singular} name`} />
        <Button type="submit" disabled={create.isPending || newName.trim().length < 2}>
          Add
        </Button>
      </form>

      {entries.isPending ? (
        <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />
      ) : entries.isError ? (
        <ErrorState message={entries.error.message} retryHref={`/dashboard/admin/${name}`} />
      ) : entries.data.length === 0 ? (
        <EmptyState title={`No ${name} yet`} text={`Add the first ${singular} above.`} />
      ) : (
        <ul className="space-y-2">
          {entries.data.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
              {editingId === entry.id ? (
                <>
                  <Input value={editName} onChange={(event) => setEditName(event.target.value)} aria-label="Name" className="min-w-48 flex-1" />
                  <Button size="sm" disabled={update.isPending || editName.trim().length < 2} onClick={() => update.mutate({ id: entry.id, changes: { name: editName.trim() } })}>
                    Save
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <div className="min-w-48 flex-1">
                    <p className="font-semibold">{entry.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.slug}
                      {!entry.isActive && " · Hidden from customers"}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingId(entry.id);
                      setEditName(entry.name);
                    }}
                  >
                    Rename
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={update.isPending}
                    onClick={() => update.mutate({ id: entry.id, changes: { isActive: !entry.isActive } })}
                  >
                    {entry.isActive ? "Hide" : "Show"}
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
