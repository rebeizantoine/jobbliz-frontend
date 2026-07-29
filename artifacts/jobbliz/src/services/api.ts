/**
 * Centralised API client.
 *
 * Reads VITE_API_BASE_URL at runtime.  All requests attach
 * `Authorization: Bearer <token>` when a token is present in localStorage.
 *
 * Usage:
 *   import { apiClient } from '@/services/api';
 *   const data = await apiClient.get<Profile>('/api/profile');
 */

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

const TOKEN_KEY = 'jb_token';

function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function buildHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extra,
  };
  const token = getStoredToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options?: { formData?: FormData },
): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const init: RequestInit = { method };

  if (options?.formData) {
    // Let the browser set Content-Type (multipart boundary is added automatically)
    const token = getStoredToken();
    init.headers = token ? { Authorization: `Bearer ${token}` } : {};
    init.body = options.formData;
  } else {
    init.headers = buildHeaders();
    if (body !== undefined) {
      init.body = JSON.stringify(body);
    }
  }

  const res = await fetch(url, init);

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    const err = new Error(text || `HTTP ${res.status}`);
    (err as Error & { statusCode: number }).statusCode = res.status;
    throw err;
  }

  // 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}

export const apiClient = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string) => request<T>('DELETE', path),
  upload: <T>(path: string, formData: FormData) =>
    request<T>('POST', path, undefined, { formData }),
};
