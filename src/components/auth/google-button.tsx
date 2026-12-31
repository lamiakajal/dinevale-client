"use client";

import { useState } from "react";
import { toast } from "sonner";
import { GoogleIcon } from "@/components/auth/google-icon";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function GoogleButton({ label }: { label: string }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (error) {
      toast.error(error.message ?? "Google sign in failed");
      setLoading(false);
    }
  }

  return (
    <Button type="button" variant="outline" size="lg" className="w-full" disabled={loading} onClick={handleClick}>
      <GoogleIcon className="size-4" />
      {loading ? "Redirecting..." : label}
    </Button>
  );
}
