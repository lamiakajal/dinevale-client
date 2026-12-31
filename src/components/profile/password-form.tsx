"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [saving, setSaving] = useState(false);

  // someone who signs in with Google has no password here to change
  const accounts = useQuery({
    queryKey: ["accounts"],
    queryFn: async () => {
      const { data } = await authClient.listAccounts();
      return data ?? [];
    },
  });

  if (accounts.isPending) return <div aria-busy="true" className="h-40 animate-pulse rounded-2xl bg-muted" />;
  if (!accounts.data?.some((account) => account.providerId === "credential")) return null;

  async function submit() {
    const found: typeof errors = {};
    if (!current) found.current = "Enter your current password";
    if (next.length < 8) found.next = "Use at least 8 characters";
    if (confirm !== next) found.confirm = "The passwords do not match";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    const { error } = await authClient.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: true });
    setSaving(false);

    if (error) {
      toast.error(error.message ?? "The password could not be changed");
      return;
    }

    setCurrent("");
    setNext("");
    setConfirm("");
    toast.success("Your password was changed and your other devices were signed out");
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-5">
      <h2 className="text-xl font-bold">Change password</h2>

      <FormField label="Current password" htmlFor="current-password" error={errors.current}>
        <Input id="current-password" type="password" autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="New password" htmlFor="new-password" error={errors.next}>
          <Input id="new-password" type="password" autoComplete="new-password" value={next} onChange={(event) => setNext(event.target.value)} />
        </FormField>
        <FormField label="Repeat the new password" htmlFor="confirm-password" error={errors.confirm}>
          <Input id="confirm-password" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
        </FormField>
      </div>

      <Button disabled={saving} onClick={submit}>
        {saving ? "Changing..." : "Change password"}
      </Button>
    </section>
  );
}
