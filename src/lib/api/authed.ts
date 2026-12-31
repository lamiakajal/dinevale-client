import { authClient } from "@/lib/auth-client";
import { ApiError, apiFetch } from "./client";

// asks the auth app for a short-lived token and sends it to the API
export async function authedFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new ApiError(401, "Sign in to continue");
  }

  return apiFetch<T>(path, {
    cache: "no-store",
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
      Authorization: `Bearer ${data.token}`,
    },
  });
}
