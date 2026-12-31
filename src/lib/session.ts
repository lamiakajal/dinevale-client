import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// one session lookup per request, shared by layouts and pages
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

export async function requireUser(allowedRoles?: string[]) {
  const session = await getSession();

  if (!session) redirect("/sign-in");
  if (session.user.isBlocked) redirect("/sign-in?blocked=1");
  if (allowedRoles && !allowedRoles.includes(session.user.role ?? "customer")) redirect("/");

  return session.user;
}
