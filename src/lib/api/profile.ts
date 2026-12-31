import type { Profile } from "@/types/profile";
import { authedFetch } from "./authed";

export async function getProfile() {
  const data = await authedFetch<{ user: Profile }>("/api/me");
  return data.user;
}

// null clears a value, leaving a field out keeps it as it is
export async function updateProfile(changes: Partial<{ name: string; image: string | null; phone: string | null; savedAddress: string | null }>) {
  const data = await authedFetch<{ user: Profile }>("/api/me", { method: "PATCH", body: JSON.stringify(changes) });
  return data.user;
}
