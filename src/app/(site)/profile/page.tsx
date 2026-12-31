import type { Metadata } from "next";
import { RequireSignIn } from "@/components/auth/require-sign-in";
import { ProfileView } from "@/components/profile/profile-view";

export const metadata: Metadata = { title: "My profile" };

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">My profile</h1>
      <RequireSignIn>
        <ProfileView />
      </RequireSignIn>
    </div>
  );
}
