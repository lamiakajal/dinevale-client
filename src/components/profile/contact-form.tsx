"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateProfile } from "@/lib/api/profile";
import type { Profile } from "@/types/profile";

const textareaClass =
  "min-h-24 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ContactForm({ profile }: { profile: Profile }) {
  const queryClient = useQueryClient();
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [address, setAddress] = useState(profile.savedAddress ?? "");
  const [errors, setErrors] = useState<{ phone?: string; address?: string }>({});

  const save = useMutation({
    mutationFn: updateProfile,
    onSuccess: (user) => {
      queryClient.setQueryData(["profile"], user);
      toast.success("Saved. Checkout and bookings will use these details.");
    },
    onError: (failure) => toast.error(failure.message),
  });

  function submit() {
    const next: typeof errors = {};
    if (phone.trim() && !/^[+\d][\d\s-]{6,19}$/.test(phone.trim())) next.phone = "Enter a valid phone number";
    if (address.trim() && address.trim().length < 8) next.address = "The address is too short";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // an empty box clears what was saved
    save.mutate({ phone: phone.trim() || null, savedAddress: address.trim() || null });
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-5">
      <div>
        <h2 className="text-xl font-bold">Phone and delivery address</h2>
        <p className="text-sm text-muted-foreground">Saved here, they fill in checkout and table bookings for you.</p>
      </div>

      <FormField label="Phone" htmlFor="profile-phone" error={errors.phone}>
        <Input id="profile-phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
      </FormField>

      <FormField label="Delivery address" htmlFor="profile-address" error={errors.address}>
        <textarea
          id="profile-address"
          className={textareaClass}
          autoComplete="street-address"
          placeholder="House, road, area, city"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
      </FormField>

      <Button disabled={save.isPending} onClick={submit}>
        {save.isPending ? "Saving..." : "Save"}
      </Button>
    </section>
  );
}
