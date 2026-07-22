import { env } from "@/config/env";
export type PagedResult<T> = { items: T[]; page: number; pageSize: number; total: number; totalPages: number; hasPreviousPage: boolean; hasNextPage: boolean };
export type ProblemDetails = { type: string; title: string; status: number; detail: string; instance: string; traceId: string; errorCode: string; errors?: Record<string, string[]> };
export class ApiError extends Error { constructor(public readonly problem: ProblemDetails) { super(problem.detail); } }

export async function apiClient<T>(path: string, init?: RequestInit): Promise<T> {
  if (!env.apiUrl) throw new Error("API is not configured");
  const response = await fetch(`${env.apiUrl}${path}`, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  if (!response.ok) { const problem = await response.json().catch(() => null) as ProblemDetails | null; throw new ApiError(problem ?? { type: "about:blank", title: "Request failed", status: response.status, detail: `Request failed: ${response.status}`, instance: path, traceId: "", errorCode: "REQUEST_FAILED" }); }
  return response.json() as Promise<T>;
}
