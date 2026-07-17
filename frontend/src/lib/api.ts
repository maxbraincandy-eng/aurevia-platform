const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

/** Typed fetch wrapper for the AUREVIA API (`/api/v1`). */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}/api/v1${path}`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiClientError(
      response.status,
      body?.error?.message ?? `Request failed with status ${response.status}`
    );
  }

  return body.data as T;
}
