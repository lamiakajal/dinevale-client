"use client";

import { useQuery } from "@tanstack/react-query";
import { ContactForm } from "@/components/profile/contact-form";
import { PasswordForm } from "@/components/profile/password-form";
import { ProfileDetailsForm } from "@/components/profile/profile-details-form";
import { ErrorState } from "@/components/shared/error-state";
import { getProfile } from "@/lib/api/profile";

export function ProfileView() {
  const profile = useQuery({ queryKey: ["profile"], queryFn: getProfile });

  if (profile.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (profile.isError) {
    return <ErrorState message={profile.error.message} retryHref="/profile" />;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <ProfileDetailsForm profile={profile.data} />
      {/* only customers order food and book tables, so only they get saved contact details */}
      {profile.data.role === "customer" && <ContactForm profile={profile.data} />}
      <PasswordForm />
    </div>
  );
}
