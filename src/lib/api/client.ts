export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!baseUrl) {
    throw new ApiError(500, "NEXT_PUBLIC_API_URL is not set");
  }

  const response = await fetch(`${baseUrl}${path}`, init);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(response.status, body?.message ?? "The request failed");
  }

  // a delete answers with no body, there is nothing to read
  if (response.status === 204) return undefined as T;

  return response.json() as Promise<T>;
}
