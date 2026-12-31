"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateProfile } from "@/lib/api/profile";
import { useSession } from "@/lib/auth-client";
import type { Profile } from "@/types/profile";

export function ProfileDetailsForm({ profile }: { profile: Profile }) {
  const queryClient = useQueryClient();
  const { refetch } = useSession();
  const [name, setName] = useState(profile.name);
  const [images, setImages] = useState<string[]>(profile.image ? [profile.image] : []);
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: updateProfile,
    onSuccess: (user) => {
      queryClient.setQueryData(["profile"], user);
      // the header reads the session, so it needs to hear about the new name and photo
      refetch();
      toast.success("Your profile was updated");
    },
    onError: (failure) => toast.error(failure.message),
  });

  function submit() {
    if (name.trim().length < 2) {
      setError("Enter your name");
      return;
    }
    setError("");
    save.mutate({ name: name.trim(), image: images[0] ?? null });
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-5">
      <h2 className="text-xl font-bold">Your details</h2>

      <ImageUploader label="Profile photo" value={images} onChange={setImages} />

      <FormField label="Name" htmlFor="profile-name" error={error}>
        <Input id="profile-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
      </FormField>

      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Email</dt>
          <dd className="font-medium">{profile.email}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Account type</dt>
          <dd className="font-medium capitalize">{profile.role === "vendor" ? "Restaurant owner" : profile.role}</dd>
        </div>
        {profile.businessName && (
          <div>
            <dt className="text-muted-foreground">Restaurant</dt>
            <dd className="font-medium">{profile.businessName}</dd>
          </div>
        )}
        <div>
          <dt className="text-muted-foreground">Member since</dt>
          <dd className="font-medium">{new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(profile.createdAt))}</dd>
        </div>
      </dl>

      <Button disabled={save.isPending} onClick={submit}>
        {save.isPending ? "Saving..." : "Save details"}
      </Button>
    </section>
  );
}
