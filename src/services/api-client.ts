import { env } from "@/config/env";

export async function apiClient<T>(path: string, init?: RequestInit): Promise<T> {
  if (!env.apiUrl) throw new Error("API is not configured");
  const response = await fetch(`${env.apiUrl}${path}`, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<T>;
}
